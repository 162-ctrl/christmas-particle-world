import * as THREE from 'three';

/** 照片卡片的基准高度（世界坐标） */
export const PLANE_H = 8.6;

export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export interface PhotoCardOptions {
  planeHeight?: number;
  /** 图片的 objectURL：等卡片销毁时再撤销，避免纹理还没上传就被回收 */
  sourceUrl?: string;
}

const cardVert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const cardFrag = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform float uSoft;
  uniform float uTime;
  uniform float uSeed;
  uniform float uGlow;
  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    // 四边柔和淡出：照片边缘融进星空，而不是贴在场景里的一张硬边卡片
    vec2 d = min(vUv, 1.0 - vUv);
    float edge = smoothstep(0.0, uSoft, min(d.x, d.y));
    // 极轻微的呼吸亮度，让照片像一片"活着"的光
    float breathe = 0.96 + 0.04 * sin(uTime * 0.9 + uSeed * 6.2831);
    vec3 col = tex.rgb * breathe * uGlow;
    gl_FragColor = vec4(col, tex.a * edge * uOpacity);
  }
`;

/**
 * 一张照片 → 世界里的"光片"：真实图像（清晰、颜色准），四边柔和淡出。
 * 聚合态(mix=1)停在布局位置；扩散态(mix=0)沿各自方向飞散、倾斜、缩小。
 */
export class PhotoCard {
  readonly object: THREE.Group;
  readonly mesh: THREE.Mesh;
  readonly material: THREE.ShaderMaterial;
  readonly planeWidth: number;

  private mixValue = 0;
  private mixFrom = 0;
  private mixTo = 0;
  private mixStart = 0;
  private mixDur = 0;
  private mixEase: (t: number) => number = easeInOutCubic;
  private turbulence = 0.32;
  private readonly dir: THREE.Vector3;
  private readonly spin: THREE.Vector3;
  private readonly sourceUrl?: string;

  constructor(texture: THREE.Texture, aspect: number, opts: PhotoCardOptions = {}) {
    const planeH = opts.planeHeight ?? PLANE_H;
    const planeW = planeH * (aspect || 1);
    this.planeWidth = planeW;
    this.sourceUrl = opts.sourceUrl;

    const geo = new THREE.PlaneGeometry(planeW, planeH);
    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: texture },
        uOpacity: { value: 1 },
        // 边缘淡出宽度（UV 比例）：0.11 ≈ 照片短边的 11%，整圈融进星空
        uSoft: { value: 0.11 },
        uTime: { value: 0 },
        uSeed: { value: Math.random() },
        uGlow: { value: 1.08 },
      },
      vertexShader: cardVert,
      fragmentShader: cardFrag,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      side: THREE.DoubleSide,
    });

    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.frustumCulled = false;

    this.object = new THREE.Group();
    this.object.add(this.mesh);

    // 散开方向：每张照片各自一个方向，散开时不会叠成一坨
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    this.dir = new THREE.Vector3(
      Math.sin(phi) * Math.cos(theta) * 1.35,
      Math.cos(phi) * 0.8,
      Math.sin(phi) * Math.sin(theta) * 0.95,
    );
    this.spin = new THREE.Vector3(
      (Math.random() - 0.5) * 0.9,
      (Math.random() - 0.5) * 1.1,
      (Math.random() - 0.5) * 0.7,
    );
  }

  get mix(): number {
    return this.mixValue;
  }

  get opacity(): number {
    return this.material.uniforms.uOpacity.value as number;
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
    this.applyTransform(0);
  }

  setTurbulence(v: number): void {
    this.turbulence = v;
  }

  setOpacity(v: number): void {
    this.material.uniforms.uOpacity.value = v;
  }

  /** 相片自身的悬浮位移 / 倾斜；World 只负责外层 group 的位置、缩放与朝向 */
  private applyTransform(timeSec: number): void {
    const spread = (1 - this.mixValue) * this.turbulence;
    const bob = Math.sin(timeSec * 0.7 + this.material.uniforms.uSeed.value * 6.28) * 0.05;
    this.mesh.position.set(
      this.dir.x * spread * 3.2,
      this.dir.y * spread * 3.2 + bob,
      this.dir.z * spread * 2.4,
    );
    this.mesh.rotation.set(
      this.spin.x * spread,
      this.spin.y * spread,
      this.spin.z * spread,
    );
    const shrink = 1 - spread * 0.22;
    this.mesh.scale.setScalar(shrink);
  }

  update(timeSec: number): void {
    if (this.mixDur > 0) {
      const t = Math.min(1, (performance.now() / 1000 - this.mixStart) / this.mixDur);
      this.mixValue = this.mixFrom + (this.mixTo - this.mixFrom) * this.mixEase(t);
      if (t >= 1) this.mixDur = 0;
    }
    this.material.uniforms.uTime.value = timeSec;
    this.applyTransform(timeSec);
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    const tex = this.material.uniforms.uMap.value as THREE.Texture | null;
    tex?.dispose();
    this.material.dispose();
    if (this.sourceUrl) URL.revokeObjectURL(this.sourceUrl);
  }
}
