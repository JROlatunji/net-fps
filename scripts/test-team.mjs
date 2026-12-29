import assert from 'node:assert/strict';
import { applyInput, parseInput, addPlayer, createWorld, tickWorld, worldEntities, TICK } from '../js/sim.js';
import { EMERGE, stepDirector, onEvent, cutscene, restartDirector } from '../js/director.js';
import { DRINKING } from '../js/drinks.js';
import { BOTTLES, CHECKPOINTS, ROOMS, cartSteer } from '../js/level1.js';
import { jobs, tierCount, assignment } from '../js/team.js';
import { clearHorde, damageHotdog, spawnHotdog, FRANK, FRANKEN, MASS } from '../js/horde.js';

// up the block, crossing over to the clear sidewalk
const steer = (w) => {
  const go = w.cart ? cartSteer(w.cart.x, w.cart.z) : { x: 0, z: -1 };
  return { f: -go.z, s: go.x, yaw: 0 };
};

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
// Shub-Dogoth's pools: acid's good for it, mustard isn't, and it turns
// mustard back to acid unless someone clean keeps it away
{
  const w = party(2, 9);
  const [clean, sauced] = [...w.players.values()];
  let where = { clean: [0, -10], sauced: [2, -8], boss: null };
  let i = -1;
  const run = (s, until = () => false) => {
    for (let n = 0; n < s / TICK && !until(); n++) {
      sauced.sauce = 1;
      clean.sauce = 0;
      for (const [p, at] of [[clean, where.clean], [sauced, where.sauced]]) {
        p.c.hp = 150;
        if (at) Object.assign(p.m, { x: at[0], y: 0, z: at[1] });
      }
      i = w.horde.id.indexOf(w.dir.bossId);
      if (where.boss && i >= 0) [w.horde.x[i], w.horde.z[i]] = where.boss;
      tickWorld(w, TICK);
    }
  };
  run(30, () => w.dir.stage === 'franken' && w.horde.mass && ![MASS.EMERGE, undefined].includes(w.horde.mass.ph));
  const h = w.horde;
  const m = h.mass;
  const events = (k) => w.log.filter((e) => e.k === k);
  const alone = () => {
    w.dir.queue.length = 0;
    for (let j = 0; j < h.used; j++) if (h.on[j] && j !== i) h.on[j] = 0;
    h.alive = 1;
  };
  const pool = { k: 'acid', flood: true, x: 0, y: 0, z: -34, r: 5, t: 600, life: 600, dps: 0, slow: 0 };
  const hungry = () => Object.assign(m, { ph: MASS.HUNGRY, t: 40, fed: 0, from: 0, flood: { x: 0, z: -34 }, spit: 0, lash: 99 });
  assert.ok(!worldEntities(w)['d:0'].bt, 'no mustard out before there is acid');
  w.hazards.push(pool);
  hungry();
  // take a bottle, and throw it in the pool
  where = { clean: [BOTTLES[0].x, BOTTLES[0].z], sauced: [30, -10], boss: [34, -8] };
  run(0.2);
  assert.equal(clean.c.mus, 1, 'walked over a bottle: got it');
  assert.equal(worldEntities(w)['d:0'].bt[0], 0, 'and it is gone from the street');
  where.clean = [0, -24];
  run(0.1);
  applyInput(w, 'p0', parseInput({ yaw: 0, pitch: 0, atk: true, dt: TICK }));
  run(2);
  assert.equal(pool.k, 'mustard', 'thrown in the acid: mustard');
  // a hotdog through it goes yellow, and acid turns it green again
  alone();
  const dog = (x, z) => spawnHotdog(h, FRANK, { x, y: 0, z, how: 'walk', spread: 0 }, true, w.rand);
  let j = dog(0, -34);
  run(0.1);
  assert.equal(h.soak[j], 2);
  pool.k = 'acid';
  run(0.1);
  assert.equal(h.soak[j], 1, 'a yellow one in acid is green again');
  // where the two overlap, it's mustard, whichever was poured first
  for (const first of [true, false]) {
    const other = { ...pool, k: 'mustard' };
    if (first) w.hazards.unshift(other);
    else w.hazards.push(other);
    run(0.1);
    assert.equal(h.soak[j], 2, 'mustard wins where they overlap');
    w.hazards.splice(w.hazards.indexOf(other), 1);
  }
  // what it eats: green heals it more than plain, yellow makes it sick
  const eat = (soak) => {
    alone();
    hungry();
    const max = w.dir.bossMax;
    h.hp[i] = max / 3;
    Object.assign(m, { top: max, was: h.hp[i] });
    h.state[i] = 1;
    const n = dog(33, -8);
    h.pois[n] = soak ? 14 : 0;
    h.soak[n] = soak;
    run(4, () => !h.on[n]);
    run(2.2);
    alone();
    return { gain: h.hp[i] - max / 3, fed: m.fed, sick: m.ph === MASS.SICK };
  };
  const plain = eat(0);
  const green = eat(1);
  const yellow = eat(2);
  assert.ok(plain.gain > 0 && green.gain > plain.gain * 2, `green ${green.gain} against plain ${plain.gain}`);
  assert.ok(yellow.gain <= 0 && (yellow.fed > 0 || yellow.sick), 'yellow hurts it');
  // the orange on its bar: part of what a hit took, draining away, and as far as it can heal
  {
    const max = w.dir.bossMax;
    alone();
    hungry();
    h.hp[i] = max;
    Object.assign(m, { top: max, was: max });
    h.hp[i] -= 1000;
    run(TICK);
    const top = m.top;
    assert.ok(top < max - 290 && top > max - 330, 'part of the damage lingers: ' + (max - top));
    assert.equal(worldEntities(w)['d:0'].boss[11], Math.ceil(top));
    run(5);
    alone();
    assert.ok(m.top < top - 40 && m.top > h.hp[i], 'and drains away');
    for (let n = 0; n < 5; n++) {
      hungry();
      const g = dog(33, -8);
      h.pois[g] = 14;
      h.soak[g] = 1;
      run(2.5);
      assert.ok(h.hp[i] <= m.top && m.top <= top, 'it never heals past it');
    }
    assert.ok(h.hp[i] > max - 1000, 'but it does heal');
  }
  // left to itself it goes back to a mustard pool and sours it; kept busy, it doesn't
  for (const busy of [true, false]) {
    alone();
    hungry();
    pool.k = 'mustard';
    h.state[i] = 1;
    where = { clean: busy ? [18, -19] : [34, -4], sauced: [34, -6], boss: [15, -22] };
    run(0.1);
    where.boss = null;
    run(busy ? 5 : 15, () => { alone(); return pool.k === 'acid'; });
    assert.equal(pool.k, busy ? 'mustard' : 'acid', busy ? 'someone clean by it: it stays off the mustard' : 'nobody clean by it: it turns the pool back');
  }
  assert.ok(events('sour').length);
  console.log('Shub-Dogoth: acid heals it, mustard sickens it, and it turns mustard back');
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
  p.c.pushIn = steer(w);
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
  p.c.pushIn = steer(w);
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
  // pushed (E held at it) up to the gate, where Shub-Dogoth waits; once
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
  p.c.pushIn = steer(w);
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
    if (w.cart) p.c.pushIn = steer(w);
    w.taxis.length = 0; // (it doesn't dodge)
    w.time += TICK;
    stepDirector(w, TICK);
    seen.push(...w.events.map((e) => e.k + ':' + (e.id ?? '')));
    w.events.length = 0;
  }
  assert.equal(d.stage, 'demo');
  assert.ok(!p.sauce); // (alone: no sauce stands, director.js saucePlan)
  assert.equal(d.esb, 0);
  assert.ok(!seen.some((k) => k.startsWith('blackout') || k.startsWith('shockwave') || k === 'say:block2' || k === 'say:breaker2'));
  assert.equal(w.checkpoint, 2);
}
{
  // Shub-Dogoth's cutscene: once a game, everyone held still, nothing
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
  assert.ok(t > EMERGE.end - 0.8 && t < EMERGE.end + 0.7, 'cutscene ran ' + t);
  assert.equal(w.cart, null); // (thrown away, and the cake eaten)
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
  for (t = 0; cutscene(w) && t < 30; t += TICK) tickWorld(w, TICK);
  assert.ok(t > 25.5 && t < 26.5, 'its death (and the cake going up) ran ' + t);
  assert.equal(p.c.hp, 1);
  assert.ok(!w.horde.on[boss()]);
  assert.equal(w.checkpoint, 2);
  // the scorecard, and then the host takes everybody on to level 2
  assert.equal(w.dir.stage, 'demo');
  for (let j = 0; j < 300; j++) tickWorld(w, TICK);
  assert.equal(w.dir.stage, 'demo');
  assert.equal(w.horde.alive, 0);
  applyInput(w, 'p0', parseInput({ replay: true }));
  assert.equal(w.dir.stage, 'lab');
}
// Drive the actual director with scripted player positions and cleared enemies.
for (const n of [1, 2, 5, 9, 16]) {
  const w = party(n, 1),
    d = w.dir;
  w.hurt = () => false;
  const seen = new Map();
  let hold = 0;
  for (let i = 0; i < 20000 && d.stage !== 'done'; i++) {
    if (d.stage === 'block') w.taxis.length = 0; // (they don't dodge)
    for (const p of w.players.values()) {
      p.c.useHeld = true;
      p.c.pushIn = steer(w);
      p.c.kd = 0;
      const a = d.tasks.find((t) => t.p < 1);
      if (d.wait >= 0) Object.assign(p.m, ROOMS[d.wait].out);
      else if (d.stage === 'regroup') Object.assign(p.m, CHECKPOINTS[ROOMS[d.room].cp]);
      else if (a && !(d.stage === 'train' && !d.leg)) move(p, ...a.at);
      else if (w.cart) move(p, w.cart.x, w.cart.y, w.cart.z);
    }
    if (d.stage === 'demo') restartDirector(w, 3); // (the sections after it, which nothing leads on to for now)
    if (d.stage === 'hold') hold++;
    if (d.stage === 'regroup' && d.room === 3) assert.equal(w.gates.subwayGate, 0);
    for (const task of d.tasks) seen.set(task.j, task.p);
    // (Shub-Dogoth can't be hurt until its cutscene's done)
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

// The walk-up: everyone at the cart starts the intro at once; with half there
// it waits 15 s for the rest, and with fewer it waits for more
{
  const go = (n, there, secs) => {
    const w = createWorld({ seed: 3 });
    for (let i = 0; i < n; i++) addPlayer(w, 'p' + i, undefined, 'dj');
    let at = 0;
    for (let i = 0; i < secs / TICK && w.dir.stage !== 'intro'; i++) {
      [...w.players.values()].forEach((p, k) => k < there && Object.assign(p.m, { x: -3 + (k % 4) * 0.6, y: 0, z: 43 }));
      tickWorld(w, TICK);
      at = w.time;
    }
    return w.dir.stage === 'intro' ? at : Infinity;
  };
  assert.ok(go(8, 8, 30) < 6);
  const late = go(8, 7, 30);
  assert.ok(late > 14 && late < 20, 'one straggler: ' + late);
  assert.equal(go(8, 3, 40), Infinity);
  console.log('Walk-up: one straggler holds the party up 15 s, not for good');
}
{
  // down for 15 s on the block: back in the room with the moving boxes, even
  // with the only teammate standing up on the roof
  const w = createWorld({ seed: 5, startCp: 1 });
  const a = addPlayer(w, 'a', undefined, 'groom');
  const b = addPlayer(w, 'b', undefined, 'dj');
  Object.assign(a.m, { x: 0, y: 0, z: 42 });
  tickWorld(w, TICK);
  Object.assign(a.m, { x: -2, y: 12.8, z: 50 });
  Object.assign(b.m, { x: 0, y: 0, z: 20 });
  b.c.hp = 0;
  b.c.down = 14.9;
  for (let i = 0; i < 10 && b.c.down; i++) {
    a.c.hp = 150;
    tickWorld(w, TICK);
  }
  assert.equal(b.c.down, 0);
  assert.ok(b.m.y < 0.1 && b.m.z > 44.3 && b.m.z < 63.7, `respawned at ${b.m.x}, ${b.m.y}, ${b.m.z}`);
  console.log('Respawn on the block: the room with the moving boxes');
}
{
  // one of each character: a bot makes way for somebody who joins as theirs
  const { BotTeam } = await import('../js/bot.js');
  const { localSession } = await import('../js/sim.js');
  const s = localSession({ char: 'groom' });
  const bots = new BotTeam(s);
  for (const c of ['groom', 'dj', 'dj', 'flower']) bots.add(c);
  const chars = () => Object.values(s.roster()).map((r) => r.char);
  assert.equal(new Set(chars()).size, 5, chars().join(', '));
  assert.equal(chars().filter((c) => c === 'groom').length, 1);
  addPlayer(s.world, 'guest', undefined, 'flower');
  s.roster().guest = { name: 'Flower Girl', char: 'flower' };
  bots.step(1 / 60);
  assert.equal(chars().filter((c) => c === 'flower').length, 1);
  assert.equal(s.roster().guest.char, 'flower');
  assert.equal(bots.size, 4);
  // and nothing comes up inside the building the party starts in
  const { SPAWNS } = await import('../js/level1.js');
  for (const [stage, list] of Object.entries(SPAWNS)) for (const at of list) assert.ok(!(at.x > -7.7 && at.x < 7.7 && at.z > 44 && at.z < 64), `${stage} spawns in the walk-up at ${at.x}, ${at.z}`);
  console.log('One of each character; nothing spawns in the walk-up');
}

// Bot teammates give you 20 s in the apartment before they head out, from when
// you're in; and come straight away if you go first
{
  const { BotTeam } = await import('../js/bot.js');
  const play = (me, secs, join = 0) => {
    const w = createWorld({ seed: 5 });
    const roster = {};
    const team = new BotTeam({ world: w, myId: 'me', roster: () => roster, observer: join > 0 });
    if (!join) addPlayer(w, 'me', undefined, 'groom');
    for (const c of ['dj', 'photo', 'bestman']) team.add(c);
    const from = new Map([...w.players].map(([id, p]) => [id, { ...p.m }]));
    let moved = null;
    let out = null;
    for (let t = 0; t < secs; t += TICK) {
      if (join && t >= join && !w.players.has('me')) addPlayer(w, 'me', undefined, 'groom');
      const p = w.players.get('me');
      if (p) me(p, t);
      team.step(TICK);
      tickWorld(w, TICK);
      for (const [id, q] of w.players) if (id !== 'me' && moved === null && Math.hypot(q.m.x - from.get(id).x, q.m.z - from.get(id).z) > 0.5) moved = t;
      if (out === null && w.dir.stage !== 'start') out = t;
    }
    return { moved, out };
  };
  const stay = play(() => {}, 40);
  assert.ok(stay.moved >= 19.5 && stay.moved < 23, `they wait 20 s (${stay.moved})`);
  assert.ok(stay.out > 20, `and nothing starts without you before that (${stay.out})`);
  const late = play(() => {}, 45, 12);
  assert.ok(late.moved >= 31.5 && late.moved < 35, `20 s from when you join the TV's room (${late.moved})`);
  const first = play((p, t) => Object.assign(p.m, { x: 0, y: 0, z: t < 4 ? 45.4 : 42 }), 15);
  assert.ok(first.moved >= 4 && first.moved < 7, `or as soon as you go out (${first.moved})`);
  console.log('Bots wait 20 s in the apartment, or till you go out');
}

// The cake: hotdogs left to it get through it in under a minute, and back at a
// checkpoint (a wipe, or the cake lost) it's whole again
{
  const w = createWorld({ seed: 4, startCp: 1 });
  for (const id of ['a', 'b', 'c', 'd']) addPlayer(w, id, undefined, 'dj');
  const all = [...w.players.values()];
  for (let i = 0; i < 400 && w.dir.wait >= 0; i++) {
    for (const p of all) Object.assign(p.m, { x: 0, y: 0, z: 42.8 });
    tickWorld(w, TICK);
  }
  let t = 0;
  let down = false;
  for (; t < 90 && !down; t += TICK) {
    w.taxis.length = 0;
    for (const p of all) Object.assign(p.m, { x: -5, y: 0, z: 26 }), (p.c.hp = 150);
    tickWorld(w, TICK);
    down = w.cart.hp <= 0;
  }
  assert.ok(down && t < 70, `nobody defends the cake, and it's gone (${t.toFixed(0)} s)`);
  for (let i = 0; i < 5 / TICK; i++) tickWorld(w, TICK);
  assert.equal(w.cart.hp, 1000, 'a whole cake after losing it');
  w.cart.hp = 400;
  for (const p of all) p.c.hp = 0, (p.c.down = 0.01);
  for (let i = 0; i < 6 / TICK; i++) tickWorld(w, TICK); // (a wipe takes 5: sim.js WIPE_DELAY)
  assert.equal(w.cart.hp, 1000, 'and after a wipe');
  console.log(`The cake: gone in ${t.toFixed(0)} s undefended, whole again at a checkpoint`);
}
