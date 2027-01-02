// Ghrill's concert, in level 3's last fight (the Groom, Dec 29: “This final stage with Ghrill also has to be the choir! Make it musical, make the choir sing and fire in the same tune and beat as the music”; “she resummons her choir. Killing
// her provides relief from ranged attacks from her choir”). The host's side: who sings when, and what comes out of them. Everything's on the beat of his Hard-Wired Pursuit, 120 a minute, 2 s to a bar: a bar's told to everybody a bar ahead
// (`phrase`), so each of you hears it in time with the music you're hearing (choirsong.js), and it's fired on the same beat. What they do is Claude's, NOT approved.
//   And it's the choir that's shielding her: the one lot of them, and each has hidden in a bubble (ranks.js CHOIR), with a line of light from it to her (rites.js). Nothing touches her while there's one left. Pop a bubble and it comes up out of
//   it and sings at you, and you can shoot it whenever you like; that's all of them, and she's open, till she's dead. So it's for you to say: one bubble at a time, or a few at once, and quicker (the Groom, Jan 2).
import { SINGER } from './horde.js';
import { clearLine, solidAt } from './geo.js';
import { add, doing, face, fire, say, slot } from './foes.js';

export const C = {
  bar: 2, intro: 4, // s; and s from when the magnet goes in till the first note: the music drops out, and comes back in on it
  her_: 3, // s in that she comes up
  up: 2.3, rise: 1.1, // m over where its bubble was that it sings from, and s to get up there
  stun: 3, // s she's reeling, when the last of them goes
  hp: (n) => 0.45 + 0.2 * Math.max(1, n), v: 15, dmg: 13, her: { v: 13, dmg: 17 },
};
// Who's singing, a bar at a time: every other one of them, and then the rest. And what comes out of them, by the eighth: twice a bar, and then four times. s: which of them it is (the rest hum: choirsong.js)
export const turnOf = (bar, s) => (((bar % 2) + 2) % 2) === s % 2;
export const PARTS = [0, 1, 2, 3].map((b) => (s, of, e) => turnOf(b, s) && (b < 2 ? e % 4 === 0 : e % 2 === 0));
const singers = (V) => [...V.f.all.values()].filter((f) => f.kind === SINGER && f.stall !== undefined);

// orbs: the bubbles there are; one of them goes in each, across from whoever else is in there
export function openConcert(world, V, orbs) {
  V.con = { t0: world.time + C.intro, n: orbs.length, e: -1 };
  say(world, 'overture', { long: C.intro });
  const h = world.horde;
  orbs.forEach((o, k) => {
    let at = [o.at[0], o.at[2] - 1.5];
    for (let n = 0; n < 16; n++) {
      const a = k * 2.4 + n * 0.39, [x, z] = [o.at[0] + 1.5 * Math.sin(a), o.at[2] + 1.5 * Math.cos(a)];
      let near = 9;
      for (let i = 0; i < h.used; i++) if (h.on[i]) near = Math.min(near, Math.hypot(h.x[i] - x, h.z[i] - z) + (h.kind[i] === SINGER ? 9 : 0) + (h.id[i] === o.id ? 9 : 0));
      if (near > 0.9 && !solidAt(x, o.at[1] + 0.8, z)) { at = [x, z]; break; }
    }
    const f = add(world, V, SINGER, at[0], o.at[1] + 0.15, at[1], { stall: k, hid: o.id, base: o.at[1] });
    if (f) h.hp[slot(h, f.id)] *= C.hp(world.players.size);
  });
}
// Every tick, from when it's in
export function stepConcert(world, V, dt, up) {
  const K = V.con;
  if (!K || K.over) return;
  const h = world.horde;
  const all = singers(V);
  const out = [];
  for (const f of all) {
    const i = slot(h, f.id);
    if (i < 0) continue;
    // (in there, it only waits. Its bubble's gone: and up it comes)
    if (f.hid) { h.y[i] = f.base + 0.15 + 0.06 * Math.sin(world.time * 3.14 + f.stall); continue; }
    if (f.do === 'reel') continue;
    if (f.since_ === undefined) (f.since_ = 0), doing(f, 'rise', C.rise), say(world, 'perch', { id: f.id, x: h.x[i], z: h.z[i] });
    f.since_ += dt;
    const u = Math.min(1, f.since_ / C.rise);
    h.y[i] = f.base + 0.15 + C.up * u * u * (3 - 2 * u) + 0.12 * Math.sin(world.time * 3.14 + f.stall);
    if (f.t <= 0 && f.do !== 'rest') doing(f, 'rest', 0);
    const p = up.reduce((a, q) => { const d = Math.hypot(q.m.x - h.x[i], q.m.z - h.z[i]); return !a || d < a.d ? { d, m: q.m } : a; }, null);
    if (p) face(h, i, p.m.x - h.x[i], p.m.z - h.z[i], 4, dt);
    if (u >= 1) out.push(f);
  }
  const now = world.time - K.t0;
  const L = V.boss?.what === 'ghrill' && !V.boss.dead && V.boss.do !== 'dying' ? V.boss : null;
  // (that's the last of them. She's open, and she stays open)
  if (!all.length && !K.done && L && L.do !== 'come') (K.done = 1), doing(L, 'stun', C.stun), say(world, 'hushed', { id: L.id });
  const e = Math.floor(now / (C.bar / 8));
  if (e === K.e) return;
  K.e = e;
  const bar = Math.floor(e / 8);
  // (a bar ahead)
  if (((e % 8) + 8) % 8 === 0 && bar >= -1) say(world, 'phrase', { b: bar + 1, s: out.map((f) => [f.id, f.stall]), of: K.n });
  if (e < 0) return;
  const part = PARTS[bar % 4];
  // who it's for: whoever's nearest, that it can see
  const sing = (from, by, k, v, dmg, off = 0) => {
    const can = [...up].sort((a, b) => Math.hypot(a.m.x - from[0], a.m.z - from[2]) - Math.hypot(b.m.x - from[0], b.m.z - from[2])).filter((p) => clearLine(...from, p.m.x, p.m.y + 1.2, p.m.z));
    const p = can.length && can[k % Math.min(can.length, 4)];
    if (!p) return false;
    const t = (Math.hypot(p.m.x - from[0], p.m.z - from[2]) / v) * 0.45;
    fire(world, V, 8, from, [p.m.x + (p.m.vx ?? 0) * t, p.m.y + 1, p.m.z + (p.m.vz ?? 0) * t], v, dmg, by, off);
    return true;
  };
  for (const f of out) {
    if (!part(f.stall, K.n, e % 8)) continue;
    const i = slot(h, f.id);
    if (i >= 0) doing(f, 'sing', bar % 4 === 3 ? 1.4 : 0.42), sing([h.x[i] - Math.sin(h.yaw[i]) * 0.5, h.y[i] + 1.62, h.z[i] - Math.cos(h.yaw[i]) * 0.5], f.id, f.stall + bar, C.v, C.dmg);
  }
  // and her, with all of them: on the first of the last bar of every four, and the third beat of the second
  if (L?.do === 'sing' && ((bar % 4 === 3 && e % 8 === 0) || (bar % 4 === 1 && e % 8 === 4))) {
    const i = slot(h, L.id);
    if (i >= 0) L.n++, [-0.16, 0, 0.16].forEach((off) => sing([h.x[i], h.y[i] + 4.3, h.z[i] - 0.6], L.id, bar, C.her.v, C.her.dmg, off));
  }
}
