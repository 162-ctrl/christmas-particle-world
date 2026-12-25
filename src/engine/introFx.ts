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

  // 中心光晕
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
  // 6 个小分支错开 30 度，让雪花更繁复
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
  uniform float uIntro;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - 0.5;
    float d = length(p);
    float radial = 1.0 - smoothstep(0.0, 0.5, d);
    float ang = atan(p.y, p.x);
    // 水面/冰面的同心波纹
    float wave = 0.5 + 0.5 * sin(d * 70.0 - uTime * 2.2 + sin(ang * 6.0 + uTime * 0.5) * 0.8);
    float shimmer = 0.5 + 0.5 * sin(d * 140.0 - uTime * 3.4);
    vec3 cyan = vec3(0.3, 0.72, 1.0);
    vec3 gold = vec3(1.0, 0.82, 0.45);
    vec3 col = mix(cyan, gold, smoothstep(0.05, 0.32, d));
    float a = radial * radial * (0.16 + 0.26 * wave * shimmer) * uAlpha;
    a *= mix(1.0, 1.0 + 0.7 * uIntro, smoothstep(0.02, 0.3, d));
    gl_FragColor = vec4(col, a);
  }
`;

export function createIntroFx(): IntroFx {
  const group = new THREE.Group();

  const map = snowflakeTexture();
  const mat = new THREE.SpriteMaterial({
    map,
    color: 0xffffff,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0,
  });
  const snow = new THREE.Sprite(mat);
  snow.position.set(0, 1.5, 1.6);
  snow.scale.setScalar(0.2);
  group.add(snow);

  // 树脚下的冰面/水面反光与外扩涟漪
  const glowGeo = new THREE.PlaneGeometry(17, 17, 1, 1);
  const glowMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uAlpha: { value: 0.8 },
      uIntro: { value: 0 },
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

  const ringGeo = new THREE.RingGeometry(0.94, 1.0, 72);
  const rings: THREE.Mesh[] = [];
  const ringMats: THREE.MeshBasicMaterial[] = [];
  for (let i = 0; i < 4; i++) {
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

  const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
  const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

  const update = (t: number, enabled: boolean): void => {
    glowMat.uniforms.uTime.value = t;
    const introActive = enabled && t < 6.5;
    glowMat.uniforms.uIntro.value = introActive ? clamp01(1 - (t - 1.6) / 3.6) : 0;
    glowMat.uniforms.uAlpha.value = introActive ? 0.95 : 0.5;

    if (!introActive) {
      snow.visible = false;
      for (const r of rings) r.visible = false;
      return;
    }

    // 0 ~ 2.1s：大雪花从中心亮起、舒展、微微旋转，最后化成金光
    const appear = clamp01(t / 0.5) * (1 - clamp01((t - 1.55) / 0.65));
    snow.visible = appear > 0.002;
    if (snow.visible) {
      const grow = easeOutCubic(clamp01(t / 1.5));
      snow.scale.setScalar(0.5 + 3.3 * grow);
      snow.material.opacity = appear;
      snow.material.rotation = t * 0.38;
      const warm = clamp01((t - 0.95) / 0.85);
      snow.material.color.setRGB(1, 1 - 0.1 * warm, 1 - 0.32 * warm);
    }

    // 1.1s 起：冰面上一圈圈涟漪扩散
    for (let i = 0; i < rings.length; i++) {
      const local = t - 1.1 - i * 0.34;
      const cycle = 1.75;
      if (local < 0 || t > 5.8) {
        rings[i].visible = false;
        continue;
      }
      const k = (local % cycle) / cycle;
      const fadeOut = clamp01((5.8 - t) / 1.0);
      const op = Math.pow(1 - k, 2) * 0.7 * fadeOut;
      if (op <= 0.003) {
        rings[i].visible = false;
        continue;
      }
      rings[i].visible = true;
      rings[i].scale.setScalar(0.9 + k * 6.6);
      ringMats[i].opacity = op;
    }
  };

  return {
    group,
    update,
    dispose: () => {
      map.dispose();
      mat.dispose();
      glowGeo.dispose();
      glowMat.dispose();
      ringGeo.dispose();
      for (const rm of ringMats) rm.dispose();
    },
  };
}
