// Exercise each release through host combat, including the delayed throw snapshots.
import assert from 'node:assert/strict';
import { tickWorld, addPlayer, localSession, parseInput, worldEntities } from '../js/sim.js';
import { POP, gatecrash, specialStats, stepCombat, stepFields } from '../js/combat.js';
import { START2 } from '../js/grace.js';
import { PASSIVE, champagne, charge, flight, roles, throws } from '../js/party.js';
import { spawnHotdog, FRANK, BRUISER, SHAMBLING, STAGGERED } from '../js/horde.js';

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
    else if (q === min || q === max) assert.equal(h.hp[edge] < 500 || h.frozen[edge] > 0, q === max, role);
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
console.log('All thirteen roster entries scale at each charge from their least to their most');

// Grace's opening line gives each guest their own least charge (and the Best Man his most)
const WORDS = ['', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
for (const role of Object.keys(roles)) {
  assert.ok(START2[role].includes(WORDS[charge(role).min] + ' or more'), role);
  if (champagne(role)) assert.ok(START2[role].includes('before ' + WORDS[charge(role).max]), role);
}

// The passives (party.js PASSIVE), and R in the middle of a flurry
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
for (const after of ['solo', null]) {
  // the Ring Bearer: one hit's enough, on a hotdog that isn't after them
  const { h, dog, swing } = stage('ring');
  const i = dog(27.5);
  h.after[i] = after;
  swing();
  assert.equal(h.on[i] ? h.hp[i] : 0, after ? 50 : 0);
}
{
  const { h, dog, swing } = stage('dj', 'photo');
  const i = dog(27.5);
  h.frozen[i] = 2;
  swing();
  assert.equal(h.hp[i], 100 - 50 * PASSIVE.pose);
}
{
  // the DJ's fourth hit reaches behind him
  const { h, dog, swing } = stage('dj');
  const behind = dog(30.8);
  const front = dog(27.5);
  for (let n = 1; n <= PASSIVE.thump; n++) {
    h.hp[front] = 500;
    swing();
    assert.equal(h.hp[behind] < 100, n === PASSIVE.thump);
  }
}
{
  // the Wedding Crasher: only at a sprint, and only ordinary Franks
  const { w, p, h, dog } = stage('crasher');
  const i = dog(28.2);
  const big = dog(28.2, 0.3, BRUISER);
  const whole = h.hp[big];
  gatecrash(w, p);
  assert.equal(h.hp[i], 100);
  p.m.vz = -8.5;
  gatecrash(w, p);
  assert.equal(h.hp[i], 100 - PASSIVE.bowl.dmg);
  assert.equal(h.state[i], STAGGERED);
  assert.equal(h.hp[big], whole);
}
{
  // the Venue Manager: less from in front, not from behind
  const { w, p } = stage('manager');
  const hp = p.c.hp;
  w.hurt(p, 20, 0, 20);
  assert.equal(p.c.hp, hp - 20 * PASSIVE.shield);
  w.hurt(p, 20, 0, 35);
  assert.equal(p.c.hp, hp - 20 * PASSIVE.shield - 20);
}
for (const [char, left] of [['groom', PASSIVE.chaser], ['bestman', 0]]) {
  const { p, dog, special } = stage(char);
  for (let n = 0; n < 4; n++) dog(27.5, n * 0.2 - 0.4);
  p.c.fizz = charge(char).max;
  special();
  assert.equal(p.c.fizz, left, char);
}
for (const [char, time] of [['dj', 0], ['maid', 1]]) {
  // the Maid gets someone up in half the time
  const { w, p, mates } = stage(char, 'ex');
  w.dir.teleport = -1;
  mates[0].c.down = 1;
  p.c.useHeld = true;
  for (let i = 0; i < 1.7 * 30; i++) tickWorld(w, 1 / 30);
  assert.equal(mates[0].c.down === 0, Boolean(time), char);
}
{
  const { p, mates, special } = stage('ring', 'dj', 'ex');
  mates[1].m.z = 10;
  p.c.fizz = charge('ring').max;
  special();
  assert.ok(mates[0].c.cloak > 5);
  assert.equal(mates[1].c.cloak, 0);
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
console.log('Passives, and a special pressed mid-flurry, passed');


for (const char of ['bartender','maid']) {
  const {world:w} = localSession({char,startCp:1});
  const before = w.pickups.length;
  for (let n = 1; n <= PASSIVE.jar; n++) {
    assert.equal(w.pickups.length, before);
    w.events.push({k:'kill',kind:FRANK,by:'solo',x:0,y:0,z:29});
    tickWorld(w,1/30);
  }
  assert.equal(w.pickups.length,before + Number(char === 'bartender'));
}
