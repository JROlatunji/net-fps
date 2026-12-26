// Level 1's reveal (js/spill.js): no hotdogs till somebody's taken the cart and pushed it 5 m; the barriers go when it's taken; then the
// scene, with everybody held still and nobody hurt; and at the end of it they're all round you. On the hand-built street and random ones.
// node scripts/test-spill.mjs
import assert from 'node:assert/strict';
import { STEP_DT, TICK, addPlayer, applyInput, createWorld, parseInput, tickWorld, worldEntities } from '../js/sim.js';
import { cutscene } from '../js/director.js';
import { DUMMY } from '../js/horde.js';
import { LINES, RIGHT_NOW, lineTime } from '../js/grace.js';
import { solidAt } from '../js/geo.js';
import { SPILL, middle, ringOf } from '../js/spill.js';
import { BotTeam } from '../js/bot.js';

const WHO = ['groom', 'dj', 'maid', 'photo', 'bestman', 'caterer', 'ex', 'mother', 'manager', 'crasher', 'flower', 'ring'];
const hotdogs = (w) => [...Array(w.horde.used).keys()].filter((i) => w.horde.on[i] && w.horde.kind[i] !== DUMMY);
// as far as the cart being yours to push
function street(n, map) {
  const w = createWorld({ seed: 3, map });
  for (let i = 0; i < n; i++) addPlayer(w, 'p' + i, undefined, WHO[i]);
  for (let i = 0; i < 40 / TICK && w.dir.stage !== 'stroll'; i++) {
    if (w.dir.stage !== 'intro') [...w.players.values()].forEach((p, k) => Object.assign(p.m, { x: -3 + (k % 4) * 0.6, y: 0, z: 43 }));
    tickWorld(w, TICK);
    assert.equal(w.dir.stage === 'intro' && hotdogs(w).length, w.dir.stage === 'intro' ? 0 : false);
  }
  assert.equal(w.dir.stage, 'stroll');
  return w;
}
const push = (w, id, f = 1) => applyInput(w, id, { ...parseInput({ f, s: 0, yaw: 0, use: true }), dt: STEP_DT });

for (const [n, map] of [[1, 0], [2, 7], [4, 0], [4, 25], [8, 12], [12, 31]]) {
  const w = street(n, map);
  const said = [];
  let seq = Math.max(0, ...w.log.map((e) => e.seq));
  const hear = () => { for (const e of w.log) if (e.seq > seq) (seq = e.seq), e.k === 'say' && said.push([e.id, w.time]); };
  // nobody takes it: nothing happens, but she says so
  for (let i = 0; i < 40 / TICK; i++) tickWorld(w, TICK), hear();
  assert.equal(w.dir.stage, 'stroll');
  assert.equal(w.gates.barriers, 1, 'the barriers are up till somebody takes it');
  assert.equal(hotdogs(w).length, 0);
  assert.equal(w.taxis.length, 0);
  assert.equal(said.filter(([id]) => id === 'tipStay').length, 1);
  // somebody does
  const p = w.players.get('p0');
  Object.assign(p.m, { x: w.cart.x, y: 0, z: w.cart.z + 1.5 });
  const from = w.cart.z;
  for (let i = 0; i < 20 / TICK && w.dir.stage === 'stroll'; i++) {
    push(w, 'p0');
    tickWorld(w, TICK), hear();
    if (w.dir.stage === 'stroll') assert.equal(hotdogs(w).length, 0, 'not one, till it’s gone 5 m');
    if (p.c.pushing) assert.equal(w.gates.barriers, 0);
  }
  assert.equal(w.dir.stage, 'spill');
  assert(Math.abs(from - w.cart.z - SPILL.at) < 0.1, `5 m: ${from - w.cart.z}`);
  // the scene
  assert(cutscene(w));
  const hp = [...w.players.values()].map((q) => q.c.hp);
  let t = 0;
  for (; t < 30 && w.dir.stage === 'spill'; t += TICK) {
    if (t > 0.1) [...w.players.values()].forEach((q) => assert.equal(q.m.h, t > 0.2 ? 1 : q.m.h));
    for (const id of w.players.keys()) push(w, id);
    tickWorld(w, TICK), hear();
    const d = worldEntities(w)['d:0'];
    if (w.dir.stage === 'spill') assert.equal(d.sp.length, 5);
    if (w.dir.stage === 'spill' && w.dir.t > SPILL.stand + SPILL.each + SPILL.up + 0.1) assert.equal(hotdogs(w).length, w.dir.sp.n);
  }
  assert(Math.abs(t - SPILL.end) < 0.2);
  assert.deepEqual([...w.players.values()].map((q) => q.c.hp), hp, 'nobody hurt');
  const { c, n: many } = w.dir.sp;
  const m = middle(c);
  const ring = ringOf(c, many);
  for (const q of ring) assert(!solidAt(q.x, 0.5, q.z) && Math.hypot(q.x - m.x, q.z - m.z) > 2.5, 'they’ve room to stand up');
  // all round: no gap you could stroll out through without passing one
  const round = ring.map((q) => Math.atan2(q.x - m.x, q.z - m.z)).sort((a, b) => a - b);
  const gap = Math.max(...round.map((a, k) => (k ? a - round[k - 1] : a + 2 * Math.PI - round.at(-1))));
  assert(gap < 1.3, `surrounded: ${gap}`);
  for (const q of w.players.values()) assert(Math.hypot(q.m.x - m.x, q.m.z - m.z) < 4.6, 'and you’re in the middle of it');
  // then it's the block, with the cart where it was
  assert.equal(w.dir.stage, 'block');
  assert(w.cart && Math.abs(from - w.cart.z - SPILL.at) < 0.2);
  assert.equal(w.checkpoint, 1);
  // and everybody's said their piece, one at a time
  assert.deepEqual(said.map(([id]) => id).filter((id) => /^(roll|burst)/.test(id)), ['roll1', 'roll2', 'burst1', 'burst2', 'burst3', 'burst4']);
  said.forEach(([id, at], k) => k > 0 && /^(roll1|burst|block1)/.test(id) && assert(at >= said[k - 1][1] + lineTime(said[k - 1][0]) - 0.15, `${id} over ${said[k - 1][0]}`));
  console.log(`${n} of you, city ${map}: ${many} of them all round you after ${t.toFixed(1)} s`);
}
for (const id of ['roll2', 'burst1', 'burst2', 'burst3', 'burst4']) assert(RIGHT_NOW.has(id) && LINES[id]);
{
  // skipping it leaves everything as if you'd watched
  const w = street(3, 7);
  Object.assign(w.players.get('p0').m, { x: w.cart.x, y: 0, z: w.cart.z + 1.5 });
  for (let i = 0; i < 20 / TICK && w.dir.stage === 'stroll'; i++) push(w, 'p0'), tickWorld(w, TICK);
  for (let i = 0; i < 30; i++) tickWorld(w, TICK);
  w.skipNow = true;
  tickWorld(w, TICK);
  assert.equal(w.dir.stage, 'block');
  assert(hotdogs(w).length >= w.dir.sp.n);
  console.log('Skipped: they’re all there');
}
{
  // bots: the first push is somebody real's, for a while; and with nobody real, they get on with it
  for (const real of [true, false]) {
    const w = street(real ? 1 : 0 || 1, 7);
    const roster = {};
    if (!real) w.players.clear();
    const bots = new BotTeam({ world: w, observer: !real, isHost: true, myId: real ? 'p0' : null, roster: () => roster });
    for (const c of ['dj', 'bestman', 'photo']) bots.add(c);
    if (!real) for (const p of w.players.values()) Object.assign(p.m, { x: -1, y: 0, z: 43 });
    let t = 0;
    for (let k = 0; t < 45 && w.dir.stage === 'stroll'; t += STEP_DT, k++) bots.step(STEP_DT), k % 2 && tickWorld(w, TICK);
    assert.equal(w.dir.stage, 'spill');
    assert(real ? t > 20 : t < 20, `${t}`);
  }
  console.log('Bots leave the first push to you, for a while');
}
