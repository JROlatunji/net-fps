// Exercise each release through host combat, including the delayed throw snapshots.
import assert from 'node:assert/strict';
import { tickWorld, addPlayer, localSession, parseInput, worldEntities } from '../js/sim.js';
import { FIZZ, specialStats, stepCombat, stepFields } from '../js/combat.js';
import { roles, throws, champagne, flight } from '../js/party.js';
import { spawnHotdog, FRANK, BRUISER, SHAMBLING } from '../js/horde.js';

for (const role of [...Object.keys(roles), 'playtest']) {
  let last;
  for (let q = FIZZ.min; q <= FIZZ.max; q++) {
    const { world: w } = localSession({ char: role, startCp: 1 });
    const h = w.horde, p = w.players.get('solo');
    Object.assign(p.m, { x: 0, y: 0, z: -17, yaw: 0 });
    const stats = specialStats(p.c.role, q);
    const center = throws(role) ? -17 - (7 - 0.28) : -17;
    const target = (dist) => {
      const i = spawnHotdog(h, FRANK, { x: 0, z: center - dist, kind: 'walk' }, true, w.rand);
      h.hp[i] = 500; // survive even at full charge, so we can measure knockback
      return i;
    };
    const near = target(1);
    const edge = target(specialStats(p.c.role, 10).radius - 0.1);
    let ally;
    if (stats.heal) {
      p.c.hp = 1;
      ally = addPlayer(w, 'ally', {x:0,z:center}, 'ring');
      Object.assign(ally.m, {x:0,z:center});
      ally.c.hp = 1;
      const cap = addPlayer(w, 'cap', {x:0,z:center}, 'ex');
      Object.assign(cap.m, {x:0,z:center});
      cap.c.hp--;
    }
    p.c.fizz = q;
    for (let i = 0; i < 20; i++) stepCombat(w, p, parseInput({ sw: 1, dt: 1 / 60 }));
    assert.equal(p.c.fizz, 0);
    if (throws(role)) {
      assert.equal(worldEntities(w)['c:solo'].field.power, q);
      stepFields(w, flight + 0.01);
    }
    if (role !== 'photo') {
      const e = w.events.find(e => e.k === (champagne(p.c.role) ? 'pop' : 'partyBlast'));
      assert.equal(e.fizz ?? e.power, q);
      if (e.k === 'partyBlast') assert.equal(e.radius, stats.radius);
    }
    if (stats.heal) {
      assert.equal(ally.c.hp, role === 'bartender' ? 1 : 1 + stats.heal);
      assert.equal(w.players.get('cap').c.hp, role === 'bartender' ? 109 : 110);
      assert.equal(p.c.hp, role === 'maid' ? 1 : 1 + stats.heal);
    } else if (role === 'ring') assert.equal(p.c.cloak, stats.duration);
    else if (q === 3 || q === 10) assert.equal(h.hp[edge] < 500 || h.frozen[edge] > 0, q === 10, role);
    const current = [stats.radius, stats.heal ? Math.max(ally.c.hp,p.c.hp) :
      role === 'ring' ? p.c.cloak : role === 'manager' ? h.frozen[near] : 500 - h.hp[near]];
    if (stats.knock) current.push(-h.kz[near]);
    if (stats.half < Math.PI) current.push(stats.half);
    if (role === 'photo') current.push(h.frozen[near], stats.duration);
    if (last) current.forEach((value, i) => assert.ok(value > last[i], role + ' at ' + q + ' metric ' + i));
    last = current;
    if (role === 'ring') {
      w.dir.teleport = -1;
      tickWorld(w, 1/30);
      assert.equal(h.state[near], SHAMBLING);
      assert.ok(p.c.cloak < stats.duration && p.c.cloak > 0);
    }
  }
}
console.log('All thirteen roster entries scale at each charge from 3 to 10');

for (const char of ['bartender','maid']) {
  const {world:w} = localSession({char,startCp:1});
  const before = w.pickups.length;
  w.rand = () => .2;
  w.events.push({k:'kill',kind:BRUISER,by:'solo',x:0,y:0,z:29});
  tickWorld(w,1/30);
  assert.equal(w.pickups.length,before + Number(char === 'bartender'));
}
