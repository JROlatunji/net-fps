// From Wellington to Eastbourne (js/harbour-course.js) in every one of the tanks, with nothing drawn: node scripts/test-harbour.mjs
import assert from 'node:assert/strict';
import { Hog } from '../js/hog.js';
import { frame, length, width } from '../js/eastbourne.js';
import { HARBOUR, height, locate, steer } from '../js/harbour-course.js';
const DT = 1 / 120, FINISH = 4232;
const SIZES = [[5.2, 7.1, 10.7], [3.5, 4.6, 8.1], [4.6, 8.1, 10.7], [3.5, 5.1, 10.8], [3.5, 3.4, 10.1], [5.2, 6.6, 9.9], [3.4, 4.3, 7.8], [3.4, 4.8, 7.8]].map(([x, y, z]) => ({ x, y, z }));
// where you are on it, and how high, the same as what's drawn
for (let d = 6; d < length - 6; d += 7) for (const side of [-width(d) + 1, 0, width(d) - 1]) { const [x, y, z] = frame(d)(side), at = locate(x, z); assert.ok(Math.abs(at.d - d) < 1.6 && Math.abs(at.side - side) < 0.5, `at ${d}, ${side}: ${at.d}, ${at.side}`), assert.ok(Math.abs(height(x, z) - y) < 0.12, `how high at ${d}: ${height(x, z)}, ${y}`); }
// nobody's parked in anybody, or in a lamp post
const parked = SIZES.map((s, i) => { const [x, z, yaw] = HARBOUR.park(i), h = new Hog(s, x, z, HARBOUR).put(x, z, yaw); for (let t = 0; t < 2; t += DT) h.step(DT, { brake: true }); assert.ok(Math.hypot(h.p.x - x, h.p.z - z) < 0.25, `tank ${i}'s been pushed: ${Math.hypot(h.p.x - x, h.p.z - z)}`); return h; });
for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) { const [p, q] = [locate(parked[a].p.x, parked[a].p.z), locate(parked[b].p.x, parked[b].p.z)]; if (Math.abs(p.d - q.d) < 12) assert.ok(Math.abs(p.side - q.side) > (SIZES[a].x + SIZES[b].x) / 2 + 0.5, `${a} and ${b} are in each other`); }
const took = SIZES.map((s, i) => {
  const h = parked[i];
  let t = 0, tipped = 0, far = 0, wet = 0;
  for (; t < 420 && HARBOUR.along(h.p) < FINISH; t += DT) {
    h.step(DT, steer(h, { lane: (i % 3) - 1 }));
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
  const h = new Hog(SIZES[d % 8], 0, 0, HARBOUR), side = d > 420 && d < 1940 ? way * width(d) * 0.5 : 0, [x, , z] = frame(d)(side), [a, , b] = frame(d)(side + way);
  h.put(x, z, Math.atan2(a - x, b - z));
  for (let t = 0; t < 6 && !HARBOUR.wet(h.p); t += DT) h.step(DT, { throttle: 1, look: Math.atan2(a - x, b - z) });
  const at = locate(h.p.x, h.p.z), w = width(at.d);
  assert.ok(Number.isFinite(h.p.y) && h.p.y > -4 && h.p.y < 40, `at ${d} it's gone to ${h.p.y}`);
  if (way < 0) assert.ok(at.side > -w - 7, `through the houses at ${d}: ${at.side.toFixed(1)}`);
  if (HARBOUR.wet(h.p)) { swims++; const [u, v, yaw] = HARBOUR.rescue(h.p.x, h.p.z); h.put(u, v, yaw); const c = locate(u, v); assert.ok(Math.abs(c.side) < width(c.d) && h.p.y > 2); } else if (way > 0) assert.ok(at.side < w + 50, `over the rail at ${d}`);
}
assert.ok(swims > 2, 'nobody got wet');
console.log(`All eight get to Eastbourne, in ${Math.min(...took).toFixed(0)} to ${Math.max(...took).toFixed(0)} s; walls and rails hold; ${swims} went in the harbour and were put back`);
