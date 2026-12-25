// Headless test of Level 1's cart run and Shub-Dogoth (Jamal's design,
// Dec 21), with a party of test bots: the sauce stands each party size gets,
// who ends up Sauced with what, and whether the party gets past the
// Shub-Dogoth to the laundromat. Run: node scripts/test-cartrun.mjs [--sizes 2,4,6,9,16] [--minutes M] [--mortal]

import assert from 'node:assert/strict';
import { STEP_DT, TICK, addPlayer, applyInput, createWorld, parseInput, tickWorld, worldEntities } from '../js/sim.js';
import { saucePlan } from '../js/director.js';
import { Bot } from '../js/bot.js';
import { clearHorde } from '../js/horde.js';
import { BOXES, TAXI, TAXI_LANES, cartSteer } from '../js/level1.js';
// (cast.js's ids, without three.js)
const PLAYER_IDS = ['maid', 'flower', 'ring', 'bartender', 'ex', 'groom', 'manager', 'crasher', 'bestman', 'photo', 'caterer', 'dj', 'mother'];

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const SIZES = String(opt('sizes', '2,3,4,5,6,9,12,16')).split(',').map(Number);
const MINUTES = Number(opt('minutes', 12));
const GOD = !args.includes('--mortal');
const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

// the plan: how many of each party end up Sauced
const want = { 2: 1, 3: 2, 4: 2, 5: 3, 6: 4, 7: 4, 8: 4, 9: 6, 10: 6, 11: 6, 12: 8, 13: 8, 14: 8, 15: 10, 16: 10 };
for (let n = 2; n <= 16; n++) {
  const plan = saucePlan(n);
  assert.equal(plan.length, want[n], `party of ${n}`);
  assert.equal(new Set(plan.map((q) => q.slot)).size, plan.length, `party of ${n}: one stand each`);
  assert.equal(plan[plan.length - 1].slot, 9, `party of ${n}: the last stand is at the end of the street`);
}
console.log('Sauce plans match the table for 2 to 16 players');

// A cab and the cart: the cab that hits it takes three tiers off the cake,
// once, and the cart ends up beside the cab, never inside it
{
  const w = createWorld({ seed: 3, startCp: 1 });
  addPlayer(w, 'a', undefined, 'groom');
  addPlayer(w, 'b', undefined, 'dj');
  for (let i = 0; i < 400 && w.dir.wait >= 0; i++) {
    for (const p of w.players.values()) Object.assign(p.m, { x: 0, y: 0, z: 42.8 });
    tickWorld(w, TICK);
  }
  const c = w.cart;
  Object.assign(c, { x: TAXI_LANES[0], z: 20 }); // in the cabs' way
  w.taxis.length = 0;
  w.taxis.push({ x: TAXI_LANES[0], z: 0, dir: 1, honkT: 0 });
  const before = c.hp;
  let inside = 0;
  for (let i = 0; i < 120; i++) {
    for (const p of w.players.values()) Object.assign(p.m, { x: 4, y: 0, z: 30 }); // (nobody near: it stays put)
    tickWorld(w, TICK);
    for (const t of w.taxis) if (Math.abs(c.x - t.x) < 0.95 + 0.9 - 0.01 && Math.abs(c.z - t.z) < 2.2 + 0.9 - 0.01) inside++;
  }
  assert.equal(before - c.hp, 430, 'a cab takes three tiers');
  assert.equal(inside, 0, 'the cart is never inside a cab');
  console.log('A cab hits the cart: three tiers lost, the cart knocked out of its lane');
}

// Steering: the cart and its pusher both go the way they steer from the first
// tick, whichever way they face, and never the other way first
{
  const DIRS = [[0, 1], [0, -1], [1, 1], [1, -1], [1, 0], [-1, 0]];
  for (const yaw of [0, Math.PI / 2, Math.PI]) {
    for (const [f, s] of DIRS) {
      const w = createWorld({ seed: 3, startCp: 1 });
      const p = addPlayer(w, 'a', undefined, 'groom');
      const b = addPlayer(w, 'b', undefined, 'dj');
      for (let i = 0; i < 400 && w.dir.wait >= 0; i++) {
        for (const q of w.players.values()) Object.assign(q.m, { x: 0, y: 0, z: 42.8 });
        tickWorld(w, TICK);
      }
      const c = w.cart;
      tickWorld(w, TICK);
      w.run.next = w.run.plan.length; // (no checkpoints)
      Object.assign(c, { x: 0, z: -19, yaw: 0 }); // (in the open)
      Object.assign(p.m, { x: 0, y: 0, z: -17.5 });
      Object.assign(b.m, { x: 4, y: 0, z: 30 });
      const go = (f, s) => {
        w.taxis.length = 0;
        p.c.hp = 150;
        applyInput(w, 'a', parseInput({ f, s, yaw, pitch: 0, use: true, dt: TICK }));
        tickWorld(w, TICK);
      };
      go(0, 0);
      go(0, 0);
      assert.ok(p.c.pushing, 'pushing');
      // the way they steer, in the world (as sim.js stepPlayer has it)
      const wx = -Math.sin(yaw) * f + Math.cos(yaw) * s;
      const wz = -Math.cos(yaw) * f - Math.sin(yaw) * s;
      for (let i = 0; i < 30; i++) {
        const was = [p.m.x, p.m.z, c.x, c.z];
        go(f, s);
        const at = `f ${f}, s ${s}, yaw ${yaw.toFixed(2)}, tick ${i}`;
        assert.ok((p.m.x - was[0]) * wx + (p.m.z - was[1]) * wz > 0.01, 'the pusher goes the way they steer: ' + at);
        assert.ok((c.x - was[2]) * wx + (c.z - was[3]) * wz > 0.01, 'the cart goes the way it is steered: ' + at);
      }
    }
  }
  console.log('Steering: cart and pusher go the way they steer');
}

// The street: the cart can't go through anything solid. Straight up a sidewalk
// is blocked, straight up the road the cabs wreck the cake; crossing over to the
// clear side in the gaps, it gets through unhit. And cabs drive through nothing.
const inCart = (x, z) => {
  let deep = 0;
  for (const b of BOXES) {
    if (b.gate || b.min.y > 1.3 || b.max.y < 0.2) continue;
    const dx = x - Math.max(b.min.x, Math.min(b.max.x, x));
    const dz = z - Math.max(b.min.z, Math.min(b.max.z, z));
    deep = Math.max(deep, 0.9 - Math.hypot(dx, dz));
  }
  return deep;
};
{
  const push = (x, steer, seed = 3) => {
    const w = createWorld({ seed, startCp: 1 });
    w.time = seed * 1.7;
    const p = addPlayer(w, 'a', undefined, 'groom');
    const b = addPlayer(w, 'b', undefined, 'dj');
    for (let i = 0; i < 400 && w.dir.wait >= 0; i++) {
      for (const q of w.players.values()) Object.assign(q.m, { x: 0, y: 0, z: 42.8 });
      tickWorld(w, TICK);
    }
    const c = w.cart;
    tickWorld(w, TICK);
    w.run.next = w.run.plan.length;
    Object.assign(c, { x, z: 39.45, yaw: 0 });
    Object.assign(p.m, { x, y: 0, z: 40.95 });
    let deep = 0;
    let crossed = 0;
    let hits = 0;
    let side = Math.sign(x) || 1;
    let i = 0;
    for (; i < 200 / TICK && w.dir.stage === 'block'; i++) {
      clearHorde(w.horde);
      c.hp = 1000;
      p.c.hp = b.c.hp = 150;
      p.c.kd = 0;
      Object.assign(b.m, { x: 0, y: 0, z: 43 });
      const go = steer ? cartSteer(c.x, c.z, w.taxis, w.time % 10 < 5) : { x: Math.max(-1, Math.min(1, x - c.x)), z: -1 };
      applyInput(w, 'a', parseInput({ f: -go.z, s: go.x, yaw: 0, pitch: 0, use: true, dt: TICK }));
      tickWorld(w, TICK);
      hits += w.log.filter((e) => e.k === 'cartcrash' && !e.counted && (e.counted = true)).length;
      deep = Math.max(deep, inCart(c.x, c.z));
      if (Math.abs(c.x) > 3.7 && Math.sign(c.x) !== side) {
        crossed++;
        side = Math.sign(c.x);
      }
    }
    return { stage: w.dir.stage, x: c.x, z: c.z, deep, crossed, hits, t: i * TICK };
  };
  for (let x = -5; x <= 5; x += 1) {
    const r = push(x, false);
    assert.ok(r.stage === 'block' || r.hits >= 3, `straight up the street at x ${x} loses the cake or is blocked: ${JSON.stringify(r)}`);
    assert.ok(r.deep < 0.01, `never inside anything (x ${x}: ${r.deep})`);
  }
  const ts = [];
  for (let seed = 1; seed <= 8; seed++) {
    const r = push(-3.2, true, seed);
    assert.equal(r.stage, 'franken', 'crossing over it gets through: ' + JSON.stringify(r));
    assert.ok(r.deep < 0.01, 'never inside anything: ' + r.deep);
    assert.equal(r.crossed, 4, 'over the street four times');
    ts.push(r.t.toFixed(0) + 's/' + r.hits);
  }
  for (const x of TAXI_LANES)
    for (const b of BOXES)
      assert.ok(b.gate || b.min.y > 1.4 || b.max.y < 0.2 || b.max.x < x - TAXI.halfW || b.min.x > x + TAXI.halfW || b.max.z < TAXI.z0 || b.min.z > TAXI.z1, `a ${b.kind} in the cabs' way`);
  console.log(`The street: four crossings (seconds/cab hits, by start): ${ts.join(' ')}`);
}

function run(n) {
  const world = createWorld({ seed: 11 + n });
  const ids = [];
  const bots = new Map();
  for (let i = 0; i < n; i++) {
    const id = 'p' + i;
    addPlayer(world, id, undefined, i ? PLAYER_IDS[i % PLAYER_IDS.length] === 'groom' ? 'dj' : PLAYER_IDS[i % PLAYER_IDS.length] : 'groom');
    ids.push(id);
    bots.set(id, new Bot(i ? { nav: id, lead: 'p0', spread: i * 2.4 } : { nav: id }));
  }
  const log = [];
  let seen = 0;
  let acc = 0;
  let devours = 0;
  let crashes = 0;
  let revives = 0;
  const downs = new Set();
  let bossLow = Infinity;
  let lastStage = '';
  const heights = new Map();
  let lured = false;
  for (let step = 0; step < (MINUTES * 60) / STEP_DT; step++) {
    const view = worldEntities(world);
    const team = [...world.players.values()].map((p) => ({ id: p.id, x: p.m.x, y: p.m.y, z: p.m.z, down: Boolean(p.c.down) }));
    for (const id of ids) {
      if (GOD) world.players.get(id).c.hp = 150;
      const input = bots.get(id).input({ me: view[id], c: view['c:' + id], horde: view['h:0'].a, d: view['d:0'], id, team }, STEP_DT);
      applyInput(world, id, parseInput(input));
    }
    acc += STEP_DT;
    while (acc >= TICK) {
      acc -= TICK;
      tickWorld(world, TICK);
    }
    // (sauce draws hotdogs in the boss fight only)
    if (world.horde.lured) {
      assert.equal(world.dir.stage, 'franken', 'a hotdog went for someone Sauced before the boss fight');
      lured = true;
    }
    // (nobody's thrown up onto a roof by walking into something; back in the box room is a respawn)
    for (const p of world.players.values()) {
      if (world.dir.stage === 'block' && !(p.m.z > 44.3 && p.m.y < 0.1)) assert.ok(p.m.y - (heights.get(p.id) ?? 0) < 1, `${p.id} thrown up to ${p.m.x.toFixed(1)}, ${p.m.y.toFixed(1)}, ${p.m.z.toFixed(1)}`);
      heights.set(p.id, p.m.y);
    }
    if (world.dir.stage === 'block' && world.cart) assert.ok(inCart(world.cart.x, world.cart.z) < 0.01, `the cart's inside something at ${world.cart.x}, ${world.cart.z}`);
    if (world.dir.stage === 'franken' && view['d:0'].boss) bossLow = Math.min(bossLow, view['d:0'].boss[0]);
    for (const e of world.log) {
      if (e.seq <= seen) continue;
      seen = e.seq;
      if (e.k === 'devour') devours++;
      if (e.k === 'cartcrash') crashes++;
      if (e.k === 'heal' && downs.has(e.p)) {
        revives++;
        downs.delete(e.p);
      }
      if (e.k === 'down') downs.add(e.p);
      if (e.k === 'stage' && e.stage !== lastStage) {
        lastStage = e.stage;
        log.push(`${fmt(world.time)} ${e.stage}${e.restart ? ' (restart)' : ''}`);
      }
      if (e.k === 'stand') log.push(`${fmt(world.time)}   stand ${e.slot}`);
      if (['wipe', 'cartdown'].includes(e.k)) log.push(`${fmt(world.time)}   ${e.k} [${world.dir.stage}]`);
    }
    if (world.dir.stage === 'demo' && world.dir.t > 2) break;
  }
  const sauced = [...world.players.values()].map((p) => p.sauce || 0);
  const wet = sauced.filter(Boolean).length;
  const won = world.dir.stage === 'demo';
  if (won) assert.ok(lured, 'nothing went for the Sauced in the boss fight');
  console.log(`Party of ${n}: ${won ? 'past Shub-Dogoth' : 'stuck at ' + world.dir.stage} at ${fmt(world.time)}; Sauced at the end ${wet}; Shub-Dogoth lowest ${bossLow === Infinity ? '-' : bossLow}; devoured ${devours}; cabs into the cart ${crashes}${GOD ? '' : `; got back up ${revives}`}`);
  for (const s of log) console.log('  ' + s);
  return won;
}

let ok = true;
for (const n of SIZES) ok = run(n) && ok;
process.exit(ok ? 0 : 1);
