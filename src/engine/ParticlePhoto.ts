import * as THREE from 'three';
import type { SampleSet } from './sampling';
import { photoVert, photoFrag } from './shaders';

export const PLANE_H = 8.6;

export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function srgbToLinear(c: number): number {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

export interface ParticlePhotoOptions {
  pixelRatio: number;
  planeHeight?: number;
}

/**
 * 一张照片 → 一片 GPU 粒子。
 * 聚合态(aMix=1)显示真实照片，扩散态(aMix=0)散成星云。
 */
export class ParticlePhoto {
  readonly points: THREE.Points;
  readonly material: THREE.ShaderMaterial;
  readonly planeWidth: number;

  private mixValue = 0;
  private mixFrom = 0;
  private mixTo = 0;
  private mixStart = 0;
  private mixDur = 0;
  private mixEase: (t: number) => number = easeInOutCubic;
  private turbulence = 0.32;

  constructor(set: SampleSet, opts: ParticlePhotoOptions) {
    const planeH = opts.planeHeight ?? PLANE_H;
    const planeW = planeH * (set.aspect || 1);
    this.planeWidth = planeW;

    const list = set.list;
    const n = list.length;
    const aTarget = new Float32Array(n * 3);
    const aScatter = new Float32Array(n * 3);
    const aColor = new Float32Array(n * 3);
    const aSize = new Float32Array(n);
    const aRand = new Float32Array(n);
    const aEdge = new Float32Array(n);

    // 自动曝光：按整张照片的平均亮度决定增益，
    // 否则白天的亮照片会整片糊成白块，夜景又会暗到看不见。
    let lumSum = 0;
    for (let i = 0; i < n; i++) {
      const s = list[i];
      lumSum +=
        srgbToLinear(s.r) * 0.299 + srgbToLinear(s.g) * 0.587 + srgbToLinear(s.b) * 0.114;
    }
    const meanLum = Math.max(0.004, lumSum / Math.max(1, n));
    const exposure = Math.min(2.2, Math.max(0.6, 0.16 / meanLum));

    for (let i = 0; i < n; i++) {
      const s = list[i];
      const i3 = i * 3;

      // --- 聚合目标：真实照片平面坐标 ---
      aTarget[i3] = (s.nx - 0.5) * planeW + (Math.random() - 0.5) * 0.012;
      aTarget[i3 + 1] = -(s.ny - 0.5) * planeH + (Math.random() - 0.5) * 0.012;
      aTarget[i3 + 2] = s.depth * 0.09;

      // --- 扩散目标：球体内均匀分布 ---
      const u = Math.random();
      const v = Math.random();
      const w = Math.random();
      const r = 3.6 + 6.6 * Math.cbrt(u);
      const theta = 6.2831853 * v;
      const phi = Math.acos(2 * w - 1);
      aScatter[i3] = r * Math.sin(phi) * Math.cos(theta) * 1.38;
      aScatter[i3 + 1] = r * Math.cos(phi) * 0.72;
      aScatter[i3 + 2] = r * Math.sin(phi) * Math.sin(theta) * 0.95;

      // --- 颜色：来自真实像素 ---
      // 高光轻微压缩，避免大片亮部（天空、雪地）在粒子叠加后糊成白块
      const rawLum = srgbToLinear(s.r) * 0.299 + srgbToLinear(s.g) * 0.587 + srgbToLinear(s.b) * 0.114;
      const bright = rawLum > 0.42 ? 1 - 0.4 * Math.min(1, (rawLum - 0.42) / 0.58) : 1;
      const gain = exposure * bright;
      aColor[i3] = srgbToLinear(s.r) * gain;
      aColor[i3 + 1] = srgbToLinear(s.g) * gain;
      aColor[i3 + 2] = srgbToLinear(s.b) * gain;

      // --- 边缘溶解带：按到四条边的最近距离算，整圈都能碎成星尘 ---
      const dx = (s.nx - 0.5) * 2;
      const dy = (s.ny - 0.5) * 2;
      const edgeDist = Math.min(1 - Math.abs(dx), 1 - Math.abs(dy));
      aEdge[i] = Math.min(1, Math.max(0, edgeDist / 0.4));

      const lum = (s.r * 0.299 + s.g * 0.587 + s.b * 0.114) / 255;
      aSize[i] = 0.72 + lum * 0.55 + Math.random() * 0.26;
      aRand[i] = Math.random();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(aTarget, 3));
    geo.setAttribute('aTarget', new THREE.BufferAttribute(aTarget, 3));
    geo.setAttribute('aScatter', new THREE.BufferAttribute(aScatter, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(aColor, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(aSize, 1));
    geo.setAttribute('aRand', new THREE.BufferAttribute(aRand, 1));
    geo.setAttribute('aEdge', new THREE.BufferAttribute(aEdge, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 22);

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMix: { value: 0 },
        uTurb: { value: 0.32 },
        uOpacity: { value: 1 },
        uSize: { value: 48 },
        uPixelRatio: { value: opts.pixelRatio },
      },
      vertexShader: photoVert,
      fragmentShader: photoFrag,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.NormalBlending,
    });

    this.points = new THREE.Points(geo, this.material);
    this.points.frustumCulled = false;
  }

  get count(): number {
    return (this.points.geometry.getAttribute('position') as THREE.BufferAttribute).count;
  }

  get mix(): number {
    return this.mixValue;
  }

  animateMix(to: number, dur = 1.2, ease: (t: number) => number = easeInOutCubic): void {
    this.mixFrom = this.mixValue;
    this.mixTo = to;
    this.mixStart = performance.now() / 1000;
    this.mixDur = dur;
    this.mixEase = ease;
  }

  setMixImmediate(v: number): void {
    this.mixValue = v;
    this.mixDur = 0;
    this.material.uniforms.uMix.value = v;
  }

  setTurbulence(v: number): void {
    this.turbulence = v;
  }

  setOpacity(v: number): void {
    this.material.uniforms.uOpacity.value = v;
  }

  get opacity(): number {
    return this.material.uniforms.uOpacity.value as number;
  }

  update(timeSec: number): void {
    if (this.mixDur > 0) {
      const t = Math.min(1, (performance.now() / 1000 - this.mixStart) / this.mixDur);
      this.mixValue = this.mixFrom + (this.mixTo - this.mixFrom) * this.mixEase(t);
      if (t >= 1) this.mixDur = 0;
    }
    const u = this.material.uniforms;
    u.uTime.value = timeSec;
    u.uMix.value = this.mixValue;
    u.uTurb.value = this.turbulence;
  }

  dispose(): void {
    this.points.geometry.dispose();
    this.material.dispose();
  }
}
