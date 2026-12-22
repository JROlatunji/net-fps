import assert from 'node:assert/strict';
import { localSession, addPlayer, worldEntities } from '../js/sim.js';
import { stepCombat, stepFields, POP } from '../js/combat.js';
import { spawnHotdog, FRANK, FROZEN, packHorde } from '../js/horde.js';
import { roles, champagne } from '../js/party.js';
const OPEN = -46; // m up the street, clear of the roadblocks
function setup(char) {
  const { world: w } = localSession({ char, startCp: 1 });
  const p = w.players.get('solo'),
    c = p.c,
    h = w.horde;
  Object.assign(p.m, { x: 0, y: 0, z: 29 + OPEN, yaw: 0 });
  const add = (z, x = 0) => spawnHotdog(h, FRANK, { kind: 'walk', x, y: 0, z: z + OPEN, spread: 0, yaw: 0 }, false, w.rand);
  const tick = (n, input = {}) => {
    for (let i = 0; i < n; i++) stepCombat(w, p, { atk: false, sw: 0, q: 0, cg: 0, yaw: 0, pitch: 0, dt: 1 / 60, ...input });
  };
  const hit = () => {
    tick(2, { atk: true });
    tick(23);
  };
  const use = () => {
    c.fizz = 5;
    tick(20, { sw: 1 });
    assert.equal(c.act, POP);
    assert.equal(c.fizz, 0);
  };
  return { w, p, c, h, add, tick, hit, use };
}
// A miss still changes hands. A scream between attacks must not skip one.
{
  const { w, hit, tick, use } = setup('ex');
  const claw = () => worldEntities(w)['c:solo'].claw;
  hit();
  assert.equal(claw(), 1);
  use();
  assert.equal(claw(), 1);
  tick(55, { sw:1 });
  tick(38, { atk:true, sw:1 });
  assert.equal(claw(), 2);
  tick(35, { sw:1 });
  tick(2, { atk:true, sw:1 });
  tick(1, { sw:1 });
  assert.equal(claw(), 1);
}
for (const role in roles) {
  const { c, add, hit, tick } = setup(role);
  hit();
  assert.equal(c.fizz, 0);
  add(role === 'photo' ? 19 : 27.7);
  hit();
  assert.equal(c.fizz, 1, role);
  tick(1, { sw: 1 });
  assert.equal(c.w, 0);
  assert.equal(c.act, 0);
  const b = setup(role);
  b.c.fizz = 10;
  b.add(27.8);
  b.hit();
  assert.equal(b.c.hp, champagne(role) ? 125 : b.c.maxHp);
  assert.equal(b.c.fizz, champagne(role) ? 0 : 10);
}
{
  const { add, h, use } = setup('dj');
  const a = add(26),
    b = add(32),
    d = add(39);
  use();
  assert.equal(h.on[a] + h.on[b], 0);
  assert.equal(h.hp[d], 100);
}
{
  const { add, h, use } = setup('caterer');
  const a = add(19),
    b = add(31);
  use();
  assert.equal(h.on[a], 0);
  assert.equal(h.hp[b], 100);
}
{
  const { add, h, use, hit } = setup('manager');
  const a = add(27),
    b = add(32);
  hit();
  assert.ok(h.kz[a] < -25);
  use();
  assert.ok(h.frozen[a] > 1);
  assert.equal(h.frozen[b], 0);
  assert.equal(packHorde(h)[6], FROZEN);
}
for (const role of ['crasher', 'photo']) {
  const { w, h, c, add, use } = setup(role);
  const a = add(22);
  use();
  stepFields(w, 0.3);
  assert.equal(h.hp[a], 100);
  assert.ok(worldEntities(w)['c:solo'].field);
  stepFields(w, 0.3);
  if (role === 'photo') {
    assert.ok(h.frozen[a] > 0);
    assert.equal(h.hp[a], 82);
    stepFields(w, 0.5);
    assert.equal(h.hp[a], 64);
    stepFields(w, 8);
  } else assert.equal(h.on[a], 0);
  assert.equal(c.field, null);
}
{
  const { w } = setup('photo');
  for (let i = 1; i < 16; i++) addPlayer(w, 'g' + i, undefined, Object.keys(roles)[i % Object.keys(roles).length]);
  for (const p of w.players.values()) {
    p.c.fizz = 4;
    for (let i = 0; i < 22; i++) stepCombat(w, p, { sw: 1, cg: 0, q: 0, dt: 1 / 60, pitch: 0, yaw: 0 });
  }
  const view = JSON.parse(JSON.stringify(worldEntities(w)));
  for (const p of w.players.values()) {
    const c = view['c:' + p.id];
    assert.equal(c.fizz, 0);
    assert.equal(c.role, p.char);
    assert.equal(c.act, POP);
  }
}
console.log('All roles, charge limits, area attacks, delayed throws, freeze and 16-player snapshots passed');
