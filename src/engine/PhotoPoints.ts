import * as THREE from 'three';

/** 照片粒子的基准高度（世界坐标） */
export const PLANE_H = 8.6;

export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export interface PhotoPointsOptions {
  /** 这张照片最多用多少颗粒子 */
  budget?: number;
  /** 图片的 objectURL：等销毁时再撤销 */
  sourceUrl?: string;
}

const photoVert = /* glsl */ `
  uniform float uCurveR;
  uniform float uTime;
  uniform float uMix;
  uniform float uTurb;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uPointer;
  uniform float uPush;
  uniform float uRadius;
  uniform float uFuse;

  attribute float aSize;
  attribute float aRand;
  attribute float aAlpha;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = color;
    vec3 p = position;

    // 卷成柱面：照片像贴在树/星球的弧面上，而不是举在面前的一块平面
    if (uCurveR > 0.001) {
      float th = p.x / uCurveR;
      p.x = uCurveR * sin(th);
      p.z = uCurveR * cos(th) - uCurveR;
    }

    float seed = aRand * 6.2831853;
    float spread = (1.0 - uMix) * uTurb;

    // 静止时极轻微呼吸；散开时整团漂出去
    p += vec3(
      sin(uTime * 0.55 + seed * 1.7),
      cos(uTime * 0.48 + seed * 2.3),
      sin(uTime * 0.42 + seed * 1.1)
    ) * (0.012 + spread * 1.5);
    p += (vec3(fract(seed * 7.13), fract(seed * 3.71), fract(seed * 5.37)) - 0.5) * spread * 7.0;

    // 指针/手把粒子推开：越近推得越远，离开后自然弹回原位（无状态，纯距离场）
    vec3 toP = p - uPointer;
    float dist = length(toP);
    float near = smoothstep(uRadius, 0.0, dist);
    p += normalize(toP + vec3(0.0001, 0.001, 0.0002)) * near * uPush * 2.4;
    p.y += near * uPush * 0.45;
    p.z += near * uPush * 0.6;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float px = uSize * aSize * uPixelRatio / max(0.6, -mv.z);
    gl_PointSize = clamp(px, 1.0, 11.0 * uPixelRatio);

    // 融合状态下暗部更淡，粒子形状里"透"出来
    float twinkle = 0.9 + 0.1 * sin(uTime * 2.1 + seed * 4.0);
    vAlpha = aAlpha * twinkle * mix(0.55, 1.0, uMix) * mix(1.0, 0.55 + 0.45 * aRand, uFuse);
  }
`;

const photoFrag = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    float a = exp(-d * d * 2.6);
    gl_FragColor = vec4(vColor, a * vAlpha * uOpacity);
  }
`;

const srgbToLinear = (v: number): number =>
  v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);

export class PhotoPoints {
  readonly object: THREE.Points;
  readonly material: THREE.ShaderMaterial;
  readonly planeWidth: number;
  readonly count: number;

  yaw = 0;
  pitch = 0;
  curveR = 0;

  private mixValue = 0;
  private mixFrom = 0;
  private mixTo = 0;
  private mixElapsed = 0;
  private mixDur = 0;
  private mixEase: (t: number) => number = easeInOutCubic;
  private opacityValue = 1;
  private turbulence = 0.35;
  private readonly sourceUrl?: string;

  constructor(source: HTMLImageElement, aspect: number, opts: PhotoPointsOptions = {}) {
    this.sourceUrl = opts.sourceUrl;
    const budget = Math.max(2000, Math.min(26000, Math.round(opts.budget ?? 20000)));
    this.planeWidth = PLANE_H * (Number.isFinite(aspect) && aspect > 0 ? aspect : 1);

    const gw = Math.max(24, Math.round(Math.sqrt(budget * (this.planeWidth / PLANE_H))));
    const gh = Math.max(24, Math.round(budget / gw));
    const canvas = document.createElement('canvas');
    canvas.width = gw;
    canvas.height = gh;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('无法创建 2D 上下文');
    ctx.drawImage(source, 0, 0, gw, gh);
    const data = ctx.getImageData(0, 0, gw, gh).data;

    // 先估平均亮度，用来做自动曝光（暗照片提亮，亮照片压高光）
    let sum = 0;
    for (let i = 0; i < data.length; i += 4) {
      sum +=
        srgbToLinear(data[i] / 255) * 0.299 +
        srgbToLinear(data[i + 1] / 255) * 0.587 +
        srgbToLinear(data[i + 2] / 255) * 0.114;
    }
    const mean = sum / Math.max(1, data.length / 4);
    const exposure = Math.min(1.9, Math.max(0.85, 0.14 / Math.max(0.02, mean)));

    const positions: number[] = [];
    const colors: number[] = [];
    const sizes: number[] = [];
    const rands: number[] = [];
    const alphas: number[] = [];

    const halfW = this.planeWidth / 2;
    const halfH = PLANE_H / 2;

    for (let y = 0; y < gh; y++) {
      for (let x = 0; x < gw; x++) {
        const i = (y * gw + x) * 4;
        const a = data[i + 3] / 255;
        if (a < 0.12) continue;
        const r = data[i] / 255;
        const g = data[i + 1] / 255;
        const b = data[i + 2] / 255;
        const lum = r * 0.299 + g * 0.587 + b * 0.114;
        // 暗部不丢：只是变成更暗更小的粒子，这样照片的层次还在
        if (lum < 0.02 && Math.random() > 0.5) continue;

        const nx = (x + Math.random()) / gw;
        const ny = (y + Math.random()) / gh;
        positions.push((nx - 0.5) * this.planeWidth, (0.5 - ny) * PLANE_H, 0);

        const bright = lum > 0.5 ? 1 - 0.35 * Math.min(1, (lum - 0.5) / 0.5) : 1;
        const gain = exposure * bright;
        colors.push(srgbToLinear(r) * gain, srgbToLinear(g) * gain, srgbToLinear(b) * gain);
        sizes.push(0.7 + lum * 0.95 + Math.random() * 0.25);
        rands.push(Math.random());
        alphas.push(0.2 + 0.8 * Math.pow(lum, 0.55));
      }
    }

    if (positions.length === 0) {
      positions.push(0, 0, 0);
      colors.push(0.5, 0.5, 0.5);
      sizes.push(1);
      rands.push(Math.random());
      alphas.push(1);
    }
    void halfW;
    void halfH;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1));
    geometry.setAttribute('aRand', new THREE.Float32BufferAttribute(rands, 1));
    geometry.setAttribute('aAlpha', new THREE.Float32BufferAttribute(alphas, 1));

    this.count = rands.length;

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uCurveR: { value: 0 },
        uTime: { value: 0 },
        uMix: { value: 0 },
        uTurb: { value: this.turbulence },
        uSize: { value: 30 },
        uPixelRatio: { value: Math.min(2, window.devicePixelRatio || 1) },
        uPointer: { value: new THREE.Vector3(999, 999, 999) },
        uPush: { value: 0.85 },
        uRadius: { value: 1.15 },
        uFuse: { value: 0.9 },
        uOpacity: { value: 1 },
      },
      vertexShader: photoVert,
      fragmentShader: photoFrag,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      depthTest: true,
    });

    this.object = new THREE.Points(geometry, this.material);
    this.object.frustumCulled = false;
  }

  get mix(): number {
    return this.mixValue;
  }

  get opacity(): number {
    return this.opacityValue;
  }

  get particles(): number {
    return this.count;
  }

  /** 指针在 stage 本地空间的位置（世界坐标 → 由 World 负责换算） */
  setPointer(p: THREE.Vector3 | null): void {
    const u = this.material.uniforms.uPointer.value as THREE.Vector3;
    if (p) u.copy(p);
    else u.set(999, 999, 999);
  }

  setPointerStrength(v: number): void {
    this.material.uniforms.uPush.value = v;
  }

  setTurbulence(v: number): void {
    this.turbulence = v;
    this.material.uniforms.uTurb.value = v;
  }

  setOpacity(v: number): void {
    this.opacityValue = v;
    this.material.uniforms.uOpacity.value = v;
  }

  setCurve(r: number): void {
    this.curveR = r;
    this.material.uniforms.uCurveR.value = r;
  }

  setFuse(v: number): void {
    this.material.uniforms.uFuse.value = Math.max(0, Math.min(1, v));
  }

  setPixelRatio(pr: number): void {
    this.material.uniforms.uPixelRatio.value = pr;
  }

  setSize(v: number): void {
    this.material.uniforms.uSize.value = v;
  }

  animateMix(to: number, dur = 1, ease?: (t: number) => number): void {
    this.mixFrom = this.mixValue;
    this.mixTo = to;
    this.mixElapsed = 0;
    this.mixDur = Math.max(0.0001, dur);
    this.mixEase = ease ?? easeInOutCubic;
  }

  setMixImmediate(v: number): void {
    this.mixValue = v;
    this.mixFrom = v;
    this.mixTo = v;
    this.mixDur = 0;
    this.material.uniforms.uMix.value = v;
  }

  update(timeSec: number): void {
    this.material.uniforms.uTime.value = timeSec;
    if (this.mixDur > 0) {
      this.mixElapsed += 1 / 60;
      const t = Math.min(1, this.mixElapsed / this.mixDur);
      this.mixValue = this.mixFrom + (this.mixTo - this.mixFrom) * this.mixEase(t);
      if (t >= 1) this.mixDur = 0;
      this.material.uniforms.uMix.value = this.mixValue;
    }
  }

  dispose(): void {
    this.object.geometry.dispose();
    this.material.dispose();
    if (this.sourceUrl) URL.revokeObjectURL(this.sourceUrl);
  }
}
