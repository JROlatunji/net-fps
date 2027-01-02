// Plays what the dinotanks sound like, from the recordings in audio/dinotanks.bin (tank-voices.js reads it; scripts/dinotanks.py makes it): an engine each, of four loops
// from ticking over to flat out that it's crossfaded and repitched between as it goes through its gears, played at its own size; its tracks, its skid, its gun going round;
// every round, shot and rocket it fires and what they hit; its landings; and its roar. Nothing's heard till the pack's here (a moment, as level 4 starts).
// ctx, out: the game's own sound (audio.js), so it goes by its volume; wet: where it goes for its echo.
import { SIZE, THROATS, has, info, loadBank, named, roarOf, samples } from './tank-voices.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const soft = (v, a, b) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const GEARS = [0.25, 0.48, 0.74, 1.05]; // how fast each of them'll go, of its most
// (what the game calls them: what the pack does. The ones being picked between have a take on the end: tank-voices.js named())
const ONCE = { gauss: 'gauss', charge: 'charge', rocket: 'rocket', boom: 'boom', land: 'land', ping: 'ping', smash: 'smash', shift: 'shift' };
// How much lower each one's gun goes round, by seat (only the chainguns: the T. rex's, the Spinosaurus's a bit lower, the Dilophosaurus's higher)
const CHAIN = { 0: 1, 3: 0.94, 6: 1.12 };

export class TankSounds {
  constructor(ctx, out, wet = null) {
    // (all of it through one gain of its own, so a pause or a quit can turn every bit of it off at once: hush())
    const bus = ctx.createGain(), wetBus = wet && ctx.createGain();
    bus.connect(out), wetBus?.connect(wet);
    Object.assign(this, { ctx, out: bus, wet: wetBus, bus, wetBus, buffers: new Map(), roaring: new Map(), guns: new Map(), last: new Map() });
    loadBank();
  }
  // (kept for hangar.js, which calls them once a frame: there's nothing to work out now but whether a gun's stopped)
  ready() {}
  step() { this.tails(); }
  hush(yes) { for (const g of [this.bus, this.wetBus]) g?.gain.setTargetAtTime(yes ? 0 : 1, this.ctx.currentTime, 0.04); }
  // A take, as the browser's: made once
  take(name, k = 0) {
    const id = name + '#' + k;
    if (!this.buffers.has(id)) {
      const s = samples(name, k);
      if (!s) return null;
      const b = this.ctx.createBuffer(1, s.pcm.length, s.rate);
      for (let i = 0; i < s.pcm.length; i++) s.pcm[i] *= s.gain;
      b.copyToChannel(s.pcm, 0), this.buffers.set(id, b);
    }
    return this.buffers.get(id);
  }
  takes(name) { return info(name)?.t.length ?? 0; }
  // one of a sound's takes, never the same twice running
  any(name) {
    const n = this.takes(name), was = this.last.get(name) ?? -1, k = n < 2 ? 0 : (was + 1 + Math.floor(Math.random() * (n - 1))) % n;
    this.last.set(name, k);
    return this.take(name, k);
  }
  // what it goes out through: how loud, which side, and how far off (duller, and more echo)
  way(level, side = 0, far = 0) {
    const { ctx } = this, g = ctx.createGain(), f = ctx.createBiquadFilter(), p = ctx.createStereoPanner?.(), e = this.wet && ctx.createGain();
    (g.gain.value = level), (f.type = 'lowpass'), (f.frequency.value = clamp(18000 * Math.exp(-far / 70), 500, 18000)), p && (p.pan.value = side);
    g.connect(f), p ? f.connect(p).connect(this.out) : f.connect(this.out);
    if (e) (e.gain.value = clamp(0.12 + far / 120, 0, 0.7)), f.connect(e).connect(this.wet);
    return { g, f, p, e, off: () => [g, f, p, e].forEach((n) => n?.disconnect()) };
  }
  play(buffer, level, rate, side, far, from = 0, long) {
    if (!buffer || level < 0.02) return null;
    const src = this.ctx.createBufferSource(), to = this.way(level, side, far), t = this.ctx.currentTime;
    (src.buffer = buffer), (src.playbackRate.value = rate), src.connect(to.g), src.start(t, from);
    if (long) to.g.gain.setTargetAtTime(0, t + long * 0.6, long * 0.2), src.stop(t + long * 1.6);
    src.onended = () => to.off();
    return src;
  }
  // Everything that only happens once. seat: whose it is (a chaingun's rounds and its tail go by it)
  once(name, level = 1, rate = 1, side = 0, far = 0, from = 0, long, seat) {
    if (name === 'chain') return this.round(level, side, far, seat ?? 0);
    return ONCE[name] ? this.play(this.any(named(ONCE[name])), level, rate, side, far, from, long) : null;
  }
  // A round out of the chaingun (his pick, Jan 2: a heavy machine gun's), one of four; and once it stops, its echo
  round(level, side, far, seat) {
    if (!has('chain') || level < 0.02) return;
    const t = this.ctx.currentTime, g = this.guns.get(seat) ?? { last: -9, n: 0 };
    this.guns.set(seat, g);
    (g.last = t), (g.side = side), (g.far = far), (g.level = level), (g.rate = CHAIN[seat] ?? 1), g.n++;
    this.play(this.any('chain'), level * 0.9, g.rate * (0.97 + Math.random() * 0.06), side, far);
    // (now and then, a case hitting the floor)
    if (g.n % 4 === 0 && far < 30) this.play(this.any('casing'), level * 0.5, 0.9 + Math.random() * 0.3, side, far);
  }
  tails() {
    const t = this.ctx.currentTime;
    for (const g of this.guns.values()) {
      if (g.last < 0 || t - g.last < 0.11) continue;
      g.last = -9;
      this.play(this.take('chain tail'), g.level * 0.8, g.rate, g.side, g.far);
    }
  }
  roar(seat, level = 1, side = 0, far = 0) {
    this.roaring.set(seat, this.ctx.currentTime + THROATS[seat].long * 0.8);
    return this.play(this.take('roar ' + seat, roarOf(seat)), level, 1, side, far);
  }
  // (the wind knocked out of it: a bit of its own voice, higher)
  grunt(seat, level, side, far) { this.play(this.take('roar ' + seat, roarOf(seat)), level, 1.2, side, far, THROATS[seat].long * 0.3, 0.3); }

  // Its engine, its tracks, its skid and its gun going round: all one thing, set once a frame. Till the pack's here it's silent, and starts as soon as it is
  engine(seat) {
    let now = null, gone = false;
    const E = { rev: 0, gear: 0, cut: 0, load: 0 };
    return {
      E,
      set: (q) => { if (gone) return; if (!now && has('engine')) now = this.motor(seat, E); now?.set(q); },
      stop: () => ((gone = true), now?.stop()),
    };
  }
  motor(seat, E) {
    const { ctx } = this, to = this.way(0), t0 = ctx.currentTime, rev = info('engine').rev, size = SIZE[seat] ?? 1;
    // (the engine goes through a tone of its own: brighter pulling, duller coasting; and the big ones have more underneath)
    const tone = ctx.createBiquadFilter(), under = ctx.createBiquadFilter(), body = ctx.createGain();
    (tone.type = 'lowpass'), (tone.Q.value = 0.7), (tone.frequency.value = 2000), (under.type = 'lowshelf'), (under.frequency.value = 180), (under.gain.value = clamp((1 - size) * 14, -4, 4));
    body.connect(under).connect(tone).connect(to.g);
    const loop = (buf, into, at = Math.random()) => { const src = ctx.createBufferSource(), g = ctx.createGain(); (src.buffer = buf), (src.loop = true), (g.gain.value = 0), src.connect(g).connect(into), src.start(t0, at * buf.duration); return { src, g }; };
    const motors = rev.map((_, k) => loop(this.take('engine', k), body));
    const tracks = loop(this.take('tracks'), to.g), skid = loop(this.take('skid'), to.g), whirr = loop(this.take('whirr'), to.g);
    const all = [...motors, tracks, skid, whirr];
    const move = (p, v, k) => p.setTargetAtTime(v, ctx.currentTime, k);
    let born = 0, gone = false, stopping = 0;
    return {
      // (hush: 'engine' to hear the rest without it, for scripts/test-voices.mjs) speed: m/s; most: as fast as it goes; push: the throttle, 0 to 1; air: nothing under it; drift: m/s sideways;
      // spin: its guns going round, 0 to 1; level, side, far: where it is; mine: it's yours (the rest are a little quieter and duller, so you can always hear your own)
      set: ({ dt, speed, most, push, air, drift, brake, spin, level, side = 0, far = 0, hush, mine = true }) => {
        if (gone) return;
        born += dt;
        const v = Math.abs(speed), s = v / most;
        E.cut -= dt;
        if (!air && s / GEARS[E.gear] > 0.96 && E.gear < 3 && E.cut < -0.3) E.gear++, (E.cut = 0.18), this.play(this.take('shift', E.gear % 2), 0.6 * level, (0.95 + 0.1 * Math.random()) * size, side, far);
        else if (E.gear && s / GEARS[E.gear] < (E.gear === 1 ? 0.34 : 0.5)) E.gear--;
        // (up against nothing it screams; held on the brake it strains; and it starts up with a cough)
        const want = born < 0.6 ? 0.35 * Math.sin((born / 0.6) * Math.PI) : air ? 0.3 + 0.7 * push : Math.max(0.04 + 0.92 * (s / GEARS[E.gear]) * (0.75 + 0.25 * E.gear / 3), brake ? 0.5 * push : 0.3 * push * (1 - Math.min(1, s * 6)));
        E.rev += (clamp(want) - E.rev) * Math.min(1, dt * (want > E.rev ? (air ? 8 : 5) : 3.5));
        E.load += ((E.cut > 0 ? 0 : push) - E.load) * Math.min(1, dt * 8);
        // each loop's at its own speed at its own place on the way up; between two, it's both, each repitched to meet (and all of it at the tank's own size)
        const R = E.rev;
        motors.forEach(({ src, g }, k) => {
          const d = R - rev[k], w = Math.cos(clamp(Math.abs(d) / 0.34) * Math.PI / 2);
          move(src.playbackRate, size * clamp(2 ** (d * 1.25), 0.72, 1.45), 0.05), move(g.gain, hush === 'engine' ? 0 : w * (0.7 + 0.3 * E.load), 0.05);
        });
        move(tone.frequency, (mine ? 1 : 0.7) * (900 + 2600 * E.load * (0.5 + 0.5 * R) + 1600 * R), 0.06);
        move(tracks.g.gain, air ? 0 : 0.9 * soft(v, 0.3, 8), 0.06), move(tracks.src.playbackRate, clamp((0.45 + v / 14) / Math.sqrt(size), 0.4, 2.2), 0.06);
        move(skid.g.gain, air ? 0 : 1.1 * soft(drift + (brake ? v * 0.25 : 0), 2.5, 12), 0.05), move(skid.src.playbackRate, (0.8 + 0.4 * clamp(v / 25)) * Math.sqrt(size), 0.1);
        move(whirr.g.gain, 0.8 * spin * spin, 0.04), move(whirr.src.playbackRate, (0.5 + 0.9 * spin) * size, 0.05);
        // (coming to a stop: the air out of its brakes)
        if (stopping > 6 && v < 0.8 && !push) this.play(this.take('air'), 0.5 * level, (0.9 + 0.2 * Math.random()) * size, side, far), (stopping = 0);
        stopping = v > 6 ? v : push ? 0 : stopping;
        const quiet = (this.roaring.get(seat) ?? 0) > ctx.currentTime ? 0.5 : 1;
        move(to.g.gain, 0.75 * level * quiet * (mine ? 1 : 0.7), 0.06), to.p && move(to.p.pan, side, 0.08), move(to.f.frequency, clamp(18000 * Math.exp(-far / 70), 500, 18000), 0.1);
      },
      stop() {
        if (gone) return;
        gone = true;
        move(to.g.gain, 0, 0.12);
        for (const { src } of all) src.stop(ctx.currentTime + 0.7);
        all[0].src.onended = () => (to.off(), tone.disconnect(), under.disconnect(), body.disconnect());
      },
    };
  }
}
