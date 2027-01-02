// Level 4's white room, as numbers (the Groom, Jan 2: “let us drive the Dinotanks around the level”): how big it is, how high the floor is anywhere in it, the ramps, and the targets. hangar.js
// draws it, hog.js drives on it. The tanks' end is flat; past that there's hills, a washboard, ramps to jump, and the walls curve up at the bottom. All of it's Claude's, NOT approved.
export const ROOM = { x0: -130, x1: 130, z0: -25, z1: 205, high: 46 };
export const CELL = 5;
export const COLS = (ROOM.x1 - ROOM.x0) / CELL, ROWS = (ROOM.z1 - ROOM.z0) / CELL;
const HILLS = [[-72, 92, 30, 7], [30, 78, 20, 3.5], [74, 128, 36, 11], [-34, 160, 30, 8], [22, 172, 22, 4.5]]; // x, z, how far across, how high
const ease = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k));
function rise(x, z) {
  let h = 0;
  for (const [a, b, r, high] of HILLS) { const d = Math.hypot(x - a, z - b) / r; if (d < 1) h += high * (0.5 + 0.5 * Math.cos(Math.PI * d)); }
  // (a washboard, down one side)
  if (x > 92 && x < 112 && z > 30 && z < 92) h += Math.round((z - ROOM.z0) / CELL) % 2 ? 0.9 : 0;
  const wall = Math.min(x - ROOM.x0, ROOM.x1 - x, ROOM.z1 - z);
  const e = Math.max(0, 1 - wall / 20) * ease((z - 20) / 20);
  return h + 9 * e * e;
}
export const grid = Array.from({ length: ROWS + 1 }, (_, j) => Array.from({ length: COLS + 1 }, (_, i) => rise(ROOM.x0 + i * CELL, ROOM.z0 + j * CELL)));
// Ramps: x, z, which way's up it, how wide, how long, how high; flat: a block, level on top
export const RAMPS = [
  { x: 0, z: 46, yaw: 0, w: 14, l: 18, h: 5 }, { x: 0, z: 96, yaw: Math.PI, w: 18, l: 24, h: 5 },
  { x: -52, z: 40, yaw: Math.PI / 2, w: 12, l: 16, h: 3.4 }, { x: 60, z: 50, yaw: -Math.PI / 2, w: 12, l: 16, h: 3.4 },
  { x: -104, z: 52, yaw: 0, w: 16, l: 26, h: 8 }, { x: -104, z: 75, yaw: 0, w: 16, l: 20, h: 8, flat: true }, { x: -104, z: 98, yaw: Math.PI, w: 16, l: 26, h: 8 },
  { x: 66, z: 180, yaw: -Math.PI / 2, w: 14, l: 18, h: 6 },
].map((r) => ({ ...r, s: Math.sin(r.yaw), c: Math.cos(r.yaw) }));
const STEP = 1.5; // m: any more than this over you's a wall, not a floor
// A list of those, as something to drive on: over(x, z, y, h) how high it is there, for something at y, if the ground's at h; shove: out of whatever it's run into the side of. y: what it's stood on
export function raised(list) {
  const all = list.map((r) => ({ y: 0, ...r, s: Math.sin(r.yaw), c: Math.cos(r.yaw), reach: Math.hypot(r.w, r.l) / 2 + 12 }));
  const local = (r, x, z) => { const [dx, dz] = [x - r.x, z - r.z]; return [dx * r.c - dz * r.s, dx * r.s + dz * r.c]; };
  const top = (r, f) => r.y + (r.flat ? r.h : (r.h * (f + r.l / 2)) / r.l);
  return {
    all,
    over(x, z, y, h) {
      for (const r of all) {
        if (Math.abs(x - r.x) > r.reach || Math.abs(z - r.z) > r.reach) continue;
        const [a, f] = local(r, x, z);
        if (Math.abs(a) > r.w / 2 || Math.abs(f) > r.l / 2) continue;
        const t = top(r, f);
        if (t > h && t - y < STEP) h = t;
      }
      return h;
    },
    shove(x, z, y, radius) {
      for (const r of all) {
        if (Math.abs(x - r.x) > r.reach || Math.abs(z - r.z) > r.reach) continue;
        const [a, f] = local(r, x, z), [na, nf] = [Math.max(-r.w / 2, Math.min(r.w / 2, a)), Math.max(-r.l / 2, Math.min(r.l / 2, f))];
        if (top(r, nf) - y < STEP) continue;
        let [da, df] = [a - na, f - nf], d = Math.hypot(da, df);
        if (d >= radius) continue;
        if (d < 1e-4) { const [x1, z1] = [r.w / 2 - Math.abs(a), r.l / 2 - Math.abs(f)]; x1 < z1 ? ((da = Math.sign(a) || 1), (df = 0), (d = -x1)) : ((df = Math.sign(f) || 1), (da = 0), (d = -z1)); }
        else (da /= d), (df /= d);
        const k = radius - d;
        return [(da * r.c + df * r.s) * k, (-da * r.s + df * r.c) * k];
      }
      return null;
    },
  };
}
const ramps = raised(RAMPS);

export function floor(x, z) {
  const u = Math.max(0, Math.min(COLS - 1e-6, (x - ROOM.x0) / CELL)), v = Math.max(0, Math.min(ROWS - 1e-6, (z - ROOM.z0) / CELL));
  const [i, j] = [Math.floor(u), Math.floor(v)], [a, b] = [u - i, v - j];
  const [p, q, r, s] = [grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]];
  return a >= b ? p + (q - p) * a + (r - q) * b : p + (r - s) * a + (s - p) * b; // (as the mesh is cut: hangar.js)
}
// How high it is there, for something that's at y (or from above)
export const height = (x, z, y = Infinity) => ramps.over(x, z, y, floor(x, z));
// Out of whatever it's run into the side of: [dx, dz], or nothing
export const shove = ramps.shove;
// What there is to shoot at: x, z
export const TARGETS = [[-20, 60], [20, 60], [0, 72], [-38, 76], [44, 84], [70, 92], [-72, 92], [-60, 120], [-104, 76], [74, 128], [20, 120], [-10, 130], [-34, 160], [0, 190], [60, 156], [100, 110], [102, 170], [-96, 150], [-86, 180], [30, 186]];

// All of that, as a place to drive (hog.js, hangar.js): which way's out of it, where the tanks stand, and where you start
const LINE = [1, 0, 6, 3, 4, 7, 5, 2]; // (as they go together, from her right hand to her left)
export const PROVING = {
  name: 'room', bounds: ROOM, height, shove, targets: TARGETS,
  park: (seat) => [(LINE.indexOf(seat) - 3.5) * 8.2, -9, 0],
  home: (n) => [(n - 3.5) * 1.7, 17, Math.PI],
  // (the rest of the party, on your own)
  idle: (i) => [(i - 3) * 5.4 + (i % 2), 7.5 + 2.6 * ((i * 5) % 3), Math.PI + Math.sin(i * 7)],
};
