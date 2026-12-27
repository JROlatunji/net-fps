// What level 3's rifles sound like (rifles.js), made here out of noise and tones, as the jets are (jets.js), since there are no recordings of plasma. Each shot is three things at once: a crack
// at the front of it, a zap that falls away (the plasma), and a thump under it you feel more than hear; with a short tail of the room after it. The auto rifle's tight and quick; the pulse
// rifle's deeper, with more of a tail. Other people's are quieter the further off they are. And a hit on one of them, from yours, ticks; a kill rings. The sounds are Claude's, NOT approved.

let noise = null;
const white = (ctx) => {
  if (noise?.sampleRate === ctx.sampleRate) return noise;
  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const x = noise.getChannelData(0);
  for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
  return noise;
};
const curve = (k) => Float32Array.from({ length: 513 }, (_, i) => Math.tanh((i / 256 - 1) * k));
const SHOT = {
  1: { crack: [2600, 0.045, 0.7], zap: [1900, 230, 0.075, 0.32, 'sawtooth'], thump: [150, 52, 0.1, 0.8], tail: [1600, 0.16, 0.2] },
  2: { crack: [2000, 0.06, 0.8], zap: [1350, 120, 0.15, 0.36, 'square'], thump: [120, 40, 0.16, 1], tail: [1100, 0.34, 0.28] },
};

export class RifleSound {
  constructor(sound) {
    this.sound = sound;
  }
  get ready() {
    const { ctx, fx } = this.sound ?? {};
    return ctx && fx && ctx.state === 'running' ? ctx : null;
  }
  out(ctx) {
    if (this.bus?.context === ctx) return this.bus;
    const c = ctx.createDynamicsCompressor();
    (c.threshold.value = -14), (c.knee.value = 6), (c.ratio.value = 4), (c.attack.value = 0.002), (c.release.value = 0.12);
    const g = ctx.createGain();
    g.gain.value = 0.8;
    c.connect(g).connect(this.sound.fx);
    return (this.bus = c);
  }
  // One shot. kind: rifles.js AUTO (1) or PULSE (2); level: 1 for yours, less for anybody else's
  shot(kind, level = 1) {
    const ctx = this.ready;
    if (!ctx || level < 0.02) return;
    const S = SHOT[kind] ?? SHOT[1];
    const t = ctx.currentTime;
    const out = this.out(ctx);
    const vary = 1 + (Math.random() - 0.5) * 0.12;
    const env = (g, peak, s, at = 0.002) => (g.gain.setValueAtTime(0.0001, t), g.gain.exponentialRampToValueAtTime(peak, t + at), g.gain.exponentialRampToValueAtTime(0.0001, t + s));
    // the crack
    {
      const [f, s, k] = S.crack;
      const src = Object.assign(ctx.createBufferSource(), { buffer: white(ctx) });
      const bp = Object.assign(ctx.createBiquadFilter(), { type: 'bandpass' });
      (bp.frequency.value = f * vary), (bp.Q.value = 0.9);
      const g = ctx.createGain();
      env(g, k * level, s, 0.001);
      src.connect(bp).connect(g).connect(out);
      src.start(t, Math.random() * 0.5), src.stop(t + s + 0.02);
    }
    // the zap
    {
      const [from, to, s, k, type] = S.zap;
      const o = Object.assign(ctx.createOscillator(), { type });
      o.frequency.setValueAtTime(from * vary, t), o.frequency.exponentialRampToValueAtTime(to * vary, t + s);
      const lp = Object.assign(ctx.createBiquadFilter(), { type: 'lowpass' });
      lp.frequency.setValueAtTime(5200, t), lp.frequency.exponentialRampToValueAtTime(700, t + s);
      const g = ctx.createGain();
      env(g, k * level, s, 0.003);
      o.connect(lp).connect(g).connect(out);
      o.start(t), o.stop(t + s + 0.02);
    }
    // the thump
    {
      const [from, to, s, k] = S.thump;
      const o = ctx.createOscillator();
      o.frequency.setValueAtTime(from, t), o.frequency.exponentialRampToValueAtTime(to, t + s * 0.7);
      const d = Object.assign(ctx.createWaveShaper(), { curve: curve(2.6) });
      const g = ctx.createGain();
      env(g, k * level, s, 0.002);
      o.connect(d).connect(g).connect(out);
      o.start(t), o.stop(t + s + 0.02);
    }
    // and the room
    {
      const [f, s, k] = S.tail;
      const src = Object.assign(ctx.createBufferSource(), { buffer: white(ctx) });
      const lp = Object.assign(ctx.createBiquadFilter(), { type: 'lowpass' });
      lp.frequency.setValueAtTime(f, t), lp.frequency.exponentialRampToValueAtTime(240, t + s);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + 0.01), g.gain.exponentialRampToValueAtTime(k * level, t + 0.03), g.gain.exponentialRampToValueAtTime(0.0001, t + s);
      src.connect(lp).connect(g).connect(out);
      src.start(t, Math.random() * 0.5), src.stop(t + s + 0.05);
    }
  }
  // One of yours hit: a short bright tick (a weak spot: higher); kill: a ring with a second note over it
  hit(kill = false, crit = false) {
    const ctx = this.ready;
    if (!ctx) return;
    const t = ctx.currentTime + 0.01;
    const note = (f, at, s, k) => {
      const o = Object.assign(ctx.createOscillator(), { type: 'triangle' });
      o.frequency.setValueAtTime(f, t + at);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + at), g.gain.exponentialRampToValueAtTime(k, t + at + 0.004), g.gain.exponentialRampToValueAtTime(0.0001, t + at + s);
      o.connect(g).connect(this.out(ctx));
      o.start(t + at), o.stop(t + at + s + 0.02);
    };
    if (kill) note(1320, 0, 0.18, 0.22), note(1980, 0.05, 0.22, 0.16);
    else note(crit ? 2600 : 2100, 0, 0.045, crit ? 0.2 : 0.13);
  }
}

// (one for everybody: decksview.js for the shots, game.js for a kill)
let one = null;
export const rifleSound = (sound) => (one?.sound === sound ? one : (one = new RifleSound(sound)));
