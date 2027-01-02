// Plays what the dinotanks sound like, from the recordings in audio/dinotanks.bin (tank-voices.js reads it; scripts/dinotanks.py makes it): an engine each, of four loops
// from ticking over to flat out that it's crossfaded and repitched between as it goes through its gears, its tracks, its skid, its gun going round and every round it fires, and its roar.
// Whatever isn't recorded yet goes to the old sums (tank-synth-sound.js), so nothing's silent in the meantime.
// ctx, out: the game's own sound (audio.js), so it goes by its volume; wet: where it goes for its echo.
import { TankSounds as Old } from './tank-synth-sound.js';
import { REX, THROATS, has, info, loadBank, roarOf, samples } from './tank-voices.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const soft = (v, a, b) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const GEARS = [0.25, 0.48, 0.74, 1.05]; // how fast each of them'll go, of its most
const V = 'abc';
// What a seat's made of, in the pack (only the T. rex, so far: the rest are the old sums)
const engineOf = (seat) => (seat === 0 ? 'engine 0 ' + V[REX.engine] : null);
const chainOf = () => V[REX.chain];

export class TankSounds {
  constructor(ctx, out, wet = null) {
    // (all of it through one gain of its own, so a pause or a quit can turn every bit of it off at once: hush())
    const bus = ctx.createGain(), wetBus = wet && ctx.createGain();
    bus.connect(out), wetBus?.connect(wet);
    Object.assign(this, { ctx, out: bus, wet: wetBus, bus, wetBus, buffers: new Map(), roaring: new Map(), old: new Old(ctx, bus, wetBus), guns: new Map() });
    loadBank();
  }
  // (the old ones are worked out a bit at a time, before they're wanted: call both once a frame)
  ready(seat) { this.old.ready(seat); }
  step(most = 3) { this.old.step(most); this.tails(); }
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
  // what it goes out through: how loud, which side, and how far off (duller, and more echo)
  way(level, side = 0, far = 0) {
    const { ctx } = this, g = ctx.createGain(), f = ctx.createBiquadFilter(), p = ctx.createStereoPanner?.(), e = this.wet && ctx.createGain();
    (g.gain.value = level), (f.type = 'lowpass'), (f.frequency.value = clamp(18000 * Math.exp(-far / 70), 500, 18000)), p && (p.pan.value = side);
    g.connect(f), p ? f.connect(p).connect(this.out) : f.connect(this.out);
    if (e) (e.gain.value = clamp(0.12 + far / 120, 0, 0.7)), f.connect(e).connect(this.wet);
    return { g, f, p, e, off: () => [g, f, p, e].forEach((n) => n?.disconnect()) };
  }
  play(buffer, level, rate, side, far, from = 0, long) {
    const src = this.ctx.createBufferSource(), to = this.way(level, side, far), t = this.ctx.currentTime;
    (src.buffer = buffer), (src.playbackRate.value = rate), src.connect(to.g), src.start(t, from);
    if (long) to.g.gain.setTargetAtTime(0, t + long * 0.6, long * 0.2), src.stop(t + long * 1.6);
    src.onended = () => to.off();
    return src;
  }
  // Everything that only happens once. seat: whose it is (a gun's rounds and its tail go by it)
  once(name, level = 1, rate = 1, side = 0, far = 0, from = 0, long, seat) {
    if (level < 0.02) return null;
    if (name === 'chain' && seat === 0 && has('chain a')) return this.round(level, side, far, seat ?? 0);
    return this.old.once(name, level, rate, side, far, from, long);
  }
  // A round out of the chaingun: one of four, never the same twice running; and once it stops, its echo
  round(level, side, far, seat) {
    const v = chainOf(), t = this.ctx.currentTime, g = this.guns.get(seat) ?? { last: -9, k: 0, n: 0, loop: null };
    this.guns.set(seat, g);
    (g.last = t), (g.side = side), (g.far = far), (g.level = level), g.n++;
    if (v === 'c') {
      // (C: a real gatling's roar going round for as long as the trigger's held, instead of rounds one at a time)
      if (!g.loop) { const src = this.ctx.createBufferSource(), to = this.way(0, side, far); (src.buffer = this.take('gatling')), (src.loop = true), src.connect(to.g), src.start(t, Math.random() * 3); to.g.gain.setTargetAtTime(level * 1.7, t, 0.01); g.loop = { src, to }; }
      else g.loop.to.g.gain.setTargetAtTime(level * 1.7, t, 0.02), g.loop.to.p && g.loop.to.p.pan.setTargetAtTime(side, t, 0.05);
    } else {
      g.k = (g.k + 1 + Math.floor(Math.random() * (this.takes('chain ' + v) - 1))) % this.takes('chain ' + v);
      this.play(this.take('chain ' + v, g.k), level * 0.9, 0.97 + Math.random() * 0.06, side, far);
    }
    // (now and then, a case hitting the floor)
    if (g.n % 4 === 0 && far < 30) this.play(this.take('casing', Math.floor(Math.random() * this.takes('casing'))), level * 0.5, 0.9 + Math.random() * 0.3, side, far);
  }
  tails() {
    const t = this.ctx.currentTime;
    for (const g of this.guns.values()) {
      if (g.last < 0 || t - g.last < 0.11) continue;
      g.last = -9;
      if (g.loop) { const { src, to } = g.loop; to.g.gain.setTargetAtTime(0, t, 0.03), src.stop(t + 0.3), (src.onended = () => to.off()), (g.loop = null); }
      this.play(this.take('chain tail ' + (chainOf() === 'b' ? 'b' : 'a')), g.level * 0.8, 1, g.side, g.far);
    }
  }
  roar(seat, level = 1, side = 0, far = 0) {
    this.roaring.set(seat, this.ctx.currentTime + THROATS[seat].long * 0.8);
    if (!has('roar ' + seat)) return this.old.roar(seat, level, side, far);
    return this.play(this.take('roar ' + seat, roarOf(seat)), level, 1, side, far);
  }
  // (the wind knocked out of it: a bit of its own voice, higher)
  grunt(seat, level, side, far) {
    if (!has('roar ' + seat)) return this.old.grunt(seat, level, side, far);
    this.play(this.take('roar ' + seat, roarOf(seat)), level, 1.2, side, far, THROATS[seat].long * 0.3, 0.3);
  }

  // (till the pack's here, the old one; and then it's swapped for the recorded one as it goes)
  engine(seat) {
    const name = engineOf(seat);
    if (!name) return this.old.engine(seat);
    if (has(name)) return this.recorded(seat, name);
    let now = this.old.engine(seat), swapped = false;
    const E = now.E;
    return { E, set: (q) => { if (!swapped && has(name)) { now.stop(); (now = this.recorded(seat, name)), Object.assign(now.E, E), (swapped = true); } now.set(q); Object.assign(E, now.E); }, stop: () => now.stop() };
  }
  recorded(seat, name) {
    const { ctx } = this, to = this.way(0), t0 = ctx.currentTime, E = { rev: 0, gear: 0, cut: 0, load: 0 }, rev = info(name).rev, alive = info(name).alive;
    // (the engine goes through a tone of its own: brighter pulling, duller coasting)
    const tone = ctx.createBiquadFilter(), body = ctx.createGain();
    (tone.type = 'lowpass'), (tone.Q.value = 0.7), (tone.frequency.value = 2000), body.connect(tone).connect(to.g);
    const loop = (buf, into, at = Math.random()) => { const src = ctx.createBufferSource(), g = ctx.createGain(); (src.buffer = buf), (src.loop = true), (g.gain.value = 0), src.connect(g).connect(into), src.start(t0, at * buf.duration); return { src, g }; };
    const motors = rev.map((_, k) => loop(this.take(name, k), body));
    const breath = alive && has('breath 0') ? loop(this.take('breath 0'), body) : null;
    const tracks = loop(this.take('tracks', REX.tracks), to.g), skid = loop(this.take('skid'), to.g), whirr = loop(this.take('whirr'), to.g);
    const all = [...motors, breath, tracks, skid, whirr].filter(Boolean);
    const move = (p, v, k) => p.setTargetAtTime(v, ctx.currentTime, k);
    let born = 0, gone = false, stopping = 0;
    return {
      E,
      // (hush: 'engine' to hear the rest without it, for scripts/test-voices.mjs) speed: m/s; most: as fast as it goes; push: the throttle, 0 to 1; air: nothing under it; drift: m/s sideways; spin: its guns going round, 0 to 1; level, side, far: where it is
      set: ({ dt, speed, most, push, air, drift, brake, spin, level, side = 0, far = 0, hush }) => {
        if (gone) return;
        born += dt;
        const v = Math.abs(speed), s = v / most;
        E.cut -= dt;
        if (!air && s / GEARS[E.gear] > 0.96 && E.gear < 3 && E.cut < -0.3) E.gear++, (E.cut = 0.18), this.play(this.take('shift', E.gear % 2), 0.6 * level, 0.95 + 0.1 * Math.random(), side, far);
        else if (E.gear && s / GEARS[E.gear] < (E.gear === 1 ? 0.34 : 0.5)) E.gear--;
        // (up against nothing it screams; held on the brake it strains; and it starts up with a cough)
        const want = born < 0.6 ? 0.35 * Math.sin((born / 0.6) * Math.PI) : air ? 0.3 + 0.7 * push : Math.max(0.04 + 0.92 * (s / GEARS[E.gear]) * (0.75 + 0.25 * E.gear / 3), brake ? 0.5 * push : 0.3 * push * (1 - Math.min(1, s * 6)));
        E.rev += (clamp(want) - E.rev) * Math.min(1, dt * (want > E.rev ? (air ? 8 : 5) : 3.5));
        E.load += ((E.cut > 0 ? 0 : push) - E.load) * Math.min(1, dt * 8);
        // each loop's at its own speed at its own place on the way up; between two, it's both, each repitched to meet
        const R = E.rev;
        motors.forEach(({ src, g }, k) => {
          const d = R - rev[k], w = Math.cos(clamp(Math.abs(d) / 0.34) * Math.PI / 2);
          move(src.playbackRate, clamp(2 ** (d * 1.25), 0.72, 1.45), 0.05), move(g.gain, hush === 'engine' ? 0 : w * (0.7 + 0.3 * E.load), 0.05);
        });
        if (breath) move(breath.g.gain, hush === 'engine' ? 0 : 0.15 + 0.55 * E.load * (0.3 + 0.7 * R), 0.08), move(breath.src.playbackRate, 0.85 + 0.35 * R, 0.1);
        move(tone.frequency, 900 + 2600 * E.load * (0.5 + 0.5 * R) + 1600 * R, 0.06);
        move(tracks.g.gain, air ? 0 : 0.9 * soft(v, 0.3, 8), 0.06), move(tracks.src.playbackRate, clamp(0.45 + v / 14, 0.45, 2), 0.06);
        move(skid.g.gain, air ? 0 : 1.1 * soft(drift + (brake ? v * 0.25 : 0), 2.5, 12), 0.05), move(skid.src.playbackRate, 0.8 + 0.4 * clamp(v / 25), 0.1);
        move(whirr.g.gain, 0.8 * spin * spin, 0.04), move(whirr.src.playbackRate, 0.5 + 0.9 * spin, 0.05);
        // (coming to a stop: the air out of its brakes)
        if (stopping > 6 && v < 0.8 && !push) this.play(this.take('air'), 0.5 * level, 0.9 + 0.2 * Math.random(), side, far), (stopping = 0);
        stopping = v > 6 ? v : push ? 0 : stopping;
        const quiet = (this.roaring.get(seat) ?? 0) > ctx.currentTime ? 0.5 : 1;
        move(to.g.gain, 0.75 * level * quiet, 0.06), to.p && move(to.p.pan, side, 0.08), move(to.f.frequency, clamp(18000 * Math.exp(-far / 70), 500, 18000), 0.1);
      },
      stop() {
        if (gone) return;
        gone = true;
        move(to.g.gain, 0, 0.12);
        for (const { src } of all) src.stop(ctx.currentTime + 0.7);
        all[0].src.onended = () => (to.off(), tone.disconnect(), body.disconnect());
      },
    };
  }
}
