/**
 * Restrained, synthesized UI cues (Web Audio API). No audio files, no music.
 * The AudioContext is only created after an explicit user gesture (unmuting).
 * Master mute is the default; audio never autoplays.
 */
export type Cue = 'transition' | 'tick' | 'confirm' | 'block' | 'success' | 'open';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private muted = true;

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.55, this.ctx.currentTime, 0.04);
    }
  }

  private ensure(): AudioContext | null {
    if (this.muted) return null;
    try {
      if (!this.ctx) {
        const Ctor: typeof AudioContext | undefined =
          window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return null;
        this.ctx = new Ctor();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.55;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return this.ctx;
    } catch {
      return null;
    }
  }

  /** Call from a click/keydown handler to unlock audio after unmuting. */
  warm() {
    this.ensure();
  }

  private tone(
    ctx: AudioContext,
    freq: number,
    start: number,
    dur: number,
    peak: number,
    type: OscillatorType = 'sine',
    endFreq?: number,
  ) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, start + dur);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(gain);
    if (this.master) gain.connect(this.master);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  }

  play(cue: Cue) {
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime + 0.005;
    switch (cue) {
      case 'transition':
        this.tone(ctx, 420, t, 0.22, 0.035, 'sine', 220);
        break;
      case 'tick':
        this.tone(ctx, 880, t, 0.06, 0.022, 'triangle');
        break;
      case 'open':
        this.tone(ctx, 520, t, 0.12, 0.028, 'sine', 660);
        break;
      case 'confirm':
        this.tone(ctx, 587.33, t, 0.12, 0.04, 'sine');
        this.tone(ctx, 880, t + 0.085, 0.16, 0.032, 'sine');
        break;
      case 'success':
        this.tone(ctx, 523.25, t, 0.14, 0.036, 'sine');
        this.tone(ctx, 659.25, t + 0.08, 0.14, 0.032, 'sine');
        this.tone(ctx, 783.99, t + 0.16, 0.24, 0.03, 'sine');
        break;
      case 'block':
        this.tone(ctx, 196, t, 0.2, 0.05, 'sine', 146.83);
        this.tone(ctx, 146.83, t + 0.1, 0.22, 0.036, 'triangle');
        break;
    }
  }
}

export const sound = new SoundEngine();
