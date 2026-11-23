/**
 * sampling.ts — 把一张真实图片采样成粒子数据
 * 核心要求（方案）：粒子坐标与颜色必须来自真实像素，不能是随机假粒子。
 */

export interface Sample {
  /** 归一化 x（0..1，左→右） */
  nx: number;
  /** 归一化 y（0..1，上→下） */
  ny: number;
  r: number;
  g: number;
  b: number;
  /** -0.5..0.5，用于给照片一点点厚度 */
  depth: number;
}

export interface SampleSet {
  list: Sample[];
  /** 宽高比 w/h */
  aspect: number;
  /** 采样网格尺寸，用于判断颗粒精度 */
  gw: number;
  gh: number;
}

const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d', { willReadFrequently: true });

export function sampleImage(
  source: CanvasImageSource,
  srcW: number,
  srcH: number,
  budget: number,
): SampleSet {
  if (!ctx) throw new Error('无法创建 2D 采样上下文');
  if (!srcW || !srcH) throw new Error('图片尺寸无效');

  // 采样网格边长：与粒子预算挂钩，保证每格大约一个粒子
  const maxSide = Math.min(256, Math.round(Math.sqrt(budget / 0.62)));
  const scale = Math.min(1, maxSide / Math.max(srcW, srcH));
  const gw = Math.max(12, Math.round(srcW * scale));
  const gh = Math.max(12, Math.round(srcH * scale));

  canvas.width = gw;
  canvas.height = gh;
  ctx.clearRect(0, 0, gw, gh);
  ctx.drawImage(source, 0, 0, gw, gh);
  const data = ctx.getImageData(0, 0, gw, gh).data;

  const all: Sample[] = [];
  for (let y = 0; y < gh; y++) {
    for (let x = 0; x < gw; x++) {
      const i = (y * gw + x) * 4;
      if (data[i + 3] < 40) continue; // 透明像素跳过
      all.push({
        nx: (x + 0.5) / gw,
        ny: (y + 0.5) / gh,
        r: data[i],
        g: data[i + 1],
        b: data[i + 2],
        depth: 0,
      });
    }
  }
  if (!all.length) throw new Error('照片中没有可用像素');

  let list = all;
  const cap = Math.min(budget, all.length);
  if (all.length > cap) {
    // Fisher–Yates 洗牌后截断：保持颜色分布均匀
    for (let i = all.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      const t = all[i];
      all[i] = all[j];
      all[j] = t;
    }
    list = all.slice(0, cap);
  }

  // 在各自像素格内抖动，避免出现整齐网格
  for (const s of list) {
    s.nx += (Math.random() - 0.5) / gw;
    s.ny += (Math.random() - 0.5) / gh;
    s.depth = Math.random() - 0.5;
  }

  return { list, aspect: srcW / srcH, gw, gh };
}

/** 根据设备能力给出粒子预算 */
export function particleBudget(): number {
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const small = Math.min(window.innerWidth, window.innerHeight) < 760;
  if (small || coarse) return 16000;
  const dpr = window.devicePixelRatio || 1;
  return dpr > 1.5 ? 36000 : 30000;
}
