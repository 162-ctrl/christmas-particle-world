/**
 * scenes.ts — 五种场景：圣诞粒子树 / 照片星球 / 星空回忆 / 礼物盒 / 自由空间
 * 每个场景 = 照片的摆放规则 + 一层装饰粒子（也是真实粒子，不是贴图）。
 */

export type SceneId = 'tree' | 'planet' | 'galaxy' | 'gift' | 'free';

export interface SceneDef {
  id: SceneId;
  name: string;
  hint: string;
  camera: number;
}

export const SCENES: SceneDef[] = [
  { id: 'tree', name: '圣诞树', hint: '照片挂在树上，围成一圈', camera: 19 },
  { id: 'planet', name: '照片星球', hint: '照片铺满星球表面', camera: 22 },
  { id: 'galaxy', name: '星空回忆', hint: '照片沿着星旋臂散开', camera: 24 },
  { id: 'gift', name: '礼物盒', hint: '照片贴着礼盒的六个面', camera: 20 },
  { id: 'free', name: '自由空间', hint: '照片排成一条弧线，随手排列', camera: 15.5 },
];

export interface SlotTransform {
  x: number;
  y: number;
  z: number;
  scale: number;
  /** 绕 Y 轴朝向，弧度（照片朝向形状外侧） */
  yaw: number;
  /** 绕 X 轴俯仰，弧度（球面/盘面用） */
  pitch: number;
  /** 贴合形状的包裹半径：0 = 平面 */
  curveR: number;
}

export interface DecorSet {
  positions: Float32Array;
  colors: Float32Array;
  sizes: Float32Array;
  /** 每个点独立闪烁相位 */
  seeds: Float32Array;
}

const TAU = Math.PI * 2;

/** 有些场景整体绕 X 轴倾斜，避免看成一条扁平的线 */
export function sceneTilt(scene: SceneId): number {
  if (scene === 'galaxy') return 0.46;
  if (scene === 'planet') return 0.28;
  return 0;
}

function tiltXYZ(tilt: number, x: number, y: number, z: number): [number, number, number] {
  if (!tilt) return [x, y, z];
  const c = Math.cos(tilt);
  const s = Math.sin(tilt);
  return [x, y * c - z * s, y * s + z * c];
}

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/* ------------------------------ 照片摆放 ------------------------------ */

function slotRaw(scene: SceneId, index: number, count: number): SlotTransform {
  const n = Math.max(1, count);
  const t = (index + 0.5) / n;

  switch (scene) {
    case 'tree': {
      // 像参考视频那样：照片是漂浮在树周围的小卡片（不是贴在树身上），
      // 手/鼠标靠近会被推开，离开后自动归位。
      const GA = 2.39996; // 黄金角，多张时自然错开
      const shell = 6.6 + ((index * 2.7) % 2.2); // 半径 6.6~8.8
      const angle = index * GA + 0.5;
      const cy = 0.2 + ((index % 3) - 1) * 1.55;
      const rr = shell * (0.86 + 0.14 * Math.cos(angle));
      return {
        x: Math.sin(angle) * rr,
        y: cy,
        z: Math.cos(angle) * rr,
        scale: n === 1 ? 0.44 : n <= 3 ? 0.36 : 0.3,
        yaw: angle,
        pitch: 0,
        curveR: 0,
      };
    }
    case 'planet': {
      // 照片贴在球体正面上半球（朝镜头那侧），像星球表面发光的记忆带
      const r = 7.8;
      const y = 2.0 + rand(-0.8, 1.2) + (n > 1 ? (index % 2 ? -0.7 : 0.7) : 0);
      // 嵌在球壳内部，前景粒子会盖住一部分
      const rr = Math.sqrt(Math.max(0.4, (r * 0.6) ** 2 - y * y));
      const theta = ((index + 0.5) / n) * Math.PI * 0.68 - Math.PI * 0.34;
      const x = Math.sin(theta) * rr;
      const z = Math.cos(theta) * rr;
      return {
        x,
        y: y * 0.6,
        z,
        scale: 0.42,
        yaw: Math.atan2(x, z),
        pitch: 0,
        curveR: r * 0.9,
      };
    }
    case 'galaxy': {
      // 照片摊在星系盘面上，像嵌在旋臂里的记忆
      const arm = index % 2 === 0 ? 0 : Math.PI;
      const r = 3.6 + (index / n) * 6.0;
      const theta = arm + r * 0.62 + rand(-0.12, 0.12);
      return {
        x: Math.cos(theta) * r,
        y: 1.1 + rand(0, 0.8),
        z: Math.sin(theta) * r * 0.86,
        scale: 0.4,
        yaw: Math.atan2(Math.cos(theta) * r, Math.sin(theta) * r * 0.86),
        pitch: -Math.PI / 2 + 0.18,
        curveR: 0,
      };
    }
    case 'gift': {
      // 立方体六个面，照片平贴在面上
      const face = index % 6;
      const side = 6.4;
      const u = rand(-0.36, 0.36) * side;
      const v = rand(-0.36, 0.36) * side;
      const h = side * 0.5;
      const base = [
        { x: u, y: v, z: h, yaw: 0 },
        { x: u, y: v, z: -h, yaw: Math.PI },
        { x: h, y: v, z: u, yaw: Math.PI / 2 },
        { x: -h, y: v, z: u, yaw: -Math.PI / 2 },
        { x: u, y: h, z: v, yaw: 0 },
        { x: u, y: -h, z: v, yaw: 0 },
      ][face];
      return { ...base, scale: 0.42, yaw: base.yaw, pitch: 0, curveR: 0 };
    }
    default: {
      // 自由空间：铺开的相片墙，略有前后错落，避免透视重叠
      const cols = n <= 3 ? n : 3;
      const rows = Math.ceil(n / cols);
      const col = index % cols;
      const row = Math.floor(index / cols);
      const gapX = 4.9;
      const gapY = Math.min(4.0, 7.6 / Math.max(1, rows));
      const x = (col - (cols - 1) / 2) * gapX;
      const z = 2.6 + (index % 2 ? -0.45 : 0.45);
      return {
        x,
        y: ((rows - 1) / 2 - row) * gapY + 0.2,
        z,
        scale: n === 1 ? 0.62 : n <= 4 ? 0.42 : 0.34,
        yaw: Math.atan2(x, z),
        pitch: 0,
        curveR: 0,
      };
    }
  }
}

/* ------------------------------ 装饰粒子 ------------------------------ */

export function slotTransform(scene: SceneId, index: number, count: number): SlotTransform {
  const raw = slotRaw(scene, index, count);
  const [x, y, z] = tiltXYZ(sceneTilt(scene), raw.x, raw.y, raw.z);
  return { ...raw, x, y, z };
}

function push(
  out: { p: number[]; c: number[]; s: number[]; z: number[] },
  x: number,
  y: number,
  z: number,
  r: number,
  g: number,
  b: number,
  size: number,
  seed: number,
): void {
  out.p.push(x, y, z);
  out.c.push(r, g, b);
  out.s.push(size);
  out.z.push(seed);
}

function pack(out: { p: number[]; c: number[]; s: number[]; z: number[] }): DecorSet {
  return {
    positions: new Float32Array(out.p),
    colors: new Float32Array(out.c),
    sizes: new Float32Array(out.s),
    seeds: new Float32Array(out.z),
  };
}

function treeDecor(): DecorSet {
  const out = { p: [] as number[], c: [] as number[], s: [] as number[], z: [] as number[] };
  const N = 6800;
  for (let i = 0; i < N; i++) {
    const t = Math.pow(Math.random(), 0.72);
    const y = -3.6 + t * 7.2;
    // 分层树形：让轮廓有松枝的起伏，而不是光滑圆锥
    const tier = 0.8 + 0.2 * Math.sin(t * 26.0 + 1.2);
    const maxR = 3.35 * (1 - t * 0.93) * tier;
    const a = Math.random() * TAU;
    const depth = Math.sqrt(Math.random());
    const r = maxR * depth;
    const front = depth;
    const light = Math.random();
    if (light < 0.055) {
      // 暖色彩灯
      const warm = Math.random();
      push(out, Math.cos(a) * r, y, Math.sin(a) * r,
        1.0, 0.72 + warm * 0.22, 0.32 + warm * 0.3, 2.2 + front * 2.0, Math.random());
    } else if (light < 0.085) {
      // 少量彩色挂饰
      const c = [
        [1.0, 0.34, 0.4],
        [0.42, 0.78, 1.0],
        [1.0, 0.55, 0.9],
      ][(Math.random() * 3) | 0];
      push(out, Math.cos(a) * r, y, Math.sin(a) * r, c[0], c[1], c[2], 2.6, Math.random());
    } else {
      // 松枝：冷绿，越靠外越暗
      const shade = 0.2 + 0.62 * front;
      push(out, Math.cos(a) * r, y, Math.sin(a) * r,
        0.07 * shade, 0.6 * shade, 0.34 * shade, 1.1 + front * 1.3, Math.random());
    }
  }
  // 树顶星
  for (let i = 0; i < 260; i++) {
    const a = Math.random() * TAU;
    const rr = Math.pow(Math.random(), 0.6) * 0.62;
    push(out, Math.cos(a) * rr, 3.8 + Math.sin(a) * rr * 0.8, Math.sin(a) * rr,
      1.0, 0.86, 0.55, 1.6 + Math.random() * 2.2, Math.random());
  }

  // 远处的像素雪山：三层锯齿脊线，越远越暗（参考视频里的背景山）
  const ridges = [
    { z: -12.5, h: 3.1, base: -3.9, col: [0.1, 0.17, 0.33], n: 900 },
    { z: -15.5, h: 4.0, base: -3.9, col: [0.07, 0.12, 0.25], n: 800 },
    { z: -19.0, h: 4.9, base: -3.9, col: [0.05, 0.09, 0.19], n: 600 },
  ];
  for (const ridge of ridges) {
    for (let i = 0; i < ridge.n; i++) {
      const u = Math.random();
      const x = (u - 0.5) * 56;
      // 锯齿：几个不同频率的三角波叠加，像像素山脊
      const jag =
        0.55 +
        0.45 * Math.abs(Math.sin(x * 0.34 + ridge.z)) +
        0.22 * Math.abs(Math.sin(x * 0.91 + ridge.z * 2.1));
      const top = ridge.base + ridge.h * Math.min(1.35, jag) * (0.55 + 0.45 * Math.sin(u * Math.PI));
      const y = ridge.base + (top - ridge.base) * Math.pow(Math.random(), 0.55);
      const d = (y - ridge.base) / Math.max(0.001, top - ridge.base);
      push(
        out,
        x + rand(-0.22, 0.22),
        y,
        ridge.z + rand(-0.4, 0.4),
        ridge.col[0] * (0.75 + 0.7 * d),
        ridge.col[1] * (0.75 + 0.7 * d),
        ridge.col[2] * (0.75 + 0.8 * d),
        1.4 + Math.random() * 1.6,
        Math.random(),
      );
    }
  }

  // 极光丝带：三段高低起伏的发光带，青绿→紫，additive 叠出光幕感
  for (let i = 0; i < 1600; i++) {
    const band = i % 3;
    const u = Math.random();
    const x = (u - 0.5) * 46;
    const phase = band * 2.1;
    const cx = Math.sin(u * 2.6 + phase) * 2.4 + Math.sin(u * 7.3 + phase * 1.7) * 0.7;
    const y = 2.6 + band * 1.5 + cx + rand(-1.5, 1.5);
    const k = Math.random();
    // 上缘偏紫，下缘偏青
    const t = Math.min(1, Math.max(0, (y - 1.5) / 6));
    push(
      out,
      x,
      y,
      -8.5 - band * 1.6 + rand(-0.8, 0.8),
      0.12 + 0.35 * (1 - t) + 0.12 * k,
      0.72 * (1 - t * 0.55) + 0.2 * k,
      0.66 * t + 0.45 * (1 - t) + 0.2 * k,
      1.6 + Math.random() * 2.4,
      Math.random(),
    );
  }

  // 漂浮小物：礼物盒 / 彩球 / 铃铛，围在照片两侧轻轻悬着（手扫过会被推开）
  const propColors = [
    [0.92, 0.24, 0.28],
    [1.0, 0.76, 0.36],
    [0.36, 0.78, 0.62],
    [0.94, 0.52, 0.78],
    [0.42, 0.66, 1.0],
  ];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * TAU + rand(-0.12, 0.12);
    const r = 6.2 + rand(-0.8, 1.4);
    const cx = Math.cos(a) * r;
    const cz = Math.sin(a) * r * 0.72;
    const cy = rand(-2.6, 2.9);
    const c = propColors[i % propColors.length];
    const size = 0.34 + Math.random() * 0.16;
    // 每个小物 28 个粒子，聚成一个小方块/圆球，足够看出"是个挂饰"
    for (let j = 0; j < 28; j++) {
      const shape = i % 3;
      let dx = rand(-1, 1);
      let dy = rand(-1, 1);
      let dz = rand(-0.4, 0.4);
      if (shape === 0) {
        // 礼物盒：棱角分明的方盒 + 缎带高光
        dx = Math.sign(dx) * size * (0.5 + 0.5 * Math.random());
        dy = Math.sign(dy) * size * (0.5 + 0.5 * Math.random());
      } else if (shape === 1) {
        // 彩球：球面
        const th = Math.random() * TAU;
        const ph = Math.acos(rand(-1, 1));
        dx = size * Math.sin(ph) * Math.cos(th);
        dy = size * Math.sin(ph) * Math.sin(th);
        dz = size * Math.cos(ph);
      } else {
        // 铃铛：下垂的小锥形
        dx *= size * 0.7;
        dy = -size * (0.4 + Math.random() * 0.9);
      }
      const glow = 0.7 + 0.5 * Math.random();
      push(
        out,
        cx + dx,
        cy + dy + Math.sin(i * 1.7) * 0.15,
        cz + dz,
        c[0] * glow,
        c[1] * glow,
        c[2] * glow,
        1.5 + Math.random() * 1.4,
        Math.random(),
      );
    }
  }
  return pack(out);
}

function planetDecor(): DecorSet {
  const out = { p: [] as number[], c: [] as number[], s: [] as number[], z: [] as number[] };
  const R = 6.1;
  const N = 4800;
  for (let i = 0; i < N; i++) {
    const phi = Math.acos(1 - 2 * Math.random());
    const theta = Math.random() * TAU;
    const rr = R * (1 + rand(-0.012, 0.012));
    const x = Math.sin(phi) * Math.cos(theta) * rr;
    const y = Math.cos(phi) * rr * 0.92;
    const z = Math.sin(phi) * Math.sin(theta) * rr;
    const band = 0.5 + 0.5 * Math.sin(y * 1.6 + theta * 0.4);
    push(out, x, y, z,
      0.16 + 0.28 * band, 0.34 + 0.4 * band, 0.62 + 0.3 * band,
      1.2 + Math.random() * 1.1, Math.random());
  }
  // 行星环
  for (let i = 0; i < 2600; i++) {
    const a = Math.random() * TAU;
    const r = 8.2 + rand(-0.75, 0.75);
    push(out, Math.cos(a) * r, rand(-0.28, 0.28), Math.sin(a) * r,
      0.72, 0.62, 0.5, 1.1 + Math.random() * 0.9, Math.random());
  }
  return pack(out);
}

function galaxyDecor(): DecorSet {
  const out = { p: [] as number[], c: [] as number[], s: [] as number[], z: [] as number[] };
  const arms = 2;
  const N = 6200;
  for (let i = 0; i < N; i++) {
    const arm = (Math.random() * arms) | 0;
    const r = 1.2 + Math.pow(Math.random(), 0.6) * 10.5;
    const theta = (arm / arms) * TAU + r * 0.62 + rand(-0.16, 0.16);
    const spread = 0.18 + r * 0.055;
    const x = Math.cos(theta) * r + rand(-spread, spread);
    const z = Math.sin(theta) * r + rand(-spread, spread);
    const y = rand(-0.42, 0.42) * (1 - Math.min(1, r / 12)) + rand(-0.1, 0.1);
    const warm = Math.max(0, 1 - r / 5.2);
    push(out, x, y, z,
      0.32 + 0.62 * warm, 0.36 + 0.42 * warm, 0.72 - 0.18 * warm,
      0.9 + Math.random() * 1.3, Math.random());
  }
  // 核心
  for (let i = 0; i < 1400; i++) {
    const rr = Math.pow(Math.random(), 2) * 1.5;
    const a = Math.random() * TAU;
    const p = Math.acos(1 - 2 * Math.random());
    push(out, Math.sin(p) * Math.cos(a) * rr, Math.cos(p) * rr * 0.5, Math.sin(p) * Math.sin(a) * rr,
      1.0, 0.86, 0.6, 1.4 + Math.random() * 1.4, Math.random());
  }
  return pack(out);
}

function giftDecor(): DecorSet {
  const out = { p: [] as number[], c: [] as number[], s: [] as number[], z: [] as number[] };
  const side = 6.4;
  const h = side * 0.5;
  const N = 5200;
  // 立方体十二条棱 + 面内稀疏粒子
  for (let i = 0; i < N; i++) {
    const edge = i % 12;
    const along = Math.random() * 2 - 1;
    const sign = Math.random() < 0.5 ? -1 : 1;
    let x = 0;
    let y = 0;
    let z = 0;
    if (edge < 4) {
      x = along * h;
      y = sign * h;
      z = edge % 2 === 0 ? h : -h;
    } else if (edge < 8) {
      y = along * h;
      x = sign * h;
      z = edge % 2 === 0 ? h : -h;
    } else {
      z = along * h;
      x = sign * h;
      y = edge % 2 === 0 ? h : -h;
    }
    const isRibbon = Math.abs(x) < 0.55 || Math.abs(z) < 0.55;
    if (isRibbon) {
      push(out, x, y, z, 1.0, 0.3, 0.34, 1.5 + Math.random(), Math.random());
    } else {
      const glow = 0.3 + Math.random() * 0.28;
      push(out, x, y, z, glow, 0.72 * glow + 0.16, 0.42 * glow, 1.1 + Math.random() * 1.1, Math.random());
    }
  }
  // 顶部蝴蝶结
  for (let i = 0; i < 900; i++) {
    const a = Math.random() * TAU;
    const rr = Math.pow(Math.random(), 0.7) * 1.5;
    push(out, Math.cos(a) * rr * 1.4, h + 0.4 + Math.sin(a) * rr * 0.6, Math.sin(a) * rr * 1.4,
      1.0, 0.72, 0.4, 1.3 + Math.random() * 1.3, Math.random());
  }
  return pack(out);
}

function freeDecor(): DecorSet {
  const out = { p: [] as number[], c: [] as number[], s: [] as number[], z: [] as number[] };
  for (let i = 0; i < 2200; i++) {
    const p = Math.acos(1 - 2 * Math.random());
    const a = Math.random() * TAU;
    const rr = 8 + Math.random() * 16;
    push(out, Math.sin(p) * Math.cos(a) * rr, Math.cos(p) * rr * 0.7, Math.sin(p) * Math.sin(a) * rr,
      0.3, 0.42, 0.72, 0.8 + Math.random(), Math.random());
  }
  return pack(out);
}

export function sceneDecor(scene: SceneId): DecorSet {
  let set: DecorSet;
  switch (scene) {
    case 'tree':
      set = treeDecor();
      break;
    case 'planet':
      set = planetDecor();
      break;
    case 'galaxy':
      set = galaxyDecor();
      break;
    case 'gift':
      set = giftDecor();
      break;
    default:
      set = freeDecor();
  }
  const tilt = sceneTilt(scene);
  if (tilt) {
    const p = set.positions;
    for (let i = 0; i < p.length; i += 3) {
      const [x, y, z] = tiltXYZ(tilt, p[i], p[i + 1], p[i + 2]);
      p[i] = x;
      p[i + 1] = y;
      p[i + 2] = z;
    }
  }
  return set;
}
