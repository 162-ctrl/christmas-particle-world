/**
 * worldscape.ts — 远景：极光帘幕 + 雪山剪影
 *
 * 之前这两层是"粒子堆"出来的，远看像雾。这里改成真正的几何体 + 着色器：
 *   · 极光：几张大的竖直面片，用 fbm 噪声画成向下垂的光帘，加法混合叠出光幕；
 *   · 雪山：三层从高到低的剪影，山体深蓝、脊线带冷色轮廓光，越远越淡。
 * 只有圣诞树场景用得到，其它场景保持干净。
 */

import * as THREE from 'three';

/* ------------------------------- 极光 -------------------------------- */

const auroraVert = /* glsl */ `
  varying vec2 vUv;
  void main(){
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const auroraFrag = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform float uReady;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;

  float hash(vec2 p){
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float noise(vec2 p){
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p){
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++){
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main(){
    vec2 uv = vUv;
    float t = uTime * 0.06;

    // 光帘：横向拉长的噪声 + 竖直方向流动，形成一条条垂下来的丝
    float n1 = fbm(vec2(uv.x * 9.0 + t * 1.7, uv.y * 1.1 - t));
    float n2 = fbm(vec2(uv.x * 19.0 - t * 2.3, uv.y * 1.9 + t * 0.5));

    // 帘幕的"上亮下淡"：顶部最亮，越往下越散
    float topFade = smoothstep(0.0, 0.28, uv.y) * (1.0 - smoothstep(0.72, 1.0, uv.y));
    float streak = pow(clamp(n1 * 0.75 + n2 * 0.55, 0.0, 1.0), 2.4);
    // 几道更亮的"主帘"
    float main = smoothstep(0.42, 0.92, n1) * smoothstep(0.1, 0.55, uv.y);

    // 面片边缘必须淡出，否则会看到一块矩形板的硬边
    float edge = smoothstep(0.0, 0.16, uv.x) * smoothstep(1.0, 0.84, uv.x)
               * smoothstep(0.0, 0.12, uv.y) * smoothstep(1.0, 0.9, uv.y);
    float a = (streak * 0.75 + main * 0.7) * topFade * edge;
    vec3 col = mix(uColorA, uColorB, clamp(uv.y * 1.15, 0.0, 1.0));
    gl_FragColor = vec4(col * (0.7 + 0.6 * streak), a * uIntensity * uReady);
  }
`;

export interface Aurora {
  group: THREE.Group;
  uniforms: { uTime: { value: number }; uReady: { value: number } };
}

export function createAurora(): Aurora {
  const group = new THREE.Group();
  const uniforms = { uTime: { value: 0 }, uReady: { value: 1 } };

  const layers = [
    { x: -2, y: 9.0, z: -22, w: 44, h: 12, rotY: 0.16, rotZ: -0.05, inten: 0.42, a: '#6cebc8', b: '#8a7bff' },
    { x: 7, y: 8.0, z: -28, w: 52, h: 14, rotY: -0.1, rotZ: 0.03, inten: 0.3, a: '#59cfff', b: '#a97cff' },
    { x: -10, y: 7.2, z: -35, w: 62, h: 16, rotY: 0.26, rotZ: -0.02, inten: 0.2, a: '#8ee6a8', b: '#6d9fff' },
  ];

  for (const l of layers) {
    const geo = new THREE.PlaneGeometry(l.w, l.h, 1, 1);
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: uniforms.uTime,
        uReady: uniforms.uReady,
        uIntensity: { value: l.inten },
        uColorA: { value: new THREE.Color(l.a) },
        uColorB: { value: new THREE.Color(l.b) },
      },
      vertexShader: auroraVert,
      fragmentShader: auroraFrag,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(l.x, l.y, l.z);
    mesh.rotation.set(0, l.rotY, l.rotZ);
    group.add(mesh);
  }

  return { group, uniforms };
}

/* ------------------------------- 雪山 -------------------------------- */

const mountainVert = /* glsl */ `
  attribute float aTop;
  varying float vTop;
  varying vec3 vPos;
  void main(){
    vTop = aTop;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const mountainFrag = /* glsl */ `
  uniform vec3 uBody;
  uniform vec3 uRim;
  uniform float uFade;
  varying float vTop;
  varying vec3 vPos;
  void main(){
    // 山体：底部更暗、往上逐渐透出一点蓝；脊线附近叠冷色轮廓光
    vec3 body = mix(uBody * 0.32, uBody * 0.62, smoothstep(0.0, 0.75, vTop));
    float rim = smoothstep(0.93, 1.0, vTop);
    vec3 col = mix(body, uRim, rim * 0.85);
    // 细碎的"雪粒"：按位置做一点高频抖动，避免剪影太平
    float grain = fract(sin(dot(vPos.xy, vec2(12.9898, 78.233))) * 43758.5453);
    col += (grain - 0.5) * 0.018;
    gl_FragColor = vec4(col * uFade, 1.0);
  }
`;

export interface Mountains {
  group: THREE.Group;
  uniforms: { uFade: { value: number } };
}

export function createMountains(): Mountains {
  const group = new THREE.Group();
  const uniforms = { uFade: { value: 1 } };

  const layers = [
    { z: -20, base: -14.0, height: 7.2, color: '#1b2b4a', rim: '#9ad6ff', alpha: 1.0, jag: 1.0, span: 34 },
    { z: -26, base: -14.0, height: 7.7, color: '#142238', rim: '#79bdf3', alpha: 0.9, jag: 1.3, span: 44 },
    { z: -33, base: -14.0, height: 8.2, color: '#0d1726', rim: '#5f9fe0', alpha: 0.8, jag: 1.6, span: 56 },
  ];

  for (const L of layers) {
    const N = 220;
    const x0 = -L.span;
    const x1 = L.span;
    const pos: number[] = [];
    const top: number[] = [];

    const ridge = (x: number) => {
      const u = (x - x0) / (x1 - x0);
      const j =
        0.55 +
        0.34 * Math.abs(Math.sin(x * 0.32 * L.jag + L.z)) +
        0.24 * Math.abs(Math.sin(x * 0.83 * L.jag + L.z * 1.7)) +
        0.1 * Math.abs(Math.sin(x * 1.9 + L.z * 0.6));
      // 中间高、两端低的山谷轮廓
      const envelope = 0.42 + 0.5 * Math.sin(Math.PI * Math.min(1, Math.max(0, u)));
      return L.base + L.height * Math.min(1.25, j) * envelope;
    };

    for (let i = 0; i < N; i++) {
      const xa = x0 + ((x1 - x0) * i) / N;
      const xb = x0 + ((x1 - x0) * (i + 1)) / N;
      const ha = ridge(xa);
      const hb = ridge(xb);
      // 两个三角形拼一段山体
      pos.push(xa, L.base, 0, xa, ha, 0, xb, hb, 0);
      top.push(0, 1, 1);
      pos.push(xa, L.base, 0, xb, hb, 0, xb, L.base, 0);
      top.push(0, 1, 0);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('aTop', new THREE.Float32BufferAttribute(top, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uBody: { value: new THREE.Color(L.color) },
        uRim: { value: new THREE.Color(L.rim) },
        uFade: uniforms.uFade,
      },
      vertexShader: mountainVert,
      fragmentShader: mountainFrag,
      transparent: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.z = L.z;
    mesh.frustumCulled = false;
    group.add(mesh);
    void L.alpha;
  }

  return { group, uniforms };
}
