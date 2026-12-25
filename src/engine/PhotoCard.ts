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
  uniform float uCurveR;
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vec3 p = position;
    // 把平面卷成柱面：照片像"贴"在树/星球表面上，而不是举在面前的一张卡
    if (uCurveR > 0.001) {
      float th = p.x / uCurveR;
      p.x = uCurveR * sin(th);
      p.z = uCurveR * cos(th) - uCurveR;
    }
    vPos = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const cardFrag = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform float uSoft;
  uniform float uTime;
  uniform float uSeed;
  uniform float uGlow;
  uniform float uFuse;
  uniform vec2 uDust;
  // 指针在照片局部空间的位置：这里被"挖空"，由粒子接管
  uniform vec3 uHole;
  uniform float uHoleR;
  uniform float uHoleOn;
  // 聚焦时把照片装进一张拍立得相框：0 = 没有框，1 = 完整白边
  uniform float uFrame;
  varying vec2 vUv;
  varying vec3 vPos;

  void main() {
    // 白边：左右与上方窄、下方宽（拍立得留白）
    float b = uFrame * 0.052;
    vec2 puv = (vUv - vec2(b, b * 2.6)) / vec2(1.0 - b * 2.0, 1.0 - b * 3.6);
    float inPhoto =
      step(0.0, puv.x) * step(puv.x, 1.0) * step(0.0, puv.y) * step(puv.y, 1.0);
    vec4 tex = texture2D(uMap, clamp(puv, 0.0, 1.0));
    // 边缘不是淡出，而是随机"碎成星尘"，和粒子世界的语言一致
    vec2 d = min(vUv, 1.0 - vUv);
    float edge = smoothstep(0.0, uSoft, min(d.x, d.y));
    float grain = fract(sin(dot(floor(vUv * uDust), vec2(12.9898, 78.233))) * 43758.5453);
    // 融合时用随机颗粒把边缘打散；聚焦（uFuse=0）时用平滑淡出，保持照片干净
    float dustKeep = step(grain, 0.35 + 0.65 * edge);
    float softKeep = smoothstep(0.0, uSoft, min(d.x, d.y));
    float keep = mix(softKeep, dustKeep, uFuse);
    // uFuse=1：暗部变透明，照片像"长"进粒子形状里；uFuse=0：完整还原照片
    float lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    float vis = smoothstep(0.02, 0.32, lum);
    float alpha = tex.a * keep * uOpacity * mix(1.0, 0.55 + 0.45 * vis, uFuse);
    // 指针靠近的地方把照片"挖空"，露出来的位置由同位置的粒子接管（散成星尘）
    float hd = distance(vPos, uHole);
    float hole = smoothstep(uHoleR, uHoleR * 1.75, hd);
    alpha *= mix(1.0, hole, uHoleOn);
    float breathe = 0.96 + 0.04 * sin(uTime * 0.9 + uSeed * 6.2831);
    vec3 col = tex.rgb * breathe * uGlow;
    // 相框：照片外的那圈画成暖白纸卡，并且保持不透明
    float frameAmt = (1.0 - inPhoto) * step(0.01, uFrame);
    col = mix(col, vec3(0.95, 0.93, 0.88), frameAmt);
    // 相框是干净的纸卡（不参与边缘星尘打散），只在最外沿 2% 轻微柔化
    alpha = mix(alpha, smoothstep(0.0, 0.018, min(d.x, d.y)) * uOpacity, frameAmt);
    gl_FragColor = vec4(col, alpha);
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
  /** 贴合形状的朝向与包裹半径（由 World 逐帧平滑推近目标值） */
  yaw = 0;
  pitch = 0;
  curveR = 0;
  private readonly dir: THREE.Vector3;
  private readonly spin: THREE.Vector3;
  private readonly sourceUrl?: string;
  private readonly cord: THREE.Mesh;
  private readonly ring: THREE.Mesh;
  private readonly cordGeo: THREE.BufferGeometry;
  private readonly cordMat: THREE.Material;
  private readonly ringGeo: THREE.BufferGeometry;
  private readonly ringMat: THREE.Material;

  constructor(texture: THREE.Texture, aspect: number, opts: PhotoCardOptions = {}) {
    const planeH = opts.planeHeight ?? PLANE_H;
    const planeW = planeH * (aspect || 1);
    this.planeWidth = planeW;
    this.sourceUrl = opts.sourceUrl;

    const geo = new THREE.PlaneGeometry(planeW, planeH, 48, 1);
    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: texture },
        uOpacity: { value: 1 },
        // 边缘碎成星尘的宽度（UV 比例）
        uSoft: { value: 0.22 },
        uTime: { value: 0 },
        uSeed: { value: Math.random() },
        uGlow: { value: 1.08 },
        // 柱面包裹半径：0 = 平面（盒面/自由空间），>0 = 贴合树/球表面
        uCurveR: { value: 0 },
        // 星尘颗粒密度
        uDust: { value: new THREE.Vector2(230, 290) },
        // 1 = 与粒子形状融合（暗部透明）；0 = 原样显示照片
        uFuse: { value: 1 },
        uHole: { value: new THREE.Vector3(999, 999, 999) },
        uHoleR: { value: 1.15 },
        uHoleOn: { value: 0 },
        uFrame: { value: 0 },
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

    // 挂在树上的金色挂绳与小环（在照片网格上方的局部空间里，随照片一起缩放/飞散）
    this.cordGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.5, 6);
    this.cordMat = new THREE.MeshBasicMaterial({ color: 0xe6c17a });
    this.cord = new THREE.Mesh(this.cordGeo, this.cordMat);
    this.cord.position.set(0, planeH * 0.5 + 0.75, 0);
    this.mesh.add(this.cord);
    this.ringGeo = new THREE.TorusGeometry(0.13, 0.03, 6, 14);
    this.ringMat = new THREE.MeshBasicMaterial({ color: 0xe6c17a });
    this.ring = new THREE.Mesh(this.ringGeo, this.ringMat);
    this.ring.position.set(0, planeH * 0.5 + 1.5, 0);
    this.mesh.add(this.ring);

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

  /** 贴合形状的包裹半径：0 = 平面；给出值时照片会卷成柱面贴在表面 */
  setCurve(radius: number): void {
    this.material.uniforms.uCurveR.value = Math.max(0, radius);
  }

  /** 1 = 与粒子形状融合（暗部透明）；0 = 原样显示照片 */
  setFuse(v: number): void {
    this.material.uniforms.uFuse.value = v;
  }

  /** 聚焦时套上拍立得白框：0 = 无框，1 = 完整白边 */
  setFrame(v: number): void {
    this.material.uniforms.uFrame.value = Math.max(0, Math.min(1, v));
  }

  /** 指针在照片局部空间的"挖洞"位置；null = 没有指针，照片完整显示 */
  setHole(p: THREE.Vector3 | null, radius = 1.15): void {
    const u = this.material.uniforms.uHole.value as THREE.Vector3;
    if (p) {
      u.copy(p);
      this.material.uniforms.uHoleOn.value = 1;
    } else {
      u.set(999, 999, 999);
      this.material.uniforms.uHoleOn.value = 0;
    }
    this.material.uniforms.uHoleR.value = radius;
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
    this.cordGeo.dispose();
    this.cordMat.dispose();
    this.ringGeo.dispose();
    this.ringMat.dispose();
    const tex = this.material.uniforms.uMap.value as THREE.Texture | null;
    tex?.dispose();
    this.material.dispose();
    if (this.sourceUrl) URL.revokeObjectURL(this.sourceUrl);
  }
}
