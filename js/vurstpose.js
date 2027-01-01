// How Vurst moves (vurst.js has what he does; the Groom, Dec 28: “his animations are terrible”). Key poses: he gathers himself, he holds it, long enough for you to see what's coming, and then it's all at once; and there's the weight of
// it after. foeposes.js uses it for him. All worked out here, frame by frame, from what he's doing and for how long. The look of it's Claude's, NOT approved.
// He's four arms: [0] and [2] are the high ones, his right and his left; [1] and [3] the low ones. In a pose: y, z: m he's moved; hip, chest, head: [forward, to his left, over to his right]; ur, ul, lr, ll: each arm, [forward and up,
// out, how bent]; sq: how far down he's sat; r, l: each leg, forward
import { CHEST, HEAD, HIPS } from './troupe.js';

const { PI, abs, cos, max, min, sin } = Math;
const clamp = (v, a = 0, b = 1) => max(a, min(b, v));
const EASE = { soft: (u) => u * u * (3 - 2 * u), out: (u) => 1 - (1 - u) ** 3, hit: (u) => u ** 3, lin: (u) => u };
const shake = (t, k = 1) => (sin(t * 47) * 0.6 + sin(t * 71 + 1) * 0.4) * k;
const NONE = { y: 0, z: 0, hip: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], ur: [0, 0, 0], ul: [0, 0, 0], lr: [0, 0, 0], ll: [0, 0, 0], sq: 0, r: 0, l: 0 };
const both = (u, l, more = {}) => ({ ur: u, ul: u, lr: l, ll: l, ...more });
const full = new WeakMap();
// Each: [s, how it gets there, the pose: what's not said is as it was in the one before]
function key(t, frames) {
  if (!full.has(frames)) { let was = NONE; full.set(frames, frames.map(([at, how, p]) => [at, how, (was = { ...was, ...p })])); }
  const F = full.get(frames);
  if (t <= F[0][0]) return F[0][2];
  for (let n = 1; n < F.length; n++) {
    if (t > F[n][0]) continue;
    const u = EASE[F[n][1]]((t - F[n - 1][0]) / (F[n][0] - F[n - 1][0]));
    const [a, b] = [F[n - 1][2], F[n][2]];
    return Object.fromEntries(Object.keys(NONE).map((k) => [k, Array.isArray(a[k]) ? a[k].map((v, i) => v + (b[k][i] - v) * u) : a[k] + (b[k] - a[k]) * u]));
  }
  return F.at(-1)[2];
}
function set(P, R, p) {
  (P.at.y += p.y - 0.5 * p.sq - 0.42 * p.sq * p.sq), (P.at.z += p.z);
  P.turn(HIPS, ...p.hip), P.turn(CHEST, ...p.chest), P.turn(HEAD, ...p.head);
  [p.ur, p.lr, p.ul, p.ll].forEach(([up, out, bend], n) => { const a = R.arms[n]; if (a) P.turn(a[0], -up, 0, out * a[2]), P.turn(a[1], -bend); });
  for (const [up, low, s] of R.legs) P.turn(up, -1.2 * p.sq - (s < 0 ? p.r : p.l), 0, s * 0.12 * p.sq), P.turn(low, 1.9 * p.sq + 0.25 * max(0, s < 0 ? p.r : p.l));
}
const walk = (P, R, ph, k) => {
  // (each step comes down: up slowly, and then he drops on to it)
  const s = sin(ph);
  P.at.y += 0.16 * k * (abs(s) ** 0.6 - 1), P.turn(HIPS, 0.06 * k, 0.1 * s * k, 0.11 * s * k), P.turn(CHEST, 0.16 * k, -0.2 * s * k, -0.1 * s * k), P.turn(HEAD, -0.14 * k, 0.1 * s * k, 0.02 * s);
  for (const [up, low, e] of R.legs) { const a = ph + (e > 0 ? 0 : PI); P.turn(up, -0.52 * sin(a) * k), P.turn(low, 0.75 * max(0, cos(a)) * k + 0.08); }
  R.arms.forEach(([a, b, e], n) => { P.turn(a, (n % 2 ? 0.34 : 0.2) * sin(ph + (e > 0 ? PI : 0) + (n % 2 ? 0.5 : 0)) * k, 0, 0.05 * e * sin(ph * 2) * k), P.turn(b, -0.12 * k); });
};

const EMERGE = [
  [0, 'lin', { y: -5.4, sq: 0.5, chest: [0.8, 0, 0], head: [0.5, 0, 0], ...both([-0.4, 0, 0.4], [0.2, 0.2, 0.3]) }],
  [0.9, 'out', { y: 0, sq: 0.25, chest: [0.45, 0, 0], head: [0.1, 0, 0] }],
  [1.3, 'soft', { sq: 0, chest: [0.16, 0, 0], head: [0, 0, 0], ...both([0, 0, 0], [0, 0, 0]) }],
  [2.15, 'soft', {}],
  // (both hands into it)
  [2.5, 'hit', { z: 0.5, chest: [0.42, 0, 0], head: [-0.35, 0, 0], ...both([0.75, -0.55, -0.5], [1.25, -0.4, -0.5]) }],
  [3.1, 'soft', { z: 0.2, chest: [0.6, 0, 0.05], head: [0.1, 0, 0], sq: 0.22, ...both([0.9, -0.5, -0.1], [1.4, -0.3, -0.1]) }],
  [3.28, 'hit', { z: 0.9, chest: [-0.55, 0, 0], head: [-0.6, 0, 0], sq: 0, ...both([0.35, 1.05, -0.55], [0.6, 1.35, -0.5]) }],
  [3.5, 'soft', { sq: 0.55, chest: [0.55, 0, 0], head: [-0.3, 0, 0], ...both([-0.7, 0.5, 0.2], [-0.5, 0.6, 0.1]) }],
  [3.75, 'out', { sq: 0, y: 0.2, chest: [-0.15, 0, 0], r: 0.7, l: -0.4, ...both([0.9, 0.5, -0.2], [0.9, 0.7, -0.2]) }],
  [4.14, 'soft', { r: 0.3, l: 0.3, chest: [0.3, 0, 0], ...both([1.1, 0.4, -0.2], [1.2, 0.5, 0]) }],
  [4.24, 'hit', { y: 0, r: 0, l: 0, sq: 0.9, chest: [0.8, 0, 0], hip: [0.12, 0, 0], head: [-0.1, 0, 0], ...both([0.1, 0.5, 0], [0.35, 0.35, -0.25]) }],
  [4.6, 'soft', { sq: 0.85 }],
  [5.02, 'soft', { sq: 0.12, chest: [0.1, 0, 0], hip: [0, 0, 0], head: [-0.05, 0, 0], ...both([-0.2, 0.1, 0.4], [-0.2, 0.15, 0.4]) }],
  [5.16, 'out', { sq: 0.05, z: 0.35, chest: [-0.62, 0, 0], head: [-0.6, 0, 0], ...both([0.15, 0.95, -0.45], [0.2, 1.1, -0.4]) }],
  [5.6, 'soft', { chest: [-0.4, 0, 0], head: [-0.35, 0, 0] }],
];
const WIND = [
  [0, 'lin', {}],
  [0.3, 'out', { y: 0.12, z: -0.3, chest: [-0.34, 0, 0], head: [-0.2, 0, 0], ...both([0.3, 0.6, -0.2], [0.35, 0.7, 0]) }],
  [0.52, 'hit', { y: 0, z: -0.7, sq: 0.62, hip: [0.3, 0, 0], chest: [0.86, 0, 0], head: [-0.75, 0, 0], ...both([-0.55, 0.45, 0.3], [0.45, 0.25, -0.5]), r: -0.5, l: 0.35 }],
  [0.95, 'soft', { z: -1.15, sq: 0.78 }],
  [1.05, 'lin', { z: -1.25, sq: 0.84 }],
];
const RAISE = [
  [0, 'lin', {}],
  [0.24, 'soft', { sq: 0.42, chest: [0.5, 0, 0], head: [0.1, 0, 0], ...both([-0.6, 0.1, 0.4], [-0.35, 0.1, 0.4]) }],
  [0.56, 'out', { sq: 0, y: 0.45, z: -0.25, hip: [-0.12, 0, 0], chest: [-0.6, 0, 0], head: [-0.3, 0, 0], ...both([1.5, -0.35, -0.15], [2.35, -0.2, -0.2]), r: 0.25 }],
  [0.88, 'soft', { y: 0.55, chest: [-0.7, 0, 0], ...both([1.6, -0.35, -0.2], [2.45, -0.2, -0.25]) }],
  [1, 'hit', { y: -0.1, z: 0.7, sq: 0.8, hip: [0.2, 0, 0], chest: [0.92, 0, 0], head: [-0.4, 0, 0], ...both([0.5, -0.1, -0.35], [0.6, 0, -0.45]), r: 0.2, l: -0.3 }],
];
const RAISED = [
  [0, 'lin', { z: 0.7, sq: 0.8, hip: [0.2, 0, 0], chest: [0.96, 0, 0], head: [-0.35, 0, 0], ...both([0.45, -0.1, -0.35], [0.55, 0, -0.45]), r: 0.2, l: -0.3 }],
  [0.12, 'out', { y: 0.14, sq: 0.72, chest: [0.8, 0, 0] }],
  [0.24, 'soft', { y: 0, sq: 0.84, chest: [0.92, 0, 0] }],
  [0.55, 'soft', { chest: [0.86, 0, 0.06] }],
  [0.95, 'soft', { ...NONE }],
];
const SWEEP = [
  [0, 'lin', {}],
  [0.4, 'out', { z: -0.25, sq: 0.35, hip: [0, -0.45, 0], chest: [0.1, -1.05, 0.12], head: [0, 0.9, 0], ur: [0.3, 1.25, -0.6], lr: [0.2, 1.25, -0.5], ul: [0.7, -0.2, 0.9], ll: [0.6, -0.1, 0.8], r: -0.35, l: 0.35 }],
  [0.5, 'soft', { chest: [0.12, -1.2, 0.14] }],
  [0.62, 'hit', { z: 0.6, hip: [0.1, 0.5, 0], chest: [0.35, 1, -0.1], head: [0, -0.3, 0], ur: [0.6, 0.7, -0.7], lr: [0.6, 0.8, -0.6], ul: [-0.4, 0.5, 0.3], ll: [-0.3, 0.5, 0.3], r: 0.4, l: -0.35 }],
];
const SWEPT = [
  [0, 'lin', { z: 0.6, sq: 0.35, hip: [0.1, 0.5, 0], chest: [0.35, 1.05, -0.1], ur: [0.6, 0.6, -0.7], lr: [0.6, 0.7, -0.6], ul: [-0.4, 0.5, 0.3], ll: [-0.3, 0.5, 0.3], r: 0.4, l: -0.35 }],
  [0.16, 'out', { hip: [0.1, 0.8, 0], chest: [0.4, 1.45, -0.16], ur: [0.4, -0.2, 0.2], lr: [0.4, 0, 0.2] }],
  [0.38, 'soft', { chest: [0.38, 1.3, -0.12] }],
  [0.78, 'soft', { ...NONE }],
];
const REND = [
  [0, 'lin', {}],
  [0.36, 'out', { y: 0.2, chest: [-0.42, 0, 0], head: [-0.35, 0, 0], ...both([0.5, 0.8, -0.4], [0.5, 1, -0.3]) }],
  [0.5, 'hit', { y: 0, z: 0.45, sq: 0.78, hip: [0.18, 0, 0], chest: [0.85, 0, 0], head: [-0.7, 0, 0], ...both([0.35, 0.3, -0.5], [0.5, 0.3, -0.6]) }],
  [0.98, 'soft', { z: 0.15, sq: 0.88, chest: [0.95, 0, 0], head: [-0.8, 0, 0] }],
  [1.1, 'hit', { y: 0.3, z: -0.2, sq: 0.05, hip: [-0.1, 0, 0], chest: [-0.65, 0, 0], head: [-0.4, 0, 0], ...both([1.3, 0.35, -0.5], [1.7, 0.45, -0.5]) }],
];
const RENT = [
  [0, 'lin', { y: 0.3, z: -0.2, chest: [-0.65, 0, 0], head: [-0.4, 0, 0], ...both([1.3, 0.35, -0.5], [1.7, 0.45, -0.5]) }],
  [0.3, 'out', { y: 0.1, chest: [-0.5, 0, 0], ...both([1.1, 0.5, -0.3], [1.4, 0.6, -0.3]) }],
  [0.9, 'soft', { ...NONE }],
];
const LEAP = [
  [0, 'lin', { sq: 0.75, chest: [0.7, 0, 0], ...both([-0.8, 0.2, 0.2], [-0.6, 0.2, 0.2]) }],
  [0.12, 'hit', { sq: 0, y: 0.1, chest: [-0.3, 0, 0], head: [-0.2, 0, 0], ...both([1.3, 0.2, -0.3], [1.8, 0.2, -0.3]), r: -0.4, l: -0.5 }],
  [0.6, 'soft', { sq: 0.7, chest: [-0.55, 0, 0], ...both([1.6, -0.3, -0.2], [2.5, -0.2, -0.2]), r: 0.2, l: 0.2 }],
  [0.98, 'soft', { sq: 0.5, chest: [-0.65, 0, 0], head: [0.2, 0, 0] }],
  [1.2, 'hit', { y: 0, z: 0.5, sq: 0.85, hip: [0.2, 0, 0], chest: [0.92, 0, 0], ...both([0.5, -0.1, -0.35], [0.6, 0, -0.45]), r: 0, l: 0 }],
];
// (hit so hard it folds him up; down on to his knees; and there he stays, with his chest open)
const STUN = [
  [0, 'lin', {}],
  [0.13, 'out', { z: -0.5, chest: [-0.75, 0.2, 0.1], head: [-0.7, 0, 0], ...both([0.9, 1, -0.4], [0.8, 1.2, -0.4]), r: 0.4 }],
  [0.42, 'soft', { z: -0.8, sq: 0.4, chest: [-0.3, -0.2, -0.1], head: [-0.2, 0.3, 0] }],
  [0.66, 'hit', { z: -0.5, sq: 1.22, chest: [0.28, 0, 0], head: [0.6, 0, 0.1], ur: [-0.55, 0.45, 0.1], ul: [-0.55, 0.45, 0.1], lr: [0.2, 0.5, -0.2], ll: [0.2, 0.5, -0.2], r: 0, l: 0 }],
  [0.8, 'out', { sq: 1.12, chest: [0.12, 0, 0] }],
  [1, 'soft', { sq: 1.18, chest: [0.2, 0, 0] }],
  [3.4, 'soft', { chest: [0.24, 0, 0.05], head: [0.5, 0, -0.1] }],
  [4, 'soft', { chest: [0.32, 0, 0], head: [-0.1, 0, 0] }],
];
const GETUP = [
  [0, 'lin', { sq: 1.15, z: -0.5, chest: [0.3, 0, 0], ...both([-0.5, 0.4, 0.1], [0.2, 0.4, -0.2]) }],
  [0.6, 'soft', { sq: 0.35, z: 0, chest: [0.6, 0, 0], head: [0.3, 0, 0], ...both([-0.5, 0, 0.6], [-0.3, 0, 0.6]) }],
  [0.88, 'soft', { sq: 0.5, chest: [0.8, 0, 0] }],
  [1, 'hit', { sq: 0.05, z: 0.3, chest: [-0.65, 0, 0], head: [-0.65, 0, 0], ...both([0.15, 1.05, -0.5], [0.25, 1.25, -0.45]) }],
  [1.36, 'soft', { chest: [-0.5, 0, 0] }],
  [1.5, 'soft', { z: 0, chest: [-0.1, 0, 0], head: [0, 0, 0], ...both([0, 0.3, 0], [0, 0.3, 0]) }],
];
// (straight back up out of the first one, and down again)
const AGAIN = [
  [0, 'lin', { z: 0.7, sq: 0.8, hip: [0.2, 0, 0], chest: [0.96, 0, 0], head: [-0.35, 0, 0], ...both([0.45, -0.1, -0.35], [0.55, 0, -0.45]), r: 0.2, l: -0.3 }],
  [0.34, 'out', { sq: 0, y: 0.75, z: 0.2, hip: [-0.14, 0, 0], chest: [-0.72, 0, 0], head: [-0.4, 0, 0], ...both([1.6, -0.3, -0.2], [2.5, -0.2, -0.25]), r: 0.4, l: 0.3 }],
  [0.48, 'lin', { y: 0.8 }],
  [0.62, 'hit', { y: -0.15, z: 0.9, sq: 0.9, hip: [0.22, 0, 0], chest: [0.98, 0, 0], head: [-0.4, 0, 0], ...both([0.5, -0.1, -0.35], [0.6, 0, -0.45]), r: 0.2, l: -0.3 }],
];
// (at a bubble, vurst.js U.eat: he throws himself at it with every arm he's got; pulls; and then his head goes back and it goes down him. And it's on him: he tells you about it)
const EAT = [
  [0, 'lin', { sq: 0.2, chest: [0.3, 0, 0], ...both([0.4, 0.5, 0], [0.4, 0.7, 0]) }],
  [0.24, 'out', { z: -0.3, y: 0.2, sq: 0, chest: [-0.4, 0, 0], head: [-0.3, 0, 0], ...both([1.1, 1.1, -0.4], [1, 1.35, -0.4]), r: 0.4 }],
  [0.42, 'hit', { z: 0.75, y: 0, sq: 0.5, hip: [0.15, 0, 0], chest: [0.62, 0, 0], head: [-0.7, 0, 0], ...both([0.75, 0.75, -0.6], [1.05, 0.95, -0.6]), r: 0.3, l: -0.35 }],
  [1.2, 'soft', { z: 0.5, sq: 0.45, chest: [0.4, 0, 0], head: [-0.6, 0, 0], ...both([0.8, 0.6, -0.1], [1.1, 0.8, -0.1]) }],
  [1.62, 'soft', { z: 0.25, sq: 0.3, chest: [0.1, 0, 0], head: [-0.7, 0, 0], ...both([1, -0.2, 0.9], [1.3, -0.2, 0.9]) }],
  [1.8, 'hit', { z: 0, sq: 0, y: 0.15, hip: [-0.1, 0, 0], chest: [-0.5, 0, 0], head: [-0.85, 0, 0], ...both([1.2, -0.3, 1.1], [1.5, -0.25, 1]), r: 0, l: 0 }],
  // (and he holds his arms out and watches it go on)
  [2.1, 'soft', { y: 0, sq: 0.3, hip: [0, 0, 0], chest: [0.2, 0, 0], head: [0.4, 0, 0], ...both([0.2, 1, -0.2], [0.3, 1.25, -0.2]) }],
  [2.65, 'soft', { sq: 0.4, chest: [0.3, 0, 0], head: [0.35, 0, 0] }],
  [2.82, 'hit', { sq: 0, y: 0.25, hip: [-0.1, 0, 0], chest: [-0.7, 0, 0], head: [-0.75, 0, 0], ...both([0.5, 1.25, -0.5], [0.8, 1.5, -0.4]) }],
  [3.1, 'soft', { y: 0.1, chest: [-0.6, 0, 0] }],
  [3.3, 'soft', { ...NONE }],
];
// (up off his knees; every arm he's got flung out, and his head back, roaring, for as long as it lasts; and then down, on to his knees, and on to his face)
const DYING = [
  [0, 'lin', { sq: 1.15, z: -0.4, chest: [0.4, 0, 0], head: [0.4, 0, 0] }],
  [0.3, 'out', { sq: 0.1, z: -0.3, y: 0.1, hip: [-0.1, 0, 0], chest: [-0.8, 0, 0], head: [-0.75, 0, 0], ...both([0.9, 1.15, -0.4], [0.5, 1.5, -0.3]), r: 0.25, l: -0.15 }],
  [1.3, 'soft', { z: -0.8, chest: [-0.92, 0.15, 0.08], head: [-0.85, 0.1, 0], ...both([1.15, 1.2, -0.45], [0.7, 1.6, -0.35]), r: -0.1, l: 0.3 }],
  [2.1, 'soft', { z: -1, chest: [-0.8, -0.1, -0.08], head: [-0.8, 0, 0], ...both([1, 1, -0.2], [0.6, 1.3, -0.1]) }],
  [2.5, 'hit', { sq: 1.2, z: -0.9, y: 0, hip: [0, 0, 0], chest: [-0.1, 0, 0], head: [0.4, 0, 0], ...both([-0.3, 0.4, 0.2], [0, 0.4, 0]), r: 0, l: 0 }],
  [2.75, 'soft', {}],
  [3.1, 'hit', { sq: 1.25, z: -0.2, hip: [0.15, 0, 0], chest: [0.85, 0, 0.1], head: [0.7, 0, 0.2], ...both([-0.9, 0.2, 0], [-0.4, 0.4, 0]) }],
  [3.6, 'soft', { chest: [0.95, 0, 0.14] }],
];
const AFTER = { raise: RAISED, again: RAISED, leap: RAISED, sweep: SWEPT, rend: RENT, charge: SWEPT };

// o.quick: how much quicker than he was to begin with; o.was: what he was doing before this
export function vurst(P, R, o) {
  const q = o.quick || 1;
  const t = o.t / q;
  const breathe = sin(o.time * 1.5);
  switch (o.do) {
    case 'emerge': {
      const k = clamp((o.t - 0.75) / 0.4) * (1 - clamp((o.t - 2.2) / 0.25));
      if (k > 0) walk(P, R, o.t * 6.6, k);
      set(P, R, key(o.t, EMERGE));
      const hold = clamp((o.t - 2.55) / 0.2) * (1 - clamp((o.t - 3.2) / 0.08)) + clamp((o.t - 5.15) / 0.1) * (1 - clamp((o.t - 5.45) / 0.15));
      return void P.turn(CHEST, 0.05 * shake(o.t, hold), 0, 0.03 * shake(o.t + 3, hold));
    }
    case 'wind': set(P, R, key(t, WIND)); { const k = clamp((t - 0.55) / 0.1); P.turn(CHEST, 0.02 * shake(o.t, k)); const [up, low] = R.legs[0]; P.turn(up, 0.5 * max(0, sin(t * 19)) * k), P.turn(low, 0.5 * max(0, sin(t * 19)) * k); } return;
    case 'charge': {
      // (on all six, going like a horse)
      const ph = o.t * 15;
      const s = sin(ph);
      (P.at.y = -0.45 + 0.34 * abs(s)), P.turn(HIPS, 0.5 + 0.1 * s), P.turn(CHEST, 0.62 - 0.16 * s), P.turn(HEAD, -0.95 + 0.06 * s);
      R.legs.forEach(([up, low, e]) => { const a = ph + (e > 0 ? 0.5 : 0); P.turn(up, -0.75 * sin(a) - 0.35), P.turn(low, 0.95 * max(0, cos(a)) + 0.3); });
      R.arms.forEach(([a, b, e], n) => { const u = ph + PI + (e > 0 ? 0.6 : 0); if (n % 2) P.turn(a, -0.5 - 0.75 * sin(u), 0, 0.15 * e), P.turn(b, 0.35 + 0.5 * cos(u)); else P.turn(a, 0.8 + 0.12 * s, 0, 0.3 * e), P.turn(b, -0.4); });
      return;
    }
    case 'raise': set(P, R, key(t, RAISE)), P.turn(CHEST, 0.03 * shake(o.t, clamp((t - 0.55) / 0.1) * (t < 0.88 ? 1 : 0))); return;
    case 'again': set(P, R, key(o.t, AGAIN)); return;
    case 'sweep': set(P, R, key(t, SWEEP)); return;
    case 'rend': set(P, R, key(t, REND)), P.turn(CHEST, 0.05 * shake(o.t, clamp((t - 0.5) / 0.1) * (t < 0.98 ? 1 : 0))); return;
    case 'leap': set(P, R, key(o.t, LEAP)); return;
    case 'after': set(P, R, key(t, AFTER[o.was] ?? RAISED)); return;
    case 'stun': set(P, R, key(o.t, STUN)), P.turn(CHEST, 0.05 * sin(o.t * 3.4) + 0.012 * shake(o.t), 0, 0), P.turn(HEAD, 0.05 * sin(o.t * 3.4 + 0.6), 0.1 * sin(o.t * 1.3)); {
      // (there's another one: and he's got his hands out for it)
      const k = o.hungry ? clamp((o.t - 1) / 0.5) * (0.92 + 0.08 * sin(o.t * 13)) : 0;
      if (k) P.turn(CHEST, -0.15 * k), P.turn(HEAD, -0.75 * k), R.arms.forEach(([a, b, e], n) => { P.turn(a, (n % 2 ? -1.35 : -1.95) * k, 0, -0.4 * e * k), P.turn(b, 0.35 * k); });
    } return;
    case 'eat': set(P, R, key(o.t, EAT)), P.turn(CHEST, 0.05 * shake(o.t, clamp((o.t - 0.45) / 0.1) * (1 - clamp((o.t - 1.7) / 0.1)) + clamp((o.t - 2.82) / 0.05) * (1 - clamp((o.t - 3.1) / 0.1)))); return;
    case 'getup': set(P, R, key(o.t, GETUP)), P.turn(CHEST, 0.05 * shake(o.t, clamp((o.t - 0.98) / 0.06) * (1 - clamp((o.t - 1.3) / 0.1)))); return;
    case 'dying': set(P, R, key(o.t, DYING)), P.turn(CHEST, 0.07 * shake(o.t, 1 - clamp((o.t - 2.1) / 0.2))), P.turn(HEAD, 0.05 * shake(o.t + 2, 1 - clamp((o.t - 2.1) / 0.2)), 0.12 * sin(o.t * 5) * (1 - clamp((o.t - 2.1) / 0.2))); return;
  }
  const k = clamp(o.v / 2.2);
  walk(P, R, o.ph * 0.42, k);
  P.turn(CHEST, 0.12 + 0.04 * breathe, 0, 0), P.turn(HEAD, -0.12 - 0.03 * breathe, 0.12 * sin(o.time * 0.8) * (1 - k));
  R.arms.forEach(([a, b, e], n) => (P.turn(a, 0.05 * sin(o.time * 1.5 + n), 0, 0.06 * breathe * e), P.turn(b, -0.08 * breathe - 0.1)));
}
void cos;
