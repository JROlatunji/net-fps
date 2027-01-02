// From Wellington to Eastbourne (js/harbour-course.js) in every one of the tanks, with nothing drawn: node scripts/test-harbour.mjs
import assert from 'node:assert/strict';
import { Hog } from '../js/hog.js';
import { YARDS, frame, length, width, yard } from '../js/eastbourne.js';
import { HARBOUR, height, locate, steer } from '../js/harbour-course.js';
const DT = 1 / 120, FINISH = 4232;
const SIZES = [[5.2, 7.1, 10.7], [3.5, 4.6, 8.1], [4.6, 8.1, 10.7], [3.5, 5.1, 10.8], [3.5, 3.4, 10.1], [5.2, 6.6, 9.9], [3.4, 4.3, 7.8], [3.4, 4.8, 7.8]].map(([x, y, z]) => ({ x, y, z }));
// where you are on it, and how high, the same as what's drawn
for (let d = 6; d < length - 6; d += 7) for (const side of [-width(d) + 1, 0, width(d) - 1, ...(yard(d) > 150 ? [width(d) + 90, width(d) + 160] : [])]) { const [x, y, z] = frame(d)(side), at = locate(x, z); assert.ok(Math.abs(at.d - d) < 1.6 && Math.abs(at.side - side) < 0.5, `at ${d}, ${side}: ${at.d}, ${at.side}`), assert.ok(side > width(d) || Math.abs(height(x, z) - y) < 0.12, `how high at ${d}: ${height(x, z)}, ${y}`); }
// nobody's parked in anybody, or in a lamp post
const parked = SIZES.map((s, i) => { const [x, z, yaw] = HARBOUR.park(i), h = new Hog(s, x, z, HARBOUR).put(x, z, yaw); for (let t = 0; t < 2; t += DT) h.step(DT, { brake: true }); assert.ok(Math.hypot(h.p.x - x, h.p.z - z) < 0.25, `tank ${i}'s been pushed: ${Math.hypot(h.p.x - x, h.p.z - z)}`); return h; });
for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) { const [p, q] = [locate(parked[a].p.x, parked[a].p.z), locate(parked[b].p.x, parked[b].p.z)]; if (Math.abs(p.d - q.d) < 12) assert.ok(Math.abs(p.side - q.side) > (SIZES[a].x + SIZES[b].x) / 2 + 0.5, `${a} and ${b} are in each other`); }
const took = SIZES.map((s, i) => {
  const h = parked[i];
  let t = 0, tipped = 0, far = 0, wet = 0;
  for (; t < 420 && HARBOUR.along(h.p) < FINISH; t += DT) {
    h.step(DT, steer(h, { lane: (i - 3.5) / 3.5 }));
    const at = locate(h.p.x, h.p.z);
    far = Math.max(far, Math.abs(at.side) - width(at.d)), (tipped += h.over > 0), (wet += h.p.y < 0);
    assert.ok(Number.isFinite(h.p.x));
  }
  assert.ok(HARBOUR.along(h.p) >= FINISH, `tank ${i} got as far as ${HARBOUR.along(h.p).toFixed(0)} m`), assert.ok(!wet && far < 3, `tank ${i}: ${far.toFixed(1)} m off the road`);
  return t;
});
// flat out at the side of it, all the way along: what's solid is, and the harbour's wet, and you're fetched out
let swims = 0;
for (let d = 30; d < 4200; d += 90) for (const way of [-1, 1]) {
  const h = new Hog(SIZES[d % 8], 0, 0, HARBOUR), side = way * (width(d) - 8), [x, , z] = frame(d)(side), [a, , b] = frame(d)(side + way);
  h.put(x, z, Math.atan2(a - x, b - z));
  for (let t = 0; t < 14 && !HARBOUR.wet(h.p); t += DT) h.step(DT, { throttle: 1, look: Math.atan2(a - x, b - z) });
  const at = locate(h.p.x, h.p.z), w = width(at.d);
  assert.ok(Number.isFinite(h.p.y) && h.p.y > -4 && h.p.y < 45, `at ${d} it's gone to ${h.p.y}`);
  if (way < 0) assert.ok(at.side > -w - 7, `through the houses at ${d}: ${at.side.toFixed(1)}`);
  if (HARBOUR.wet(h.p)) { swims++; const [u, v, yaw] = HARBOUR.rescue(h.p.x, h.p.z); h.put(u, v, yaw); const c = locate(u, v); assert.ok(Math.abs(c.side) < width(c.d) && h.p.y > 2); } else if (way > 0) assert.ok(at.side < w + yard(at.d) + 50, `over the rail at ${d}: ${at.side.toFixed(0)}`);
}
assert.ok(swims > 2, 'nobody got wet');
// three times as wide as it was; and eight of you go at once, side by side, without so much as a scratch
assert.ok(width(1000) === 30 && width(4000) > 15);
const pack = SIZES.map((s, i) => { const [x, z, yaw] = HARBOUR.at(480, (i - 3.5) / 3.5); return new Hog(s, x, z, HARBOUR).put(x, z, yaw); });
let close = Infinity;
for (let t = 0; t < 25; t += DT) { pack.forEach((h, i) => h.step(DT, steer(h, { lane: (i - 3.5) / 3.5 }))); for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) { const [p, q] = [pack[a].p, pack[b].p]; if (Math.abs(HARBOUR.along(p) - HARBOUR.along(q)) < 8) close = Math.min(close, Math.hypot(p.x - q.x, p.z - q.z) - (SIZES[a].x + SIZES[b].x) / 2); } }
assert.ok(close > 0.5, `eight abreast, with ${close.toFixed(1)} m to spare`);
// both of the arenas: about in them for a minute, badly, and nobody gets lost, stuck or under the floor
for (const y of YARDS) for (let n = 0; n < 4; n++) {
  const d0 = (y.from + y.to) / 2, [x, , z] = frame(d0 - 60 + n * 40)(width(d0) + 12), h = new Hog(SIZES[n * 2], x, z, HARBOUR);
  let look = n, throttle = 1, brake = false, s = n * 7919 + 1, far = 0, still = 0, high = 0;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, from = h.p.clone();
  for (let t = 0; t < 60; t += DT) {
    if (rnd() < DT * 0.8) (look += (rnd() - 0.5) * 3.4), (throttle = rnd() < 0.85 ? 1 : -1), (brake = rnd() < 0.12);
    h.step(DT, { throttle, look, brake });
    if (HARBOUR.wet(h.p)) { const [a, b, yaw] = HARBOUR.rescue(h.p.x, h.p.z); h.put(a, b, yaw), (look = yaw); }
    (far = Math.max(far, h.p.distanceTo(from))), (still = h.v.length() < 0.4 ? still + DT : 0), (high = Math.max(high, h.p.y));
    assert.ok(Number.isFinite(h.p.y) && h.p.y > -4 && h.p.y < 40), assert.ok(still < 12, `stuck in the ${y.name}`);
  }
  assert.ok(far > 90, `only got ${far.toFixed(0)} m about the ${y.name}`);
}
console.log(`All eight get to Eastbourne, in ${Math.min(...took).toFixed(0)} to ${Math.max(...took).toFixed(0)} s; walls and rails hold; ${swims} went in the harbour and were put back`);
