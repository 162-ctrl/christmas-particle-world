/**
 * hands.ts — 手部识别（MediaPipe Hand Landmarker）
 * 全程本地推理：模型与 wasm 都从本站加载，摄像头画面不出本机。
 */

import { FilesetResolver, HandLandmarker, type NormalizedLandmark } from '@mediapipe/tasks-vision';

export interface Pt {
  x: number;
  y: number;
  z: number;
}

export type Handedness = 'Left' | 'Right';

export interface HandState {
  handedness: Handedness;
  score: number;
  landmarks: Pt[];
  /** 掌心（中指根）位置，已按镜像处理，0..1 屏幕坐标 */
  palm: Pt;
  /** 食指指尖，用于指针 */
  indexTip: Pt;
  /** 拇指与食指的捏合程度：0 完全张开，1 完全捏住 */
  pinch: number;
  /** 五指张开程度：0 握拳，1 完全张开 */
  openness: number;
}

export interface HandFrame {
  hands: HandState[];
  /** 是否检测到至少一只手 */
  has: boolean;
}

export const HAND_CONNECTIONS: ReadonlyArray<readonly [number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

function dist3(a: Pt, b: Pt): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = (a.z - b.z) * 0.5;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

/** 手部尺度：腕点 → 中指根，用于把所有距离归一化成与远近无关的比例 */
export function handScale(lm: Pt[]): number {
  return Math.max(1e-4, dist3(lm[0], lm[9]));
}

/** 捏合程度：1 = 指尖贴住 */
export function pinchOf(lm: Pt[]): number {
  const s = handScale(lm);
  const d = dist3(lm[4], lm[8]);
  // 指尖相距 0 → 1；相距 0.85 倍手长 → 0
  return Math.min(1, Math.max(0, 1 - d / (0.85 * s)));
}

/** 张开程度：四个指尖到腕点的平均距离 / 手长 */
export function opennessOf(lm: Pt[]): number {
  const s = handScale(lm);
  const tips = [8, 12, 16, 20];
  let sum = 0;
  for (const t of tips) sum += dist3(lm[0], lm[t]);
  const avg = sum / tips.length / s;
  // 实测：握拳 ≈ 1.05，张开 ≈ 1.75
  return Math.min(1, Math.max(0, (avg - 1.0) / 0.75));
}

export function toHandState(
  landmarks: NormalizedLandmark[],
  handedness: Handedness,
  score: number,
  mirror: boolean,
): HandState {
  const lm: Pt[] = landmarks.map((p) => ({
    x: mirror ? 1 - p.x : p.x,
    y: p.y,
    z: p.z,
  }));
  return {
    handedness,
    score,
    landmarks: lm,
    palm: lm[9],
    indexTip: lm[8],
    pinch: pinchOf(lm),
    openness: opennessOf(lm),
  };
}

export interface HandTrackerOptions {
  modelPath?: string;
  wasmPath?: string;
  numHands?: number;
  mode?: 'VIDEO' | 'IMAGE';
  mirror?: boolean;
}

export class HandTracker {
  private readonly landmarker: HandLandmarker;
  private readonly mode: 'VIDEO' | 'IMAGE';
  private lastTimestamp = -1;
  mirror: boolean;

  private constructor(landmarker: HandLandmarker, mode: 'VIDEO' | 'IMAGE', mirror: boolean) {
    this.landmarker = landmarker;
    this.mode = mode;
    this.mirror = mirror;
  }

  static async create(opts: HandTrackerOptions = {}): Promise<HandTracker> {
    const wasmPath = opts.wasmPath ?? '/wasm';
    const modelPath = opts.modelPath ?? '/models/hand_landmarker.task';
    const mode = opts.mode ?? 'VIDEO';

    const fileset = await FilesetResolver.forVisionTasks(wasmPath);
    const landmarker = await HandLandmarker.createFromOptions(fileset, {
      baseOptions: {
        modelAssetPath: modelPath,
        delegate: 'GPU',
      },
      runningMode: mode,
      numHands: opts.numHands ?? 2,
      minHandDetectionConfidence: 0.5,
      minHandPresenceConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });
    return new HandTracker(landmarker, mode, opts.mirror ?? true);
  }

  /** 连续视频帧识别（runningMode = VIDEO） */
  detectVideo(video: HTMLVideoElement, timestampMs: number): HandFrame {
    if (this.mode !== 'VIDEO') throw new Error('当前识别器不是视频模式');
    // MediaPipe 要求时间戳严格递增
    const ts = Math.max(timestampMs, this.lastTimestamp + 1);
    this.lastTimestamp = ts;
    const res = this.landmarker.detectForVideo(video, ts);
    return this.toFrame(res);
  }

  /** 单张图片识别（runningMode = IMAGE） */
  detectImage(image: HTMLImageElement | HTMLCanvasElement | ImageBitmap): HandFrame {
    if (this.mode !== 'IMAGE') throw new Error('当前识别器不是图片模式');
    const res = this.landmarker.detect(image as HTMLImageElement);
    return this.toFrame(res);
  }

  private toFrame(res: {
    landmarks?: NormalizedLandmark[][];
    handedness?: { categoryName: string; score: number }[][];
  }): HandFrame {
    const hands: HandState[] = [];
    const groups = res.landmarks ?? [];
    for (let i = 0; i < groups.length; i++) {
      const cat = res.handedness?.[i]?.[0];
      const label: Handedness = cat?.categoryName === 'Left' ? 'Left' : 'Right';
      hands.push(toHandState(groups[i], label, cat?.score ?? 0, this.mirror));
    }
    return { hands, has: hands.length > 0 };
  }

  close(): void {
    this.landmarker.close();
  }
}
