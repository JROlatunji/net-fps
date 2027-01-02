import assert from 'node:assert/strict';
import { drive, advance, jumps, splits, finish } from '../js/broken-road.js';
for (const boost of [false, true]) {
  const s = drive();
  const route = [...jumps, ...splits].sort((a, b) => a.d - b.d);
  for (let i = 0; i < 24000 && s.d < finish; i++) {
    const j = route.find((j) => s.d < j.end + 5);
    const goal = j?.x ?? (j ? -j.side * 3 : 0);
    advance(s, 1 / 120, Math.max(-1, Math.min(1, (goal - s.x) * 0.52)), false, boost);
    assert(!s.failed, JSON.stringify(s));
  }
  assert.equal(s.d, finish);
  assert.equal(s.jumps, jumps.length);
}
for (const j of jumps) {
  const s = drive(j.d - 100);
  s.x = -j.x;
  for (let i = 0; i < 700; i++) advance(s, 1 / 120, 0, false, false);
  assert.equal(s.failed, 1);
  assert(s.d < j.d);
}
console.log('Route clear at cruise and boost. Miss and retry OK.');
// Miss each obstacle once in a single run, including paired crossings.
{
  const route = [...jumps, ...splits].sort((a, b) => a.d - b.d),
    s = drive();
  let target = 0;
  for (let i = 0; i < 60000 && s.d < finish; i++) {
    const j = route[target];
    const goal = !j ? 0 : s.failed === target ? (j.side ? 3 * j.side : -j.x) : (j.x ?? -3 * j.side);
    advance(s, 1 / 120, Math.max(-1, Math.min(1, (goal - s.x) * 0.52)), false, false);
    if (j && s.d > j.end + 2) target++;
    assert(s.failed <= target + 1, JSON.stringify(s));
  }
  assert.equal(s.failed, route.length);
  assert.equal(s.d, finish);
  console.log('All 24 checkpoints recoverable');
}
