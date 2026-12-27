// What the TV's camera (game.js observe) can't go through. Everywhere but level 3's jumps that's the map's (geo.js). Out there the ground's no such thing, and what's solid is leaps.js's own:
// asked of the map, everything under y = 0 was underground, and the camera shut up tight against whoever it was filming (Dec 27).
import * as geo from './geo.js';
import { leaps } from './leaps.js';

const CELL = 8;
let grid = null;
let [n, from] = [0, null];
// everything out there that stands still, by where it is
function near(x0, z0, x1, z1) {
  const { B } = leaps();
  if (from !== B || n !== B.length) {
    (from = B), (n = B.length), (grid = new Map());
    for (const b of B) for (let i = Math.floor(b.x0 / CELL); i <= Math.floor(b.x1 / CELL); i++) for (let k = Math.floor(b.z0 / CELL); k <= Math.floor(b.z1 / CELL); k++) {
      const at = i * 10007 + k;
      grid.has(at) ? grid.get(at).push(b) : grid.set(at, [b]);
    }
  }
  const out = new Set();
  for (let i = Math.floor(x0 / CELL); i <= Math.floor(x1 / CELL); i++) for (let k = Math.floor(z0 / CELL); k <= Math.floor(z1 / CELL); k++) for (const b of grid.get(i * 10007 + k) ?? []) out.add(b);
  return out;
}

// How far along a line you'd get before something, for a ball of radius r (each box, that much bigger); far, if there's nothing. From inside something: 0
function ray(x, y, z, dx, dy, dz, far, r = 0) {
  let best = far;
  const l = Math.hypot(dx, dy, dz) || 1;
  const d = [dx / l, dy / l, dz / l];
  const [ex, ez] = [x + d[0] * far, z + d[2] * far];
  for (const b of near(Math.min(x, ex) - r, Math.min(z, ez) - r, Math.max(x, ex) + r, Math.max(z, ez) + r)) {
    let [t0, t1] = [0, best];
    for (const [o, v, lo, hi] of [[x, d[0], b.x0 - r, b.x1 + r], [y, d[1], b.y0 - r, b.y1 + r], [z, d[2], b.z0 - r, b.z1 + r]]) {
      if (Math.abs(v) < 1e-9) {
        if (o <= lo || o >= hi) t0 = Infinity;
        continue;
      }
      const [p, q] = [(lo - o) / v, (hi - o) / v];
      (t0 = Math.max(t0, Math.min(p, q))), (t1 = Math.min(t1, Math.max(p, q)));
    }
    if (t0 < t1) best = t0;
  }
  return best;
}
const space = {
  snug(x, y, z, r) {
    for (const b of near(x - r, z - r, x + r, z + r)) if (x > b.x0 - r && x < b.x1 + r && y > b.y0 - r && y < b.y1 + r && z > b.z0 - r && z < b.z1 + r) return true;
    return false;
  },
  rollTo: (ax, ay, az, bx, by, bz, r) => ray(ax, ay, az, bx - ax, by - ay, bz - az, Math.hypot(bx - ax, by - ay, bz - az), r),
  rayWall: (x, y, z, dx, dy, dz, far) => ray(x, y, z, dx, dy, dz, far),
  clearLine: (ax, ay, az, bx, by, bz) => { const l = Math.hypot(bx - ax, by - ay, bz - az); return ray(ax, ay, az, bx - ax, by - ay, bz - az, l) >= l; },
};
export const roomFor = (game) => (game.director?.st === 'leaps' ? space : geo);
