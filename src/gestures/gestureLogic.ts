/**
 * gestureLogic.ts — 手势状态机（纯函数，可单测）
 *
 * 设计目标：真机上「捏合不好触发 / 太容易误触」「左手张开握拳不稳」。
 * 做法：
 *  1. 只用手掌归一化的 **2D** 距离比，避免 z 抖动；
 *  2. 指标先做指数平滑，再进带迟滞（hysteresis）的状态机；
 *  3. 状态切换需要持续 dwell（默认 120ms / 220ms），确认后进入 cooldown；
 *  4. 角色按屏幕左右分配（不是按模型给的 handedness 标签，摄像头是镜像的，标签常反）。
 */

import type { Pt } from './hands';

export interface HandSample {
  handedness: 'Left' | 'Right';
  score: number;
  landmarks: Pt[];
}

export type GestureEventType = 'pinch' | 'release' | 'spread' | 'fist';

export type SpellMode = 'none' | 'open' | 'fist';

export interface GestureConfig {
  /** 捏合判定：手指距离比 < pinchOn 视为捏住；> pinchOff 视为松开（迟滞） */
  pinchOn: number;
  pinchOff: number;
  pinchDwellMs: number;
  pinchCooldownMs: number;
  /** 单手丢失多久后重置捏合状态（不产生事件） */
  lostResetMs: number;
  /** 张开 / 握拳的归一化程度阈值（hands.ts 里实测：握拳≈0.05，张开≈1） */
  openEnter: number;
  openExit: number;
  fistEnter: number;
  fistExit: number;
  modeDwellMs: number;
  /** 指数平滑系数，越大越跟手、越小越稳 */
  smoothAlpha: number;
  /** 指针手在屏幕的哪一侧（默认右手；摄像头镜像后右手在右侧） */
  pointerSide: 'left' | 'right';
}

export const DEFAULT_GESTURE_CONFIG: GestureConfig = {
  // 真机实测：完全张开≈1.08、捏住≈0.15。把触发线抬到 0.5，捏一半就能确认，
  // 松开线 0.66 与它留出足够迟滞，既不误触也不"捏不动"
  pinchOn: 0.5,
  pinchOff: 0.66,
  pinchDwellMs: 70,
  pinchCooldownMs: 260,
  lostResetMs: 420,
  openEnter: 0.8,
  openExit: 0.58,
  fistEnter: 0.16,
  fistExit: 0.3,
  modeDwellMs: 200,
  smoothAlpha: 0.45,
  pointerSide: 'right',
};

export interface GestureState {
  cfg: GestureConfig;
  pinchRatio: number;
  pinchSmooth: number;
  pinched: boolean;
  pinchDwell: number;
  pinchCooldown: number;
  spellMode: SpellMode;
  spellDwell: number;
  lostFor: number;
  pointerX: number;
  pointerY: number;
  hasPointer: boolean;
  handCount: number;
  /** 调试用：左手张开程度（归一化 0..1） */
  spellOpenness: number;
  /** 调试用：指针手张开程度 */
  pointerOpenness: number;
}

const TIP = [8, 12, 16, 20];

function d2(a: Pt, b: Pt): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

/** 手掌尺度：腕点 → 中指根（2D），用作所有距离的归一化基准 */
export function palmScale(lm: Pt[]): number {
  return Math.max(0.04, d2(lm[0], lm[9]));
}

/** 捏合距离比：0 = 拇指食指贴住，>1 = 完全张开 */
export function pinchRatioOf(lm: Pt[]): number {
  return d2(lm[4], lm[8]) / palmScale(lm);
}

/** 张开程度（归一化 0 = 握拳，1 = 五指全开） */
export function opennessOf(lm: Pt[]): number {
  let sum = 0;
  for (const t of TIP) sum += d2(lm[0], lm[t]);
  const ratio = sum / TIP.length / palmScale(lm);
  // 实测握拳 ≈ 1.05，张开 ≈ 1.75
  return clamp01((ratio - 1.0) / 0.75);
}

const OVERRIDE_KEY = 'cpw.gesture.overrides.v1';

/** 读取本机校准过的阈值（真机上「捏合难触发」时用 ?debug=1 面板校准后存下来） */
export function loadGestureOverrides(): Partial<GestureConfig> {
  try {
    const raw = localStorage.getItem(OVERRIDE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Partial<GestureConfig>;
    if (!parsed || typeof parsed !== 'object') return {};
    const out: Partial<GestureConfig> = {};
    const keys: (keyof GestureConfig)[] = [
      'pinchOn',
      'pinchOff',
      'openEnter',
      'openExit',
      'fistEnter',
      'fistExit',
      'smoothAlpha',
    ];
    for (const k of keys) {
      const v = parsed[k];
      if (typeof v === 'number' && Number.isFinite(v)) {
        (out as Record<string, number>)[k] = v;
      }
    }
    return out;
  } catch {
    return {};
  }
}

export function saveGestureOverrides(next: Partial<GestureConfig>): void {
  try {
    localStorage.setItem(OVERRIDE_KEY, JSON.stringify(next));
  } catch {
    /* 隐私模式下写不了就只在本轮生效 */
  }
}

export function clearGestureOverrides(): void {
  try {
    localStorage.removeItem(OVERRIDE_KEY);
  } catch {
    /* ignore */
  }
}

export function createGestureState(cfg?: Partial<GestureConfig>): GestureState {
  return {
    cfg: { ...DEFAULT_GESTURE_CONFIG, ...cfg },
    pinchRatio: 1,
    pinchSmooth: 1,
    pinched: false,
    pinchDwell: 0,
    pinchCooldown: 0,
    spellMode: 'none',
    spellDwell: 0,
    lostFor: 0,
    pointerX: 0.5,
    pointerY: 0.5,
    hasPointer: false,
    handCount: 0,
    spellOpenness: 0,
    pointerOpenness: 0,
  };
}

function smooth(prev: number, next: number, alpha: number): number {
  return prev + (next - prev) * alpha;
}

/** 按屏幕左右分配角色，避开摄像头镜像导致的 handedness 反标 */
export function assignRoles(
  hands: HandSample[],
  pointerSide: 'left' | 'right',
): { pointer: HandSample | null; spell: HandSample | null } {
  if (hands.length === 0) return { pointer: null, spell: null };
  if (hands.length === 1) {
    // 只有一只手时只做指针，避免"顺手张手"被当成扩散
    return { pointer: hands[0], spell: null };
  }
  const sorted = [...hands].sort((a, b) => a.landmarks[8].x - b.landmarks[8].x);
  const right = sorted[sorted.length - 1];
  const left = sorted[0];
  // 两只手在屏幕上几乎重叠时，位置不可靠，退回模型给的左右标签
  if (Math.abs(right.landmarks[8].x - left.landmarks[8].x) < 0.12) {
    const wantLabel = pointerSide === 'right' ? 'Right' : 'Left';
    const labeled = hands.find((h) => h.handedness === wantLabel);
    if (labeled) {
      return { pointer: labeled, spell: hands.find((h) => h !== labeled) ?? null };
    }
  }
  return pointerSide === 'right' ? { pointer: right, spell: left } : { pointer: left, spell: right };
}

/**
 * 推进一帧。返回本帧产生的手势事件（0 或 1 个），并原地更新 state。
 */
export function stepGestures(
  state: GestureState,
  hands: HandSample[],
  dtMs: number,
): GestureEventType[] {
  const events: GestureEventType[] = [];
  const cfg = state.cfg;
  const dt = Math.max(0, Math.min(200, dtMs));
  state.handCount = hands.length;

  const { pointer, spell } = assignRoles(hands, cfg.pointerSide);

  if (state.pinchCooldown > 0) state.pinchCooldown = Math.max(0, state.pinchCooldown - dt);

  if (pointer) {
    state.lostFor = 0;
    state.hasPointer = true;
    const tip = pointer.landmarks[8];
    // 光标平滑：抖动主要来自指尖 landmark 噪点
    if (!Number.isFinite(state.pointerX) || state.lostFor > 0) {
      state.pointerX = tip.x;
      state.pointerY = tip.y;
    } else {
      state.pointerX = smooth(state.pointerX, tip.x, Math.min(1, cfg.smoothAlpha * 1.6));
      state.pointerY = smooth(state.pointerY, tip.y, Math.min(1, cfg.smoothAlpha * 1.6));
    }

    const raw = pinchRatioOf(pointer.landmarks);
    state.pinchRatio = raw;
    state.pinchSmooth = smooth(state.pinchSmooth, raw, cfg.smoothAlpha);
    state.pointerOpenness = smooth(state.pointerOpenness, opennessOf(pointer.landmarks), cfg.smoothAlpha);

    if (!state.pinched) {
      if (state.pinchSmooth < cfg.pinchOn) {
        state.pinchDwell += dt;
        if (state.pinchDwell >= cfg.pinchDwellMs) {
          state.pinched = true;
          state.pinchDwell = 0;
          if (state.pinchCooldown <= 0) {
            events.push('pinch');
            state.pinchCooldown = cfg.pinchCooldownMs;
          }
        }
      } else {
        state.pinchDwell = Math.max(0, state.pinchDwell - dt * 1.5);
      }
    } else if (state.pinchSmooth > cfg.pinchOff) {
      state.pinchDwell += dt;
      if (state.pinchDwell >= cfg.pinchDwellMs) {
        state.pinched = false;
        state.pinchDwell = 0;
        events.push('release');
      }
    } else {
      state.pinchDwell = Math.max(0, state.pinchDwell - dt * 1.5);
    }
  } else {
    state.hasPointer = false;
    state.lostFor += dt;
    state.pinchRatio = 1;
    state.pinchSmooth = smooth(state.pinchSmooth, 1, Math.min(1, cfg.smoothAlpha * 0.6));
    if (state.lostFor > cfg.lostResetMs) {
      // 手移出画面：静默复位，不产生 release，避免"离开即触发"
      state.pinched = false;
      state.pinchDwell = 0;
    }
  }

  if (spell) {
    const open = opennessOf(spell.landmarks);
    state.spellOpenness = smooth(state.spellOpenness, open, cfg.smoothAlpha);

    if (state.spellMode === 'none') {
      const wantOpen = state.spellOpenness > cfg.openEnter;
      const wantFist = state.spellOpenness < cfg.fistEnter;
      if (wantOpen || wantFist) {
        state.spellDwell += dt;
        // 连续保持才确认，滤掉张合过程中的过冲
        if (state.spellDwell >= cfg.modeDwellMs) {
          state.spellMode = wantOpen ? 'open' : 'fist';
          state.spellDwell = 0;
          events.push(wantOpen ? 'spread' : 'fist');
        }
      } else {
        state.spellDwell = Math.max(0, state.spellDwell - dt * 1.2);
      }
    } else if (state.spellMode === 'open') {
      if (state.spellOpenness < cfg.openExit) {
        state.spellMode = 'none';
        state.spellDwell = 0;
      }
    } else if (state.spellMode === 'fist') {
      if (state.spellOpenness > cfg.fistExit) {
        state.spellMode = 'none';
        state.spellDwell = 0;
      }
    }
  } else {
    state.spellMode = 'none';
    state.spellDwell = 0;
    state.spellOpenness = smooth(state.spellOpenness, 0, 0.2);
  }

  return events;
}
