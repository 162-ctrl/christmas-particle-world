/**
 * worldscape.ts — 远景：极光帘幕 + 雪山剪影 + 冰湖地面
 *
 * 只有圣诞树场景用得到，其它场景保持干净。
 *   · 极光：几张竖直面片，细密的垂帘光线 + 上亮下淡，加法混合；
 *   · 雪山：三层平滑山脊剪影，雪线随山脊起伏，越远越淡；
 *   · 地面：深蓝冰湖，映出极光、树底光晕和雪面微光，让画面有"落地"的纵深。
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
    float t = uTime * 0.045;
    // 窗帘轻微左右摆动
    uv.x += sin(uv.y * 5.0 + t * 2.2) * 0.028;

    // 帘幕走向：低频波浪决定"哪里亮"，高频正弦拉出一条条竖直光丝
    float n1 = fbm(vec2(uv.x * 5.2 + t * 1.3, uv.y * 1.15 - t * 0.7));
    float n2 = fbm(vec2(uv.x * 13.0 - t * 1.9, uv.y * 2.1 + t * 0.5));
    float rayPhase = fbm(vec2(uv.x * 6.0 + t * 0.6, uv.y * 1.4 + t * 0.3)) * 7.0;
    float rays = 0.5 + 0.5 * sin(uv.x * 86.0 + rayPhase + sin(uv.y * 5.0 + t * 2.0) * 1.4);
    rays = pow(rays, 1.7);

    float streak = pow(clamp(n1 * 0.78 + n2 * 0.46, 0.0, 1.0), 2.5);
    float main = smoothstep(0.44, 0.86, n1 + n2 * 0.22);
    // 上亮下淡：像从夜空垂下来的光帘
    float curtain = smoothstep(0.02, 0.7, uv.y) * (1.0 - smoothstep(0.86, 1.0, uv.y));
    // 面片边缘宽一点淡出，避免看到矩形边
    float edge = smoothstep(0.0, 0.26, uv.x) * smoothstep(1.0, 0.74, uv.x)
               * smoothstep(0.0, 0.22, uv.y) * smoothstep(1.0, 0.78, uv.y);
    float a = (streak * 0.42 + main * 0.74) * (0.42 + 0.58 * rays) * curtain * edge;

    vec3 col = mix(uColorA, uColorB, smoothstep(0.1, 0.9, uv.y + 0.06 * sin(uv.x * 6.0 + t * 3.0)));
    col += vec3(0.28, 0.82, 0.72) * pow(rays, 2.0) * main * 0.34;
    gl_FragColor = vec4(col * (0.82 + 0.5 * streak), a * uIntensity * uReady);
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
    { x: -13, y: 8.8, z: -24, w: 32, h: 11, rotY: 0.5, rotZ: -0.04, inten: 0.54, a: '#4fe3b8', b: '#7a5cff' },
    { x: 12.5, y: 8.3, z: -27, w: 34, h: 12, rotY: -0.42, rotZ: 0.04, inten: 0.5, a: '#52d7c0', b: '#c46cff' },
    { x: -2, y: 9.8, z: -35, w: 46, h: 10, rotY: 0.08, rotZ: -0.015, inten: 0.24, a: '#3fb7a0', b: '#6a5fd0' },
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
  uniform vec3 uSnow;
  uniform vec3 uHaze;
  uniform float uFade;
  varying float vTop;
  varying vec3 vPos;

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
    return noise(p) * 0.55 + noise(p * 2.1) * 0.3 + noise(p * 4.3) * 0.15;
  }

  void main(){
    // 平滑分形噪声：不再是块状像素，雪线像真实的雪坡蜿蜒
    float n = fbm(vec2(vPos.x * 0.22, vPos.y * 0.42));
    // 山体：底部融入夜雾，往上过渡到深蓝岩石
    vec3 body = mix(uHaze, uBody, smoothstep(0.0, 0.62, vTop));
    // 雪线随山脊起伏，雪顶亮、雪脚暗
    float line = 0.78 + (n - 0.5) * 0.24 + sin(vPos.x * 0.17 + 1.3) * 0.04;
    float snow = smoothstep(line - 0.08, line + 0.12, vTop);
    vec3 snowCol = mix(uSnow * 0.38, uSnow, smoothstep(line, 1.0, vTop));
    // 朝上的脊线一点冷色轮廓光
    float rim = smoothstep(0.975, 1.0, vTop) * (0.45 + 0.55 * n);
    // 山体受光面：左侧略亮，右侧更暗，增加体积
    float facing = 0.55 + 0.45 * smoothstep(-18.0, 18.0, -vPos.x);
    vec3 col = mix(body * (0.72 + 0.5 * facing), snowCol, snow * 0.74);
    col += uRim * rim * 0.3;
    // 轻微细颗粒，避免大面积纯色
    col += (noise(vPos.xy * 18.0) - 0.5) * 0.016;
    // 山脚再压一点雾
    col = mix(col, uHaze, smoothstep(0.22, 0.0, vTop) * 0.35);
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

  // 雪山立在冰湖地平线上（地面 y = -3.95）
  const base = -4.1;
  const layers = [
    { z: -20, height: 4.2, color: '#1c2c48', rim: '#9ac8f2', snow: '#b8c9e2', haze: '#0c1628', jag: 1.0, span: 34 },
    { z: -26, height: 5.2, color: '#13203a', rim: '#7fb2e8', snow: '#8fa5c8', haze: '#080f1f', jag: 1.25, span: 46 },
    { z: -33, height: 6.2, color: '#0b1629', rim: '#5a8fc9', snow: '#6a7fa4', haze: '#050a15', jag: 1.5, span: 60 },
  ];

  for (const L of layers) {
    const N = 640;
    const x0 = -L.span;
    const x1 = L.span;
    const pos: number[] = [];
    const top: number[] = [];

    const ridge = (x: number) => {
      const u = (x - x0) / (x1 - x0);
      const s = x * L.jag;
      const ph = L.z * 0.37;
      // 大山峰 + 中山肩 + 细山脊：用平滑网格细分，避免锯齿和块状噪声
      const j =
        0.34 +
        0.32 * Math.abs(Math.sin(s * 0.1 + ph)) +
        0.17 * Math.abs(Math.sin(s * 0.27 + ph * 1.3 + 1.1)) +
        0.09 * Math.abs(Math.sin(s * 0.62 + ph * 0.7 + 2.3)) +
        0.04 * Math.abs(Math.sin(s * 1.45 + ph));
      const env = 0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, Math.max(0, u)));
      return base + L.height * Math.min(1.12, j) * env;
    };

    for (let i = 0; i < N; i++) {
      const xa = x0 + ((x1 - x0) * i) / N;
      const xb = x0 + ((x1 - x0) * (i + 1)) / N;
      const ha = ridge(xa);
      const hb = ridge(xb);
      pos.push(xa, base, 0, xa, ha, 0, xb, hb, 0);
      top.push(0, 1, 1);
      pos.push(xa, base, 0, xb, hb, 0, xb, base, 0);
      top.push(0, 1, 0);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('aTop', new THREE.Float32BufferAttribute(top, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uBody: { value: new THREE.Color(L.color) },
        uRim: { value: new THREE.Color(L.rim) },
        uSnow: { value: new THREE.Color(L.snow) },
        uHaze: { value: new THREE.Color(L.haze) },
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
  }

  return { group, uniforms };
}

/* ------------------------------- 冰湖地面 -------------------------------- */

const groundVert = /* glsl */ `
  varying vec3 vWorld;
  void main(){
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const groundFrag = /* glsl */ `
  uniform float uTime;
  uniform vec3 uHorizon;
  varying vec3 vWorld;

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
    return noise(p) * 0.55 + noise(p * 2.1) * 0.3 + noise(p * 4.3) * 0.15;
  }

  void main(){
    vec2 p = vWorld.xz;
    float t = uTime;
    float r = length(vec2(p.x, p.z + 1.8));

    // 冰面下方的缓慢波纹，被拉成横向的细长光丝
    float wave = sin(p.z * 0.52 + sin(p.x * 0.3 + t * 0.22) * 1.4 + t * 0.5) * 0.5 + 0.5;
    float wave2 = fbm(vec2(p.x * 0.16, p.z * 0.34 + t * 0.07));
    float shimmer = smoothstep(0.52, 0.96, wave * 0.62 + wave2 * 0.48);

    // 远处映着极光的冷暖光带
    float far = smoothstep(2.0, 46.0, -p.z);
    float band = sin(p.x * 0.2 + wave * 1.8 + t * 0.28) * 0.5 + 0.5;
    vec3 aur = mix(vec3(0.16, 0.56, 0.52), vec3(0.38, 0.28, 0.76), smoothstep(0.3, 0.82, band));

    vec3 col = vec3(0.014, 0.030, 0.065);
    col += vec3(0.07, 0.15, 0.27) * shimmer * (0.35 + 0.65 * far);
    col += aur * pow(band, 3.0) * far * 0.95 * (0.55 + 0.45 * wave);

    // 树底映下来的蓝白光池 + 一圈暖金反光
    float glow = exp(-dot(p * vec2(0.52, 0.36), p * vec2(0.52, 0.36)) * 0.45);
    col += vec3(0.32, 0.58, 0.95) * glow * 0.55;
    col += vec3(0.92, 0.68, 0.34) * exp(-length(vec2(p.x, p.z - 0.4)) * 0.55) * 0.10;

    // 树与极光在冰面上的竖向倒影光柱
    float refl = exp(-abs(p.x) * 0.22) * smoothstep(-48.0, -4.0, p.z) * (0.45 + 0.55 * wave2);
    col += vec3(0.22, 0.42, 0.78) * refl * 0.55;

    // 以树为圆心的一圈圈冰面涟漪
    float rings = 0.5 + 0.5 * sin(r * 4.6 - t * 1.5);
    col += vec3(0.5, 0.78, 1.0) * smoothstep(0.45, 0.95, rings) * exp(-r * 0.22) * 0.3;

    // 冰面细碎星点反光
    vec2 cell = floor(p * 24.0);
    float sp = step(0.9945, hash(cell));
    float tw = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(t * 2.1 + hash(cell + 3.0) * 26.0), 2.0);
    col += vec3(0.7, 0.86, 1.0) * sp * tw * 1.0;

    // 远处融入地平线夜色
    float hz = smoothstep(40.0, 88.0, -p.z);
    col = mix(col, uHorizon, hz * 0.92);
    // 远处一点点水汽亮线
    col += vec3(0.08, 0.14, 0.22) * exp(-abs(p.z + 40.0) * 0.06) * 0.35;
    col += vec3(0.12, 0.2, 0.32) * exp(-abs(p.z + 33.0) * 0.09) * 0.45;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export interface Ground {
  mesh: THREE.Mesh;
  uniforms: { uTime: { value: number } };
}

export function createGround(): Ground {
  const uniforms = { uTime: { value: 0 } };
  const geo = new THREE.PlaneGeometry(220, 150, 1, 1);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: uniforms.uTime,
      uHorizon: { value: new THREE.Color('#070d1c') },
    },
    vertexShader: groundVert,
    fragmentShader: groundFrag,
    transparent: false,
    depthWrite: true,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(0, -3.95, -45);
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}
