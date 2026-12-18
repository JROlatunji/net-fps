// Headless test of the party minigame "The usual?" (js/usual.js), no browser:
// scripted players aim at their team's next item (sometimes they miss or
// shoot the wrong one), refill when empty, and the winner picks who drinks.
// Run: node scripts/test-usual.mjs [--players N] [--rounds R] [--seed S] [--skill 0..1]
//
// Reports each round's score, hits and wrong shots, the sips owed, slimes
// and how long a tick takes. Solo (--players 1) plays the CPU team.

import { PLAYER, STEP_DT, TICK, addPlayer, applyInput, createWorld, parseInput, tickWorld, worldEntities } from '../js/sim.js';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? Number(args[i + 1]) : fallback;
};
const N = opt('players', 4);
const ROUNDS = opt('rounds', 3);
const SEED = opt('seed', 3);
const SKILL = opt('skill', 0.7); // how often a bot picks the right item

let r = SEED * 7919;
const rand = () => ((r = (r * 16807) % 2147483647) / 2147483647);

const world = createWorld({ seed: SEED, mode: 'usual', solo: N === 1 });
const ids = Array.from({ length: N }, (_, i) => (i === 0 ? 'groom' : `p${i}`));
ids.forEach((id, i) => addPlayer(world, id, { groom: i === 0 }));
const bots = Object.fromEntries(ids.map((id) => [id, { sw: 0, pk: 0, target: null, retarget: 0, f: 0, s: 0, walk: 0 }]));

const counts = {};
let ticks = 0, tickMs = 0, worst = 0;
let acc = 0;
const results = [];
let lastPhase = 'play';
let t = 0;
let seen = 0;

while (results.length < ROUNDS && t < ROUNDS * 120) {
  // a random order each step, so no bot always gets the first shot
  const order = [...ids].sort(() => rand() - 0.5);
  for (const id of order) {
    const b = bots[id];
    const p = world.players.get(id);
    const view = { f: b.f, s: b.s, yaw: p.m.yaw, pitch: p.m.pitch ?? 0, dt: STEP_DT, sw: b.sw, pk: b.pk, ps: 0 };
    // wander a little
    if ((b.walk -= STEP_DT) <= 0) {
      b.walk = 1 + rand() * 2;
      b.f = rand() < 0.5 ? 0 : rand() * 2 - 1;
      b.s = rand() < 0.5 ? 0 : rand() * 2 - 1;
    }
    // pick a target: the team's next item most of the time, any item otherwise
    if ((b.retarget -= STEP_DT) <= 0 || !world.items.includes(b.target)) {
      b.retarget = 0.4 + rand() * 0.5;
      b.react = 0.25 + rand() * 0.35; // a person's reaction time before the first squirt
      const need = world.orders[p.team][world.progress[p.team]];
      const right = world.items.filter((it) => it.kind === need && it.y > 0.8);
      const any = world.items[Math.floor(rand() * world.items.length)] ?? null;
      b.target = rand() < SKILL ? (right.length ? right[Math.floor(rand() * right.length)] : null) : any;
    }
    b.react = Math.max(0, (b.react ?? 0) - STEP_DT);
    if (b.target && b.react <= 0) {
      const ex = p.m.x, ey = p.m.y + PLAYER.eye, ez = p.m.z;
      const jit = (rand() - 0.5) * 0.08;
      const dx = b.target.x - ex, dy = b.target.y - ey, dz = b.target.z - ez;
      view.yaw = Math.atan2(-dx, -dz) + jit;
      view.pitch = Math.atan2(dy, Math.hypot(dx, dz)) + jit;
      view.atk = true;
    }
    if (p.ammo <= 0 && p.reloadT <= 0) b.sw++;
    // the winner hands out sips: picks the first name after a second or two
    if (world.phase === 'results' && world.result?.pickBy === id && !world.result.sent && rand() < 0.02) {
      b.pk++;
      view.pk = b.pk;
      view.ps = Math.floor(rand() * world.result.choices.length);
    }
    applyInput(world, id, parseInput(view));
  }
  acc += STEP_DT;
  while (acc >= TICK) {
    acc -= TICK;
    const t0 = performance.now();
    tickWorld(world, TICK);
    const ms = performance.now() - t0;
    tickMs += ms;
    worst = Math.max(worst, ms);
    ticks++;
    worldEntities(world); // (built each tick, as the host does)
  }
  t += STEP_DT;
  for (const e of world.log) if (e.seq > seen) { seen = e.seq; counts[e.k] = (counts[e.k] ?? 0) + 1; }
  if (lastPhase === 'play' && world.phase === 'results') {
    const stats = ids.map((id) => {
      const p = world.players.get(id);
      return `${id}(team ${p.team}) hits ${p.hits} wrong ${p.wrong}`;
    });
    results.push({ round: world.round, score: [...world.score], win: world.result.win, mvp: world.result.mvp, stats });
  }
  lastPhase = world.phase;
}

console.log(`"The usual?": ${N} player(s), skill ${SKILL}, seed ${SEED}`);
for (const x of results) {
  console.log(`  round ${x.round}: score ${x.score.join('–')}, winner ${x.win === -1 ? 'tie' : `team ${x.win}`}, best shot ${x.mvp ?? '-'}`);
  console.log(`    ${x.stats.join(' · ')}`);
}
console.log(`  sips owed ${JSON.stringify(Object.fromEntries(world.drinks))}`);
console.log(`  events ${JSON.stringify(counts)}`);
console.log(`  tick: ${(tickMs / ticks).toFixed(3)} ms average, ${worst.toFixed(2)} ms worst; ${t.toFixed(0)} s game time`);
