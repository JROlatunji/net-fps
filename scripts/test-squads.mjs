import assert from 'node:assert/strict';
import { applyInput, parseInput, addPlayer, createWorld, tickWorld, worldEntities, TICK } from '../js/sim.js';
import { stepDirector, onEvent } from '../js/director.js';
import { CHECKPOINTS, ROOMS } from '../js/level1.js';
import { jobs, tierCount, seat, assignment } from '../js/squads.js';
import { clearHorde, damageHotdog, spawnHotdog, FRANK } from '../js/horde.js';

function party(size, cp = -1) {
  const w = createWorld({ startCp: cp });
  for (let i = 0; i < size; i++) addPlayer(w, 'p' + i, undefined, i ? 'dj' : 'groom');
  w.dir.teleport = -1;
  return w;
}
function move(p, x, y, z) {
  Object.assign(p.m, { x, y, z });
}
for (let n = 1; n <= 16; n++) {
  const w = party(n);
  assert.equal(w.tables.length, Math.ceil(n / 4));
  assert.ok(Math.max(...w.tables) <= 4);
  assert.equal(w.players.get('p0').squad, 0);
  if (n === 14) assert.deepEqual(w.tables, [4, 4, 3, 3]);
  if (n === 16) assert.equal(addPlayer(w, 'overflow'), null);
}
{
  const w = party(9);
  const p = w.players.get('p1');
  move(p, -0.8, 0, 51.6);
  seat(w);
  assert.equal(p.squad, 2);
  w.dir.t = 31;
  move(p, -3.2, 0, 51.6);
  seat(w);
  assert.equal(p.squad, 2);
}
{
  const w = party(16, 2);
  const p = w.players.get('p4');
  move(p, ...jobs[0][1]);
  p.c.useHeld = true;
  p.c.kd = 0;
  stepDirector(w, TICK);
  assert.equal(w.dir.progress, 0);
  for (const q of w.players.values()) if (q.squad === 0) q.c.down = 1;
  stepDirector(w, TICK);
  assert.equal(w.dir.tasks[0].q, 1);
  assert.ok(w.dir.progress > 0);
  assert.equal(w.drinks.get('p0').sips, 1);
  const d = worldEntities(w)['d:0'];
  assert.deepEqual(assignment(d, 'p4').goal, jobs[0][1]);
  assert.deepEqual(assignment(d, 'p2').goal, [0, 0, -38]);
  const p0 = w.players.get('p0');
  p0.c.down = 15;
  tickWorld(w, TICK);
  assert.equal(p0.c.down, 0);
  const q = w.players.get('p1');
  move(q, ...jobs[0][1]);
  q.revive = 2.99;
  tickWorld(w, TICK);
  assert.equal(q.c.down, 0);
}
{
  const w = party(1, 2);
  stepDirector(w, TICK);
  assert.equal(w.cart.live, false);
  const p = w.players.get('p0');
  move(p, ...jobs[0][1]);
  p.c.useHeld = true;
  p.c.kd = 0;
  for (let i = 0; i < 425; i++) stepDirector(w, TICK);
  assert.ok(w.dir.returning);
  assert.equal(w.cart.live, false);
  move(p, 0, 0, -38);
  stepDirector(w, TICK);
  assert.equal(w.dir.stage, 'regroup');
}
{
  const w = party(5, 5),
    p = w.players.get('p0');
  move(p, -156, -6, -72);
  const i = spawnHotdog(w.horde, FRANK, { kind: 'walk', x: -156, y: -6, z: -73 }, true, w.rand, 1);
  tickWorld(w, TICK);
  assert.equal(w.horde.tgt[i], 2);
  p.c.useHeld = true;
  tickWorld(w, TICK);
  assert.equal(w.horde.tgt[i], 0);
  w.savedCake = 632;
  w.cart.hp = 0;
  tickWorld(w, TICK);
  assert.ok(w.fail);
  for (let i = 0; i < 92; i++) tickWorld(w, TICK);
  assert.equal(w.cart.hp, 632);
  assert.equal(tierCount(w.cart.hp), 5);
  assert.equal(w.drinks.get('p1').sips, 1);
}
// Drive the actual director with scripted player positions and cleared enemies.
for (const n of [1, 5, 9, 14, 16]) {
  const w = party(n, 1),
    d = w.dir;
  w.hurt = () => false;
  const seen = new Map();
  let hold = 0;
  for (let i = 0; i < 20000 && d.stage !== 'done'; i++) {
    for (const p of w.players.values()) {
      p.c.useHeld = true;
      p.c.kd = 0;
      const a = d.tasks.find((t) => t.q === p.squad && t.p < 1);
      if (d.wait >= 0) Object.assign(p.m, ROOMS[d.wait].out);
      else if (d.stage === 'regroup') Object.assign(p.m, CHECKPOINTS[ROOMS[d.room].cp]);
      else if (a && !(d.stage === 'train' && !d.leg)) move(p, ...a.at);
      else if (w.cart) move(p, w.cart.x, w.cart.y, w.cart.z);
    }
    if (d.stage === 'hold') hold++;
    if (d.stage === 'regroup' && d.room === 3) assert.equal(w.gates.subwayGate, 0);
    for (const task of d.tasks) seen.set(task.j, task.q);
    if (d.giant || d.stage === 'boss') {
      const h = w.horde;
      const k = h.id.indexOf(d.giant || d.bossId);
      if (k >= 0 && h.on[k]) {
        if (d.stage === 'boss') w.cart.hp = n === 16 ? 700 : 1000;
        damageHotdog(h, k, 1e6, 0, 0, 0, 0, w.events, 'p0', 'heavy', w.time);
        onEvent(w, w.events.at(-1));
      }
    }
    if (d.stage !== 'island' && !d.giant && d.stage !== 'boss') clearHorde(w.horde);
    w.time += TICK;
    stepDirector(w, TICK);
    w.events.length = 0;
  }
  assert.equal(d.stage, 'done', n + ' players stalled at ' + d.stage);
  assert.ok(hold >= 2700 && hold < 2703);
  assert.equal(seen.size, n <= 4 ? 7 : 8);
  for (const [job, q] of seen) assert.equal(q, job % w.tables.length);
  if (n === 16) {
    assert.equal(w.drinks.get('p0').shots, 1);
    assert.equal(w.drinks.get('p0').sips - w.drinks.get('p1').sips, 2);
  }
  if (n > 1) {
    applyInput(w, 'p1', parseInput({ replay: true }));
    assert.equal(d.stage, 'done');
  }
  applyInput(w, 'p0', parseInput({ replay: true }));
  assert.equal(d.stage, 'start');
  assert.equal(w.cart, null);
  assert.equal(w.players.size, n);
  console.log(n + ' players • cleared all five sections');
}
