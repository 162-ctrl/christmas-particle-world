/**
 * useHandControl.ts — 摄像头 + 双手识别 + 手势事件
 *
 * 角色分配（不依赖模型的 handedness，摄像头是镜像的）：
 *   屏幕右侧的手 = 指针手：食指移动光标，拇指+食指捏合 = 确认
 *   屏幕左侧的手 = 法术手：张开 = 扩散，握拳 = 聚合
 *   两只手同时出现时用双手间距缩放镜头
 *
 * 摄像头来源：
 *   local  = 浏览器 getUserMedia（电脑本机 / HTTPS 手机本机）
 *   remote = 服务端 /cam/stream（电脑上的 OpenCV 采集，手机通过局域网观看）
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
export type CameraSource = 'local' | 'remote';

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
  /** 左手张开度（0 并拢/握拳，1 张开）：控制整体画面大小 */
  openness: number;
  /** 画面中是否有左手（用于切换缩放控制） */
  spellPresent: boolean;
  /** 指针手（右手）张开度 */
  pointerOpenness: number;
  /** 光标速度（归一化屏幕/秒）；悬停计时在快速划过时不累积 */
  pointerSpeed: number;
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
  /** 摄像头来源：本机（浏览器）还是服务端推送的电脑摄像头 */
  source?: CameraSource;
}

const DEMO_IMAGE = `${import.meta.env.BASE_URL}hand-sample.jpg`;

export function useHandControl(opts: HandControlOptions = {}): {
  status: HandStatus;
  message: string;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  /** remote 模式下显示 JPEG 画面的 canvas */
  previewRef: React.RefObject<HTMLCanvasElement | null>;
  start: () => Promise<void>;
  stop: () => void;
  debugInfo: GestureFrameInfo | null;
} {
  const {
    onFrame,
    onGesture,
    demo = false,
    pointerSide = 'right',
    debug = false,
    source = 'local',
  } = opts;
  const [status, setStatus] = useState<HandStatus>('off');
  const [message, setMessage] = useState('');
  const [debugInfo, setDebugInfo] = useState<GestureFrameInfo | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const previewRef = useRef<HTMLCanvasElement | null>(null);
  const trackerRef = useRef<HandTracker | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const remoteCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef(0);
  const runningRef = useRef(false);
  const runIdRef = useRef(0);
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
    runIdRef.current++;
    runningRef.current = false;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
    abortRef.current?.abort();
    abortRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    const video = videoRef.current;
    if (video) video.srcObject = null;
    const pv = previewRef.current;
    if (pv) pv.getContext('2d')?.clearRect(0, 0, pv.width, pv.height);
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
      spellPresent: st.hasSpell,
      pointerOpenness: st.pointerOpenness,
      pointerSpeed: st.pointerSpeed,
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

  /**
   * remote 模式：读取服务端 /cam/stream 的 MJPEG 流，按 JPEG 的 SOI/EOI 切帧，
   * 解码后画到离屏 canvas 再做 MediaPipe 视频推理，同时把画面画到预览 canvas。
   */
  const loopRemote = useCallback(
    async (
      reader: ReadableStreamDefaultReader<Uint8Array>,
      signal: AbortSignal,
    ) => {
      const tracker = trackerRef.current;
      if (!tracker) return;
      if (!remoteCanvasRef.current) remoteCanvasRef.current = document.createElement('canvas');
      const canvas = remoteCanvasRef.current;
      canvas.width = 320;
      canvas.height = 240;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let buf = new Uint8Array(0);
      let last = performance.now();

      const findMarker = (data: Uint8Array, m0: number, m1: number, from: number): number => {
        for (let i = from; i < data.length - 1; i++) {
          if (data[i] === m0 && data[i + 1] === m1) return i;
        }
        return -1;
      };

      const handleJpeg = async (jpeg: Uint8Array) => {
        if (!runningRef.current) return;
        let bmp: ImageBitmap | null = null;
        try {
          // 复制一份到自有 ArrayBuffer：stream 分片来的 Uint8Array 可能是 SharedArrayBuffer 视图
          const bytes = new Uint8Array(jpeg.byteLength);
          bytes.set(jpeg);
          const blob = new Blob([bytes], { type: 'image/jpeg' });
          if (typeof createImageBitmap === 'function') {
            bmp = await createImageBitmap(blob);
            ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
          } else {
            const url = URL.createObjectURL(blob);
            try {
              const img = new Image();
              img.src = url;
              await img.decode();
              ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            } finally {
              URL.revokeObjectURL(url);
            }
          }
          const pv = previewRef.current;
          if (pv) {
            const pctx = pv.getContext('2d');
            if (pctx) {
              pctx.save();
              // 镜像显示，和骨架叠加层、镜像后的手部坐标一致
              pctx.translate(pv.width, 0);
              pctx.scale(-1, 1);
              pctx.drawImage(canvas, 0, 0, pv.width, pv.height);
              pctx.restore();
            }
          }
        } finally {
          bmp?.close();
        }
        if (!runningRef.current) return;
        const now = performance.now();
        const dt = Math.max(1, now - last);
        last = now;
        try {
          const t0 = performance.now();
          const frame = tracker.detectVideo(canvas, now);
          const took = performance.now() - t0;
          const perf = perfRef.current;
          perf.emaMs = perf.emaMs > 0 ? perf.emaMs * 0.8 + took * 0.2 : took;
          emit(frame, dt);
        } catch {
          /* 单帧失败不打断 */
        }
      };

      // 只解码"最新一帧"：手机推理速度低于推流帧率时，丢弃积压的旧帧，
      // 否则会越积越慢，手晃半天画面才动一下。
      let latestJpeg: Uint8Array | null = null;
      let pumping = false;
      const pump = async () => {
        if (pumping) return;
        pumping = true;
        try {
          while (runningRef.current && latestJpeg) {
            const jpeg = latestJpeg;
            latestJpeg = null;
            await handleJpeg(jpeg);
          }
        } finally {
          pumping = false;
        }
      };

      try {
        while (runningRef.current) {
          const { value, done } = await reader.read();
          if (done) break;
          if (!value || value.length === 0) continue;
          const merged = new Uint8Array(buf.length + value.length);
          merged.set(buf);
          merged.set(value, buf.length);
          buf = merged;

          let soi = findMarker(buf, 0xff, 0xd8, 0);
          if (soi < 0) {
            if (buf.length > 1) buf = buf.slice(buf.length - 1);
            continue;
          }
          if (soi > 0) buf = buf.slice(soi);

          while (runningRef.current) {
            const eoi = findMarker(buf, 0xff, 0xd9, 2);
            if (eoi < 0) break;
            const jpeg = buf.slice(0, eoi + 2);
            buf = buf.slice(eoi + 2);
            latestJpeg = jpeg;
            void pump();
            const next = findMarker(buf, 0xff, 0xd8, 0);
            if (next < 0) {
              if (buf.length > 1) buf = buf.slice(buf.length - 1);
              break;
            }
            if (next > 0) buf = buf.slice(next);
          }
        }
      } catch (err) {
        if (!signal.aborted && runningRef.current) {
          const e = err as Error;
          setMessage(`远程摄像头连接中断：${e.message || e.name}`);
        }
      }
    },
    [emit],
  );

  const start = useCallback(async () => {
    if (runningRef.current) return;
    const runId = ++runIdRef.current;
    setStatus('loading');
    setMessage(source === 'remote' ? '正在连接电脑摄像头…' : '正在加载手势模型…');

    try {
      // MediaPipe（约 400 KB）按需加载，不进首屏包
      const { HandTracker } = await import('./hands');
      if (runId !== runIdRef.current) return;

      if (demo) {
        // ?hands=demo2：额外合成一只"法术手"，让它规律地张开/握拳，
        // 用来在没有摄像头的环境里验证双手链路（扩散 / 聚合 / 双手缩放）。
        const twoHands = new URLSearchParams(window.location.search).get('hands') === 'demo2';
        const tracker = await HandTracker.create({ mode: 'IMAGE', numHands: 2, mirror: true });
        if (runId !== runIdRef.current) {
          tracker.close();
          return;
        }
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

      if (source === 'remote') {
        setMessage('正在加载手势模型…');
        const tracker = await HandTracker.create({ mode: 'VIDEO', numHands: 2, mirror: true });
        if (runId !== runIdRef.current) {
          tracker.close();
          return;
        }
        trackerRef.current = tracker;
        setMessage('正在连接电脑摄像头…');
        // 等 React 把预览 canvas 渲染出来（loading 状态已触发渲染）
        for (let i = 0; i < 12 && !previewRef.current; i++) {
          await new Promise<void>((r) => requestAnimationFrame(() => r()));
        }
        const controller = new AbortController();
        abortRef.current = controller;
        let resp: Response;
        try {
          resp = await fetch('/cam/stream', { signal: controller.signal, cache: 'no-store' });
        } catch {
          throw new Error(
            '连接不到电脑摄像头：请确认电脑端运行着 scripts/serve_remote.py，并用同一个地址打开本页',
          );
        }
        if (runId !== runIdRef.current) return;
        if (!resp.ok || !resp.body) {
          let msg = `电脑摄像头不可用（HTTP ${resp.status}）`;
          try {
            const ct = resp.headers.get('content-type') || '';
            const detail = await resp.text();
            if (ct.includes('application/json')) {
              const parsed = JSON.parse(detail) as { error?: string };
              if (parsed?.error) msg = `电脑摄像头不可用：${parsed.error}`;
            } else if (ct.includes('text/html') || /^\s*<!doctype|^\s*<html/i.test(detail)) {
              msg = `电脑摄像头不可用（HTTP ${resp.status}）：摄像头服务未就绪。请确认电脑端运行着 scripts/serve_remote.py，且 8092 端口没有被静态服务器占用`;
            } else if (detail.trim()) {
              msg = `电脑摄像头不可用：${detail.trim().slice(0, 100)}`;
            }
          } catch {
            /* 响应体读不出来就保留 HTTP 状态提示 */
          }
          throw new Error(msg);
        }
        runningRef.current = true;
        gestureState.current = createGestureState({ pointerSide, ...loadGestureOverrides() });
        setStatus('running');
        setMessage('识别中 · 电脑摄像头');
        void loopRemote(resp.body.getReader(), controller.signal);
        return;
      }

      if (!navigator.mediaDevices?.getUserMedia) {
        const msg = window.isSecureContext
          ? '浏览器不支持摄像头'
          : '当前页面不是安全连接：电脑请用 http://localhost:5175 ；手机用手机摄像头请用 https://IP:8443';
        throw Object.assign(new Error(msg), { name: 'NoMediaDevices' });
      }

      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 480 },
            height: { ideal: 360 },
            frameRate: { ideal: 30, max: 60 },
            facingMode: 'user',
          },
          audio: false,
        });
      } catch (err) {
        // 个别摄像头不接受 facingMode/分辨率约束，退回最宽松的约束再试一次
        if ((err as Error).name === 'OverconstrainedError') {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        } else {
          throw err;
        }
      }
      if (runId !== runIdRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) throw new Error('缺少视频元素');
      video.srcObject = stream;
      await video.play();
      if (runId !== runIdRef.current) return;

      setMessage('正在加载手势模型…');
      const tracker = await HandTracker.create({ mode: 'VIDEO', numHands: 2, mirror: true });
      if (runId !== runIdRef.current) {
        tracker.close();
        return;
      }
      trackerRef.current = tracker;
      gestureState.current = createGestureState({ pointerSide, ...loadGestureOverrides() });
      runningRef.current = true;
      setStatus('running');
      setMessage('识别中 · 右手选照片（停一下或捏合），左手左右转动场景');
      void loopVideo();
    } catch (err) {
      if (runId !== runIdRef.current) return;
      const e = err as Error & { name?: string };
      runningRef.current = false;
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      if (e.name === 'NotAllowedError' || e.name === 'SecurityError') {
        setStatus('denied');
        setMessage('摄像头权限被拒绝：请在地址栏左侧允许摄像头后重试');
      } else if (e.name === 'NotFoundError') {
        setStatus('error');
        setMessage('没有找到可用摄像头');
      } else if (e.name === 'NotReadableError') {
        setStatus('error');
        setMessage('摄像头被其它程序占用或无法启动（关闭占用摄像头的应用后重试）');
      } else if (e.name === 'NoMediaDevices') {
        setStatus('error');
        setMessage(e.message || '浏览器不支持摄像头');
      } else {
        setStatus('error');
        setMessage(e.message || '手势识别启动失败');
      }
    }
  }, [demo, pointerSide, emit, loopVideo, loopRemote, source]);

  useEffect(() => () => stop(), [stop]);

  return { status, message, videoRef, previewRef, start, stop, debugInfo };
}
