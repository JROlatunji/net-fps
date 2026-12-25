// Exercise each release through host combat, including the delayed throw snapshots.
import assert from 'node:assert/strict';
import { applyInput, tickWorld, addPlayer, localSession, parseInput, worldEntities } from '../js/sim.js';
import { POP, specialStats, stepCombat, stepFields } from '../js/combat.js';
import { START2 } from '../js/grace.js';
import { champagne, charge, flight, roles, throws } from '../js/party.js';
import { spawnHotdog, FRANK, BRUISER, SHAMBLING } from '../js/horde.js';

for (const role of [...Object.keys(roles), 'playtest']) {
  let last;
  const { min, max } = charge(role);
  assert.ok(min >= 2 && max > min);
  for (let q = min; q <= max; q++) {
    const { world: w } = localSession({ char: role, startCp: 1 });
    const h = w.horde, p = w.players.get('solo');
    Object.assign(p.m, { x: 0, y: 0, z: 29, yaw: 0 });
    const stats = specialStats(p.c.role, q);
    const center = throws(role) ? 29 - (7 - 0.28) : 29;
    const target = (dist) => {
      const i = spawnHotdog(h, FRANK, { x: 0, z: center - dist, kind: 'walk' }, true, w.rand);
      h.hp[i] = 500; // survive even at full charge, so we can measure knockback
      return i;
    };
    const near = target(1);
    const edge = target(specialStats(p.c.role).radius - 0.1);
    if (role === 'caterer') spawnHotdog(h, BRUISER, { x: 0.8, z: center - 1.5, kind: 'walk' }, true, w.rand); // (the one the mustard turns)
    let ally;
    if (stats.heal) {
      p.c.hp = 1;
      ally = addPlayer(w, 'ally', {x:0,z:center}, 'dj');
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
      assert.equal(p.c.hp, role === 'maid' ? 1 : Math.min(p.c.maxHp, 1 + stats.heal));
    } else if (role === 'ring') assert.equal(p.c.cloak, stats.duration);
    else if (role === 'manager') assert.equal(p.c.shield, stats.duration);
    else if (role === 'mother') assert.equal(p.c.rage, stats.duration);
    else if (q === min || q === max) assert.equal(h.hp[edge] < 500 || h.frozen[edge] > 0, q === max, role);
    const current = [stats.radius, stats.heal ? Math.max(ally.c.hp,p.c.hp) :
      role === 'ring' ? p.c.cloak : role === 'manager' ? p.c.shield : role === 'mother' ? p.c.rage : 500 - h.hp[near]];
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
console.log('All fourteen roster entries scale at each charge from their least to their most');

// Grace's opening line gives each guest their own least charge (and the Best Man his most)
const WORDS = ['', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
for (const role of Object.keys(roles)) {
  assert.ok(START2[role].includes(WORDS[charge(role).min] + ' or more'), role);
  if (champagne(role)) assert.ok(START2[role].includes('before ' + WORDS[charge(role).max]), role);
}

// The ring, and R in the middle of a flurry
const stage = (char, ...others) => {
  const { world: w } = localSession({ char, startCp: 1 });
  const p = w.players.get('solo');
  Object.assign(p.m, { x: 0, y: 0, z: 29, yaw: 0 });
  const mates = others.map((c, i) => addPlayer(w, 'm' + i, undefined, c));
  for (const q of mates) Object.assign(q.m, { x: 0.5, y: 0, z: 29 });
  const dog = (z, x = 0, kind = FRANK) => spawnHotdog(w.horde, kind, { x, y: 0, z, kind: 'walk', spread: 0, yaw: 0 }, true, w.rand);
  const swing = () => {
    for (let i = 0; i < 26; i++) stepCombat(w, p, parseInput({ atk: i < 2, dt: 1 / 60, sw: p.c.swSeen }));
  };
  const special = () => {
    const sw = p.c.swSeen + 1;
    for (let i = 0; i < 20; i++) stepCombat(w, p, parseInput({ sw, dt: 1 / 60 }));
  };
  return { w, p, h: w.horde, mates, dog, swing, special };
};
{
  // it hides him and nobody else; and hidden, he gets someone up, or pushes the cart, untouched
  const { w, p, mates, dog, special } = stage('ring', 'dj', 'ex');
  w.dir.teleport = -1;
  p.c.fizz = charge('ring').max;
  special();
  assert.ok(p.c.cloak > 5);
  assert.deepEqual(mates.map((q) => q.c.cloak), [0, 0]);
  const quiet = (secs, input) => {
    for (let t = 0; t < secs; t += 1 / 30) {
      w.dir.queue.length = w.taxis.length = 0;
      for (const q of mates) if (!q.c.down) q.c.hp = q.c.maxHp;
      applyInput(w, 'solo', parseInput({ use: input, dt: 1 / 30, sw: p.c.swSeen, yaw: 0 }));
      tickWorld(w, 1 / 30);
    }
  };
  mates[1].m.z = 10;
  mates[0].c.hp = 0;
  mates[0].c.down = 0.01;
  w.horde.on.fill(0);
  dog(28);
  dog(30);
  const hp = p.c.hp;
  quiet(3.2, true);
  assert.equal(mates[0].c.down, 0, 'up again');
  assert.equal(p.c.hp, hp, 'and nothing touched him');
  p.c.cloak = 8;
  w.horde.on.fill(0);
  Object.assign(w.cart, { live: true, x: 0, z: 27.5 });
  Object.assign(p.m, { x: 0, y: 0, z: 29 });
  w.dir.wait = -1;
  quiet(0.2, false);
  quiet(1.5, true);
  assert.ok(p.c.pushing && p.c.cloak > 0, 'pushing the cart, hidden');
}
{
  const { w, p } = stage('dj');
  p.c.fizz = charge('dj').max;
  let at = -1;
  for (let i = 0; i < 60 && at < 0; i++) {
    stepCombat(w, p, parseInput({ atk: i % 8 < 3, sw: i > 5 ? 1 : 0, dt: 1 / 60 }));
    if (p.c.act === POP) at = i;
  }
  assert.ok(at > 0 && at < 40, 'special at tick ' + at);
}
console.log('The ring hides its bearer (reviving and pushing too), and a special pressed mid-flurry, passed');


for (const char of ['bartender','maid']) {
  const {world:w} = localSession({char,startCp:1});
  const before = w.pickups.length;
  w.rand = () => .2;
  w.events.push({k:'kill',kind:BRUISER,by:'solo',x:0,y:0,z:29});
  tickWorld(w,1/30);
  assert.equal(w.pickups.length,before + Number(char === 'bartender'));
}
