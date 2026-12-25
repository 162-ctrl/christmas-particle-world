import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { ParticleWorld } from './engine/World';
import { PhotoPoints, type PhotoStyle } from './engine/PhotoPoints';
import { drawDemoArtwork } from './engine/demoArt';
import { listPhotos, putPhoto, removePhoto, type StoredPhoto } from './storage/photoStore';
import {
  useHandControl,
  type CameraSource,
  type GestureEvent,
  type GestureFrameInfo,
} from './gestures/useHandControl';
import { HAND_CONNECTIONS } from './gestures/connections';
import type { HandFrame } from './gestures/hands';
import {
  DEFAULT_GESTURE_CONFIG,
  clearGestureOverrides,
  loadGestureOverrides,
  saveGestureOverrides,
  type GestureConfig,
} from './gestures/gestureLogic';
import { ambience } from './engine/audio';

interface Item {
  stored: StoredPhoto;
  url: string;
}

interface Blessing {
  title: string;
  text: string;
}

interface DanmakuItem {
  id: number;
  text: string;
  top: number;
  dur: number;
  color: string;
}

const BLESSINGS: Blessing[] = [
  { title: '平安喜乐', text: '愿你这一整个冬天，都被温柔和星光包围。' },
  { title: '圣诞快乐', text: '愿所有美好都像雪花一样，悄悄落在你身边。' },
  { title: '心想事成', text: '今年许下的愿望，来年都会一一实现。' },
  { title: '万事胜意', text: '愿你所念皆如愿，所行皆坦途。' },
  { title: '岁岁欢愉', text: '愿你眼里有光，心中有爱，四季都暖。' },
  { title: '好运常伴', text: '愿好运像星星一样，每晚都陪着你。' },
];

const RISING_WISHES = [
  '愿你被这个世界温柔以待',
  '平安喜乐 万事胜意',
  '星光不问赶路人',
  '岁岁常欢愉 年年皆胜意',
  '愿所求皆如愿',
  '所有美好如约而至',
  'Merry Christmas',
  '愿你眼里有光 心中有爱',
  '好运像星星一样常伴',
];

function makeId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `p_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

const NOTES_KEY = 'cpw.photo.notes.v1';
function loadPhotoNotes(): Record<string, string> {
  try {
    const raw = localStorage.getItem(NOTES_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === 'string') out[k] = v;
    }
    return out;
  } catch {
    return {};
  }
}
function savePhotoNotes(notes: Record<string, string>): void {
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch {
    /* 隐私模式写不了就只在本轮生效 */
  }
}

const STYLES_KEY = 'cpw.photo.styles.v1';
function loadPhotoStyles(): Record<string, PhotoStyle> {
  try {
    const raw = localStorage.getItem(STYLES_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const out: Record<string, PhotoStyle> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (v === 'original' || v === 'particle') out[k] = v;
    }
    return out;
  } catch {
    return {};
  }
}
function savePhotoStyles(styles: Record<string, PhotoStyle>): void {
  try {
    localStorage.setItem(STYLES_KEY, JSON.stringify(styles));
  } catch {
    /* 隐私模式写不了就只在本轮生效 */
  }
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const worldRef = useRef<ParticleWorld | null>(null);
  const photosRef = useRef<Map<string, PhotoPoints>>(new Map());
  const fileRef = useRef<HTMLInputElement | null>(null);
  const toastTimer = useRef<number>(0);
  const itemsRef = useRef<Item[]>([]);
  const photoStylesRef = useRef<Record<string, PhotoStyle>>({});

  const [items, setItems] = useState<Item[]>([]);
  const [photoStyles, setPhotoStyles] = useState<Record<string, PhotoStyle>>(() => loadPhotoStyles());
  const [focused, setFocused] = useState<string | null>(null);
  /** 顶部的日期/时间（像参考视频那样的"正在过节"氛围） */
  const [clock, setClock] = useState('');
  const [fps, setFps] = useState(0);
  const [particles, setParticles] = useState(0);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [booted, setBooted] = useState(false);
  const introEnabled = useMemo(
    () => !new URLSearchParams(window.location.search).get('intro')?.includes('0'),
    [],
  );
  const [entered, setEntered] = useState(() => !introEnabled);
  const [introRunning, setIntroRunning] = useState(false);
  const [handTarget, setHandTarget] = useState<string | null>(null);
  // 融合强度：0 = 照片贴在形状表面（清楚），1 = 沉进形状内部（更像图案的一部分）
  const [embed, setEmbed] = useState(0);
  const [sound, setSound] = useState(false);
  const [showHelp, setShowHelp] = useState(
    () => new URLSearchParams(window.location.search).get('help') === '1',
  );

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLCanvasElement | null>(null);
  const handTargetRef = useRef<string | null>(null);
  /** 手势"悬停停留"选择：光标停在同一张照片上的累计时间 */
  const hoverRef = useRef<{ id: string | null; ms: number; out: number }>({ id: null, ms: 0, out: 0 });
  // 左手上一帧的掌心 x：左右移动的差值用来转动场景
  const rotateRef = useRef<number | null>(null);
  const focusedRef = useRef<string | null>(null);
  const embedRef = useRef(0);
  const danmakuId = useRef(0);
  const [danmakuList, setDanmakuList] = useState<DanmakuItem[]>([]);
  const [danmakuText, setDanmakuText] = useState('');
  /** 点选聚焦的稳定引用（世界初始化时就要绑定事件，不能等回调重建） */
  const toggleFocusRef = useRef<(id: string) => void>(() => {});
  const openBlindBoxRef = useRef<(id: number) => void>(() => {});
  const [blessing, setBlessing] = useState<Blessing | null>(null);
  const [photoBox, setPhotoBox] = useState<{ boxId: number; photoId: string } | null>(null);
  const [photoNotes, setPhotoNotes] = useState<Record<string, string>>(() => loadPhotoNotes());

  itemsRef.current = items;
  photoStylesRef.current = photoStyles;

  const flash = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  const togglePhotoStyle = useCallback((id: string) => {
    const current = photoStylesRef.current[id] ?? 'original';
    const next: PhotoStyle = current === 'particle' ? 'original' : 'particle';
    const styles = { ...photoStylesRef.current, [id]: next };
    photoStylesRef.current = styles;
    setPhotoStyles(styles);
    savePhotoStyles(styles);
    photosRef.current.get(id)?.setStyle(next);
    flash(next === 'particle' ? '已切换为粒子画' : '已切换为原图');
  }, [flash]);

  const syncWorld = useCallback(() => {
    const world = worldRef.current;
    if (!world) return;
    const entries = itemsRef.current
      .filter((it) => photosRef.current.has(it.stored.id))
      .map((it) => ({ id: it.stored.id, photo: photosRef.current.get(it.stored.id)! }));
    world.sync(entries);
    setParticles(world.decorParticles);
  }, []);

  /** 把一张已入库照片变成世界里的"光片"；返回是否成功 */
  const register = useCallback(
    async (stored: StoredPhoto, flashOnError = true): Promise<boolean> => {
      if (photosRef.current.has(stored.id)) return true;
      try {
        // 用 HTMLImageElement 而不是 ImageBitmap：three 的 flipY 对 ImageBitmap 无效，
        // 直接用会上下颠倒。
        const img = new Image();
        const objUrl = URL.createObjectURL(stored.blob);
        img.src = objUrl;
        await img.decode();
        const aspect = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1;
        // 照片由粒子组成；静止时由清晰的同一张贴图显示，粒子只在被拨开处露出来，
        // 所以粒子数不需要很密（省 GPU）
        const existing = photosRef.current.size;
        const budget = Math.round(Math.min(9000, Math.max(4500, 18000 / (existing + 1))));
        // objectURL 交给粒子照片自己管，等销毁时再撤销
        const photo = new PhotoPoints(img, aspect, { budget, sourceUrl: objUrl });
        photo.setStyle(photoStylesRef.current[stored.id] ?? 'original');
        photosRef.current.set(stored.id, photo);
        setItems((prev) => {
          const next = prev.some((i) => i.stored.id === stored.id)
            ? prev
            : [...prev, { stored, url: URL.createObjectURL(stored.blob) }];
          itemsRef.current = next;
          return next;
        });
        return true;
      } catch (err) {
        if (flashOnError) flash(`照片读取失败：${(err as Error).message}`);
        return false;
      }
    },
    [flash],
  );

  /* ------------------------------ 启动 ------------------------------ */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const world = new ParticleWorld(canvas, { onFps: setFps });
    worldRef.current = world;
    // 主页固定为圣诞树场景，彻底简化界面
    world.setScene('tree');
    world.setEmbed(embedRef.current);
    let cancelled = false;

    /* 鼠标 / 触屏：点照片聚焦，移上去变手型光标 */
    let downAt: { x: number; y: number; t: number } | null = null;
    const norm = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return {
        nx: (e.clientX - rect.left) / Math.max(1, rect.width),
        ny: (e.clientY - rect.top) / Math.max(1, rect.height),
      };
    };
    const onPointerDown = (e: PointerEvent) => {
      downAt = { x: e.clientX, y: e.clientY, t: performance.now() };
    };
    const onPointerUp = (e: PointerEvent) => {
      const down = downAt;
      downAt = null;
      if (!down) return;
      const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      // 拖拽旋转不应该误触发聚焦
      if (moved > 9 || performance.now() - down.t > 700) return;
      const { nx, ny } = norm(e);
      const boxId = world.pickBox(nx, ny);
      if (boxId !== null) {
        openBlindBoxRef.current(boxId);
        return;
      }
      const id = world.pickAt(nx, ny, 1.0);
      if (id) toggleFocusRef.current(id);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (downAt) return;
      const { nx, ny } = norm(e);
      // 指针位置的粒子排斥场
      world.setPointerNdc(nx * 2 - 1, -(ny * 2 - 1));
      canvas.style.cursor = world.pickBox(nx, ny) !== null || world.pickAt(nx, ny, 1.0) ? 'pointer' : 'grab';
    };
    const onPointerLeave = () => world.setPointerNdc(null);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    void (async () => {
      try {
        const rows = await listPhotos();
        for (const row of rows) {
          if (cancelled) return;
          await register(row, false);
        }
      } catch {
        /* IndexedDB 不可用时静默继续 */
      }
      if (cancelled) return;
      syncWorld();
      setBooted(true);
      // 首帧已经画出来了，才开始播开场动画（否则动画会在初始化时放完）
      canvas.dataset.ready = '1';
      document.documentElement.classList.add('booted');
    })();

    return () => {
      cancelled = true;
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      world.dispose();
      worldRef.current = null;
      photosRef.current.clear();
    };
  }, [register, syncWorld]);

  useEffect(() => {
    if (booted) syncWorld();
  }, [items, booted, syncWorld]);

  useEffect(() => {
    document.documentElement.classList.toggle('entered', entered);
  }, [entered]);

  useEffect(() => {
    if (!entered || !introEnabled) {
      setIntroRunning(false);
      return;
    }
    setIntroRunning(true);
    const t = window.setTimeout(() => setIntroRunning(false), 16500);
    return () => window.clearTimeout(t);
  }, [entered, introEnabled]);

  useEffect(() => {
    document.documentElement.classList.toggle('intro-running', introRunning);
  }, [introRunning]);

  const enterScene = useCallback(() => {
    worldRef.current?.startIntro();
    setEntered(true);
    // 浏览器要求用户手势后才能出声：点击「进入圣诞夜」的这一刻正好开始播放圣诞音乐
    if (!ambience.running) {
      void ambience.start().then(() => setSound(ambience.running));
    }
  }, []);

  // ?intro=0 没有进入按钮，用第一次点击/按键来启动音乐
  useEffect(() => {
    if (entered || introEnabled) return;
    const start = () => {
      if (!ambience.running) void ambience.start().then(() => setSound(ambience.running));
    };
    window.addEventListener('pointerdown', start, { once: true });
    window.addEventListener('keydown', start, { once: true });
    return () => {
      window.removeEventListener('pointerdown', start);
      window.removeEventListener('keydown', start);
    };
  }, [entered, introEnabled]);

  useEffect(() => {
    embedRef.current = embed;
    worldRef.current?.setEmbed(embed);
  }, [embed, booted]);

  /* ---------------------------- 导入照片 ---------------------------- */
  const importFiles = useCallback(
    async (files: File[]) => {
      const images = files.filter((f) => f.type.startsWith('image/'));
      if (!images.length) {
        flash('请选择图片文件');
        return;
      }
      setBusy(true);
      let ok = 0;
      for (const file of images) {
        try {
          const bitmap = await createImageBitmap(file);
          const stored: StoredPhoto = {
            id: makeId(),
            name: file.name,
            blob: file,
            createdAt: Date.now() + ok,
            width: bitmap.width,
            height: bitmap.height,
          };
          bitmap.close?.();
          await putPhoto(stored);
          if (await register(stored)) ok += 1;
        } catch (err) {
          flash(`「${file.name}」导入失败：${(err as Error).message}`);
        }
      }
      setBusy(false);
      if (ok) flash(ok === 1 ? '照片已加入' : `已加入 ${ok} 张照片`);
    },
    [flash, register],
  );

  const loadDemo = useCallback(async () => {
    setBusy(true);
    try {
      const art = drawDemoArtwork();
      const blob = await new Promise<Blob | null>((resolve) =>
        art.toBlob((b) => resolve(b), 'image/jpeg', 0.94),
      );
      if (!blob) throw new Error('示例图生成失败');
      const stored: StoredPhoto = {
        id: makeId(),
        name: '示例 · 圣诞粒子树',
        blob,
        createdAt: Date.now(),
        width: art.width,
        height: art.height,
      };
      await putPhoto(stored);
      await register(stored);
      flash('示例照片已载入');
    } catch (err) {
      flash((err as Error).message);
    } finally {
      setBusy(false);
    }
  }, [flash, register]);

  // 开发辅助：?photo=/xxx.jpg 用真实照片走一遍完整导入管线（仅 DEV 生效）
  const devPhotoOnce = useRef(false);
  useEffect(() => {
    if (!booted || !import.meta.env.DEV || devPhotoOnce.current) return;
    const src = new URLSearchParams(window.location.search).get('photo');
    if (!src) return;
    devPhotoOnce.current = true;
    void (async () => {
      try {
        const res = await fetch(src);
        const blob = await res.blob();
        const name = decodeURIComponent(src.split('/').pop() || 'photo.jpg');
        // 同名照片已经在库里就不再重复导入（刷新页面时避免堆积重复样本）
        if (itemsRef.current.some((i) => i.stored.name === name)) return;
        await importFiles([new File([blob], name, { type: blob.type || 'image/jpeg' })]);
      } catch (err) {
        flash(`照片加载失败：${(err as Error).message}`);
      }
    })();
  }, [booted, importFiles, flash]);

  /* ---------------------------- 交互行为 ---------------------------- */
  const toggleFocus = useCallback(
    (id: string) => {
      const next = focusedRef.current === id ? null : id;
      focusedRef.current = next;
      setFocused(next);
      worldRef.current?.focus(next);
      if (next) ambience.chime();
    },
    [],
  );
  toggleFocusRef.current = toggleFocus;

  const openBlindBox = useCallback(
    (boxId: number) => {
      worldRef.current?.openBox(boxId);
      const item = items[boxId];
      if (item) {
        setPhotoBox({ boxId, photoId: item.stored.id });
        setBlessing(null);
        ambience.chime();
        flash('拆开了一个装满回忆的礼物盒');
        return;
      }
      const note = BLESSINGS[boxId % BLESSINGS.length];
      setBlessing(note);
      ambience.chime();
      flash('拆开了一个圣诞盲盒');
    },
    [flash, items],
  );
  openBlindBoxRef.current = openBlindBox;

  const exportSnapshot = useCallback(async () => {
    const world = worldRef.current;
    if (!world) return;
    const blob = await world.capture();
    if (!blob) {
      flash('导出失败：当前浏览器不支持');
      return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const d = new Date();
    const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}`;
    a.href = url;
    a.download = `particle-world-${stamp}.png`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    flash('已导出当前画面');
  }, [flash]);

  const clearFocus = useCallback(() => {
    focusedRef.current = null;
    setFocused(null);
    worldRef.current?.focus(null);
    hoverRef.current.ms = 0;
  }, []);

  /* ----------------------------- 手势交互 ---------------------------- */
  const demoHands = useMemo(
    () => (new URLSearchParams(window.location.search).get('hands') || '').startsWith('demo'),
    [],
  );
  const pointerSide = useMemo<'left' | 'right'>(() => {
    const v = new URLSearchParams(window.location.search).get('pointer');
    return v === 'left' ? 'left' : 'right';
  }, []);
  const debugHud = useMemo(
    () => new URLSearchParams(window.location.search).get('debug') === '1',
    [],
  );
  // 摄像头来源：手机默认用电脑推流（remote），电脑默认用本机镜头（local）；?cam=remote/local 可强制
  const initialCam = useMemo<CameraSource>(() => {
    const q = new URLSearchParams(window.location.search).get('cam');
    if (q === 'remote' || q === 'local') return q;
    return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ? 'remote' : 'local';
  }, []);
  const [camSource, setCamSource] = useState<CameraSource>(initialCam);

  /* 真机阈值校准：?debug=1 面板里观测极值，一键写进 localStorage */
  const [effectiveCfg, setEffectiveCfg] = useState<GestureConfig>(() => ({
    ...DEFAULT_GESTURE_CONFIG,
    ...loadGestureOverrides(),
  }));
  const [calib, setCalib] = useState({ pMin: Infinity, pMax: -Infinity, oMin: Infinity, oMax: -Infinity });

  const pinchSpan = calib.pMax - calib.pMin;
  const openSpan = calib.oMax - calib.oMin;
  const calibReady =
    (Number.isFinite(calib.pMax) && pinchSpan > 0.25) ||
    (Number.isFinite(calib.oMax) && openSpan > 0.15);

  const fmtRange = (a: number, b: number) =>
    Number.isFinite(a) && Number.isFinite(b) ? `${a.toFixed(2)} – ${b.toFixed(2)}` : '—';

  const applyCalibration = useCallback(() => {
    const next: Partial<GestureConfig> = { ...loadGestureOverrides() };
    if (pinchSpan > 0.25) {
      next.pinchOn = +(calib.pMin + pinchSpan * 0.3).toFixed(3);
      next.pinchOff = +(calib.pMin + pinchSpan * 0.62).toFixed(3);
    }
    if (openSpan > 0.15) {
      next.openEnter = +(calib.oMax - openSpan * 0.18).toFixed(3);
      next.openExit = +(calib.oMax - openSpan * 0.42).toFixed(3);
      next.fistEnter = +(calib.oMin + openSpan * 0.22).toFixed(3);
      next.fistExit = +(calib.oMin + openSpan * 0.45).toFixed(3);
    }
    saveGestureOverrides(next);
    setEffectiveCfg({ ...DEFAULT_GESTURE_CONFIG, ...next });
    flash('已按本机数值校准，重新开启手势后生效');
  }, [calib.oMax, calib.oMin, calib.pMin, openSpan, pinchSpan, flash]);

  const resetCalibration = useCallback(() => {
    clearGestureOverrides();
    setEffectiveCfg({ ...DEFAULT_GESTURE_CONFIG });
    setCalib({ pMin: Infinity, pMax: -Infinity, oMin: Infinity, oMax: -Infinity });
    flash('已恢复默认手势阈值');
  }, [flash]);

  const focusPhoto = useCallback((id: string | null) => {
    focusedRef.current = id;
    setFocused(id);
    worldRef.current?.focus(id);
    if (id) ambience.chime();
  }, []);

  const onHandFrame = useCallback((frame: HandFrame, dt: number, info: GestureFrameInfo) => {
    const cursor = cursorRef.current;
    const world = worldRef.current;
    // 悬停计时按真实帧间隔走（以前写死 28ms/帧，帧率低时"停一下"要 1 秒多、帧率高时又太容易误触）
    const dtHover = Math.min(120, Math.max(8, dt));

    if (cursor) {
      if (info.pointer) {
        cursor.style.opacity = '1';
        cursor.style.transform = `translate3d(${info.pointer.x * window.innerWidth}px, ${
          info.pointer.y * window.innerHeight
        }px, 0)`;
        cursor.classList.toggle('pinching', info.pinched);
      } else {
        cursor.style.opacity = '0';
      }
    }

    // 磁吸：先按矩形命中，没命中就吸最近的一张（半径 0.24），大幅降低"捏不中"的挫败感
    const id =
      info.pointer && world
        ? (world.pickAt(info.pointer.x, info.pointer.y, 1.5) ??
          world.nearestSlot(info.pointer.x, info.pointer.y, 0.36))
        : null;
    if (cursor && id) cursor.classList.add('target');
    else if (cursor) cursor.classList.remove('target');
    if (id !== handTargetRef.current) {
      handTargetRef.current = id;
      setHandTarget(id);
    }

    // 悬停不再自动选中：右手握拳才是选取（握拳事件见 onGesture 的 'select'）
    if (cursor) cursor.style.setProperty('--hold', '0');

    if (world) {
      // 左手张开/并拢 → 连续控制整体画面大小（张开推近放大，并拢拉远缩小）
      if (info.spellPresent) {
        const dist = 26 - info.openness * 19; // 0→26 远，1→7 近
        world.setHandZoom(Math.min(26, Math.max(7, dist)));
      } else {
        world.setHandZoom(null);
      }

      // 右手左右拨动 → 整个场景左右转动
      if (info.pointer) {
        const prev = rotateRef.current;
        if (prev !== null) {
          const dx = info.pointer.x - prev;
          if (Math.abs(dx) > 0.0015) world.rotateBy(-dx * 2.4);
        }
        rotateRef.current = info.pointer.x;
      } else {
        rotateRef.current = null;
      }

      // 手在画面里移动 → 整层粒子/照片轻微摆动，形状保持不变
      if (info.pointer) world.setHandSway(info.pointer.x * 2 - 1, info.pointer.y * 2 - 1);
      // 指尖所在位置的粒子排斥场（和鼠标走同一套）
      world.setPointerNdc(
        info.pointer ? info.pointer.x * 2 - 1 : null,
        info.pointer ? -(info.pointer.y * 2 - 1) : 0,
      );
    }

    // 摄像头小窗里画骨架
    const cv = overlayRef.current;
    if (cv) {
      const ctx = cv.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, cv.width, cv.height);
        for (const h of frame.hands) {
          ctx.strokeStyle = h.handedness === 'Right' ? 'rgba(232,197,128,.9)' : 'rgba(140,200,255,.9)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (const [a, b] of HAND_CONNECTIONS) {
            const p = h.landmarks[a];
            const q = h.landmarks[b];
            ctx.moveTo(p.x * cv.width, p.y * cv.height);
            ctx.lineTo(q.x * cv.width, q.y * cv.height);
          }
          ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,.9)';
          for (const p of h.landmarks) {
            ctx.beginPath();
            ctx.arc(p.x * cv.width, p.y * cv.height, 1.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
  }, []);

  const onGesture = useCallback(
    (evt: GestureEvent) => {
      if (evt.type === 'select') {
        // 手势只负责选中照片；礼物盒必须用鼠标点击才能拆开
        const id = handTargetRef.current;
        if (id && focusedRef.current === id) clearFocus();
        else if (id) focusPhoto(id);
      } else if (evt.type === 'swipeDown' || evt.type === 'spread') {
        // 手掌快速下挥：散开（张开手不稳，改用挥掌）
        worldRef.current?.scatterAll();
        ambience.whoosh(true);
      } else if (evt.type === 'swipeUp' || evt.type === 'fist') {
        // 手掌快速上挥：归位
        worldRef.current?.gatherAll();
        ambience.whoosh(false);
      }
    },
    [focusPhoto, clearFocus],
  );

  const hands = useHandControl({
    onFrame: onHandFrame,
    onGesture,
    demo: demoHands,
    pointerSide,
    debug: debugHud,
    source: camSource,
  });

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      setClock(`${d.getMonth() + 1}月${d.getDate()}日 ${pad(d.getHours())}:${pad(d.getMinutes())}`);
    };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (demoHands) void hands.start();
    // 只在演示模式下自动启动一次
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demoHands]);

  useEffect(() => {
    const info = hands.debugInfo;
    if (!debugHud || !info) return;
    setCalib((c) => ({
      pMin: Math.min(c.pMin, info.pinchRatio),
      pMax: Math.max(c.pMax, info.pinchRatio),
      oMin: Math.min(c.oMin, info.pointerOpenness),
      oMax: Math.max(c.oMax, info.pointerOpenness),
    }));
  }, [debugHud, hands.debugInfo]);

  const removeItem = useCallback(
    async (id: string) => {
      const item = itemsRef.current.find((i) => i.stored.id === id);
      await removePhoto(id);
      photosRef.current.delete(id);
      if (item) URL.revokeObjectURL(item.url);
      const next = itemsRef.current.filter((i) => i.stored.id !== id);
      itemsRef.current = next;
      setItems(next);
      if (focused === id) {
        setFocused(null);
        worldRef.current?.focus(null);
      }
      flash('已移除');
    },
    [flash, focused],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        const world = worldRef.current;
        if (!world) return;
        const first = photosRef.current.values().next().value as PhotoPoints | undefined;
        if (!first) return;
        if (first.mix > 0.5) world.scatterAll();
        else world.gatherAll();
      } else if (e.key === 'Escape') {
        if (showHelp) setShowHelp(false);
        else clearFocus();
      } else if (e.key.toLowerCase() === 'r') {
        worldRef.current?.resetView();
      } else if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        setShowHelp((v) => !v);
      } else if (e.key.toLowerCase() === 'e') {
        void exportSnapshot();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [clearFocus, exportSnapshot, showHelp]);

  /** 发送一条漂浮弹幕祝福 */
  const sendDanmaku = useCallback(() => {
    const text = danmakuText.trim().slice(0, 40);
    if (!text) {
      flash('先写一句祝福再发送吧');
      return;
    }
    const colors = ['#ffe8b6', '#c9e7ff', '#ffd3e0', '#d6ffe8'];
    const id = ++danmakuId.current;
    const dur = 7 + Math.random() * 4;
    setDanmakuList((prev) => [
      ...prev.slice(-7),
      {
        id,
        text,
        top: 16 + Math.random() * 62,
        dur,
        color: colors[id % colors.length],
      },
    ]);
    setDanmakuText('');
    ambience.chime();
    window.setTimeout(() => {
      setDanmakuList((prev) => prev.filter((d) => d.id !== id));
    }, dur * 1000 + 400);
  }, [danmakuText, flash]);

  /* ---------------------------- 拖拽上传 ---------------------------- */
  const dragDepth = useRef(0);
  useEffect(() => {
    const onDragEnter = (e: DragEvent) => {
      if (!e.dataTransfer?.types.includes('Files')) return;
      e.preventDefault();
      dragDepth.current += 1;
      setDragging(true);
    };
    const onDragOver = (e: DragEvent) => {
      if (!e.dataTransfer?.types.includes('Files')) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
    };
    const onDragLeave = (e: DragEvent) => {
      if (!e.dataTransfer?.types.includes('Files')) return;
      e.preventDefault();
      dragDepth.current = Math.max(0, dragDepth.current - 1);
      if (dragDepth.current === 0) setDragging(false);
    };
    const onDrop = (e: DragEvent) => {
      if (!e.dataTransfer) return;
      e.preventDefault();
      dragDepth.current = 0;
      setDragging(false);
      const files = Array.from(e.dataTransfer.files);
      if (files.length) void importFiles(files);
    };
    window.addEventListener('dragenter', onDragEnter);
    window.addEventListener('dragover', onDragOver);
    window.addEventListener('dragleave', onDragLeave);
    window.addEventListener('drop', onDrop);
    return () => {
      window.removeEventListener('dragenter', onDragEnter);
      window.removeEventListener('dragover', onDragOver);
      window.removeEventListener('dragleave', onDragLeave);
      window.removeEventListener('drop', onDrop);
    };
  }, [importFiles]);

  const hasPhotos = items.length > 0;
  const boxItem = photoBox ? items.find((i) => i.stored.id === photoBox.photoId) ?? null : null;

  return (
    <>
      <canvas id="scene" ref={canvasRef} />
      <div className="vignette" />
      <div className="grain" />

      <div className="shooting-stars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>

      {introRunning && (
        <div className="rising-wishes" aria-hidden="true">
          {RISING_WISHES.map((w, i) => {
            const variant = ['shoot-l', 'shoot-r', 'swirl'][i % 3];
            const left =
              variant === 'shoot-l'
                ? 58 + ((i * 13) % 26)
                : variant === 'shoot-r'
                  ? 8 + ((i * 11) % 22)
                  : 26 + ((i * 17) % 44);
            return (
              <span
                key={i}
                className={`wish ${variant}`}
                style={{
                  left: `${left}%`,
                  animationDelay: `${7.2 + i * 0.55}s`,
                }}
              >
                {w}
              </span>
            );
          })}
        </div>
      )}

      <div className="danmaku-layer" aria-hidden="true">
        {danmakuList.map((d) => (
          <span
            key={d.id}
            className="danmaku"
            style={{ top: `${d.top}vh`, color: d.color, animationDuration: `${d.dur}s` }}
            onAnimationEnd={() => setDanmakuList((prev) => prev.filter((x) => x.id !== d.id))}
          >
            ✨ {d.text}
          </span>
        ))}
      </div>

      <header className="brand">
        <div className="kicker">Christmas</div>
        <h1>
          PARTICLE <em>WORLD</em>
        </h1>
        <div className="sub">圣诞粒子奇境 · V0.1</div>
        <div className="greeting">
          <span className="to">朋友，圣诞快乐！</span>
          <span className="now">{clock}</span>
        </div>
      </header>

      <div id="hud">
        <div className="pill">
          <span className={`dot${fps && fps < 32 ? ' warn' : ''}`} />
          <span>{fps} FPS</span>
        </div>
        <div className="pill">
          <span>{particles.toLocaleString('en-US')} 装饰粒子</span>
        </div>
        <button className="pill help-open" aria-label="使用说明" onClick={() => setShowHelp(true)}>
          ?
        </button>
      </div>

      {showHelp && (
        <div className="help" onClick={() => setShowHelp(false)}>
          <div className="help-card" onClick={(e) => e.stopPropagation()}>
            <h2>怎么玩</h2>
            <div className="help-grid">
              <div>
                <h3>鼠标 / 触屏</h3>
                <ul>
                  <li>点照片 → 聚焦；再点一次退出</li>
                  <li>点树周围漂浮的「?」礼物盒 → 拆开一句圣诞祝福</li>
                  <li>拖拽旋转、滚轮或双指缩放</li>
                  <li>空格 散开 / 归位，R 复位，Esc 退出聚焦</li>
                  <li>底部输入框发一条弹幕祝福，缩略图可单张删除</li>
                </ul>
              </div>
              <div>
                <h3>摄像头手势</h3>
                <ul>
                  <li>右手左右拨动 → 整个画面左右转动，光标对准照片；<b>右手握拳</b> → 选取 / 放大照片（再握拳退出）</li>
                  <li>左手<b>张开 / 并拢</b> → 整体画面放大 / 缩小</li>
                  <li>快速下挥 → 散开，上挥 → 归位（慢慢移动不会误触发）</li>
                </ul>
              </div>
            </div>
            <p className="help-note">
              照片只在浏览器里处理：采样在内存里完成，原图存在 IndexedDB，摄像头画面只供本页识别，不会上传到公网。
            </p>
            <button className="primary" onClick={() => setShowHelp(false)}>
              开始玩
            </button>
          </div>
        </div>
      )}

      {!entered && (
        <div className="enter-cover" role="dialog" aria-label="进入圣诞夜">
          <div className="enter-card">
            <div className="enter-kicker">✦ AURORA NOEL ✦</div>
            <h1>
              Merry <em>Christmas</em>
            </h1>
            <p>今夜，星光落满枝头</p>
            <button className="enter-btn" onClick={enterScene}>
              点击进入圣诞夜
            </button>
          </div>
        </div>
      )}

      {!hasPhotos && booted && (
        <div className="empty-hint">
          <h2>把你的照片挂进这个星夜</h2>
          <p>拖入照片 · 或点下面的「上传照片」/「示例照片」</p>
        </div>
      )}

      {focused && (
        <button className="focus-exit" onClick={() => clearFocus()}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 6l-6 6 6 6" />
          </svg>
          退出聚焦
        </button>
      )}

      {entered && !introRunning && (
        <div className="merry-script" aria-hidden="true">
          Merry Christmas
        </div>
      )}

      <div id="hint">
        <div className="hint-desktop">
          <b>拖拽</b> 旋转 · <b>滚轮</b> 缩放 · <b>空格</b> 散开 / 归位 · <b>R</b> 复位
        </div>
        <div className="hint-desktop">
          <b>点击缩略图</b> 聚焦 · <b>Esc</b> 退出聚焦
        </div>
        <div className="hint-touch">
          <b>单指</b> 旋转 · <b>双指</b> 缩放 · <b>轻点照片</b> 聚焦
        </div>
      </div>

      <div className="dock">
        <form
          className="danmaku-bar"
          onSubmit={(e) => {
            e.preventDefault();
            sendDanmaku();
          }}
        >
          <input
            value={danmakuText}
            onChange={(e) => setDanmakuText(e.target.value)}
            placeholder="写一句圣诞祝福，发送成弹幕…"
            aria-label="输入弹幕祝福"
            maxLength={40}
            autoComplete="off"
          />
          <button type="submit">发送</button>
        </form>
        <div className="tray">
          {items.length === 0 && <span className="tray-empty">还没有照片</span>}
          {items.map((it) => {
            const style = photoStyles[it.stored.id] ?? 'original';
            return (
            <div className="thumb-wrap" key={it.stored.id}>
              <button
                className={`thumb${focused === it.stored.id ? ' active' : ''}`}
                title={`${it.stored.name}（点击聚焦）`}
                onClick={() => toggleFocus(it.stored.id)}
              >
                <img src={it.url} alt={it.stored.name} />
              </button>
              <button
                className="x"
                aria-label="移除照片"
                onClick={() => void removeItem(it.stored.id)}
              >
                ✕
              </button>
              <button
                className="mode"
                title={style === 'particle' ? '切换为原图' : '切换为粒子画'}
                onClick={() => togglePhotoStyle(it.stored.id)}
              >
                {style === 'particle' ? '粒' : '原'}
              </button>
            </div>
            );
          })}
        </div>

        <div className="controls">
          <button className="primary" disabled={busy} onClick={() => fileRef.current?.click()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 16V4m0 0L7 9m5-5 5 5" />
              <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
            </svg>
            上传照片
          </button>
          <button disabled={busy} onClick={() => void loadDemo()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 3 2.4 5.2 5.6.7-4.2 3.9 1.1 5.6L12 15.8 7.1 18.4l1.1-5.6L4 8.9l5.6-.7Z" />
            </svg>
            示例照片
          </button>
          <button disabled={!hasPhotos} onClick={() => { worldRef.current?.gatherAll(); ambience.whoosh(false); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3v6m0 6v6M3 12h6m6 0h6" />
              <circle cx="12" cy="12" r="2.2" />
            </svg>
            归位
          </button>
          <button disabled={!hasPhotos} onClick={() => { worldRef.current?.scatterAll(); ambience.whoosh(true); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l4 4m8-4-4 4M6 18l4-4m8 4-4-4" />
            </svg>
            散开
          </button>
          <button disabled={!hasPhotos} onClick={() => { worldRef.current?.reformAll(); ambience.whoosh(true, 0.8); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 12a8 8 0 1 1-3.2-6.4" />
              <path d="M20 4v5h-5" />
            </svg>
            重组
          </button>
          <button onClick={() => worldRef.current?.resetView()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="7" />
              <path d="M12 5V2m0 20v-3M5 12H2m20 0h-3" />
            </svg>
            重置视角
          </button>
          <label className="embed" title="照片是贴在形状表面，还是沉进形状内部">
            <span>融合</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={embed}
              onChange={(e) => setEmbed(Number(e.target.value))}
            />
          </label>
          <button title="把当前画面存成 PNG" onClick={() => void exportSnapshot()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2.5" />
              <circle cx="12" cy="12" r="3.2" />
            </svg>
            导出画面
          </button>
          <button
            className={hands.status === 'running' ? 'on' : ''}
            onClick={() => {
              if (hands.status === 'running' || hands.status === 'loading') hands.stop();
              else void hands.start();
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v5.5a5.5 5.5 0 0 1-5.5 5.5h-1A4.5 4.5 0 0 1 7 16.5V14" />
            </svg>
            {hands.status === 'running' ? '关闭手势' : hands.status === 'loading' ? '加载中…' : '手势识别'}
          </button>
          {!demoHands && (
            <button
              title="手机访问时选「电脑」：由电脑上的摄像头采集并推流到本页"
              className={camSource === 'remote' ? 'on' : ''}
              onClick={() => {
                if (hands.status === 'running' || hands.status === 'loading') hands.stop();
                setCamSource((s) => (s === 'local' ? 'remote' : 'local'));
                flash(
                  camSource === 'local'
                    ? '已切换到电脑摄像头，点「手势识别」开始'
                    : '已切换到本机摄像头，点「手势识别」开始',
                );
              }}
            >
              摄像头：{camSource === 'remote' ? '电脑' : '本机'}
            </button>
          )}
          <button
            className={sound ? 'on' : ''}
            title="圣诞音乐与风声（程序化合成）"
            onClick={() => {
              if (sound) {
                void ambience.stop();
                setSound(false);
              } else {
                void ambience.start().then(() => setSound(true));
              }
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9v6h3l5 4V5L7 9H4Z" />
              {sound ? <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" /> : <path d="m16 9 5 6m0-6-5 6" />}
            </svg>
            {sound ? '静音' : '音乐'}
          </button>
        </div>
      </div>

      {debugHud && (
        <div className="gesture-debug slots">
          <div className="row">
            <span>照片槽位</span>
            <b>{worldRef.current?.slotCount ?? 0}</b>
          </div>
          {(worldRef.current?.slotDebug ?? []).map((s) => (
            <div className="row" key={s.id}>
              <span>{s.id}</span>
              <b>
                {s.x} / {s.y} / {s.z}
              </b>
              <i>
                {s.scale} · {s.op} · {s.sx},{s.sy}
              </i>
            </div>
          ))}
        </div>
      )}

      {debugHud && hands.debugInfo && (
        <div className="gesture-debug">
          <div className="row">
            <span>手</span>
            <b>{hands.debugInfo.handCount}</b>
          </div>
          <div className="row">
            <span>识别</span>
            <b>{hands.debugInfo.detectFps}fps</b>
            <i>{hands.debugInfo.detectMs}ms/帧</i>
          </div>
          <div className="row">
            <span>捏合比</span>
            <b>{hands.debugInfo.pinchRatio.toFixed(2)}</b>
            <i className={hands.debugInfo.pinched ? 'on' : ''}>
              {hands.debugInfo.pinched ? '捏住' : '松开'}
            </i>
          </div>
          <div className="row">
            <span>指针手张开</span>
            <b>{hands.debugInfo.pointerOpenness.toFixed(2)}</b>
          </div>
          <div className="row">
            <span>法术手张开</span>
            <b>
              {hands.debugInfo.spellPresent ? hands.debugInfo.openness.toFixed(2) : '—'}
            </b>
            <i>{hands.debugInfo.spellMode}</i>
          </div>
          <div className="bar">
            <div style={{ width: `${Math.min(100, hands.debugInfo.pinchRatio * 100)}%` }} />
            <s style={{ left: `${effectiveCfg.pinchOn * 100}%` }} />
            <s style={{ left: `${effectiveCfg.pinchOff * 100}%` }} />
          </div>
          <div className="range">
            捏合区间 {fmtRange(calib.pMin, calib.pMax)} · 张开区间 {fmtRange(calib.oMin, calib.oMax)}
          </div>
          <div className="actions">
            <button onClick={applyCalibration} disabled={!calibReady}>
              应用校准
            </button>
            <button onClick={resetCalibration}>恢复默认</button>
          </div>
        </div>
      )}

      {(hands.status === 'running' || hands.status === 'loading') && (
        <div className={`hand-panel${hands.status === 'running' ? ' live' : ''}`}>
          {camSource === 'remote' && !demoHands ? (
            <canvas ref={hands.previewRef} className="hand-preview" width={150} height={112} />
          ) : (
            <video ref={hands.videoRef} muted playsInline />
          )}
          <canvas ref={overlayRef} width={150} height={112} />
          <div className="hand-tip">{hands.message}</div>
        </div>
      )}

      {hands.status !== 'running' && hands.status !== 'loading' && hands.status !== 'off' && (
        <div className="hand-note">{hands.message}</div>
      )}

      <div id="hand-cursor" ref={cursorRef} />

      {dragging && (
        <div className="dropzone">
          <div className="box">
            <h2>松手即可加入</h2>
            <p>照片会在本地载入 · 数据只留在这台电脑</p>
          </div>
        </div>
      )}

      {blessing && (
        <div className="blessing-backdrop" onClick={() => setBlessing(null)}>
          <div className="blessing-card" onClick={(e) => e.stopPropagation()}>
            <div className="blessing-kicker">🎁 圣诞盲盒 · 已拆开</div>
            <h2>{blessing.title}</h2>
            <p>{blessing.text}</p>
            <button onClick={() => setBlessing(null)}>收下这份祝福</button>
          </div>
        </div>
      )}

      {photoBox && boxItem && (
        <div className="blessing-backdrop" onClick={() => setPhotoBox(null)}>
          <div className="blessing-card photo-modal" onClick={(e) => e.stopPropagation()}>
            <div className="blessing-kicker">🎁 圣诞礼物盒 · 已拆开</div>
            <div className="photo-frame">
              <img
                src={boxItem.url}
                alt={photoNotes[boxItem.stored.id] || boxItem.stored.name || '圣诞照片'}
              />
              <input
                className="photo-note"
                value={photoNotes[boxItem.stored.id] ?? ''}
                placeholder="写一句备注…"
                maxLength={80}
                onChange={(e) => {
                  const v = e.target.value;
                  setPhotoNotes((prev) => {
                    const next = { ...prev, [boxItem.stored.id]: v };
                    savePhotoNotes(next);
                    return next;
                  });
                }}
              />
            </div>
            <button onClick={() => setPhotoBox(null)}>收好这份回忆</button>
          </div>
        </div>
      )}

      <div id="toast" className={toast ? 'on' : ''}>
        {toast}
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = '';
          if (files.length) void importFiles(files);
        }}
      />
    </>
  );
}
