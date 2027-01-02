// Driving from Wellington to Eastbourne (the Groom, Jan 2: “put the Dinotanks at the beginning of this asset and let us drive”). The road and everything beside it's Codex's (eastbourne.js); this is
// what's solid about it, where the tanks stand, and who follows who. **Nothing happens at the end of it, yet** (his: it's a draft). hangar.js has the rest, the same as in the white room. Everything here's by how far along the road it is (d, m)
// and how far off the middle of it (side, m: + is the harbour's). The numbers are Claude's, NOT approved.
import * as T from 'three';
import { YARDS, frame, length, makeHarbour, shore, width, yard } from './eastbourne.js';
import { raised } from './proving.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// The road, every two metres, and which bits of it are anywhere near where
const STEP = 2, CELL = 64, N = Math.floor(length / STEP);
const road = Array.from({ length: N + 1 }, (_, i) => { const d = i * STEP, p = frame(d), [x, y, z] = p(), [a, , b] = p(0, 0, 1); return { d, x, y, z, fx: a - x, fz: b - z, ...shore(d) }; });
const near = new Map(), key = (x, z) => Math.floor(x / CELL) * 4096 + Math.floor(z / CELL);
for (const s of road) for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const k = key(s.x + i * CELL, s.z + j * CELL); near.has(k) ? near.get(k).push(s) : near.set(k, [s]); }
const last = { x: NaN, z: NaN, at: null };
// Where on it somewhere is: { d, side, y: how high the road is there, s: that bit of it, over: how far past either end }
export function locate(x, z) {
  if (last.x === x && last.z === z) return last.at;
  let s = null, best = Infinity;
  for (const o of near.get(key(x, z)) ?? road) { const q = (o.x - x) ** 2 + (o.z - z) ** 2; if (q < best) (best = q), (s = o); }
  const [dx, dz] = [x - s.x, z - s.z], on = dx * s.fx + dz * s.fz, n = road[clamp(Math.round(s.d / STEP) + (on < 0 ? -1 : 1), 0, N)], k = clamp(Math.abs(on) / STEP, 0, 1), d = s.d + clamp(on, -STEP, STEP);
  const over = s.d <= 0 && on < 0 ? on : s.d >= N * STEP && on > 0 ? on : 0;
  Object.assign(last, { x, z, at: { d, side: -dx * s.fz + dz * s.fx, y: s.y + (n.y - s.y) * k, s, over } });
  return last.at;
}
const bridge = (d) => d > 2538 && d < 2602;
const SEA = -2.6; // (as far under as a tank goes before it's fetched out)
// --- What's on the open ground (eastbourne.js YARDS) ---
const facing = (d) => { const s = road[clamp(Math.round(d / STEP), 0, N)]; return Math.atan2(s.fx, s.fz); };
// d and side; turn: which way's up it, from the way the road goes; how wide, how long, how high. flat: a block, level on top
const BOX = [0xc64c37, 0x2f6f9e, 0xe0a22e, 0x2f8a6b, 0x8a4f9e, 0xd9d4c4];
const box = (d, side, turn, h, color = 0) => ({ d, side, turn, w: 6.4, l: 15, h, flat: true, color: BOX[color % 6] });
const ramp = (d, side, turn, w, l, h) => ({ d, side, turn, w, l, h });
// Each of them's two big things to go round, with room all the way round both, so there's a figure of eight to drive (docs/halo-3-vehicle-levels.md): [how far along, how far out] the middles of them are
export const ROUND = { containers: [[1095, 108], [1290, 108]], beach: [[2180, 92], [2362, 92]] };
// (a ring of stacks, its corners cut off; high: how many up, along each side)
const ring = ([d, side], along, high) => [
  ...along.flatMap((u, i) => [-1, 1].map((k) => box(d + u, side + k * 35, 0, high[i] * 3, i + (k > 0 ? 3 : 0)))),
  ...[-1, 1].flatMap((u) => [-1, 1].map((k) => box(d + u * 33, side + k * 28, -u * k * 0.9, 6, u + k + 2))),
];
const [[A, As], [B, Bs]] = ROUND.containers;
const ON = [
  // the container yard. Round the first, or straight through the middle of it, off one ramp and on to the other
  ...ring([A, As], [-16, 0, 16], [2, 3, 2]), ramp(A - 22, As, 0, 16, 20, 5), ramp(A + 22, As, Math.PI, 16, 20, 5),
  // round the second, or along the top of it; and there's a way in at the sides
  ...ring([B, Bs], [-17, 17], [2, 3]), ramp(B - 34.5, Bs, 0, 12, 24, 6), ...[-1, 0, 1].map((i) => ({ ...box(B + i * 15, Bs, 0, 6, i + 1), w: 12 })), ramp(B + 34.5, Bs, Math.PI, 12, 24, 6),
].map((o) => { const p = frame(o.d)(o.side); return { ...o, x: p[0], y: p[1] - 0.12, z: p[2], yaw: facing(o.d) + o.turn }; });
// (which way round that goes: the harbour's on your right)
const things = raised(ON);
// Dunes: d, side, how far across, how high. One big one to go round, or over; and two with a dip between them
const DUNES = (([[C, Cs], [D, Ds]]) => [[C, Cs, 46, 11], [D - 22, Ds - 4, 32, 8.5], [D + 22, Ds + 4, 32, 8.5]])(ROUND.beach).map(([d, side, r, h]) => { const [x, , z] = frame(d)(side); return { x, z, r, h }; });
// And something to jump on the way round each of them, on the harbour's side: a hump, and not a ramp, or you get stuck on the side of it
const HUMPS = Object.entries(ROUND).flatMap(([where, all]) => all.map(([d, side]) => { const [x, , z] = frame(d)(side + 62), yaw = facing(d); return { where, x, z, s: Math.sin(yaw), c: Math.cos(yaw), w: 9, edge: 6, l: 18, h: 3.8 }; }));
const hump = (o, x, z) => { const [dx, dz] = [x - o.x, z - o.z], a = Math.max(0, Math.abs(dx * o.c - dz * o.s) - o.w) / o.edge, f = Math.abs(dx * o.s + dz * o.c) / o.l; return a < 1 && f < 1 ? o.h * (0.5 + 0.5 * Math.cos(Math.PI * f)) * (0.5 + 0.5 * Math.cos(Math.PI * a)) : 0; };
const dune = (x, z) => { let y = 0; for (const o of HUMPS) y += hump(o, x, z); for (const o of DUNES) { const q = Math.hypot(x - o.x, z - o.z) / o.r; if (q < 1) y += o.h * (0.5 + 0.5 * Math.cos(Math.PI * q)); } return y; };
export function height(x, z, at = Infinity) {
  const { d, side, y, s } = locate(x, z);
  if (bridge(d) && Math.abs(side) > s.w + 2) return SEA;
  const out = side > s.coast ? y - (13 * (side - s.coast)) / (2 + s.beach * 19) : side < -s.bank ? y + (-side - s.bank) * 0.9 : y;
  const low = Math.max(SEA, out);
  return s.yard && side > s.w ? things.over(x, z, at, low + dune(x, z)) : low;
}
// A spur of the hills across the road, and a tunnel through it, just before each of them: you don't see it till you're in it
const TUNNELS = [[868, 946], [1928, 2002]], ROOF = 15;
const inside = (d) => TUNNELS.some(([from, to]) => d > from - 1 && d < to + 1);
// How far off the middle you can get: inland, and out (nothing stops you, on a beach)
const inland = (d, w) => (bridge(d) ? w + 0.7 : d < 440 ? w + 6 : d < 1910 ? w + 3 : (d > 2010 && d < 2475) || d > 3490 ? w + 1.5 : d > 3060 ? w + 0.6 : d < 2640 || d > 3040 ? w + 6 : w + 4.5);
const rail = (d) => d >= 425 && !(d > 2010 && d < 2500) && d <= 3900;
const seaward = (d, w) => (bridge(d) ? w + 0.7 : d < 425 ? w + 6.5 : rail(d) ? w + yard(d) + 0.8 : Infinity);
// The lamp posts and the trees along the front, as eastbourne.js puts them: [x, z, how thick]
const posts = new Map();
const post = (d, side, r) => { const [x, , z] = frame(d)(side), k = key(x, z); posts.has(k) ? posts.get(k).push([x, z, r]) : posts.set(k, [[x, z, r]]); };
for (let d = 12; d < length; d += 8) if (d < 425 || (d > 2010 && d < 2470) || d > 3900) {
  const w = width(d);
  if (d % 32 === 12 && d > 30) post(d, w + yard(d) + 1, 0.2), post(d, -w - 1, 0.2);
  if (d % 24 === 4 && Math.abs(d - 4250) > 15) post(d, w + yard(d) + 6.4, 0.45);
}
export function shove(x, z, y, radius) {
  const { d, side, s, over, y: level } = locate(x, z);
  let [a, b] = [0, 0]; // (across, and along)
  const [l, r] = inside(d) ? [s.w + 1, s.w + 1] : [inland(d, s.w), seaward(d, s.w)];
  if (side - radius < -l) a += -l + radius - side;
  if (side + radius > r && y > level - 3) a -= side + radius - r;
  if (over < 0 || d < radius) b += radius - d - over;
  if (over > 0 || d > length - 8 - radius) b -= d + over - (length - 8 - radius);
  let [dx, dz] = [-s.fz * a + s.fx * b, s.fx * a + s.fz * b];
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const [px, pz, t] of posts.get(key(x + i * CELL, z + j * CELL)) ?? []) { const [u, v] = [x - px, z - pz], q = Math.hypot(u, v); if (q < radius + t && q > 1e-4) (dx += (u / q) * (radius + t - q)), (dz += (v / q) * (radius + t - q)); }
  const o = s.yard && side > s.w - 4 ? things.shove(x, z, y, radius) : null;
  if (o) (dx += o[0]), (dz += o[1]);
  return dx || dz ? [dx, dz] : null;
}
// (for the Esc menu: the road's adapted from their map, and it has to say so somewhere)
const CREDIT = 'Road adapted from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>';
const on = (d, side) => { const [x, , z] = frame(d)(side); return [x, z]; };

// --- Keeping to the road, for whoever isn't a person ---
// As fast as you can take what's coming: the sharpest of the next bit of it, with time to slow down for it
const bend = road.map((_, i) => { const [a, b] = [road[Math.max(0, i - 4)], road[Math.min(N, i + 4)]], t = Math.atan2(a.fx * b.fz - a.fz * b.fx, a.fx * b.fx + a.fz * b.fz); return Math.abs(t) / (8 * STEP) + 1e-4; });
const fastest = (d) => { let v = 31; for (let i = 0; i < 46; i += 2) { const k = bend[clamp(Math.round(d / STEP) + i, 0, N)]; v = Math.min(v, Math.sqrt(10 / k + 2 * 9 * Math.max(0, i * STEP - 6))); } return v; };
// hog: what you're driving; behind: how far along you should be by now, if you're following somebody; lane: which part of the road you keep to, -1 (inland) to 1
export function steer(hog, { behind = Infinity, pace = 31, lane = 0 } = {}) {
  const { d, s } = locate(hog.p.x, hog.p.z), v = Math.max(0, hog.speed), ahead = clamp(d + 9 + v * 0.62, 0, length), w = width(ahead);
  const side = lane * (bridge(ahead) ? 0.6 : 0.78) * (w - 3);
  const [x, z] = on(ahead, side), look = Math.atan2(x - hog.p.x, z - hog.p.z), want = Math.min(fastest(d), behind === Infinity ? 31 : clamp(pace + (behind - d) * 0.5, 0, 31));
  // (round the wrong way: it backs out of it)
  const off = Math.abs(Math.atan2(Math.sin(look - hog.heading), Math.cos(look - hog.heading)));
  void s;
  return off > 2 && v < 3 ? { throttle: -1, look: hog.heading } : { throttle: v < want - 0.5 ? clamp((want - v) * 0.5, 0.25, 1) : v > want + 2.5 ? -0.8 : 0, look, brake: want < 0.5 && v < 2 };
}

// The stacks, the ramps and the dunes, drawn the way the rest of it is: flat colours, each face lit by which way it's turned
function grounds(scene, ps1) {
  const pos = [], col = [], c = new T.Color(), a = new T.Vector3(), b = new T.Vector3(), sun = new T.Vector3(-0.45, 0.8, -0.4).normalize();
  const tri = (p, q, r, color, lit) => { const k = lit ?? 0.62 + 0.5 * Math.abs(a.set(q[0] - p[0], q[1] - p[1], q[2] - p[2]).cross(b.set(r[0] - p[0], r[1] - p[1], r[2] - p[2])).normalize().dot(sun)); pos.push(...p, ...q, ...r), c.set(color).multiplyScalar(k); for (let i = 0; i < 3; i++) col.push(c.r, c.g, c.b); };
  const quad = (p, q, r, s, color, lit) => (tri(p, q, r, color, lit), tri(p, r, s, color, lit));
  for (const o of things.all) {
    const at = (u, v, y) => [o.x + u * o.c + v * o.s, o.y + y, o.z - u * o.s + v * o.c], [W, L] = [o.w / 2, o.l / 2], up = (v) => (o.flat ? o.h : (o.h * (v + L)) / o.l);
    const slices = o.flat ? 1 : 6;
    for (let i = 0; i < slices; i++) { const [u, v] = [-L + (i * o.l) / slices, -L + ((i + 1) * o.l) / slices]; quad(at(-W, u, up(u)), at(W, u, up(u)), at(W, v, up(v)), at(-W, v, up(v)), o.flat ? o.color : i % 2 ? 0xf2e6cf : 0xe2622f, o.flat ? 1.12 : 1); }
    const side = o.flat ? o.color : 0x6a6570, rows = o.flat ? Math.round(o.h / 3) : 1;
    for (const s of [-1, 1]) for (let r = 0; r < rows; r++) {
      if (!o.flat) { tri(at(s * W, -L, -0.5), at(s * W, L, -0.5), at(s * W, L, o.h), side), tri(at(s * W, -L, -0.5), at(s * W, L, o.h), at(s * W, -L, 0), side); continue; }
      // (corrugated, and a dark line where there's one on top of another)
      const [y0, y1] = [r * 3 - (r ? 0 : 0.5), r * 3 + 2.88], n = 10;
      for (let i = 0; i < n; i++) { const [u, v] = [-L + (i * o.l) / n, -L + ((i + 1) * o.l) / n]; quad(at(s * W, u, y0), at(s * W, v, y0), at(s * W, v, y1), at(s * W, u, y1), side, (s > 0 ? 0.92 : 0.7) * (i % 2 ? 1 : 0.86)); }
      quad(at(s * W, -L, y1), at(s * W, L, y1), at(s * W, L, y1 + 0.12), at(s * W, -L, y1 + 0.12), 0x253348, 1);
    }
    for (const s of o.flat ? [-1, 1] : [1]) quad(at(-W, s * L, -0.5), at(W, s * L, -0.5), at(W, s * L, o.h), at(-W, s * L, o.h), side, s > 0 ? 0.8 : 0.66);
  }
  const over = (x, z, y = 0.03) => { const t = locate(x, z); return [x, Math.max(SEA, t.side > t.s.coast ? t.y - (13 * (t.side - t.s.coast)) / (2 + t.s.beach * 19) : t.y) + dune(x, z) + y, z]; };
  for (const o of DUNES) for (let i = 0; i < 30; i++) for (let j = 0; j < 10; j++) {
    const p = (m, n) => over(o.x + Math.sin((m / 30) * Math.PI * 2) * o.r * (n / 10), o.z + Math.cos((m / 30) * Math.PI * 2) * o.r * (n / 10), 0.04);
    // (the low sun on one side of them, and the other in the shade)
    const m = ((i + 0.5) / 30) * Math.PI * 2, steep = Math.sin(Math.PI * ((j + 0.5) / 10)) * Math.min(1, o.h / o.r / 0.22), k = 1.02 + 0.34 * steep * (Math.sin(m) * -0.63 + Math.cos(m) * -0.77);
    // (where two of them meet, each has its own side)
    const [u, , v] = p(i + 0.5, j + 0.5), mine = Math.hypot(u - o.x, v - o.z) / o.r;
    if (DUNES.some((q) => q !== o && Math.hypot(u - q.x, v - q.z) / q.r < mine - 0.12)) continue;
    j ? quad(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), 0xdabb82, k) : tri(p(i, 0), p(i, 1), p(i + 1, 1), 0xdabb82, k);
  }
  for (const o of HUMPS) {
    const X = [-15, -12, -9, -3, 3, 9, 12, 15], n = 12, p = (i, j) => { const u = X[i], v = -o.l + (j * 2 * o.l) / n; return over(o.x + u * o.c + v * o.s, o.z - u * o.s + v * o.c, 0.05); };
    for (let j = 0; j < n; j++) for (let i = 0; i < 7; i++) quad(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), i < 2 || i > 4 ? (o.where === 'beach' ? 0xcfae76 : 0x777b85) : (j >> 1) % 2 ? 0xf2e6cf : 0xe2622f, i < 2 || i > 4 ? undefined : j < n / 2 ? 1.02 : 0.92);
  }
  // something to see go by: bays painted on the concrete; tide marks, and darker sand
  const some = (n) => (((Math.sin(n * 127.1) * 43758.5453) % 1) + 1) % 1;
  for (const { name, from, to, out } of YARDS) for (let i = 0; i < (name === 'beach' ? 320 : 380); i++) {
    const d = from + 50 + some(i) * (to - from - 100), side = width(d) + 6 + some(i + 500) * (out - 12), p = frame(d), on_ = (u, v) => over(...[p(side + u, 0, v)].map((q) => [q[0], q[2]])[0], 0.05);
    if (name === 'beach') { if (dune(...[p(side)].map((q) => [q[0], q[2]])[0]) > 0.02) continue; const [w, l] = [0.5 + some(i + 9) * 3.4, 0.3 + some(i + 7)]; quad(on_(-w, -l), on_(w, -l), on_(w, l), on_(-w, l), some(i + 3) < 0.25 ? 0x8d9a5b : 0xc7a76f, 1); }
    else { const l = 5 + some(i + 5) * 5, w = 0.12; quad(on_(-w, -l), on_(w, -l), on_(w, l), on_(-w, l), i % 5 ? 0xe9e4d6 : 0xe0a22e, 1); if (i % 4 === 0) quad(on_(-5, -w), on_(5, -w), on_(5, w), on_(-5, w), 0xe9e4d6, 1); }
  }
  for (const [from, to] of TUNNELS) {
    // [side, how high] of the inside, and of the ground over it, one for one
    const n = 12, arch = (w) => [[-1, 0], [-1, 7], [-0.93, 10.5], [-0.72, 13], [-0.4, 14.6], [0, ROOF], [0.4, 14.6], [0.72, 13], [0.93, 10.5], [1, 7], [1, 0]].map(([u, y]) => [u * (w + 1.5), y]);
    const over_ = (w, i) => [[-w - 62, 30], [-w - 44, 35], [-w - 26, 34], [-w * 0.72, 31], [-w * 0.35, 28], [0, 25], [w * 0.35, 26], [w * 0.72, 24], [w + 6, 20], [w + 17, 10], [w + 29, -9]].map(([u, y], k) => [u, k < 10 ? y * (i === 0 || i === n ? 0.84 : 1) + (some(i * 11 + k + from) - 0.5) * 5 : y]);
    let was = null;
    for (let i = 0; i <= n; i++) {
      const d = from + ((to - from) * i) / n, p = frame(d), w = width(d), [low, high] = [arch(w).map(([u, y]) => p(u, y - (y ? 0 : 0.6))), over_(w, i).map(([u, y]) => p(u, y))];
      if (i === 0 || i === n) for (let k = 0; k < 10; k++) { quad(low[k], low[k + 1], high[k + 1], high[k], k % 2 ? 0x8f8778 : 0x857d70, i ? 0.8 : 1); const [e, f] = [arch(w + 1.6)[k], arch(w + 1.6)[k + 1]], out = i ? 0.25 : -0.25; quad(p(...arch(w)[k], out), p(...arch(w)[k + 1], out), p(f[0], f[1] * 1.07, out), p(e[0], e[1] * 1.07, out), 0xd8d2c2, i ? 0.85 : 1.05); }
      if (was) for (let k = 0; k < 10; k++) {
        quad(was.low[k], low[k], low[k + 1], was.low[k + 1], k === 0 || k === 9 ? 0xa9a294 : 0x5d5a5e, (k === 0 || k === 9 ? 0.72 : 0.62) * (i % 2 ? 1 : 0.9));
        quad(was.high[k], high[k], high[k + 1], was.high[k + 1], k > 8 ? 0x857d70 : (i + k) % 3 ? 0x6f9440 : 0x5f8638);
      }
      // (lights along both sides of the roof)
      if (i && i < n) for (const k of [-1, 1]) { const u = k * 0.72 * (w + 1.5); quad(p(u - 0.5, 12.7, -2), p(u + 0.5, 12.7, -2), p(u + 0.5, 12.7, 2), p(u - 0.5, 12.7, 2), 0xffe2a0, 1.15); }
      was = { low, high };
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)), g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  scene.add(new T.Mesh(g, ps1.patch(new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }))));
}

const ABREAST = [1, 0, 6, 3, 4, 7, 5, 2]; // (all eight in a line across it, as they are in the white room)
export const HARBOUR = {
  name: 'harbour', credit: CREDIT, height, shove, locate, steer,
  bounds: { x0: -400, x1: 2700, z0: -1700, z1: 700, high: 160 },
  // (boards along the edge of the road, this side and that)
  targets: [
    ...Array.from({ length: 22 }, (_, i) => { const d = 190 + i * 183, w = width(d), left = i % 2; return [...on(d, left ? -w + 2.5 : w - 2.5), facing(d) + Math.PI]; }),
    ...[[A - 62, 70], [A, As], [A - 4, 62], [1192, 92], [1192, 138], [B - 2, 62], [B + 62, 70], [B + 60, 168], [2118, 92], [2180, 32], [2180, 92], [2271, 68], [2271, 116], [2362, 92], [2362, 32], [2424, 92]].map(([d, side]) => [...on(d, side), facing(d) + Math.PI + side]),
  ],
  park: (seat) => [...on(44, (ABREAST.indexOf(seat) - 3.5) * 7), facing(44)],
  home: (n) => [...on(20 + (n % 2) * 2, (n - 3.5) * 2.4), facing(20)],
  idle: (i) => [...on(25 + (i % 3) * 2.4, [-14, -9, -4.5, 4.5, 9, 14, 18][i]), facing(25) + Math.sin(i * 7) * 0.8],
  // (somewhere along it, on the right side of it)
  at: (d, lane = 0) => [...on(d, lane * 0.7 * width(d)), facing(d)],
  // how far along it
  along: (p) => locate(p.x, p.z).d,
  // out of the harbour: back on the road, a bit before where you went in
  wet: (p) => p.y < 0.4,
  rescue: (x, z) => { const d = clamp(locate(x, z).d - 6, 4, length - 20), side = Math.min(width(d) * 0.6, locate(x, z).side); return [...on(d, side), facing(d)]; },
  // --- What there is to see: all eastbourne.js's, under the sky eastbourne-view.js has over it ---
  draw({ scene, ps1, kept }) {
    scene.fog = new T.FogExp2(0xffddbf, 0.00104), scene.background = new T.Color(0xffb577);
    const sky = new T.Mesh(kept(new T.SphereGeometry(3200, 48, 32)), kept(new T.ShaderMaterial({
      side: T.BackSide, depthWrite: false,
      vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 v;
 float hash(vec2 p){return fract(sin(dot(p,vec2(45.3,78.1)))*725.4);}
 void main(){
 vec3 dir=normalize(v);
 float y=max(0.,dir.y);
 vec3 c=mix(vec3(1.,.71,.47),vec3(.19,.58,.85),smoothstep(.0,.29,y));
 c=mix(c,vec3(.034,.21,.59),smoothstep(.22,.87,y));
 float sun=distance(dir,normalize(vec3(-.65,.21,-.8)));
 c+=vec3(1.,.65,.28)*pow(max(0.,1.-sun),6.);
 if(sun<.071)c=vec3(1.,.99,.73);
 vec2 p=dir.xz/max(.01,y)*vec2(1.8,4.);
 float f=hash(floor(p))+.45*hash(floor(p*3.));
 if(y>.09&&f>1.08&&hash(floor(p*.35))>.65)c=mix(c,vec3(1.,.9,.78),.8);
 gl_FragColor=vec4(c,1.);}`,
    })));
    sky.renderOrder = -1, (sky.frustumCulled = false);
    const sea = new T.Mesh(kept(new T.PlaneGeometry(7000, 7000)), kept(new T.MeshBasicMaterial({ color: 0x1585a4 })));
    (sea.rotation.x = -Math.PI / 2), scene.add(sky, sea);
    const had = new Set(scene.children);
    makeHarbour(scene, ps1), grounds(scene, ps1);
    for (const m of scene.children) if (!had.has(m)) kept(m.geometry), kept(m.material), m.material.map && kept(m.material.map);
    return { near: 0.24, far: 4200, fine: true, sun: [-0.65, 0.5, -0.8], frame: (camera) => sky.position.copy(camera.position) };
  },
};
