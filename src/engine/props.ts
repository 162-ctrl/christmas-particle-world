/**
 * props.ts — 场景里漂浮的小装饰（礼物盒 / 彩球 / 铃铛）
 *
 * 参考视频里这些是"画得很实"的小物件，而不是粒子团，所以这里用 canvas
 * 程序化画出带高光的贴图，再作为 Sprite 贴在场景里 —— 比粒子团清晰得多，
 * 也不增加 GPU 负担（每张只有一张贴图 + 一个 quad）。
 */

import * as THREE from 'three';

export type PropKind = 'gift' | 'bauble' | 'bell';

const SIZE = 256;

function canvas(): { cv: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const cv = document.createElement('canvas');
  cv.width = SIZE;
  cv.height = SIZE;
  const ctx = cv.getContext('2d');
  if (!ctx) throw new Error('2d context 不可用');
  return { cv, ctx };
}

function glowDot(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string): void {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/* ------------------------------- 礼物盒 ------------------------------- */
function drawGift(body: string, ribbon: string): HTMLCanvasElement {
  const { cv, ctx } = canvas();
  const w = SIZE;
  // 盒身
  const x0 = w * 0.2;
  const y0 = w * 0.36;
  const bw = w * 0.6;
  const bh = w * 0.46;
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.roundRect(x0, y0, bw, bh, w * 0.05);
  ctx.fill();

  // 侧边阴影 + 顶部高光：体积感靠这两笔，而不是把整块压黑
  const shade = ctx.createLinearGradient(x0, y0, x0 + bw, y0 + bh);
  shade.addColorStop(0, 'rgba(255,255,255,0.22)');
  shade.addColorStop(0.45, 'rgba(255,255,255,0)');
  shade.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.roundRect(x0, y0, bw, bh, w * 0.05);
  ctx.fill();

  // 盒盖
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.roundRect(x0 - w * 0.03, y0 - w * 0.09, bw + w * 0.06, w * 0.13, w * 0.03);
  ctx.fill();

  // 竖缎带 + 横缎带（带高光）
  ctx.fillStyle = ribbon;
  ctx.fillRect(w * 0.46, y0 - w * 0.09, w * 0.08, bh + w * 0.09);
  ctx.fillRect(x0, y0 + w * 0.02, bw, w * 0.06);
  ctx.fillStyle = 'rgba(255,255,255,0.38)';
  ctx.fillRect(w * 0.47, y0 - w * 0.09, w * 0.02, bh + w * 0.09);

  // 蝴蝶结
  ctx.strokeStyle = ribbon;
  ctx.lineWidth = w * 0.045;
  ctx.beginPath();
  ctx.ellipse(w * 0.39, y0 - w * 0.12, w * 0.1, w * 0.06, -0.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(w * 0.61, y0 - w * 0.12, w * 0.1, w * 0.06, 0.5, 0, Math.PI * 2);
  ctx.stroke();

  // 环境光晕
  glowDot(ctx, w * 0.5, w * 0.55, w * 0.4, 'rgba(255,214,150,0.16)');
  return cv;
}

/* -------------------------------- 彩球 -------------------------------- */
function drawBauble(a: string, b: string): HTMLCanvasElement {
  const { cv, ctx } = canvas();
  const w = SIZE;
  const cx = w * 0.5;
  const cy = w * 0.54;
  const r = w * 0.3;

  // 半径必须 < 画布半宽（0.5W）：否则渐变被画布边缘裁断，会变成一块灰底板
  glowDot(ctx, cx, cy, Math.min(r * 1.45, w * 0.44), 'rgba(255,220,170,0.14)');

  // 球体：径向渐变 + 内阴影
  const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.42, r * 0.1, cx, cy, r);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.18, a);
  g.addColorStop(1, b);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  // 高光
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.beginPath();
  ctx.ellipse(cx - r * 0.34, cy - r * 0.4, r * 0.22, r * 0.14, -0.6, 0, Math.PI * 2);
  ctx.fill();

  // 顶部金盖
  ctx.fillStyle = '#e8c580';
  ctx.fillRect(cx - w * 0.05, cy - r - w * 0.05, w * 0.1, w * 0.07);
  ctx.strokeStyle = 'rgba(232,197,128,0.7)';
  ctx.lineWidth = w * 0.012;
  ctx.beginPath();
  ctx.arc(cx, cy - r - w * 0.06, w * 0.045, Math.PI, 0);
  ctx.stroke();
  return cv;
}

/* -------------------------------- 铃铛 -------------------------------- */
function drawBell(): HTMLCanvasElement {
  const { cv, ctx } = canvas();
  const w = SIZE;
  const cx = w * 0.5;
  const top = w * 0.3;
  const bottom = w * 0.74;

  glowDot(ctx, cx, w * 0.55, w * 0.4, 'rgba(255,226,160,0.18)');

  const g = ctx.createLinearGradient(cx - w * 0.22, top, cx + w * 0.22, bottom);
  g.addColorStop(0, '#fff3cf');
  g.addColorStop(0.45, '#f0c169');
  g.addColorStop(1, '#a5762c');

  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.07, top);
  ctx.bezierCurveTo(cx - w * 0.3, top + w * 0.1, cx - w * 0.26, bottom - w * 0.06, cx - w * 0.3, bottom);
  ctx.lineTo(cx + w * 0.3, bottom);
  ctx.bezierCurveTo(cx + w * 0.26, bottom - w * 0.06, cx + w * 0.3, top + w * 0.1, cx + w * 0.07, top);
  ctx.closePath();
  ctx.fill();

  // 铃口
  ctx.fillStyle = '#7a5420';
  ctx.beginPath();
  ctx.ellipse(cx, bottom, w * 0.3, w * 0.055, 0, 0, Math.PI * 2);
  ctx.fill();

  // 顶部提环
  ctx.strokeStyle = '#e8c580';
  ctx.lineWidth = w * 0.035;
  ctx.beginPath();
  ctx.arc(cx, top - w * 0.02, w * 0.055, Math.PI, 0);
  ctx.stroke();

  // 侧高光
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath();
  ctx.ellipse(cx - w * 0.12, top + w * 0.16, w * 0.035, w * 0.11, -0.2, 0, Math.PI * 2);
  ctx.fill();
  return cv;
}

const cache = new Map<string, THREE.Texture>();

/** 取一张装饰贴图（同色同款只画一次） */
export function propTexture(kind: PropKind, tone: number): THREE.Texture {
  const key = `${kind}:${tone}`;
  const hit = cache.get(key);
  if (hit) return hit;

  let cv: HTMLCanvasElement;
  if (kind === 'gift') {
    const bodies = ['#d8434a', '#3f74d8', '#2f9a6a', '#b64bd0'];
    const ribbons = ['#ffd88a', '#ffe1ea', '#ffd88a', '#f6e7ff'];
    cv = drawGift(bodies[tone % bodies.length], ribbons[tone % ribbons.length]);
  } else if (kind === 'bauble') {
    const a = ['#ffd98a', '#ff9ec4', '#8fd6ff', '#c2a4ff'][tone % 4];
    const b = ['#8a5a1f', '#8e2f55', '#1f4a78', '#4a2a7a'][tone % 4];
    cv = drawBauble(a, b);
  } else {
    cv = drawBell();
  }

  const tex = new THREE.Texture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  cache.set(key, tex);
  return tex;
}

export interface PropSprite {
  sprite: THREE.Sprite;
  baseY: number;
  phase: number;
  spin: number;
}

/** 生成一组漂浮小物（位置围着场景中心，尺寸随距离略变） */
export function createProps(count = 18): PropSprite[] {
  const out: PropSprite[] = [];
  const kinds: PropKind[] = ['gift', 'bauble', 'bell', 'bauble'];
  for (let i = 0; i < count; i++) {
    const kind = kinds[i % kinds.length];
    const mat = new THREE.SpriteMaterial({
      map: propTexture(kind, i),
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const sprite = new THREE.Sprite(mat);
    // 沿椭圆环绕，且刻意避开正中央（那里是树和标题）
    const a = (i / count) * Math.PI * 2 + (i % 3) * 0.19;
    const r = 7.0 + ((i * 1.9) % 3.2);
    const baseY = -2.8 + ((i * 2.7) % 5.8);
    const size = 0.3 + ((i * 0.21) % 0.26);
    sprite.position.set(Math.cos(a) * r, baseY, Math.sin(a) * r * 0.62 - 1.2);
    sprite.scale.set(size, size, 1);
    out.push({ sprite, baseY, phase: i * 0.77, spin: ((i % 5) - 2) * 0.06 });
  }
  return out;
}

/** 让它们轻轻上下浮、慢慢自转 */
export function updateProps(props: PropSprite[], t: number, fade: number): void {
  for (const p of props) {
    p.sprite.position.y = p.baseY + Math.sin(t * 0.55 + p.phase) * 0.14;
    p.sprite.material.rotation += p.spin * 0.004;
    p.sprite.material.opacity = Math.max(0, Math.min(1, fade));
    p.sprite.visible = fade > 0.01;
  }
}
