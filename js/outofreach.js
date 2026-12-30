// Where nobody can ever get to on level 3's jumps, however well they jump and wherever they fall: and that's the only place the cult's allowed (the Groom, Dec 26: you can't interact with
// any of them. Not “they don't mind you”: you can't get to them). Worked out from leaps.js: everywhere you can stand, everything you can land on and slide off, and how far you'd go from there.
import { leaps } from './leaps.js';

const ROOM = 2; // m, at least, between you and any of them
const TALL = 1.75;
let made = null;
export function outOfReach() {
  if (made) return made;
  const J = leaps();
  // how far along you can be, by how far up or down: straight out of how you move
  const far = new Map();
  const reach = (up) => { const k = Math.ceil(up * 2); if (!far.has(k)) far.set(k, k > 12 ? 0 : J.reach((k - 1) / 2)); return far.get(k); };
  const S = [];
  const round = (b, y, step = 2.5) => {
    const [nx, nz] = [Math.max(1, Math.ceil((b.x1 - b.x0) / step)), Math.max(1, Math.ceil((b.z1 - b.z0) / step))];
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) S.push([b.x0 + ((b.x1 - b.x0) * i) / nx, y, b.z0 + ((b.z1 - b.z0) * j) / nz]);
  };
  for (const b of J.B) if (J.SAFE.has(b.m) && b.y1 - b.y0 < 4) round(b, b.y1);
  for (const o of [...J.TILT.filter((o) => !o.slick), ...J.FLAP]) round(o, o.y);
  for (const y of [J.LIFT.low, (J.LIFT.low + J.LIFT.high) / 2, J.LIFT.high]) round(J.LIFT, y);
  for (const o of J.RING) for (let a = 0; a < 6.28; a += 0.12) S.push([o.x + Math.cos(a) * o.r1, o.y, o.z + Math.sin(a) * o.r1]);
  // (and thrown out of a portal)
  for (const o of J.PORTAL) for (const t of [0.4, 0.8, 1.2]) S.push([o.c[0] + o.n[0] * 24 * t, o.c[1] + 7 * t - 4.5 * t * t, o.c[2] + o.n[1] * 24 * t]);
  const from = (list, p, fall) => list.some(([x, y, z]) => {
    const up = p[1] - y;
    if (up > 3.7) return false;
    const d = Math.hypot(p[0] - x, p[2] - z);
    if (d > 90) return false;
    return d < ROOM + (fall ? (up > 0 ? 0 : 8.5 * (0.4 + Math.sqrt(-up / 4.5))) : reach(Math.max(-60, up)));
  });
  // the tops of things: land on one and you're off the side of it, and falling
  const R = [];
  const tops = [];
  for (const b of J.B) if (!J.SAFE.has(b.m) && b.y1 - b.y0 > 0.2 && Math.min(b.x1 - b.x0, b.z1 - b.z0) > 0.5) tops.push(b);
  for (const b of tops) {
    const n = S.length;
    round(b, b.y1, 4);
    for (const p of S.splice(n)) if (from(S, p, false)) R.push(p);
  }
  // (and blown off by a blast: that throws you a good deal further than you'd jump)
  const B = [];
  for (const o of J.BLAST) for (const x of [o.x0, o.x1]) for (const z of [o.z0, o.z1]) for (let t = 0; t < 3.5; t += 0.06) B.push([x + o.n[0] * 24 * t, o.y + 4 * t - (J.P.g / 2) * t * t, z + o.n[1] * 24 * t, 2 + 2.5 * t]);
  const blown = (x, y, z) => B.some(([a, b, c, r]) => Math.abs(y - b) < TALL + ROOM + 2.5 && Math.hypot(x - a, z - c) < ROOM + r);
  const seen = new Map();
  // low: how far under p the bottom of it is
  const safe = (x, y, z, low = 1) => {
    const k = `${Math.round(x)},${Math.round(y)},${Math.round(z)},${low}`;
    if (seen.has(k)) return seen.get(k);
    const p = [x, y - low - TALL - ROOM, z];
    const ok = !from(S, p, false) && !from(R, p, true) && !blown(x, y - low, z);
    seen.set(k, ok);
    return ok;
  };
  // The rest of the station: great long pieces of it, either side of the way you go and over it, that you can see and never get to. [x0, x1, y0, y1, z0, z1, 1 if it's longer along z]
  const line = [];
  const r = J.run({ way: 0 });
  for (let t = 0; t < r.long; t += 0.5) line.push(J.where(r, t).p);
  const some = (n, k) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
  const parts = [[-56, 2, -40, -24, -216, -202, 0]]; // (the first: where one of them's chased along the top, and the wall that goes. leapslook.js)
  const near = (o, m) => parts.some((q) => o[0] < q[1] + m && o[1] > q[0] - m && o[2] < q[3] + m && o[3] > q[2] - m && o[4] < q[5] + m && o[5] > q[4] - m);
  for (let i = 0; i < 900 && parts.length < 26; i++) {
    const p = line[Math.floor(some(i, 1) * line.length)];
    if (p[0] > 200 && p[0] < 275) continue; // (there's nothing to see out of, there)
    const a = some(i, 2) * 6.283;
    const d = 30 + 22 * some(i, 3);
    const [cx, cy, cz] = [p[0] + Math.cos(a) * d, p[1] + (some(i, 4) - 0.35) * 26, p[2] + Math.sin(a) * d];
    const [l, w, h] = [9 + 10 * some(i, 5), 3 + 2.5 * some(i, 6), 3 + 2.5 * some(i, 7)];
    const z = some(i, 8) > 0.5 ? 1 : 0;
    const o = [cx - (z ? w : l), cx + (z ? w : l), cy - h, cy + h, cz - (z ? l : w), cz + (z ? l : w), z];
    if (near(o, 5) || (o[0] < 14 && o[1] > -14 && o[4] < 30 && o[5] > -8)) continue; // (or where the rocket is: airlock.js)
    // (all of it out of reach; and not through anything that's really there, nor in front of the sun)
    let ok = true;
    for (const x of [o[0], cx, o[1]]) for (const y of [o[2], cy, o[3]]) for (const q of [o[4], cz, o[5]]) ok &&= safe(x, y, q);
    ok &&= Math.hypot(cx - J.HUB.x, cz - J.HUB.z) > J.HUB.r + 46; // (nothing lit anywhere near the bottom of the leap: hub.js)
    ok &&= !J.B.some((b) => b.x0 < o[1] + 2 && b.x1 > o[0] - 2 && b.y0 < o[3] + 2 && b.y1 > o[2] - 2 && b.z0 < o[5] + 2 && b.z1 > o[4] - 2);
    if (ok) parts.push(o);
  }
  return (made = { safe, S, R, parts, line });
}
