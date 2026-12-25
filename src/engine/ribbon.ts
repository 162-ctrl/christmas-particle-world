/**
 * ribbon.ts — 开场的光环螺旋（参考视频的开局）
 *
 * 视频里的树不是"淡入"出来的，而是：
 *   1. 夜空里先亮起一颗星；
 *   2. 星星周围出现一圈发光粒子环；
 *   3. 光环一圈圈拉开、绕成螺旋锥，最后收成圣诞树的轮廓；
 *   4. 星星升到树顶，树的腰部始终留着几道缓慢旋转的光带。
 *
 * 这里用一条参数化螺旋（helix）实现：每个点带 aT（0=底、1=顶），
 * 顶点着色器在"平躺光环"和"锥形螺旋"之间插值，uUnroll 从 0 走到 1 就是开场；
 * 定下来之后 uSpin 让它慢慢转，就是视频里树身上那几道光带。
 */

import * as THREE from 'three';

const ribbonVert = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uUnroll;
  uniform float uSpin;
  uniform float uAlpha;

  attribute float aT;
  attribute float aSeed;
  attribute float aSize;

  varying float vAlpha;
  varying vec3 vColor;

  const float TURNS = 5.0;
  const float TAU = 6.2831853;
  const float Y_BOT = -3.75;
  const float Y_TOP = 3.75;
  const float R_BOT = 3.58;
  const float R_TOP = 0.14;

  void main(){
    float t = aT;
    float ang = t * TURNS * TAU + uSpin;

    // 锥形螺旋：半径随高度收窄，做出"树"的轮廓
    float y = mix(Y_BOT, Y_TOP, t);
    float r = mix(R_BOT, R_TOP, pow(t, 0.82));
    vec3 helix = vec3(cos(ang) * r, y + (aSeed - 0.5) * 0.22 + sin(ang * 3.0 + aSeed * 6.0) * 0.06, sin(ang) * r);

    // 开场：所有点先聚成一圈平躺的光环（在星星高度上）
    vec3 ring = vec3(cos(ang) * 2.05, 0.55, sin(ang) * 2.05);

    // 从下往上逐层展开：底部的点先离开光环，顶部的点最后到位
    float delay = t * 0.6;
    float k = clamp((uUnroll - delay) / 0.4, 0.0, 1.0);
    k = k * k * (3.0 - 2.0 * k);

    vec3 p = mix(ring, helix, k);
    // 展开过程中轻微向外鼓一下，像被离心力甩开
    p.xz *= 1.0 + 0.12 * sin(k * 3.14159);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    // 一道明亮的"领头光"从下往上扫过，紧跟其后的点会先被点亮
    float head = uUnroll - (t * 0.6 + 0.2);
    float headGlow = exp(-pow(head * 6.0, 2.0));
    float twinkle = 0.58 + 0.42 * sin(uTime * 2.4 + aSeed * 40.0);
    vAlpha = uAlpha * (twinkle + headGlow * 0.9) * smoothstep(0.0, 0.14, t) * (1.0 - smoothstep(0.86, 1.0, t));
    // 冰蓝 → 紫 → 暖金白的渐变色带，领头处最亮
    vec3 col = mix(vec3(0.45, 0.78, 1.0), vec3(0.72, 0.5, 1.0), smoothstep(0.0, 0.55, t));
    col = mix(col, vec3(1.0, 0.86, 0.55), smoothstep(0.5, 1.0, t));
    vColor = mix(col, vec3(1.0, 0.98, 0.92), headGlow * 0.75);

    gl_PointSize = clamp(aSize * uPixelRatio * (1.0 + headGlow * 0.9) * 32.0 / max(1.0, -mv.z), 1.0, 5.5 * uPixelRatio);
  }
`;

const ribbonFrag = /* glsl */ `
  varying float vAlpha;
  varying vec3 vColor;
  void main(){
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    float a = exp(-d * d * 12.0);
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;

export interface Ribbon {
  points: THREE.Points;
  mat: THREE.ShaderMaterial;
  dispose: () => void;
}

export function createRibbon(count = 8000): Ribbon {
  const geo = new THREE.BufferGeometry();
  const tArr = new Float32Array(count);
  const seed = new Float32Array(count);
  const size = new Float32Array(count);
  const pos = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    // 让点沿螺旋均匀分布，但带一点成簇感（像视频里断续的光丝）
    const u = (i + Math.random() * 0.8) / count;
    tArr[i] = Math.min(1, Math.max(0, u));
    seed[i] = Math.random();
    size[i] = 0.8 + Math.random() * 1.4;
  }

  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aT', new THREE.BufferAttribute(tArr, 1));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uUnroll: { value: 0 },
      uSpin: { value: 0 },
      uAlpha: { value: 0 },
    },
    vertexShader: ribbonVert,
    fragmentShader: ribbonFrag,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;

  return {
    points,
    mat,
    dispose: () => {
      geo.dispose();
      mat.dispose();
    },
  };
}

/* ------------------------------- 星星 -------------------------------- */

/** 一颗四芒星贴图：核心高光 + 十字光晕 + 小圆点 */
export function starTexture(): THREE.Texture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d')!;
  const mid = size / 2;

  // 柔和外光晕
  const glow = ctx.createRadialGradient(mid, mid, 0, mid, mid, mid);
  glow.addColorStop(0, 'rgba(255,255,255,1)');
  glow.addColorStop(0.16, 'rgba(255,250,238,0.78)');
  glow.addColorStop(0.42, 'rgba(255,228,170,0.16)');
  glow.addColorStop(1, 'rgba(255,220,160,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  // 十字星芒
  ctx.globalCompositeOperation = 'lighter';
  for (const rot of [0, Math.PI / 2]) {
    ctx.save();
    ctx.translate(mid, mid);
    ctx.rotate(rot);
    const g = ctx.createLinearGradient(-mid, 0, mid, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.45, 'rgba(255,250,235,0.42)');
    g.addColorStop(0.5, 'rgba(255,255,255,1)');
    g.addColorStop(0.55, 'rgba(255,250,235,0.42)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(-mid, -1.3, size, 2.6);
    ctx.restore();
  }

  // 清晰的五角星主体
  ctx.globalCompositeOperation = 'source-over';
  const starPath = (outer: number, inner: number, rot: number) => {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = rot + (i * Math.PI) / 5 - Math.PI / 2;
      const x = mid + Math.cos(a) * r;
      const y = mid + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
  };
  ctx.save();
  ctx.shadowColor = 'rgba(190, 225, 255, 0.95)';
  ctx.shadowBlur = 22;
  starPath(size * 0.27, size * 0.115, 0);
  ctx.fillStyle = 'rgba(255, 252, 244, 0.98)';
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  starPath(size * 0.19, size * 0.075, 0);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.fill();
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
