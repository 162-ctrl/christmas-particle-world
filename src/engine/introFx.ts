import * as THREE from 'three';

export interface IntroFx {
  group: THREE.Group;
  update(t: number, enabled: boolean): void;
  dispose: () => void;
}

function snowflakeTexture(): THREE.Texture {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d')!;
  const mid = size / 2;
  ctx.translate(mid, mid);

  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, mid);
  glow.addColorStop(0, 'rgba(255,255,255,1)');
  glow.addColorStop(0.18, 'rgba(220,242,255,0.55)');
  glow.addColorStop(0.5, 'rgba(140,200,255,0.12)');
  glow.addColorStop(1, 'rgba(100,160,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(-mid, -mid, size, size);

  ctx.strokeStyle = 'rgba(238, 250, 255, 0.96)';
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(160, 220, 255, 0.9)';
  ctx.shadowBlur = 18;

  const branch = (len: number, width: number, offset: number) => {
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -len);
    ctx.stroke();
    const steps = [0.34, 0.55, 0.76];
    for (const f of steps) {
      const y = -len * f;
      const bl = len * (0.34 - f * 0.18);
      ctx.lineWidth = Math.max(2, width * (1 - f * 0.55));
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(dir * bl, y - bl * 0.72);
        ctx.stroke();
      }
    }
    ctx.beginPath();
    ctx.arc(0, -len, offset, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.fill();
  };

  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 6);
    branch(210, 13, 5);
    ctx.restore();
  }
  ctx.shadowBlur = 10;
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 6 + Math.PI / 6);
    ctx.strokeStyle = 'rgba(210, 235, 255, 0.7)';
    branch(120, 6, 3);
    ctx.restore();
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

function nebulaTexture(): THREE.Texture {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d')!;
  const blobs: [number, number, number, string][] = [
    [0.35, 0.42, 0.36, 'rgba(92, 72, 220, 0.42)'],
    [0.62, 0.36, 0.30, 'rgba(60, 130, 235, 0.36)'],
    [0.55, 0.62, 0.34, 'rgba(150, 70, 220, 0.30)'],
    [0.24, 0.62, 0.26, 'rgba(60, 190, 220, 0.24)'],
    [0.78, 0.58, 0.24, 'rgba(120, 90, 240, 0.24)'],
  ];
  for (const [x, y, r, color] of blobs) {
    const g = ctx.createRadialGradient(x * size, y * size, 0, x * size, y * size, r * size);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

const glowVert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const glowFrag = /* glsl */ `
  uniform float uTime;
  uniform float uAlpha;
  uniform float uRipple;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - 0.5;
    float d = length(p);
    float radial = 1.0 - smoothstep(0.0, 0.5, d);
    float ang = atan(p.y, p.x);
    float wave = 0.5 + 0.5 * sin(d * 70.0 - uTime * 2.2 + sin(ang * 6.0 + uTime * 0.5) * 0.8);
    float shimmer = 0.5 + 0.5 * sin(d * 140.0 - uTime * 3.4);
    float ripple = pow(0.5 + 0.5 * sin(d * 150.0 - uTime * 4.2), 6.0);
    vec3 cyan = vec3(0.3, 0.72, 1.0);
    vec3 gold = vec3(1.0, 0.82, 0.45);
    vec3 col = mix(cyan, gold, smoothstep(0.05, 0.32, d));
    float a = radial * radial * (0.14 + 0.24 * wave * shimmer) * uAlpha;
    a += radial * ripple * uRipple * 0.7;
    gl_FragColor = vec4(col, a);
  }
`;

const burstVert = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uStart;
  attribute vec3 aDir;
  attribute float aSpeed;
  attribute float aDelay;
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vA;
  void main() {
    float age = clamp((uTime - uStart - aDelay) / 3.4, 0.0, 1.0);
    float ease = 1.0 - pow(1.0 - age, 3.0);
    vec3 p = aDir * (aSpeed * ease);
    p.y += sin(uTime * 2.0 + aDelay * 10.0) * 0.12 * ease;
    vec4 mv = modelViewMatrix * vec4(p + vec3(0.0, 1.5, 1.2), 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uPixelRatio * (1.0 - 0.35 * age) * 40.0 / max(1.0, -mv.z), 1.0, 9.0 * uPixelRatio);
    vColor = aColor;
    vA = smoothstep(0.0, 0.08, age) * (1.0 - smoothstep(0.55, 1.0, age));
  }
`;

const burstFrag = /* glsl */ `
  varying vec3 vColor;
  varying float vA;
  void main() {
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    float a = exp(-d * d * 7.0);
    gl_FragColor = vec4(vColor, a * vA * 0.9);
  }
`;

const starBurstVert = /* glsl */ `
  uniform float uTime;
  uniform float uStart;
  uniform float uLife;
  attribute vec3 aDir;
  attribute float aSpeed;
  attribute float aDelay;
  attribute float aEnd;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vA;
  void main() {
    float age = clamp((uTime - uStart - aDelay) / uLife, 0.0, 1.0);
    float ease = 1.0 - pow(1.0 - age, 3.0);
    float tail = mix(0.35, 1.0, aEnd);
    vec3 p = aDir * aSpeed * ease * tail;
    p.y -= age * age * 0.5;
    vec4 mv = modelViewMatrix * vec4(p + vec3(0.0, 1.5, 1.4), 1.0);
    gl_Position = projectionMatrix * mv;
    vColor = aColor;
    vA = smoothstep(0.0, 0.06, age) * (1.0 - smoothstep(0.5, 1.0, age));
  }
`;

const starBurstFrag = /* glsl */ `
  varying vec3 vColor;
  varying float vA;
  void main() {
    gl_FragColor = vec4(vColor, vA * 0.85);
  }
`;

export function createIntroFx(): IntroFx {
  const group = new THREE.Group();
  const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
  const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
  const smooth = (a: number, b: number, x: number) => {
    const k = clamp01((x - a) / (b - a));
    return k * k * (3 - 2 * k);
  };

  /* ---------------- 星云背景 ---------------- */
  const nebTex = nebulaTexture();
  const nebMats: THREE.SpriteMaterial[] = [];
  const nebula: THREE.Sprite[] = [];
  const nebDefs: [number, number, number, number, number][] = [
    [-3, 4.5, -15, 38, 22],
    [5, 1.0, -18, 28, 17],
  ];
  for (const [x, y, z, w, h] of nebDefs) {
    const nm = new THREE.SpriteMaterial({
      map: nebTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0,
    });
    const s = new THREE.Sprite(nm);
    s.position.set(x, y, z);
    s.scale.set(w, h, 1);
    group.add(s);
    nebula.push(s);
    nebMats.push(nm);
  }

  /* ---------------- 中央大雪花 ---------------- */
  const snowTex = snowflakeTexture();
  const snowMat = new THREE.SpriteMaterial({
    map: snowTex,
    color: 0xffffff,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0,
  });
  const snow = new THREE.Sprite(snowMat);
  snow.position.set(0, 1.6, 1.6);
  snow.scale.setScalar(0.2);
  group.add(snow);

  /* ---------------- 周围飘动的小雪花 ---------------- */
  type SmallSnow = { sprite: THREE.Sprite; mat: THREE.SpriteMaterial; angle: number; radius: number; baseY: number; speed: number; phase: number; size: number };
  const smalls: SmallSnow[] = [];
  const SMALL_COUNT = 64;
  for (let i = 0; i < SMALL_COUNT; i++) {
    const mat = new THREE.SpriteMaterial({
      map: snowTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.set(0, 0, -4);
    group.add(sprite);
    smalls.push({
      sprite,
      mat,
      angle: (i / SMALL_COUNT) * Math.PI * 2 + Math.random() * 0.5,
      radius: 3.6 + Math.random() * 7.6,
      baseY: -2.2 + Math.random() * 8.2,
      speed: 0.1 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
      size: 0.36 + Math.random() * 1.0,
    });
  }

  /* ---------------- 雪花爆散粒子 ---------------- */
  const BURST = 2600;
  const bPos = new Float32Array(BURST * 3);
  const bDir = new Float32Array(BURST * 3);
  const bSpeed = new Float32Array(BURST);
  const bDelay = new Float32Array(BURST);
  const bSize = new Float32Array(BURST);
  const bColor = new Float32Array(BURST * 3);
  for (let i = 0; i < BURST; i++) {
    const a = Math.random() * Math.PI * 2;
    const e = (Math.random() - 0.35) * Math.PI * 0.9;
    const dx = Math.cos(a) * Math.cos(e);
    const dy = Math.sin(e);
    const dz = Math.sin(a) * Math.cos(e) * 0.55;
    bDir[i * 3] = dx;
    bDir[i * 3 + 1] = dy;
    bDir[i * 3 + 2] = dz;
    bSpeed[i] = 1.5 + Math.random() * 4.2;
    bDelay[i] = Math.random() * 0.65;
    bSize[i] = 1.3 + Math.random() * 2.6;
    const warm = Math.random();
    bColor[i * 3] = 1.0;
    bColor[i * 3 + 1] = 0.86 + 0.14 * warm;
    bColor[i * 3 + 2] = 0.55 + 0.45 * warm;
  }
  const burstGeo = new THREE.BufferGeometry();
  burstGeo.setAttribute('position', new THREE.BufferAttribute(bPos, 3));
  burstGeo.setAttribute('aDir', new THREE.BufferAttribute(bDir, 3));
  burstGeo.setAttribute('aSpeed', new THREE.BufferAttribute(bSpeed, 1));
  burstGeo.setAttribute('aDelay', new THREE.BufferAttribute(bDelay, 1));
  burstGeo.setAttribute('aSize', new THREE.BufferAttribute(bSize, 1));
  burstGeo.setAttribute('aColor', new THREE.BufferAttribute(bColor, 3));
  const burstMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: window.devicePixelRatio || 1 },
      uStart: { value: 5.3 },
    },
    vertexShader: burstVert,
    fragmentShader: burstFrag,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const burst = new THREE.Points(burstGeo, burstMat);
  burst.frustumCulled = false;
  group.add(burst);

  /* ---------------- 紫粉星爆（中心亮点 + 放射光条 + 紫雾） ---------------- */
  const STAR_RAYS = 260;
  const sbPos = new Float32Array(STAR_RAYS * 2 * 3);
  const sbDir = new Float32Array(STAR_RAYS * 2 * 3);
  const sbSpeed = new Float32Array(STAR_RAYS * 2);
  const sbDelay = new Float32Array(STAR_RAYS * 2);
  const sbEnd = new Float32Array(STAR_RAYS * 2);
  const sbColor = new Float32Array(STAR_RAYS * 2 * 3);
  for (let i = 0; i < STAR_RAYS; i++) {
    const a = Math.random() * Math.PI * 2;
    const e = (Math.random() - 0.5) * 1.15;
    const dx = Math.cos(a) * Math.cos(e);
    const dy = Math.sin(e);
    const dz = Math.sin(a) * Math.cos(e) * 0.55;
    const speed = 1.3 + Math.random() * 3.8;
    const delay = Math.random() * 0.55;
    const tone = Math.random();
    const r = 0.72 + 0.28 * tone;
    const g = 0.22 + 0.42 * tone;
    const b = 1.0;
    for (let k = 0; k < 2; k++) {
      const idx = i * 2 + k;
      sbDir[idx * 3] = dx;
      sbDir[idx * 3 + 1] = dy;
      sbDir[idx * 3 + 2] = dz;
      sbSpeed[idx] = speed;
      sbDelay[idx] = delay;
      sbEnd[idx] = k;
      sbColor[idx * 3] = r;
      sbColor[idx * 3 + 1] = g;
      sbColor[idx * 3 + 2] = b;
    }
  }
  const sbGeo = new THREE.BufferGeometry();
  sbGeo.setAttribute('position', new THREE.BufferAttribute(sbPos, 3));
  sbGeo.setAttribute('aDir', new THREE.BufferAttribute(sbDir, 3));
  sbGeo.setAttribute('aSpeed', new THREE.BufferAttribute(sbSpeed, 1));
  sbGeo.setAttribute('aDelay', new THREE.BufferAttribute(sbDelay, 1));
  sbGeo.setAttribute('aEnd', new THREE.BufferAttribute(sbEnd, 1));
  sbGeo.setAttribute('aColor', new THREE.BufferAttribute(sbColor, 3));
  const sbMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uStart: { value: 6.05 },
      uLife: { value: 2.7 },
    },
    vertexShader: starBurstVert,
    fragmentShader: starBurstFrag,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const starBurst = new THREE.LineSegments(sbGeo, sbMat);
  starBurst.frustumCulled = false;
  group.add(starBurst);

  const starCloudMat = new THREE.SpriteMaterial({
    map: nebTex,
    color: new THREE.Color(0.86, 0.36, 1.0),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0,
  });
  const starCloud = new THREE.Sprite(starCloudMat);
  starCloud.position.set(0, 1.5, 0.8);
  starCloud.scale.set(15, 11, 1);
  group.add(starCloud);

  /* ---------------- 冰面反光与外扩涟漪 ---------------- */
  const glowGeo = new THREE.PlaneGeometry(17, 17, 1, 1);
  const glowMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uAlpha: { value: 0.8 },
      uRipple: { value: 0 },
    },
    vertexShader: glowVert,
    fragmentShader: glowFrag,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  const glow = new THREE.Mesh(glowGeo, glowMat);
  glow.rotation.x = -Math.PI / 2;
  glow.position.set(0, -3.86, 0.2);
  group.add(glow);

  const ringGeo = new THREE.RingGeometry(0.94, 1.0, 84);
  const rings: THREE.Mesh[] = [];
  const ringMats: THREE.MeshBasicMaterial[] = [];
  for (let i = 0; i < 7; i++) {
    const rm = new THREE.MeshBasicMaterial({
      color: i % 2 === 0 ? 0xbfe8ff : 0xffe0a0,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const ring = new THREE.Mesh(ringGeo, rm);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, -3.83, 0.3);
    ring.visible = false;
    group.add(ring);
    rings.push(ring);
    ringMats.push(rm);
  }

  const update = (t: number, enabled: boolean): void => {
    glowMat.uniforms.uTime.value = t;
    burstMat.uniforms.uTime.value = t;
    burstMat.uniforms.uPixelRatio.value = window.devicePixelRatio || 1;
    sbMat.uniforms.uTime.value = t;
    const active = enabled && t < 16.5;

    if (!active) {
      snow.visible = false;
      for (const r of rings) r.visible = false;
      burst.visible = false;
      starBurst.visible = false;
      starCloud.visible = false;
      starCloudMat.opacity = 0;
      for (const n of nebula) n.visible = false;
      for (const s of smalls) s.sprite.visible = false;
      glowMat.uniforms.uRipple.value = 0;
      glowMat.uniforms.uAlpha.value = 0.5;
      return;
    }

    // 星云：0~2.2s 淡入，9~12.5s 淡出
    const nebOp = smooth(0, 2.2, t) * (1 - smooth(9.0, 12.5, t));
    for (let i = 0; i < nebula.length; i++) {
      nebula[i].visible = nebOp > 0.003;
      nebMats[i].opacity = nebOp * (i === 0 ? 0.8 : 0.55);
      nebMats[i].rotation = t * (i === 0 ? 0.02 : -0.015);
    }

    // 大雪花：0~0.8s 亮起，3.2s 内放大，3.8~5.4s 转暖金，5.1~5.9s 淡出
    const snowAppear = clamp01(t / 0.8) * (1 - clamp01((t - 5.1) / 0.8));
    snow.visible = snowAppear > 0.002;
    if (snow.visible) {
      const grow = easeOutCubic(clamp01(t / 3.2));
      const pulse = 1 + 0.045 * Math.sin(t * 3.6);
      snow.scale.setScalar((0.25 + 5.2 * grow) * pulse);
      snowMat.opacity = snowAppear;
      snowMat.rotation = t * 0.32;
      const warm = clamp01((t - 3.8) / 1.6);
      snowMat.color.setRGB(1, 1 - 0.1 * warm, 1 - 0.38 * warm);
    }

    // 小雪花：从开场一直飘到树成形，数量更多、层次更丰富
    const smallEnv = smooth(0.3, 1.6, t) * (1 - smooth(13.4, 16.2, t));
    for (const s of smalls) {
      s.sprite.visible = smallEnv > 0.003;
      if (!s.sprite.visible) continue;
      const a = s.angle + t * s.speed;
      s.sprite.position.set(
        Math.cos(a) * s.radius,
        s.baseY + Math.sin(t * 0.5 + s.phase) * 0.7,
        Math.sin(a) * s.radius * 0.45 - 2.5,
      );
      s.sprite.scale.setScalar(s.size * (0.8 + 0.2 * Math.sin(t + s.phase)));
      s.mat.opacity = smallEnv * (0.42 + 0.26 * Math.sin(t * 1.7 + s.phase));
      s.mat.rotation = t * 0.25 * (s.phase % 2 === 0 ? 1 : -1);
    }

    // 爆散粒子：5.3s 起 3.4s
    burst.visible = t > 5.25 && t < 9.8;

    // 紫粉星爆：6.05s 起 2.7s
    starBurst.visible = t > 5.95 && t < 9.15;
    const cloudOp = smooth(5.9, 6.6, t) * (1 - smooth(8.1, 9.2, t));
    starCloud.visible = cloudOp > 0.003;
    starCloudMat.opacity = cloudOp * 0.72;
    starCloudMat.rotation = t * 0.12;

    // 涟漪：5.5s 起
    const rippleEnv = smooth(5.4, 6.4, t) * (1 - smooth(10.2, 11.6, t));
    glowMat.uniforms.uRipple.value = rippleEnv;
    glowMat.uniforms.uAlpha.value = 0.6 + 0.5 * rippleEnv;

    for (let i = 0; i < rings.length; i++) {
      const local = t - 5.5 - i * 0.28;
      const cycle = 2.1;
      if (local < 0 || t > 11.6) {
        rings[i].visible = false;
        continue;
      }
      const k = (local % cycle) / cycle;
      const fadeOut = clamp01((11.6 - t) / 1.1);
      const op = Math.pow(1 - k, 2) * 0.72 * fadeOut;
      if (op <= 0.003) {
        rings[i].visible = false;
        continue;
      }
      rings[i].visible = true;
      rings[i].scale.setScalar(0.8 + k * 8.4);
      ringMats[i].opacity = op;
    }
  };

  return {
    group,
    update,
    dispose: () => {
      snowTex.dispose();
      nebTex.dispose();
      snowMat.dispose();
      for (const m of nebMats) m.dispose();
      for (const s of smalls) s.mat.dispose();
      burstGeo.dispose();
      burstMat.dispose();
      sbGeo.dispose();
      sbMat.dispose();
      starCloudMat.dispose();
      glowGeo.dispose();
      glowMat.dispose();
      ringGeo.dispose();
      for (const rm of ringMats) rm.dispose();
    },
  };
}
