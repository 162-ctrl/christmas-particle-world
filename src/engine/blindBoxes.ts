/**
 * blindBoxes.ts — 挂在圣诞树上的"祝福盲盒"
 *
 * 参考「拆盲盒」的玩法：树上挂几只带问号的礼物小盒，点一下（或右手握拳选中）
 * 就弹出一句随机圣诞祝福。视觉上用 canvas 画成贴图 Sprite，跟随树一起摆动的
 * stage 层，不增加粒子负担。
 */

import * as THREE from 'three';

export interface BlindBox {
  id: number;
  sprite: THREE.Sprite;
  material: THREE.SpriteMaterial;
  baseY: number;
  phase: number;
  opened: boolean;
  pulse: number;
}

const SIZE = 256;
const BOX_SCALE = 0.78;

function drawBox(kind: number): HTMLCanvasElement {
  const cv = document.createElement('canvas');
  cv.width = cv.height = SIZE;
  const ctx = cv.getContext('2d')!;
  const w = SIZE;
  const cx = w * 0.5;
  const cy = w * 0.52;
  const r = w * 0.36;

  // 柔和的金色光晕（半径必须小于画布一半，否则会被裁成灰方块）
  const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.44);
  glow.addColorStop(0, 'rgba(255,210,130,0.42)');
  glow.addColorStop(0.5, 'rgba(255,180,90,0.16)');
  glow.addColorStop(1, 'rgba(255,180,90,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, w);

  const bodies = ['#b8323f', '#2f6fb8', '#2f8a5f', '#8b47b5'];
  const body = bodies[kind % bodies.length];
  const x0 = w * 0.2;
  const y0 = w * 0.38;
  const bw = w * 0.6;
  const bh = w * 0.42;

  // 盒身
  const grad = ctx.createLinearGradient(x0, y0, x0 + bw, y0 + bh);
  grad.addColorStop(0, 'rgba(255,255,255,0.28)');
  grad.addColorStop(0.4, body);
  grad.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(x0, y0, bw, bh, w * 0.05);
  ctx.fill();

  // 盒盖
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.roundRect(x0 - w * 0.03, y0 - w * 0.1, bw + w * 0.06, w * 0.14, w * 0.03);
  ctx.fill();

  // 金色缎带
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(w * 0.46, y0 - w * 0.1, w * 0.08, bh + w * 0.1);
  ctx.fillRect(x0, y0 + w * 0.02, bw, w * 0.06);

  // 蝴蝶结
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = w * 0.045;
  ctx.beginPath();
  ctx.ellipse(w * 0.39, y0 - w * 0.13, w * 0.1, w * 0.06, -0.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(w * 0.61, y0 - w * 0.13, w * 0.1, w * 0.06, 0.5, 0, Math.PI * 2);
  ctx.stroke();

  // 中心的问号徽章
  ctx.fillStyle = 'rgba(10,16,36,0.78)';
  ctx.beginPath();
  ctx.arc(cx, cy + w * 0.02, r * 0.36, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,150,0.9)';
  ctx.lineWidth = w * 0.025;
  ctx.stroke();
  ctx.fillStyle = '#ffe6ad';
  ctx.font = `bold ${Math.round(w * 0.3)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('?', cx, cy + w * 0.03);
  return cv;
}

/** 在圣诞树正面挂 6 只盲盒 */
export function createBlindBoxes(): BlindBox[] {
  const out: BlindBox[] = [];
  const spots = [
    { y: 2.15, a: -0.5 },
    { y: 1.4, a: 0.56 },
    { y: 0.3, a: -0.66 },
    { y: -0.6, a: 0.5 },
    { y: -1.5, a: -0.38 },
    { y: -2.35, a: 0.64 },
  ];
  const textures: THREE.Texture[] = [];
  for (let k = 0; k < 4; k++) {
    const tex = new THREE.CanvasTexture(drawBox(k));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    textures.push(tex);
  }
  spots.forEach((s, i) => {
    const t = (s.y + 3.6) / 7.2;
    const tier = 0.86 + 0.14 * Math.sin(t * 24.0 + 1.2);
    const radius = 3.62 * (1 - t * 0.88) * tier * 0.92;
    const mat = new THREE.SpriteMaterial({
      map: textures[i % textures.length],
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.set(Math.sin(s.a) * radius, s.y, Math.cos(s.a) * radius + 0.12);
    sprite.scale.setScalar(BOX_SCALE);
    out.push({ id: i, sprite, material: mat, baseY: s.y, phase: i * 1.31, opened: false, pulse: 0 });
  });
  return out;
}

/** 每帧：轻微上下浮动 + 被拆开时脉冲一下 */
export function updateBlindBoxes(boxes: BlindBox[], t: number, dt: number): void {
  for (const b of boxes) {
    b.sprite.position.y = b.baseY + Math.sin(t * 1.1 + b.phase) * 0.08;
    b.pulse = Math.max(0, b.pulse - dt * 2.2);
    const s = BOX_SCALE * (1 + b.pulse * 0.35) * (b.opened ? 1.08 : 1);
    b.sprite.scale.setScalar(s);
    b.material.opacity = 0.9 + 0.1 * Math.sin(t * 1.6 + b.phase);
  }
}

export function disposeBlindBoxes(boxes: BlindBox[]): void {
  for (const b of boxes) {
    const map = b.material.map;
    b.material.dispose();
    map?.dispose();
  }
}
