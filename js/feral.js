// The Kneelers in level 3's last fight (the Groom, Dec 28: “make them swarm and attack viciously”). The host's side; no three.js. horde.js moves them, and asks here what one of them does.
// They come at you from all round, and up to four at once are on you: a double swipe, a frenzy of five, or from further off a leap that comes down on both hands. Each blow lands when it does in
// the other agent's kneelers/attacks.js (royalvows.js pose; gunfire.js draws it), and follows you while it's at it: backing off isn't enough, going sideways, jumping or a wall is.
// The rest prowl round you, close, till there's room. Every number's Claude's, NOT approved.
import { CHASING, RECOVERING, WINDING } from './horde.js';
import { DECKS, FIVE } from './deckplan.js';
import { edge } from './tiers.js';
import { rayWall } from './geo.js';

export const F = {
  at: 4, // on one of you at once
  run: [6.8, 8.6], // m/s: the slowest of them, and the quickest (you: 5.5, or 8.5 sprinting)
  near: 2.1, leap: [3.4, 8.5], apart: 0.4, // m it'll swipe from, and leap from; s between leaps at the same one of you
  lead: 0.75, // s ahead of you it leaps (it's 0.9 in the air): run straight and it's got you; turn, and it hasn't
  prowl: [2.3, 3.4], // m off you it goes round, while there's no room
  reach: 1.95, slam: 2, // m
  dmg: FIVE ? [13, 22, 8] : [9, 16, 6], // (there are a lot of them in the last fight, all at once: Dec 29. It was 20, 34, 12, when there were never many)
  again: [0.25, 0.9], // s till it'll have another go
};
// Each: s into the animation it starts, when each blow lands, s from the start, and when it's done with; follow: m/s it keeps up with you while it's at it. (0 swipes, 1 leaps, 2 goes mad)
export const MAULS = [
  { from: 0.51, hits: [0.45, 1.1], long: 1.4, follow: 5.6 },
  { from: 0.45, hits: [1.21], long: 1.6, up: 0.3 },
  { from: 0.2, hits: [0.45, 0.81, 1.11, 1.43, 1.92], long: 2.2, follow: 5.8 },
];
// It's off the ground: a shot won't stop it (guns.js)
export const flying = (h, id) => { const o = h.maul?.get(id); return Boolean(o && o.n === 1 && o.t > MAULS[1].up && o.t < MAULS[1].hits[0]); };
const some = (id, k) => (id * 0.618034 * k) % 1;

// What it does this tick: [how fast, which way x, z], or nothing, and it does what anything else in the horde would
export function feral(world, h, i, { target, tid, best, level, tx, tz, dt }) {
  const all = (h.maul ??= new Map());
  const id = h.id[i];
  let o = all.get(id);
  if (o && h.state[i] !== WINDING) all.delete(id), (o = null); // (shot, or struck: that's stopped it)
  const { rand } = world;
  if (h.state[i] === CHASING && target) {
    h.cd[i] -= dt;
    const dy = Math.abs(target.y - h.y[i]);
    let on = 0;
    for (const [k, q] of all) if (h.clock - q.at > 0.2) all.delete(k); else if (q.on === tid) on++; // (dead in the middle of it: that's room for another)
    const room = on < (FIVE ? Math.min(F.at, 1 + world.players.size) : F.at);
    if (room && h.cd[i] <= 0) {
      let n = -1;
      if (best < F.near && dy < 1.2) n = rand() < 0.4 ? 2 : 0;
      else if (best > F.leap[0] && best < F.leap[1] && dy < 2.6 && h.clock - ((h.sprang ??= new Map()).get(tid) ?? -9) > F.apart && rand() < dt * 4 && open(h, i, target)) n = 1;
      if (n >= 0) {
        if (n === 1) h.sprang.set(tid, h.clock);
        all.set(id, { n, t: 0, k: 0, on: tid, got: null, at: h.clock });
        h.state[i] = WINDING, (h.t[i] = 9);
        world.events.push({ k: 'deck', what: 'maul', id, n });
        return [0, tx, tz];
      }
    }
    const side = some(id, 1) < 0.5 ? 1 : -1;
    if (level && !room && best < F.prowl[1] + 0.8) {
      // (round and round you, in and out, looking for a way in)
      const want = F.prowl[0] + (F.prowl[1] - F.prowl[0]) * (0.5 + 0.5 * Math.sin(h.clock * 2.3 + id));
      const out = Math.max(-1, Math.min(1, (best - want) * 1.4));
      return kept(h, i, 5, tx * out - tz * side, tz * out + tx * side);
    }
    // (and the way in: fanned out, so you can't have them all in front of you)
    const a = level && best < 14 ? side * (0.35 + 0.8 * some(id, 3)) * Math.max(0, Math.min(1, (best - 1.6) / 5)) : 0;
    return kept(h, i, F.run[0] + (F.run[1] - F.run[0]) * some(id, 5), tx * Math.cos(a) - tz * Math.sin(a), tx * Math.sin(a) + tz * Math.cos(a));
  }
  if (!o) return null;
  const M = MAULS[o.n];
  (o.t += dt), (o.at = h.clock);
  const p = world.players.get(o.on);
  const gone = !p || p.c.down;
  const done = (t) => { all.delete(id), (h.state[i] = RECOVERING), (h.t[i] = t), (h.cd[i] = F.again[0] + (F.again[1] - F.again[0]) * rand()); };
  if (gone && o.n !== 1) return done(0.1), [0, tx, tz];
  const off = (q) => Math.hypot(q.m.x - h.x[i], q.m.z - h.z[i]);
  if (o.n === 1) {
    if (o.t < M.up) return [0, tx, tz];
    if (!o.way) {
      if (gone) return done(0.1), [0, tx, tz];
      // (at where you'll be, near enough; and a bit short: its hands come down in front of it)
      const [x, z] = [p.m.x + (p.m.vx ?? 0) * F.lead - h.x[i], p.m.z + (p.m.vz ?? 0) * F.lead - h.z[i]];
      const d = Math.max(0.01, Math.hypot(x, z));
      o.way = [(Math.min(9, Math.max(0, d - 0.8))) / (M.hits[0] - M.up), x / d, z / d];
    }
    if (o.t < M.hits[0]) {
      // (whoever it goes into, up there)
      for (const q of world.players.values()) if (!o.got && !q.c.down && q.m.y - h.y[i] > 0.4 && q.m.y - h.y[i] < 2.4 && off(q) < 1.1) (o.got = q.id), world.hurt(q, F.dmg[1], h.x[i], h.z[i]);
      return kept(h, i, ...o.way);
    }
    if (!o.k) {
      o.k = 1;
      for (const q of world.players.values()) if (q.id !== o.got && !q.c.down && Math.abs(q.m.y - h.y[i]) < 0.7 && off(q) < F.slam && open(h, i, q.m)) world.hurt(q, F.dmg[1], h.x[i], h.z[i]);
      world.events.push({ k: 'deck', what: 'mauled', id, n: 1 });
    }
    if (o.t > M.long) done(0.15);
    return [0, tx, tz];
  }
  const d = off(p);
  if (o.k < M.hits.length && o.t >= M.hits[o.k]) {
    o.k++;
    const hit = d < F.reach && Math.abs(p.m.y - h.y[i]) < 1.1 && open(h, i, p.m) && world.hurt(p, F.dmg[o.n], h.x[i], h.z[i]);
    world.events.push({ k: 'deck', what: 'mauled', id, n: o.n, ...(hit ? { p: p.id } : {}) });
  }
  if (o.t > M.long) return done(0.1), [0, tx, tz];
  const s = Math.max(0.01, d);
  return kept(h, i, o.k < M.hits.length ? Math.max(0, Math.min(M.follow, (d - 1.3) * 9)) : 0, (p.m.x - h.x[i]) / s, (p.m.z - h.z[i]) / s);
}
// Nothing solid between it and you
function open(h, i, m) {
  const [x, y, z] = [m.x - h.x[i], (m.y ?? h.y[i]) + 0.9 - h.y[i] - 0.9, m.z - h.z[i]];
  const d = Math.hypot(x, y, z);
  return d < 0.3 || rayWall(h.x[i], h.y[i] + 0.9, h.z[i], x / d, y / d, z / d, d) >= d - 0.3;
}
// (none of them runs off the edge after you)
function kept(h, i, speed, x, z) {
  if (FIVE) return [speed, edge(h.x[i] + Math.sign(x) * 0.7, h.y[i], h.z[i]) ? 0 : x, edge(h.x[i], h.y[i], h.z[i] + Math.sign(z) * 0.7) ? 0 : z];
  const o = DECKS[0];
  if ((h.x[i] < o.x0 + 0.7 && x < 0) || (h.x[i] > o.x1 - 0.7 && x > 0)) x = 0;
  if ((h.z[i] < o.z0 + 0.7 && z < 0)) z = 0;
  return [speed, x, z];
}
