/**
 * demoArt.ts — 程序化绘制「示例照片」
 * 用途：让用户第一眼就能看到粒子效果；像素依然来自真实绘制，不是占位图。
 */

const TAU = Math.PI * 2;

function glowDot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rgb: string,
  alpha: number,
): void {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${alpha})`);
  g.addColorStop(0.35, `rgba(${rgb},${alpha * 0.55})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

export function drawDemoArtwork(W = 640, H = 860): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('无法创建画布');

  const cx = W * 0.5;
  const groundY = H * 0.865;
  const treeTop = H * 0.155;
  const treeBase = groundY + H * 0.01;
  const halfBase = W * 0.315;
  const coneH = treeBase - treeTop;

  /* 夜空 */
  const sky = ctx.createLinearGradient(0, 0, 0, groundY);
  sky.addColorStop(0, '#050a18');
  sky.addColorStop(0.42, '#0b1430');
  sky.addColorStop(0.78, '#16224c');
  sky.addColorStop(1, '#243566');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, groundY + 2);

  /* 背景散景 */
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 44; i++) {
    const x = Math.random() * W;
    const y = Math.random() * groundY * 0.96;
    const r = 8 + Math.random() * 46;
    const p = Math.random();
    const rgb = p < 0.5 ? '255,196,126' : p < 0.8 ? '150,192,255' : '255,146,158';
    glowDot(ctx, x, y, r, rgb, 0.1 + Math.random() * 0.14);
  }

  /* 星点 */
  for (let i = 0; i < 240; i++) {
    const x = Math.random() * W;
    const y = Math.random() * groundY * 0.92;
    ctx.globalAlpha = 0.1 + Math.random() * 0.55;
    ctx.fillStyle = Math.random() < 0.22 ? '#ffe4ac' : '#d7e4ff';
    ctx.beginPath();
    ctx.arc(x, y, 0.3 + Math.random() * 1.5, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  /* 树后暖光 */
  const backGlow = ctx.createRadialGradient(cx, H * 0.46, 0, cx, H * 0.46, W * 0.62);
  backGlow.addColorStop(0, 'rgba(255,206,140,.26)');
  backGlow.addColorStop(0.42, 'rgba(255,164,92,.1)');
  backGlow.addColorStop(1, 'rgba(255,150,80,0)');
  ctx.fillStyle = backGlow;
  ctx.fillRect(0, 0, W, groundY);
  ctx.globalCompositeOperation = 'source-over';

  /* 雪地 */
  const gnd = ctx.createLinearGradient(0, groundY - 24, 0, H);
  gnd.addColorStop(0, '#42618f');
  gnd.addColorStop(0.35, '#2b3c66');
  gnd.addColorStop(1, '#111a30');
  ctx.fillStyle = gnd;
  ctx.fillRect(0, groundY - 24, W, H - groundY + 24);

  for (let i = 0; i < 7; i++) {
    const y = groundY + 10 + i * 22;
    const g = ctx.createLinearGradient(0, y - 26, 0, y + 26);
    g.addColorStop(0, `rgba(150,180,235,${0.05 + i * 0.008})`);
    g.addColorStop(1, 'rgba(120,150,210,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(W * (0.15 + i * 0.13), y, W * 0.26, 24, 0, 0, TAU);
    ctx.fill();
  }

  /* 树体剪影 */
  const body = ctx.createLinearGradient(0, treeTop, 0, treeBase);
  body.addColorStop(0, '#2f9c6c');
  body.addColorStop(0.45, '#1c6e4e');
  body.addColorStop(1, '#0b3326');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(cx, treeTop);
  ctx.quadraticCurveTo(cx - halfBase * 0.42, treeTop + coneH * 0.46, cx - halfBase, treeBase);
  ctx.lineTo(cx + halfBase, treeBase);
  ctx.quadraticCurveTo(cx + halfBase * 0.42, treeTop + coneH * 0.46, cx, treeTop);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#1a1108';
  ctx.fillRect(cx - W * 0.035, treeBase - 8, W * 0.07, H * 0.055);

  ctx.globalCompositeOperation = 'lighter';

  /* 针叶微光 */
  for (let i = 0; i < 2600; i++) {
    const t = Math.pow(Math.random(), 0.72);
    const y = treeTop + coneH * t;
    const halfW = halfBase * t * (0.55 + 0.45 * Math.sqrt(t));
    const depth = Math.random() * 2 - 1;
    const x = cx + depth * halfW;
    const front = 1 - Math.min(1, Math.abs(depth) * 0.85);
    const cool = Math.random() < 0.28;
    const rgb = cool ? '150,225,196' : '206,236,168';
    glowDot(ctx, x, y, 2.2 + Math.random() * 3.4, rgb, 0.12 + front * 0.34 + Math.random() * 0.1);
  }

  /* 螺旋彩灯 */
  const strands = 3;
  for (let s = 0; s < strands; s++) {
    const phase = (s / strands) * TAU;
    const turns = 3.1;
    for (let i = 0; i <= 420; i++) {
      const t = i / 420;
      if (t < 0.035) continue;
      const ang = t * turns * TAU + phase;
      const y = treeTop + coneH * t;
      const halfW = halfBase * t * 0.96;
      const depth = Math.cos(ang);
      if (depth < -0.2) continue;
      const x = cx + Math.sin(ang) * halfW;
      const front = (depth + 1) / 2;
      const bulb = i % 9 === 0;
      const rgb = bulb ? '255,248,220' : '255,206,138';
      glowDot(ctx, x, y, bulb ? 4.2 + front * 4.2 : 2.6, rgb, (bulb ? 0.85 : 0.4) * (0.4 + front * 0.6));
    }
  }

  /* 挂饰 */
  const ornamentColors = ['255,86,96', '255,198,92', '126,196,255', '255,132,196', '168,255,206'];
  for (let i = 0; i < 46; i++) {
    const t = 0.12 + Math.random() * 0.85;
    const y = treeTop + coneH * t;
    const halfW = halfBase * t * 0.82;
    const x = cx + (Math.random() * 2 - 1) * halfW;
    const rgb = ornamentColors[(Math.random() * ornamentColors.length) | 0];
    const r = (i % 7 === 0 ? 9 : 5) + Math.random() * 4;
    glowDot(ctx, x, y, r * 2.6, rgb, 0.3);
    glowDot(ctx, x, y, r, rgb, 0.95);
  }

  /* 树顶星 */
  {
    const sy = treeTop - H * 0.045;
    const R = W * 0.072;
    glowDot(ctx, cx, sy, R * 3.6, '255,214,150', 0.42);
    glowDot(ctx, cx, sy, R * 1.5, '255,248,224', 0.85);
    const sg = ctx.createLinearGradient(cx - R, sy - R, cx + R, sy + R);
    sg.addColorStop(0, 'rgba(255,252,236,1)');
    sg.addColorStop(0.5, 'rgba(255,226,168,.96)');
    sg.addColorStop(1, 'rgba(255,182,96,.9)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 === 0 ? R : R * 0.42;
      const px = cx + Math.cos(ang) * rr;
      const py = sy + Math.sin(ang) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  /* 地面反光 */
  for (let i = 0; i < 130; i++) {
    const x = cx + (Math.random() * 2 - 1) * halfBase * 1.05;
    const y = groundY + Math.random() * (H - groundY);
    const fade = 1 - (y - groundY) / (H - groundY);
    glowDot(ctx, x, y, 2 + Math.random() * 5, '255,192,124', 0.06 * fade + Math.random() * 0.05 * fade);
  }
  for (let i = 0; i < 340; i++) {
    const x = Math.random() * W;
    const y = groundY + Math.random() * (H - groundY) * 0.85;
    ctx.globalAlpha = 0.12 + Math.random() * 0.5;
    ctx.fillStyle = Math.random() < 0.3 ? '#ffe9c4' : '#cfe2ff';
    ctx.beginPath();
    ctx.arc(x, y, 0.4 + Math.random() * 1.3, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  /* 大气柔光 */
  const haze = ctx.createRadialGradient(cx, H * 0.42, 0, cx, H * 0.42, W * 0.75);
  haze.addColorStop(0, 'rgba(255,224,178,.10)');
  haze.addColorStop(0.55, 'rgba(180,170,255,.03)');
  haze.addColorStop(1, 'rgba(120,140,220,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, W, H);

  ctx.globalCompositeOperation = 'source-over';
  return c;
}
