// The level's solid geometry as plain numbers (no three.js), for the shared
import { SEG } from './labmaze.js';
import { STAND } from './pewplan.js';
// sim: axis-aligned boxes in a spatial hash, "pits" (places where the
// ground is lower than y = 0: the subway, the water),
// and "gates" (sets of boxes that come and go: the police barriers, the
// train). Players (sim.js), hotdogs (horde.js) and pathfinding (nav.js) all
// ask this module what's solid and where the ground is.
//
// A box: { min: {x,y,z}, max: {x,y,z}, kind, style, gate }. With a `gate`,
// it's only solid while that gate is on (see setGates).

const CELL = 4; // m per hash cell
const cells = new Map(); // cell key → box indices
let BOXES = [];
let PITS = []; // { x0, x1, z0, z1, y }: the last pit that holds a point wins
let gates = {}; // gate name → on (truthy) / off
let stamp = 1;
let seen = new Uint32Array(0);

const key = (cx, cz) => (cx + 4096) * 8192 + (cz + 4096);

// Load the level (level1.js calls this once, at import)
export function setGeometry(boxes, pits) {
  BOXES = boxes;
  PITS = pits;
  cells.clear();
  seen = new Uint32Array(boxes.length);
  boxes.forEach((b, i) => {
    // (span: anywhere it might ever be, for one that moves about: pewplan.js)
    const x0 = Math.floor((b.span?.x0 ?? b.min.x) / CELL);
    const x1 = Math.floor((b.span?.x1 ?? b.max.x) / CELL);
    const z0 = Math.floor((b.span?.z0 ?? b.min.z) / CELL);
    const z1 = Math.floor((b.span?.z1 ?? b.max.z) / CELL);
    for (let cx = x0; cx <= x1; cx++) {
      for (let cz = z0; cz <= z1; cz++) {
        const k = key(cx, cz);
        let list = cells.get(k);
        if (!list) cells.set(k, (list = []));
        list.push(i);
      }
    }
  });
}

// Which gates are on: the world's own object, so changes show at once
export function setGates(state) {
  gates = state ?? {};
}
export const gateOn = (name) => Boolean(gates[name]);

// (seg: a rack in level 2's maze, there or not: labmaze.js; pew: one of the pews in its church: pewplan.js)
export const live = (b) => (b.seg !== undefined ? SEG.on[b.seg] === 1 : b.pew !== undefined ? STAND.on[b.pew] === 1 : !b.gate || Boolean(gates[b.gate]));

// Call fn(box) for every solid box whose footprint meets the rectangle
// (each box once). Return true from fn to stop early. `all`: gated boxes
// too, on or off (pathfinding plans for both).
export function eachBox(minX, minZ, maxX, maxZ, fn, all = false) {
  stamp = (stamp + 1) >>> 0 || 1;
  const x0 = Math.floor(minX / CELL);
  const x1 = Math.floor(maxX / CELL);
  const z0 = Math.floor(minZ / CELL);
  const z1 = Math.floor(maxZ / CELL);
  for (let cx = x0; cx <= x1; cx++) {
    for (let cz = z0; cz <= z1; cz++) {
      const list = cells.get(key(cx, cz));
      if (!list) continue;
      for (const i of list) {
        if (seen[i] === stamp) continue;
        seen[i] = stamp;
        const b = BOXES[i];
        if (!all && !live(b)) continue;
        if (b.max.x <= minX || b.min.x >= maxX || b.max.z <= minZ || b.min.z >= maxZ) continue;
        if (fn(b)) return;
      }
    }
  }
}

// The ground itself at (x, z), ignoring boxes: 0, or a pit's floor
export function groundBase(x, z) {
  let y = 0;
  for (const p of PITS) if (x >= p.x0 && x < p.x1 && z >= p.z0 && z < p.z1) y = p.y;
  return y;
}

// The highest surface under (x, z) at or below `maxY`: the ground or a box top
// (within `r` of the point)
export function groundUnder(x, z, maxY, r = 0) {
  let y = groundBase(x, z);
  eachBox(x - r - 1e-3, z - r - 1e-3, x + r + 1e-3, z + r + 1e-3, (b) => {
    if (b.max.y <= maxY && b.max.y > y) y = b.max.y;
  });
  return y;
}

// Is the point inside a solid box? (people: one that only stops people, and you can't see it: over the barricades in the bride's church. What's thrown, what you can
// see and hit, and her guests, all get by)
export function solidAt(x, y, z) {
  let hit = false;
  eachBox(x - 1e-3, z - 1e-3, x + 1e-3, z + 1e-3, (b) => {
    if (y > b.min.y && y < b.max.y && !b.people) return (hit = true);
    return false;
  });
  return hit || y < groundBase(x, z) - 0.05;
}

// Line of sight: no solid box between two points (sampled every 0.4 m)
export function clearLine(ax, ay, az, bx, by, bz) {
  const d = Math.hypot(bx - ax, by - ay, bz - az);
  const n = Math.ceil(d / 0.4);
  for (let i = 1; i < n; i++) {
    const t = i / n;
    if (solidAt(ax + (bx - ax) * t, ay + (by - ay) * t, az + (bz - az) * t)) return false;
  }
  return true;
}

// Ray against the boxes: distance to the first solid box along a ray, or
// `range` if none (the cork gun stops at walls)
export function rayWall(ox, oy, oz, dx, dy, dz, range) {
  const len = Math.hypot(dx, dy, dz) || 1;
  dx /= len; dy /= len; dz /= len;
  let best = range;
  const minX = Math.min(ox, ox + dx * range);
  const maxX = Math.max(ox, ox + dx * range);
  const minZ = Math.min(oz, oz + dz * range);
  const maxZ = Math.max(oz, oz + dz * range);
  eachBox(minX, minZ, maxX, maxZ, (b) => {
    if (b.people) return false;
    // slab test
    let t0 = 0;
    let t1 = best;
    for (const [o, d, lo, hi] of [[ox, dx, b.min.x, b.max.x], [oy, dy, b.min.y, b.max.y], [oz, dz, b.min.z, b.max.z]]) {
      if (Math.abs(d) < 1e-9) {
        if (o < lo || o > hi) return false;
        continue;
      }
      let a = (lo - o) / d;
      let c = (hi - o) / d;
      if (a > c) [a, c] = [c, a];
      t0 = Math.max(t0, a);
      t1 = Math.min(t1, c);
      if (t0 > t1) return false;
    }
    if (t0 < best) best = t0;
    return false;
  });
  // the ground
  if (dy < 0) {
    const g = groundBase(ox, oz);
    const t = (g - oy) / dy;
    if (t > 0 && t < best) best = t;
  }
  return best;
}

export const boxes = () => BOXES;
export const pits = () => PITS;

// Is anything solid within r of the point (the ground too)? `more`: boxes the
// sim doesn't know about, to count as solid as well
export function snug(x, y, z, r, more = []) {
  if (y < groundBase(x, z) + r) return true;
  let hit = false;
  const meets = (b) => y > b.min.y - r && y < b.max.y + r && x > b.min.x - r && x < b.max.x + r && z > b.min.z - r && z < b.max.z + r;
  eachBox(x - r, z - r, x + r, z + r, (b) => meets(b) && (hit = true));
  return hit || more.some(meets);
}

// How far a ball of radius r gets from one point toward another before it
// touches something (m; the whole way if nothing's there)
export function rollTo(ax, ay, az, bx, by, bz, r, more) {
  const len = Math.hypot(bx - ax, by - ay, bz - az);
  const step = 0.12;
  let got = 0;
  for (let d = step; ; d += step) {
    const k = Math.min(1, d / (len || 1));
    if (snug(ax + (bx - ax) * k, ay + (by - ay) * k, az + (bz - az) * k, r, more)) return got;
    got = Math.min(d, len);
    if (k >= 1) return len;
  }
}
