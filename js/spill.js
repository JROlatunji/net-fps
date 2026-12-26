// Level 1's reveal (the Groom, Dec 26): nothing's wrong till somebody's taken the cart and pushed it 5 m up the street. Then the cart
// guy, who's walking along with you, stops, and it turns out what he meant by a lot of him being in that cake. When it happens, where
// everything goes, and the hotdogs themselves, for the host and for everybody's screen (no three.js in it: spillview.js draws it).
// How the scene goes, its timing and its numbers are Claude's, NOT approved.

import { solidAt } from './geo.js';
import { FRANK, CHASING, SHAMBLING, spawnHotdog } from './horde.js';

export const SPILL = {
  at: 5, // m up the street (the Groom's)
  wait: 16, // s with nobody at the handle before Grace says so
  // s into the scene
  oh: 1.1, // what he says; and what she does
  who: 3.2,
  mark: 1.7, // the cult's mark starts to come up through his apron (the Groom, Dec 26: hotdogmark.js)
  lit: 4, // and it's done, and it lights up
  swell: 4.2, // his belly
  snaps: [4.6, 5.05, 5.4], // an elbow, the other elbow, his neck
  split: 6,
  run: 6.9, // it's reached the ground, and it's off round you
  inside: 7.3,
  gone: 7.9, // and there's nothing left in him
  round: 10.3, // it's met up behind you
  stand: 10.2, // up they get, one after another
  each: 1.7, // over this long, all of them
  up: 0.55, // each
  here: 10.7,
  turn: 12.8, // they look at you
  end: 14.4,
};
const RING = 5.2; // m round you
const [FEWEST, MOST] = [8, 18];
export const ringSize = (party) => Math.max(FEWEST, Math.min(MOST, Math.round(8 * party)));

const clear = (x, z) => [[0, 0], [0.4, 0.4], [-0.4, 0.4], [0.4, -0.4], [-0.4, -0.4]].every(([a, b]) => !solidAt(x + a, 0.5, z + b));
// Where he's stopped: in front of the cart, on the road, and not in the middle of anything
export function guySpot(c) {
  const x = Math.max(-2.6, Math.min(2.6, c.x + 0.5));
  const at = [0, 0.8, -0.8, 1.6, -1.6, 2.4, -2.4].map((s) => ({ x: x + s, z: c.z - 3.2 })).find((q) => clear(q.x, q.z));
  return at ?? { x, z: c.z - 3.2 };
}
// The middle of it, and where each of them stands up, in the order they do: from either side of him round to behind you. The same
// on every machine, out of where the cart was, and how many
export const middle = (c) => ({ x: c.x * 0.4, z: c.z + 0.9 });
export function ringOf(c, n) {
  const m = middle(c);
  const out = [];
  const half = Math.ceil(n / 2);
  for (let k = 0; k < n; k++) {
    const side = k % 2 ? -1 : 1;
    const a = side * (0.5 + (Math.PI - 0.62) * (Math.floor(k / 2) / Math.max(1, half - 1)));
    let r = RING;
    let [x, z] = [0, 0];
    for (; r > 2.4; r -= 0.3) {
      x = m.x + Math.sin(a) * r;
      z = m.z - Math.cos(a) * r;
      if (z < 43.3 && Math.abs(x) < 6.5 && clear(x, z)) break;
    }
    out.push({ x, z, side, t: SPILL.stand + SPILL.each * (k / Math.max(1, n - 1)) });
  }
  return out;
}

// The host: d.sp is { c: where the cart was, at: him, n: how many }. tools: { speak (a line, now) }
export function stepSpill(w, d, { speak }) {
  const S = SPILL;
  const T = d.t;
  const before = d.sp.T ?? 0;
  d.sp.T = T;
  const hit = (t) => before < t && T >= t;
  const { c, at, n } = d.sp;
  const beat = (what, x = at.x, z = at.z) => w.events.push({ k: 'spill', what, x, y: 0, z });
  if (hit(S.oh)) speak('burst1');
  if (hit(S.who)) speak('burst2');
  if (hit(S.mark)) beat('mark');
  if (hit(S.lit)) beat('lit');
  if (hit(S.swell)) beat('swell');
  for (const t of S.snaps) if (hit(t)) beat('snap');
  if (hit(S.snaps[0] + 0.1)) beat('howl');
  if (hit(S.split)) beat('rip');
  if (hit(S.split + 0.45)) beat('guts');
  if (hit(S.run)) beat('run');
  if (hit(S.inside)) speak('burst3');
  if (hit(S.gone)) beat('gone');
  const m = middle(c);
  for (const q of ringOf(c, n)) {
    if (!hit(q.t + S.up)) continue;
    // (stood there, looking anywhere, till they all look at you)
    const i = spawnHotdog(w.horde, FRANK, { kind: 'walk', x: q.x, y: 0, z: q.z, spread: 0, yaw: w.rand() * Math.PI * 2 }, true, w.rand);
    if (i >= 0) w.horde.state[i] = SHAMBLING;
    beat('stand', q.x, q.z);
  }
  if (hit(S.here)) speak('burst4');
  if (T >= S.turn) {
    const h = w.horde;
    for (let i = 0; i < h.used; i++) if (h.on[i]) (h.yaw[i] = Math.atan2(-(m.x - h.x[i]), -(m.z - h.z[i]))), (h.state[i] = CHASING);
  }
  if (hit(S.turn)) beat('turn'), w.events.push({ k: 'title', text: 'Hotdog Apocalypse' });
}
