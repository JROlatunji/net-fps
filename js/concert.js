// Ghrill's concert, in level 3's last fight (the Groom, Dec 29: “This final stage with Ghrill also has to be the choir! Make it musical, make the choir sing and fire in the same tune and beat as the music”; “she resummons her choir. Killing
// her provides relief from ranged attacks from her choir”). The host's side: who sings when, and what comes out of them. Everything's on the beat of his Hard-Wired Pursuit, 120 a minute, 2 s to a bar: a bar's told to everybody a bar ahead
// (`phrase`), so each of you hears it in time with the music you're hearing (choirsong.js), and it's fired on the same beat. What they do is Claude's, NOT approved.
import { SINGER, damageHotdog } from './horde.js';
import { clearLine } from './geo.js';
import { HILL, Z } from './tiers.js';
import { add, doing, face, fire, say, slot } from './foes.js';

export const C = {
  bar: 2, intro: 4, // s; and s from when the magnet goes in till the first note: the music drops out, and comes back in on it
  many: [0, 3, 4, 6, 6, 7, 7, 8, 8], // of them, for so many of you
  again: 8, // s after the last of them's gone till there's another lot: four bars
  v: 15, dmg: 13, her: { v: 13, dmg: 17 },
};
// Where they are: round the front and the sides of the top tier, looking in
export function stalls(n) {
  return Array.from({ length: n }, (_, k) => {
    const a = -1.95 + (3.9 * k) / Math.max(1, n - 1);
    const mid = n % 2 && k === (n - 1) / 2;
    return mid ? [-5.6, 6.6, Z(44.6)] : [Math.sin(a) * 14, 6.4, Z(54 - Math.cos(a) * 8.6)];
  });
}
// Who sings on each quarter of a beat... eight to a bar. s: which of them it is, of: how many
export const PARTS = [
  (s, of, e) => s < of / 2 && (e === 0 || e === 4), // the left of them, on one and three
  (s, of, e) => s >= of / 2 && (e === 0 || e === 4), // the right
  (s, of, e) => Math.floor((s * 8) / of) === e, // one after another, along the row
  (s, of, e) => e === 0, // and everybody
];
const singers = (V) => [...V.f.all.values()].filter((f) => f.kind === SINGER && f.stall !== undefined);

export function openConcert(world, V, many) {
  V.con = { t0: world.time + C.intro, n: C.many[Math.min(8, many)], e: -1, gone: 0 };
  say(world, 'overture', { t: C.intro });
  summon(world, V);
}
function summon(world, V) {
  const at = stalls(V.con.n);
  at.forEach(([x, y, z], k) => {
    const f = add(world, V, SINGER, x, y - 3, z, { stall: k, top: y });
    if (f) world.horde.hp[slot(world.horde, f.id)] *= 0.55 + 0.2 * Math.max(1, world.players.size), doing(f, 'rise', 1.2), say(world, 'perch', { id: f.id, x, z });
  });
  V.con.gone = 0;
}
// Every tick, while the hill's being held
export function stepConcert(world, V, dt, up, many) {
  const K = V.con;
  if (!K || K.over) return;
  const h = world.horde;
  K.n = C.many[Math.min(8, many)];
  const all = singers(V);
  for (const f of all) {
    const i = slot(h, f.id);
    if (i < 0) continue;
    if (f.do === 'rise') h.y[i] = f.top - 3 * Math.max(0, f.t / 1.2); else h.y[i] = f.top + 0.12 * Math.sin(world.time * 3.14 + f.stall);
    if (f.do !== 'rise' && f.t <= 0 && f.do !== 'rest') doing(f, 'rest', 0);
    face(h, i, HILL.x - h.x[i], HILL.z - h.z[i], 4, dt);
  }
  const now = world.time - K.t0;
  // (they're all gone: and in a few bars, on the first beat of one, there's another lot)
  if (!all.length) { if ((K.gone += dt) >= C.again && ((now % C.bar) + C.bar) % C.bar < 0.1) say(world, 'summon', { id: V.boss?.id ?? 0 }), summon(world, V); }
  const e = Math.floor(now / (C.bar / 8));
  if (e === K.e) return;
  K.e = e;
  const bar = Math.floor(e / 8);
  // (a bar ahead)
  if (((e % 8) + 8) % 8 === 0 && bar >= -1 && all.length) say(world, 'phrase', { b: bar + 1, s: all.map((f) => [f.id, f.stall]), of: K.n });
  if (e < 0) return;
  const part = PARTS[bar % 4];
  // who they've got to sing to: whoever's in the ring, or as near as there is
  const near = [...up].sort((a, b) => Math.hypot(a.m.x - HILL.x, a.m.z - HILL.z) - Math.hypot(b.m.x - HILL.x, b.m.z - HILL.z));
  const sing = (from, by, k, v, dmg, off = 0) => {
    const can = near.filter((p) => clearLine(...from, p.m.x, p.m.y + 1.2, p.m.z));
    const p = can.length && can[k % Math.min(can.length, 4)];
    if (!p) return false;
    const t = (Math.hypot(p.m.x - from[0], p.m.z - from[2]) / v) * 0.45;
    fire(world, V, 8, from, [p.m.x + (p.m.vx ?? 0) * t, p.m.y + 1, p.m.z + (p.m.vz ?? 0) * t], v, dmg, by, off);
    return true;
  };
  for (const f of all) {
    if (f.do === 'rise' || !part(f.stall, K.n, e % 8)) continue;
    const i = slot(h, f.id);
    if (i >= 0) doing(f, 'sing', bar % 4 === 3 ? 1.4 : 0.42), sing([h.x[i] - Math.sin(h.yaw[i]) * 0.5, h.y[i] + 1.62, h.z[i] - Math.cos(h.yaw[i]) * 0.5], f.id, f.stall + bar, C.v, C.dmg);
  }
  // and her, with all of them: on the first of the last bar of every four, and the third beat of the second
  const L = V.boss;
  if (L?.what === 'ghrill' && !L.dead && L.do === 'sing' && ((bar % 4 === 3 && e % 8 === 0) || (bar % 4 === 1 && e % 8 === 4))) {
    const i = slot(h, L.id);
    if (i >= 0) L.n++, [-0.16, 0, 0.16].forEach((off) => sing([h.x[i], h.y[i] + 4.3, h.z[i] - 0.6], L.id, bar, C.her.v, C.her.dmg, off));
  }
}
// She's gone, and so are they, for good
export function closeConcert(world, V) {
  if (!V.con || V.con.over) return;
  V.con.over = true;
  const h = world.horde;
  for (const f of singers(V)) { const i = slot(h, f.id); if (i >= 0) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, world.events, null, 'spent', world.time); }
  V.f.shots = V.f.shots.filter((b) => b.k !== 8);
}
