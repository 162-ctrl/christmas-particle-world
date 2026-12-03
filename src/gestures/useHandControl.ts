/**
 * useHandControl.ts — 摄像头 + 双手识别 + 手势事件
 *
 * 角色分配（不依赖模型的 handedness，摄像头是镜像的）：
 *   屏幕右侧的手 = 指针手：食指移动光标，拇指+食指捏合 = 确认
 *   屏幕左侧的手 = 法术手：张开 = 扩散，握拳 = 聚合
 *   两只手同时出现时用双手间距缩放镜头
 *
 * 手势判定全部在 gestureLogic.ts（纯函数、可单测）里做：
 * 平滑 + 迟滞 + dwell + cooldown，避免"捏不住"和"乱触发"。
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import type { HandFrame, HandState, HandTracker } from './hands';
import {
  createGestureState,
  loadGestureOverrides,
  stepGestures,
  type GestureEventType,
  type HandSample,
  type SpellMode,
} from './gestureLogic';

export type HandStatus = 'off' | 'loading' | 'running' | 'denied' | 'error';

export interface GestureEvent {
  type: GestureEventType;
  hand?: HandState;
}

/** 每帧传给上层的手势快照（光标位置已经过平滑） */
export interface GestureFrameInfo {
  pointer: { x: number; y: number } | null;
  pinchRatio: number;
  pinched: boolean;
  spellMode: SpellMode;
  /** 法术手（左手）张开度 */
  openness: number;
  /** 指针手（右手）张开度 */
  pointerOpenness: number;
  handCount: number;
  /** 单帧推理耗时（ms），用来判断"卡"是模型慢还是渲染慢 */
  detectMs: number;
  /** 识别帧率（每秒跑多少次推理） */
  detectFps: number;
}

export interface HandControlOptions {
  onFrame?: (frame: HandFrame, dtMs: number, info: GestureFrameInfo) => void;
  onGesture?: (evt: GestureEvent) => void;
  /** 开发/无摄像头环境：用静态照片跑真实模型，驱动同一套手势管线 */
  demo?: boolean;
  /** 指针手在屏幕哪一侧，默认右手 */
  pointerSide?: 'left' | 'right';
  /** 打开调试快照（约 8fps 更新，仅供调试浮层使用） */
  debug?: boolean;
}

const DEMO_IMAGE = '/hand-sample.jpg';

export function useHandControl(opts: HandControlOptions = {}): {
  status: HandStatus;
  message: string;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  start: () => Promise<void>;
  stop: () => void;
  debugInfo: GestureFrameInfo | null;
} {
  const { onFrame, onGesture, demo = false, pointerSide = 'right', debug = false } = opts;
  const [status, setStatus] = useState<HandStatus>('off');
  const [message, setMessage] = useState('');
  const [debugInfo, setDebugInfo] = useState<GestureFrameInfo | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const trackerRef = useRef<HandTracker | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef(0);
  const runningRef = useRef(false);
  const gestureState = useRef(createGestureState({ pointerSide, ...loadGestureOverrides() }));
  const debugEnabled = useRef(debug);
  const lastDebugAt = useRef(0);
  const perfRef = useRef({ detectMs: 0, fps: 0, lastAt: 0, emaMs: 0 });
  const frameCb = useRef(onFrame);
  const gestureCb = useRef(onGesture);

  frameCb.current = onFrame;
  gestureCb.current = onGesture;
  debugEnabled.current = debug;

  const stop = useCallback(() => {
    runningRef.current = false;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    const video = videoRef.current;
    if (video) video.srcObject = null;
    trackerRef.current?.close();
    trackerRef.current = null;
    gestureState.current = createGestureState({ pointerSide, ...loadGestureOverrides() });
    setStatus('off');
    setMessage('');
    setDebugInfo(null);
  }, [pointerSide]);

  const emit = useCallback((frame: HandFrame, dt: number) => {
    const samples: HandSample[] = frame.hands.map((h) => ({
      handedness: h.handedness,
      score: h.score,
      landmarks: h.landmarks,
    }));
    const st = gestureState.current;
    const events = stepGestures(st, samples, dt);

    const perf = perfRef.current;
    const nowPerf = performance.now();
    if (perf.lastAt > 0) {
      const inst = 1000 / Math.max(1, dt);
      perf.fps = perf.fps * 0.85 + inst * 0.15;
    }
    perf.lastAt = nowPerf;

    const info: GestureFrameInfo = {
      pointer: st.hasPointer ? { x: st.pointerX, y: st.pointerY } : null,
      pinchRatio: st.pinchSmooth,
      pinched: st.pinched,
      spellMode: st.spellMode,
      openness: st.spellOpenness,
      pointerOpenness: st.pointerOpenness,
      handCount: st.handCount,
      detectMs: Math.round(perf.emaMs),
      detectFps: Math.round(perf.fps),
    };

    for (const type of events) {
      gestureCb.current?.({ type, hand: frame.hands[0] });
    }
    frameCb.current?.(frame, dt, info);

    if (debugEnabled.current) {
      const now = performance.now();
      if (now - lastDebugAt.current > 120) {
        lastDebugAt.current = now;
        setDebugInfo(info);
      }
    }
  }, []);

  const loopVideo = useCallback(async () => {
    const video = videoRef.current;
    const tracker = trackerRef.current;
    if (!video || !tracker) return;
    let last = performance.now();

    // 每来一帧摄像头画面就跑一次推理（不再固定 40ms 节流）：
    // 节流会让光标凭空多出 40ms 延迟，这是"跟手差"的主因之一。
    const runDetect = (now: number) => {
      if (!runningRef.current) return;
      if (video.readyState < 2 || video.videoWidth === 0) return;
      const dt = Math.max(1, now - last);
      last = now;
      try {
        const t0 = performance.now();
        const frame = tracker.detectVideo(video, now);
        const took = performance.now() - t0;
        const perf = perfRef.current;
        perf.emaMs = perf.emaMs > 0 ? perf.emaMs * 0.8 + took * 0.2 : took;
        emit(frame, dt);
      } catch {
        /* 单帧失败不打断循环 */
      }
    };

    const v = video as HTMLVideoElement & {
      requestVideoFrameCallback?: (cb: (now: number) => void) => number;
    };
    if (typeof v.requestVideoFrameCallback === 'function') {
      const step = (now: number) => {
        if (!runningRef.current) return;
        runDetect(typeof now === 'number' && now > 0 ? now : performance.now());
        v.requestVideoFrameCallback!(step);
      };
      v.requestVideoFrameCallback(step);
      return;
    }
    const step = () => {
      if (!runningRef.current) return;
      rafRef.current = requestAnimationFrame(step);
      runDetect(performance.now());
    };
    rafRef.current = requestAnimationFrame(step);
  }, [emit]);

  const start = useCallback(async () => {
    if (runningRef.current) return;
    setStatus('loading');
    setMessage('正在加载手势模型…');

    try {
      // MediaPipe（约 400 KB）按需加载，不进首屏包
      const { HandTracker } = await import('./hands');
      if (demo) {
        // ?hands=demo2：额外合成一只"法术手"，让它规律地张开/握拳，
        // 用来在没有摄像头的环境里验证双手链路（扩散 / 聚合 / 双手缩放）。
        const twoHands = new URLSearchParams(window.location.search).get('hands') === 'demo2';
        const tracker = await HandTracker.create({ mode: 'IMAGE', numHands: 2, mirror: true });
        trackerRef.current = tracker;
        const img = new Image();
        img.src = DEMO_IMAGE;
        await img.decode();
        const base = tracker.detectImage(img);
        if (!base.has) throw new Error('示例照片里没有识别到手');
        runningRef.current = true;
        gestureState.current = createGestureState({ pointerSide, ...loadGestureOverrides() });
        setStatus('running');
        setMessage(twoHands ? '演示模式：合成双手，验证扩散 / 聚合' : '演示模式：用静态照片驱动手势管线');
        const t0 = performance.now();
        let last = t0;
        // 演示模式：把静态照片识别出的手平移到画面中央附近，横向巡航；
        // 捏合用「把拇指尖插值到食指尖」来合成，这样走的是和真机一致的几何判定。
        const anchorX = base.hands[0].palm.x;
        const anchorY = base.hands[0].palm.y;
        const tick = () => {
          if (!runningRef.current) return;
          rafRef.current = requestAnimationFrame(tick);
          const now = performance.now();
          if (now - last < 40) return;
          const dt = now - last;
          last = now;
          const phase = (now - t0) / 1000;
          const sweep = 0.5 + 0.3 * Math.sin(phase * 0.55);
          const bob = 0.52 + 0.06 * Math.sin(phase * 0.4);
          const squeeze = twoHands ? 1.8 : 0.5 + 0.5 * Math.sin(phase * 1.1);
          const hands = base.hands.map((h) => {
            const lm = h.landmarks.map((p) => ({
              ...p,
              x: p.x - anchorX + sweep,
              y: p.y - anchorY + bob,
            }));
            // 拇指尖朝食指尖插值 → 真实的捏合几何
            const thumb = lm[4];
            const index = lm[8];
            lm[4] = {
              x: thumb.x + (index.x - thumb.x) * squeeze,
              y: thumb.y + (index.y - thumb.y) * squeeze,
              z: thumb.z + (index.z - thumb.z) * squeeze,
            };
            return { ...h, landmarks: lm, palm: lm[9], indexTip: lm[8] };
          });

          if (twoHands && base.hands[0]) {
            // 以识别到的静态手为模板合成"法术手"：指尖朝掌心收拢 = 握拳，
            // 指尖远离掌心 = 张开。张开度是"指尖到腕距离 / 手长"，所以只缩放
            // 指尖（而不是整只手）才能真正改变它。
            const src = base.hands[0];
            const palmSrc = src.landmarks[9];
            const o = 0.5 + 0.5 * Math.sin(phase * 0.45); // 0=握拳 1=张开
            const f = 0.3 + 1.8 * o;
            const cx = 1 - palmSrc.x - 0.26;
            const cy = 0.54;
            const tipIdx = new Set([3, 4, 7, 8, 11, 12, 15, 16, 19, 20]);
            const lm = src.landmarks.map((p, i) => {
              const placedX = cx + (1 - p.x - (1 - palmSrc.x));
              const placedY = cy + (p.y - palmSrc.y);
              if (!tipIdx.has(i)) return { ...p, x: placedX, y: placedY };
              return {
                ...p,
                x: cx + (placedX - cx) * f,
                y: cy + (placedY - cy) * f,
              };
            });
            hands.push({
              ...src,
              handedness: 'Left',
              landmarks: lm,
              palm: lm[9],
              indexTip: lm[8],
            });
          }
          emit({ hands, has: hands.length > 0 }, dt);
        };
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      if (!navigator.mediaDevices?.getUserMedia) {
        throw Object.assign(new Error('浏览器不支持摄像头'), { name: 'NoMediaDevices' });
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 480 },
          height: { ideal: 360 },
          frameRate: { ideal: 30, max: 60 },
          facingMode: 'user',
        },
        audio: false,
      });
      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) throw new Error('缺少视频元素');
      video.srcObject = stream;
      await video.play();

      setMessage('正在加载手势模型…');
      const tracker = await HandTracker.create({ mode: 'VIDEO', numHands: 2, mirror: true });
      trackerRef.current = tracker;
      gestureState.current = createGestureState({ pointerSide, ...loadGestureOverrides() });
      runningRef.current = true;
      setStatus('running');
      setMessage('识别中 · 右手选照片（停一下或捏合），左手左右转动场景');
      void loopVideo();
    } catch (err) {
      const e = err as Error & { name?: string };
      runningRef.current = false;
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      if (e.name === 'NotAllowedError' || e.name === 'SecurityError') {
        setStatus('denied');
        setMessage('摄像头权限被拒绝');
      } else if (e.name === 'NotFoundError' || e.name === 'NotReadableError' || e.name === 'NoMediaDevices') {
        setStatus('error');
        setMessage('没有找到可用摄像头');
      } else {
        setStatus('error');
        setMessage(e.message || '手势识别启动失败');
      }
    }
  }, [demo, pointerSide, emit, loopVideo]);

  useEffect(() => () => stop(), [stop]);

  return { status, message, videoRef, start, stop, debugInfo };
}
