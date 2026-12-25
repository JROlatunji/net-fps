import assert from 'node:assert/strict';
import { localSession, addPlayer, tickWorld, worldEntities } from '../js/sim.js';
import { stepCombat, stepFields, POP } from '../js/combat.js';
import { stepRage } from '../js/rage.js';
import { spawnHotdog, turnHotdog, damageHotdog, BRUISER, FRANK, FROZEN, packHorde } from '../js/horde.js';
import { roles, champagne, charge } from '../js/party.js';
function setup(char) {
  const { world: w } = localSession({ char, startCp: 1 });
  const p = w.players.get('solo'),
    c = p.c,
    h = w.horde;
  Object.assign(p.m, { x: 0, y: 0, z: 29, yaw: 0 });
  const add = (z, x = 0) => spawnHotdog(h, FRANK, { kind: 'walk', x, y: 0, z, spread: 0, yaw: 0 }, false, w.rand);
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
  b.c.fizz = charge(role).max;
  b.add(27.8);
  b.hit();
  assert.equal(b.c.hp, b.c.maxHp);
  assert.equal(b.c.fizz, champagne(role) ? 0 : charge(role).max);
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
  // the mustard: close range; one of them changes sides, the toughest, and fights
  // the rest for the Caterer; and any acid it reaches is mustard
  const { w, p, c, add, h, use } = setup('caterer');
  const a = add(26.6);
  const big = spawnHotdog(h, BRUISER, { kind: 'walk', x: 0.6, y: 0, z: 26, spread: 0, yaw: 0 }, false, w.rand);
  const far = add(22);
  w.hazards.push({ k: 'cloud', x: 0, y: 0, z: 24, r: 2, t: 6, life: 6, dps: 10 }, { k: 'acid', flood: true, x: 2, y: 0, z: 21, r: 5, t: 600, life: 600, dps: 6, slow: 0.4 }, { k: 'acid', flood: true, x: 0, y: 0, z: 40, r: 5, t: 600, life: 600, dps: 6, slow: 0.4 });
  use();
  assert.ok(h.hp[a] < 100, 'the rest take the damage');
  assert.equal(h.side[big], 'solo', 'the toughest changes sides');
  assert.equal(h.hp[far], 100, 'closer range');
  assert.deepEqual(w.hazards.map((z) => z.k), ['mustard', 'mustard', 'acid'], 'acid in reach turns, not what is behind');
  w.hazards.length = 0;
  h.on[far] = 0;
  // you can't hurt it, it doesn't touch you, and it takes on the others
  c.w = 0;
  const hp = h.hp[big];
  const was = c.kills;
  const foes = [add(24, 2), add(23, -2), add(22, 1)];
  const ids = new Set(foes.map((n) => h.id[n]));
  const its = h.id[big];
  let fell = 0;
  for (let t = 0; t < 26 && !fell; t += 1 / 30) {
    w.dir.queue.length = 0;
    w.taxis.length = 0;
    Object.assign(p.m, { x: 0, y: 0, z: 33 });
    for (let n = 0; n < h.used; n++) if (h.on[n] && n !== big && !ids.has(h.id[n])) h.on[n] = 0;
    c.hp = c.maxHp;
    tickWorld(w, 1 / 30);
    if (!h.on[big] || h.id[big] !== its) fell = t;
  }
  assert.ok(c.kills >= was + 2, 'it kills the others, and they count for the Caterer');
  assert.ok(fell > 9 && fell < 14, `and keels over when the mustard wears off (${fell.toFixed(1)} s)`);
  // one at a time
  const one = add(26.5);
  h.side[one] = null;
  Object.assign(p.m, { x: 0, y: 0, z: 29 });
  turnHotdog(h, [one], 'solo', w.events, w.time, 9);
  const two = add(26);
  turnHotdog(h, [two], 'solo', w.events, w.time, 9);
  assert.ok(!h.on[one] && h.side[two] === 'solo', 'one at a time');
  const before = h.hp[two];
  assert.equal(damageHotdog(h, two, 50, 0, 29, 0, 0, w.events, 'solo', 'light'), false);
  assert.equal(h.hp[two], before, "your own side can't hurt it");
}
{
  // the Father of the Bride's: nothing hurts anybody near him, for a bit; nobody further off, nor through a wall, nor for ever
  const { w, c, add, h, use, hit } = setup('manager');
  const a = add(27);
  hit();
  assert.ok(h.kz[a] < -20);
  const at = w.players.get('solo').m;
  const near = addPlayer(w, 'near', undefined, 'dj');
  const far = addPlayer(w, 'far', undefined, 'maid');
  Object.assign(near.m, { x: at.x, y: at.y, z: at.z - 3 });
  Object.assign(far.m, { x: at.x, y: at.y, z: at.z - 20 });
  use();
  const me = w.players.get('solo');
  assert.ok(c.shield > 2 && near.c.shield > 2 && !far.c.shield);
  for (const p of [me, near, far]) {
    const was = p.c.hp;
    w.hurt(p, 30, 0, 0, true);
    assert.equal(p.c.hp, p === far ? was - 30 : was);
  }
  assert.ok(worldEntities(w)['c:near'].shield > 0 && !worldEntities(w)['c:far'].shield);
  near.c.shield = 0;
  const was = near.c.hp;
  w.hurt(near, 30, 0, 0, true);
  assert.equal(near.c.hp, was - 30);
  w.hurt(me, 1e4, 0, 0, true); // (dead's dead)
  assert.ok(me.c.down && !me.c.shield);
}
{
  // the Mother of the Groom's: half of what hits her doesn't hurt till she's calmed down; it goes where she goes, and it hurts, holds up and drags round whatever's in it
  const { w, p, c, h, add, tick, use, hit } = setup('mother');
  const step = (s) => {
    for (let t = 0; t < s - 1e-6; t += 1 / 30) stepRage(w, p, 1 / 30);
  };
  use();
  assert.ok(c.rage > 3 && worldEntities(w)['c:solo'].rage > 3);
  const was = c.hp;
  w.hurt(p, 30, 0, 0, true);
  assert.equal(c.hp, was - 15);
  const near = add(27.5), far = add(19), behind = add(31);
  for (const i of [near, far, behind]) h.hp[i] = 500;
  step(0.6);
  assert.ok(h.hp[near] < 500 && h.hp[behind] < 500 && h.hp[far] === 500);
  assert.ok(Math.abs(h.kx[near]) > Math.abs(h.kz[near]), 'round her, not away');
  const [a, b] = [h.hp[near], h.hp[behind]];
  tick(60, { sw: 1 });
  hit(); // (her bag: half as hard again, and all the way round)
  assert.equal(a - h.hp[near], 75);
  assert.equal(b - h.hp[behind], 75);
  assert.equal(c.fizz, 0, 'she can’t get any angrier');
  p.m.z = 20;
  step(0.5);
  assert.ok(h.hp[far] < 500, 'it goes with her');
  step(9);
  c.hp = was;
  assert.ok(!c.rage && !worldEntities(w)['c:solo'].rage);
  w.hurt(p, 30, 0, 0, true);
  assert.equal(c.hp, was - 30);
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
    assert.equal(h.hp[a], 84);
    stepFields(w, 0.5);
    assert.equal(h.hp[a], 68);
    stepFields(w, 8);
  } else assert.equal(h.on[a], 0);
  assert.equal(c.field, null);
}
{
  const { w } = setup('photo');
  for (let i = 1; i < 16; i++) addPlayer(w, 'g' + i, undefined, Object.keys(roles)[i % Object.keys(roles).length]);
  for (const p of w.players.values()) {
    p.c.fizz = charge(p.char).max;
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
