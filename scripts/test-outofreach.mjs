// Nobody can get to any of the cult on level 3's jumps (the Groom, Dec 26): thousands of goes at random, from everywhere you can stand, jumping, pushing, floating, sliding and falling however it
// comes; and nowhere any of them ever gets to is somewhere outofreach.js says the cult can be. node scripts/test-outofreach.mjs [goes] [luck]
import assert from 'node:assert/strict';
import { leaps } from '../js/leaps.js';
import { outOfReach } from '../js/outofreach.js';

const [goes = 6000, luck = Date.now() % 1e6] = process.argv.slice(2).map(Number);
let seed = luck + 1;
const rnd = () => ((seed = (seed * 48271) % 2147483647), seed / 2147483647);
const J = leaps();
const { safe, S, parts } = outOfReach();
const DT = 1 / 30;
let [near, steps] = [0, 0];
for (let n = 0; n < goes; n++) {
  const from = S[Math.floor(rnd() * S.length)];
  let t = rnd() * 60;
  const s = J.start([from[0], from[1] + 0.02, from[2]]);
  let a = rnd() * 6.283;
  const [turn, run, push, hold] = [(rnd() - 0.5) * 1.5, rnd() > 0.25, 0.1 + rnd() * 1.4, rnd() * 4];
  for (let k = 0; k < 12 / DT; k++) {
    const u = k * DT;
    if (rnd() < 0.01) a += (rnd() - 0.5) * 3;
    const jump = u < 0.1 || (u > push && u < push + hold);
    const what = J.step(s, { x: Math.cos(a + turn * u), z: Math.sin(a + turn * u), run, jump }, (t += DT), DT, true);
    steps++;
    if (what === 'portal' || s.p[1] < from[1] - 45) break;
    // (from your boots to the top of your helmet)
    for (const y of [0.2, 1, 1.8]) if (safe(s.p[0], s.p[1] + y, s.p[2], 0)) assert.fail(`somebody could be there: ${s.p.map((v) => v.toFixed(1))}, from ${from.map((v) => v.toFixed(1))}, ${u.toFixed(1)} s in, luck ${luck}`);
    near++;
  }
}
for (const [x0, x1, y0, y1, z0, z1] of parts.slice(1)) for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) assert.ok(safe(x, y, z), 'a piece of the station you could get to, that is not really there');
// and the bits of the station that go past (flybys.js), with the cult all over them: the whole way, from as far off as you see them
const { FLIGHTS } = await import('../js/flights.js');
let flown = 0;
for (const { at, fly } of FLIGHTS) for (const [x, y, z, a, b, c, , , , hits] of fly) for (let s = hits ? 0 : -95; s < 112; s += 3) {
  flown++;
  for (const [i, j, k] of [[0, 0, 0], [3.5, 0, 0], [-3.5, 0, 0], [0, 0, 3.5], [0, 0, -3.5], [0, -3.5, 0]]) assert.ok(safe(x + a * s + i, y + b * s + j, z + c * s + k, 0), `one of them goes where you could get to it, near ${at}: run scripts/jumps/flights.mjs again`);
}
assert.ok(FLIGHTS.length > 20 && FLIGHTS.every((o) => o.fly.length), 'something to see all the way round');
console.log(`ok: ${flown} places along the way of what flies past, and none you could get to`);
console.log(`ok: ${goes} goes, ${steps} steps, nobody got near one (luck ${luck})`);
