import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { PhotoPoints, easeInOutCubic, easeOutExpo, PLANE_H } from './PhotoPoints';
import { starVert, starFrag, snowVert, snowFrag, decorVert, decorFrag } from './shaders';
import { SCENES, sceneDecor, slotTransform, type SceneId } from './scenes';
import { createProps, updateProps, type PropSprite } from './props';
import { createAurora, createGround, createMountains, type Aurora, type Ground, type Mountains } from './worldscape';
import { createRibbon, starTexture, type Ribbon } from './ribbon';
import { createIntroFx, type IntroFx } from './introFx';
import { createFireworks, type Fireworks } from './fireworks';
import { createBlindBoxes, disposeBlindBoxes, updateBlindBoxes, type BlindBox } from './blindBoxes';

export interface SlotEntry {
  id: string;
  photo: PhotoPoints;
}

interface Slot {
  id: string;
  photo: PhotoPoints;
  pos: THREE.Vector3;
  targetPos: THREE.Vector3;
  scale: number;
  targetScale: number;
  targetOpacity: number;
  yaw: number;
  targetYaw: number;
  pitch: number;
  targetPitch: number;
  curveR: number;
  targetCurveR: number;
}

const CAM_START = new THREE.Vector3(0, 0.4, 15.5);

export class ParticleWorld {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly controls: OrbitControls;

  private composer: EffectComposer;
  private bloom: UnrealBloomPass;
  private clock = new THREE.Clock();
  private slots: Slot[] = [];
  private raf = 0;
  private starsMat: THREE.ShaderMaterial;
  private starsObj: THREE.Points | null = null;
  private snowMat: THREE.ShaderMaterial;
  private halo: THREE.Sprite;
  private focusedId: string | null = null;
  private fpsCb?: (fps: number) => void;
  private disposed = false;
  private handZoom: number | null = null;
  private camTarget: number | null = null;
  private sceneId: SceneId = 'free';
  private decor: { points: THREE.Points; mat: THREE.ShaderMaterial } | null = null;
  private props: PropSprite[] = [];
  private propsFade = 1;
  private blindBoxes: BlindBox[] = [];
  private worldscape: { aurora: Aurora; mountains: Mountains; ground: Ground } | null = null;
  /** 开场用的光环螺旋 + 星星 */
  private ribbon: Ribbon | null = null;
  private introFx: IntroFx | null = null;
  private fireworks: Fireworks | null = null;
  private star: THREE.Sprite | null = null;
  /** 开场计时（秒，从第一帧算起） */
  private introT = 0;
  /** 是否启用开场（?intro=0 可关闭） */
  private introEnabled = !new URLSearchParams(window.location.search).get('intro')?.includes('0');
  /** 开场是否已开始（点击进入后才置为 true） */
  private introOn = false;
  /** 开场聚拢进度 0→1 */
  /** 装饰粒子与照片都挂在这一层：手势可以整体轻推，形状保持不变 */
  private stage = new THREE.Group();
  /** 原图模式的干净图层：在泛光之后叠加渲染，避免照片被 bloom/色调映射虚化 */
  private cleanScene = new THREE.Scene();
  private swayNx = 0;
  private swayNy = 0;
  /** 照片沉入形状内部的程度（0 = 表面，1 = 最里） */
  private embed = 0.55;
  private readonly worldPos = new THREE.Vector3();
  /** 指针（鼠标 / 手势）的屏幕归一化坐标；null 表示没有指针 */
  private pointerNdc: THREE.Vector2 | null = null;
  private readonly pointerLocal = new THREE.Vector3();
  private readonly pointerWorld = new THREE.Vector3();
  private readonly pointerRay = new THREE.Ray();
  private readonly pointerPlane = new THREE.Plane();
  private readonly camDir = new THREE.Vector3();
  private readonly slotWorld = new THREE.Vector3();
  private readonly boxScreen = new THREE.Vector3();
  private readonly origin = new THREE.Vector3(0, 0, 0);

  constructor(canvas: HTMLCanvasElement, opts: { onFps?: (fps: number) => void } = {}) {
    this.fpsCb = opts.onFps;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    // 电影感色调映射：高光（树顶星、极光、彩灯）不再过曝成一片白，暗部层次更好
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.92;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setClearColor(0x000000, 0);

    this.scene = new THREE.Scene();
    this.scene.add(this.stage);
    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 240);
    this.camera.position.copy(CAM_START);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.055;
    this.controls.rotateSpeed = 0.55;
    this.controls.zoomSpeed = 0.7;
    this.controls.panSpeed = 0.5;
    this.controls.minDistance = 6;
    this.controls.maxDistance = 60;
    // 静止一小会儿后镜头极缓慢地环绕，让画面"活"着；一旦交互立刻停下
    this.controls.autoRotateSpeed = 0.12;
    this.controls.addEventListener('start', this.onInteractStart);
    this.controls.addEventListener('end', this.onInteractEnd);
    this.controls.saveState();
    this.onInteractEnd();

    /* ------------------------ post-processing ------------------------ */
    this.composer = new EffectComposer(this.renderer);
    this.composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.composer.setSize(window.innerWidth, window.innerHeight);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      ParticleWorld.isMobile() ? 0.22 : 0.3,
      0.52,
      1.0,
    );
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());

    /* --------------------------- 氛围层 ----------------------------- */
    this.halo = this.makeHalo();
    this.scene.add(this.halo);
    const stars = this.makeStars();
    this.starsMat = stars.mat;
    this.starsObj = stars.points;
    this.scene.add(stars.points);
    const snow = this.makeSnow();
    this.snowMat = snow.mat;
    this.scene.add(snow.points);

    window.addEventListener('resize', this.onResize);
    this.setScene('free');
    this.tick();
  }

  /* ---------------------------- 场景 ---------------------------- */
  get currentScene(): SceneId {
    return this.sceneId;
  }

  /** 用户点击"进入圣诞夜"后调用，开始播放开场动画 */
  startIntro(): void {
    if (!this.introEnabled || this.introOn || !this.ribbon) return;
    this.introOn = true;
    this.introT = 0;
  }

  setScene(id: SceneId): void {
    this.sceneId = id;
    this.buildDecor(id);
    this.layout();
    const cam = SCENES.find((s) => s.id === id)?.camera;
    if (cam) {
      this.camTarget = cam;
      window.setTimeout(() => {
        this.camTarget = null;
      }, 1600);
    }
  }

  private buildDecor(id: SceneId): void {
    // 圣诞树上的"祝福盲盒"只在树场景出现
    for (const b of this.blindBoxes) {
      this.stage.remove(b.sprite);
      b.material.dispose();
      b.material.map?.dispose();
    }
    this.blindBoxes = [];
    if (id === 'tree') {
      this.blindBoxes = createBlindBoxes();
      for (const b of this.blindBoxes) this.stage.add(b.sprite);
    }
    // 装饰小物只在圣诞树场景出现（其它场景保持纯净）
    for (const p of this.props) {
      this.stage.remove(p.sprite);
      p.sprite.material.dispose();
    }
    this.props = [];
    if (id === 'tree') {
      this.props = createProps(ParticleWorld.isMobile() ? 18 : 32);
      for (const p of this.props) this.stage.add(p.sprite);
      this.propsFade = this.introOn ? 0 : 1;
    }

    // 开场特效：雪花 + 冰面涟漪 + 光环螺旋 + 星星（只有圣诞树场景）
    if (this.introFx) {
      this.stage.remove(this.introFx.group);
      this.introFx.dispose();
      this.introFx = null;
    }
    if (this.ribbon) {
      this.stage.remove(this.ribbon.points);
      this.ribbon.dispose();
      this.ribbon = null;
    }
    if (this.star) {
      this.stage.remove(this.star);
      (this.star.material.map as THREE.Texture | null)?.dispose();
      this.star.material.dispose();
      this.star = null;
    }
    if (id === 'tree') {
      const ribbon = createRibbon(ParticleWorld.isMobile() ? 3000 : 6000);
      this.stage.add(ribbon.points);
      this.ribbon = ribbon;

      const tex = starTexture();
      const mat = new THREE.SpriteMaterial({
        map: tex,
        color: 0xffffff,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const star = new THREE.Sprite(mat);
      star.position.set(0, 0.55, 0);
      star.scale.setScalar(1.5);
      this.stage.add(star);
      this.star = star;
      this.introT = 0;

      this.introFx = createIntroFx();
      this.stage.add(this.introFx.group);
    }

    // 远景：极光光帘 + 雪山剪影（只有圣诞树场景需要）
    if (this.worldscape) {
      this.stage.remove(this.worldscape.aurora.group);
      this.stage.remove(this.worldscape.mountains.group);
      this.stage.remove(this.worldscape.ground.mesh);
      const disposeGroup = (g: THREE.Group) => {
        g.traverse((o) => {
          const m = o as THREE.Mesh;
          m.geometry?.dispose();
          if (m.material) (m.material as THREE.Material).dispose();
        });
      };
      disposeGroup(this.worldscape.aurora.group);
      disposeGroup(this.worldscape.mountains.group);
      this.worldscape.ground.mesh.geometry.dispose();
      (this.worldscape.ground.mesh.material as THREE.Material).dispose();
      this.worldscape = null;
    }
    if (this.fireworks) {
      this.stage.remove(this.fireworks.group);
      this.fireworks.dispose();
      this.fireworks = null;
    }
    if (id === 'tree') {
      const aurora = createAurora();
      const mountains = createMountains();
      const ground = createGround();
      this.stage.add(ground.mesh);
      this.stage.add(mountains.group);
      this.stage.add(aurora.group);
      this.worldscape = { aurora, mountains, ground };

      this.fireworks = createFireworks();
      this.stage.add(this.fireworks.group);
    }

    if (this.decor) {
      this.stage.remove(this.decor.points);
      this.decor.points.geometry.dispose();
      this.decor.mat.dispose();
      this.decor = null;
    }
    const set = sceneDecor(id);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(set.positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(set.colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(set.sizes, 1));
    geo.setAttribute('aRand', new THREE.BufferAttribute(set.seeds, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: this.renderer.getPixelRatio() },
        // 聚焦单张照片时淡出装饰粒子，让照片本身成为主体
        uFade: { value: id === 'tree' && this.introOn ? 0 : 1 },
        uPointer: { value: new THREE.Vector3(999, 999, 999) },
        uPointerOn: { value: 0 },
        uPush: { value: 0.95 },
        uBuild: { value: 1 },
      },
      vertexShader: decorVert,
      fragmentShader: decorFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    this.stage.add(points);
    this.decor = { points, mat };
  }

  /* --------------------------- 内容同步 ---------------------------- */
  sync(entries: SlotEntry[]): void {
    const want = new Map(entries.map((e) => [e.id, e.photo]));
    // 移除
    for (const slot of [...this.slots]) {
      const stillThere = want.has(slot.id) && want.get(slot.id) === slot.photo;
      if (!stillThere) {
        this.stage.remove(slot.photo.object);
        this.cleanScene.remove(slot.photo.cleanMesh);
        slot.photo.dispose();
        this.slots = this.slots.filter((s) => s !== slot);
      }
    }
    // 新增
    for (const entry of entries) {
      if (this.slots.some((s) => s.id === entry.id && s.photo === entry.photo)) continue;
      this.stage.add(entry.photo.object);
      this.cleanScene.add(entry.photo.cleanMesh);
      // 新照片从远处飘入并淡入，作为入场动画
      if (entry.photo.mix <= 0.001) entry.photo.animateMix(1, 1.6, easeInOutCubic);
      this.slots.push({
        id: entry.id,
        photo: entry.photo,
        pos: new THREE.Vector3(0, 0, 0),
        targetPos: new THREE.Vector3(0, 0, 0),
        scale: 0.6,
        targetScale: 1,
        targetOpacity: 1,
        yaw: 0,
        targetYaw: 0,
        pitch: 0,
        targetPitch: 0,
        curveR: 0,
        targetCurveR: 0,
      });
    }
    // 保持与传入顺序一致，方便布局
    const order = new Map(entries.map((e, i) => [e.id, i]));
    this.slots.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
    this.layout();
  }

  /** 按环形排列所有照片（未聚焦时） */
  private layout(): void {
    const n = this.slots.length;
    if (!n) return;
    const focusIndex = this.focusedId ? this.slots.findIndex((s) => s.id === this.focusedId) : -1;

    if (focusIndex >= 0) {
      // 原地放大：不再把照片搬到镜头前，而是在它自己的位置上放大成拍立得，
      // 其他照片往后让一点、变暗但仍在——像把手伸进场景里拿起一张照片。
      this.slots.forEach((s, i) => {
        if (i === focusIndex) {
          s.targetPos.copy(s.pos);
          s.targetPos.z += 1.1;
          s.targetScale = Math.max(0.85, s.scale * 1.7);
          s.targetOpacity = 1;
          s.targetCurveR = 0; // 聚焦时摊平，正对镜头看清照片
          s.targetYaw = 0;
          s.targetPitch = 0;
        } else {
          s.targetPos.copy(s.pos);
          s.targetPos.multiplyScalar(1.12);
          s.targetScale = s.scale * 0.92;
          s.targetOpacity = 0.22;
        }
      });
      return;
    }

    this.slots.forEach((s, i) => {
      const t = slotTransform(this.sceneId, i, n);
      // 圣诞树 / 照片星球：照片可以沉进形状内部（0 = 贴在表面，1 = 埋进中心）
      const isBody = this.sceneId === 'tree' || this.sceneId === 'planet';
      const f = isBody ? 1.05 - this.embed * 0.5 : 1;
      s.targetPos.set(t.x * f, t.y, t.z * f);
      s.targetScale = t.scale;
      s.targetOpacity = 1;
      s.targetYaw = t.yaw;
      s.targetPitch = t.pitch;
      s.targetCurveR = t.curveR;
    });
  }

  /** 融合强度：0 = 照片贴在形状表面（清楚），1 = 埋进形状内部（更像图案的一部分） */  setEmbed(v: number): void {
    this.embed = Math.max(0, Math.min(1, v));
    this.layout();
  }

  /** 手势轻推：把手的屏幕位置映射成整层的轻微偏转（形状不变，只是"活"起来） */
  setHandSway(nx: number, ny: number): void {
    this.swayNx = Math.max(-1, Math.min(1, nx));
    this.swayNy = Math.max(-1, Math.min(1, ny));
  }

  /** 左手左右移动 → 整体转动（等效于拖拽旋转，但由手驱动） */
  rotateBy(rad: number): void {
    if (!Number.isFinite(rad) || Math.abs(rad) < 1e-5) return;
    this.controls.autoRotate = false;
    const offset = new THREE.Vector3().subVectors(this.camera.position, this.controls.target);
    const spherical = new THREE.Spherical().setFromVector3(offset);
    spherical.theta -= rad;
    offset.setFromSpherical(spherical);
    this.camera.position.copy(this.controls.target).add(offset);
    this.camera.lookAt(this.controls.target);
    this.controls.update();
  }

  /** 指针（鼠标 / 手势光标）的屏幕归一化坐标：照片粒子会被它推开 */
  setPointerNdc(nx: number | null, ny = 0): void {
    if (nx === null || !Number.isFinite(nx) || !Number.isFinite(ny)) {
      this.pointerNdc = null;
      return;
    }
    if (!this.pointerNdc) this.pointerNdc = new THREE.Vector2();
    this.pointerNdc.set(nx, ny);
  }

  focus(id: string | null): void {
    this.focusedId = id;
    this.layout();
    this.slots.forEach((s) => {
      const isFocused = id ? s.id === id : true;
      s.photo.animateMix(isFocused ? 1 : 0, 1.2);
    });
    // 聚焦时照片离相机很近，若继续静置自转会把照片甩出画面
    if (id) {
      this.controls.autoRotate = false;
    } else {
      this.onInteractEnd();
    }
  }

  gatherAll(): void {
    this.slots.forEach((s) => {
      s.photo.setTurbulence(0.28);
      s.photo.animateMix(1, 1.15);
    });
  }

  scatterAll(): void {
    this.slots.forEach((s) => {
      s.photo.setTurbulence(0.95);
      s.photo.animateMix(0, 1.1, easeOutExpo);
    });
  }

  reformAll(): void {
    this.slots.forEach((s, i) => {
      s.photo.setTurbulence(1.15);
      s.photo.animateMix(0, 0.42, easeOutExpo);
      window.setTimeout(() => {
        s.photo.setTurbulence(0.28);
        s.photo.animateMix(1, 1.3, easeInOutCubic);
      }, 360 + i * 40);
    });
  }

  resetView(): void {
    this.controls.reset();
  }

  /** 双手间距控制镜头远近；null 表示交回鼠标/触控 */
  setHandZoom(distance: number | null): void {
    this.handZoom = distance;
  }

  /**
   * 屏幕归一化坐标（0..1）命中的照片。
   * 按每张照片投影后的实际矩形范围判定（不是只算圆心距离），
   * 并且区分"点击"（pad=1.0）和"手势悬停"（pad=1.25，容错更大）。
   */
  /** 磁吸用：返回屏幕归一化坐标下最近的一张照片（超过 maxR 返回 null） */
  nearestSlot(nx: number, ny: number, maxR = 0.22): string | null {
    const v = new THREE.Vector3();
    let best: string | null = null;
    let bestD = maxR;
    for (const s of this.slots) {
      s.photo.object.getWorldPosition(this.worldPos);
      v.copy(this.worldPos).project(this.camera);
      if (v.z > 1) continue;
      const cx = v.x * 0.5 + 0.5;
      const cy = -v.y * 0.5 + 0.5;
      const d = Math.hypot(nx - cx, ny - cy);
      if (d < bestD) {
        bestD = d;
        best = s.id;
      }
    }
    return best;
  }

  pickAt(nx: number, ny: number, pad = 1.25): string | null {
    const v = new THREE.Vector3();
    const fovRad = (this.camera.fov * Math.PI) / 180;
    const tan = Math.tan(fovRad / 2);
    const aspect = this.camera.aspect || 1;
    let best: string | null = null;
    let bestDepth = Infinity;

    for (const s of this.slots) {
      // 照片挂在 stage 上，位置要取世界坐标才能正确拾取
      s.photo.object.getWorldPosition(this.worldPos);
      const local = v.copy(this.worldPos).applyMatrix4(this.camera.matrixWorldInverse);
      const depth = -local.z;
      if (depth <= 0.1) continue;

      v.copy(this.worldPos).project(this.camera);
      const cx = v.x * 0.5 + 0.5;
      const cy = -v.y * 0.5 + 0.5;
      // 照片在屏幕上的半宽 / 半高（归一化坐标）
      const halfH = ((PLANE_H * s.scale) / 2) / (depth * tan);
      const halfW = ((s.photo.planeWidth * s.scale) / 2) / (depth * tan * aspect);

      const dx = Math.abs(nx - cx);
      const dy = Math.abs(ny - cy);
      if (dx <= halfW * pad && dy <= halfH * pad && depth < bestDepth) {
        bestDepth = depth;
        best = s.id;
      }
    }
    return best;
  }

  /** 命中圣诞树上的祝福盲盒（屏幕归一化坐标），返回盲盒 id */
  pickBox(nx: number, ny: number, pad = 1): number | null {
    if (this.sceneId !== 'tree') return null;
    let best: number | null = null;
    let bestD = Infinity;
    const radiusPx = 42 * pad;
    for (const b of this.blindBoxes) {
      b.sprite.getWorldPosition(this.worldPos);
      this.boxScreen.copy(this.worldPos).project(this.camera);
      if (this.boxScreen.z > 1) continue;
      const sx = (this.boxScreen.x * 0.5 + 0.5) * window.innerWidth;
      const sy = (-this.boxScreen.y * 0.5 + 0.5) * window.innerHeight;
      const d = Math.hypot(sx - nx * window.innerWidth, sy - ny * window.innerHeight);
      if (d < radiusPx && d < bestD) {
        bestD = d;
        best = b.id;
      }
    }
    return best;
  }

  /** 拆开一个祝福盲盒：播放脉冲并标记已拆 */
  openBox(id: number): void {
    const box = this.blindBoxes.find((b) => b.id === id);
    if (!box) return;
    box.opened = true;
    box.pulse = 1;
  }

  /** 把当前画面导出一张 PNG（重渲染一帧后立刻抓取，避免拿到空缓冲） */
  async capture(): Promise<Blob | null> {
    // 导出时给一个不透明的深色底，否则半透明粒子叠在透明画布上会发灰发白
    const prevBg = this.scene.background;
    this.scene.background = new THREE.Color(0x060a14);
    this.composer.render();
    this.renderCleanPhotos();
    const canvas = this.renderer.domElement;
    const blob = await new Promise<Blob | null>((resolve) => {
      if (typeof canvas.toBlob !== 'function') {
        resolve(null);
        return;
      }
      canvas.toBlob((b) => resolve(b), 'image/png');
    });
    this.scene.background = prevBg;
    return blob;
  }

  /** 环境装饰的粒子总数（照片本身已经是图像，不再算粒子） */
  get decorParticles(): number {
    if (!this.decor) return 0;
    return (this.decor.points.geometry.getAttribute('position') as THREE.BufferAttribute).count;
  }

  get slotCount(): number {
    return this.slots.length;
  }

  /** 调试用：每张照片当前的位置 / 缩放 / 不透明度 / 屏幕投影 */
  get slotDebug(): {
    id: string;
    x: number;
    y: number;
    z: number;
    scale: number;
    op: number;
    sx: number;
    sy: number;
  }[] {
    const v = new THREE.Vector3();
    return this.slots.map((s) => {
      s.photo.object.getWorldPosition(this.worldPos);
      v.copy(this.worldPos).project(this.camera);
      return {
        id: s.id.slice(0, 4),
        x: +this.worldPos.x.toFixed(2),
        y: +this.worldPos.y.toFixed(2),
        z: +this.worldPos.z.toFixed(2),
        scale: +s.scale.toFixed(2),
        op: +s.photo.opacity.toFixed(2),
        sx: Math.round((v.x * 0.5 + 0.5) * window.innerWidth),
        sy: Math.round((-v.y * 0.5 + 0.5) * window.innerHeight),
      };
    });
  }

  /* ---------------------------- 氛围构建 --------------------------- */
  private makeHalo(): THREE.Sprite {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(190, 210, 255, .55)');
    g.addColorStop(0.38, 'rgba(130, 160, 255, .18)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0.5,
      }),
    );
    sprite.scale.set(16, 16, 1);
    sprite.position.z = -1.6;
    return sprite;
  }

  private makeStars(): { points: THREE.Points; mat: THREE.ShaderMaterial } {
    const N = 2400;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const siz = new Float32Array(N);
    const ran = new Float32Array(N);
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const r = 26 + Math.random() * 46;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph) * 0.8;
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 12;
      const warm = Math.random() < 0.14;
      c.setHSL(warm ? 0.09 : 0.6, warm ? 0.55 : 0.35, 0.75 + Math.random() * 0.2);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
      siz[i] = 0.6 + Math.random() * 1.5;
      ran[i] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(siz, 1));
    geo.setAttribute('aRand', new THREE.BufferAttribute(ran, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: this.renderer.getPixelRatio() },
      },
      vertexShader: starVert,
      fragmentShader: starFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    return { points, mat };
  }

  private makeSnow(): { points: THREE.Points; mat: THREE.ShaderMaterial } {
    const N = 1400;
    const pos = new Float32Array(N * 3);
    const seed = new Float32Array(N);
    const siz = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 34;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20 + 2;
      seed[i] = Math.random();
      siz[i] = 0.7 + Math.random() * 1.6;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(siz, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uPixelRatio: { value: this.renderer.getPixelRatio() } },
      vertexShader: snowVert,
      fragmentShader: snowFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    return { points, mat };
  }

  /* ------------------------------ 生命周期 -------------------------- */
  private targetPixelRatio(): number {
    const dpr = window.devicePixelRatio || 1;
    const cap = ParticleWorld.isMobile() ? 1.5 : 2;
    if (this.quality >= 2) return Math.min(dpr, cap);
    if (this.quality === 1) return Math.min(dpr, Math.min(cap, 1.5));
    return Math.min(dpr, 1.25);
  }

  private onResize = (): void => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const dpr = this.targetPixelRatio();
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h);
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(w, h);
    const pr = this.renderer.getPixelRatio();
    this.starsMat.uniforms.uPixelRatio.value = pr;
    this.snowMat.uniforms.uPixelRatio.value = pr;
    if (this.decor) this.decor.mat.uniforms.uPixelRatio.value = pr;
  };

  private tick = (): void => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.tick);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const now = this.clock.elapsedTime;

    this.starsMat.uniforms.uTime.value = now;
    this.snowMat.uniforms.uTime.value = now;
    if (this.worldscape) {
      this.worldscape.aurora.uniforms.uTime.value = now;
      this.worldscape.ground.uniforms.uTime.value = now;
    }
    if (this.fireworks) this.fireworks.update(now, this.renderer.getPixelRatio());

    /* ---------------- 开场：雪花 → 涟漪 → 光圈螺旋成树 → 星升顶 ---------------- */
    if (this.ribbon && this.introOn) this.introT += dt;
    const introT = this.introT;
    const introVis = this.ribbon && this.introOn
      ? Math.min(1, Math.max(0, (introT - 13.8) / 1.6))
      : 1;
    const buildK = Math.min(1, Math.max(0, (introT - 11.0) / 3.6));
    const introBuild = this.ribbon && this.introOn ? buildK * buildK * (3 - 2 * buildK) : 1;
    if (this.introFx) this.introFx.update(introT, this.introOn);

    if (this.ribbon) {
      const t = introT;
      const m = this.ribbon.mat.uniforms;
      m.uTime.value = now;

      // 开场结束后保留暖金光带当灯串，亮度收一点不压过照片
      const settled = t > 15.8 ? 0.78 : 1.0;
      if (!this.introOn) {
        m.uUnroll.value = 1;
        m.uAlpha.value = 0.72;
      } else {
        // 雪花绽放/爆散/涟漪之后，9.0~12.4s 暖金光带螺旋成树
        const un = Math.min(1, Math.max(0, (t - 9.0) / 3.4));
        m.uUnroll.value = un * un * (3 - 2 * un);
        m.uAlpha.value = Math.min(1, Math.max(0, (t - 8.6) / 0.9)) * settled;
      }
      // 成形后光带继续缓慢自转
      m.uSpin.value = t * 0.12;

      if (this.star) {
        if (!this.introOn) {
          // 尚未点击进入：展示完成态（标题页背景里的圣诞树）
          this.star.position.y = 4.7;
          this.star.scale.setScalar(2.4);
          this.star.material.opacity = 1;
        } else {
          const appear = Math.min(1, Math.max(0, (t - 10.8) / 0.9));
          const rise = Math.min(1, Math.max(0, (t - 11.4) / 2.4));
          const ease = rise * rise * (3 - 2 * rise);
          this.star.position.y = 0.55 + (4.7 - 0.55) * ease;
          const pulse = 1 + 0.08 * Math.sin(t * 3.4);
          this.star.scale.setScalar((1.7 + 0.7 * (1 - ease)) * appear * pulse);
          this.star.material.opacity = appear;
        }
      }
    }

    if (this.decor) {
      this.decor.mat.uniforms.uTime.value = now;
      this.decor.mat.uniforms.uBuild.value = introBuild;
      // 聚焦单张时装饰粒子淡到 0.15，照片本身成为主角；
      // 开场时由 uBuild 从树底往上逐层生长出来
      const fadeTarget = this.focusedId ? 0.15 : 1;
      const u = this.decor.mat.uniforms.uFade;
      u.value += (fadeTarget - u.value) * Math.min(1, dt * 3.0);
      this.decor.points.visible = introBuild > 0.005 && u.value > 0.005;
    }
    if (this.props.length) {
      let fadeTarget = this.focusedId ? 0.35 : 1;
      if (this.ribbon && this.introOn && introT < 14.2) {
        fadeTarget *= Math.min(1, Math.max(0, (introT - 12.4) / 1.8));
      }
      if (this.ribbon && this.introOn && introT < 12.4) {
        this.propsFade = 0;
      } else {
        this.propsFade += (fadeTarget - this.propsFade) * Math.min(1, dt * 3.2);
      }
      updateProps(this.props, now, this.propsFade);
    }
    if (this.blindBoxes.length) updateBlindBoxes(this.blindBoxes, now, dt, introVis);

    // 手势轻推：整层（装饰粒子 + 照片）一起偏转，形状不变
    const swayK = Math.min(1, dt * 3.2);
    this.stage.rotation.y += (this.swayNx * 0.26 - this.stage.rotation.y) * swayK;
    this.stage.rotation.x += (-this.swayNy * 0.16 - this.stage.rotation.x) * swayK;

    const k = Math.min(1, dt * 3.4);
    const euler = new THREE.Euler(0, 0, 0, 'YXZ');

    // 指针射线：从相机穿过指针 NDC
    let rayReady = false;
    if (this.pointerNdc) {
      this.camera.getWorldDirection(this.camDir).normalize();
      this.pointerRay.origin.copy(this.camera.position);
      this.pointerRay.direction
        .set(this.pointerNdc.x, this.pointerNdc.y, 0.5)
        .unproject(this.camera)
        .sub(this.camera.position)
        .normalize();
      rayReady = true;
    }

    // 装饰粒子：在穿过原点、垂直于视线的平面上求交，转成 stage 本地坐标
    let pointerReady = false;
    if (rayReady) {
      this.pointerPlane.setFromNormalAndCoplanarPoint(this.camDir, this.origin);
      const hit = this.pointerRay.intersectPlane(this.pointerPlane, this.pointerWorld);
      if (hit) {
        this.pointerLocal.copy(hit);
        this.stage.worldToLocal(this.pointerLocal);
        pointerReady = true;
      }
    }
    if (this.decor) {
      (this.decor.mat.uniforms.uPointer.value as THREE.Vector3).copy(this.pointerLocal);
      this.decor.mat.uniforms.uPointerOn.value = pointerReady ? 1 : 0;
    }

    for (const s of this.slots) {
      s.photo.update(now);
      s.pos.lerp(s.targetPos, k);
      s.scale += (s.targetScale - s.scale) * k;
      const op = s.photo.opacity + (s.targetOpacity - s.photo.opacity) * k;
      s.photo.setOpacity(op * introVis);
      s.photo.object.visible = introVis > 0.005;
      s.photo.yaw += (s.targetYaw - s.photo.yaw) * k;
      s.photo.pitch += (s.targetPitch - s.photo.pitch) * k;
      s.photo.curveR += (s.targetCurveR - s.photo.curveR) * k;
      s.photo.setCurve(s.photo.curveR);
      s.photo.object.position.copy(s.pos);
      s.photo.object.scale.setScalar(s.scale);
      if (s.id === this.focusedId) {
        // 聚焦时正对镜头，并恢复照片的原貌（外加一圈拍立得白边）
        s.photo.object.quaternion.copy(this.camera.quaternion);
        s.photo.setFuse(0);
        s.photo.setFrame(1);
      } else {
        if (this.sceneId === 'tree') {
          // 树场景的照片是"漂浮小卡片"，始终正面朝向镜头，任何视角都能看清
          s.photo.object.quaternion.copy(this.camera.quaternion);
        } else {
          euler.set(s.photo.pitch, s.photo.yaw, 0);
          s.photo.object.quaternion.setFromEuler(euler);
        }
        // 暗部始终大部分透明（否则照片会变成一块挡在形状前的暗卡）；
        // 融合滑杆只管"埋多深"，不再兼任透明度
        s.photo.setFuse(0.9);
        // 小卡片也带一圈细白边（视频里的照片就是拍立得样式），聚焦时白边更宽
        // 小照片也带完整相框（挂在树上像相框挂饰）
        s.photo.setFrame(1);
      }
      // 每张照片各自在"过自己中心的屏幕平行面"上求交，转成世界坐标交给粒子/贴图挖洞。
      // 以前用一张过相机的平面，求交永远是相机本身，指针排斥/挖洞毫无效果。
      if (rayReady) {
        s.photo.object.getWorldPosition(this.slotWorld);
        this.pointerPlane.setFromNormalAndCoplanarPoint(this.camDir, this.slotWorld);
        const shot = this.pointerRay.intersectPlane(this.pointerPlane, this.pointerWorld);
        s.photo.setPointer(shot);
      } else {
        s.photo.setPointer(null);
      }
    }

    this.halo.material.opacity = 0.42 + 0.24 * (this.slots[0]?.photo.mix ?? 0);
    const zoomTarget = this.camTarget ?? this.handZoom;
    if (zoomTarget !== null) {
      const dir = this.camera.position.clone().sub(this.controls.target);
      const len = dir.length();
      const next = len + (zoomTarget - len) * 0.09;
      this.camera.position.copy(this.controls.target).addScaledVector(dir.normalize(), next);
    }
    this.controls.update();
    this.composer.render();
    this.renderCleanPhotos();

    if (this.fpsCb) {
      this.frames++;
      const t = performance.now();
      if (t - this.lastFpsAt > 500) {
        const fps = Math.round((this.frames * 1000) / (t - this.lastFpsAt));
        this.fpsCb(fps);
        this.adaptQuality(fps);
        this.frames = 0;
        this.lastFpsAt = t;
      }
    }
  };

  /** 把「原图」照片在泛光后处理之后以清晰原样叠加到画布 */
  private renderCleanPhotos(): void {
    let any = false;
    for (const s of this.slots) {
      const c = s.photo.cleanMesh;
      const show =
        s.photo.photoStyle === 'original' &&
        s.photo.object.visible &&
        (s.photo.opacity > 0.005);
      c.visible = show;
      if (!show) continue;
      any = true;
      s.photo.card.object.updateWorldMatrix(true, true);
      c.matrix.copy(s.photo.card.mesh.matrixWorld);
      c.matrixAutoUpdate = false;
      c.matrixWorldNeedsUpdate = false;
      c.matrixWorld.copy(c.matrix);
      const cm = c.material as THREE.MeshBasicMaterial;
      cm.opacity = Math.min(1, Math.max(0, s.photo.opacity));
      cm.transparent = cm.opacity < 0.999;
      cm.depthWrite = true;
    }
    if (!any) return;
    this.cleanScene.updateMatrixWorld();
    const prevAutoClear = this.renderer.autoClear;
    this.renderer.autoClear = false;
    this.renderer.clearDepth();
    this.renderer.render(this.cleanScene, this.camera);
    this.renderer.autoClear = prevAutoClear;
  }

  /**
   * 性能分级：软件渲染 / 低端集显上自动降分辨率与泛光强度，
   * 保证交互仍然顺滑（照片数量与粒子数不变，只是渲染开销下降）。
   */
  private adaptQuality(fps: number): void {
    if (fps >= 34) {
      this.slowRounds = 0;
      return;
    }
    this.slowRounds++;
    if (this.slowRounds < 2) return;
    this.slowRounds = 0;
    if (this.quality > 0) {
      this.quality--;
      this.bloom.strength = this.quality === 1 ? 0.22 : 0.16;
      this.onResize();
    }
  }

  private frames = 0;
  private lastFpsAt = 0;
  private slowRounds = 0;
  private quality = 2;

  /** 手机/窄屏：降粒子密度、降 bloom、限制像素比 */
  static isMobile(): boolean {
    if (typeof window === 'undefined') return false;
    const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    return coarse || window.innerWidth < 820;
  }
  private idleTimer = 0;
  /** 静置自动环绕默认关闭（照片是清晰图像，漂移会让近处照片跑出画面）；?drift=1 打开 */
  private drift = new URLSearchParams(window.location.search).get('drift') === '1';

  private onInteractStart = (): void => {
    this.controls.autoRotate = false;
    window.clearTimeout(this.idleTimer);
  };

  private onInteractEnd = (): void => {
    window.clearTimeout(this.idleTimer);
    if (!this.drift) return;
    this.idleTimer = window.setTimeout(() => {
      // 聚焦单张时不自动转，避免近处照片被甩出画面
      if (!this.disposed && !this.focusedId) this.controls.autoRotate = true;
    }, 5000);
  };

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.onResize);
    window.clearTimeout(this.idleTimer);
    this.controls.removeEventListener('start', this.onInteractStart);
    this.controls.removeEventListener('end', this.onInteractEnd);
    this.controls.dispose();
    if (this.decor) {
      this.decor.points.geometry.dispose();
      this.decor.mat.dispose();
      this.decor = null;
    }
    if (this.introFx) {
      this.introFx.dispose();
      this.introFx = null;
    }
    if (this.fireworks) {
      this.fireworks.dispose();
      this.fireworks = null;
    }
    if (this.worldscape) {
      this.stage.remove(this.worldscape.aurora.group);
      this.stage.remove(this.worldscape.mountains.group);
      this.stage.remove(this.worldscape.ground.mesh);
      this.worldscape.aurora.group.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        if (m.material) (m.material as THREE.Material).dispose();
      });
      this.worldscape.mountains.group.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        if (m.material) (m.material as THREE.Material).dispose();
      });
      this.worldscape.ground.mesh.geometry.dispose();
      (this.worldscape.ground.mesh.material as THREE.Material).dispose();
      this.worldscape = null;
    }
    disposeBlindBoxes(this.blindBoxes);
    this.blindBoxes = [];
    this.cleanScene.clear();
    for (const s of this.slots) s.photo.dispose();
    this.slots = [];
    this.composer.dispose();
    this.renderer.dispose();
  }
}
