// The magnet's field, let loose in the church (docs/level-2.md 5; the Groom, Dec 25: “dodge magnetic fields”). Rules, with no three.js: order.js
// says when, bride.js steps it, js/fieldview.js draws it, scripts/test-chapel.mjs checks it. All of it comes out of the ring on her hand.
//
//   pulse  she puts her fist down, ring and all, and it goes out from there along the floor in a ring. Jump it. One; and later two or three, one
//          after another. (Up on a pew, it goes by underneath)
//   wall   field lines from one side of the church to the other, much too high to jump, going down it from her to the doors. They're not
//          everywhere: be where there's a gap. Later on it comes back, with the gap somewhere else, because field lines always do
//
// Neither of them bothers her guests, who aren't made of anything it could get hold of.
//
// The state, c.field: rings, [{ x, z, t, v, hit }]; wall, { t, v, wide, gaps: [x, …], back: [x, …] or null, hold, hit } or null

import { UP } from './level2.js';
import { CHURCH } from './pewplan.js';
import { about, shove } from './sweeps.js';

// All Claude's numbers, NOT approved. (Four of a thing: by how hard it's got, hardOf in bride.js)
export const PULSE = { v: [7.5, 9, 10, 11], many: [1, 1, 2, 3], apart: 1, far: 46, from: 1.2, dmg: 16, clear: 0.38, reach: 0.45 }; // m/s; how many; s between them; m it goes, and how wide it is to begin with; m off the floor you've got to be; m either side of it that gets you
export const WALL = {
  v: [5.5, 6, 6.5, 7.5], up: 1.7, turn: 1.7, // m/s; s going up in front of her; and at the doors, before it comes back
  z0: -262.4, z1: -237, high: 5.2, gap: [4.6, 4.6, 4.4, 3.8], at: [[4.5, 10.5], [16.5, 22.5]], // m; how wide a gap is; and where there'll be one (x, from and to): one on each side, so nobody's ever too far off
  dmg: 28, reach: 0.4, slack: 0.2, // (m of a player's own width it lets off)
};
const [LO, HI] = [CHURCH.x0 + 3.6, CHURCH.x1 - 3.6];
export const newField = () => ({ rings: [], wall: null });

export const pulse = (c, hard, x, z) => c.field.rings.push({ x, z, t: 0, v: PULSE.v[hard], hit: new Set() });
export const ringR = (o) => PULSE.from + o.v * o.t;
// back: does it come back? hold: Grace is still telling you what to do
export function putUpWall(w, c, hard, back, hold = false) {
  // (and coming back, near enough to the last ones to get there)
  const gaps = WALL.at.map(([a, b]) => a + (b - a) * w.rand());
  const moved = gaps.map((x) => {
    const s = (w.rand() < 0.5 ? -1 : 1) * (4.5 + 2 * w.rand());
    return x + s < LO || x + s > HI ? x - s : x + s;
  });
  c.field.wall = { t: 0, v: WALL.v[hard], wide: WALL.gap[hard], gaps, back: back ? moved : null, hold, hit: [new Set(), new Set()] };
}
// Where it's got to: { ph: up, go, turn, done; k; z; dir (1: away from her); gaps: which there are just now; lap }
export function wallAt(o) {
  const long = (WALL.z1 - WALL.z0) / o.v;
  let t = o.t;
  if (t < WALL.up) return { ph: 'up', k: t / WALL.up, z: WALL.z0, dir: 1, gaps: o.gaps, lap: 0 };
  t -= WALL.up;
  if (t < long) return { ph: 'go', k: t / long, z: WALL.z0 + o.v * t, dir: 1, gaps: o.gaps, lap: 0 };
  t -= long;
  if (o.back) {
    if (t < WALL.turn) return { ph: 'turn', k: t / WALL.turn, z: WALL.z1, dir: -1, gaps: o.back, lap: 1 };
    t -= WALL.turn;
    if (t < long) return { ph: 'go', k: t / long, z: WALL.z1 - o.v * t, dir: -1, gaps: o.back, lap: 1 };
  }
  return { ph: 'done', k: 1, z: WALL.z1, dir: 1, gaps: o.gaps, lap: 0 };
}
export const inGap = (o, gaps, x) => gaps.some((g) => Math.abs(x - g) < o.wide / 2 - WALL.slack);

export function stepField(w, c, dt) {
  const F = c.field;
  for (const o of [...F.rings]) {
    const was = ringR(o);
    o.t += dt;
    const now = ringR(o);
    for (const p of w.players.values()) {
      const r = Math.hypot(p.m.x - o.x, p.m.z - o.z);
      if (!about(p) || o.hit.has(p.id) || r < was - PULSE.reach || r > now + PULSE.reach || p.m.y > UP + PULSE.clear) continue;
      o.hit.add(p.id);
      if (w.hurt(p, PULSE.dmg, o.x, o.z, true)) shove(p, ((p.m.x - o.x) / (r || 1)) * 4, ((p.m.z - o.z) / (r || 1)) * 4, 3);
    }
    if (now > PULSE.far) F.rings.splice(F.rings.indexOf(o), 1);
  }
  const o = F.wall;
  if (!o) return;
  const was = wallAt(o);
  o.t = o.hold ? Math.min(o.t + dt, WALL.up - 0.05) : o.t + dt;
  const now = wallAt(o);
  if (now.ph === 'go') {
    if (was.ph !== 'go') w.events.push({ k: 'wallgo', x: 13.5, y: UP + 2, z: now.z });
    const [lo, hi] = [Math.min(was.z, now.z) - WALL.reach, Math.max(was.z, now.z) + WALL.reach];
    for (const p of w.players.values()) {
      if (!about(p) || o.hit[now.lap].has(p.id) || p.m.z < lo || p.m.z > hi || inGap(o, now.gaps, p.m.x)) continue;
      o.hit[now.lap].add(p.id);
      if (w.hurt(p, WALL.dmg, p.m.x, p.m.z - now.dir, true)) shove(p, 0, now.dir * 7, 4);
    }
  }
  if (now.ph === 'done') F.wall = null;
}

// S till a ring gets to m, if one's coming, as in sweeps.js legsIn
export function ringIn(F, m) {
  let best = null;
  for (const o of F.rings) {
    const s = (Math.hypot(m.x - o.x, m.z - o.z) - ringR(o)) / o.v;
    if (s > -0.05 && (!best || s < best.s)) best = { s, from: [o.x, o.z] };
  }
  return best;
}
// And till the wall does, and the nearest gap to m: { s, x }
export function wallIn(F, m) {
  if (!F.wall) return null;
  const a = wallAt(F.wall);
  const wait = a.ph === 'up' ? WALL.up * (1 - a.k) : a.ph === 'turn' ? WALL.turn * (1 - a.k) : 0;
  const s = wait + ((m.z - a.z) * a.dir) / F.wall.v;
  if (a.ph === 'done' || s < -0.05 || m.z < WALL.z0) return null;
  return { s, x: a.gaps.reduce((p, q) => (Math.abs(q - m.x) < Math.abs(p - m.x) ? q : p)), in: inGap(F.wall, a.gaps, m.x) };
}

// For everyone's screens. fr: the rings, [x, z, t, v]; fw: the wall, [t, v, gaps, gaps on the way back or 0, held up, how wide they are]
export function packField(F) {
  const r = (v) => Math.round(v * 100) / 100;
  return {
    ...(F.rings.length ? { fr: F.rings.map((o) => [r(o.x), r(o.z), r(o.t), o.v]) } : {}),
    ...(F.wall ? { fw: [r(F.wall.t), F.wall.v, F.wall.gaps.map(r), F.wall.back ? F.wall.back.map(r) : 0, F.wall.hold ? 1 : 0, F.wall.wide] } : {}),
  };
}
export const unpackField = ({ fr = [], fw }) => ({ rings: fr.map(([x, z, t, v]) => ({ x, z, t, v })), wall: fw ? { t: fw[0], v: fw[1], gaps: fw[2], back: fw[3] || null, hold: Boolean(fw[4]), wide: fw[5] } : null });
