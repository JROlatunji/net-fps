// THE OLD ONES, worked out from nothing: what the dinotanks that have no recordings yet still sound like (js/tank-sound.js falls back on these). Going once all eight are done.
// Plays what the dinotanks sound like (tank-voices.js): an engine each, which goes up and down through its gears and revs when there's nothing under it, its belts, the skid, the guns going round;
// and everything that only happens once. ctx, out: the game's own sound (audio.js), so it goes by its volume; wet: where it goes for its echo.
import { RATE, SHOTS, THROATS, belts, motor, run, skid, voice, whirr } from './tank-synth.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const soft = (v, a, b) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const GEARS = [0.25, 0.48, 0.74, 1.05]; // how fast each of them'll go, of its most
const MAKE = { belts, skid, whirr };
const made = new Map(); // (worked out once: [samples, and for an engine how fast it fires])
function* making(name) {
  if (made.has(name)) return;
  const [kind, seat] = name.split(' ');
  if (kind === 'roar') made.set(name, [yield* voice(+seat)]);
  else if (kind === 'idle' || kind === 'high') { const m = yield* motor(+seat, kind === 'high' ? 1 : 0); made.set(name, [m.pcm, m.fires]); } else made.set(name, [MAKE[kind] ? yield* MAKE[kind]() : SHOTS[kind]()]);
}
const pcm = (name) => (run(making(name)), made.get(name));

export class TankSounds {
  constructor(ctx, out, wet = null) { Object.assign(this, { ctx, out, wet, buffers: new Map(), waiting: [], roaring: new Map() }); }
  buffer(name) {
    if (!this.buffers.has(name)) { const [p] = pcm(name), b = this.ctx.createBuffer(1, p.length, RATE); b.copyToChannel(p, 0), this.buffers.set(name, b); }
    return this.buffers.get(name);
  }
  // Worked out a bit at a time, before it's wanted, so nothing stutters: call once a frame
  ready(seat) { for (const n of seat === undefined ? [...Object.keys(SHOTS), 'belts', 'skid', 'whirr'] : ['idle ' + seat, 'high ' + seat, 'roar ' + seat]) if (!this.buffers.has(n) && !this.waiting.includes(n)) this.waiting.push(n); }
  step(most = 3) {
    const t = performance.now();
    while (performance.now() - t < most) {
      if (!this.job) { if (!(this.name = this.waiting.shift())) return; this.job = making(this.name); }
      if (this.job.next().done) this.buffer(this.name), (this.job = null);
    }
  }
  // what it goes out through: how loud, which side, and how far off (duller, and more echo)
  way(level, side = 0, far = 0) {
    const { ctx } = this, g = ctx.createGain(), f = ctx.createBiquadFilter(), p = ctx.createStereoPanner?.(), e = this.wet && ctx.createGain();
    (g.gain.value = level), (f.type = 'lowpass'), (f.frequency.value = clamp(18000 * Math.exp(-far / 70), 500, 18000)), p && (p.pan.value = side);
    g.connect(f), p ? f.connect(p).connect(this.out) : f.connect(this.out);
    if (e) (e.gain.value = clamp(0.12 + far / 120, 0, 0.7)), f.connect(e).connect(this.wet);
    return { g, f, p, e, off: () => [g, f, p, e].forEach((n) => n?.disconnect()) };
  }
  once(name, level = 1, rate = 1, side = 0, far = 0, from = 0, long) {
    if (level < 0.02) return null;
    const src = this.ctx.createBufferSource(), to = this.way(level, side, far), t = this.ctx.currentTime;
    (src.buffer = this.buffer(name)), (src.playbackRate.value = rate), src.connect(to.g), src.start(t, from);
    if (long) to.g.gain.setTargetAtTime(0, t + long * 0.6, long * 0.2), src.stop(t + long * 1.6);
    src.onended = () => to.off();
    return src;
  }
  roar(seat, level = 1, side = 0, far = 0) { this.roaring.set(seat, this.ctx.currentTime + THROATS[seat].long * 0.8); return this.once('roar ' + seat, level, 1, side, far); }
  // (the wind knocked out of it: a bit of its own voice, higher)
  grunt(seat, level, side, far) { const at = [0.28, 0.55, 0.9, 1.0, 0.45, 0.5, 0.64, 0.85][seat]; this.once('roar ' + seat, level, 1.25, side, far, at, 0.28); }

  engine(seat) {
    const { ctx } = this, to = this.way(1), t0 = ctx.currentTime, loops = {};
    to.g.gain.value = 0;
    const tone = ctx.createBiquadFilter();
    (tone.type = 'lowpass'), (tone.Q.value = 0.8), (tone.frequency.value = 900), tone.connect(to.g);
    for (const [k, name] of [['idle', 'idle ' + seat], ['high', 'high ' + seat], ['belts', 'belts'], ['skid', 'skid'], ['whirr', 'whirr']]) {
      const src = ctx.createBufferSource(), g = ctx.createGain();
      (src.buffer = this.buffer(name)), (src.loop = true), (g.gain.value = 0), src.connect(g).connect(k === 'idle' || k === 'high' ? tone : to.g), src.start(t0, 0);
      loops[k] = { src, g };
    }
    const [lo, hi] = [pcm('idle ' + seat)[1], pcm('high ' + seat)[1]];
    const E = { rev: 0, gear: 0, cut: 0, load: 0 };
    const move = (p, v, k) => p.setTargetAtTime(v, ctx.currentTime, k);
    // starting up
    let born = 0;
    return {
      E,
      // speed: m/s; most: as fast as it goes; push: the throttle, 0 to 1; air: nothing under it; drift: m/s sideways; spin: its guns going round, 0 to 1; level, side, far: where it is
      set: ({ dt, speed, most, push, air, drift, brake, spin, level, side = 0, far = 0 }) => {
        born += dt;
        const v = Math.abs(speed), s = v / most;
        E.cut -= dt;
        if (!air && s / GEARS[E.gear] > 0.96 && E.gear < 3 && E.cut < -0.3) E.gear++, (E.cut = 0.16), this.once('shift', 0.5 * level, 1, side, far);
        else if (E.gear && s / GEARS[E.gear] < (E.gear === 1 ? 0.34 : 0.5)) E.gear--;
        // (up against nothing it screams; held on the brake it strains)
        const want = born < 0.5 ? 0.5 * Math.sin((born / 0.5) * Math.PI) : air ? 0.25 + 0.75 * push : Math.max(0.05 + 0.95 * (s / GEARS[E.gear]), brake ? 0.5 * push : 0.3 * push * (1 - Math.min(1, s * 6)));
        E.rev += (clamp(want) - E.rev) * Math.min(1, dt * (want > E.rev ? (air ? 9 : 6) : 5));
        E.load += ((E.cut > 0 ? 0.1 : push) - E.load) * Math.min(1, dt * 12);
        const fire = lo + (hi * 1.35 - lo) * E.rev * (1 + 0.012 * Math.sin(born * 9)), k = soft(E.rev, 0.1, 0.5), quiet = (this.roaring.get(seat) ?? 0) > ctx.currentTime ? 0.55 : 1;
        move(loops.idle.src.playbackRate, clamp(fire / lo, 0.6, 2.6), 0.04), move(loops.high.src.playbackRate, clamp(fire / hi, 0.45, 1.6), 0.04);
        const loud = 0.5 + 0.3 * E.load + 0.2 * E.rev;
        move(loops.idle.g.gain, Math.cos((k * Math.PI) / 2) * loud, 0.04), move(loops.high.g.gain, Math.sin((k * Math.PI) / 2) * loud, 0.04);
        move(tone.frequency, 750 + 1900 * E.rev + 4200 * E.load * (0.4 + 0.6 * E.rev), 0.05);
        move(loops.belts.g.gain, air ? 0 : 0.75 * clamp(v / 9), 0.06), move(loops.belts.src.playbackRate, clamp(0.35 + v / 13, 0.35, 2.4), 0.06);
        move(loops.skid.g.gain, air ? 0 : 1.1 * soft(drift + (brake ? v * 0.25 : 0), 2.5, 13), 0.05), move(loops.skid.src.playbackRate, 0.8 + 0.4 * clamp(v / 25), 0.1);
        move(loops.whirr.g.gain, 0.7 * spin * spin, 0.04), move(loops.whirr.src.playbackRate, 0.35 + 1.05 * spin, 0.05);
        move(to.g.gain, 0.62 * level * quiet, 0.06), to.p && move(to.p.pan, side, 0.08), move(to.f.frequency, clamp(18000 * Math.exp(-far / 70), 500, 18000), 0.1);
      },
      stop() { move(to.g.gain, 0, 0.12); for (const { src } of Object.values(loops)) src.stop(ctx.currentTime + 0.7); loops.idle.src.onended = () => (to.off(), tone.disconnect()); },
    };
  }
}
