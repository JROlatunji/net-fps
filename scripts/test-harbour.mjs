// From Wellington to Eastbourne (js/harbour-course.js) in every one of the tanks, with nothing drawn: node scripts/test-harbour.mjs
import assert from 'node:assert/strict';
import { Hog } from '../js/hog.js';
import { frame, length, width } from '../js/eastbourne.js';
import { CatmullRomCurve3, Vector3 } from 'three';
import { JACKSON, STREETS } from '../js/petone.js';
import { HARBOUR, height, locate, steer } from '../js/harbour-course.js';
const DT = 1 / 120, FINISH = 4232;
const SIZES = [[5.2, 7.1, 10.7], [3.5, 4.6, 8.1], [4.6, 8.1, 10.7], [3.5, 5.1, 10.8], [3.5, 3.4, 10.1], [5.2, 6.6, 9.9], [3.4, 4.3, 7.8], [3.4, 4.8, 7.8]].map(([x, y, z]) => ({ x, y, z }));
// where you are on it, and how high, the same as what's drawn
for (let d = 6; d < length - 6; d += 7) for (const side of [-width(d) + 1, 0, width(d) - 1]) { const [x, y, z] = frame(d)(side), at = locate(x, z); assert.ok(Math.abs(at.d - d) < 1.6 && Math.abs(at.side - side) < 0.5, `at ${d}, ${side}: ${at.d}, ${at.side}`), assert.ok(side > width(d) || Math.abs(height(x, z) - y) < 0.12, `how high at ${d}: ${height(x, z)}, ${y}`); }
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
  if (way < 0 && !(at.d > 2030 && at.d < 2480)) assert.ok(at.side > -w - 7, `through the houses at ${d}: ${at.side.toFixed(1)}`);
  if (HARBOUR.wet(h.p)) { swims++; const [u, v, yaw] = HARBOUR.rescue(h.p.x, h.p.z); h.put(u, v, yaw); const c = locate(u, v); assert.ok(Math.abs(c.side) < width(c.d) && h.p.y > 2); } else if (way > 0) assert.ok(at.side < w + 50, `over the rail at ${d}: ${at.side.toFixed(0)}`);
}
assert.ok(swims > 2, 'nobody got wet');
// three times as wide as it was; and eight of you go at once, side by side, without so much as a scratch
assert.ok(width(1000) === 30 && width(4000) > 15);
const pack = SIZES.map((s, i) => { const [x, z, yaw] = HARBOUR.at(480, (i - 3.5) / 3.5); return new Hog(s, x, z, HARBOUR).put(x, z, yaw); });
let close = Infinity;
for (let t = 0; t < 25; t += DT) { pack.forEach((h, i) => h.step(DT, steer(h, { lane: (i - 3.5) / 3.5 }))); for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) { const [p, q] = [pack[a].p, pack[b].p]; if (Math.abs(HARBOUR.along(p) - HARBOUR.along(q)) < 8) close = Math.min(close, Math.hypot(p.x - q.x, p.z - q.z) - (SIZES[a].x + SIZES[b].x) / 2); } }
assert.ok(close > 0.5, `eight abreast, with ${close.toFixed(1)} m to spare`);
// --- Petone ---
const street = (name) => STREETS.find(([n]) => n === name)[1], J = JACKSON.side;
// You can't get out of the back of it: everywhere you can drive to from the Esplanade, a tank's width across
{
  const R = 1.7, seen = new Set(['0,0']), todo = [[0, 0]], from = street('Buick St');
  let most = 0;
  while (todo.length) {
    const [i, j] = todo.pop();
    for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const [a, b] = [i + u, j + v], d = from + a * 2, side = b * 2, k = `${a},${b}`;
      if (seen.has(k) || d < 2034 || d > 2476 || side < -230 || side > 20) continue;
      const [x, y, z] = frame(d)(side);
      if (HARBOUR.shove(x, z, y, R)) continue;
      seen.add(k), todo.push([a, b]), (most = Math.min(most, side));
      assert.ok(side > -26 || (d > 2045 && d < 2466), `out of the back of Petone at ${d}, ${side}`);
    }
  }
  const got = (d, side) => seen.has(`${Math.round((d - from) / 2)},${Math.round(side / 2)}`);
  for (const [name, d] of STREETS) assert.ok(got(d, -60) && got(d, J), name);
  assert.ok(got(2198, -84) && got(2136, -70) && most > -176, `as far back as ${most}`);
}
// Round the block, either way, and round the beach: nobody gets stuck. points: [d, side]
const lap = (size, points, top, seconds) => {
  const line = new CatmullRomCurve3(points.map(([d, side]) => { const [x, , z] = frame(d)(side); return new Vector3(x, 0, z); }), true, 'catmullrom', 0.15), round = line.getLength(), at = line.getSpacedPoints(Math.round(round)), n = at.length - 1;
  const h = new Hog(size, at[0].x, at[0].z, HARBOUR).put(at[0].x, at[0].z, Math.atan2(at[4].x - at[0].x, at[4].z - at[0].z)), flat = h.p.clone();
  let k = 0, gone = 0, sum = 0, still = 0;
  for (let t = 0; t < seconds; t += DT) {
    flat.copy(h.p).setY(0);
    for (let j = 0; j < 6 && at[(k + 1) % n].distanceToSquared(flat) <= at[k % n].distanceToSquared(flat); j++) k++, gone++;
    const way = (m) => { const [a, b] = [at[(k + m) % n], at[(k + m + 4) % n]]; return Math.atan2(b.x - a.x, b.z - a.z); }, v = Math.max(0, h.speed), to = at[(k + 7 + Math.round(v * 0.35)) % n], look = Math.atan2(to.x - h.p.x, to.z - h.p.z);
    const bend = Math.abs(Math.atan2(Math.sin(way(Math.round(6 + v * 1.1)) - h.heading), Math.cos(way(Math.round(6 + v * 1.1)) - h.heading))), want = bend > 0.5 ? Math.min(top, 12) : top;
    h.step(DT, { throttle: v < want ? 1 : v > want + 2 ? -1 : 0, look }), (sum += v * DT), (still = v < 0.5 && t > 2 ? still + DT : 0);
    assert.ok(still < 4, `stuck at ${locate(h.p.x, h.p.z).d.toFixed(0)}, ${locate(h.p.x, h.p.z).side.toFixed(0)}`);
  }
  return [gone / round, sum / seconds, round];
};
const block = (a, b) => [[a, 0], [(a + b) / 2, 0], [b, 0], [b, J / 2], [b, J], [(a + b) / 2, J], [a, J], [a, J / 2]], out = [];
for (const [name, points, top] of [['all round Petone', block(street('Te Puni St'), street('William St')), 31], ['Victoria, Jackson, Buick', block(street('Victoria St'), street('Buick St')), 31], ['the beach', [[2110, 75], [2160, 46], [2250, 54], [2340, 56], [2410, 48], [2440, 72], [2410, 98], [2340, 102], [2200, 102]], 31]])
  for (const way of [1, -1]) for (const i of [0, 3, 6]) { const [laps, v, round] = lap(SIZES[i], way > 0 ? points : [...points].reverse(), top, 75); if (process.env.LAPS) console.log(name, way, i, laps.toFixed(1), 'laps of', round.toFixed(0), 'm,', v.toFixed(1), 'm/s'); else assert.ok(laps > 1, `${name}: ${laps.toFixed(1)}`); out.push(v); }
// and along the wharf, off the end of Victoria Street, and off the end of that
{ const [x, , z] = frame(2171)(30), [u, , v] = frame(2171)(60), h = new Hog(SIZES[6], x, z, HARBOUR), look = Math.atan2(u - x, v - z); h.put(x, z, look); let far = 0; for (let t = 0; t < 14; t += DT) { h.step(DT, { throttle: 1, look }); const at = locate(h.p.x, h.p.z); if (!HARBOUR.wet(h.p)) far = Math.max(far, at.side); } assert.ok(far > 215, `${far.toFixed(0)} m along the wharf`); assert.ok(HARBOUR.wet(h.p)); }
console.log(`All eight get to Eastbourne, in ${Math.min(...took).toFixed(0)} to ${Math.max(...took).toFixed(0)} s; walls and rails hold; ${swims} went in the harbour and were put back`);
