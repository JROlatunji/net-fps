// A wall of lids, in level 3's last fight (the Groom, Dec 28, once he'd played it: “zero reason to use the sides because everything just dies by being shot”). Pallbearers shoulder to shoulder, in step, down the middle, and Ushers
// behind them, shooting over the top. From in front there's nothing to hit. It turns a lot slower than you can get round it; or the gauntlet knocks a lid out of it, for a bit. No three.js. foes.js moves everybody else, and asks here
// where one of these ought to be. How it's done, and the numbers, are Claude's, NOT approved.
import { PALLBEARER, USHER } from './horde.js';
import { add, doing, say, slot, wrap } from './foes.js';
import { groundUnder } from './geo.js';
import { Z, edge } from './tiers.js';

export const W = { apart: 1.2, walk: 2.1, turn: 0.5, near: 1.9, back: 2.3, wide: 2, least: 2 }; // m between them; m/s; rad/s; m off you it stops; how far behind the Ushers are, and how far apart; under so many lids, and it's every man for himself
const r1 = (v) => Math.round(v * 10) / 10;

// It doesn't stop short of you: it walks right into you, and hits you with them. Nor does it stand about (the Groom, Dec 29: “The pallbearers stand with their backs against the wall, don't allow this behaviour”): one of them caught on
// something used to stop the lot of them where they were. aisle: it's a procession, first, down the middle and straight ahead, till it's this far (z)
export function addWall(world, V, [x, y, z], lids, ushers, aisle = 0) {
  const o = { n: (V.wallN = (V.wallN ?? 0) + 1), x, z, y, yaw: Math.PI, on: null, aisle, stuck: 0 };
  const put = (kind, k, of, back, wide) => {
    const f = add(world, V, kind, x - (k - (of - 1) / 2) * wide, y, z - back, { wall: o.n, place: (k - (of - 1) / 2) * wide, back });
    if (!f) return;
    doing(f, 'out', 0.6);
    if (kind === PALLBEARER) { const i = slot(world.horde, f.id); if (i >= 0) world.horde.hp[i] *= 1.5; }
  };
  for (let k = 0; k < lids; k++) put(PALLBEARER, k, lids, 0, W.apart);
  for (let k = 0; k < ushers; k++) put(USHER, k, ushers, W.back, W.wide);
  (V.walls ??= []).push(o);
  say(world, 'wall', { x: r1(x), y, z: r1(z) });
  return o;
}
const of = (V, n) => [...V.f.all.values()].filter((f) => f.wall === n);
export function stepWalls(world, V, dt, up) {
  if (!V.walls?.length) return;
  const h = world.horde;
  for (const o of V.walls) {
    const all = of(V, o.n);
    const lids = all.filter((f) => f.kind === PALLBEARER && f.lid && !f.ally);
    if (lids.length < W.least) { for (const f of all) f.wall = 0; o.done = true; continue; }
    // (they close up, when one of them goes)
    lids.sort((a, b) => a.place - b.place).forEach((f, k) => { f.place += (((k - (lids.length - 1) / 2) * W.apart) - f.place) * Math.min(1, dt * 2); });
    if (lids.some((f) => ['out'].includes(f.do))) continue;
    // (they keep together: it doesn't go on without them. And only one of them's got his slot open at a time)
    const late = Math.max(...lids.map((f) => { const i = slot(h, f.id); const p = postOf(V, f); return i < 0 ? 0 : Math.hypot(p[0] - h.x[i], p[2] - h.z[i]); }));
    // (they'll wait for one who's caught on something; but not for long)
    o.stuck = late < 0.9 ? Math.max(0, o.stuck - dt * 2) : o.stuck + dt;
    const on = late < 0.9 || o.stuck > 0.8;
    const open = lids.find((f) => f.do === 'open');
    for (const f of lids) if (open && f !== open) f.cd = Math.max(f.cd, 0.25);
    if (o.aisle) {
      if (on && !lids.some((f) => f.do === 'reel')) (o.z += W.walk * dt), (o.y = Math.max(0, groundUnder(o.x, o.z, o.y + 0.7, 0.1)));
      if (o.z > Z(o.aisle)) o.aisle = 0;
      continue;
    }
    // whoever it's after: the nearest, and it doesn't change its mind much
    let best = null;
    for (const p of up) { const d = Math.hypot(p.m.x - o.x, p.m.z - o.z) + Math.abs(p.m.y - o.y) * 3 - (o.on === p.id ? 5 : 0); if (!best || d < best.d) best = { d, p }; }
    if (!best) continue;
    o.on = best.p.id;
    const [dx, dz] = [best.p.m.x - o.x, best.p.m.z - o.z];
    const off = wrap(Math.atan2(-dx, -dz) - o.yaw);
    o.yaw += Math.max(-W.turn * dt, Math.min(W.turn * dt, off));
    if (Math.hypot(dx, dz) > W.near && Math.abs(off) < 1.5 && on && !lids.some((f) => f.do === 'reel')) {
      const [x, z] = [o.x - Math.sin(o.yaw) * W.walk * dt, o.z - Math.cos(o.yaw) * W.walk * dt];
      if (!edge(x, o.y, z) || groundUnder(x, z, o.y + 0.6) > -1) (o.x = x), (o.z = z);
      o.y = Math.max(0, groundUnder(o.x, o.z, o.y + 0.7, 0.1));
    }
  }
  V.walls = V.walls.filter((o) => !o.done);
}
// Where one of them ought to be: [x, y, z, which way the wall's facing]
export function postOf(V, f) {
  const o = f.wall && V.walls?.find((q) => q.n === f.wall);
  if (!o) return null;
  const [s, c] = [-Math.sin(o.yaw), -Math.cos(o.yaw)];
  return [o.x - c * f.place - s * f.back, o.y, o.z + s * f.place - c * f.back, o.yaw];
}
