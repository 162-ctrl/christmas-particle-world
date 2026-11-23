/** GLSL 着色器：照片粒子 */

export const photoVert = /* glsl */ `
  uniform float uTime;
  uniform float uMix;
  uniform float uTurb;
  uniform float uSize;
  uniform float uPixelRatio;

  attribute vec3 aTarget;
  attribute vec3 aScatter;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aRand;
  attribute float aEdge;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float m = smoothstep(0.0, 1.0, uMix);
    float t = uTime;

    // 每个粒子的有机漂移（散开时明显，聚合成照片时几乎静止）
    float seed = aRand * 6.2831853;
    vec3 drift = vec3(
      sin(t * 0.62 + seed * 1.7 + aScatter.y * 0.35),
      cos(t * 0.54 + seed * 2.3 + aScatter.x * 0.28),
      sin(t * 0.48 + seed * 1.1 + aScatter.z * 0.4)
    );

    float scatterAmt = (1.0 - m) * uTurb;

    // 聚合时极轻微呼吸，避免画面死板
    vec3 breathe = vec3(
      sin(t * 0.9 + aTarget.x * 0.8),
      cos(t * 0.8 + aTarget.y * 0.9),
      sin(t * 0.7 + aTarget.z * 1.2)
    ) * 0.012 * m;

    vec3 pos = mix(aScatter, aTarget + breathe, m) + drift * scatterAmt * 1.35;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float sizeBoost = 1.0 + scatterAmt * 0.28;
    float px = uSize * aSize * sizeBoost * uPixelRatio / max(0.8, -mv.z);
    gl_PointSize = clamp(px, 1.0, 13.0 * uPixelRatio);

    vColor = aColor;
    float twinkle = 0.82 + 0.18 * sin(t * 2.2 + seed * 5.0);
    vAlpha = mix(0.9, 0.78 * twinkle, 1.0 - m);
    // 边缘不是整体淡出，而是按 aRand 随机剔除粒子：
    // 照片边界会"碎成星尘"溶进星空，而不是留下一张半透明的卡片
    float edgeKeep = step(aRand, aEdge);
    vAlpha *= mix(1.0, edgeKeep, m);
  }
`;

export const photoFrag = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    // 高斯软光：核心 + 光晕
    float core = exp(-d * d * 12.0);
    float halo = exp(-d * d * 3.0) * 0.28;
    float a = core + halo;

    float lum = dot(vColor, vec3(0.299, 0.587, 0.114));
    float vis = smoothstep(0.02, 0.34, lum);
    vec3 deepGlow = vec3(0.055, 0.075, 0.165);
    vec3 col = vColor * (0.85 + 0.55 * core) + deepGlow * (1.0 - vis) * 0.55;
    gl_FragColor = vec4(col, a * uOpacity * vAlpha * (0.07 + 0.93 * vis));
  }
`;

/** 星空 */
export const starVert = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aRand;
  varying vec3 vColor;
  varying float vA;
  void main(){
    vColor = aColor;
    vA = 0.65 + 0.35 * sin(uTime * 0.9 + aRand * 40.0);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio * 2.2;
  }
`;

export const starFrag = /* glsl */ `
  varying vec3 vColor;
  varying float vA;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * vA * 0.9);
  }
`;

/** 场景装饰粒子（圣诞树的松枝彩灯、星球表面、星旋臂、礼物盒棱线） */
export const decorVert = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aRand;
  varying vec3 vColor;
  varying float vA;
  void main(){
    vColor = aColor;
    vA = 0.74 + 0.26 * sin(uTime * 1.6 + aRand * 36.0);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uPixelRatio * 46.0 / max(1.0, -mv.z), 1.0, 9.0 * uPixelRatio);
  }
`;

export const decorFrag = /* glsl */ `
  varying vec3 vColor;
  varying float vA;
  void main(){
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    float a = exp(-d * d * 7.0);
    // 粒子重叠很多，需要逐点压暗，否则叠加后会糊成白色
    gl_FragColor = vec4(vColor * 0.78, a * vA);
  }
`;

/** 飘雪 */
export const snowVert = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aSeed;
  attribute float aSize;
  varying float vA;
  void main(){
    vec3 p = position;
    float fall = mod(p.y + 11.0 - uTime * (0.55 + aSeed * 0.75), 22.0) - 11.0;
    p.y = fall;
    p.x += sin(uTime * 0.35 + aSeed * 12.0) * 0.9;
    p.z += cos(uTime * 0.28 + aSeed * 9.0) * 0.6;
    vA = 0.25 + aSeed * 0.5;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio * 2.6 / max(0.6, -mv.z * 0.06);
  }
`;

export const snowFrag = /* glsl */ `
  varying float vA;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(0.86, 0.93, 1.0, a * vA);
  }
`;
