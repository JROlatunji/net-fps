// Level 3's jumps, in the game: node scripts/test-leaps.mjs. One of you gets all the way round with the real controls, through the same inputs a phone sends, while another falls,
// goes through the wrong portals and gets left behind; the bots; and what each machine works out for itself against what the host says. (Whether every jump can be done, and
// whether anything can be missed out: scripts/jumps/check.cjs and cheat.cjs)
import assert from 'node:assert/strict';
import { STATION, LEAPS_CP, LOCK, LOCK_SAYS } from '../js/level3.js';
import { A } from '../js/ambush.js';
import { DRESSING } from '../js/guns.js';
import { OPEN, NEAR } from '../js/level3.js';
import { garden } from '../js/garden.js';
import { leaps } from '../js/leaps.js';
import { behind } from '../js/leapsrun.js';
import { SHAFT, inShaft } from '../js/plunge.js';
import { BEAT, PAIRS, ROUND, letsBy, singing } from '../js/answers.js';
import { along } from '../js/breaches.js';
import { BotTeam } from '../js/bot.js';
import { addPlayer, applyInput, createWorld, parseInput, stepPlayer, tickWorld, worldEntities } from '../js/sim.js';

import { inRoom } from '../js/leapsrun.js';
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
  // the door out: shut, whatever you do to it, till somebody hits the switch (the Groom, Dec 27)
  const p = w.players.get('a');
  const run = (n, o) => { for (let k = 0; k < n; k++) applyInput(w, 'a', still(typeof o === 'function' ? o(k) : o)), k % 2 && (tickWorld(w, DT * 2), said.push(...w.log.filter((e) => e.k === 'say').map((e) => e.id))); };
  run(120, {});
  const over = () => Object.assign(p.m, { x: 0, y: 0, z: 0.5, vx: 0, vy: 0, vz: 0, g: 1 });
  over(), run(240, (k) => ({ f: 1, sprint: true, jump: k % 50 < 25 }));
  assert.ok(p.m.z > -3 && !w.dir.lv.hatch, 'the door out is shut: ' + p.m.z);
  Object.assign(p.m, { x: 0, y: 0, z: 8 }), run(30, (k) => ({ atk: k % 10 < 5 }));
  assert.ok(!w.dir.lv.hatch, 'and you have to be at the switch');
  over(), (p.m.x = 1.8), (p.m.z = -1.5), run(30, (k) => ({ atk: k > 10 && k < 16 }));
  assert.ok(w.dir.lv.hatch > 0 && worldEntities(w)['d:0'].lp.h > 0, 'hit it, and it goes');
  assert.ok(!p.m.hd, 'not at once');
  run(60, {}), assert.ok(p.m.hd, 'and then you can get through');
  over(), run(60, { f: 1 }), assert.ok(p.m.z < -3.6, 'out: ' + p.m.z);
  Object.assign(p.m, { x, y: 0, z, vx: 0, vy: 0, vz: 0, g: 1 });
  for (let n = 0; n < 60 * 3; n++) applyInput(w, 'a', still({ f: 1 })), n % 2 && (tickWorld(w, DT * 2), said.push(...w.log.filter((e) => e.k === 'say').map((e) => e.id)));
  assert.ok(!w.dir.lv.lock && w.players.get('a').m.z < z - 2, 'and out');
  assert.deepEqual([...new Set(said)].filter((id) => /^suitup[^78]/.test(id)), LOCK_SAYS.map(([, id]) => id), 'all of it said');
}

// all the way round. (off: how long you wait before you start: the driver's not as nimble as you are, so it has a few goes at when)
let w, V, pal, worst, at, rends, reached;
function round(off) {
events.length = seq = 0;
w = createWorld({ seed: 5, map: STATION, startCp: LEAPS_CP });
addPlayer(w, 'me', undefined, 'mother');
addPlayer(w, 'pal', undefined, 'groom');
w.players.get('me').c.fizz = 10;
V = w.dir.lv;
V.lock = false, (V.hatch = 0.01); // (straight out of the airlock, and the door's open)
V.calm = true; // (and nobody comes for you: that's further down)
reached = [];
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
  // (the other one runs straight off the end of it. In the airlock that's only the pit: it does no harm)
  { const q = w.players.get('pal'); if (q.m.g && q.m.y < -6 && q.m.z > 1.6 && q.m.z < 14) assert.ok(q.c.hp === q.c.maxHp && !(q.lv.out > 0)), (pits = true), Object.assign(q.m, { y: 0, z: 0 }); }
  applyInput(w, 'pal', still({ f: 1, sprint: true }));
  if (k++ % 2) tick(w), (rends = V.rends), along().list.forEach((o, n) => (reached[n] ??= Math.hypot(now.x - o.at[0], now.z - o.at[2]) < 1.2 && Math.abs(now.y - o.at[1]) < 2.5 ? w.dir.t : undefined));
};
for (let n = 0; n < 6; n++) press(null, false, false);
assert.equal(w.players.get('me').c.fizz, 0, 'nobody brings a special in');
Object.assign(w.players.get('pal').m, { x: 0, z: 0 }); // (over the pit already)
// // (or there's a doorpost in the way)
const r = J.run({ way: V.way, delay: w.dir.t + off, route: garden().route });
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
    const door = J.PORTAL[V.way]; // (that waits there, till it lets you through: answers.js)
    const wait = Math.hypot(to[0] - door.c[0], to[1] - door.c[1], to[2] - door.c[2]) < 0.8;
    for (let n = 0; n < 60 * 20 && (wait || Math.hypot(to[0] - w.players.get('me').m.x, to[2] - w.players.get('me').m.z) > 0.25 || (g.kind === 'drop' && Math.abs(to[1] - w.players.get('me').m.y) > 0.3)); n++) {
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
// (one that's had to wait 4 s for somebody to stop talking is dropped: director.js. This one's round it quicker than anybody, so it can happen to a couple)
{ const said = events.filter((e) => e.k === 'say' && /^chk\d+$/.test(e.id)).map((e) => +e.id.slice(3)); assert.ok(said.length >= 8 && said.every((n, i) => !i || n > said[i - 1]) && said.includes(9) && said.at(-1) === 11, 'something said at each, in order: ' + said); }
assert.equal(me.lv.rail, J.RAILS.length - 1, 'every checkpoint on the way: ' + me.lv.rail);
assert.ok(me.m.y < -80 && me.m.x < J.DOOR.x0, 'in the room at the bottom');
assert.ok(worst < 0.3, 'my own machine works out the same as the host (but for being shot at: a few cm): ' + worst + ' at ' + at);
console.log(`round it in ${w.dir.t.toFixed(0)} s, ${got('rail', 'me').length} checkpoints; prediction out by ${worst.toFixed(4)} m at most`);
// the three who lead the cult: each said once, in order, and only the first of them answered (vows.js); and nobody talks over them
const vows = () => events.filter((e) => e.k === 'say' && /^w_/.test(e.id)).map((e) => e.id);
assert.deepEqual(vows(), ['w_dear', 'w_who', 'w_who_b', 'w_thick', 'w_speak', 'w_v', 'w_g'], 'the vows');
assert.ok(pits, 'into the pit in the airlock, and no harm done');
// it's how you learn: there's no way out of the pit but the stairs, back to where you started, and no way over it but your jets, whatever you try
{
  let [seed, high, far] = [77, -99, 99];
  const rnd = () => ((seed = (seed * 48271) % 2147483647), seed / 2147483647);
  for (let n = 0; n < 3000; n++) {
    const low = n % 2 === 0; // from the bottom of it, with everything you've got; or from the start, or any of the stairs, with everything but your jets
    const x = rnd() * 5 - 2.5;
    const me = J.start(low ? [x, -6.2, 2.5 + rnd() * 9.8] : n % 4 === 1 ? [x, 0, 14.4 + rnd() * 5] : [x, (-6.2 * Math.min(14, Math.floor((x + 3) / 0.38) + 1)) / 14, 13 + rnd() * 0.9]);
    const [ax, at, hold] = [rnd() * 2 - 1, Math.floor(rnd() * 70), Math.floor(rnd() * 70)];
    for (let k = 0; k < 420; k++) {
      const jump = low ? (k > at && k < at + 3) || (k > at + 3 + hold && k < at + 260) : k > at && k < at + 30;
      J.step(me, { x: Math.abs(ax) > 0.6 ? ax : 0, z: -1, run: true, jump }, k / 60, 1 / 60);
      if (!low && me.pushed) break; // (that's your jets)
      if (low) (high = Math.max(high, me.p[1])), assert.ok(me.p[1] < -1, 'nobody gets out of the pit: ' + me.p);
      else (far = me.p[1] > -0.1 ? Math.min(far, me.p[2]) : far), assert.ok(!(me.on && me.p[1] > -0.1 && me.p[2] < 1.9), 'nor over it without jets: ' + me.p);
    }
  }
  // and up the stairs, on foot
  const me = J.start([2.8, -6.2, 12.4]);
  const go = (x, z) => { for (let k = 0; k < 300 && Math.hypot(x - me.p[0], z - me.p[2]) > 0.15; k++) { const l = Math.hypot(x - me.p[0], z - me.p[2]); J.step(me, { x: (x - me.p[0]) / l, z: (z - me.p[2]) / l, run: false, jump: false }, k / 60, 1 / 60); } };
  go(2.6, 13.45), go(-2.6, 13.45), go(-2.6, 15);
  assert.ok(me.on && Math.abs(me.p[1]) < 0.01 && me.p[2] > 14.7, 'up the stairs: ' + me.p);
  console.log(`the pit: as high as ${high.toFixed(1)} m from the bottom of it, and as near as ${(far - 1.7).toFixed(1)} m to the other side without jets`);
}
// the other one: falls and comes back, unhurt
assert.ok(pal().lv.falls > 1 && got('back', 'pal').length > 1, 'falls, and is back at the checkpoint: ' + JSON.stringify([pal().lv, got('back', 'pal').length, pal().m]));
assert.ok(pal().c.hp === pal().c.maxHp && !pal().c.down, 'and it costs nothing');
// what she leads: every portal but one answers, once each, and everybody's told which it is; and it's all on the beat
{
  const all = PAIRS.flat();
  assert.deepEqual([...all].sort((a, b) => a - b), J.PORTAL.map((_, i) => i), 'every one of them, once');
  for (const [a, b] of PAIRS) assert.ok(J.PORTAL[a].c[1] === J.PORTAL[b].c[1] && Math.abs(J.PORTAL[a].c[0] + J.PORTAL[b].c[0] - 297) < 0.01 && Math.abs(J.PORTAL[a].c[2] - J.PORTAL[b].c[2]) < 0.01, 'one either side of her');
  for (let i = 0; i < 6; i++) assert.equal(singing(5 * ROUND + (i + 0.5) * BEAT).b, i);
  assert.ok(!letsBy(5 * ROUND + 2) && letsBy(5 * ROUND + 6) && singing(5 * ROUND + 6).open);
  assert.equal(worldEntities(w)['d:0'].lp.c, V.way, 'in the snapshot');
  assert.ok(Math.abs((BEAT * 150) / 60 - 2) < 1e-9 && Math.abs(ROUND / 1.6 - 6) < 1e-9, 'two beats of the song to a pair, and six bars to a round');
}
// wrong portals: thrown back out; or in with the cult, and then back to the checkpoint, and checkpoints still count
{
  const [cult, wrong] = ['ring', 'palm'].map((k) => J.PORTAL.findIndex((o, i) => i !== V.way && behind(V, i) === k));
  const p = pal();
  const into = (i) => { p.lv.out = 0; const o = J.PORTAL[i]; Object.assign(p.m, { x: o.c[0], y: o.c[1], z: o.c[2], vx: 0, vy: 0, vz: 0, g: 0 }); applyInput(w, 'pal', still()); hear(w); };
  // shut, while she's leading them: you stay out on the ledge, and it isn't counted as a go. (There and back, whichever it is)
  const when = (u) => { w.dir.t = (Math.floor(w.dir.t / ROUND) + 1) * ROUND + u; p.m.T = w.dir.t; };
  for (const i of [wrong, cult, V.way]) {
    when(1), into(i);
    assert.ok(Math.hypot(p.m.x - J.PORTAL[i].c[0], p.m.z - J.PORTAL[i].c[2]) < 1 && Math.hypot(p.m.vx, p.m.vz) < 3, 'shut: ' + i);
  }
  assert.equal(['right', 'palm', 'plunge', 'ring'].flatMap((k) => got(k, 'pal')).length, 0);
  assert.ok(got('shut', 'pal').length, 'and it says so');
  when(6);
  into(wrong);
  assert.ok(got('palm', 'pal').length && p.m.pm, 'in her hand');
  Object.assign(p.m, { pm: 0 });
  assert.ok(V.raid && got('letout').length === 1, 'and the cult is out');
  V.raid = null, applyInput(w, 'pal', still()); // (that's further down)
  into(cult);
  assert.ok(got('ring', 'pal').length && p.m.vd, 'in the middle of their marks');
  Object.assign(p.m, { vd: 0 }), (V.raid = null);
  const at = J.RAILS[8];
  Object.assign(p.m, { x: at[0], y: at[1], z: at[2], vx: 0, vy: 0, vz: 0, g: 1 });
  for (let i = 0; i < 4; i++) applyInput(w, 'pal', still()), tick(w);
  assert.equal(p.lv.rail, 8, 'checkpoints still count after that');
}
// the door: not without the other one, however long they take (no timer: the Groom, Dec 27). Nobody's brought along to a checkpoint they haven't got to
assert.equal(w.dir.lv.open, 0);
assert.ok(worldEntities(w)['d:0'].lp.n === 1 && worldEntities(w)['d:0'].lp.of === 2, 'it says how many are there');
assert.ok(inRoom(J, me.m) && !inRoom(J, { ...me.m, y: -95 }) && J.RAILS.slice(0, -1).every(([x, , z]) => !inRoom(J, { x, y: -85, z })), 'and falling past it is not being there');
const was = pal().lv.rail;
for (let i = 0; i < 60 * 200; i++) applyInput(w, 'me', still()), applyInput(w, 'pal', still()), i % 2 && tick(w);
assert.ok(!w.dir.lv.open && pal().m.y > -80 && pal().lv.rail === was, 'it waits, and nobody is moved');
Object.assign(pal().m, { x: me.m.x, y: me.m.y, z: me.m.z + 1, vx: 0, vy: 0, vz: 0, g: 1 });
for (let i = 0; i < 60 * 30 && w.dir.stage === 'leaps'; i++) applyInput(w, 'me', still()), applyInput(w, 'pal', still()), i % 2 && tick(w);
assert.equal(w.dir.stage, 'ambush', 'and on it goes once they are both in: how you get from here to the last fight (ambush.js)');
assert.equal(vows().at(-1), 'w_all', 'once the last word has been said');
for (let i = 0; i < 60 * (A.end + DRESSING + 2) && ['ambush', 'nearly'].includes(w.dir.stage); i++) applyInput(w, 'me', still()), applyInput(w, 'pal', still()), i % 2 && tick(w);
assert.equal(w.dir.stage, 'decks', 'and on to the fights (test-decks.mjs)');
for (let i = 0; i < 60; i++) applyInput(w, 'me', still()), i % 2 && tick(w);
assert.ok(me.c.hp === me.c.maxHp && w.players.get('me').m.lp === 2 && w.dir.dk.act === 'fight', 'in the middle of them, and nobody hurt yet');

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
// a wrong portal, and what it costs (letout.js): the cult's out, every portal's shut (home too) till they're dead, they send you back to the checkpoint there and no further, falling off doesn't make you better,
// and then home's another one
for (const fights of [true, false]) {
  const { CULTIST, damageHotdog } = await import('../js/horde.js');
  const c = createWorld({ seed: 5, map: STATION, startCp: LEAPS_CP });
  addPlayer(c, 'me', undefined, 'mother');
  const p = c.players.get('me');
  const V = c.dir.lv;
  const [heard, there] = [[], () => [...c.horde.on].map((v, i) => (v && c.horde.kind[i] === CULTIST ? i : -1)).filter((i) => i >= 0)];
  let last = 0;
  const run = (s, each = () => {}) => { for (let i = 0; i < s * 60; i++) applyInput(c, 'me', still()), i % 2 && (tickWorld(c, DT * 2), each(), c.log.forEach((e) => e.seq > last && ((last = e.seq), e.k === 'leap' && heard.push(e)))); };
  run(0.2), (V.lock = false), (V.hatch = 0.01), (V.said = 99), (V.vow = 5);
  c.dir.t = 20 * ROUND + 6;
  const way = V.way;
  const into = (i) => (Object.assign(p.m, { x: J.PORTAL[i].c[0], y: J.PORTAL[i].c[1], z: J.PORTAL[i].c[2], vx: 0, vy: 0, vz: 0, g: 0 }), applyInput(c, 'me', still()));
  const stand = () => { if (!(p.lv.out > 0 || p.lv.den > 0) && p.lv.rail === 7) Object.assign(p.m, { x: 148.5, y: -54.2, z: 46, vx: 0, vy: 0, vz: 0, g: 1 }); };
  p.lv = { rail: 7, out: 0, den: 0, falls: 0 }, run(0.1, stand);
  into(J.PORTAL.findIndex((o, i) => i !== way && behind(V, i) === 'fall')), run(0.1);
  assert.ok(V.raid && worldEntities(c)['d:0'].lp.x === -1, 'let out');
  (p.m.pl = 0), (V.raid.hold = 0), stand(), run(0.1);
  assert.ok(V.raid && worldEntities(c)['d:0'].lp.x > 0 && p.m.rd === 1, 'let out, and everybody knows');
  into(way), run(0.1), assert.ok(!V.found, 'home is shut too');
  if (fights) {
    // falling off's no way to get better
    (p.c.hp = 40), (p.lv.out = 0.01), run(0.1), assert.ok(p.c.hp <= 40, 'no better for falling');
    let most = 0;
    run(25, () => { stand(), (p.c.hp = p.c.maxHp), (most = Math.max(most, there().length)); for (const i of there()) if (Math.abs(c.horde.y[i] + 54.2) < 0.01 && c.horde.on[i]) damageHotdog(c.horde, i, 999, p.m.x, p.m.z, 0.5, 6, c.events, 'me', 'heavy', c.time); });
    assert.ok(most > 0);
  } else {
    let [well, was] = [0, 0];
    run(95, () => { if (was > 0 && !(p.lv.out > 0)) well ||= p.c.hp; was = p.lv.out; stand(); });
    assert.ok(p.lv.rail === 7 && heard.some((e) => e.what === 'fell') && heard.filter((e) => e.what === 'fell').every((e) => e.n === 7) && !p.c.down && well > p.c.maxHp * 0.9, 'they get you, and it is back to the one by the portals, good as new: ' + well);
  }
  assert.ok(!V.raid && V.way !== way && !worldEntities(c)['d:0'].lp.x && heard.some((e) => e.what === 'moved'), 'and home is another one: ' + JSON.stringify(V.raid));
  assert.ok(!there().some((i) => V.crew.get(c.horde.id[i])?.raid));
}
// the checkpoint by the portals: wherever you land there, or straight into one of them, and falling has you back at it
for (const how of ['corner', 'side', 'ledge', 'portal', 'chasm']) {
  const c = createWorld({ seed: 5, map: STATION, startCp: LEAPS_CP });
  addPlayer(c, 'me', undefined, 'mother');
  const p = c.players.get('me');
  const V = c.dir.lv;
  const run = (s) => { for (let i = 0; i < s * 60; i++) applyInput(c, 'me', still()), i % 2 && tickWorld(c, DT * 2); };
  run(0.2), (V.lock = false), (V.hatch = 0.01), (V.said = 99), (V.vow = 5);
  c.dir.t = 20 * ROUND + 6;
  p.lv = { rail: 6, out: 0, den: 0, falls: 0 };
  const put = (x, y, z, g = 1) => Object.assign(p.m, { x, y, z, vx: 0, vy: 0, vz: 0, g });
  const o = J.PORTAL[V.way];
  if (how === 'corner') put(151.2, -54.2, 50.2);
  if (how === 'side') put(151.2, -54.2, 42);
  if (how === 'ledge') put(o.i[0], o.i[1], o.i[2]);
  if (how === 'portal') put(...o.c, 0);
  if (how === 'chasm') put(148.5, -54.2, 34, 0); // (short of it: you never got there)
  run(0.1);
  const at = how === 'chasm' ? 6 : 7;
  assert.equal(p.lv.rail, at, 'the checkpoint by the portals: ' + how);
  put(148.5, -80, 34, 0), run(1.2);
  assert.ok(p.lv.falls === 1 && Math.hypot(p.m.x - J.RAILS[at][0], p.m.z - J.RAILS[at][2]) < 1, 'and back to it: ' + how);
}
// the first of the wrong ones (plunge.js): all the way down, whatever you press, with nowhere to land; out of the one you went in by, on to the platform; and ten of them, once you're there
{
  const { CULTIST } = await import('../js/horde.js');
  const took = [];
  for (let n = 0; n < 12; n++) {
    const c = createWorld({ seed: 5 + n, map: STATION, startCp: LEAPS_CP });
    addPlayer(c, 'me', undefined, 'mother');
    const p = c.players.get('me');
    const V = c.dir.lv;
    let worst = 0;
    let mine = null;
    const step = (i, k) => {
      const q = still(i);
      if (k % 12 === 0 || !mine) mine = JSON.parse(JSON.stringify(worldEntities(c).me));
      const was = p.m.pl;
      (mine = stepPlayer(mine, q)), applyInput(c, 'me', q), k % 2 && tickWorld(c, DT * 2);
      if (was && p.m.pl) worst = Math.max(worst, Math.hypot(mine.x - p.m.x, mine.y - p.m.y, mine.z - p.m.z));
      else mine = null;
    };
    for (let k = 0; k < 12; k++) step({}, k);
    (V.lock = false), (V.hatch = 0.01), (V.said = 99), (V.vow = 5), (c.dir.t = 20 * ROUND + 6);
    p.lv = { rail: 7, out: 0, den: 0, falls: 0 };
    // (each of the twelve, with home and what's behind it put wherever makes it one of these)
    (V.way = (n + 1) % 12), (V.seed = 300 - (n % 3)), assert.equal(behind(V, n), 'fall');
    Object.assign(p.m, { x: J.PORTAL[n].c[0], y: J.PORTAL[n].c[1], z: J.PORTAL[n].c[2], vx: 0, vy: 0, vz: 0, g: 0, T: c.dir.t });
    step({}, 0);
    assert.ok(p.m.pl && V.raid.left === 10 && worldEntities(c)['d:0'].lp.x === -1, 'in at the top, and the portals are shut');
    let t = 0;
    for (let k = 0; p.m.pl && t < 20; k++, t += DT) step({ f: 1, sprint: true, jump: k % 40 < 20, yaw: k / 90 }, k), p.m.pl && assert.ok(!p.m.g && inShaft(p.m.x, p.m.y, p.m.z) && !(p.lv.out > 0), 'falling: ' + [p.m.x, p.m.y, p.m.z]);
    took.push(t);
    assert.ok(![...c.horde.on].some((v, i) => v && c.horde.kind[i] === CULTIST && V.crew.get(c.horde.id[i])?.raid), 'they wait for you');
    for (let k = 0; !p.m.g && k < 300; k++) step({}, k);
    assert.ok(p.m.g && Math.abs(p.m.y + 54.2) < 0.01 && Math.hypot(p.m.x - 148.5, p.m.z - 46) < 1.5 && p.lv.falls === 0, `out of ${n}, and on to the platform: ` + [p.m.x, p.m.y, p.m.z]);
    for (let k = 0; k < 60 * 3; k++) step({}, k);
    assert.ok(worldEntities(c)['d:0'].lp.x === 10 && V.raid.out >= 2, 'and there they are');
    assert.ok(worst < 0.05, 'my own machine falls the same: ' + worst);
  }
  console.log(`the fall: ${took[0].toFixed(1)} s, ${SHAFT.y1 - SHAFT.y0} m, and on to the platform out of all twelve`);
}
// the last of them (ringed.js): nowhere to go, till it lets you out over the platform; and ten Franks come down with you, on to it, and can be fought
{
  const { FRANK, damageHotdog } = await import('../js/horde.js');
  const { LASTS, inVoid } = await import('../js/ringed.js');
  const c = createWorld({ seed: 5, map: STATION, startCp: LEAPS_CP });
  addPlayer(c, 'me', undefined, 'mother');
  const p = c.players.get('me');
  const V = c.dir.lv;
  const run = (n, i = {}, each = () => {}) => { for (let k = 0; k < n; k++) applyInput(c, 'me', still(typeof i === 'function' ? i(k) : i)), k % 2 && tickWorld(c, DT * 2), each(); };
  const franks = () => [...c.horde.on].map((v, i) => (v && c.horde.kind[i] === FRANK ? i : -1)).filter((i) => i >= 0);
  run(12), (V.lock = false), (V.hatch = 0.01), (V.said = 99), (V.vow = 5), (c.dir.t = 20 * ROUND + 6);
  p.lv = { rail: 7, out: 0, den: 0, falls: 0 };
  const n = J.PORTAL.findIndex((o, i) => i !== V.way && behind(V, i) === 'ring');
  Object.assign(p.m, { x: J.PORTAL[n].c[0], y: J.PORTAL[n].c[1], z: J.PORTAL[n].c[2], vx: 0, vy: 0, vz: 0, g: 0, T: c.dir.t });
  run(1), assert.ok(p.m.vd && V.raid.who === 'franks');
  run(Math.floor((LASTS - 0.2) * 60), (k) => ({ f: 1, sprint: true, jump: k % 40 < 20, yaw: k / 50 }), () => assert.ok(p.m.vd && inVoid(p.m.x, p.m.y, p.m.z) && !franks().length, 'nowhere to go'));
  let high = 0;
  run(40, {}, () => { for (const i of franks()) high = Math.max(high, c.horde.y[i] + 54.2); });
  assert.ok(!p.m.vd && franks().length === 10 && high > 8, `ten of them, coming down: ${franks().length} ${high}`);
  run(150, {}, () => (p.c.hp = p.c.maxHp));
  assert.ok(p.lv.falls === 0 && franks().every((i) => Math.abs(c.horde.y[i] + 54.2) < 0.01), 'and all of you on the platform');
  let hurt = 0;
  run(60 * 6, {}, () => { if (p.c.hp < p.c.maxHp) hurt++; p.c.hp = p.c.maxHp; if (!(p.lv.out > 0)) Object.assign(p.m, { x: 148.5, y: -54.2, z: 46, vx: 0, vz: 0 }); });
  assert.ok(hurt > 3, 'they go for you');
  for (const i of franks()) damageHotdog(c.horde, i, 999, p.m.x, p.m.z, 0.5, 6, c.events, 'me', 'heavy', c.time);
  run(60 * 11);
  assert.ok(!V.raid && !franks().length, 'and once they are dead, the portals are open again');
}
// the second of them (palmed.js): in her hand, with no getting off it; she says something to you, a different one every time; and then you're back, and it's the Choir
{
  const { CHOIR } = await import('../js/horde.js');
  const { PALM, WORDS } = await import('../js/palmed.js');
  const { LINES, lineTime } = await import('../js/grace.js');
  assert.ok(WORDS.every((id) => LINES[id]?.[0].startsWith('Ghrill,') && lineTime(id) > 5), 'all of them read out');
  const c = createWorld({ seed: 5, map: STATION, startCp: LEAPS_CP });
  addPlayer(c, 'me', undefined, 'mother');
  const p = c.players.get('me');
  const V = c.dir.lv;
  const said = [];
  let last = 0;
  let [worst, mine, hits] = [0, null, 0];
  const step = (i, k) => {
    const q = still(i);
    if (k % 12 === 0 || !mine) mine = JSON.parse(JSON.stringify(worldEntities(c).me));
    const was = p.m.pm;
    (mine = stepPlayer(mine, q)), applyInput(c, 'me', q), k % 2 && tickWorld(c, DT * 2);
    if (was && p.m.pm) worst = Math.max(worst, Math.hypot(mine.x - p.m.x, mine.y - p.m.y, mine.z - p.m.z));
    else mine = null;
    c.log.forEach((e) => { if (e.seq > last) { last = e.seq; if (e.k === 'say' && WORDS.includes(e.id)) said.push([e.id, e.to]); if (e.k === 'leap' && e.what === 'hit') hits++; } });
  };
  for (let k = 0; k < 12; k++) step({}, k);
  (V.lock = false), (V.hatch = 0.01), (V.said = 99), (V.vow = 5);
  for (let go = 0; go < 5; go++) {
    (c.dir.t = (Math.ceil(c.dir.t / ROUND) + 1) * ROUND + 6), (V.raid = null);
    for (let i = 0; i < c.horde.used; i++) c.horde.on[i] = 0;
    p.lv = { rail: 7, out: 0, den: 0, falls: 0 }, (p.c.hp = p.c.maxHp);
    const n = J.PORTAL.findIndex((o, i) => i !== V.way && behind(V, i) === 'palm');
    p.m = { ...p.m, pm: 0, pl: 0, x: J.PORTAL[n].c[0], y: J.PORTAL[n].c[1], z: J.PORTAL[n].c[2], vx: 0, vy: 0, vz: 0, g: 0, T: c.dir.t, rd: 0 };
    step({}, 0);
    assert.ok(p.m.pm && V.raid.who === 'choir', 'in her hand');
    let t = 0;
    for (let k = 0; p.m.pm && t < 20; k++, t += DT) step({ f: 1, sprint: true, jump: k % 50 < 25, yaw: k / 70 }, k), p.m.pm && assert.ok(Math.hypot(p.m.x - PALM.x, p.m.z - PALM.z) < PALM.r + 0.01 && p.m.y >= PALM.y, 'no getting off it');
    assert.ok(t > 6 && t < 13 && said.length === go + 1 && said[go][1] === 'me', `she says one, to you: ${t} ${JSON.stringify(said)}`);
    assert.ok(p.m.g && Math.abs(p.m.y + 54.2) < 0.01 && p.lv.falls === 0, 'and back on the platform');
    for (let k = 0; k < 60 * 6; k++) (p.c.hp = p.c.maxHp), step({}, k);
    assert.ok([...c.horde.on].some((v, i) => v && c.horde.kind[i] === CHOIR), 'with the Choir');
  }
  assert.equal(new Set(said.map(([id]) => id)).size, 5, 'never the same one again till they have all been said');
  assert.ok(hits > 8 && worst < 0.05, 'they sing, and it gets you if you stand there: ' + [hits, worst]);
}
// the Choir over the tiny hole: who's next is known before they sing; what they sing gets you if you stand there, once each; and it breaks on what you're stood on
{
  const { SHOT, landing } = await import('../js/leapsrun.js');
  const c = createWorld({ seed: 5, map: STATION, startCp: LEAPS_CP });
  addPlayer(c, 'me', undefined, 'mother');
  const p = c.players.get('me');
  const heard = [];
  let last = 0;
  const run = (s, each = () => {}) => { for (let i = 0; i < s * 60; i++) applyInput(c, 'me', still()), i % 2 && (tickWorld(c, DT * 2), each(), c.log.forEach((e) => e.seq > last && ((last = e.seq), e.k === 'leap' && heard.push(e)))); };
  while (c.dir.lv.lock) run(1);
  p.lv.rail = J.RAILS.findLastIndex((r) => r[4] <= 7); // (or being this far down is falling)
  const o = J.BLAST[3];
  const x = (o.x0 + o.x1) / 2;
  const z = (o.z0 + o.z1) / 2;
  run(20, () => Object.assign(p.m, { x, y: o.y, z, vx: 0, vy: 0, vz: 0, g: 1 }));
  const sung = heard.filter((e) => e.what === 'bolt');
  const hits = heard.filter((e) => e.what === 'hit');
  assert.ok(sung.length > 15 && sung.length < 25 && new Set(sung.map((e) => e.g)).size === 3, 'all three of them sing: ' + sung.length);
  assert.ok(sung.slice(1).every((e, i) => e.g === sung[i].n && e.b === sung[i].b + 1), 'and whoever was getting ready to');
  assert.ok(hits.length > 10 && new Set(hits.map((e) => e.b)).size === hits.length && hits.every((e) => sung.some((q) => q.b === e.b)), 'and each gets you once: ' + hits.length);
  // (at your feet, it's the platform that stops it; past the edge of it, nothing does)
  const from = [J.GUN[1][0], J.GUN[1][1] + 1.9, J.GUN[1][2]];
  const at = (q) => { const v = q.map((n, i) => n - from[i]); const l = Math.hypot(...v); return [v.map((n) => (n / l) * SHOT.v), l / SHOT.v]; };
  const [v, t] = at([x, o.y, z]);
  assert.ok(Math.abs(landing(J, from, v) - t) < 1e-6 && landing(J, from, at([o.x1 + 3, o.y, z])[0]) === SHOT.life);
  console.log(`the Choir: ${sung.length} sung in 20 s, ${hits.length} got you`);
}
// every way through is blown, by whoever's getting to it, and well before they're there
{
  const { list } = along();
  const went = rends;
  list.forEach((o, k) => { if (!o.first && !o.last) assert.ok(went[k] > 0 && reached[k] - went[k] > 0.7, `way through ${k}: open ${(reached[k] - went[k]).toFixed(1)} s before anybody's at it`); });
  console.log('ways through open', list.map((o, k) => (o.first || o.last ? '' : (reached[k] - went[k]).toFixed(1))).filter(Boolean).join(' '), 's before you are');
}
// the cult: up over the edge, at you, a bite and a shove, and off again; they can be hit, and knocked off; and nobody ever goes down
{
  const { CULTIST } = await import('../js/horde.js');
  const { perches } = await import('../js/creepers.js');
  const c = createWorld({ seed: 5, map: STATION, startCp: LEAPS_CP });
  addPlayer(c, 'me', undefined, 'mother');
  const p = c.players.get('me');
  const { events } = c;
  const o = perches().find((q) => q.x1 - q.x0 > 15 && q.y < -40);
  const stand = (x = (o.x0 + o.x1) / 2) => Object.assign(p.m, { x, y: o.y, z: (o.z0 + o.z1) / 2, vx: 0, vy: 0, vz: 0, g: 1 });
  const run = (s, each = () => {}) => { for (let i = 0; i < s * 60; i++) applyInput(c, 'me', still()), i % 2 && (tickWorld(c, DT * 2), each()); };
  while (c.dir.lv.lock) run(1);
  stand(), (p.lv.rail = 4);
  let [up, low, bitten, most] = [0, 1e9, 0, 0];
  run(60, () => { const n = c.horde.on.reduce((a, v, i) => a + (v && c.horde.kind[i] === CULTIST ? 1 : 0), 0); (most = Math.max(most, n)), (up += n ? 1 : 0), (low = Math.min(low, p.c.hp)); if (p.m.y < o.y - 0.5 && !p.lv.out) bitten++; });
  assert.ok(up > 60 && low < p.c.maxHp && low > 0, `they come, and it hurts: ${up} ${low}`);
  assert.ok(most <= 2, 'one at a time, for one of you: ' + most);
  // nearly gone: the magnet has you back, and good as new
  let falls = p.lv.falls;
  for (let i = 0; i < 60 && p.lv.falls === falls; i++) stand(), (p.c.hp = 3), run(1);
  run(2);
  assert.ok(p.lv.falls > falls && !p.c.down && c.dir.stage === 'leaps', 'and nobody goes down');
  // hit one, and it's hit; knock it off, and it's gone
  stand();
  const { damageHotdog } = await import('../js/horde.js');
  let i = -1;
  for (let n = 0; n < 40 && i < 0; n++) stand(), run(0.5), (i = [...c.horde.on].findIndex((v, k) => v && c.horde.kind[k] === CULTIST && c.horde.y[k] === o.y));
  assert.ok(i >= 0);
  damageHotdog(c.horde, i, 10, c.horde.x[i], c.horde.z[i] - 1, 0.5, 6, c.events, 'me', 'heavy', c.time);
  const id = c.horde.id[i];
  run(4);
  assert.ok(![...c.horde.id].some((v, k) => v === id && c.horde.on[k]), 'over the edge with it');
  // quicker on her feet in a temper, and not a bit quicker, or further, off them
  const go = (rage) => {
    (p.lv.out = 0), Object.assign(p.m, { x: -6, y: -46, z: -184.6, vx: 0, vy: 0, vz: 0, g: 1 }), (c.dir.lv.calm = true), (p.c.rage = rage);
    let [walk, air] = [0, 0];
    for (let n = 0; n < 80; n++) {
      p.c.rage = rage;
      applyInput(c, 'me', still({ f: 1, sprint: true, yaw: 0, jump: n > 40 && n < 44 }));
      const v = Math.hypot(p.m.vx, p.m.vz);
      if (p.m.g) { if (n < 41) walk = Math.max(walk, v); } else air = Math.max(air, v);
    }
    return [walk, air];
  };
  const [[a, b], [e, f]] = [go(0), go(5)];
  assert.ok(e > a * 1.2 && b > 5 && f <= b + 0.01, `quicker on foot (${a.toFixed(1)} to ${e.toFixed(1)}), and the same in the air (${b.toFixed(1)}, ${f.toFixed(1)})`);
  console.log(`the cult: down to ${low} health in a minute of standing about; in a temper ${a.toFixed(1)} to ${e.toFixed(1)} m/s on foot, ${b.toFixed(1)} and ${f.toFixed(1)} off it`);
}
// the machine's ceiling: from everything you can stand on in there, whichever way you go with your jets, your head stays under what you can see of it (and a slab that shuts on you doesn't
// put you out on top); and what goes off on the slanted shafts is the end of you, wherever you steer and whatever you press
{
  const M = J.MACH;
  let r = 1;
  const rnd = () => (r = (r * 48271) % 2147483647) / 2147483647;
  const from = [...J.FLAP.map((o) => [(o.x0 + o.x1) / 2, o.y, (o.z0 + o.z1) / 2, o]), ...[[10.8, 1.6], [99, -7.6], [106, -7.6]].map(([f, y]) => [M.at[0], M.at[1] + y, M.at[2] + f])];
  let [touched, high] = [0, -9];
  for (let k = 0; k < 6000; k++) {
    const [x, y, z, o] = from[k % from.length];
    let t = o ? o.late + 8 + rnd() * 3 : rnd() * 40;
    const s = J.start([x + rnd() * 2 - 1, y + 0.01, z + rnd() * 2 - 1]);
    const [jump, push] = [rnd() * 0.4, 0.6 + rnd() * 1.2];
    let [d, turn] = [rnd() * 6.283, 0.3 + rnd() * 2];
    for (let a = 0; a < 6 && s.p[1] > -60; a += DT) {
      if (a > turn) (turn += 0.3 + rnd() * 2), (d = rnd() * 6.283);
      J.step(s, { x: Math.cos(d), z: Math.sin(d), run: true, jump: (a > jump && a < jump + 0.1) || a > push }, (t += DT), DT);
      const [px, py, pz] = s.p.map((q, i) => q - M.at[i]);
      if (Math.abs(px) > M.half || pz < M.from || pz > M.to) continue;
      const up = Math.abs(px) + py + J.P.tall - M.half;
      high = Math.max(high, up);
      if (up > -J.P.r - 0.01) touched++;
    }
  }
  assert.ok(touched > 100 && high < 0.05, `under the ceiling: ${touched} at it, ${high.toFixed(2)} m past it at most`);
  // (in the way of a slab, all the way up it, as it shuts)
  for (const o of J.GATE) for (let k = 0; k < 40; k++) {
    const s = J.start([M.at[0] + rnd() * 8 - 4, M.at[1] - 4 + rnd() * 6, (o.z0 + o.z1) / 2]);
    (s.on = false), (s.pushed = true);
    const y = s.p[1];
    for (let a = 0; a < 1; a += DT) J.step(s, { x: 0, z: 0, run: false, jump: true }, o.late + 8 * o.every + o.open - 0.1 + a, DT), assert.ok(s.p[1] < y + 2, 'nobody on top of a slab');
  }
  for (let k = 0; k < 2400; k++) {
    const o = J.BLAST[k % 4];
    const to = J.BLAST[k % 3 ? Math.min(3, (k % 4) + 1) : k % 4];
    const s = J.start([o.x0 + rnd() * (o.x1 - o.x0), o.y + 0.01, o.z0 + rnd() * (o.z1 - o.z0)]);
    let [t, hit] = [o.late + 3 * o.every - DT, false];
    const push = rnd() * 2.5;
    for (let a = 0; a < 8 && s.p[1] > o.y - 25; a += DT) {
      const e = [(to.x0 + to.x1) / 2 - s.p[0], (to.z0 + to.z1) / 2 - s.p[2]], l = Math.hypot(...e) || 1;
      hit = J.step(s, { x: hit ? e[0] / l : 0, z: hit ? e[1] / l : 0, run: true, jump: hit && a > push }, (t += DT), DT) === 'blown' || hit;
      assert.ok(!hit || !s.on, 'no way back from one');
    }
    assert.ok(hit);
  }
  console.log(`the machine's ceiling: ${touched} times at it, never through it; the shafts: 2400 thrown, none back`);
}
console.log('ok');
