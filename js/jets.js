// Your suit's jets on level 3's jumps (the Groom, Dec 26; and Dec 27: “tinny and not powerful”), made here out of noise, as the rocket's engines are (roar.js). Yours, and everybody
// else's near you, quieter. They're a rocket on your back: nearly all of it's low, with a growl in the middle that a phone can still play, driven till it breaks up.
//   a push: a kick in the chest and a roar that falls away. Held: the roar, and the growl under it, that labours as they run down, and chokes; and when there's nothing left, a thud

let noise = null;
const fire = (ctx) => {
  if (noise?.sampleRate === ctx.sampleRate) return noise;
  const long = ctx.sampleRate * 3;
  noise = ctx.createBuffer(1, long, ctx.sampleRate);
  const x = noise.getChannelData(0);
  let [low, mid, slow, to] = [0, 0, 0.8, 0.8];
  for (let i = 0; i < long; i++) {
    const n = Math.random() * 2 - 1;
    (low += (n - low) * 0.025), (mid += (n - mid) * 0.12);
    // (it isn't steady: it crackles and thuds)
    if (i % 520 === 0) to = Math.random() > 0.86 ? 1.5 : 0.5 + 0.5 * Math.random();
    slow += (to - slow) * 0.01;
    x[i] = Math.tanh((low * 9 + mid * 2.2 + n * 0.05) * slow);
  }
  const f = Math.floor(ctx.sampleRate * 0.1);
  for (let i = 0; i < f; i++) x[i] = x[i] * (i / f) + x[long - f + i] * (1 - i / f); // (no click where it comes round)
  return noise;
};
const curve = (k) => Float32Array.from({ length: 513 }, (_, i) => Math.tanh((i / 256 - 1) * k));

export class Jets {
  constructor(sound) {
    this.sound = sound;
    this.who = new Map(); // (each of you: { loop, was, fuel })
  }
  get ready() {
    const { ctx, bed } = this.sound ?? {};
    return ctx && bed && ctx.state === 'running' ? ctx : null;
  }
  // everything of theirs goes through here: held down hard, so it's loud without being too loud
  out(ctx) {
    if (this.bus?.context === ctx) return this.bus;
    const c = ctx.createDynamicsCompressor();
    (c.threshold.value = -16), (c.knee.value = 8), (c.ratio.value = 5), (c.attack.value = 0.004), (c.release.value = 0.16);
    const g = ctx.createGain();
    g.gain.value = 0.62; // (you've still got to be able to hear Grace)
    c.connect(g).connect(this.sound.bed);
    return (this.bus = c);
  }
  // a burst of it: s long, with the top coming off it as it goes
  blast(level, s, from, to, wait = 0) {
    const ctx = this.ready;
    if (!ctx || level < 0.01) return;
    const t = ctx.currentTime + wait;
    const src = Object.assign(ctx.createBufferSource(), { buffer: fire(ctx), loop: true, loopEnd: 2.9 });
    const f = Object.assign(ctx.createBiquadFilter(), { type: 'lowpass' });
    f.frequency.setValueAtTime(from, t), f.frequency.exponentialRampToValueAtTime(to, t + s);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t), g.gain.exponentialRampToValueAtTime(level, t + 0.014), g.gain.exponentialRampToValueAtTime(0.0001, t + s);
    src.connect(f).connect(g).connect(this.out(ctx));
    src.start(t, Math.random() * 2), src.stop(t + s + 0.05);
    src.onended = () => g.disconnect();
  }
  // the kick: a drum as big as you are, driven so that there's something of it to hear on a small speaker
  thump(level, from = 190, to = 41, s = 0.42) {
    const ctx = this.ready;
    if (!ctx || level < 0.01) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const d = Object.assign(ctx.createWaveShaper(), { curve: curve(3.2) });
    const g = ctx.createGain();
    o.frequency.setValueAtTime(from, t), o.frequency.exponentialRampToValueAtTime(to, t + s * 0.6);
    g.gain.setValueAtTime(level, t), g.gain.exponentialRampToValueAtTime(0.0001, t + s);
    o.connect(d).connect(g).connect(this.out(ctx));
    o.start(t), o.stop(t + s + 0.02);
    o.onended = () => g.disconnect();
  }
  loop() {
    const ctx = this.ready;
    const node = (type, frequency, gain = 0, Q = 0.7) => { const f = Object.assign(ctx.createBiquadFilter(), { type }); (f.frequency.value = frequency), (f.gain.value = gain), (f.Q.value = Q); return f; };
    const src = Object.assign(ctx.createBufferSource(), { buffer: fire(ctx), loop: true, loopEnd: 2.9 });
    const [body, top] = [node('peaking', 260, 7, 0.8), node('lowpass', 1500)];
    const [a, b] = [ctx.createGain(), ctx.createGain()];
    a.gain.value = b.gain.value = 0;
    src.connect(body).connect(top).connect(a).connect(this.out(ctx));
    // the growl: two notes that don't agree, shaken by the fire
    const growl = [47, 70.6].map((f) => { const o = Object.assign(ctx.createOscillator(), { type: 'sawtooth' }); o.frequency.value = f; return o; });
    const shake = ctx.createGain();
    shake.gain.value = 0.55;
    const by = ctx.createGain();
    by.gain.value = 0.6;
    src.connect(by).connect(shake.gain);
    const drive = Object.assign(ctx.createWaveShaper(), { curve: curve(2.6) });
    const low = node('lowpass', 480);
    for (const o of growl) o.connect(shake), o.start();
    shake.connect(drive).connect(low).connect(b).connect(this.out(ctx));
    src.start(0, Math.random() * 2);
    return { top, growl, low, a, b, stop: () => (src.stop(), growl.forEach((o) => o.stop()), a.disconnect(), b.disconnect()) };
  }

  // Every frame, for each of you. m: { ju: you've pushed, fl: they're holding you up, bu: they're lit, g: you're on the ground }; left: 0 to 1; level: how near
  update(id, m, left, level, time) {
    const ctx = this.ready;
    if (!ctx) return;
    let o = this.who.get(id);
    if (!o) this.who.set(id, (o = { ju: m.ju, left, loop: null, quiet: 0 }));
    if (m.ju && !o.ju && !m.g) this.thump(0.95 * level), this.blast(1.25 * level, 0.3, 5200, 700), this.blast(1.1 * level, 1.05, 1500, 130, 0.02);
    const on = Boolean(m.fl || (m.bu && !m.g && left > 0));
    // (dry: it chokes twice, and that's that)
    if (o.left > 0.001 && left <= 0.001 && !m.g) this.thump(0.6 * level, 120, 48, 0.2), this.blast(0.7 * level, 0.14, 1400, 300, 0.1), this.blast(0.5 * level, 0.5, 700, 90, 0.27);
    o.ju = m.ju, (o.left = left);
    if (on && level > 0.02) o.loop ??= this.loop();
    if (!o.loop) return;
    // (under a third left, and it starts to cough: worse and worse)
    const cough = left < 0.34 && Math.sin(time * 31) + Math.sin(time * 47.3) > 0.2 + left * 4.5 ? 0.22 : 1;
    const [k, t] = [on ? level * (m.fl ? 1 : 0.5) * cough : 0, ctx.currentTime];
    o.loop.a.gain.setTargetAtTime(k * (0.2 + 0.1 * left), t, on ? 0.03 : 0.12), o.loop.b.gain.setTargetAtTime(k * 0.13, t, on ? 0.04 : 0.1);
    o.loop.top.frequency.setTargetAtTime(750 + 1250 * left + 120 * Math.sin(time * 9), t, 0.05);
    // (and the note of it sinks, as it goes)
    o.loop.growl.forEach((q, i) => q.frequency.setTargetAtTime((i ? 70.6 : 47) * (0.78 + 0.27 * left), t, 0.08));
    o.quiet = on ? 0 : o.quiet + 1;
    if (o.quiet > 40) o.loop.stop(), (o.loop = null), (o.quiet = 0);
  }
  // Whoever's gone, and everybody once it's over
  keep(ids) {
    for (const [id, o] of this.who) if (!ids?.has(id)) o.loop?.stop(), this.who.delete(id);
  }
}
