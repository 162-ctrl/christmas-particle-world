import * as THREE from 'three';

export interface Fireworks {
  group: THREE.Group;
  update(t: number, pr: number): void;
  dispose: () => void;
}

const vert = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute vec3 aOrigin;
  attribute vec3 aDir;
  attribute vec3 aColor;
  attribute float aSpeed;
  attribute float aStart;
  attribute float aSize;
  attribute float aSeed;
  varying vec3 vColor;
  varying float vA;

  void main() {
    float period = 5.5;
    float life = 2.6;
    float age = mod(uTime - aStart + period * 10.0, period);
    float k = clamp(age / life, 0.0, 1.0);
    float ease = 1.0 - pow(1.0 - k, 2.4);
    vec3 p = aOrigin + aDir * (aSpeed * ease);
    p.y -= 1.3 * k * k;
    p += vec3(sin(uTime * 3.0 + aSeed * 12.0), cos(uTime * 2.5 + aSeed * 9.0), 0.0) * 0.12 * k;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uPixelRatio * 42.0 / max(1.0, -mv.z), 1.5, 9.0 * uPixelRatio);
    vColor = aColor;
    float fade = smoothstep(0.0, 0.05, k) * (1.0 - smoothstep(0.62, 1.0, k));
    vA = k < 1.0 ? fade : 0.0;
  }
`;

const frag = /* glsl */ `
  varying vec3 vColor;
  varying float vA;
  void main() {
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    float a = exp(-d * d * 8.0);
    gl_FragColor = vec4(vColor * 1.55, a * vA);
  }
`;

export function createFireworks(): Fireworks {
  const group = new THREE.Group();
  const bursts: { origin: [number, number, number]; start: number; color: [number, number, number]; speed: number; count: number }[] = [
    { origin: [-7.8, 3.3, -2.5], start: 0.2, color: [1.0, 0.8, 0.42], speed: 3.5, count: 180 },
    { origin: [7.8, 2.9, -2.8], start: 0.8, color: [1.0, 0.5, 0.66], speed: 3.1, count: 180 },
    { origin: [-4.8, 5.8, -4.5], start: 1.4, color: [0.55, 0.88, 1.0], speed: 3.3, count: 170 },
    { origin: [5.4, 5.2, -4.5], start: 2.0, color: [1.0, 0.9, 0.72], speed: 3.4, count: 170 },
    { origin: [0.2, 6.6, -5.5], start: 2.6, color: [0.72, 0.66, 1.0], speed: 3.1, count: 170 },
    { origin: [-6.2, 1.6, -3.5], start: 3.2, color: [1.0, 0.66, 0.36], speed: 2.9, count: 160 },
    { origin: [6.4, 1.6, -3.5], start: 3.8, color: [0.6, 1.0, 0.84], speed: 2.9, count: 160 },
    { origin: [-2.4, 7.2, -6.5], start: 4.4, color: [0.82, 0.72, 1.0], speed: 3.2, count: 160 },
    { origin: [2.4, 7.2, -6.5], start: 5.0, color: [1.0, 0.68, 0.8], speed: 3.2, count: 160 },
  ];
  const total = bursts.reduce((s, b) => s + b.count, 0);
  const pos = new Float32Array(total * 3);
  const orig = new Float32Array(total * 3);
  const dir = new Float32Array(total * 3);
  const col = new Float32Array(total * 3);
  const speed = new Float32Array(total);
  const start = new Float32Array(total);
  const size = new Float32Array(total);
  const seed = new Float32Array(total);
  let o = 0;
  for (const b of bursts) {
    for (let i = 0; i < b.count; i++) {
      orig[o * 3] = b.origin[0];
      orig[o * 3 + 1] = b.origin[1];
      orig[o * 3 + 2] = b.origin[2];
      const a = Math.random() * Math.PI * 2;
      const e = Math.acos(2 * Math.random() - 1);
      dir[o * 3] = Math.sin(e) * Math.cos(a);
      dir[o * 3 + 1] = Math.cos(e) * 0.85;
      dir[o * 3 + 2] = Math.sin(e) * Math.sin(a) * 0.6;
      const jitter = 0.75 + Math.random() * 0.45;
      col[o * 3] = b.color[0] * jitter;
      col[o * 3 + 1] = b.color[1] * jitter;
      col[o * 3 + 2] = b.color[2] * jitter;
      speed[o] = b.speed * (0.75 + Math.random() * 0.5);
      start[o] = b.start;
      size[o] = 2.2 + Math.random() * 2.8;
      seed[o] = Math.random();
      o++;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aOrigin', new THREE.BufferAttribute(orig, 3));
  geo.setAttribute('aDir', new THREE.BufferAttribute(dir, 3));
  geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aSpeed', new THREE.BufferAttribute(speed, 1));
  geo.setAttribute('aStart', new THREE.BufferAttribute(start, 1));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: window.devicePixelRatio || 1 },
    },
    vertexShader: vert,
    fragmentShader: frag,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  group.add(points);

  return {
    group,
    update: (t: number, pr: number) => {
      mat.uniforms.uTime.value = t;
      mat.uniforms.uPixelRatio.value = pr;
    },
    dispose: () => {
      geo.dispose();
      mat.dispose();
    },
  };
}
