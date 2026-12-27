// The garden through the right portal on level 3's jumps (js/garden.js), new every go: node scripts/test-garden.mjs. 400 of them: each can be got through, with the real rules; the hole's
// well hidden; you fall in it if you go over it, however fast; and every machine makes the same one of the same number.
import assert from 'node:assert/strict';
import { MID, POOL, WIDE, X0, X1, Y, Z0, Z1, garden, layGarden } from '../js/garden.js';
import { Leapers } from '../js/leapsbot.js';
import { leaps } from '../js/leaps.js';
import { LEAPS_CP, STATION } from '../js/level3.js';
import { addPlayer, createWorld, tickWorld, worldEntities } from '../js/sim.js';

const J = leaps();
const DT = 1 / 60;
const before = JSON.stringify([J.B, J.ROUTE]);
const spots = new Set();
const sides = new Set();
let [long, slow] = [0, 0];
for (let seed = 1; seed <= 400; seed++) {
  const t0 = performance.now();
  const G = layGarden(seed);
  slow = Math.max(slow, performance.now() - t0);
  spots.add(G.at.map((v) => Math.round(v / 2)).join());
  sides.add([G.at[0] - X0, X1 - G.at[0], G.at[1] - Z0, Z1 - G.at[1]].map((v, i, l) => (v === Math.min(...l) ? i : '')).join(''));
  // all the way, on foot, from where the portal puts you to the end of the corridor
  const me = J.start(J.BEHIND);
  let t = 0;
  let rail = false;
  const go = (to) => {
    for (let n = 0; n < 900; n++) {
      const [x, z] = [to[0] - me.p[0], to[2] - me.p[2]];
      const d = Math.hypot(x, z);
      if (d < 0.25 && Math.abs(me.p[1] - to[1]) < 0.3) return;
      J.step(me, d < 0.1 ? { x: 0, z: 0 } : { x: x / d, z: z / d }, (t += DT), DT);
      rail ||= me.on && me.p[0] > 275 && Math.abs(me.p[2] + 110.9) < 0.6 && Math.abs(me.p[1] + 37) < 0.1; // (out along the corridor: there's no checkpoint in it any more. The Groom, Dec 27)
    }
    assert.fail(`garden ${seed}: stuck at ${me.p.map((v) => v.toFixed(2))}, on the way to ${to}`);
  };
  for (const [, what, to] of G.steps) if (what !== 'stand') go(to);
  assert.ok(rail, `garden ${seed}: out along the corridor`);
  long = Math.max(long, t);
  // hidden: something solid between you and it, from the cave, the pool and all round the open ground
  const seen = (x, z) => { for (let k = 0; k < 1; k += 0.01) { const p = [x + (G.at[0] - x) * k, Y + 1.6 * (1 - k), z + (G.at[1] - z) * k]; if (G.rocks.some((b) => p[0] > b.x0 && p[0] < b.x1 && p[1] < b.y1 && p[2] > b.z0 && p[2] < b.z1)) return false; } return true; };
  assert.ok(!seen(X0, MID[1]), `garden ${seed}: you can see it from the cave`);
  for (let a = 0; a < 6.28; a += 0.3) assert.ok(!seen(MID[0] + Math.cos(a) * POOL, MID[1] + Math.sin(a) * POOL), `garden ${seed}: you can see it from the pool`);
  // over it, any way there's room for, at a walk and at a run: you're in it. Near the side of it, and you're not
  for (const run of [false, true]) for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const aside of [0, 0.42]) {
    const from = [G.at[0] - dx * (WIDE / 2 + 0.2) + dz * aside, Y, G.at[1] - dz * (WIDE / 2 + 0.2) + dx * aside];
    const s = J.start(from);
    (s.v[0] = dx * (run ? 8.5 : 5.5)), (s.v[2] = dz * (run ? 8.5 : 5.5));
    for (let n = 0; n < 120; n++) J.step(s, { x: n < 40 ? dx : 0, z: n < 40 ? dz : 0, run }, n * DT, DT);
    assert.ok(Math.abs(s.p[1] + 37) < 0.05, `garden ${seed}: strode over it at ${s.p}`);
  }
}
assert.equal(JSON.stringify([J.B, J.ROUTE]), before, 'nothing else on the station changes');
assert.ok(spots.size > 40 && sides.size >= 4, `it's all over the place: ${spots.size} places, ${sides.size} sides`);
const one = JSON.stringify(layGarden(77));
layGarden(78);
assert.equal(JSON.stringify(layGarden(77)), one, 'the same number, the same garden');
// new every go, and everybody's told
{
  const seeds = [1, 2, 3].map((seed) => { const w = createWorld({ seed, map: STATION, startCp: LEAPS_CP }); addPlayer(w, 'a', undefined, 'groom'); tickWorld(w, DT); const { g } = worldEntities(w)['d:0'].lp; assert.equal(garden().seed, g); return g; });
  assert.equal(new Set(seeds).size, 3, 'a new one every go');
}
// and bots find their way through whichever it is
for (let n = 0; n < 12; n++) {
  const w = createWorld({ seed: 100 + n, map: STATION, startCp: LEAPS_CP });
  addPlayer(w, 'b', undefined, 'groom');
  const p = w.players.get('b');
  p.bot = true;
  Object.assign(w.dir.lv, { lock: false, hatch: 0.01, calm: true, found: true });
  tickWorld(w, DT); // (out of the airlock)
  Object.assign(p.m, { x: J.BEHIND[0], y: J.BEHIND[1], z: J.BEHIND[2], g: 1 });
  p.lv.rail = J.RAILS.findLastIndex((q) => q[4] === 8);
  const bots = new Leapers();
  let k = 0;
  while (J.RAILS[p.lv.rail][4] < 10 && k++ < 60 * 90) bots.step(w, [{ id: 'b' }], DT), k % 2 && tickWorld(w, DT * 2);
  assert.ok(J.RAILS[p.lv.rail][4] >= 10 && !p.lv.falls, `a bot through garden ${w.dir.lv.seed}: at ${[p.m.x, p.m.y, p.m.z]}`);
}
console.log(`400 gardens: the hole in ${spots.size} places; ${long.toFixed(0)} s through it at the longest; ${slow.toFixed(0)} ms to lay one at the slowest`);
console.log('ok');
