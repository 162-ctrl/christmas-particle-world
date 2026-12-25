/**
 * treeBody.ts — 圣诞树的"实心"树身（经典层叠松树）
 *
 * 之前的树是一团粒子堆出来的锥形雾，轮廓太简单。这里用七层带锯齿裙边的
 * 松枝层叠出清楚的圣诞树轮廓，再叠上粒子灯串、彩球和雪霜细节。
 */

import * as THREE from 'three';

const treeVert = /* glsl */ `
  attribute vec3 aColor;
  varying vec3 vColor;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;

  void main(){
    vColor = aColor;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vPos = position;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vView = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const treeFrag = /* glsl */ `
  uniform float uTime;
  varying vec3 vColor;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;

  void main(){
    vec3 n = normalize(vNormal);
    if (!gl_FrontFacing) n = -n;
    vec3 lightDir = normalize(vec3(0.35, 0.78, 0.58));
    float ndl = max(dot(n, lightDir), 0.0);
    float rim = pow(1.0 - max(dot(n, normalize(vView)), 0.0), 2.4);
    float shimmer = 0.5 + 0.5 * sin(vPos.y * 8.0 + vPos.x * 3.0 + vPos.z * 2.4 + uTime * 0.7);

    // 松针纹理：把光滑表面打碎成深浅交错的针叶感
    float needle = 0.5 + 0.5 * sin(atan(vPos.z, vPos.x) * 22.0 + vPos.y * 9.0);
    float mottle = 0.5 + 0.5 * sin(vPos.x * 11.0 + vPos.y * 6.0 + vPos.z * 8.0);
    vec3 col = vColor * (0.36 + 0.7 * ndl);
    col *= 0.72 + 0.42 * needle * (0.65 + 0.35 * mottle);
    col += vec3(0.07, 0.2, 0.34) * rim * 0.26;
    col += vec3(0.03, 0.06, 0.08) * shimmer * 0.18;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export interface TreeBody {
  group: THREE.Group;
  uniforms: { uTime: { value: number } };
  dispose: () => void;
}

export function createTreeBody(): TreeBody {
  const group = new THREE.Group();
  const uniforms = { uTime: { value: 0 } };
  const disposables: { geo: THREE.BufferGeometry; mat: THREE.Material }[] = [];

  const TIERS = 7;
  const Y0 = -3.9;
  const H = 8.0;
  const R0 = 3.9;
  const step = H / TIERS;

  for (let k = 0; k < TIERS; k++) {
    const yBottom = Y0 + k * step;
    const tierH = step * 1.18;
    const rb = R0 * (1 - ((yBottom - Y0) / H) * 0.86);
    const geo = new THREE.ConeGeometry(rb, tierH, 24, 5, true);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);
    const centerY = yBottom + tierH * 0.5;

    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);
      const yf = Math.min(1, Math.max(0, (y + tierH * 0.5) / tierH));
      const angle = Math.atan2(z, x);
      const lobe = Math.cos(angle * 12 + k * 1.7);
      // 必须夹到 >= 0：负底数的分数次幂会得到 NaN，NaN 顶点色会让整个后期链路输出空白
      const scallop = Math.pow(Math.max(0, 1 - yf / 0.42), 1.4);
      if (yf < 0.42) {
        const m = 1 + 0.11 * lobe * scallop;
        x *= m;
        z *= m;
        y -= 0.2 * scallop * (0.5 + 0.5 * lobe);
      }
      pos.setXYZ(i, x, y, z);

      const gy = y + centerY;
      const tn = Math.min(1, Math.max(0, (gy - Y0) / H));
      // 深绿松针：底部更深、上部和外侧更亮
      const gShade = 0.48 + 0.52 * Math.min(1, Math.max(0, yf * 0.8 + (1 - tn) * 0.3));
      let r = 0.018 * gShade;
      let g = 0.17 * gShade;
      let b = 0.095 * gShade;
      // 雪霜只落在伸出的枝尖上：深绿树身才立得住，不然整棵树会糊成薄荷绿
      const tip = Math.max(0, lobe) * scallop;
      const frost = Math.min(1, tip * 0.55 + 0.05 * yf);
      r += (0.56 - r) * frost * 0.5;
      g += (0.72 - g) * frost * 0.5;
      b += (0.85 - b) * frost * 0.5;
      colors[i * 3] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;
    }

    pos.needsUpdate = true;
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: uniforms.uTime },
      vertexShader: treeVert,
      fragmentShader: treeFrag,
      side: THREE.DoubleSide,
      transparent: false,
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = centerY;
    mesh.frustumCulled = false;
    group.add(mesh);
    disposables.push({ geo, mat });
  }

  // 树干（底部露出一点，让树更真实）
  const trunkGeo = new THREE.CylinderGeometry(0.26, 0.36, 1.1, 12);
  const trunkColors = new Float32Array(trunkGeo.attributes.position.count * 3);
  for (let i = 0; i < trunkColors.length; i += 3) {
    trunkColors[i] = 0.16;
    trunkColors[i + 1] = 0.095;
    trunkColors[i + 2] = 0.055;
  }
  trunkGeo.setAttribute('aColor', new THREE.BufferAttribute(trunkColors, 3));
  const trunkMat = new THREE.ShaderMaterial({
    uniforms: { uTime: uniforms.uTime },
    vertexShader: treeVert,
    fragmentShader: treeFrag,
    transparent: false,
  });
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.position.y = Y0 - 0.35;
  group.add(trunk);
  disposables.push({ geo: trunkGeo, mat: trunkMat });

  return {
    group,
    uniforms,
    dispose: () => {
      for (const d of disposables) {
        d.geo.dispose();
        d.mat.dispose();
      }
    },
  };
}
