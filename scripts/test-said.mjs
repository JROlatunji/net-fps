// What's waiting to be said gets said, with people who take their time over it (in level 2's bar and the bride's fight a lot of it never was: 4 s in the
// queue, and it was dropped); and your bots start beside you, not inside you. node scripts/test-said.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { addPlayer, createWorld, localSession, tickWorld } from '../js/sim.js';
import { BELLY, BRIDE, BRIDE_CP, CHEM, CHEM_CP, GLASS, GULP, LAB, UP } from '../js/level2.js';
import { lineTime } from '../js/grace.js';
import { FILE, lengths, text } from './voice-lengths.mjs';
import { grip } from '../js/pews.js';
import { BotTeam } from '../js/bot.js';

const T = 1 / 30;
{
  const w = createWorld({ map: LAB, seed: 4, startCp: BRIDE_CP });
  const said = [];
  let seq = 0;
  const ticks = (s, each) => {
    for (let k = 0; k < s / T; k++) {
      for (const p of w.players.values()) p.c.hp = p.c.maxHp;
      w.horde.on.fill(0), (w.horde.alive = 0);
      if (w.dir.c.order) w.dir.c.order.cd = 9; // (she keeps still)
      const done = each?.();
      tickWorld(w, T);
      for (const e of w.log) if (e.seq > seq) (seq = e.seq), e.k === 'say' && said.push([e.id, w.time]);
      if (done) return true;
    }
    return false;
  };
  const when = (id) => said.find(([i]) => i === id)?.[1];
  const ps = ['groom', 'bestman', 'maid', 'dj'].map((c, k) => addPlayer(w, 'p' + k, undefined, c));
  const put = (p, x, z, yaw = 0) => Object.assign(p.m, { x, y: UP, z, yaw, vx: 0, vy: 0, vz: 0 });
  w.dir.told.add('wedding');
  tickWorld(w, T);
  const { c } = w.dir;
  Object.assign(c, { act: 'hurt', t: 0 });
  const [p, ...rest] = ps;
  const hang = () => rest.forEach((q, k) => (put(q, ...(grip({ x: k % 2 ? 4 : 23, z: BRIDE.rows[(k >> 1) % 5] })?.slice(0, 2) ?? [k % 2 ? 0.4 : 26.6, BRIDE.posts[(k >> 1) % 5]])), (q.c.useHeld = true)));
  assert(ticks(60, () => (hang(), c.act === 'vortex' && !p.air && !p.inside && put(p, GLASS, -255), p.inside)), 'in one of them goes');
  assert(ticks(30, () => {
    hang();
    if (c.guts[0]?.t > GULP + 0.4) put(p, BELLY.pump[0], BELLY.pump[1] + 2), (p.c.act = 1);
    return c.act === 'belly';
  }), 'and out of the pump he comes');
  p.c.act = 0;
  const from = w.time;
  ticks(45, () => (put(p, BELLY.x + 1, BELLY.z), rest.forEach((q, k) => put(q, GLASS - 3 + 3 * k, -238.3)), false));
  assert(c.act === 'belly' && c.guts.length === 1, 'nobody’s in a hurry');
  assert(when('shout1') && when('shout1') === when('shout2'), 'whoever’s in there and everybody else are told what to do, at the same moment');
  assert(when('shout2') - from < 7, 'and soon');
  for (const id of ['flux9', 'flux10', 'dance1', 'dance2', 'flux11', 'who1', 'who2', 'who3']) assert(when(id), `${id} gets said`);
  for (const [a, b] of [['flux9', 'flux10'], ['dance1', 'dance2'], ['who1', 'who2'], ['who2', 'who3']]) assert(when(a) < when(b), `${a}, and then ${b}`);
  assert(when('shout1') < when('flux11') && when('dance1') < when('flux11'), 'what matters comes before the remarks');
  // the first cable's off, and they hang about in there
  Object.assign(c, { act: 'fly', t: 0, k: 0, long: 0.1, by: rest[0].id, land: null, mark: { id: 'her', x: c.b.x, y: UP + 3, z: c.b.z }, from: [GLASS, UP + 1, -250] });
  assert(ticks(1, () => c.poured === 1) && c.guts[0].exit, 'a cable’s off, and the way out’s open');
  ticks(8, () => (put(p, BELLY.x + 1, BELLY.z), false));
  assert(when('out1') && when('out2') > when('out1'), 'Grace tells them to get out of there');
  // (a pair's an answer, or nothing)
  assert(new Set(said.map(([, t]) => t)).size === said.length - 1, 'and otherwise one thing at a time');
}
// your bots: near you, and nobody inside anybody
for (const opts of [{ map: 7 }, { map: 123 }, { map: LAB }, { map: LAB, startCp: 19 }, { map: 7, startCp: 1 }]) {
  const s = localSession({ char: 'groom', seed: 2, ...opts });
  tickWorld(s.world, T);
  const bots = new BotTeam(s);
  for (const c of ['bestman', 'maid', 'dj', 'photo', 'caterer', 'flower', 'manager']) bots.add(c);
  const all = [...s.world.players.values()].map((p) => p.m);
  assert.equal(all.length, 8);
  all.forEach((a, i) => all.forEach((b, j) => j < i && assert(Math.hypot(a.x - b.x, a.z - b.z) > 0.4, `one inside another: ${JSON.stringify(opts)} ${i} ${j}`)));
  for (const m of all) assert(Math.hypot(m.x - all[0].x, m.z - all[0].z) < 5 && Math.abs(m.y - all[0].y) < 0.1);
}
// everybody takes turns by how long the recordings are, and what's written down is what they are
assert(readFileSync(FILE, 'utf8') === text(), 'js/voice-lengths.js is out of date: npm run build, and commit it');
assert(Math.abs(lineTime('lab10') - lengths().lab10 - 0.35) < 0.01 && lineTime('lab7') >= 1.4, 'straight on to the answer, but for the pauses that are the joke');
// leaving the bar: it's not in here, it's at the back, how much further, through there
{
  const w = createWorld({ map: LAB, seed: 4, startCp: CHEM_CP });
  const ps = [0, 1].map((k) => addPlayer(w, 'p' + k, undefined, ['groom', 'maid'][k]));
  tickWorld(w, T);
  w.dir.c.done = w.dir.t;
  const said = [];
  for (let k = 0; k < 40 / T && w.dir.stage === 'chem'; k++) {
    // (straight out of the door, as fast as you like)
    ps.forEach((p, n) => Object.assign(p.m, { x: CHEM.door + n * 0.6, y: UP, z: CHEM.z0 - 3.5, vx: 0, vz: 0 }));
    tickWorld(w, T);
    for (const e of w.log) if (e.k === 'say' && !said.includes(e.id)) said.push(e.id);
  }
  assert.deepEqual(said.filter((id) => /^mag/.test(id)), ['mag9', 'mag10', 'mag7', 'mag8']);
}
console.log('Everybody gets to finish, and nobody starts inside anybody');
process.exit(); // (the bots' session keeps a timer)
