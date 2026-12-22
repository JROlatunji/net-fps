// Headless test of Level 1's cart run and the Franken-Mass (Jamal's design,
// Dec 21), with a party of test bots: the sauce stands each party size gets,
// who ends up Sauced with what, and whether the party gets past the
// Franken-Mass to the laundromat. Run: node scripts/test-cartrun.mjs [--sizes 2,4,6,9,16] [--minutes M] [--mortal]

import assert from 'node:assert/strict';
import { STEP_DT, TICK, addPlayer, applyInput, createWorld, parseInput, tickWorld, worldEntities } from '../js/sim.js';
import { saucePlan } from '../js/director.js';
import { Bot } from '../js/bot.js';
// (cast.js's ids, without three.js)
const PLAYER_IDS = ['maid', 'flower', 'ring', 'bartender', 'ex', 'groom', 'manager', 'crasher', 'bestman', 'photo', 'caterer', 'dj'];

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const SIZES = String(opt('sizes', '2,3,4,5,6,9,12,16')).split(',').map(Number);
const MINUTES = Number(opt('minutes', 12));
const GOD = !args.includes('--mortal');
const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

// the plan: the doc's table (tomato, mustard, stands)
const want = { 2: [1, 0], 3: [2, 0], 4: [2, 0], 5: [3, 0], 6: [2, 2], 7: [2, 2], 8: [2, 2], 9: [3, 3], 10: [3, 3], 11: [3, 3], 12: [4, 4], 13: [4, 4], 14: [4, 4], 15: [5, 5], 16: [5, 5] };
for (let n = 2; n <= 16; n++) {
  const plan = saucePlan(n);
  const t = plan.filter((q) => q.sauce === 1).length;
  const m = plan.filter((q) => q.sauce === 2).length;
  assert.deepEqual([t, m], want[n], `party of ${n}`);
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
  Object.assign(c, { x: -0.9, z: 20 }); // in the southbound lane
  w.taxis.length = 0;
  w.taxis.push({ x: -0.9, z: 0, dir: 1, honkT: 0 });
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
      Object.assign(c, { x: 0, z: 20, yaw: 0 });
      Object.assign(p.m, { x: 0, y: 0, z: 21.5 });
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
  for (let step = 0; step < (MINUTES * 60) / STEP_DT; step++) {
    const view = worldEntities(world);
    const team = [...world.players.values()].map((p) => ({ id: p.id, x: p.m.x, y: p.m.y, z: p.m.z, down: Boolean(p.c.down) }));
    for (const id of ids) {
      if (GOD) world.players.get(id).c.hp = 150;
      const input = bots.get(id).input({ me: view[id], c: view['c:' + id], horde: view['h:0'].a, d: view['d:0'], id, team }, STEP_DT);
      applyInput(world, id, parseInput(input));
    }
    // (bots in a big party jam the walk-up's front door: after 15 s there,
    // the test walks the stragglers out to the cart; that's the bots, not the level)
    if (world.dir.stage === 'walkup' && world.dir.t > 15) {
      let k = 0;
      for (const p of world.players.values()) Object.assign(p.m, { x: -6 + (k % 6) * 1.2, y: 0, z: 41 - Math.floor(k++ / 6) * 1.2, vx: 0, vy: 0, vz: 0 });
    }
    acc += STEP_DT;
    while (acc >= TICK) {
      acc -= TICK;
      tickWorld(world, TICK);
    }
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
      if (e.k === 'stand') log.push(`${fmt(world.time)}   stand ${e.slot} (${e.sauce === 2 ? 'mustard' : 'tomato'})`);
      if (['wipe', 'cartdown'].includes(e.k)) log.push(`${fmt(world.time)}   ${e.k} [${world.dir.stage}]`);
    }
    if (world.dir.stage === 'canal' || (world.dir.stage === 'regroup' && world.dir.from === 'franken' && world.dir.t > 2)) break;
  }
  const sauced = [...world.players.values()].map((p) => p.sauce || 0);
  const tomato = sauced.filter((s) => s === 1).length;
  const mustard = sauced.filter((s) => s === 2).length;
  const won = world.dir.stage === 'canal' || (world.dir.stage === 'regroup' && world.dir.from === 'franken');
  console.log(`Party of ${n}: ${won ? 'past the Franken-Mass' : 'stuck at ' + world.dir.stage} at ${fmt(world.time)}; Sauced at the end ${tomato} tomato, ${mustard} mustard; Franken-Mass lowest ${bossLow === Infinity ? '-' : bossLow}; devoured ${devours}; cabs into the cart ${crashes}${GOD ? '' : `; got back up ${revives}`}`);
  for (const s of log) console.log('  ' + s);
  return won;
}

let ok = true;
for (const n of SIZES) ok = run(n) && ok;
process.exit(ok ? 0 : 1);
