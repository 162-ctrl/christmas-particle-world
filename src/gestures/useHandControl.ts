/**
 * useHandControl.ts — 摄像头 + 双手识别 + 手势事件
 * 右手食指 = 指针，右手捏合 = 确认；左手张开/握拳 = 扩散/聚合；双手间距 = 缩放。
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { HandTracker, type HandFrame, type HandState } from './hands';

export type HandStatus = 'off' | 'loading' | 'running' | 'denied' | 'error';

export interface GestureEvent {
  type: 'pinch' | 'release' | 'spread' | 'fist';
  hand: HandState;
}

export interface HandControlOptions {
  onFrame?: (frame: HandFrame, dtMs: number) => void;
  onGesture?: (evt: GestureEvent) => void;
  /** 开发/无摄像头环境：用静态照片跑真实模型，驱动同一套手势管线 */
  demo?: boolean;
}

const DEMO_IMAGE = '/hand-sample.jpg';
const PINCH_ON = 0.72;
const PINCH_OFF = 0.34;

export function useHandControl(opts: HandControlOptions = {}): {
  status: HandStatus;
  message: string;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  start: () => Promise<void>;
  stop: () => void;
} {
  const { onFrame, onGesture, demo = false } = opts;
  const [status, setStatus] = useState<HandStatus>('off');
  const [message, setMessage] = useState('');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const trackerRef = useRef<HandTracker | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef(0);
  const runningRef = useRef(false);
  const pinchState = useRef(false);
  const spreadState = useRef<'none' | 'spread' | 'fist'>('none');
  const frameCb = useRef(onFrame);
  const gestureCb = useRef(onGesture);

  frameCb.current = onFrame;
  gestureCb.current = onGesture;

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
    pinchState.current = false;
    spreadState.current = 'none';
    setStatus('off');
    setMessage('');
  }, []);

  const emit = useCallback((frame: HandFrame, dt: number) => {
    const right = frame.hands.find((h) => h.handedness === 'Right') ?? frame.hands[0];
    const left = frame.hands.find((h) => h.handedness === 'Left');

    if (right) {
      const on = pinchState.current ? right.pinch > PINCH_OFF : right.pinch > PINCH_ON;
      if (on !== pinchState.current) {
        pinchState.current = on;
        gestureCb.current?.({ type: on ? 'pinch' : 'release', hand: right });
      }
    }

    if (left) {
      const next = left.openness > 0.78 ? 'spread' : left.openness < 0.22 ? 'fist' : 'none';
      if (next !== 'none' && next !== spreadState.current) {
        spreadState.current = next;
        gestureCb.current?.({ type: next, hand: left });
      } else if (next === 'none') {
        spreadState.current = 'none';
      }
    }

    frameCb.current?.(frame, dt);
  }, []);

  const loopVideo = useCallback(async () => {
    const video = videoRef.current;
    const tracker = trackerRef.current;
    if (!video || !tracker) return;
    let last = performance.now();

    const step = () => {
      if (!runningRef.current) return;
      rafRef.current = requestAnimationFrame(step);
      if (video.readyState < 2 || video.videoWidth === 0) return;
      // 控制在 ~24fps，避免识别抢占渲染时间
      const now = performance.now();
      if (now - last < 40) return;
      const dt = now - last;
      last = now;
      try {
        const frame = tracker.detectVideo(video, now);
        emit(frame, dt);
      } catch {
        /* 单帧失败不打断循环 */
      }
    };
    rafRef.current = requestAnimationFrame(step);
  }, [emit]);

  const start = useCallback(async () => {
    if (runningRef.current) return;
    setStatus('loading');
    setMessage('正在加载手势模型…');

    try {
      if (demo) {
        const tracker = await HandTracker.create({ mode: 'IMAGE', numHands: 2, mirror: true });
        trackerRef.current = tracker;
        const img = new Image();
        img.src = DEMO_IMAGE;
        await img.decode();
        const base = tracker.detectImage(img);
        if (!base.has) throw new Error('示例照片里没有识别到手');
        runningRef.current = true;
        setStatus('running');
        setMessage('演示模式：用静态照片驱动手势管线');
        const t0 = performance.now();
        let last = t0;
        // 演示模式：把静态照片识别出的手部坐标平移到画面中央附近，
        // 并让它横向巡航 + 捏合循环，从而走通「指针 → 捏合确认」的真实链路。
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
          const squeeze = 0.5 + 0.5 * Math.sin(phase * 1.1);
          const hands = base.hands.map((h) => {
            const lm = h.landmarks.map((p) => ({
              ...p,
              x: p.x - anchorX + sweep,
              y: p.y - anchorY + bob,
            }));
            return { ...h, landmarks: lm, palm: lm[9], indexTip: lm[8], pinch: squeeze, openness: h.openness };
          });
          emit({ hands, has: hands.length > 0 }, dt);
        };
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      if (!navigator.mediaDevices?.getUserMedia) {
        throw Object.assign(new Error('浏览器不支持摄像头'), { name: 'NoMediaDevices' });
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' },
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
      runningRef.current = true;
      setStatus('running');
      setMessage('识别中 · 右手食指移动、捏合确认');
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
  }, [demo, emit, loopVideo]);

  useEffect(() => () => stop(), [stop]);

  return { status, message, videoRef, start, stop };
}
