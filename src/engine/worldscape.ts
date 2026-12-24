/**
 * worldscape.ts — 远景：极光帘幕 + 雪山剪影
 *
 * 只有圣诞树场景用得到，其它场景保持干净。
 *   · 极光：几张竖直面片，细密的垂帘光线 + 上亮下淡，加法混合；
 *   · 雪山：三层剪影，雪线随山脊起伏，越远越淡。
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

    // 帘幕走向：低频波浪决定"哪里亮"，高频正弦拉出一条条竖直光丝
    float n1 = fbm(vec2(uv.x * 5.2 + t * 1.3, uv.y * 1.15 - t * 0.7));
    float n2 = fbm(vec2(uv.x * 13.0 - t * 1.9, uv.y * 2.1 + t * 0.5));
    float rayPhase = fbm(vec2(uv.x * 6.0 + t * 0.6, uv.y * 1.4 + t * 0.3)) * 7.0;
    float rays = 0.5 + 0.5 * sin(uv.x * 86.0 + rayPhase + sin(uv.y * 5.0 + t * 2.0) * 1.4);
    rays = pow(rays, 1.6);

    float streak = pow(clamp(n1 * 0.78 + n2 * 0.46, 0.0, 1.0), 2.6);
    float main = smoothstep(0.44, 0.86, n1 + n2 * 0.22);
    // 上亮下淡：像从夜空垂下来的光帘
    float curtain = smoothstep(0.02, 0.72, uv.y) * (1.0 - smoothstep(0.88, 1.0, uv.y));
    // 面片边缘淡出
    float edge = smoothstep(0.0, 0.2, uv.x) * smoothstep(1.0, 0.8, uv.x)
               * smoothstep(0.0, 0.2, uv.y) * smoothstep(1.0, 0.82, uv.y);
    float a = (streak * 0.45 + main * 0.7) * (0.45 + 0.55 * rays) * curtain * edge;

    vec3 col = mix(uColorA, uColorB, smoothstep(0.12, 0.88, uv.y));
    col += vec3(0.25, 0.75, 0.62) * pow(rays, 2.0) * main * 0.28;
    gl_FragColor = vec4(col * (0.8 + 0.5 * streak), a * uIntensity * uReady);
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
    { x: -13, y: 8.8, z: -24, w: 30, h: 11, rotY: 0.5, rotZ: -0.04, inten: 0.72, a: '#4fe3b8', b: '#7a5cff' },
    { x: 12.5, y: 8.3, z: -27, w: 32, h: 12, rotY: -0.42, rotZ: 0.04, inten: 0.66, a: '#52d7c0', b: '#c46cff' },
    { x: -2, y: 9.8, z: -35, w: 44, h: 10, rotY: 0.08, rotZ: -0.015, inten: 0.32, a: '#3fb7a0', b: '#6a5fd0' },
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

  void main(){
    float n = noise(vec2(vPos.x * 0.35, vPos.y * 0.55)) * 0.6
            + noise(vec2(vPos.x * 1.1, vPos.y * 1.3)) * 0.4;
    // 山体：底部融入夜雾，往上过渡到深蓝岩石
    vec3 body = mix(uHaze, uBody, smoothstep(0.0, 0.55, vTop));
    // 雪线随山脊位置起伏，雪顶亮、雪脚暗
    float line = 0.8 + (n - 0.5) * 0.16 + sin(vPos.x * 0.23 + 1.3) * 0.035;
    float snow = smoothstep(line - 0.05, line + 0.12, vTop);
    vec3 snowCol = mix(uSnow * 0.45, uSnow, smoothstep(line, 1.0, vTop));
    // 朝上的脊线一点点冷色轮廓光（很窄，不再是一圈粗蓝边）
    float rim = smoothstep(0.985, 1.0, vTop) * (0.45 + 0.55 * n);
    vec3 col = mix(body, snowCol, snow * 0.72);
    col += uRim * rim * 0.28;
    col += (hash(floor(vPos.xy * 3.0)) - 0.5) * 0.014;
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
    { z: -20, base: -14.0, height: 6.6, color: '#1a2941', rim: '#8fc4f0', snow: '#93aacb', haze: '#0d1729', jag: 1.0, span: 34 },
    { z: -26, base: -14.0, height: 7.2, color: '#111d31', rim: '#6fa8df', snow: '#7388ab', haze: '#080e1c', jag: 1.25, span: 44 },
    { z: -33, base: -14.0, height: 7.8, color: '#0a1322', rim: '#4f83bd', snow: '#57698c', haze: '#050a15', jag: 1.5, span: 56 },
  ];

  for (const L of layers) {
    const N = 260;
    const x0 = -L.span;
    const x1 = L.span;
    const pos: number[] = [];
    const top: number[] = [];

    const ridge = (x: number) => {
      const u = (x - x0) / (x1 - x0);
      // 平缓的大山脊 + 细碎的小起伏（不再是等幅锯齿）
      const j =
        0.44 +
        0.28 * Math.abs(Math.sin(x * 0.14 * L.jag + L.z * 0.7)) +
        0.12 * Math.abs(Math.sin(x * 0.38 * L.jag + L.z * 1.7)) +
        0.06 * Math.abs(Math.sin(x * 0.95 * L.jag + L.z * 0.6)) +
        0.025 * Math.abs(Math.sin(x * 2.2 + L.z));
      const envelope = 0.48 + 0.44 * Math.sin(Math.PI * Math.min(1, Math.max(0, u)));
      return L.base + L.height * Math.min(1.2, j) * envelope;
    };

    for (let i = 0; i < N; i++) {
      const xa = x0 + ((x1 - x0) * i) / N;
      const xb = x0 + ((x1 - x0) * (i + 1)) / N;
      const ha = ridge(xa);
      const hb = ridge(xb);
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
