// THE OLD ONES, worked out from nothing: what the dinotanks that have no recordings yet still sound like (js/tank-sound.js falls back on these). Going once all eight are done.
// What the dinotanks sound like, made from nothing (the Groom, Jan 2: “improve the roar and make it unique per dinosaur”): a throat for each of the eight, an engine each, and their belts, skids
// and guns. Every one's a list of samples, worked out once; no files, no clock, nothing of the browser's, so scripts/test-voices.mjs can listen to them. tank-sound.js plays them.
export const RATE = 24000;
const TAU = Math.PI * 2;
// (they take a while, so each of them's done a bit at a time: these stop for breath every so often. run() does one all at once)
export const run = (it) => { let q = it.next(); while (!q.done) q = it.next(); return q.value; };
const BREATH = 1500; // samples
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const dice = (seed) => { let s = (seed * 7919 + 13) % 2147483647; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
// [[when, how much], ...]: eased from one to the next
const line = (pts) => (t) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const k = (t - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0] || 1); return pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k * k * (3 - 2 * k); }
  return pts.at(-1)[1];
};
const as = (v) => (typeof v === 'number' ? () => v : line(v));
// A filter that can be moved while it's going (the trapezoidal sort, which doesn't blow up when it is)
class Filter {
  constructor(hz, q) { (this.a = this.b = 0), this.at(hz, q); }
  at(hz, q) { const g = Math.tan(Math.PI * clamp(hz / RATE, 0.0005, 0.45)); (this.k = 1 / q), (this.g1 = 1 / (1 + g * (g + this.k))), (this.g2 = g * this.g1), (this.g3 = g * this.g2); return this; }
  run(x) { const v3 = x - this.b, v1 = this.g1 * this.a + this.g2 * v3, v2 = this.b + this.g2 * this.a + this.g3 * v3; (this.a = 2 * v1 - this.a), (this.b = 2 * v2 - this.b), (this.low = v2), (this.band = v1 * this.k), (this.high = x - this.k * v1 - v2); return this; }
}
// as loud as each other: to the same loudness over the loudest of it, and never over the top
// (and a good part of what's under about 200 Hz comes off first: a phone can't play it, and it only takes up room)
const lift = (pcm, cut, round = 1) => { const a = new Filter(190, 0.6), n = pcm.length, out = new Float32Array(n); for (let p = 0; p < round; p++) for (let i = 0; i < n; i++) out[i] = pcm[i] - cut * a.run(pcm[i]).low; return out; };
export function level(was, want = 0.2, cut = 0.72) {
  const pcm = lift(was, cut);
  const n = Math.floor(RATE * 0.05), loud = [];
  let low = 0;
  for (let i = 0; i < pcm.length; i++) (low += (pcm[i] - low) * 0.004), (pcm[i] -= low);
  for (let i = 0; i + n <= pcm.length; i += n) { let e = 0; for (let j = i; j < i + n; j++) e += pcm[j] ** 2; loud.push(e / n); }
  loud.sort((a, b) => b - a);
  const top = loud.slice(0, Math.max(1, Math.ceil(loud.length * 0.4))), rms = Math.sqrt(top.reduce((a, b) => a + b, 0) / top.length) || 1;
  for (let i = 0; i < pcm.length; i++) { const v = (pcm[i] * want) / rms, a = Math.abs(v); pcm[i] = a < 0.6 ? v : Math.sign(v) * (0.6 + 0.36 * Math.tanh((a - 0.6) / 0.36)); }
  return pcm;
}

// --- Throats ---
// A throat: folds that slap shut `f0` times a second (never quite evenly: jitter, and every other one weaker: sub), a growl over the top of that, breath through it, and a mouth, whose shape
// (its formants: [how high, how narrow, how loud]) goes as it opens. drive: how hard it's being pushed
function* throat(out, s, seed) {
  const rnd = dice(seed), { at = 0, long, gain = 1 } = s;
  const [f0, amp, breath, jitter, sub, rough, growl, deep, drive, vib] = ['f0', 'amp', 'breath', 'jitter', 'sub', 'rough', 'growl', 'deep', 'drive', 'vib'].map((k) => as(s[k] ?? 0));
  const mouth = s.mouth.map(([hz, q, g]) => ({ hz: as(hz), q, g, f: new Filter(300, q), n: new Filter(300, q) })), chest = new Filter(s.chest ?? 160, 0.8), lips = new Filter(s.lips ?? 7000, 0.7);
  let phase = 0, turn = 0, wob = 0, hit = 1, gp = 0, gr = 0;
  for (let i = Math.floor(at * RATE), t = 0; t < long && i < out.length; i++, t += 1 / RATE) {
    if (i % BREATH === 0) yield;
    wob += (rnd() * 2 - 1 - wob) * 0.004;
    const hz = f0(t) * (1 + jitter(t) * wob * 9 + vib(t) * Math.sin(TAU * (s.vibs ?? 6) * t));
    phase += hz / RATE;
    if (phase >= 1) (phase -= 1), turn++, (hit = (1 - rough(t) * rnd()) * (turn % 2 ? 1 - sub(t) : 1));
    // (open, and then shut with a snap)
    const open = s.open ?? 0.6, p = phase < open ? 0.5 - 0.5 * Math.cos((Math.PI * phase) / open) : Math.exp(-(phase - open) * 26);
    gp += growl(t) / RATE, (gr += ((gp % 1 < 0.5 ? 1 : 1 - deep(t)) - gr) * 0.02);
    const noise = rnd() * 2 - 1, src = (p * 2 - 0.9) * hit, air = noise * breath(t) * (0.35 + 0.65 * p);
    if (!(i & 15)) for (const m of mouth) { const h = m.hz(t); m.f.at(h, m.q), m.n.at(h, m.q * 0.6); }
    let y = chest.run(src).low * (s.chested ?? 0.5);
    for (const m of mouth) y += m.g * (m.f.run(src).band * 2.2 + m.n.run(air).band * 2.6);
    const d = 1 + drive(t) * 5;
    out[i] += gain * amp(t) * gr * lips.run(Math.tanh(y * d) / Math.sqrt(d)).low;
  }
}
// A big space round it
function hall(pcm, wet, size = 1) {
  const taps = [0.0411, 0.0537, 0.0673, 0.0797].map((s) => ({ b: new Float32Array(Math.floor(s * size * RATE)), i: 0, l: 0 }));
  for (let i = 0; i < pcm.length; i++) { let y = 0; for (const t of taps) { const v = t.b[t.i]; (t.l += (v - t.l) * 0.32), (t.b[t.i] = pcm[i] + t.l * 0.74), (t.i = (t.i + 1) % t.b.length), (y += v); } pcm[i] += y * 0.25 * wet; }
  return pcm;
}

// The eight, by seat. What they're each after:
export const THROATS = [
  // T. rex: the deepest. A breath in, and then a great ragged bellow with an elephant somewhere at the back of it, falling away into a rattle
  { name: 'Tyrannosaurus', long: 2.5, wet: 0.5, amp: [[0, 0], [0.14, 0.3], [0.3, 1], [1.3, 0.95], [1.9, 0.5], [2.5, 0]], parts: [
    { long: 2.5, f0: [[0, 42], [0.3, 78], [1.1, 66], [2.5, 34]], amp: [[0, 0], [0.12, 0.35], [0.3, 1], [1.4, 0.95], [2, 0.5], [2.5, 0]], jitter: 0.05, sub: 0.55, rough: 0.5, growl: [[0, 30], [0.6, 24], [2.5, 13]], deep: [[0, 0.5], [0.5, 0.35], [2.2, 0.9]], breath: [[0, 1], [0.3, 0.6], [2.5, 1]], drive: 0.9, chest: 120, chested: 0.9, lips: 5200,
      mouth: [[[[0, 190], [0.35, 420], [1.4, 360], [2.5, 170]], 3, 1], [[[0, 500], [0.35, 980], [1.4, 820], [2.5, 420]], 4, 0.8], [[[0, 1500], [0.4, 2300], [2.5, 1300]], 5, 0.35]] },
    { at: 0.24, long: 1.5, gain: 0.5, f0: [[0, 210], [0.2, 330], [0.9, 300], [1.5, 170]], amp: [[0, 0], [0.12, 1], [0.8, 0.8], [1.5, 0]], jitter: 0.09, sub: 0.3, rough: 0.6, growl: 31, deep: 0.5, breath: 0.5, drive: 1, chested: 0, mouth: [[[[0, 600], [0.3, 1150], [1.5, 700]], 4, 1], [[[0, 1700], [0.3, 2500], [1.5, 1500]], 6, 0.5]] },
  ] },
  // Triceratops: a bull. Two snorts through its nose, and a bellow
  { name: 'Triceratops', long: 2.1, wet: 0.35, amp: [[0, 0], [0.05, 0.5], [0.2, 0], [0.28, 0], [0.33, 0.6], [0.5, 0.05], [0.75, 1], [1.5, 0.8], [2.1, 0]], parts: [
    ...[0, 0.28].map((at) => ({ at, long: 0.22, gain: 0.8, f0: 64, amp: [[0, 0], [0.03, 1], [0.1, 0.6], [0.22, 0]], rough: 0.8, breath: 3, drive: 0.5, chested: 0.3, mouth: [[[[0, 700], [0.22, 420]], 2, 1], [[[0, 1900], [0.22, 1200]], 2, 0.8]] })),
    { at: 0.52, long: 1.58, f0: [[0, 86], [0.25, 128], [0.9, 120], [1.58, 74]], amp: [[0, 0], [0.16, 1], [0.95, 0.85], [1.58, 0]], jitter: 0.025, sub: 0.18, rough: 0.2, growl: 19, deep: 0.16, breath: 0.25, drive: 0.55, open: 0.72, chest: 200, chested: 0.9, lips: 3000, mouth: [[[[0, 260], [0.3, 520], [1.58, 280]], 5, 1.1], [[[0, 800], [0.3, 900], [1.58, 700]], 7, 0.7], [2400, 8, 0.2]] },
  ] },
  // Brachiosaurus: a song, more than a roar. One long note that slides up, hangs there, and comes down, like something very big under the sea
  { name: 'Brachiosaurus', long: 3.2, wet: 0.9, size: 1.5, amp: [[0, 0], [0.5, 0.8], [1.3, 1], [2.2, 0.8], [3.2, 0]], parts: [
    { long: 3.2, f0: [[0, 118], [0.7, 176], [1.2, 262], [1.9, 248], [2.5, 168], [3.2, 104]], amp: [[0, 0], [0.5, 0.8], [1.2, 1], [2.2, 0.75], [3.2, 0]], jitter: 0.006, rough: 0.05, vib: [[0, 0], [1.2, 0.012], [2.4, 0.022]], vibs: 5.2, breath: 0.12, drive: 0.12, open: 0.9, growl: 1, deep: 0, chested: 0.35, lips: 2400, mouth: [[[[0, 240], [1.2, 560], [3.2, 220]], 4, 1.2], [[[0, 620], [1.2, 1150], [3.2, 560]], 7, 0.4]] },
    { long: 3, gain: 0.6, f0: [[0, 59], [0.7, 88], [1.2, 131], [1.9, 124], [3, 52]], amp: [[0, 0], [0.6, 1], [2, 0.9], [3, 0]], jitter: 0.01, breath: 0.1, drive: 0.25, open: 0.85, growl: 1, deep: 0, chest: 150, chested: 1.3, lips: 900, mouth: [[300, 3, 0.6]] },
  ] },
  // Spinosaurus: a crocodile. It starts as a rattle so low you can count it, and tears open into a rasp
  { name: 'Spinosaurus', long: 2.3, wet: 0.45, amp: [[0, 0], [0.15, 0.35], [0.9, 0.45], [1.1, 1], [1.7, 0.9], [2.3, 0]], parts: [
    { long: 1.25, gain: 1.1, f0: [[0, 21], [0.9, 30], [1.25, 52]], amp: [[0, 0], [0.12, 1], [1, 1], [1.25, 0]], jitter: 0.03, rough: 0.35, open: 0.25, breath: 0.5, drive: 0.7, growl: 1, deep: 0, chested: 1.2, chest: 190, mouth: [[[[0, 260], [1.25, 420]], 4, 1], [[[0, 760], [1.25, 1000]], 5, 1.1], [1900, 5, 0.5]] },
    { at: 0.95, long: 1.35, f0: [[0, 120], [0.2, 196], [0.7, 176], [1.35, 92]], amp: [[0, 0], [0.1, 1], [0.75, 0.9], [1.35, 0]], jitter: 0.14, sub: 0.7, rough: 0.85, growl: 46, deep: 0.55, breath: 1.5, drive: 1.3, chested: 0.3, lips: 6500, mouth: [[[[0, 520], [0.2, 900], [1.35, 480]], 4, 1], [[[0, 1400], [0.2, 2100], [1.35, 1300]], 5, 0.9], [3300, 5, 0.6]] },
  ] },
  // Ankylosaurus: never opens its mouth for it. Three great grunts, each bigger than the last
  { name: 'Ankylosaurus', long: 1.95, wet: 0.25, cut: 0.9, amp: [[0, 0], [0.05, 0.7], [0.26, 0], [0.45, 0], [0.5, 0.8], [0.76, 0], [0.98, 0], [1.06, 1], [1.5, 0.8], [1.95, 0]], parts:
    [[0, 0.3, 0.75, 74], [0.45, 0.34, 0.85, 70], [0.98, 0.95, 1.1, 66]].map(([at, long, gain, hz]) => ({ at, long, gain, f0: [[0, hz * 1.25], [long * 0.3, hz], [long, hz * 0.62]], amp: [[0, 0], [0.04, 1], [long * 0.55, 0.8], [long, 0]], jitter: 0.03, sub: 0.35, rough: 0.35, growl: 27, deep: 0.3, breath: 0.35, drive: 0.6, open: 0.5, chest: 210, chested: 1, lips: 1150, mouth: [[[[0, 380], [long, 260]], 3, 1.2], [[[0, 760], [long, 540]], 4, 1.1]] })) },
  // Stegosaurus: a bray. In and out, in and out, up and down, and it cracks
  { name: 'Stegosaurus', long: 2.2, wet: 0.35, amp: [[0, 0], [0.1, 0.8], [0.4, 0.2], [0.55, 1], [0.9, 0.3], [1.05, 1], [1.6, 0.8], [2.2, 0]], parts:
    [[0, 0.44, 0.7, 150, 262], [0.46, 0.5, 0.9, 168, 330], [0.98, 1.2, 1, 180, 356]].flatMap(([at, long, gain, lo, hi]) => [
      { at, long, gain, f0: [[0, lo], [long * 0.28, hi], [long * 0.6, hi * 0.82], [long, lo * 0.7]], amp: [[0, 0], [0.06, 1], [long * 0.6, 0.8], [long, 0]], jitter: 0.03, vib: 0.035, vibs: 11, sub: [[0, 0], [long * 0.45, 0.1], [long, 0.7]], rough: 0.3, breath: 0.5, drive: 0.6, open: 0.55, growl: 1, deep: 0, chested: 0.25, mouth: [[[[0, 480], [long * 0.3, 880], [long, 520]], 5, 1.1], [[[0, 1300], [long * 0.3, 1650], [long, 1200]], 7, 0.8], [2900, 8, 0.35]] },
    ]) },
  // Dilophosaurus: the smallest, and the nastiest. A rattle of little hoots, and then it screams, and the frill hisses
  { name: 'Dilophosaurus', long: 1.9, wet: 0.3, amp: [[0, 0], [0.04, 0.4], [0.6, 0.4], [0.72, 1], [1.25, 0.9], [1.9, 0.15]], parts: [
    ...[0, 0.1, 0.19, 0.27, 0.34, 0.41, 0.47, 0.53].map((at, i) => ({ at, long: 0.085, gain: 0.45 + i * 0.05, f0: [[0, 430 + i * 34], [0.04, 620 + i * 40], [0.085, 400 + i * 30]], amp: [[0, 0], [0.02, 1], [0.085, 0]], breath: 0.3, drive: 0.2, open: 0.8, growl: 1, deep: 0, chested: 0, mouth: [[900, 3, 1], [2100, 5, 0.5]] })),
    { at: 0.64, long: 0.95, f0: [[0, 560], [0.12, 1020], [0.5, 930], [0.95, 480]], amp: [[0, 0], [0.05, 1], [0.6, 0.85], [0.95, 0]], jitter: 0.12, sub: 0.4, rough: 0.6, growl: 58, deep: 0.45, breath: 1.2, drive: 1, open: 0.5, chested: 0, lips: 9000, mouth: [[[[0, 1100], [0.15, 1700], [0.95, 1000]], 4, 1], [[[0, 2700], [0.15, 3500], [0.95, 2400]], 5, 0.9]] },
    { at: 0.9, long: 1, gain: 0.55, f0: 40, amp: [[0, 0], [0.25, 1], [1, 0]], breath: 4, rough: 0.9, growl: 27, deep: 0.8, chested: 0, lips: 10500, mouth: [[5200, 1.5, 1], [7600, 2, 0.8]] },
  ] },
  // Parasaurolophus: the crest's a trombone. Two notes, blown, and the second one bends
  { name: 'Parasaurolophus', long: 2.6, wet: 0.7, size: 1.25, amp: [[0, 0], [0.12, 0.9], [0.7, 0.6], [0.82, 0.3], [0.95, 1], [1.9, 0.9], [2.6, 0]], parts: [
    ...[[0, 0.85, 98, 98, 0.85], [0.8, 1.8, 147, 110, 1]].map(([at, long, a, b, gain]) => ({ at, long, gain, f0: [[0, a * 0.9], [0.1, a], [long * 0.55, a], [long, b * 0.86]], amp: [[0, 0], [0.09, 0.8], [long * 0.4, 1], [long * 0.75, 0.75], [long, 0]], jitter: 0.008, rough: 0.06, vib: [[0, 0], [long, 0.014]], vibs: 5.6, breath: 0.16, drive: [[0, 0.25], [long * 0.4, 0.75], [long, 0.2]], open: 0.34, growl: 1, deep: 0, chested: 0.3, chest: 240, lips: 4200,
      mouth: [[a * 2, 9, 0.7], [a * 4, 11, 0.9], [[[0, 600], [long * 0.4, 1250], [long, 560]], 3, 1], [[[0, 1500], [long * 0.4, 2600], [long, 1300]], 4, 0.45]] })),
  ] },
];
const mouths = THROATS.map((v) => line(v.amp));
// How far open its mouth is, t seconds in: 0 to 1
export const gape = (seat, t) => (t >= 0 && t < THROATS[seat].long ? mouths[seat](t) : 0);
export function* voice(seat) {
  const v = THROATS[seat], out = new Float32Array(Math.floor((v.long + 0.9 * v.wet + 0.15) * RATE));
  for (const [i, p] of v.parts.entries()) yield* throat(out, { growl: 1, ...p }, seat * 31 + i + 1);
  yield;
  hall(out, v.wet, v.size);
  yield;
  const end = out.length, off = Math.floor(0.15 * RATE);
  for (let i = 0; i < off; i++) out[end - 1 - i] *= i / off;
  return level(out, 0.24, v.cut ?? 0.78);
}

// how much of it a phone would play
export const small = (p) => { let a = 0, b = 0, e = 0; const k = 1 - Math.exp((-TAU * 250) / RATE); for (const v of p) (a += (v - a) * k), (b += (v - a - b) * k), (e += (v - a - b) ** 2); return Math.sqrt(e / p.length); };

// --- Engines ---
// By seat: how many cylinders, how low it runs, how uneven it is, how bright, and where it rings
export const ENGINES = [
  { cyl: 8, pitch: 0.84, rough: 0.5, bright: 0.5, ring: [88, 205, 520] }, { cyl: 6, pitch: 0.98, rough: 0.35, bright: 0.45, ring: [110, 260, 640] },
  { cyl: 12, pitch: 0.7, rough: 0.16, bright: 0.25, ring: [66, 150, 360] }, { cyl: 8, pitch: 0.94, rough: 0.72, bright: 0.66, ring: [96, 240, 760] },
  { cyl: 6, pitch: 0.74, rough: 0.6, bright: 0.28, ring: [72, 170, 420] }, { cyl: 6, pitch: 1.04, rough: 0.3, bright: 0.55, ring: [120, 310, 820] },
  { cyl: 4, pitch: 1.3, rough: 0.5, bright: 0.85, ring: [150, 420, 1250] }, { cyl: 5, pitch: 1.16, rough: 0.22, bright: 0.6, ring: [132, 350, 980] },
];
// (round and round with no join: the filters have been once round it already before it's kept)
function* round_(n, make) { const out = new Float32Array(n); for (let pass = 0; pass < 2; pass++) for (let i = 0; i < n; i++) { if (i % BREATH === 0) yield; out[i] = make(i); } return out; }
// hard: 0 ticking over, 1 flat out. Gives a loop, and how many times a second it fires in it
export function* motor(seat, hard) {
  const e = ENGINES[seat], rnd = dice(seat * 17 + hard * 5 + 3), fires = (hard ? 92 : 30) * e.pitch, turns = Math.max(3, Math.round((fires * (hard ? 0.8 : 1)) / e.cyl)), n = Math.round((turns * e.cyl * RATE) / fires), gap = n / (turns * e.cyl);
  const each = Array.from({ length: e.cyl }, () => 1 - e.rough * rnd() * 0.8), pops = Array.from({ length: turns * e.cyl }, (_, i) => ({ at: (i + (rnd() - 0.5) * 0.16 * e.rough) * gap, g: each[i % e.cyl] * (1 - 0.3 * e.rough * rnd()) }));
  const noise = Float32Array.from({ length: n }, () => rnd() * 2 - 1), ring = e.ring.map((hz, i) => new Filter(hz * (hard ? 1.25 : 1), [3.2, 3.6, 3][i])), top = new Filter(hard ? 2600 + 3200 * e.bright : 900 + 900 * e.bright, 0.7), body = new Filter(hard ? 190 : 120, 0.9);
  const out = yield* round_(n, (i) => {
    let x = 0;
    for (const k of [0, 1, 2]) { const j = (Math.floor(i / gap) - k + pops.length * 2) % pops.length, d = ((i - pops[j].at) % n + n) % n / RATE; if (d < 0.05) x += pops[j].g * (Math.exp(-d * (hard ? 420 : 240)) * (1 + 0.9 * noise[i]) - 0.5 * Math.exp(-d * 90) * Math.sin(TAU * 70 * d)); }
    let y = body.run(x).low * 1.4;
    ring.forEach((f, k) => (y += f.run(x).band * [1.3, 1.7, 1 + 1.4 * e.bright][k]));
    return top.run(Math.tanh(y * (hard ? 3.4 : 2.2)) + (hard ? 0.05 * noise[i] * e.bright : 0)).low;
  });
  // (all of them as loud as each other out of a phone: by what's over about 250 Hz)
  let p = trim(lift(out, 0.88, 2), 0.22);
  for (let i = 0; i < 4; i++) { const k = 0.072 / small(p); p = trim(p, Math.min(0.34, Math.sqrt(p.reduce((a, v) => a + v * v, 0) / p.length) * 1.06 * k)); }
  return { pcm: p, fires };
}
// (the same loudness, and nothing at the join)
function trim(pcm, want) { let m = 0, e = 0; for (const v of pcm) m += v; m /= pcm.length; for (let i = 0; i < pcm.length; i++) (pcm[i] -= m), (e += pcm[i] ** 2); const k = want / (Math.sqrt(e / pcm.length) || 1); for (let i = 0; i < pcm.length; i++) pcm[i] = Math.tanh(pcm[i] * k * 1.1) / 1.1; return pcm; }

// Belts, at 10 m/s: a clank for every shoe of it that comes down, and the whine of what's turning it
export function* belts() {
  const shoes = 22, n = RATE * 1.5, rnd = dice(91), hits = Array.from({ length: shoes }, (_, i) => ({ at: ((i + (rnd() - 0.5) * 0.18) * n) / shoes, g: 0.5 + 0.5 * rnd(), hz: 900 + 900 * rnd() })), noise = Float32Array.from({ length: n }, () => rnd() * 2 - 1), dull = new Filter(420, 1.2), soft = new Filter(5200, 0.7);
  return trim(yield* round_(n, (i) => {
    let y = 0;
    for (const h of hits) { const d = ((i - h.at) % n + n) % n / RATE; if (d < 0.09) y += h.g * (Math.exp(-d * 75) * (0.5 * Math.sin(TAU * h.hz * d) + 0.3 * Math.sin(TAU * h.hz * 2.76 * d)) + 1.1 * Math.exp(-d * 120) * noise[i]); }
    const t = i / RATE, whine = 0.1 * Math.sin(TAU * 292 * t) + 0.05 * Math.sin(TAU * 584 * t + 1) + 0.035 * Math.sin(TAU * 876 * t);
    return soft.run(y * 0.8 + whine * (1 + 0.3 * Math.sin(TAU * (shoes / 1.5) * t)) + dull.run(noise[i]).low * 0.5).low;
  }), 0.14);
}
// Sliding: shoes dragged sideways over a hard floor
export function* skid() {
  const n = RATE * 2, rnd = dice(57), noise = Float32Array.from({ length: n }, () => rnd() * 2 - 1), f = [[640, 7, 1], [1130, 11, 0.8], [1720, 14, 0.55]].map(([hz, q, g]) => [new Filter(hz, q), hz, q, g]), low = new Filter(300, 0.9);
  return trim(yield* round_(n, (i) => {
    const t = i / RATE, sway = 1 + 0.05 * Math.sin(TAU * 2 * t) + 0.035 * Math.sin(TAU * 5.5 * t + 1);
    let y = low.run(noise[i]).low * 1.3;
    for (const [q, hz, k, g] of f) { if (!(i & 15)) q.at(hz * sway, k); y += q.run(noise[i]).band * g * 3; }
    return y * (0.8 + 0.2 * Math.sin(TAU * 31 * t));
  }), 0.16);
}
// A gun going round
export function* whirr() {
  const n = RATE, rnd = dice(23), noise = Float32Array.from({ length: n }, () => rnd() * 2 - 1), f = new Filter(1500, 2);
  return trim(yield* round_(n, (i) => { const t = i / RATE; return 0.5 * Math.sin(TAU * 210 * t) + 0.3 * Math.sin(TAU * 420 * t + 0.5) + 0.22 * Math.sin(TAU * 1260 * t) * (0.6 + 0.4 * Math.sin(TAU * 30 * t)) + f.run(noise[i]).band * 0.8; }), 0.12);
}

// --- Guns, and what happens at the other end ---
const once = (long, fn, want, tail = 0) => { const n = Math.floor(long * RATE), out = new Float32Array(n); for (let i = 0; i < n; i++) out[i] = fn(i / RATE, i); if (tail) hall(out, tail); const off = Math.floor(0.02 * RATE); for (let i = 0; i < off; i++) out[n - 1 - i] *= i / off; return level(out, want); };
const slide = (from, to, fast) => (t) => TAU * (to * t + ((from - to) * (1 - Math.exp(-fast * t))) / fast);
export const SHOTS = {
  chain: () => { const r = dice(5), a = new Filter(2300, 1.1), b = new Filter(520, 2), p = slide(210, 58, 34); return once(0.3, (t) => { const n = r() * 2 - 1; return Math.tanh(2.4 * (Math.exp(-t * 62) * a.run(n).low * 1.5 + Math.exp(-t * 24) * b.run(n).band + 1.1 * Math.exp(-t * 26) * Math.sin(p(t)) + 0.16 * Math.exp(-t * 40) * Math.sin(TAU * 1840 * t))); }, 0.2, 0.25); },
  gauss: () => { const r = dice(8), f = new Filter(3000, 1.4), p = slide(1900, 90, 11), q = slide(150, 30, 9); return once(1.3, (t, i) => { const n = r() * 2 - 1; if (!(i & 15)) f.at(700 + 5200 * Math.exp(-t * 7), 1.6); return Math.tanh(2 * (Math.exp(-t * 130) * n * 1.6 + 1.3 * Math.exp(-t * 5.2) * Math.sin(q(t)) + 0.5 * Math.exp(-t * 6.5) * Math.sin(p(t) + 2.4 * Math.sin(p(t) * 1.5)) + 0.55 * Math.exp(-t * 5) * f.run(n).band * (r() < 0.2 ? 2 : 0.7))); }, 0.24, 0.5); },
  // (coming back up to full, just before it can go again)
  charge: () => { const p = (t) => TAU * (180 * t + 620 * t * t); return once(0.62, (t) => (t / 0.62) ** 1.6 * (0.6 * Math.sin(p(t)) + 0.3 * Math.sin(2 * p(t)) + 0.16 * Math.sin(5 * p(t))), 0.1); },
  rocket: () => { const r = dice(13), f = new Filter(900, 1.3), g = new Filter(200, 0.9), q = slide(120, 42, 16); return once(1.1, (t, i) => { const n = r() * 2 - 1; if (!(i & 15)) f.at(700 + 2600 * Math.exp(-((t - 0.13) ** 2) * 60) + 500 * Math.exp(-t * 2), 1.2); return Math.tanh(1.7 * (1.5 * Math.exp(-t * 15) * Math.sin(q(t)) + Math.exp(-t * 90) * n + clamp(t * 14) * Math.exp(-t * 3.2) * (f.run(n).band * 1.5 + g.run(n).low * 1.2))); }, 0.2, 0.35); },
  boom: () => { const r = dice(21), f = new Filter(2400, 0.8), g = new Filter(150, 1), q = slide(96, 24, 5); let crack = 0; return once(2.1, (t, i) => { const n = r() * 2 - 1; if (!(i & 15)) f.at(180 + 3400 * Math.exp(-t * 6.5), 0.8); if (t > 0.12 && r() < 0.0016 * Math.exp(-t * 1.6)) crack = 1; crack *= 0.996; return Math.tanh(2.6 * (1.5 * Math.exp(-t * 3.4) * Math.sin(q(t)) + 1.3 * Math.exp(-t * 4.6) * f.run(n).low + 0.8 * Math.exp(-t * 1.9) * g.run(n).low + 0.3 * crack * n)); }, 0.27, 0.45); },
  ping: () => { const r = dice(33); return once(0.3, (t) => Math.exp(-t * 130) * (r() * 2 - 1) + Math.exp(-t * 20) * (0.4 * Math.sin(TAU * 1480 * t) + 0.3 * Math.sin(TAU * 2310 * t) + 0.2 * Math.sin(TAU * 3970 * t)), 0.12); },
  // coming down hard on four springs; a gear going in; and being hit
  land: () => { const r = dice(44), f = new Filter(700, 1), q = slide(110, 38, 20); return once(0.75, (t) => { const n = r() * 2 - 1, c = t > 0.07 ? Math.exp(-(t - 0.07) * 34) : 0; return Math.tanh(2 * (1.5 * Math.exp(-t * 11) * Math.sin(q(t)) + Math.exp(-t * 26) * f.run(n).low * 1.6 + 0.35 * c * (Math.sin(TAU * 620 * t) + 0.7 * Math.sin(TAU * 1090 * t) + n * 0.5))); }, 0.22, 0.2); },
  shift: () => { const r = dice(49), f = new Filter(2600, 1.2); return once(0.34, (t) => { const n = r() * 2 - 1, h = f.run(n).band; return 0.8 * Math.exp(-t * 70) * (Math.sin(TAU * 130 * t) + 0.4 * n) + 0.5 * clamp(t * 40) * Math.exp(-t * 13) * h; }, 0.12); },
  smash: () => { const r = dice(61), f = new Filter(1100, 1.1), rings = [410, 655, 980, 1490, 2230].map((hz) => [hz * (0.96 + 0.08 * r()), 9 + 12 * r()]); return once(0.95, (t) => { const n = r() * 2 - 1; let y = Math.exp(-t * 13) * f.run(n).low * 2.2; rings.forEach(([hz, d], i) => (y += 0.26 * Math.exp(-t * d) * Math.sin(TAU * hz * t + i))); return Math.tanh(1.8 * y); }, 0.22, 0.2); },
};
