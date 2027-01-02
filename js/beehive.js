// Level 4's start (the Groom, Jan 2): the way down from level 3's end, and the Beehive. As plain numbers and rules, no three.js in it: beehiveview.js draws it, descent.js films the way down.
// The rocket's on its way home from the station, with Yog-Sausoth wound round the Earth behind it. It roars, and spews toxic hotdog asteroids down at you; you dodge them through the sky, and they come down
// all over Wellington, with Franks and Fran-Kthulus spilling out of them. Landing jets on, one clips you, round and round you go, and into the Beehive. Then you fight your way out of it, with the guns from
// level 3's last fight, and the dinotanks are waiting outside. (Getting into them and away is for another day: his.) Every number here is Claude's, NOT approved.
import { BRUISER, FRANK, SHIELD, WIENER, CLIMBING, KINDS, clearHorde, spawnHotdog } from './horde.js';
import { gunOf } from './guns.js';
import { rayWall } from './geo.js';

import { BEEHIVE, DESCENT_CP, HIVE, HIVE_CP, HIVE_GATE, PARKED } from './beehiveplan.js';
export { BEEHIVE, DESCENT_CP, HIVE, HIVE_CP, HIVE_GATE, PARKED };

// Where they come from: [x, z, how: 'drop' from where the roof was, or 'walk' in]
const FROM = [
  [HIVE.hole.x - 2, HIVE.hole.z - 3.5, 'drop'],
  [HIVE.hole.x + 2.5, HIVE.hole.z - 2.5, 'drop'],
  [-(HIVE.r + HIVE.hall - 1.5), 0, 'walk'],
  [HIVE.r + HIVE.hall - 1.5, 0, 'walk'],
  [-5.5, 7, 'walk'], // (out of the wreck, both sides of it)
  [5.5, 7, 'walk'],
];
// The fight: three lots of them, one after the other. How many (for four of you: fewer, or more, with fewer or more of you), what they are, and how fast they come (s apart)
export const WAVES = [
  { n: 16, kinds: [FRANK, FRANK, FRANK, WIENER], every: 0.55 },
  { n: 24, kinds: [FRANK, FRANK, WIENER, BRUISER], every: 0.45 },
  { n: 32, kinds: [FRANK, FRANK, WIENER, SHIELD, BRUISER], every: 0.38 },
];
const REST = 4; // s between them
const MOST = 28; // of them up at once
// Into it: the doors are shut, nobody's after you yet, and the first of them are on their way
export function enterHive(world, d) {
  clearHorde(world.horde);
  world.gates[HIVE_GATE] = 1;
  d.bh = { n: 0, t: -1.5, made: 0, rest: 0, open: 0, out: 0 };
}

const alive = (h) => { let n = 0; for (let i = 0; i < h.used; i++) if (h.on[i]) n++; return n; };
// Every tick
export function stepHive(world, d, dt) {
  const V = d.bh;
  if (!V) return;
  const h = world.horde;
  // (everybody's gun from level 3's last fight, and their armour: guns.js)
  for (const { c } of world.players.values()) c.gun = gunOf(c.role);
  V.t += dt;
  if (V.open) {
    V.open += dt;
    // (out on the forecourt, by the tanks: all of you that are up)
    const up = [...world.players.values()].filter((p) => !p.c.down);
    if (!V.out && up.length && up.every((p) => p.m.z < HIVE.tanks + 9)) V.out = 1, world.events.push({ k: 'hive', what: 'out' });
    return;
  }
  const W = WAVES[V.n];
  const many = Math.max(1, world.players.size);
  const want = Math.round(W.n * (0.55 + 0.15 * many)); // (4 of you: all of it)
  if (V.rest > 0) {
    if ((V.rest -= dt) <= 0) (V.rest = 0), (V.t = 0), (V.made = 0), world.events.push({ k: 'hive', what: 'wave', n: V.n });
    return;
  }
  if (V.t < 0) return;
  if (V.made < want) {
    V.next = (V.next ?? 0) - dt;
    if (V.next <= 0 && alive(h) < MOST) {
      const [x, z, how] = FROM[Math.floor(world.rand() * FROM.length)];
      const kind = W.kinds[Math.floor(world.rand() * W.kinds.length)];
      const i = spawnHotdog(h, kind, how === 'drop' ? { kind: 'drop', x, y: 0, z, spread: 1.6, from: HIVE.high - 0.6 } : { kind: 'walk', x, y: 0, z, spread: 1.2 }, true, world.rand);
      if (i >= 0) V.made++;
      V.next = W.every * (0.6 + 0.8 * world.rand()) * (4 / (2 + many));
    }
    return;
  }
  if (alive(h)) return;
  // (that lot's done: the next, or the doors)
  if (V.n + 1 < WAVES.length) return void ((V.n++), (V.rest = REST));
  V.open = dt;
  world.gates[HIVE_GATE] = 0;
  world.events.push({ k: 'hive', what: 'open' });
}
// For the snapshot: which lot, how long they've been open, and if you're out
export const packHive = (V) => ({ n: V.n, o: V.open ? Math.round(V.open * 10) / 10 : 0, ...(V.out ? { x: 1 } : {}) });

// A bot's gun (bot.js): the nearest of them it can see, a bit of a wander in its aim, and fire while it's on it
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export function hiveHands(world, p, input) {
  const made = { ...input };
  if (!p.c.gun) return made;
  const h = world.horde;
  const { m } = p;
  let best = null;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.state[i] === CLIMBING) continue;
    const [dx, dz] = [h.x[i] - m.x, h.z[i] - m.z];
    const d = Math.hypot(dx, dz);
    if (d > 26 || (best && d > best.d)) continue;
    const y = h.y[i] + KINDS[h.kind[i]].height * 0.6 - (m.y + 1.6);
    if (rayWall(m.x, m.y + 1.6, m.z, dx / d, y / d, dz / d, d) < d - 0.5) continue;
    best = { i, d, y };
  }
  made.atk = false;
  if (!best) return made;
  const { i, d, y } = best;
  const want = Math.atan2(-(h.x[i] - m.x), -(h.z[i] - m.z));
  const skill = p.guest?.skill ?? 0.5;
  const stray = (1.5 - skill) * (0.03 * Math.sin(world.time * 2.9 + p.id.length * 7 + h.id[i]) + 0.015 * Math.sin(world.time * 7.3 + h.id[i] * 3));
  const off = wrap(want - (m.yaw ?? input.yaw));
  made.yaw = want + stray;
  // (going the way it was going, looking the way it's shooting)
  const by = made.yaw - input.yaw, [f, s] = [made.f ?? 0, made.s ?? 0];
  (made.f = f * Math.cos(by) - s * Math.sin(by)), (made.s = s * Math.cos(by) + f * Math.sin(by));
  made.pitch = Math.atan2(y, Math.max(1, d));
  // (in bursts, if there's anybody real to leave some for)
  const real = [...world.players.values()].some((q) => !q.bot);
  made.atk = Math.abs(off) < 0.15 && (!real || (world.time * 0.8 + p.id.length * 0.37) % 1 < 0.55);
  // (and it keeps its distance from what's on it)
  if (d < 4.5) (made.f = -0.7), (made.s = Math.sin(world.time * 1.3 + p.id.length) * 0.6);
  return made;
}
