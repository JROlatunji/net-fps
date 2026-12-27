// What's through the right portal on level 3's jumps, laid out new every go (the Groom, Dec 27: where the hole is, and everything round it). It's made out of a number, so every machine that's
// told the number has the same one, like the mazes in level 2 (labmaze.js): leapsrun.js picks it, it travels in the snapshot (lp.g), and otherworld.js draws it. No three.js.
// What never moves: the cave you come in by, the pool in the middle and what's over it, the edges, and the corridor from the checkpoint on. leaps.js has the first one of these there ever
// was, and that's still what's in B and ROUTE, for what's worked out once and kept; this is dug over the top of it (J.dig), so nothing else on the station moves an inch.
import { leaps } from './leaps.js';

export const [X0, X1, Z0, Z1, Y] = [242, 266, -132, -108, -32];
export const MID = [254, -120];
export const POOL = 3.3;
export const WIDE = 1.7; // m, the hole (it was 1.4). And you can't stride over it any more: leaps.js `sheer`
const DEEP = -37; // the floor at the bottom of it
const OUT = [278, -110.9]; // where the corridor comes out
const GAP = 1.1; // m, the way in behind the rocks: along the edge
const HALL = 0.55; // half as wide as the corridor
const WALL = 0.4;

const random = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const mix = (a, b, k) => a + (b - a) * k;
const apart = (a, b, e) => a.x0 > b.x1 + e || a.x1 < b.x0 - e || a.z0 > b.z1 + e || a.z1 < b.z0 - e;
const off = (b, x, z) => Math.hypot(Math.max(b.x0 - x, 0, x - b.x1), Math.max(b.z0 - z, 0, z - b.z1));

let now = null;
export const garden = () => now ?? layGarden(1);
export function layGarden(seed) {
  if (now?.seed === seed) return now;
  const rand = random(seed);
  let G = null;
  while (!G) G = grow(rand);
  G.seed = seed;
  const J = leaps();
  const mine = J.B.filter((b) => b.x1 > X0 + 0.1 && b.x1 < OUT[0] + 0.1 && b.x0 > X0 - 0.1 && b.z0 > Z0 - 1 && b.z1 < Z1 + 1 && b.y1 < -29 && b.y1 > -40 && ['moss', 'bed', 'hedge', 'inside', 'floor'].includes(b.m));
  J.dig(mine, [...G.ground, ...G.beds, ...G.rocks, ...G.shaft]);
  // the way round, for the bots, with this one's way through it
  const i = J.ROUTE.findIndex((o) => o[0] === 9);
  G.route = [...J.ROUTE.slice(0, i), ...G.steps, ...J.ROUTE.slice(J.ROUTE.findLastIndex((o) => o[0] === 9) + 1)];
  return (now = G);
}

function grow(rand) {
  // The rocks, against one of the edges: s is along it, d is in from it
  const side = Math.floor(rand() * 4);
  const at = (s, d) => [[X0 + s, Z1 - d], [X0 + s, Z0 + d], [X1 - d, Z0 + s], [X0 + d, Z0 + s]][side];
  const block = (s0, s1, d0, d1, y1, m) => { const [a, b] = [at(s0, d0), at(s1, d1)]; return { x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]), z0: Math.min(a[1], b[1]), z1: Math.max(a[1], b[1]), y0: Y, y1, m }; };
  const [long, deep] = [mix(6.6, 8, rand()), mix(5.4, 6.8, rand())];
  let from = rand() * (24 - long);
  if (from < 1.8) from = 0;
  if (from > 24 - long - 1.8) from = 24 - long;
  if (side === 3 && from < 15.2 && from + long > 8.8) return null; // (you come in there)
  const [low, high] = [from === 0, from === 24 - long];
  const flip = low || (!high && rand() < 0.5); // (which end the way in's at. In a corner there's only the one)
  const s = (v) => (flip ? from + long - v : from + v); // along from that end of it
  const span = (a, b, ...o) => block(Math.min(s(a), s(b)), Math.max(s(a), s(b)), ...o);
  const top = Y + 2.6;
  const rocks = [span(0, 1.2, GAP, deep - 0.4, top, 'hedge'), span(0, long, deep - 0.8, deep, top, 'hedge')];
  if (!low && !high) rocks.push(span(long - 0.9, long, 0, deep, top, 'hedge'));
  const inside = low || high ? long : long - 0.9;
  // the hole, somewhere behind them
  const mid = [mix(1.2 + 1.9, inside - 1.45, rand()), mix(1.5, deep - 0.8 - 1.45, rand())];
  const [hx, hz] = at(s(mid[0]), mid[1]);
  const w = WIDE / 2;
  const hole = { x0: hx - w, x1: hx + w, z0: hz - w, z1: hz + w };
  if (hole.x1 + 0.5 > 262.4 && hole.z1 + 0.5 > -111.9) return null; // (the top of the corridor's there)
  // (not from the way in, nor from round the pool: there's always rock between you and it)
  const hid = (x, z) => { for (let k = 0; k < 1; k += 0.01) { const [u, h, v] = [mix(x, hx, k), Y + 1.6 * (1 - k), mix(z, hz, k)]; if (rocks.some((b) => u > b.x0 && u < b.x1 && h < b.y1 && v > b.z0 && v < b.z1)) return true; } return false; };
  if (![-0.9, 0, 0.9].every((k) => hid(X0, MID[1] + k)) || !Array.from({ length: 21 }, (_, i) => i * 0.3).every((a) => hid(MID[0] + Math.cos(a) * POOL, MID[1] + Math.sin(a) * POOL))) return null;
  const nook = block(from, from + long, 0, deep);
  // three mounds, wherever there's room for them
  const beds = [];
  for (let n = 0; n < 200 && beds.length < 3; n++) {
    const [a, b] = [mix(3, 5.5, rand()), mix(3, 5, rand())];
    const [x, z] = [mix(X0 + 1.5, X1 - 1.5 - a, rand()), mix(Z0 + 1.5, Z1 - 1.5 - b, rand())];
    const o = { x0: x, x1: x + a, z0: z, z1: z + b, y0: Y, y1: Y + (beds.length === 2 ? 0.6 : 0.5), m: 'bed' };
    if (off(o, ...MID) < POOL + 0.4 || !apart(o, nook, 1.8) || !apart(o, { x0: X0, x1: X0 + 9, z0: MID[1] - 2, z1: MID[1] + 2 }, 0) || beds.some((q) => !apart(o, q, 1.4))) continue;
    beds.push(o);
  }
  if (beds.length < 3) return null;
  const [door, way] = [at(s(-1), GAP / 2), at(s(1.2 + 0.55), GAP / 2)];
  const path = find([X0 + 5, MID[1]], door, [...beds, ...rocks]);
  if (!path) return null;

  // the ground, with the hole in it
  const turf = (x0, x1, z0, z1) => ({ x0, x1, z0, z1, y0: Y - 0.7, y1: Y, m: 'moss', sheer: true });
  const ground = [turf(X0, hole.x0, Z0, Z1), turf(hole.x1, X1, Z0, Z1), turf(hole.x0, hole.x1, Z0, hole.z0), turf(hole.x0, hole.x1, hole.z1, Z1)];
  // and what's under it: over to the line of the corridor, and along that
  const open = [hole, { x0: hx - HALL, x1: hx + HALL, z0: Math.min(hz, OUT[1] - HALL), z1: Math.max(hz, OUT[1] + HALL) }, { x0: hx - HALL, x1: OUT[0], z0: OUT[1] - HALL, z1: OUT[1] + HALL }];
  const shaft = burrow(open, hole);

  const step = (...o) => [9, ...o];
  const y = (p, h = Y) => [p[0], h, p[1]];
  const by = at(s(1.2 + 0.55), mid[1]);
  const steps = [
    step('walk', [X0 - 1, Y, MID[1]]), step('walk', y(path[0])), step('stand', 2.6, [260, -28, -124]), ...path.slice(1).map((p) => step('walk', y(p))),
    step('walk', y(way)), step('stand', 0.7, [hx, Y - 1, hz]), step('walk', y(by)), step('drop', [hx, DEEP, hz]), step('walk', [hx, DEEP, OUT[1]]), step('walk', [OUT[0] - 1, DEEP, OUT[1]]),
  ];
  // in: the middle of the way in, and which way you'd be going through it
  const [p, q] = [at(s(0), GAP / 2), at(s(1), GAP / 2)];
  return { rocks, beds, ground, shaft, hole, at: [hx, hz], nook, path, way, steps, gap: { at: at(s(0.6), GAP / 2), n: [q[0] - p[0], q[1] - p[1]] } };
}

// Floor, walls and a roof round some oblongs that run into one another; and the walls of the hole, up to the ground
function burrow(open, hole) {
  const wide = open.map((o) => ({ x0: o.x0 - WALL, x1: Math.min(OUT[0], o.x1 + WALL), z0: o.z0 - WALL, z1: o.z1 + WALL }));
  const cuts = (a, b) => [...new Set([...open, ...wide].flatMap((o) => [o[a], o[b]]))].sort((p, q) => p - q);
  const [xs, zs] = [cuts('x0', 'x1'), cuts('z0', 'z1')];
  const within = (list, x, z) => list.some((o) => x > o.x0 && x < o.x1 && z > o.z0 && z < o.z1);
  const list = [];
  // (each kind of thing in strips, as long as they'll go)
  const lay = (is, y0, y1, m) => {
    for (let j = 0; j < zs.length - 1; j++) for (let i = 0, a = -1; i < xs.length; i++) {
      const on = i < xs.length - 1 && is((xs[i] + xs[i + 1]) / 2, (zs[j] + zs[j + 1]) / 2);
      if (on && a < 0) a = i;
      if (!on && a >= 0) list.push({ x0: xs[a], x1: xs[i], z0: zs[j], z1: zs[j + 1], y0, y1, m }), (a = -1);
    }
  };
  const ring = { x0: hole.x0 - WALL, x1: hole.x1 + WALL, z0: hole.z0 - WALL, z1: hole.z1 + WALL };
  lay((x, z) => within(wide, x, z), DEEP - 0.4, DEEP, 'floor');
  lay((x, z) => within(wide, x, z) && !within(open, x, z), DEEP, DEEP + 2.05, 'inside');
  lay((x, z) => within(wide, x, z) && !within([hole], x, z), DEEP + 2.05, DEEP + 2.5, 'inside');
  lay((x, z) => within([ring], x, z) && !within([hole], x, z), DEEP + 2.5, Y - 0.7, 'inside');
  return list;
}

// The shortest way over the grass from a to b, round what's in the way: the corners of it
function find(a, b, solid) {
  const E = 0.5; // m, how far apart it looks
  const n = Math.round(24 / E);
  const free = (x, z) => x > X0 + 0.5 && x < X1 - 0.5 && z > Z0 + 0.5 && z < Z1 - 0.5 && solid.every((o) => off(o, x, z) > 0.5);
  const clear = (p, q) => { const d = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.1); for (let i = 0; i <= d; i++) if (!free(mix(p[0], q[0], i / d), mix(p[1], q[1], i / d))) return false; return true; };
  const spot = (k) => [X0 + (k % n) * E + E / 2, Z0 + Math.floor(k / n) * E + E / 2];
  const near = (p) => Math.floor((p[0] - X0) / E) + n * Math.floor((p[1] - Z0) / E);
  const [start, end] = [near(a), near(b)];
  const [from, cost] = [new Int32Array(n * n).fill(-1), new Float64Array(n * n).fill(1e9)];
  const todo = new Set([start]);
  cost[start] = 0;
  while (todo.size) {
    let k = -1;
    for (const o of todo) if (k < 0 || cost[o] < cost[k]) k = o;
    todo.delete(k);
    if (k === end) break;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const [x, z] = [(k % n) + i, Math.floor(k / n) + j];
      const o = x + n * z;
      if ((!i && !j) || x < 0 || z < 0 || x >= n || z >= n || (o !== end && !free(...spot(o)))) continue;
      const c = cost[k] + Math.hypot(i, j);
      if (c < cost[o] - 1e-9) (cost[o] = c), (from[o] = k), todo.add(o);
    }
  }
  if (cost[end] > 1e8) return null;
  const all = [b];
  for (let k = from[end]; k >= 0 && k !== start; k = from[k]) all.unshift(spot(k));
  all.unshift(a);
  const path = [a];
  for (let i = 0; i < all.length - 1; ) { let j = all.length - 1; while (j > i + 1 && !clear(all[i], all[j])) j--; if (!clear(all[i], all[j])) return null; path.push(all[(i = j)]); }
  return path;
}
