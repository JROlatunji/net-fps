// What Ghrill's choir sings, in level 3's last fight (concert.js is who, and when, and what comes out of them). The music drops out as the magnet goes in, and comes back in on the first beat of the breakdown with them on it, so from there on
// they're on the same beat and the same chords as his Hard-Wired Pursuit: F minor, down through C and B flat, and A flat every fourth bar. Every one of them's got a note of the chord, and holds it; and it opens right up, from an “oo” to an “ah”,
// just as it's sent at you. Kill one and that's one note fewer. No recordings: it's made here. How it sounds is Claude's, NOT approved.
import { PARTS } from './concert.js';
import { dropIn } from './levelsong.js';

const BAR = 2;
const CHORDS = { f: [53, 60, 65, 68, 72, 77], c: [55, 60, 63, 67, 72, 75], b: [53, 58, 65, 70, 73, 77], a: [51, 56, 63, 68, 72, 75] }; // (midi)
const SONG = 'ffcaffbaffcaffba'; // a bar each: the breakdown's sixteen
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
const AH = [[720, 7, 1], [1180, 9, 0.62], [2700, 10, 0.3]];
const OO = [[330, 5, 1], [780, 8, 0.3], [2300, 9, 0.05]];

export class ChoirSong {
  constructor(game) {
    Object.assign(this, { game, zero: null, voices: new Map() });
  }
  get ctx() { const c = this.game.sound?.ctx; return c?.state === 'running' ? c : null; }
  // Two mouths, one open and one not, and a big room
  room() {
    const { ctx } = this;
    if (this.with === ctx) return;
    this.with = ctx;
    const gain = (v, to) => { const g = ctx.createGain(); (g.gain.value = v), to && g.connect(to); return g; };
    this.out = gain(0.48 * (this.game.sound.level ?? 1), this.game.sound.bed ?? ctx.destination);
    const wet = gain(0.5, this.out);
    for (const [t, back] of [[0.113, 0.62], [0.171, 0.58], [0.263, 0.5]]) { const [d, f, g] = [ctx.createDelay(1), ctx.createBiquadFilter(), gain(back)]; (d.delayTime.value = t), (f.type = 'lowpass'), (f.frequency.value = 2400), wet.connect(d), d.connect(f), f.connect(g), g.connect(d), f.connect(gain(0.5, this.out)); }
    const mouth = (list, loud) => { const into = gain(loud); for (const [f, q, k] of list) { const b = ctx.createBiquadFilter(); (b.type = 'bandpass'), (b.frequency.value = f), (b.Q.value = q), into.connect(b), b.connect(gain(k * q * 0.32, this.out)), b.connect(gain(k * q * 0.12, wet)); } return into; };
    (this.ah = mouth(AH, 1)), (this.oo = mouth(OO, 1));
  }
  // One of them, for a bar from `at`. hits: [s into it, s long] it opens up
  sing(id, note, at, hits, long = BAR, swell = false) {
    const { ctx } = this;
    const [end, on] = [at + long + 0.25, []];
    const all = ctx.createGain();
    const [oo, ah] = [ctx.createGain(), ctx.createGain()];
    all.connect(oo), all.connect(ah), oo.connect(this.oo), ah.connect(this.ah);
    const shake = ctx.createOscillator(), by = ctx.createGain();
    (shake.frequency.value = 5.2 + (id % 5) * 0.13), by.gain.setValueAtTime(0, at), by.gain.linearRampToValueAtTime(14, at + 0.7), shake.connect(by), on.push(shake);
    for (const [k, off] of [[1, -7], [1, 6], [0.5, 2]]) { const o = ctx.createOscillator(); (o.type = 'sawtooth'), o.frequency.setValueAtTime(hz(note) * k * 0.985, at), o.frequency.exponentialRampToValueAtTime(hz(note) * k, at + 0.09), o.detune.setValueAtTime(off, at), by.connect(o.detune), o.connect(all), on.push(o); }
    const loud = 0.16;
    all.gain.setValueAtTime(0.0001, at), all.gain.linearRampToValueAtTime(loud, at + (swell ? long * 0.95 : 0.1)), all.gain.setValueAtTime(loud, at + long - 0.05), all.gain.linearRampToValueAtTime(0, end);
    oo.gain.setValueAtTime(0.5, at), ah.gain.setValueAtTime(0.0001, at);
    for (const [t, l] of hits) {
      const a = at + t;
      ah.gain.setValueAtTime(0.02, a - 0.02 > at ? a - 0.02 : at), ah.gain.linearRampToValueAtTime(1.5, a + 0.03), ah.gain.exponentialRampToValueAtTime(0.75, a + 0.16), ah.gain.exponentialRampToValueAtTime(0.02, a + l);
    }
    if (swell) ah.gain.setValueAtTime(0.02, at + long * 0.4), ah.gain.exponentialRampToValueAtTime(0.9, at + long);
    for (const o of on) o.start(at), o.stop(end + 0.05);
    on[1].onended = () => (all.disconnect(), oo.disconnect(), ah.disconnect(), by.disconnect());
    const v = this.voices.get(id) ?? [];
    this.voices.set(id, [...v.filter((q) => q.end > ctx.currentTime), { all, end }]);
  }
  // concert.js: the music's about to drop out, and come back in, in t s
  overture(t) {
    const { ctx } = this;
    if (!ctx) return;
    this.hush(), this.room();
    this.zero = ctx.currentTime + t;
    dropIn(this.game.sound, this.zero);
  }
  // A bar of it, a bar ahead. b: which; s: who's there, [id, stall]; of: how many places there are
  phrase({ b, s, of }) {
    const { ctx } = this;
    if (!ctx) return;
    this.room();
    const soon = ctx.currentTime + BAR;
    // (you've only just got here: in on the next bar)
    if (this.zero === null || Math.abs(this.zero + b * BAR - soon) > 0.45) (this.zero = soon - b * BAR), dropIn(this.game.sound, soon, (b % 16) * BAR);
    const at = Math.max(this.zero + b * BAR, ctx.currentTime + 0.03);
    const chord = CHORDS[SONG[((b % 16) + 16) % 16]];
    const long = [0.8, 0.8, 0.42, 1.75][b % 4];
    for (const [id, stall] of s) {
      const note = chord[Math.min(5, Math.floor((stall * 6) / Math.max(1, of)))];
      if (b === 0) this.sing(id, note, Math.max(ctx.currentTime + 0.03, at - BAR), [], BAR, true);
      this.sing(id, note, at, Array.from({ length: 8 }, (_, e) => e).filter((e) => PARTS[b % 4](stall, of, e)).map((e) => [(e * BAR) / 8, long]));
    }
  }
  // One of them's stopped
  quiet(id) {
    const { ctx } = this;
    for (const v of this.voices.get(id) ?? []) if (ctx) v.all.gain.cancelScheduledValues(ctx.currentTime), v.all.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
    this.voices.delete(id);
  }
  hush() {
    for (const id of [...this.voices.keys()]) this.quiet(id);
    this.zero = null;
  }
}
