// Exercise the shared spawn gate used by solo, co-op, waves and summons.
import assert from 'node:assert/strict';
import { DUMMIES, ROOMS, FERRY } from '../js/level1.js';
import { createHorde, spawnHotdog, KINDS, DUMMY, FRANK, BOSS } from '../js/horde.js';

const h = createHorde();
const spawn = (kind, at, rand = () => 0) => spawnHotdog(h, kind, { kind: 'walk', ...at }, true, rand);
const next = h.nextId;
for (const { box, doors, in: inside, name } of ROOMS) {
  for (const [kind, enemy] of KINDS.entries()) {
    if (!enemy || kind === DUMMY) continue;
    for (const at of [inside, ...doors, { ...inside, x: box.x1 + enemy.radius - 0.001 }]) {
      assert.equal(spawn(kind, at), -1, name + ' ' + enemy.name);
      assert.equal(spawn(kind, { ...at, kind: 'hole' }), -1);
    }
    assert.equal(spawn(kind, { ...inside, y: box.y0 - enemy.height + 0.01 }), -1);
  }
}
const cabin = ROOMS.find(r => r.gate === 'door4').in;
assert.equal(spawn(FRANK, { ...cabin, y: FERRY.up, kind: 'hole' }), -1);
assert.equal(h.used, 0);
assert.equal(h.alive, 0);
assert.equal(h.nextId, next);
assert.ok(spawn(FRANK, { ...cabin, y: FERRY.up }) >= 0);
for (const room of ROOMS) assert.ok(spawn(BOSS, room.out) >= 0);
for (const at of DUMMIES) assert.ok(spawn(DUMMY, at) >= 0);
// Spread pushes a valid point through the apartment door. Fall back outside.
const at = { ...ROOMS[0].out, spread: 4 };
const samples = [0.25, 0.75];
const i = spawn(FRANK, at, () => samples.shift() ?? 0);
assert.ok(i >= 0);
assert.ok(Math.abs(h.z[i] - at.z) < 0.001);
console.log('Safehouse interiors, doorways, body overlap, climb paths, spread and separate floors passed');
