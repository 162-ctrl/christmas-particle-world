import * as THREE from 'three';
import { PhotoCard, easeInOutCubic, PLANE_H } from './PhotoCard';

export { easeInOutCubic } from './PhotoCard';
export { easeOutExpo } from './PhotoCard';
export { PLANE_H } from './PhotoCard';

export interface PhotoPointsOptions {
  /** 这张照片最多用多少颗粒子 */
  budget?: number;
  /** 图片的 objectURL：等销毁时再撤销 */
  sourceUrl?: string;
}

/** 照片展示模式：原图（清晰相片）或 粒子画（由粒子组成） */
export type PhotoStyle = 'original' | 'particle';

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
  varying float vNear;
  varying float vBurst;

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
    // 只有"被扰动"的粒子才可见：静止时交给清晰的贴图，散开/被推开时才露出粒子
    vNear = near;
    vBurst = 1.0 - uMix;
  }
`;

const photoFrag = /* glsl */ `
  uniform float uOpacity;
  uniform float uHoleOn;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vNear;
  varying float vBurst;

  void main() {
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    // 静止时粒子让位给清晰贴图：只有被推开或整团散开时才显形
    float reveal = max(smoothstep(0.04, 0.45, vNear), smoothstep(0.02, 0.4, vBurst));
    float vis = mix(1.0, reveal, uHoleOn);
    if (vis < 0.01) discard;
    float a = exp(-d * d * 2.6);
    gl_FragColor = vec4(vColor, a * vAlpha * uOpacity * vis);
  }
`;

const srgbToLinear = (v: number): number =>
  v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);

export class PhotoPoints {
  readonly object: THREE.Group;
  readonly material: THREE.ShaderMaterial;
  readonly planeWidth: number;
  readonly count: number;
  readonly card: PhotoCard;
  readonly points: THREE.Points;
  /** 原图模式的干净叠加层：不经过泛光/色调映射，保持清晰原样 */
  readonly cleanMesh: THREE.Mesh;
  private readonly cleanGeo: THREE.PlaneGeometry;
  private readonly cleanMat: THREE.MeshBasicMaterial;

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
  private pointerOn = false;
  private readonly holeLocal = new THREE.Vector3();
  private style: PhotoStyle = 'original';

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
        uSize: { value: 13 },
        uPixelRatio: { value: Math.min(2, window.devicePixelRatio || 1) },
        uPointer: { value: new THREE.Vector3(999, 999, 999) },
        uPush: { value: 0.85 },
        uRadius: { value: 1.15 },
        uFuse: { value: 0.9 },
        uOpacity: { value: 1 },
        uHoleOn: { value: 0 },
      },
      vertexShader: photoVert,
      fragmentShader: photoFrag,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      depthTest: true,
    });

    this.object = new THREE.Group();
    this.points = new THREE.Points(geometry, this.material);
    this.points.frustumCulled = false;

    // 一张"清晰的同一张照片"垫在粒子下面：静止时看到的是它，
    // 指针靠近处会被挖空，由上面那层粒子接管 —— 于是既清晰又能散成星尘。
    const texture = new THREE.Texture(source);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = true;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
    this.card = new PhotoCard(texture, Number.isFinite(aspect) && aspect > 0 ? aspect : 1, {
      sourceUrl: opts.sourceUrl,
    });
    this.object.add(this.card.object);
    this.object.add(this.points);

    // 原图模式的独立网格：直接用原始贴图，无边缘淡出/星尘/融合/相框/卷曲/泛光
    this.cleanGeo = new THREE.PlaneGeometry(this.planeWidth, PLANE_H);
    this.cleanMat = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: 1,
      depthTest: true,
      depthWrite: true,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    this.cleanMesh = new THREE.Mesh(this.cleanGeo, this.cleanMat);
    this.cleanMesh.visible = false;
    this.cleanMesh.frustumCulled = false;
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

  get photoStyle(): PhotoStyle {
    return this.style;
  }

  /** 切换照片在场景中的展示方式 */
  setStyle(v: PhotoStyle): void {
    this.style = v;
    const particle = v === 'particle';
    this.points.visible = particle;
    // 原图由独立干净图层渲染，主场景里的 PhotoCard 两种模式都不显示
    this.card.object.visible = false;
    this.material.uniforms.uHoleOn.value = 0;
    this.card.setHole(null);
  }

  /** 指针位置（世界坐标）：粒子被推开，贴图在同一处挖洞 */
  setPointer(p: THREE.Vector3 | null): void {
    const u = this.material.uniforms.uPointer.value as THREE.Vector3;
    if (p) {
      this.object.updateWorldMatrix(true, false);
      this.holeLocal.copy(p);
      this.object.worldToLocal(this.holeLocal);
      u.copy(this.holeLocal);
      this.pointerOn = true;
    } else {
      u.set(999, 999, 999);
      this.pointerOn = false;
    }
    // 原图模式保持干净相片，粒子画模式由粒子本身响应指针
    this.material.uniforms.uHoleOn.value = 0;
    this.card.setHole(null);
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
    this.card.setCurve(r);
  }

  setFuse(v: number): void {
    const f = Math.max(0, Math.min(1, v));
    this.material.uniforms.uFuse.value = f;
    this.card.setFuse(f);
  }

  /** 聚焦时套上拍立得白框 */
  setFrame(v: number): void {
    this.card.setFrame(v);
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
    if (this.style === 'particle') {
      this.card.object.visible = false;
      this.points.visible = true;
      this.material.uniforms.uHoleOn.value = 0;
    } else {
      this.card.object.visible = false;
      this.points.visible = false;
      this.card.update(timeSec);
    }
  }

  dispose(): void {
    this.points.geometry.dispose();
    this.material.dispose();
    this.cleanGeo.dispose();
    this.cleanMat.dispose();
    // 贴图、几何与 objectURL 由 PhotoCard 统一释放
    this.card.dispose();
  }
}
