// Level 3's jumps, in the game: node scripts/test-leaps.mjs. One of you gets all the way round with the real controls, through the same inputs a phone sends, while another falls,
// goes through the wrong portals and gets left behind; the bots; and what each machine works out for itself against what the host says. (Whether every jump can be done, and
// whether anything can be missed out: scripts/jumps/check.cjs and cheat.cjs)
import assert from 'node:assert/strict';
import { STATION, LEAPS_CP, LOCK, LOCK_SAYS } from '../js/level3.js';
import { OPEN } from '../js/level3.js';
import { leaps } from '../js/leaps.js';
import { BotTeam } from '../js/bot.js';
import { addPlayer, applyInput, createWorld, parseInput, stepPlayer, tickWorld, worldEntities } from '../js/sim.js';

const J = leaps();
const DT = 1 / 60;
const still = (o = {}) => parseInput({ f: 0, s: 0, yaw: 0, pitch: 0, sprint: false, jump: false, dt: DT, ...o });
const events = [];
let seq = 0;
const hear = (w) => { for (const e of w.log) if (e.seq > seq) (seq = e.seq), events.push(e); };
const tick = (w) => (tickWorld(w, DT * 2), hear(w));
const got = (what, p) => events.filter((e) => e.k === 'leap' && e.what === what && (!p || e.p === p));

// the opening goes on into them
{
  const w = createWorld({ seed: 3, map: STATION });
  addPlayer(w, 'a', undefined, 'groom');
  assert.equal(w.dir.stage, 'space');
  w.dir.t = OPEN.end - 0.2;
  for (let n = 0; n < 30; n++) applyInput(w, 'a', still()), applyInput(w, 'a', still()), tickWorld(w, DT * 2);
  assert.ok(w.dir.stage === 'leaps' && w.checkpoint === LEAPS_CP && w.players.get('a').m.lp === 1, 'after the opening, the jumps');
  assert.ok(Math.abs(w.players.get('a').m.y) < 0.1, 'standing in the way in');
  // in the airlock: nobody goes anywhere till the hatch is open, and then everybody can
  const { x, z } = w.players.get('a').m;
  assert.ok(w.dir.lv.lock && worldEntities(w)['d:0'].lp.k === 1, 'getting ready');
  const said = [];
  for (let n = 0; n < 60 * (LOCK.end - 1.5); n++) applyInput(w, 'a', still({ f: 1, jump: n % 40 === 0 })), n % 2 && (tickWorld(w, DT * 2), said.push(...w.log.filter((e) => e.k === 'say').map((e) => e.id)));
  assert.ok(Math.hypot(w.players.get('a').m.x - x, w.players.get('a').m.z - z) < 0.05, 'held till it opens');
  for (let n = 0; n < 60 * 3; n++) applyInput(w, 'a', still({ f: 1 })), n % 2 && (tickWorld(w, DT * 2), said.push(...w.log.filter((e) => e.k === 'say').map((e) => e.id)));
  assert.ok(!w.dir.lv.lock && w.players.get('a').m.z < z - 2, 'and out');
  assert.deepEqual([...new Set(said)].filter((id) => /^suitup/.test(id)), LOCK_SAYS.map(([, id]) => id), 'all of it said');
}

// all the way round. (off: how long you wait before you start: the driver's not as nimble as you are, so it has a few goes at when)
let w, V, pal, worst, at;
function round(off) {
events.length = seq = 0;
w = createWorld({ seed: 5, map: STATION, startCp: LEAPS_CP });
addPlayer(w, 'me', undefined, 'mother');
addPlayer(w, 'pal', undefined, 'groom');
w.players.get('me').c.fizz = 10;
V = w.dir.lv;
V.lock = false; // (straight out of the airlock)
pal = () => w.players.get('pal');
let mine = null; // what my own machine makes of it, from the last thing the host said
worst = 0;
let k = 0;
const press = (to, run, jump) => {
  const { m } = w.players.get('me');
  const [dx, dz] = to ? [to[0] - m.x, to[2] - m.z] : [0, 0];
  const l = Math.hypot(dx, dz);
  const i = still({ f: l > 0.12 ? 1 : 0, yaw: l > 0.12 ? Math.atan2(-dx, -dz) : m.yaw, sprint: run, jump });
  if (k % 12 === 0 || !mine) mine = JSON.parse(JSON.stringify(worldEntities(w).me));
  mine = stepPlayer(mine, i);
  applyInput(w, 'me', i);
  const now = w.players.get('me').m;
  if (Math.hypot(now.x - m.x, now.z - m.z) < 2) { const e = Math.hypot(mine.x - now.x, mine.y - now.y, mine.z - now.z); if (e > worst) (worst = e), (at = w.dir.t); }
  else mine = { ...now };
  // (the other one runs straight off the end of it. In the airlock that's only the pit, and it does no harm)
  { const q = w.players.get('pal'); if (q.m.g && q.m.y < -2.5 && q.m.z > 2.9 && q.m.z < 4) assert.ok(q.c.hp === q.c.maxHp && !(q.lv.out > 0)), (pits = true), Object.assign(q.m, { y: 0, z: 0 }); }
  applyInput(w, 'pal', still({ f: 1, sprint: true }));
  if (k++ % 2) tick(w);
};
for (let n = 0; n < 6; n++) press(null, false, false);
assert.equal(w.players.get('me').c.fizz, 0, 'nobody brings a special in');
Object.assign(w.players.get('pal').m, { x: 0, z: 0 }); // (over the pit already)
// // (or there's a doorpost in the way)
const r = J.run({ way: V.way, delay: w.dir.t + off });
assert.ok(!r.stuck.length);
for (const g of r.segs) {
  if (w.players.get('me').lv?.falls) return false;
  if (g.sec === 11 && g.kind === 'wait' && g.t1 - g.t0 > 6) break;
  while (w.dir.t < g.t0 - DT) press(null, false, false);
  if (g.kind === 'jump') {
    const j = r.jumps.find((q) => Math.abs(q.t - g.t0) < 1e-6);
    const h = J.how(j.d, j.dy);
    // (a bit of a run at it, or you'd not be going fast enough as you leave: the checks start you at it)
    const { m } = w.players.get('me');
    const v = h.run ? J.P.air : J.P.walk;
    Object.assign(m, { x: j.from[0], z: j.from[2], vx: ((j.to[0] - j.from[0]) / j.d) * v, vz: ((j.to[2] - j.from[2]) / j.d) * v });
    mine = null; // (put there by hand)
    let used = 0;
    for (let n = 0; n < 700; n++) {
      const now = w.players.get('me').m;
      if (n > 3 && now.g) break;
      if (now.fl) used += DT;
      press(j.to, h.run, n === 0 || (h.push && n >= 41 && (n < 44 || used < h.float + 0.1 || h.float > 2.9)));
    }
  } else if (g.kind === 'walk' || g.kind === 'drop') {
    const to = g.to ?? g.pos(1, g.t1);
    const from = g.pos(0, g.t0);
    const run = Math.hypot(to[0] - from[0], to[2] - from[2]) / (g.t1 - g.t0) > 6;
    for (let n = 0; n < 60 * 20 && (Math.hypot(to[0] - w.players.get('me').m.x, to[2] - w.players.get('me').m.z) > 0.25 || (g.kind === 'drop' && Math.abs(to[1] - w.players.get('me').m.y) > 0.3)); n++) {
      const before = w.players.get('me').m;
      press(to, run, false);
      if (Math.hypot(before.x - w.players.get('me').m.x, before.z - w.players.get('me').m.z) > 5) break; // (through the portal)
    }
  } else while (w.dir.t < g.t1 - DT) press(null, false, false);
}
return !w.players.get('me').lv.falls;
}
let pits = false;
let tries = 0;
while (!round(0.5 + 0.7 * tries)) assert.ok(++tries < 12, 'somebody can get round it');
const me = w.players.get('me');
assert.equal(me.lv.falls, 0, 'round it without falling');
assert.equal(got('right', 'me').length, 1, 'through the right portal');
assert.equal(me.lv.rail, J.RAILS.length - 1, 'every checkpoint on the way: ' + me.lv.rail);
assert.ok(me.m.y < -80 && me.m.x < J.DOOR.x0, 'in the room at the bottom');
assert.ok(worst < 0.3, 'my own machine works out the same as the host (but for being shot at: a few cm): ' + worst + ' at ' + at);
console.log(`round it in ${w.dir.t.toFixed(0)} s, ${got('rail', 'me').length} checkpoints; prediction out by ${worst.toFixed(4)} m at most`);
assert.ok(pits, 'into the pit in the airlock, and no harm done');
// the other one: falls and comes back, unhurt
assert.ok(pal().lv.falls > 1 && got('back', 'pal').length > 1, 'falls, and is back at the checkpoint: ' + JSON.stringify([pal().lv, got('back', 'pal').length, pal().m]));
assert.ok(pal().c.hp === pal().c.maxHp && !pal().c.down, 'and it costs nothing');
// wrong portals: thrown back out; or in with the cult, and then back to the checkpoint, and checkpoints still count
{
  const [cult, wrong] = [J.PORTAL.findIndex((o, i) => o.cult && i !== V.way), J.PORTAL.findIndex((o, i) => !o.cult && i !== V.way)];
  const p = pal();
  const into = (i) => { p.lv.out = 0; const o = J.PORTAL[i]; Object.assign(p.m, { x: o.c[0], y: o.c[1], z: o.c[2], vx: 0, vy: 0, vz: 0, g: 0 }); applyInput(w, 'pal', still()); hear(w); };
  into(wrong);
  assert.ok(got('wrong', 'pal').length && Math.hypot(p.m.vx, p.m.vz) > 15, 'thrown back out');
  into(cult);
  assert.ok(got('den', 'pal').length && Math.hypot(p.m.x - J.DEN[0], p.m.z - J.DEN[2]) < 1, 'in with them');
  const n = p.lv.falls;
  for (let i = 0; i < 60 * 5; i++) applyInput(w, 'me', still()), applyInput(w, 'pal', still()), i % 2 && tick(w);
  assert.equal(p.lv.falls, n + 1);
  const at = J.RAILS[6];
  Object.assign(p.m, { x: at[0], y: at[1], z: at[2], vx: 0, vy: 0, vz: 0, g: 1 });
  for (let i = 0; i < 4; i++) applyInput(w, 'pal', still()), tick(w);
  assert.equal(p.lv.rail, 6, 'checkpoints still count after that');
}
// the door: not without the other one; and then they're brought along
assert.equal(w.dir.lv.open, 0);
assert.ok(worldEntities(w)['d:0'].lp.l > 0 && worldEntities(w)['d:0'].lp.n === 1, 'it says how long it waits');
for (let i = 0; i < 60 * 95 && !w.dir.lv.open; i++) applyInput(w, 'me', still()), applyInput(w, 'pal', still()), i % 2 && tick(w);
assert.ok(w.dir.lv.open && got('brought', 'pal').length === 1 && pal().m.y < -80, 'brought along');
for (let i = 0; i < 60 * 30 && w.dir.stage === 'leaps'; i++) for (const id of ['me', 'pal']) {
  const { m } = w.players.get(id);
  const to = m.x < J.DOOR.x0 - 1 ? [J.DOOR.x0, 0, (J.DOOR.z0 + J.DOOR.z1) / 2] : J.GOAL;
  applyInput(w, id, still({ f: 1, yaw: Math.atan2(-(to[0] - m.x), -(to[2] - m.z)) }));
  if (id === 'pal' && i % 2) tick(w);
}
assert.equal(w.dir.stage, 'demo', 'down the corridor, and that is it for now');
for (let i = 0; i < 60 * 3; i++) applyInput(w, 'me', still()), i % 2 && tick(w);
assert.ok(me.c.hp === me.c.maxHp && w.dir.card, 'and the scorecard, with nobody hurt');

// bots play it, with the same buttons (leapsbot.js): by themselves; and with one of you stood at the start, when they get there, and wait
for (const alone of [true, false]) {
  const b = createWorld({ seed: 9, map: STATION, startCp: LEAPS_CP });
  const roster = {};
  const team = new BotTeam({ world: b, isHost: true, observer: alone, myId: alone ? null : 'you', roster: () => roster });
  if (!alone) addPlayer(b, 'you', undefined, 'groom');
  for (const c of ['bestman', 'dj', 'maid', 'ring', 'ex', 'mother']) team.add(c);
  const bots = [...b.players.values()].filter((p) => p.bot);
  assert.equal(bots.length, 6);
  const moved = new Map();
  let [t, k, most, jumped] = [0, 0, 0, 0];
  const end = () => (alone ? b.dir.stage !== 'leaps' : bots.every((p) => p.m.y < -80));
  for (; t < 900 && !end(); t += DT, k++) {
    if (!alone) applyInput(b, 'you', still());
    const n = performance.now();
    team.step(DT);
    if (k % 2) tickWorld(b, DT * 2);
    most = Math.max(most, performance.now() - n);
    for (const p of bots) {
      const was = moved.get(p.id);
      // (never put anywhere: only by falling, or a portal)
      if (was && !p.m.g && was.g && p.m.vy > 5) jumped++;
      moved.set(p.id, { g: p.m.g });
    }
  }
  assert.ok(end(), `bots get to the end${alone ? '' : ', with you still at the start'}: ${bots.map((p) => p.lv.rail)}`);
  const falls = bots.map((p) => p.lv.falls);
  assert.ok(jumped > 6 * 15 && Math.max(...falls) > 0 && falls.reduce((a, n) => a + n) / 6 < 15, 'and they jump, and fall: ' + falls);
  if (!alone) assert.ok(b.dir.stage === 'leaps' && !b.dir.lv.open, 'the door waits for you');
  console.log(`six bots${alone ? '' : ', and you stood at the start'}: ${t.toFixed(0)} s, falls ${falls.join(' ')}, ${most.toFixed(0)} ms at the slowest`);
}
console.log('ok');
