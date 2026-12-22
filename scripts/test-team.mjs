import assert from 'node:assert/strict';
import { applyInput, parseInput, addPlayer, createWorld, tickWorld, worldEntities, TICK } from '../js/sim.js';
import { stepDirector, onEvent, cutscene, restartDirector } from '../js/director.js';
import { DRINKING } from '../js/drinks.js';
import { CHECKPOINTS, ROOMS } from '../js/level1.js';
import { jobs, tierCount, assignment } from '../js/team.js';
import { clearHorde, damageHotdog, spawnHotdog, FRANK, FRANKEN } from '../js/horde.js';

function party(size, cp = -1) {
  const w = createWorld({ startCp: cp });
  for (let i = 0; i < size; i++) addPlayer(w, 'p' + i, undefined, i ? 'dj' : 'groom');
  w.dir.teleport = -1;
  return w;
}
function move(p, x, y, z) {
  Object.assign(p.m, { x, y, z });
}
// Everyone out of the safe room the checkpoint starts in, so the stage begins
function leave(w) {
  for (let i = 0; i < 2000 && w.dir.wait >= 0; i++) {
    for (const p of w.players.values()) Object.assign(p.m, ROOMS[w.dir.wait].out);
    stepDirector(w, TICK);
  }
}
// Co-op is one team (no squads): up to 16, and anyone can do a detour.
for (let n = 1; n <= 16; n++) {
  const w = party(n);
  assert.equal(w.players.get('p0').squad, undefined);
  assert.equal(w.groom, 'p0');
  const d = worldEntities(w)['d:0'];
  assert.equal(d.seats, undefined);
  assert.equal(d.tables, undefined);
  if (n === 16) assert.equal(addPlayer(w, 'overflow'), null);
}
{
  const w = party(16, 6);
  leave(w);
  stepDirector(w, TICK);
  assert.equal(w.dir.tasks.length, 1);
  assert.equal(w.dir.tasks[0].q, undefined);
  // the last player to join is as good at the ferry's engines as anyone
  const p = w.players.get('p15');
  move(p, ...jobs[4][1]);
  p.c.useHeld = true;
  p.c.pushIn = { f: 1, s: 0, yaw: 0 }; // (pushing it straight up the block)
  p.c.kd = 0;
  stepDirector(w, TICK);
  assert.ok(w.dir.progress > 0);
  assert.equal(w.dir.tasks[0].by, 'p15');
  const d = worldEntities(w)['d:0'];
  assert.deepEqual(assignment(d).goal, jobs[4][1]);
  // everyone down mid-detour: everyone sips
  for (const q of w.players.values()) q.c.down = 1;
  tickWorld(w, TICK);
  assert.equal(w.drinks.get('p3').sips, DRINKING ? 1 : 0);
  assert.equal(w.drinks.get('p15').sips, DRINKING ? 1 : 0);
}
{
  // two players: one restarts the engines, the other guards; a fast finish earns the doer a sip to give
  const w = party(2, 6);
  leave(w);
  stepDirector(w, TICK);
  const [a, b] = w.players.values();
  move(b, ...jobs[4][1]);
  b.c.useHeld = true;
  b.c.kd = 0;
  for (let i = 0; i < 425; i++) stepDirector(w, TICK);
  assert.equal(w.dir.tasks[0].p, 1);
  assert.equal(b.gifts ?? 0, DRINKING ? 1 : 0);
  assert.ok(!a.gifts);
  assert.ok(w.dir.returning);
  move(b, w.cart.x, w.cart.y, w.cart.z);
  stepDirector(w, TICK);
  assert.equal(w.dir.leg, 1);
}
{
  const w = party(1, 6);
  leave(w);
  stepDirector(w, TICK);
  assert.equal(w.cart.live, false);
  const p = w.players.get('p0');
  move(p, ...jobs[4][1]);
  p.c.useHeld = true;
  p.c.pushIn = { f: 1, s: 0, yaw: 0 }; // (pushing it straight up the block)
  p.c.kd = 0;
  for (let i = 0; i < 425; i++) stepDirector(w, TICK);
  assert.ok(w.dir.returning);
  assert.equal(w.cart.live, false);
  move(p, w.cart.x, w.cart.y, w.cart.z);
  stepDirector(w, TICK);
  assert.equal(w.dir.leg, 1);
}
{
  // No power cut (Jamal, Dec 21): the intro brings no blackout. The cake is
  // pushed (E held at it) up to the gate, where Nyarlathotdog waits; once
  // it's beaten, on to the laundromat
  const w = party(1, 1),
    d = w.dir,
    p = w.players.get('p0');
  const seen = [];
  w.hurt = () => false;
  // nobody pushing: the cart stays put
  if (d.wait >= 0) leave(w);
  const at = w.cart.z;
  for (let i = 0; i < 200; i++) {
    move(p, w.cart.x, w.cart.y, w.cart.z + 1);
    stepDirector(w, TICK);
  }
  assert.equal(w.cart.z, at);
  p.c.useHeld = true;
  p.c.pushIn = { f: 1, s: 0, yaw: 0 }; // (pushing it straight up the block)
  for (let i = 0; i < 6000 && d.stage !== 'regroup'; i++) {
    const boss = d.stage === 'franken' ? w.horde.id.indexOf(d.bossId) : -1;
    clearHorde(w.horde);
    if (boss >= 0) w.horde.on[boss] = 1;
    if (boss >= 0 && d.t > 1 && !cutscene(w)) {
      damageHotdog(w.horde, boss, 1e9, 0, 0, 0, 0, w.events, 'p0', 'heavy', w.time);
      onEvent(w, w.events.at(-1));
    }
    p.c.kd = 0; // (knockdowns wear off in the sim, which this doesn't run: a taxi's would last for ever)
    if (w.cart) move(p, w.cart.x, w.cart.y, w.cart.z);
    w.time += TICK;
    stepDirector(w, TICK);
    seen.push(...w.events.map((e) => e.k + ':' + (e.id ?? '')));
    w.events.length = 0;
  }
  assert.equal(d.stage, 'regroup');
  assert.equal(d.room, 2);
  assert.ok(!p.sauce); // (alone: no sauce stands, director.js saucePlan)
  assert.equal(d.esb, 0);
  assert.ok(!seen.some((k) => k.startsWith('blackout') || k.startsWith('shockwave') || k === 'say:block2' || k === 'say:breaker2'));
  assert.equal(w.checkpoint, 2);
}
{
  // Nyarlathotdog's cutscene: once a game, everyone held still, nothing
  // hurt, the hotdogs all gone under and the boss on the street at the end
  const w = createWorld({ seed: 5, startCp: 9 });
  const p = addPlayer(w, 'p0', undefined, 'groom');
  addPlayer(w, 'p1', undefined, 'maid');
  const boss = () => w.horde.id.indexOf(w.dir.bossId);
  assert.ok(cutscene(w));
  assert.ok(w.horde.y[boss()] < -4);
  const full = p.c.hp;
  let t = 0;
  for (; cutscene(w) && t < 20; t += TICK) {
    applyInput(w, 'p0', parseInput({ f: 1, s: 0, yaw: 0, pitch: 0, dt: TICK, atk: true }));
    const i = boss();
    const hp = w.horde.hp[i];
    damageHotdog(w.horde, i, 500, 0, 0, 0, 0, w.events, 'p0', 'heavy', w.time);
    assert.equal(w.horde.hp[i], hp);
    if (t > 1) assert.ok(Math.hypot(p.m.vx, p.m.vz) < 0.01);
    tickWorld(w, TICK);
  }
  assert.ok(t > 7 && t < 9, 'cutscene ran ' + t);
  assert.equal(w.horde.alive, 1);
  assert.equal(w.horde.y[boss()], 0);
  assert.equal(p.c.hp, full);
  restartDirector(w, 9);
  assert.ok(!cutscene(w));
  assert.equal(w.horde.y[boss()], 0);
  // and its death: nobody's hurt, it can't be killed twice, and only when it's
  // under does the street open
  p.c.hp = 1;
  for (let j = 0; j < 40; j++) tickWorld(w, TICK), (p.c.hp = 1), (p.c.down = 0);
  assert.ok(damageHotdog(w.horde, boss(), 1e9, 0, 0, 0, 0, w.events, 'p0', 'heavy', w.time));
  assert.ok(cutscene(w));
  assert.ok(!damageHotdog(w.horde, boss(), 1e9, 0, 0, 0, 0, w.events, 'p0', 'heavy', w.time));
  tickWorld(w, TICK);
  assert.equal(w.horde.alive, 1);
  for (t = 0; cutscene(w) && t < 20; t += TICK) tickWorld(w, TICK);
  assert.ok(t > 9.5 && t < 11, 'its death ran ' + t);
  assert.equal(p.c.hp, 1);
  assert.ok(!w.horde.on[boss()]);
  assert.equal(w.checkpoint, 2);
}
// Drive the actual director with scripted player positions and cleared enemies.
for (const n of [1, 2, 5, 9, 16]) {
  const w = party(n, 1),
    d = w.dir;
  w.hurt = () => false;
  const seen = new Map();
  let hold = 0;
  for (let i = 0; i < 20000 && d.stage !== 'done'; i++) {
    for (const p of w.players.values()) {
      p.c.useHeld = true;
      p.c.pushIn = { f: 1, s: 0, yaw: 0 }; // (pushing it straight up the block)
      p.c.kd = 0;
      const a = d.tasks.find((t) => t.p < 1);
      if (d.wait >= 0) Object.assign(p.m, ROOMS[d.wait].out);
      else if (d.stage === 'regroup') Object.assign(p.m, CHECKPOINTS[ROOMS[d.room].cp]);
      else if (a && !(d.stage === 'train' && !d.leg)) move(p, ...a.at);
      else if (w.cart) move(p, w.cart.x, w.cart.y, w.cart.z);
    }
    if (d.stage === 'hold') hold++;
    if (d.stage === 'regroup' && d.room === 3) assert.equal(w.gates.subwayGate, 0);
    for (const task of d.tasks) seen.set(task.j, task.p);
    // (Nyarlathotdog can't be hurt until its cutscene's done)
    if (d.giant || d.stage === 'boss' || (d.stage === 'franken' && !cutscene(w))) {
      const h = w.horde;
      const k = h.id.indexOf(d.giant || d.bossId);
      if (k >= 0 && h.on[k]) {
        if (d.stage === 'boss') w.cart.hp = n === 16 ? 700 : 1000;
        damageHotdog(h, k, 1e6, 0, 0, 0, 0, w.events, 'p0', 'heavy', w.time);
        onEvent(w, w.events.at(-1));
      }
    }
    if (d.stage !== 'island' && !d.giant && d.stage !== 'boss' && !cutscene(w)) clearHorde(w.horde);
    w.time += TICK;
    stepDirector(w, TICK);
    w.events.length = 0;
  }
  assert.equal(d.stage, 'done', n + ' players stalled at ' + d.stage);
  assert.ok(hold >= 2700 && hold < 2703);
  assert.equal(seen.size, 6); // (the breaker is gone: no power cut)
  if (n === 16 && DRINKING) {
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
