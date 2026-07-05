/**
 * AudioManager — a tiny procedural sound engine built on the Web Audio API.
 *
 * All sounds (UI clicks, footsteps, jumps, achievements) and the ambient music
 * pad are synthesized at runtime, so the project ships with NO binary audio
 * assets to download or 404. This keeps the bundle small and deployment trivial.
 */

type SfxName =
  | 'hover'
  | 'click'
  | 'open'
  | 'close'
  | 'footstep'
  | 'jump'
  | 'achievement'
  | 'error'
  | 'nav';

class AudioManager {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private musicNodes: OscillatorNode[] = [];
  private musicStarted = false;
  private muted = false;
  private lastFootstep = 0;

  /** Lazily create the AudioContext (must happen after a user gesture). */
  private ensure(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctor = window.AudioContext || (window as any).webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.9;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.9, this.ctx.currentTime, 0.05);
    }
  }

  /** A short synthesized blip; parameters shape each distinct UI sound. */
  private blip(opts: {
    freq: number;
    type?: OscillatorType;
    duration?: number;
    gain?: number;
    sweepTo?: number;
    delay?: number;
  }) {
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const { freq, type = 'sine', duration = 0.12, gain = 0.18, sweepTo, delay = 0 } = opts;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (sweepTo) osc.frequency.exponentialRampToValueAtTime(sweepTo, t0 + duration);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(g).connect(this.master);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  play(name: SfxName) {
    if (this.muted) return;
    switch (name) {
      case 'hover':
        this.blip({ freq: 620, type: 'triangle', duration: 0.06, gain: 0.06 });
        break;
      case 'click':
        this.blip({ freq: 480, type: 'square', duration: 0.07, gain: 0.09, sweepTo: 720 });
        break;
      case 'open':
        this.blip({ freq: 300, type: 'sawtooth', duration: 0.25, gain: 0.12, sweepTo: 760 });
        break;
      case 'close':
        this.blip({ freq: 520, type: 'sawtooth', duration: 0.2, gain: 0.1, sweepTo: 220 });
        break;
      case 'jump':
        this.blip({ freq: 300, type: 'sine', duration: 0.22, gain: 0.14, sweepTo: 900 });
        break;
      case 'nav':
        this.blip({ freq: 700, type: 'triangle', duration: 0.1, gain: 0.1, sweepTo: 1100 });
        break;
      case 'error':
        this.blip({ freq: 200, type: 'square', duration: 0.18, gain: 0.1, sweepTo: 120 });
        break;
      case 'footstep': {
        const now = performance.now();
        if (now - this.lastFootstep < 240) return;
        this.lastFootstep = now;
        this.blip({ freq: 120 + Math.random() * 40, type: 'sine', duration: 0.07, gain: 0.05 });
        break;
      }
      case 'achievement':
        // Rising arpeggio.
        [523, 659, 784, 1047].forEach((f, i) =>
          this.blip({ freq: f, type: 'triangle', duration: 0.18, gain: 0.12, delay: i * 0.09 }),
        );
        break;
    }
  }

  /** A slow, evolving ambient drone — soft background "music". */
  startMusic() {
    const ctx = this.ensure();
    if (!ctx || !this.master || this.musicStarted) return;
    this.musicStarted = true;

    this.musicGain = ctx.createGain();
    this.musicGain.gain.value = 0.05;
    this.musicGain.connect(this.master);

    // A gentle chord (A minor-ish pad) with slow detune movement.
    const freqs = [110, 164.81, 220, 329.63];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;

      // Slow detune LFO for movement.
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.05 + i * 0.02;
      lfoGain.gain.value = 2.5;
      lfo.connect(lfoGain).connect(osc.detune);
      lfo.start();

      g.gain.value = 0.25 / freqs.length;
      osc.connect(g).connect(this.musicGain!);
      osc.start();
      this.musicNodes.push(osc, lfo);
    });
  }

  stopMusic() {
    this.musicNodes.forEach((n) => {
      try {
        n.stop();
      } catch {
        /* already stopped */
      }
    });
    this.musicNodes = [];
    this.musicStarted = false;
  }
}

export const audio = new AudioManager();
