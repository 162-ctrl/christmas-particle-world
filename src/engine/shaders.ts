/** GLSL 着色器：星空 / 飘雪 / 场景装饰粒子（照片已是真实图像，不再走粒子着色器） */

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
  uniform vec3 uPointer;
  uniform float uPointerOn;
  uniform float uPush;
  uniform float uBuild;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aRand;
  varying vec3 vColor;
  varying float vA;
  void main(){
    vColor = aColor;
    vA = 0.74 + 0.26 * sin(uTime * 1.6 + aRand * 36.0);
    // 开场时粒子从树底往上逐层"生长"出来（uBuild 0→1）
    float cutY = -4.8 + uBuild * 10.6;
    float reveal = 1.0 - smoothstep(cutY - 0.7, cutY + 0.7, position.y);
    vA *= reveal;
    vec3 p = position;
    // 指针/手靠近：装饰粒子被推开，离开后弹回原位（形状不变）
    if (uPointerOn > 0.5) {
      vec3 toP = p - uPointer;
      float dist = length(toP);
      float near = smoothstep(1.65, 0.0, dist);
      p += normalize(toP + vec3(0.0001, 0.001, 0.0002)) * near * uPush;
      p.y += near * uPush * 0.25;
    }
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uPixelRatio * 30.0 / max(1.0, -mv.z), 1.0, 6.0 * uPixelRatio);
  }
`;

export const decorFrag = /* glsl */ `
  uniform float uFade;
  varying vec3 vColor;
  varying float vA;
  void main(){
    vec2 pc = gl_PointCoord - 0.5;
    float d = length(pc) * 2.0;
    if (d > 1.0) discard;
    // 锐利亮点 + 柔和外晕：核心更 crisp，叠加后仍然能看到一颗颗星点而不是糊成白雾
    float core = exp(-d * d * 16.0);
    float halo = exp(-d * d * 3.2);
    float a = core * 1.15 + halo * 0.24;
    gl_FragColor = vec4(vColor * (0.28 + 0.42 * core), a * vA * uFade);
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
