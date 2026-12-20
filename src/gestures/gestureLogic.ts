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

export type GestureEventType = 'pinch' | 'release' | 'spread' | 'fist' | 'swipeUp' | 'swipeDown' | 'select';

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
  /** 是否启用"左手张开/握拳"法术手势（真机上不稳，默认关闭） */
  useSpell: boolean;
  /** 挥掌判定：手掌竖直速度阈值（归一化屏幕/秒） */
  swipeSpeed: number;
  /** 挥掌判定：一次挥动至少要走的距离 */
  swipeTravel: number;
  swipeCooldownMs: number;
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
  smoothAlpha: 0.58,
  pointerSide: 'right',
  // 张开/握拳真机不稳（用户反馈"张开、握拳触发散开归位太难"），默认关掉，
  // 换成"手掌快速下挥 = 散开，上挥 = 归位"
  useSpell: false,
  swipeSpeed: 1.15,
  swipeTravel: 0.16,
  swipeCooldownMs: 700,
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
  /** 左手张开程度（归一化 0..1）：0 并拢/握拳，1 张开 —— 控制整体画面大小 */
  spellOpenness: number;
  /** 是否存在左手（用于判断是否由左手控制缩放） */
  hasSpell: boolean;
  /** 指针手张开程度 */
  pointerOpenness: number;
  /** 右手握拳状态：握拳 = 选取图片（带迟滞，避免重复触发） */
  pointerFist: boolean;
  /** 握拳确认计时 */
  pointerFistDwell: number;
  /** 选取后的冷却计时 */
  pointerFistCooldown: number;
  /** 手掌竖直速度（归一化屏幕/秒），负值向上 */
  vy: number;
  /** 平滑后的光标速度（归一化屏幕/秒），用于一帧左右的预测补偿 */
  pvx: number;
  pvy: number;
  /** 光标连续出现的帧数：前几帧还没稳定，不做挥掌判定 */
  pointerFrames: number;
  /** 光标当前速度（归一化屏幕/秒），用来判断"手是不是停住了" */
  pointerSpeed: number;
  /** 捏合期间保持的 光标-指尖 偏移，松开后归零（手仍可移动，不会跳） */
  pinchOffsetX: number;
  pinchOffsetY: number;
  /** 上一帧原始指尖 y，用于挥掌检测（不受平滑拖慢影响） */
  rawY: number;
  swipeCooldown: number;
  swipeTravel: number;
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

const OVERRIDE_KEY = 'cpw.gesture.overrides.v2';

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
    hasSpell: false,
    pointerOpenness: 0,
    pointerFist: false,
    pointerFistDwell: 0,
    pointerFistCooldown: 0,
    vy: 0,
    pvx: 0,
    pvy: 0,
    pointerFrames: 0,
    pointerSpeed: 0,
    pinchOffsetX: 0,
    pinchOffsetY: 0,
    rawY: 0,
    swipeCooldown: 0,
    swipeTravel: 0,
  };
}

/** 手掌中心（腕 + 四个掌指关节的平均）：捏合时掌心几乎不动，光标就不会跳 */
export function palmCenter(lm: Pt[]): Pt {
  const idx = [0, 5, 9, 13, 17];
  let x = 0;
  let y = 0;
  let z = 0;
  for (const i of idx) {
    x += lm[i].x;
    y += lm[i].y;
    z += lm[i].z;
  }
  return { x: x / idx.length, y: y / idx.length, z: z / idx.length };
}

/**
 * One Euro 滤波：慢速时强平滑（去抖），快速时弱平滑（跟手）。
 * 这是"光标飘"和"光标抖"这对矛盾的标准解法。
 */
function oneEuro(prev: number, next: number, dtSec: number, minCutoff = 3.2, beta = 0.55): number {
  const dx = dtSec > 0 ? Math.abs(next - prev) / dtSec : 0;
  const cutoff = minCutoff + beta * dx;
  const tau = 1 / (2 * Math.PI * cutoff);
  const alpha = tau / (tau + Math.max(1e-4, dtSec));
  return prev + (next - prev) * Math.min(1, Math.max(0, alpha));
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
    // 单手：指针手所在的一侧 = 右手（指针/转动/握拳选取）；
    // 另一侧 = 左手（张开/并拢控制整体画面大小）
    const onPointerSide = pointerSide === 'right' ? hands[0].landmarks[8].x >= 0.5 : hands[0].landmarks[8].x <= 0.5;
    return onPointerSide ? { pointer: hands[0], spell: null } : { pointer: null, spell: hands[0] };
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
  if (state.pointerFistCooldown > 0) state.pointerFistCooldown = Math.max(0, state.pointerFistCooldown - dt);

  if (pointer) {
    state.lostFor = 0;
    state.hasPointer = true;
    const raw = pinchRatioOf(pointer.landmarks);
    state.pinchRatio = raw;
    state.pinchSmooth = smooth(state.pinchSmooth, raw, cfg.smoothAlpha);
    state.pointerOpenness = smooth(state.pointerOpenness, opennessOf(pointer.landmarks), cfg.smoothAlpha);

    const wasPinched = state.pinched;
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
    const justReleased = wasPinched && !state.pinched;

    // 右手握拳 = 选取图片：张开度低于 fistEnter 并保持 pinchDwellMs，
    // 张开到 fistExit 以上才复位；每次握拳只触发一次 select。
    if (!state.pointerFist) {
      if (state.pointerOpenness < cfg.fistEnter) {
        state.pointerFistDwell += dt;
        if (state.pointerFistDwell >= cfg.pinchDwellMs) {
          state.pointerFist = true;
          state.pointerFistDwell = 0;
          if (state.pointerFistCooldown <= 0) {
            events.push('select');
            state.pointerFistCooldown = cfg.pinchCooldownMs;
          }
        }
      } else {
        state.pointerFistDwell = Math.max(0, state.pointerFistDwell - dt * 1.5);
      }
    } else if (state.pointerOpenness > cfg.fistExit) {
      state.pointerFistDwell += dt;
      if (state.pointerFistDwell >= cfg.pinchDwellMs) {
        state.pointerFist = false;
        state.pointerFistDwell = 0;
      }
    } else {
      state.pointerFistDwell = Math.max(0, state.pointerFistDwell - dt * 1.5);
    }

    // 光标跟"食指指尖"（符合直觉）。捏合开始时记下"光标 - 指尖"的偏移，
    // 捏合期间仍照常跟手移动（只是加上这个偏移，手指蜷起时不会被拖走）；
    // 松开后偏移平滑归零，回到指尖。这样既不会跳、也不会"卡死不动"。
    const tip = pointer.landmarks[8];
    const dtSec = dt / 1000;
    const prevRawY = state.pointerFrames === 0 || justReleased ? tip.y : state.rawY;
    state.rawY = tip.y;
    // 小幅增益：手不用伸到画面极边，在中间区域就能推到屏幕边（1.22 倍，两端 clamp）
    const tipX = clamp01(0.5 + (tip.x - 0.5) * 1.22);
    const tipY = clamp01(0.5 + (tip.y - 0.5) * 1.22);

    if (state.pinched && !wasPinched) {
      if (Number.isFinite(state.pointerX) && state.pointerFrames > 0) {
        state.pinchOffsetX = state.pointerX - tipX;
        state.pinchOffsetY = state.pointerY - tipY;
      } else {
        state.pinchOffsetX = 0;
        state.pinchOffsetY = 0;
      }
    }
    if (!state.pinched) {
      const decay = Math.exp(-dtSec / 0.12);
      state.pinchOffsetX *= decay;
      state.pinchOffsetY *= decay;
      if (Math.abs(state.pinchOffsetX) < 0.0008) state.pinchOffsetX = 0;
      if (Math.abs(state.pinchOffsetY) < 0.0008) state.pinchOffsetY = 0;
    }
    const targetX = tipX + state.pinchOffsetX;
    const targetY = tipY + state.pinchOffsetY;

    if (!Number.isFinite(state.pointerX) || state.pointerFrames === 0) {
      state.pointerX = targetX;
      state.pointerY = targetY;
      state.pvx = 0;
      state.pvy = 0;
      state.vy = 0;
      state.swipeTravel = 0;
      state.pointerFrames = 1;
      state.pointerSpeed = 0;
    } else {
      state.pointerFrames++;
      const nx = oneEuro(state.pointerX, targetX, dtSec, 3.6, 0.6);
      const ny = oneEuro(state.pointerY, targetY, dtSec, 3.6, 0.6);
      // 速度（EMA）→ 少量预测补偿（避免过冲/来回抖）
      const k = Math.min(1, dt / 120);
      state.pvx = state.pvx * (1 - k) + ((nx - state.pointerX) / Math.max(1e-3, dtSec)) * k;
      state.pvy = state.pvy * (1 - k) + ((ny - state.pointerY) / Math.max(1e-3, dtSec)) * k;
      state.pointerX = nx + state.pvx * dtSec * 0.28;
      state.pointerY = ny + state.pvy * dtSec * 0.28;
      state.pointerSpeed = Math.hypot(state.pvx, state.pvy);
    }

    if (state.pinched) {
      // 捏合期间不判挥掌
      state.vy = 0;
      state.swipeTravel = 0;
    } else {
      // 挥掌：速度 + 位移同时达标才算，避免随手一抖就触发
      const dY = tip.y - prevRawY;
      if (dt > 0) state.vy = state.vy * 0.6 + (dY / dtSec) * 0.4;
      state.swipeTravel += dY;
      if (state.swipeCooldown > 0) state.swipeCooldown = Math.max(0, state.swipeCooldown - dt);
      if (state.pointerFrames > 3 && state.swipeCooldown <= 0) {
        if (state.vy > cfg.swipeSpeed && state.swipeTravel > cfg.swipeTravel) {
          events.push('swipeDown');
          state.swipeCooldown = cfg.swipeCooldownMs;
          state.swipeTravel = 0;
          state.vy = 0;
        } else if (state.vy < -cfg.swipeSpeed && state.swipeTravel < -cfg.swipeTravel) {
          events.push('swipeUp');
          state.swipeCooldown = cfg.swipeCooldownMs;
          state.swipeTravel = 0;
          state.vy = 0;
        }
      }
      // 手停住时位移衰减清零，避免缓慢移动累积成一次"挥掌"
      if (Math.abs(state.vy) < cfg.swipeSpeed * 0.35) state.swipeTravel *= 0.82;
    }
  } else {
    state.hasPointer = false;
    state.lostFor += dt;
    state.pointerFrames = 0;
    state.pvx = 0;
    state.pvy = 0;
    state.vy = 0;
    state.swipeTravel = 0;
    state.pointerSpeed = 0;
    state.pinchRatio = 1;
    state.pinchSmooth = smooth(state.pinchSmooth, 1, Math.min(1, cfg.smoothAlpha * 0.6));
    if (state.lostFor > cfg.lostResetMs) {
      // 手移出画面：静默复位，不产生 release，避免"离开即触发"
      state.pinched = false;
      state.pinchDwell = 0;
      state.pointerFist = false;
      state.pointerFistDwell = 0;
    }
  }

  // 左手：张开度始终平滑（无论是否启用法术手势），用于连续控制整体画面大小
  state.hasSpell = Boolean(spell);
  if (spell) {
    const open = opennessOf(spell.landmarks);
    state.spellOpenness = smooth(state.spellOpenness, open, cfg.smoothAlpha);

    if (!cfg.useSpell) {
      state.spellMode = 'none';
      state.spellDwell = 0;
    } else if (state.spellMode === 'none') {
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
