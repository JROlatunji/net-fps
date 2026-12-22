// Headless test of Level 1 (no browser): the shared sim (js/sim.js) with the
// test bot (js/bot.js) playing solo, as the page's ?bot=1 does, and the
// 250-hotdog timing. Run: node scripts/test-sim.mjs [--from N] [--minutes M] [--readable]
//
// Reports each stage reached (with the game time), checkpoints, wipes,
// failed objectives, drinks, and how long a world tick takes with 250
// hotdogs chasing (the frame-rate budget is 33 ms a frame at 30 fps; the
// sim's share should be a few ms).

import { STEP_DT, TICK, addPlayer, applyInput, createWorld, parseInput, tickWorld, worldEntities } from '../js/sim.js';
import { CHECKPOINTS } from '../js/level1.js';
import { Bot } from '../js/bot.js';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? Number(args[i + 1]) : fallback;
};
const FROM = opt('from', -1);
const MINUTES = opt('minutes', 45);
const SEED = opt('seed', 7);
// The bot can't go down, to check every stage runs and not the difficulty (solo
// is parked: director.js saucePlan). --mortal: it can
const GOD = !args.includes('--mortal');
const OVER = ['demo', 'done']; // (the game ends after Shub-Dogoth; --from 3 on plays the later sections)

function playthrough() {
  const world = createWorld({ seed: SEED, startCp: FROM, readable: args.includes('--readable') }); // (--readable: the readable-horde test)
  addPlayer(world, 'solo', FROM >= 0 ? CHECKPOINTS[FROM] : undefined);
  const bot = new Bot();
  let acc = 0;
  let seen = 0;
  const stages = [];
  const counts = {};
  let lastStage = '';
  let tickMs = 0;
  let ticks = 0;
  let maxTick = 0;
  let maxAlive = 0;
  const t0 = performance.now();
  let ents = worldEntities(world);
  for (let step = 0; step < (MINUTES * 60) / STEP_DT; step++) {
    if (GOD) world.players.get('solo').c.hp = 150;
    if (step % 2 === 0) ents = worldEntities(world);
    const input = bot.input({ me: ents.solo, c: ents['c:solo'], horde: ents['h:0'].a, d: ents['d:0'], id: 'solo' }, STEP_DT);
    applyInput(world, 'solo', parseInput(input));
    acc += STEP_DT;
    while (acc >= TICK) {
      acc -= TICK;
      const a = performance.now();
      tickWorld(world, TICK);
      const ms = performance.now() - a;
      tickMs += ms;
      ticks++;
      maxTick = Math.max(maxTick, ms);
      maxAlive = Math.max(maxAlive, world.horde.alive);
    }
    for (const e of world.log) {
      if (e.seq <= seen) continue;
      seen = e.seq;
      counts[e.k] = (counts[e.k] ?? 0) + 1;
      if (e.k === 'stage' && e.stage !== lastStage) {
        lastStage = e.stage;
        stages.push(`${fmt(world.time)} ${e.stage}${e.restart ? ' (restart)' : ''}`);
      }
      if (['wipe', 'fail', 'checkpoint', 'cartdown'].includes(e.k)) stages.push(`${fmt(world.time)}   ${e.k}${e.cp !== undefined ? ` ${e.cp}` : ''} [${world.dir.stage}]`);
    }
    if (OVER.includes(world.dir.stage) && world.dir.t > 3) break;
  }
  const me = world.players.get('solo');
  console.log(`Play-through (test bot, solo${GOD ? ', can\'t go down' : ''}${FROM >= 0 ? `, from checkpoint ${FROM}` : ''})`);
  for (const s of stages) console.log(`  ${s}`);
  console.log(`  ended: ${world.dir.stage} at ${fmt(world.time)} game time (${((performance.now() - t0) / 1000).toFixed(1)} s real)`);
  console.log(`  position ${me.m.x.toFixed(1)}, ${me.m.y.toFixed(1)}, ${me.m.z.toFixed(1)}; hp ${Math.ceil(me.c.hp)}; kills ${world.kills}; most alive ${maxAlive}`);
  console.log(`  drinks ${JSON.stringify(Object.fromEntries(world.drinks))}`);
  console.log(`  tick: ${(tickMs / ticks).toFixed(2)} ms average, ${maxTick.toFixed(1)} ms worst`);
  console.log(`  events ${JSON.stringify(counts)}`);
  return OVER.includes(world.dir.stage);
}

function hordeTiming() {
  const world = createWorld({ seed: 3, hordeTarget: 250 });
  addPlayer(world, 'solo', CHECKPOINTS[1]);
  // a player who stands still (so the horde crowds round, the worst case)
  const input = parseInput({ dt: STEP_DT, aim: true });
  let acc = 0;
  const times = [];
  for (let step = 0; step < 40 / STEP_DT; step++) {
    const c = world.players.get('solo').c;
    c.hp = 1e9; // (never goes down: this is only the timing)
    applyInput(world, 'solo', input);
    acc += STEP_DT;
    while (acc >= TICK) {
      acc -= TICK;
      const a = performance.now();
      tickWorld(world, TICK);
      if (world.time > 10) times.push(performance.now() - a);
    }
  }
  times.sort((a, b) => a - b);
  const avg = times.reduce((s, t) => s + t, 0) / times.length;
  console.log(`250 hotdogs: ${world.horde.alive} alive; tick ${avg.toFixed(2)} ms average, ${times[Math.floor(times.length * 0.95)].toFixed(2)} ms 95th, ${times[times.length - 1].toFixed(1)} ms worst`);
  return world.horde.alive >= 240;
}

const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

const ok1 = args.includes('--no-timing') || hordeTiming();
const ok2 = playthrough();
process.exit(ok1 && ok2 ? 0 : 1);
