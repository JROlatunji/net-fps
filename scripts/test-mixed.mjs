// The wedding's bar with one or two real people and the rest bots (js/crew.js), which is how the Groom mostly plays it. The bots have to work round
// wherever you go, and they mustn't win it without you.
// node scripts/test-mixed.mjs [how many | nothing: checks] [of them real] [games] [starts | ahead | idle]
//   starts  the first of them stands by it, and picks it up. ahead: they go over the tables and wait. idle: they pull their tap, and that's all
import assert from 'node:assert/strict';
import { addPlayer, applyInput, createWorld, parseInput, tickWorld } from '../js/sim.js';
import { BotTeam } from '../js/bot.js';
import { CHEM, CHEM_CP, LAB, UP } from '../js/level2.js';
import { chemInput, chemJob, switches } from '../js/chem.js';
import { over } from '../js/crew.js';
import { HOLDING, RAT, spawnHotdog } from '../js/horde.js';
import { nextStep } from '../js/nav.js';
import { ON } from '../js/ratrun.js';
import { legOf, shutNow } from '../js/walls.js';
import { Clumsy } from './clumsy.mjs';

const T = 1 / 30;
const YOU = ['groom', 'crasher', 'bartender', 'photo', 'ex', 'flower'];
const THEM = ['bestman', 'maid', 'dj', 'caterer', 'manager', 'photo', 'ring'];

function play(n, real, seed, how, limit) {
  const w = createWorld({ map: LAB, seed, startCp: CHEM_CP });
  delete w.dir.c.show; // (not the scene as you walk in: barcut.js)
  const roster = {};
  const who = Array.from({ length: real }, (_, i) => {
    roster['me' + i] = { char: YOU[i] };
    return [addPlayer(w, 'me' + i, undefined, YOU[i]), new Clumsy(seed * 7 + i), {}];
  });
  const bots = new BotTeam({ world: w, observer: false, isHost: true, myId: 'me0', roster: () => roster });
  for (const c of THEM) if (w.players.size < n) bots.add(c);
  const had = new Set();
  let t = 0;
  for (; t < limit && !w.dir.c?.done && w.dir.stage !== 'bride'; t += T) {
    bots.step(T);
    const c = w.dir.c;
    if (c) who.forEach(([p, brain, o], i) => {
      if (p.c.down) return void applyInput(w, p.id, parseInput({ dt: T }));
      const rows = shutNow(w);
      const { x, z } = CHEM.stand;
      let job = { at: [p.m.x, UP, p.m.z], job: 'fight' };
      if (c.act === 'mix') {
        const [a, b] = switches(w.players.size)[i];
        job = { at: [a, UP, b], job: 'switch' };
      } else if (c.act === 'held' && c.by === p.id) {
        had.add(c.poured);
        job = legOf(p.m.z, rows) < rows.length ? { ...over(w, c, p, rows), job: 'carry' } : chemJob(w, p);
      } else if (how !== 'idle' && c.act === 'ready' && !p.mut) {
        const leg = how === 'starts' && !i ? 0 : Math.min(rows.length, 1 + ((i + seed) % Math.max(1, rows.length)));
        if (!leg) job = c.t > 7 ? { at: [x, UP, z - 1.1], job: 'take' } : { at: [x, UP, z - 1.6], job: 'fight' };
        else job = { at: [i % 2 ? 20 : 7, UP, rows[leg - 1].z - 1.8], job: 'catch' };
      } else if (how !== 'idle' && (c.act === 'held' || c.act === 'fly')) {
        const h = w.players.get(c.by);
        if (p.mut || !rows.length || legOf(p.m.z, rows) <= legOf(h.m.z, rows)) job = { at: [h.m.x + 1, UP, h.m.z + 1], job: 'fight', guard: h.id };
      }
      // (it's on the floor, and it's theirs to pick up)
      if (how !== 'idle' && (c.act === 'floor' || (c.act === 'fly' && c.land)) && !p.mut && Math.hypot(c.land[0] - p.m.x, c.land[2] - p.m.z) < 7) job = { at: [c.land[0], UP, c.land[2]], job: 'take' };
      const h = w.horde;
      const from = job.guard ? w.players.get(job.guard) : p;
      const foes = [];
      if (job.job !== 'carry' && job.job !== 'take') for (let k = 0; k < h.used; k++) if (h.on[k] && h.kind[k] === RAT && !(h.cling[k] && h.cling[k] < ON) && Math.hypot(h.x[k] - from.m.x, h.z[k] - from.m.z) < 3.2) foes.push({ id: h.id[k], x: h.x[k], z: h.z[k] });
      // (a bit further on than the next step; and they jump what they come up against)
      let m = p.m;
      let climb = false;
      for (let k = 0; k < 3 && !climb; k++) {
        const s = nextStep('mixed' + p.id, m.x, m.y, m.z, ...job.at, w.time);
        if (!s) break;
        m = s;
        climb = s.climb > 0.5;
      }
      const k = Math.max(1, 2 / (Math.hypot(m.x - p.m.x, m.z - p.m.z) || 1));
      const goal = Math.hypot(job.at[0] - p.m.x, job.at[2] - p.m.z) < 2 ? { x: job.at[0], z: job.at[2] } : { x: p.m.x + (m.x - p.m.x) * k, z: p.m.z + (m.z - p.m.z) * k };
      const input = brain.input(p.m, foes, goal, T, { rush: job.job !== 'fight' });
      input.sprint = !brain.fight;
      o.jam = input.f && Math.hypot(p.m.x - o.x, p.m.z - o.z) < 0.03 ? (o.jam ?? 0) + T : 0;
      [o.x, o.z] = [p.m.x, p.m.z];
      input.jump = climb || o.jam > 0.4;
      applyInput(w, p.id, parseInput(chemInput(w, p, job.job === 'carry' && c.t < 0.9 ? { ...job, to: null } : job, input)));
    });
    tickWorld(w, T);
  }
  return { done: Boolean(w.dir.c?.done || w.dir.stage === 'bride'), t, had: had.size };
}
function games(n, real, many, how, limit = 420) {
  const all = Array.from({ length: many }, (_, k) => play(n, real, k + 1, how, limit));
  const ok = all.filter((o) => o.done);
  console.log(`  ${n} of you, ${real} real (${how}): ${ok.length} of ${many} got through${ok.length ? ` in ${Math.round(ok.reduce((a, o) => a + o.t, 0) / ok.length)} s` : ''}; somebody real had it on ${(all.reduce((a, o) => a + o.had, 0) / many).toFixed(1)} runs of 4`);
  return ok.length;
}
// You're under a pile of rats with it in your hands, and the bots are a few metres off, on their way to somewhere else: how long till you're out? (s)
function buried(seed, poured, gap) {
  const w = createWorld({ map: LAB, seed, startCp: CHEM_CP });
  delete w.dir.c.show; // (not the scene as you walk in: barcut.js)
  const me = addPlayer(w, 'me0', undefined, 'groom');
  const bots = new BotTeam({ world: w, observer: false, isHost: true, myId: 'me0', roster: () => ({ me0: { char: 'groom' } }) });
  for (const c of THEM.slice(0, 3)) bots.add(c);
  const c = () => w.dir.c;
  for (let t = 0; t < 0.3; t += T) bots.step(T), tickWorld(w, T);
  w.dir.practised = true;
  Object.assign(c(), { poured, act: 'held', by: 'me0', t: 1, fuse: 9 });
  const put = (p, x, z) => Object.assign(p.m, { x, y: UP, z, vx: 0, vy: 0, vz: 0 });
  put(me, 6, -198.8);
  [...w.players.values()].filter((p) => p.bot).forEach((p, k) => put(p, 6 + gap + k * 1.2, -198.8));
  const h = w.horde;
  const me_ = [...w.players.keys()].sort().indexOf('me0');
  for (let k = 0; k < 5; k++) {
    const i = spawnHotdog(h, RAT, { kind: 'walk', x: 6, y: UP, z: -198.8, spread: 0 }, true, w.rand);
    Object.entries({ cling: ON + (k % 4) + 4 * me_, state: HOLDING, t: 0.9 }).forEach(([key, v]) => (h[key][i] = v));
  }
  for (let t = 0; t < 8; t += T) {
    Object.assign(c(), { fuse: 9, next: 99, pack: null, nextB: 99 });
    me.c.hp = me.c.maxHp;
    bots.step(T);
    applyInput(w, 'me0', parseInput({ dt: T }));
    tickWorld(w, T);
    if (t > 0.2 && !me.under) return t;
  }
  return 99;
}
if (process.argv[2]) games(Number(process.argv[2]), Number(process.argv[3]) || 1, Number(process.argv[4]) || 4, process.argv[5] || 'starts');
else {
  const out = [1, 2, 3].flatMap((poured) => [2.5, 4, 6].flatMap((gap) => [1, 2].map((seed) => buried(seed, poured, gap))));
  console.log(`  buried, with bots 2.5 to 6 m off: out in ${Math.min(...out).toFixed(1)} to ${Math.max(...out).toFixed(1)} s`);
  assert(Math.max(...out) < 5, 'they get you out, whatever else they were doing');
  assert(games(4, 1, 3, 'starts') >= 2, 'you and three bots');
  assert(games(4, 1, 6, 'ahead') >= 3, 'and wherever you go');
  assert(games(8, 1, 2, 'starts') >= 2, 'you and seven');
  assert(games(8, 1, 2, 'idle', 240) === 0, 'they don’t win it for you');
  console.log('ok');
}
