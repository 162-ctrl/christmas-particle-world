/**
 * audio.ts — 程序化声景 + 圣诞音乐（不加载任何音频文件，全部用 Web Audio 合成）
 * 风声底噪 + 《Jingle Bells》合成编曲（铃铛琶音 + 柔和和弦垫）+ 交互铃铛 / 气流声。
 */

interface MusicEvent {
  beat: number;
  notes: number[];
  kind: 'melody' | 'chord';
  dur: number;
  vol: number;
}

const BEAT_SEC = 0.42;
const TOTAL_BEATS = 64;

const midi = (n: number): number => 440 * Math.pow(2, (n - 69) / 12);

//《Jingle Bells》主旋律（公有领域）：[midi, 拍数]
const MELODY: Array<[number, number]> = [
  // "Jingle bells, jingle bells, jingle all the way"
  [64, 1], [64, 1], [64, 2],
  [64, 1], [64, 1], [64, 2],
  [64, 1], [67, 1], [60, 1], [62, 1],
  [64, 4],
  // "Oh what fun it is to ride in a one-horse open sleigh"
  [65, 1], [65, 1], [65, 1], [65, 1],
  [65, 1], [64, 1], [64, 1], [64, 1],
  [64, 1], [62, 1], [62, 1], [64, 1],
  [62, 2], [67, 2],
  // 第二遍（略作变化）
  [64, 1], [64, 1], [64, 2],
  [64, 1], [64, 1], [64, 2],
  [64, 1], [67, 1], [60, 1], [62, 1],
  [64, 4],
  [65, 1], [65, 1], [65, 1], [65, 1],
  [65, 1], [64, 1], [64, 1], [64, 1],
  [67, 1], [67, 1], [65, 1], [62, 1],
  [60, 4],
];

// 每小节 4 拍的和弦走向（C / F / G）
const CHORD_BARS = [
  [60, 64, 67], [60, 64, 67], [60, 64, 67], [60, 64, 67],
  [65, 69, 72], [60, 64, 67], [62, 66, 69], [67, 71, 74],
  [60, 64, 67], [60, 64, 67], [60, 64, 67], [60, 64, 67],
  [65, 69, 72], [60, 64, 67], [62, 66, 69], [60, 64, 67],
];

function buildMusicEvents(): MusicEvent[] {
  const events: MusicEvent[] = [];
  let beat = 0;
  for (const [note, dur] of MELODY) {
    events.push({
      beat,
      notes: [note],
      kind: 'melody',
      dur: dur * BEAT_SEC * 0.92,
      vol: 0.15,
    });
    beat += dur;
  }
  for (let bar = 0; bar < CHORD_BARS.length; bar++) {
    events.push({
      beat: bar * 4,
      notes: CHORD_BARS[bar],
      kind: 'chord',
      dur: 4 * BEAT_SEC * 0.96,
      vol: 0.036,
    });
  }
  events.sort((a, b) => a.beat - b.beat || (a.kind === 'chord' ? 1 : -1));
  return events;
}

const MUSIC_EVENTS = buildMusicEvents();

export class Ambience {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private windGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private started = false;
  private musicTimer = 0;
  private endTimer = 0;
  private musicIdx = 0;
  private musicStart = 0;
  /** 一曲播完自动停止时通知界面同步按钮状态 */
  onEnded: (() => void) | null = null;

  get running(): boolean {
    return this.started;
  }

  async start(): Promise<void> {
    if (this.started) return;
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    const ctx = new Ctor();
    await ctx.resume().catch(() => undefined);
    const master = ctx.createGain();
    master.gain.value = 0.0;
    master.connect(ctx.destination);

    // 风声：白噪声 → 带通 → 缓慢起伏
    const len = ctx.sampleRate * 4;
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = 520;
    band.Q.value = 0.7;
    const windGain = ctx.createGain();
    windGain.gain.value = 0.32;
    src.connect(band).connect(windGain).connect(master);

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.05;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.12;
    lfo.connect(lfoGain).connect(windGain.gain);
    lfo.start();
    src.start();

    // 音乐总线 + 轻微回声，做出雪夜铃铛的空间感
    const musicBus = ctx.createGain();
    musicBus.gain.value = 0.72;
    musicBus.connect(master);
    const delay = ctx.createDelay(0.6);
    delay.delayTime.value = 0.27;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.22;
    const wet = ctx.createGain();
    wet.gain.value = 0.2;
    musicBus.connect(delay);
    delay.connect(feedback).connect(delay);
    delay.connect(wet).connect(master);

    this.ctx = ctx;
    this.master = master;
    this.windGain = windGain;
    this.musicBus = musicBus;
    this.started = true;
    master.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 1.6);

    this.musicIdx = 0;
    this.musicStart = ctx.currentTime + 0.25;
    this.scheduleMusic();
    this.musicTimer = window.setInterval(() => this.scheduleMusic(), 120);
  }

  async stop(): Promise<void> {
    if (!this.ctx || !this.master) return;
    window.clearInterval(this.musicTimer);
    this.musicTimer = 0;
    window.clearTimeout(this.endTimer);
    this.endTimer = 0;
    const ctx = this.ctx;
    this.master.gain.cancelScheduledValues(ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
    this.started = false;
    window.setTimeout(() => {
      void ctx.close().catch(() => undefined);
    }, 700);
    this.ctx = null;
    this.master = null;
    this.musicBus = null;
    this.windGain = null;
    this.onEnded?.();
  }

  /** 提前 0.6 秒把音符排进 Web Audio 时间轴，整首播完即止 */
  private scheduleMusic(): void {
    const ctx = this.ctx;
    const bus = this.musicBus;
    if (!ctx || !bus) return;
    const horizon = ctx.currentTime + 0.65;
    let guard = 0;
    while (guard++ < 32) {
      const ev = MUSIC_EVENTS[this.musicIdx];
      if (!ev) break;
      const t = this.musicStart + ev.beat * BEAT_SEC;
      if (t > horizon) break;
      if (t >= ctx.currentTime - 0.05) {
        if (ev.kind === 'melody') {
          this.playBell(ctx, bus, midi(ev.notes[0]), t, ev.dur, ev.vol);
        } else {
          for (const note of ev.notes) this.playPad(ctx, bus, midi(note), t, ev.dur, ev.vol);
        }
      }
      this.musicIdx++;
      if (this.musicIdx >= MUSIC_EVENTS.length) {
        window.clearInterval(this.musicTimer);
        this.musicTimer = 0;
        const endAt = this.musicStart + TOTAL_BEATS * BEAT_SEC + 2.0;
        this.endTimer = window.setTimeout(() => {
          this.endTimer = 0;
          if (this.started) void this.stop();
        }, Math.max(0, (endAt - ctx.currentTime) * 1000));
        break;
      }
    }
  }

  /** 铃铛音色：基频 + 泛音，指数衰减 */
  private playBell(ctx: AudioContext, dest: AudioNode, freq: number, start: number, dur: number, vol: number): void {
    const partials: Array<[number, number]> = [
      [1, 1],
      [2.01, 0.32],
      [3.0, 0.14],
    ];
    for (const [mul, amp] of partials) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq * mul;
      const peak = vol * amp;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(peak, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + Math.max(0.5, dur));
      osc.connect(gain).connect(dest);
      osc.start(start);
      osc.stop(start + Math.max(0.6, dur) + 0.25);
    }
  }

  /** 和弦垫音：柔和的三角波，慢起慢收 */
  private playPad(ctx: AudioContext, dest: AudioNode, freq: number, start: number, dur: number, vol: number): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1400;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(vol, start + 0.35);
    gain.gain.setValueAtTime(vol, start + Math.max(0.4, dur - 0.4));
    gain.gain.linearRampToValueAtTime(0.0001, start + dur);
    osc.connect(filter).connect(gain).connect(dest);
    osc.start(start);
    osc.stop(start + dur + 0.1);
  }

  /** 铃铛：照片被选中时的确认音 */
  chime(base = 784): void {
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    const freqs = [base, base * 1.5, base * 2.02];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.16 / (i + 1), now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5 + i * 0.35);
      osc.connect(gain).connect(master);
      osc.start(now);
      osc.stop(now + 2.2 + i * 0.35);
    });
  }

  /** 气流声：粒子散开 / 重组 */
  whoosh(up = true, duration = 1.1): void {
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.Q.value = 1.1;
    band.frequency.setValueAtTime(up ? 320 : 1400, now);
    band.frequency.exponentialRampToValueAtTime(up ? 2200 : 260, now + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(band).connect(gain).connect(master);
    src.start(now);
    src.stop(now + duration);
  }
}

export const ambience = new Ambience();
