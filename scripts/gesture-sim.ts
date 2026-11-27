/**
 * 手势状态机的离线仿真测试（node --experimental-strip-types 直接跑）
 *   node --experimental-strip-types scripts/gesture-sim.ts
 *
 * 用合成 landmark 复现三种真机问题：
 *   1. 捏住后必须只触发一次，不能连续误触；
 *   2. 在阈值附近抖动的距离不能触发；
 *   3. 左手张开/握拳要有迟滞，来回小幅晃动不能反复触发。
 */

import {
  createGestureState,
  stepGestures,
  type GestureEventType,
  type HandSample,
} from '../src/gestures/gestureLogic.ts';

const S = 0.25; // 手掌尺度（占画面比例）

function makeHand(opts: {
  pinch: number; // 拇指-食指距离 / 手掌尺度
  openness: number; // 0 握拳，1 全张开
  x?: number;
  y?: number;
  label?: 'Left' | 'Right';
}): HandSample {
  const cx = opts.x ?? 0.5;
  const cy = opts.y ?? 0.75;
  const D = (1 + 0.75 * opts.openness) * S;
  const lm = Array.from({ length: 21 }, () => ({ x: cx, y: cy, z: 0 }));
  lm[0] = { x: cx, y: cy, z: 0 }; // 腕
  lm[9] = { x: cx, y: cy - S, z: 0 }; // 中指根 → 手掌尺度
  const angles = [Math.PI * 0.5, Math.PI * 0.62, Math.PI * 0.38, Math.PI * 0.3];
  [8, 12, 16, 20].forEach((tip, i) => {
    const a = angles[i];
    lm[tip] = { x: cx + Math.cos(a) * D, y: cy - Math.sin(a) * D, z: 0 };
  });
  lm[4] = { x: lm[8].x + opts.pinch * S, y: lm[8].y, z: 0 }; // 拇指尖
  return { handedness: opts.label ?? 'Right', score: 0.95, landmarks: lm };
}

function run(name: string, frames: { hand?: HandSample; hands?: HandSample[]; dt?: number }[]) {
  const state = createGestureState();
  const events: GestureEventType[] = [];
  for (const f of frames) {
    const hands = f.hands ?? (f.hand ? [f.hand] : []);
    const out = stepGestures(state, hands, f.dt ?? 40);
    for (const e of out) events.push(e);
  }
  return { events, state };
}

function repeat(n: number, hand: HandSample, dt = 40) {
  return Array.from({ length: n }, () => ({ hand, dt }));
}

let failures = 0;
function check(label: string, got: string, want: string) {
  const ok = got === want;
  if (!ok) failures++;
  console.log(`${ok ? '✓' : '✗'} ${label}\n    got:  ${got}\n    want: ${want}`);
}

/* 1. 捏住 1.5 秒：只触发一次 pinch；松开只触发一次 release */
{
  const closed = makeHand({ pinch: 0.18, openness: 0.55 });
  const open = makeHand({ pinch: 1.1, openness: 0.7 });
  const { events } = run('hold', [...repeat(38, closed), ...repeat(30, open)]);
  check('捏住 1.5s 只触发一次 pinch、松开一次 release', events.join(','), 'pinch,release');
}

/* 2. 在"绝不会被判定为捏住"的区间抖动（0.55~0.72）：不应触发任何事件 */
{
  const frames = Array.from({ length: 60 }, (_, i) => ({
    hand: makeHand({ pinch: i % 2 === 0 ? 0.55 : 0.72, openness: 0.6 }),
    dt: 40,
  }));
  const { events } = run('jitter', frames);
  check('阈值附近抖动不误触', events.join(',') || '(none)', '(none)');
}

/* 3. 张开/握拳默认关闭（真机不稳，改用挥掌）：连续握拳张开不产生任何事件 */
{
  const open = makeHand({ pinch: 1.1, openness: 0.95, x: 0.28, label: 'Left' });
  const fist = makeHand({ pinch: 0.9, openness: 0.02, x: 0.28, label: 'Left' });
  const pointer = makeHand({ pinch: 1.1, openness: 0.6, x: 0.74 });
  const frames = [
    ...Array.from({ length: 10 }, () => ({ hands: [pointer, open], dt: 40 })),
    ...Array.from({ length: 10 }, () => ({ hands: [pointer, fist], dt: 40 })),
    ...Array.from({ length: 10 }, () => ({ hands: [pointer, open], dt: 40 })),
  ];
  const { events } = run('spell', frames);
  check('张开/握拳默认不触发（改用挥掌）', events.join(',') || '(none)', '(none)');
}

/* 3b. 手掌快速下挥一次：只触发一次 swipeDown，冷却期内不再重复 */
{
  const frames = [
    ...Array.from({ length: 6 }, (_, i) => ({
      hand: makeHand({ pinch: 1.1, openness: 0.6, y: 0.45 + i * 0.075 }),
      dt: 40,
    })),
    ...Array.from({ length: 20 }, () => ({
      hand: makeHand({ pinch: 1.1, openness: 0.6, y: 0.9 }),
      dt: 40,
    })),
  ];
  const { events } = run('swipe', frames);
  check('快速下挥只触发一次 swipeDown', events.join(','), 'swipeDown');
}

/* 4. 只有一只手时，张手不应触发扩散（避免"顺手张手"误触） */
{
  const single = makeHand({ pinch: 1.1, openness: 0.98 });
  const { events } = run('single', repeat(20, single));
  check('单手张开不触发 spread', events.join(',') || '(none)', '(none)');
}

/* 5. 手在画面外（无 hand）：静默复位，不产生 release */
{
  const closed = makeHand({ pinch: 0.18, openness: 0.55 });
  const frames = [
    ...repeat(10, closed),
    ...Array.from({ length: 20 }, () => ({ dt: 40 })),
  ];
  const { events } = run('lost', frames);
  check('手移出画面不产生 release', events.join(','), 'pinch');
}

/* 6. 捏合 → 冷却期内再次捏合不重复触发 */
{
  const closed = makeHand({ pinch: 0.18, openness: 0.55 });
  const open = makeHand({ pinch: 1.1, openness: 0.7 });
  const frames = [
    ...repeat(8, closed),
    ...repeat(8, open),
    ...repeat(3, closed).map((f) => ({ ...f, dt: 30 })),
  ];
  const { events } = run('cooldown', frames);
  check('冷却期内不重复 pinch', events.join(','), 'pinch,release');
}

/* 7. 倾斜/远近缩放不影响判定（手掌尺度整体缩放） */
{
  const big = makeHand({ pinch: 0.2, openness: 0.6 });
  big.landmarks = big.landmarks.map((p) => ({ x: p.x * 0.6 + 0.2, y: p.y * 0.6 + 0.2, z: 0 }));
  const { events } = run('scale', repeat(10, big));
  check('手大小变化仍能捏合', events.join(','), 'pinch');
}

console.log(failures === 0 ? '\nRESULT: ALL PASS' : `\nRESULT: ${failures} FAILED`);
process.exit(failures === 0 ? 0 : 1);
