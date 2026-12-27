// Your suit's jets on level 3's jumps (the Groom, Dec 26: jetpack noises), made here out of noise, as the rocket's engines are (roar.js). Yours, and everybody else's near you, quieter.
//   a push: a thump and a blast. Held: a hiss with a rumble under it, that gets thinner as they run down, and coughs at the end; and when there's nothing left, a click and a wheeze

let noise = null;
const hiss = (ctx) => {
  if (noise?.sampleRate === ctx.sampleRate) return noise;
  noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const x = noise.getChannelData(0);
  for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
  return noise;
};

export class Jets {
  constructor(sound) {
    this.sound = sound;
    this.who = new Map(); // (each of you: { loop, was, fuel })
  }
  get ready() {
    const { ctx, bed } = this.sound ?? {};
    return ctx && bed && ctx.state === 'running' ? ctx : null;
  }
  // a burst of it: s long, from one pitch down to another
  blast(level, s, from, to, q = 0.8) {
    const ctx = this.ready;
    if (!ctx || level < 0.01) return;
    const t = ctx.currentTime;
    const src = Object.assign(ctx.createBufferSource(), { buffer: hiss(ctx), loop: true });
    const f = Object.assign(ctx.createBiquadFilter(), { type: 'bandpass' });
    f.Q.value = q;
    f.frequency.setValueAtTime(from, t), f.frequency.exponentialRampToValueAtTime(to, t + s);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t), g.gain.exponentialRampToValueAtTime(level, t + 0.012), g.gain.exponentialRampToValueAtTime(0.0001, t + s);
    src.connect(f).connect(g).connect(this.sound.bed);
    src.start(t, Math.random()), src.stop(t + s + 0.05);
    src.onended = () => g.disconnect();
  }
  thump(level) {
    const ctx = this.ready;
    if (!ctx || level < 0.01) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.setValueAtTime(120, t), o.frequency.exponentialRampToValueAtTime(38, t + 0.2);
    g.gain.setValueAtTime(level, t), g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    o.connect(g).connect(this.sound.bed);
    o.start(t), o.stop(t + 0.3);
    o.onended = () => g.disconnect();
  }
  loop() {
    const ctx = this.ready;
    const src = Object.assign(ctx.createBufferSource(), { buffer: hiss(ctx), loop: true });
    const [hi, lo] = [Object.assign(ctx.createBiquadFilter(), { type: 'bandpass' }), Object.assign(ctx.createBiquadFilter(), { type: 'lowpass' })];
    hi.Q.value = 0.7;
    const [a, b] = [ctx.createGain(), ctx.createGain()];
    a.gain.value = b.gain.value = 0;
    src.connect(hi).connect(a).connect(this.sound.bed), src.connect(lo).connect(b).connect(this.sound.bed);
    src.start(0, Math.random());
    return { src, hi, lo, a, b, stop: () => (src.stop(), a.disconnect(), b.disconnect()) };
  }

  // Every frame, for each of you. m: { ju: you've pushed, fl: they're holding you up, bu: they're lit, g: you're on the ground }; left: 0 to 1; level: how near
  update(id, m, left, level, time) {
    const ctx = this.ready;
    if (!ctx) return;
    let o = this.who.get(id);
    if (!o) this.who.set(id, (o = { ju: m.ju, left, loop: null, quiet: 0 }));
    if (m.ju && !o.ju && !m.g) this.thump(0.75 * level), this.blast(0.55 * level, 0.42, 2600, 420), this.blast(0.3 * level, 0.2, 5200, 1800);
    const on = Boolean(m.fl || (m.bu && !m.g && left > 0));
    if (o.left > 0.001 && left <= 0.001 && !m.g) this.blast(0.4 * level, 0.09, 1500, 700, 2), setTimeout(() => this.blast(0.22 * level, 0.5, 3200, 260, 1.5), 90);
    o.ju = m.ju, (o.left = left);
    if (on && level > 0.02) o.loop ??= this.loop();
    if (!o.loop) return;
    // (under a third left, and it starts to cough: worse and worse)
    const cough = left < 0.34 && Math.sin(time * 31) + Math.sin(time * 47.3) > 0.2 + left * 4.5 ? 0.18 : 1;
    const [k, t] = [on ? level * (m.fl ? 1 : 0.45) * cough : 0, ctx.currentTime];
    o.loop.a.gain.setTargetAtTime(k * (0.2 + 0.14 * left), t, on ? 0.03 : 0.07), o.loop.b.gain.setTargetAtTime(k * (0.35 + 0.6 * left), t, on ? 0.03 : 0.09);
    o.loop.hi.frequency.setTargetAtTime(3600 - 1900 * left + 160 * Math.sin(time * 9), t, 0.05), o.loop.lo.frequency.setTargetAtTime(130 + 210 * left, t, 0.05);
    o.quiet = on ? 0 : o.quiet + 1;
    if (o.quiet > 30) o.loop.stop(), (o.loop = null), (o.quiet = 0);
  }
  // Whoever's gone, and everybody once it's over
  keep(ids) {
    for (const [id, o] of this.who) if (!ids?.has(id)) o.loop?.stop(), this.who.delete(id);
  }
}
