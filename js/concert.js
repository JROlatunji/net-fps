// Ghrill's concert, in level 3's last fight (the Groom, Dec 29: “This final stage with Ghrill also has to be the choir! Make it musical, make the choir sing and fire in the same tune and beat as the music”; “she resummons her choir. Killing
// her provides relief from ranged attacks from her choir”). The host's side: who sings when, and what comes out of them. Everything's on the beat of his Hard-Wired Pursuit, 120 a minute, 2 s to a bar: a bar's told to everybody a bar ahead
// (`phrase`), so each of you hears it in time with the music you're hearing (choirsong.js), and it's fired on the same beat. What they do is Claude's, NOT approved.
//   Three rounds of it (the Groom, Jan 2: “choir shielding Ghrill (she's invulnerable until all 6 are defeated)”). Six of them, all round the top tier, each with a line of light to her: and while there's one left, nothing touches her, and
//   she's holding on to the cake, so the magnet stops where it is (gunfight.js hill). You can only hurt one while it's singing, and they take turns, every other one of them, a bar each: so it's the music that tells you who. All six, and
//   she's open, for a few bars; take a third off her, and the cake comes on; and she has another six up. C.turns: 0, and you can hurt them whenever.
import { SINGER, damageHotdog } from './horde.js';
import { clearLine } from './geo.js';
import { HILL, Z } from './tiers.js';
import { add, doing, face, fire, say, slot } from './foes.js';

export const C = {
  bar: 2, intro: 4, // s; and s from when the magnet goes in till the first note: the music drops out, and comes back in on it
  many: 6, turns: 1, // of them, however many of you; and if they take turns at being open to you
  open: [9, 8, 7], again: 2, // s she's open, each round, if you don't get a third off her first; and s after you have till there's more of them
  lurch: 3, // s of the magnet's, that the cake comes on by when she's hurt
  hp: (n) => 0.3 + 0.2 * Math.max(1, n), v: 15, dmg: 13, her: { v: 13, dmg: 17 },
};
// Where they are: all round it. Out past either organ, at the corners, and out over the tier below. There's nowhere you can stand and see all of them, and least of all by the plug. [x, y, z]
const STALLS = [[-18, 5.2, 59.6], [6.5, 5.6, 45.6], [13.4, 6.2, 51], [-6.5, 5.6, 45.6], [-13.4, 6.2, 51], [18, 5.2, 59.6]];
export const stalls = () => STALLS.map(([x, y, z]) => [x, y, Z(z)]);
// Who's singing, a bar at a time: every other one of them, and then the rest. And what comes out of them, by the eighth: twice a bar, and then four times. s: which of them it is (the rest hum: choirsong.js)
export const turnOf = (bar, s) => (((bar % 2) + 2) % 2) === s % 2;
export const PARTS = [0, 1, 2, 3].map((b) => (s, of, e) => turnOf(b, s) && (b < 2 ? e % 4 === 0 : e % 2 === 0));
const singers = (V) => [...V.f.all.values()].filter((f) => f.kind === SINGER && f.stall !== undefined);

export function openConcert(world, V, many) {
  V.con = { t0: world.time + C.intro, n: C.many, e: -1, round: 0, up: 1, wait: 0 };
  say(world, 'overture', { long: C.intro });
  summon(world, V);
}
function summon(world, V) {
  const at = stalls(V.con.n);
  at.forEach(([x, y, z], k) => {
    const f = add(world, V, SINGER, x, y - 3, z, { stall: k, top: y });
    if (f) world.horde.hp[slot(world.horde, f.id)] *= C.hp(world.players.size), doing(f, 'rise', 1.2), say(world, 'perch', { id: f.id, x, z });
  });
  V.con.up = 1;
}
// Every tick, while the hill's being held
export function stepConcert(world, V, dt, up, many) {
  const K = V.con;
  if (!K || K.over) return;
  const h = world.horde;
  const all = singers(V);
  for (const f of all) {
    const i = slot(h, f.id);
    if (i < 0) continue;
    if (f.do === 'rise') h.y[i] = f.top - 3 * Math.max(0, f.t / 1.2); else h.y[i] = f.top + 0.12 * Math.sin(world.time * 3.14 + f.stall);
    if (f.t <= 0 && f.do !== 'rest') doing(f, 'rest', 0);
    face(h, i, HILL.x - h.x[i], HILL.z - h.z[i], 4, dt);
  }
  const now = world.time - K.t0;
  const bar_ = Math.floor(now / C.bar), L = V.boss?.what === 'ghrill' && !V.boss.dead && V.boss.do !== 'dying' ? V.boss : null;
  // (whose turn it is: and nobody can touch the rest)
  for (const f of all) f.still = f.do === 'rise' || (C.turns && !(now >= 0 && turnOf(bar_, f.stall))) ? 1 : 0;
  if (!all.length && K.up) {
    // (that's all six. She's open)
    (K.up = 0), (K.wait = C.open[Math.min(2, K.round)]);
    if (L) doing(L, 'stun', K.wait), say(world, 'hushed', { id: L.id });
  }
  if (!K.up && L) {
    K.wait -= dt;
    if (L.stage > K.round) (K.round = L.stage), (K.wait = C.again), (V.charge += C.lurch), say(world, 'lurch', { id: L.id, n: K.round });
    if (K.wait <= 0 && ((now % C.bar) + C.bar) % C.bar < 0.1) say(world, 'summon', { id: L.id }), summon(world, V), doing(L, 'sing');
  }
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
    if (f.do === 'rise' || !part(f.stall, K.n, e % 8)) continue; // (the last round of it, it's all of them harder)
    const i = slot(h, f.id);
    if (i >= 0) doing(f, 'sing', bar % 4 === 3 ? 1.4 : 0.42), sing([h.x[i] - Math.sin(h.yaw[i]) * 0.5, h.y[i] + 1.62, h.z[i] - Math.cos(h.yaw[i]) * 0.5], f.id, f.stall + bar, C.v + 1.5 * K.round, C.dmg);
  }
  // and her, with all of them: on the first of the last bar of every four, and the third beat of the second
  if (L?.do === 'sing' && ((bar % 4 === 3 && e % 8 === 0) || (bar % 4 === 1 && e % 8 === 4))) {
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
