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
      // 照片围绕整棵圣诞树一圈一圈地挂：按数量分成若干层环，
      // 每一层铺满整圈，半径随树身锥度收窄，正面朝外（像挂饰）。
      const Y0 = -3.72;
      const H = 7.95;
      const R0 = 3.78;
      const rows = n <= 5 ? 1 : Math.min(6, Math.ceil(n / 4));
      const cols = Math.ceil(n / rows);
      const row = Math.floor(index / cols);
      const col = index % cols;
      const perRow = row === rows - 1 ? n - row * cols : cols;
      const t = rows === 1 ? 0.42 : 0.2 + (row / (rows - 1)) * 0.58;
      const angle = ((col + 0.5) / perRow) * Math.PI * 2 + row * 0.7;
      const treeR = R0 * Math.pow(1 - t, 0.92);
      const shell = Math.max(1.35, treeR * 0.94 + 0.72);
      const y = Y0 + t * H;
      const x = Math.sin(angle) * shell;
      const z = Math.cos(angle) * shell;
      const yaw = angle;
      return {
        x,
        y,
        z,
        scale: n === 1 ? 0.26 : n <= 3 ? 0.2 : n <= 6 ? 0.16 : 0.13,
        yaw,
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
  // 参考视频里的树是发光粒子锥：这里把粒子按 7 层"松枝裙"排布，
  // 每层底部更宽更亮（雪霜枝尖），向上收窄、变暗（青蓝针叶），
  // 层与层之间留出暗缝，再叠加彩球、暖金灯串和螺旋光带，形成清楚的层次。
  const TIERS = 7;
  const Y0 = -3.72;
  const H = 7.95;
  const R0 = 3.85;
  const tierH = H / TIERS;

  // 1) 7 层松枝：每层是一圈向外下垂的锥形裙边
  const PER_TIER = 2800;
  for (let k = 0; k < TIERS; k++) {
    const tBase = k / TIERS;
    const yBase = Y0 + tBase * H;
    const rBottom = R0 * Math.pow(1 - tBase * 0.92, 0.92);
    const th = tierH * 1.26;
    for (let i = 0; i < PER_TIER; i++) {
      const v = Math.pow(Math.random(), 0.9); // 0 = 裙边底部，1 = 本层顶部
      const a = Math.random() * TAU;
      const rr = rBottom * (1 - 0.84 * v) * (0.96 + 0.06 * Math.sin(a * 12 + k * 1.7));
      const skirt = Math.max(0, 1 - v / 0.36);
      // 裙边向下垂一点，像松枝末梢
      const y = yBase + v * th - 0.28 * skirt * skirt;
      const x = Math.cos(a) * rr;
      const z = Math.sin(a) * rr;
      // 前后明暗：前面的亮、后面的暗，给锥体体积感
      const facing = rr > 0.001 ? 0.58 + 0.42 * (z / rr * 0.5 + 0.5) : 0.8;

      if (v < 0.22 && Math.random() < 0.72) {
        // 每层底部的雪霜枝尖：冰白高光
        const b = (0.72 + 0.28 * Math.random()) * facing;
        push(out, x, y, z, 0.85 * b, 0.95 * b, 1.0 * b,
          1.4 + Math.random() * 1.7, Math.random());
      } else {
        const pick = Math.random();
        let cr = 0.62, cg = 0.84, cb = 1.0;
        if (pick < 0.45) {
          cr = 0.82; cg = 0.92; cb = 1.0;       // 冰蓝白
        } else if (pick < 0.72) {
          cr = 0.5; cg = 0.78; cb = 1.0;         // 青蓝
        } else if (pick < 0.86) {
          cr = 0.38; cg = 0.92; cb = 0.72;       // 薄荷青
        } else if (pick < 0.95) {
          cr = 1.0; cg = 0.82; cb = 0.5;         // 暖金点缀
        } else {
          cr = 1.0; cg = 0.68; cb = 0.78;        // 淡粉
        }
        const s = (0.35 + 0.45 * v) * facing + 0.12;
        push(out, x, y, z, cr * s, cg * s, cb * s,
          0.85 + Math.random() * 1.2, Math.random());
      }
    }
    // 每层裙边的亮点，像雪霜积在松枝上（帮助看出层级）
    for (let i = 0; i < 220; i++) {
      const a = Math.random() * TAU;
      const rr = rBottom * (0.98 + Math.random() * 0.06);
      const y = yBase - 0.26 + Math.random() * 0.14;
      const b = 0.62 + Math.random() * 0.38;
      push(out, Math.cos(a) * rr, y, Math.sin(a) * rr,
        0.82 * b, 0.94 * b, 1.0 * b, 1.2 + Math.random() * 1.6, Math.random());
    }
  }

  // 2) 内部深色针叶：填充体积，让外缘亮点更突出
  for (let i = 0; i < 2000; i++) {
    const t = Math.pow(Math.random(), 0.8);
    const y = Y0 + t * H;
    const maxR = R0 * Math.pow(1 - t * 0.92, 0.92);
    const a = Math.random() * TAU;
    const r = maxR * Math.random() * 0.62;
    const s = 0.26 + Math.random() * 0.26;
    push(out, Math.cos(a) * r, y, Math.sin(a) * r,
      0.18 * s, 0.52 * s, 0.62 * s, 0.8 + Math.random() * 1.0, Math.random());
  }

  // 3) 暖金灯串：绕着树身盘旋而下
  const LIGHTS = 1500;
  for (let i = 0; i < LIGHTS; i++) {
    const u = (i + 0.5) / LIGHTS;
    const t = u;
    const y = Y0 + 0.25 + t * (H - 0.55);
    const R = R0 * Math.pow(1 - t * 0.92, 0.92) * 1.02;
    const a = u * TAU * 5.5 + 0.4;
    push(out, Math.cos(a) * R, y + (Math.random() - 0.5) * 0.12, Math.sin(a) * R,
      1.0, 0.74 + Math.random() * 0.18, 0.36 + Math.random() * 0.2,
      2.0 + Math.random() * 1.5, Math.random());
  }

  // 4) 彩色挂饰球：点缀在树身中下部
  const ORNA = 420;
  const ornColors = [
    [1.0, 0.3, 0.36],
    [1.0, 0.8, 0.38],
    [0.36, 0.68, 1.0],
    [1.0, 0.52, 0.82],
    [0.55, 1.0, 0.72],
  ];
  for (let i = 0; i < ORNA; i++) {
    const t = Math.pow(Math.random(), 0.8) * 0.9;
    const y = Y0 + 0.35 + t * (H - 0.8);
    const R = R0 * Math.pow(1 - t * 0.92, 0.92) * 1.03;
    const a = Math.random() * TAU;
    const c = ornColors[(Math.random() * ornColors.length) | 0];
    push(out, Math.cos(a) * R, y, Math.sin(a) * R,
      c[0], c[1], c[2], 2.6 + Math.random() * 1.8, Math.random());
  }

  // 5) 环绕树身的星尘彩屑
  const dustColors = [
    [0.82, 0.94, 1.0],
    [0.55, 0.8, 1.0],
    [1.0, 0.86, 0.6],
    [1.0, 0.62, 0.74],
  ];
  for (let i = 0; i < 3500; i++) {
    const a = Math.random() * TAU;
    const r = 2.4 + Math.pow(Math.random(), 0.72) * 8.6;
    const y = -4.4 + Math.random() * 10.0;
    const c = dustColors[(Math.random() * dustColors.length) | 0];
    push(out, Math.cos(a) * r, y, Math.sin(a) * r * 0.72 - 0.8,
      c[0], c[1], c[2], 1.1 + Math.random() * 2.3, Math.random());
  }

  // 6) 树顶星
  for (let i = 0; i < 300; i++) {
    const a = Math.random() * TAU;
    const rr = Math.pow(Math.random(), 0.6) * 0.62;
    push(out, Math.cos(a) * rr, 4.32 + Math.sin(a) * rr * 0.8, Math.sin(a) * rr,
      1.0, 0.86, 0.58, 1.4 + Math.random() * 2.0, Math.random());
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
