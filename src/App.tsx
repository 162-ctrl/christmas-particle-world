import { useCallback, useEffect, useRef, useState } from 'react';
import { ParticleWorld } from './engine/World';
import { ParticlePhoto } from './engine/ParticlePhoto';
import { sampleImage, particleBudget } from './engine/sampling';
import { drawDemoArtwork } from './engine/demoArt';
import { listPhotos, putPhoto, removePhoto, type StoredPhoto } from './storage/photoStore';

interface Item {
  stored: StoredPhoto;
  url: string;
}

const MAX_TOTAL_PARTICLES = 90_000;
const MIN_PER_PHOTO = 9_000;

function makeId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `p_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

/** 当前已载入照片数越多，每张分到的粒子越少，保证总预算不失控 */
function budgetFor(existing: number): number {
  const base = particleBudget();
  if (existing <= 0) return base;
  const share = Math.floor(MAX_TOTAL_PARTICLES / (existing + 1));
  return Math.max(MIN_PER_PHOTO, Math.min(base, share));
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const worldRef = useRef<ParticleWorld | null>(null);
  const photosRef = useRef<Map<string, ParticlePhoto>>(new Map());
  const fileRef = useRef<HTMLInputElement | null>(null);
  const toastTimer = useRef<number>(0);
  const itemsRef = useRef<Item[]>([]);

  const [items, setItems] = useState<Item[]>([]);
  const [focused, setFocused] = useState<string | null>(null);
  const [fps, setFps] = useState(0);
  const [particles, setParticles] = useState(0);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [booted, setBooted] = useState(false);

  itemsRef.current = items;

  const flash = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  const syncWorld = useCallback(() => {
    const world = worldRef.current;
    if (!world) return;
    const entries = itemsRef.current
      .filter((it) => photosRef.current.has(it.stored.id))
      .map((it) => ({ id: it.stored.id, photo: photosRef.current.get(it.stored.id)! }));
    world.sync(entries);
    setParticles(world.totalParticles);
  }, []);

  /** 把一张已入库照片变成粒子；返回是否成功 */
  const register = useCallback(
    async (stored: StoredPhoto, flashOnError = true): Promise<boolean> => {
      if (photosRef.current.has(stored.id)) return true;
      try {
        const bitmap = await createImageBitmap(stored.blob);
        const set = sampleImage(bitmap, stored.width, stored.height, budgetFor(itemsRef.current.length));
        bitmap.close?.();
        const photo = new ParticlePhoto(set, {
          pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        });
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
    let cancelled = false;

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
    })();

    return () => {
      cancelled = true;
      world.dispose();
      worldRef.current = null;
      photosRef.current.clear();
    };
  }, [register, syncWorld]);

  useEffect(() => {
    if (booted) syncWorld();
  }, [items, booted, syncWorld]);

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
      if (ok) flash(ok === 1 ? '照片已粒子化' : `已加入 ${ok} 张照片`);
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

  /* ---------------------------- 交互行为 ---------------------------- */
  const toggleFocus = useCallback(
    (id: string) => {
      const next = focused === id ? null : id;
      setFocused(next);
      worldRef.current?.focus(next);
    },
    [focused],
  );

  const clearFocus = useCallback(() => {
    setFocused(null);
    worldRef.current?.focus(null);
  }, []);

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
        const first = photosRef.current.values().next().value as ParticlePhoto | undefined;
        if (!first) return;
        if (first.mix > 0.5) world.scatterAll();
        else world.gatherAll();
      } else if (e.key === 'Escape') {
        clearFocus();
      } else if (e.key.toLowerCase() === 'r') {
        worldRef.current?.resetView();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [clearFocus]);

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

  return (
    <>
      <canvas id="scene" ref={canvasRef} />
      <div className="vignette" />
      <div className="grain" />

      <header className="brand">
        <div className="kicker">Christmas</div>
        <h1>
          PARTICLE <em>WORLD</em>
        </h1>
        <div className="sub">圣诞粒子奇境 · V0.1</div>
      </header>

      <div id="hud">
        <div className="pill">
          <span className={`dot${fps && fps < 32 ? ' warn' : ''}`} />
          <span>{fps} FPS</span>
        </div>
        <div className="pill">
          <span>{particles.toLocaleString('en-US')} 粒子</span>
        </div>
      </div>

      {!hasPhotos && booted && (
        <div className="empty-hint">
          <h2>把你的照片变成一片星尘</h2>
          <p>拖入照片 · 或点下面的「上传照片」/「示例照片」</p>
        </div>
      )}

      <div id="hint">
        <div>
          <b>拖拽</b> 旋转 · <b>滚轮</b> 缩放 · <b>空格</b> 聚合 / 扩散 · <b>R</b> 复位
        </div>
        <div>
          <b>点击缩略图</b> 聚焦 · <b>Esc</b> 退出聚焦
        </div>
      </div>

      <div className="dock">
        <div className="tray">
          {items.length === 0 && <span className="tray-empty">还没有照片</span>}
          {items.map((it) => (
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
            </div>
          ))}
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
          <button disabled={!hasPhotos} onClick={() => worldRef.current?.gatherAll()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3v6m0 6v6M3 12h6m6 0h6" />
              <circle cx="12" cy="12" r="2.2" />
            </svg>
            聚合
          </button>
          <button disabled={!hasPhotos} onClick={() => worldRef.current?.scatterAll()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l4 4m8-4-4 4M6 18l4-4m8 4-4-4" />
            </svg>
            扩散
          </button>
          <button disabled={!hasPhotos} onClick={() => worldRef.current?.reformAll()}>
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
        </div>
      </div>

      {dragging && (
        <div className="dropzone">
          <div className="box">
            <h2>松手即可加入</h2>
            <p>照片会立即变成粒子 · 数据只留在这台电脑</p>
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
