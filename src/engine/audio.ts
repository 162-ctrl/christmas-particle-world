/**
 * audio.ts — 程序化声景（不加载任何音频文件，全部用 Web Audio 合成）
 * 风声底噪 + 铃铛 + 粒子散开的气流声。
 */

export class Ambience {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private windGain: GainNode | null = null;
  private started = false;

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
    windGain.gain.value = 0.5;
    src.connect(band).connect(windGain).connect(master);

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.05;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.22;
    lfo.connect(lfoGain).connect(windGain.gain);
    lfo.start();
    src.start();

    this.ctx = ctx;
    this.master = master;
    this.windGain = windGain;
    this.started = true;
    master.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 1.6);
  }

  async stop(): Promise<void> {
    if (!this.ctx || !this.master) return;
    const ctx = this.ctx;
    this.master.gain.cancelScheduledValues(ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
    this.started = false;
    window.setTimeout(() => {
      void ctx.close().catch(() => undefined);
    }, 700);
    this.ctx = null;
    this.master = null;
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
