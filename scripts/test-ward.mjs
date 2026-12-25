// Level 2's first encounter (js/ward.js), with no browser: the doors that shut on half of you, the guests and who's in
// what, the buttons, the airlock that waits for everybody, the floor, being down, and all of it on your own and with
// bots. node scripts/test-ward.mjs [rules | bots | how many bots]
import assert from 'node:assert';
import { OFFICE_Z, PRACTICE, REHEARSAL, REHEARSAL_CP, CHEM_CP, BUTTONS, CLING, COSTUMES, DOORS, AID, DZ, HALLS, LAB, LOCK, MACHINES, MAZE_AT, MEET, MEETINGS, PIT, QUARANTINE as Q, SHUTTERS, STRAYS, SWAMP, TURN, UP, WARD, WARD_CP, WAVES, byGlass, cellAt, hallOf, inFrom, sideOf } from '../js/level2.js';
import { addPlayer, applyInput, createWorld, localSession, tickWorld, worldEntities } from '../js/sim.js';
import { CLIMBING, CLUNG, DRESSED, DRUNK, DROP, INTERN, PSYCHO, damageHotdog, packHorde, spawnHotdog } from '../js/horde.js';
import { facing, wardGoal } from '../js/ward.js';
import { LINES } from '../js/grace.js';
import { MAZE, PER_SIDE, SEG, EXIT as OUT_CELL, START, between, makeMaze } from '../js/labmaze.js';
import { nextStep } from '../js/nav.js';
import { BotTeam } from '../js/bot.js';

const only = process.argv[2];
const T = 1 / 30;
const tank = (p) => (p.c.hp = p.c.maxHp = 1e6);
const ticks = (w, secs, each) => {
  for (let t = 0; t < secs; t += T) {
    for (const id of w.players.keys()) applyInput(w, id, { f: 0, s: 0, yaw: 0, pitch: 0, dt: T });
    tickWorld(w, T);
    if (each?.()) return true;
  }
  return false;
};
const slot = (h, id) => { for (let i = 0; i < h.used; i++) if (h.on[i] && h.id[i] === id) return i; return -1; };
const party = (n, opts = {}) => {
  const w = createWorld({ map: LAB, seed: 5 + n, ...opts });
  for (let i = 0; i < n; i++) tank(addPlayer(w, 'p' + i, undefined, ['groom', 'bestman', 'manager', 'dj', 'crasher'][i % 5]));
  return w;
};
const of = (w, kind, s) => { const h = w.horde; let n = 0; for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === kind && sideOf(h.x[i]) === s) n++; return n; };

if (!only || only === 'rules') {
  // the way in: everybody in, and even, or the front doors stay open and the inner ones shut
  {
    const w = party(5);
    ticks(w, 0.1);
    w.dir.loose = true;
    w.horde.on.fill(0);
    w.horde.alive = 0;
    w.dir.met = true;
    for (const id of ['lab1', 'lab2', 'lab3', 'lab4', 'lab5', 'lab6', 'lab7', 'lab8', 'lab9', 'lab10']) w.dir.told.add(id);
    assert(ticks(w, 12, () => w.dir.unlocked), 'he asks you in');
    ticks(w, 0.1);
    assert.equal(w.gates.labA + w.gates.labB, 0, 'both open');
    assert.equal(w.gates.lockIn, 1);
    const ids = [...w.players.keys()];
    const put = (id, s, n) => Object.assign(w.players.get(id).m, { x: DOORS[s], y: UP, z: -40.2 - n });
    const lines = () => w.log.filter((e) => e.k === 'say').map((e) => e.id);
    ids.slice(0, 4).forEach((id, n) => put(id, 0, n)); // four on the left, one still outside
    ticks(w, 6);
    assert.equal(w.dir.stage, 'lab', 'waiting for everybody');
    assert.deepEqual(worldEntities(w)['d:0'].lk, [4, 0, 5]);
    put(ids[4], 1, 0); // four and one
    ticks(w, 16);
    assert.equal(w.dir.stage, 'lab', 'all in, but not even');
    assert.equal(w.gates.labA, 0, 'so somebody can get out and swap');
    assert(lines().includes('lock2'), 'he asks somebody to swap');
    put(ids[3], 1, 1); // three and two
    ticks(w, 0.2);
    assert.equal(w.dir.stage, 'ward', 'even enough, for five');
    assert.equal(w.gates.labA + w.gates.labB, 2, 'shut in');
    assert.equal(w.gates.lockIn, 1, 'both ends');
    assert.deepEqual(ids.map((id) => w.players.get(id).side), [0, 0, 0, 1, 1]);
    assert.equal(w.checkpoint, REHEARSAL_CP);
    assert(ticks(w, 12, () => {
      for (const p of w.players.values()) assert(p.m.z > WARD.z1 && p.m.z < -38, 'in the airlock till he’s done');
      return !w.gates.lockIn;
    }), 'then in you go');
  }
  // and nobody can hold it up for ever: somebody outside, then sides that won't even up
  {
    const w = party(4);
    ticks(w, 0.1);
    Object.assign(w.dir, { loose: true, unlocked: true, met: true });
    Object.assign(w.players.get('p0').m, { x: DOORS[0], y: UP, z: -43 });
    assert(!ticks(w, LOCK.bring - 2, () => w.dir.stage === 'ward'), 'a while to get in');
    assert(ticks(w, 4, () => w.dir.stage === 'ward'), 'then everyone is');
    const v = party(4);
    ticks(v, 0.1);
    Object.assign(v.dir, { loose: true, unlocked: true, met: true });
    [...v.players.values()].forEach((p, n) => Object.assign(p.m, { x: DOORS[0], y: UP, z: -40.2 - n }));
    assert(!ticks(v, LOCK.force - 2, () => v.dir.stage === 'ward'), 'asking');
    assert(ticks(v, 4, () => v.dir.stage === 'ward'), 'and in the end it does it for you');
    for (const o of [w, v]) {
      ticks(o, 0.4);
      const sides = [...o.players.values()].map((p) => p.side);
      assert.equal(sides.filter((s) => s === 0).length, 2);
      for (const p of o.players.values()) assert(p.m.z < -38 && sideOf(p.m.x) === p.side, 'in, on the right side');
    }
  }

  const stay = (p, x, z, yaw = 0) => Object.assign(p.m, { x, y: UP, z, vx: 0, vz: 0, yaw });
  const kill = (w, keep = () => false) => { const h = w.horde; for (let i = 0; i < h.used; i++) if (h.on[i] && !keep(i)) damageHotdog(h, i, 1e6, 0, 0, 0, 0, w.events, null, 'door', w.time); };
  const lines = (w) => w.log.filter((e) => e.k === 'say').map((e) => e.id + (e.side ?? ''));

  // the rehearsal: two a side, one on both; nobody comes for you, and nothing you get wrong hurts
  {
    const w = party(4, { startCp: REHEARSAL_CP });
    const h = w.horde;
    const ps = [...w.players.values()];
    ticks(w, 0.5);
    let q = w.dir.q;
    assert(q.n === PRACTICE && q.sets.every((s) => s.length === 2) && ps.every((p) => p.m.z > WARD.z1 && w.checkpoint === REHEARSAL_CP));
    assert(ticks(w, 15, () => !w.gates.lockIn), 'in you go');
    for (const s of [0, 1]) assert.equal(of(w, DRUNK, s), REHEARSAL.plain + 2);
    const were = Array.from({ length: h.used }, (_, i) => [h.x[i], h.z[i]]);
    // stood in the thick of them, for as long as you like
    ps.forEach((p) => (p.c.hp = p.c.maxHp = 100));
    ticks(w, 45, () => (ps.forEach((p, n) => stay(p, byGlass(p.side, 6 + (n >> 1) * 1.5), -60)), false));
    assert(ps.every((p) => p.c.hp === 100) && h.alive === 2 * (REHEARSAL.plain + 2), 'not a scratch, and no more of them');
    assert(were.filter(([x, z], i) => Math.hypot(h.x[i] - x, h.z[i] - z) > 0.6).length > 6, 'and they do wander about');
    assert(w.log.some((e) => e.k === 'moan') && ['reh1', 'reh2', 'reh3', 'reh4'].every((id) => w.dir.lastSay[id]));
    assert(!w.log.some((e) => e.k === 'drunksick'), 'nobody’s sick');
    // kill one that's dressed up, and it's back
    const o = q.dress[0][0];
    const id = o.id;
    damageHotdog(h, slot(h, id), 1e6, 0, 0, 0, 0, w.events, null, 'door', w.time);
    assert(ticks(w, REHEARSAL.back + 1, () => o.id !== id && slot(h, o.id) >= 0), 'back again');
    const hit = (s, fit) => {
      const p = ps.find((k) => k.side === s);
      const b = BUTTONS[s].find((k) => k.fit === fit);
      for (let t = 0; t < 1.2 && !(w.dir.q.picks[s] & fit); t += T) {
        for (let i = 0; i < h.used; i++) if (h.on[i] && Math.hypot(h.x[i] - b.x, h.z[i] - b.z) < 4) h.z[i] += 5;
        stay(p, b.x, WARD.z0 + 1.4);
        for (const [k, u] of w.players) applyInput(w, k, { f: 0, s: 0, yaw: 0, pitch: 0, dt: T, atk: u === p && Math.floor(t * 4) % 2 === 0 });
        tickWorld(w, T);
      }
    };
    const inside = () => ps.forEach((p, n) => stay(p, byGlass(p.side, 1 + n), WARD.z0 - 3));
    // the wrong one: he lets you off, and lets you out, and they've all swapped clothes
    hit(0, q.sets[0].find((c) => c !== q.common));
    hit(1, q.common);
    assert(ticks(w, 3, () => q.act === 'out') && w.gates.outE === 0 && w.gates.outF === 0);
    inside();
    assert(ticks(w, 12, () => w.dir.q !== q) && w.dir.lastSay.wrongC);
    q = w.dir.q;
    ticks(w, 1);
    assert(q.n === PRACTICE && w.gates.floorC === 1 && ps.every((p) => p.c.hp === 100 && p.m.y > UP - 0.1), 'and there’s still a floor');
    assert(w.gates.outE === 0 && w.gates.outF === 0, 'back out you go');
    ps.forEach((p, n) => stay(p, byGlass(p.side, 6 + (n >> 1)), -60));
    ticks(w, 0.3);
    assert(w.gates.outE === 1 && h.alive === 2 * (REHEARSAL.plain + 2));
    // the right one: on, to the office
    hit(0, q.common);
    hit(1, q.common);
    assert(ticks(w, 3, () => q.act === 'out'));
    inside();
    assert(ticks(w, 12, () => q.over) && w.dir.lastSay.right3);
    assert(ticks(w, 40, () => w.dir.q !== q) && w.dir.lastSay.reh6);
    q = w.dir.q;
    assert(q.n === 0 && q.act === 'sit' && w.checkpoint === WARD_CP && w.gates.lockC === 1 && q.sets.every((s) => s.length === 3), 'three a side, and for real');
    assert(ticks(w, 15, () => w.gates.lockC === 0) && w.dir.lastSay.ward7 && of(w, INTERN, 0) === Q.start(2));
    assert(ps.every((p) => p.m.z < WARD.z0 && p.m.z > MEET.z0), 'from where you were');
  }

  // what everybody's wearing: three a side, one of them on both, and never any more than one
  const seen = new Set();
  for (let seed = 1; seed < 60; seed++) {
    const w = party(4, { startCp: WARD_CP, seed });
    ticks(w, 0.1);
    const { sets: [a, b], common } = w.dir.q;
    assert(a.length === 3 && b.length === 3 && new Set(a).size === 3 && new Set(b).size === 3);
    assert.deepEqual(a.filter((c) => b.includes(c)), [common]);
    seen.add(common);
  }
  assert.equal(seen.size, 6, 'it can be any of them');

  // four of you: the story, with their backs to you; then they're after you
  {
    const w = party(4, { startCp: WARD_CP });
    const h = w.horde;
    ticks(w, 0.5);
    const q = w.dir.q;
    assert.equal(w.dir.stage, 'ward');
    for (const s of [0, 1]) assert.equal(of(w, INTERN, s), Q.start(2), 'the guests');
    const were = Array.from({ length: h.used }, (_, i) => [h.x[i], h.z[i]]);
    assert(ticks(w, 40, () => !q.calm), 'he lets you in');
    assert(ticks(w, 60, () => (were.forEach(([x, z], i) => q.act === 'sit' && assert(Math.hypot(h.x[i] - x, h.z[i] - z) < 0.3 && h.yaw[i] === 0, 'not one of them moves')), q.act === 'hunt')), 'then they turn round');
    assert(['guest1', 'guest2', 'guest3', 'guest4', 'guest5'].every((id) => w.dir.lastSay[id]), 'once it’s all been said');
    // the first wave: the three in costume turn up, on each side, and once they're dead that's all till the next
    const ps = [...w.players.values()];
    const first = q.dress.map((d) => d.map(() => 0));
    assert(ticks(w, 12, () => (ps.forEach(tank), q.dress.forEach((d, s) => d.forEach((o, k) => o.id && (first[s][k] = o.id))), first.flat().every(Boolean))), 'all six');
    for (const s of [0, 1]) for (const [k, o] of q.dress[s].entries()) {
      const i = slot(h, first[s][k]);
      assert(i < 0 || (sideOf(h.x[i]) === s && h.kind[i] === DRESSED && o.fit === q.sets[s][k]));
    }
    for (let k = 0; k < 4 && q.wave.n === 0; k++) ticks(w, 6, () => (ps.forEach(tank), kill(w), q.wave.n > 0));
    assert(q.wave.n === 1 && q.wave.rest > 0, 'all dead: a moment to think');
    ticks(w, 3, () => (ps.forEach(tank), false));
    assert(h.alive === 0, 'and it is one');
    // the second: the ones that jump. The same three again
    let mad = 0;
    let jumps = 0;
    ticks(w, 16, () => (ps.forEach(tank), (mad = Math.max(mad, of(w, PSYCHO, 0))), (jumps += w.log.filter((e) => e.k === 'windup' && e.leap && e.t >= w.time - T / 2).length), false));
    assert(q.wave.rest <= 0 && mad >= 4 && jumps > 3, `psychos: ${mad} at once, ${jumps} jumps`);
    assert(q.dress.flat().every((o, k) => o.id && !first.flat().includes(o.id)), 'the same again');
    // the third: it never stops, and there are more of them than you could ever kill
    ticks(w, 40, () => (ps.forEach(tank), kill(w), q.wave.n === 2));
    assert.equal(q.wave.n, 2);
    ticks(w, 40, () => (ps.forEach(tank), q.wave.rest > 0 && kill(w), false));
    ticks(w, 10, () => (ps.forEach(tank), kill(w, (i) => i % 2), false));
    ticks(w, 6, () => (ps.forEach(tank), false));
    assert(of(w, INTERN, 0) + of(w, PSYCHO, 0) >= WAVES[2].most(2) * w.dir.heat - 2, 'still coming');
    // a whole side down in it? That's everybody
    {
      const v = party(4, { startCp: WARD_CP + 1 });
      ticks(v, 1);
      const g = v.dir.q;
      Object.assign(g.wave, { n: 2, rest: 0, left: null });
      ticks(v, 0.3);
      for (const p of v.players.values()) if (p.side === 1) Object.assign(p.c, { down: 1, hp: 0 });
      assert(ticks(v, 6, () => v.dir.q !== g), 'over, for both');
    }
    // (back to the first, for the rest of this)
    kill(w);
    Object.assign(q.wave, { n: 0, rest: 1e6 });
    // down, with a mate standing: they get you up or nobody does. With nobody: you do, in the end
    const [a, a2] = ps.filter((p) => p.side === 0);
    Object.assign(a.c, { down: 1, hp: 0 });
    ticks(w, 17, () => (tank(a2), stay(a2, 3, -48 + OFFICE_Z), false));
    assert(a.c.down, 'waiting for them');
    a.c.down = 14.9;
    Object.assign(a2.c, { down: 1, hp: 0 });
    ticks(w, 0.5);
    assert(!a.c.down, 'or up by yourself');
    for (const p of ps) p.c.down = 0, tank(p);
    // one side's button does nothing by itself
    const hit = (p, fit, secs = 0.6) => {
      const b = BUTTONS[p.side].find((k) => k.fit === fit);
      for (let t = 0; t < secs; t += T) {
        kill(w, (i) => h.kind[i] === DRESSED && Math.abs(h.z[i] - b.z - OFFICE_Z) > 5);
        stay(p, b.x, WARD.z0 + OFFICE_Z + 1.4);
        for (const [id, o2] of w.players) applyInput(w, id, { f: 0, s: 0, yaw: 0, pitch: 0, dt: T, atk: o2 === p && Math.floor(t * 4) % 2 === 0 });
        tickWorld(w, T);
      }
    };
    const b1 = ps.find((p) => p.side === 1);
    assert.equal(facing({ x: BUTTONS[0][2].x, y: UP, z: WARD.z0 + OFFICE_Z + 1.4, yaw: 0 }, 0), COSTUMES[2]);
    const wrong = q.sets[0].find((c) => c !== q.common);
    hit(a, wrong);
    assert.deepEqual(q.picks, [wrong, 0]);
    assert(w.gates.outA === 0 && w.gates.outB === 1, 'any button opens your door, the wrong one too, and only yours');
    assert(w.dir.lastSay.open1, 'quick, in');
    Object.assign(a2.c, { down: 1, hp: 0 });
    assert(ticks(w, 15, () => (tank(a), (a2.c.down = Math.min(a2.c.down, 5)), stay(a, 5, -48 + OFFICE_Z), stay(a2, 3, -52 + OFFICE_Z), w.dir.lastSay.fetch1)), 'it won’t shut on somebody down');
    a2.c.down = 0;
    tank(a2);
    assert(ticks(w, 12, () => w.dir.lastSay.pick1), 'the other side hears about it');
    ticks(w, 4);
    assert.equal(q.act, 'hunt');
    hit(a, q.common);
    assert.equal(q.picks[0], q.common, 'you can change your mind');
    hit(b1, q.common);
    assert(ticks(w, 3, () => q.act === 'out'), 'that’s both');
    ticks(w, 0.2);
    assert(w.gates.outA === 0 && w.gates.outB === 0, 'open');
    // it waits for every one of you, and for anyone who's down
    // (and nobody gets across to the other half of it)
    stay(a, byGlass(0, 1), WARD.z0 + OFFICE_Z - 3);
    for (let t = 0; t < 2; t += T) {
      for (const [id, o2] of w.players) applyInput(w, id, { f: o2 === a ? 1 : 0, s: 0, yaw: -Math.PI / 2, pitch: 0, dt: T, jump: o2 === a });
      tickWorld(w, T);
    }
    assert(sideOf(a.m.x) === 0 && a.m.x > byGlass(0, 0.7), `up against it: ${a.m.x}`);
    ps.forEach((p, n) => tank(p) && stay(p, byGlass(p.side, 1 + n), WARD.z0 + OFFICE_Z - 3));
    stay(a2, 3, -52 + OFFICE_Z);
    ticks(w, 3, () => (kill(w), false));
    assert(q.act === 'out', 'one still out there');
    assert(ticks(w, 25, () => (kill(w), stay(a2, 3, -52 + OFFICE_Z), w.dir.lastSay.stay1)), 'she says so');
    stay(a2, 12, WARD.z0 + OFFICE_Z - 3);
    Object.assign(a2.c, { down: 1, hp: 0 });
    ticks(w, 3);
    assert(q.act === 'out', 'or on the floor');
    a2.c.down = 0;
    tank(a2);
    assert(ticks(w, 2, () => q.act === 'tell'), 'now it shuts');
    ticks(w, T);
    assert(w.gates.outA === 1 && w.gates.outB === 1 && h.alive === 0);
    assert(!lines(w).includes('right1') && !lines(w).includes('wrong1'), 'and you don’t know yet');
    assert(ticks(w, 10, () => q.over), 'it was them');
    assert(w.dir.lastSay.right1 > w.dir.lastSay.in1 && w.gates.floor === 1);
    // no magnet, so on through the other doors: the second room, a checkpoint, each side still on its own
    assert(ticks(w, 40, () => w.dir.q !== q), 'the next room');
    const end = ['in1', 'mag1', 'mag2', 'mag3'].map((id) => w.dir.lastSay[id]);
    assert(end.every((t, n) => t && (!n || t > end[n - 1])), 'no magnet, so further in');
    const z = w.dir.q;
    assert(z.n === 1 && z.act === 'walk' && w.checkpoint === WARD_CP + 4 && w.gates.lockB === 1);
    assert.equal(worldEntities(w)['d:0'].q.r, 1);
    assert(ps.every((p) => p.m.z < WARD.z0 + OFFICE_Z && p.m.z > MEET.z0 + OFFICE_Z), 'where you were');
    assert(ticks(w, 15, () => w.gates.lockB === 0), 'he lets you in');
    assert(w.dir.lastSay.dark1);
  }

  // one side picks while he's still explaining: Grace cuts in, and then you hear the rest, the bit she cut off too
  {
    const w = party(4, { startCp: WARD_CP + 1 });
    assert(ticks(w, 10, () => w.dir.lastSay.guest1));
    ticks(w, 1);
    const q = w.dir.q;
    const s = [...w.players.values()].find((p) => p.bot === undefined || !p.bot).side;
    const b = BUTTONS[s].find((k) => k.fit === q.common);
    const p = [...w.players.values()].find((o) => o.side === s);
    const cut = w.dir.lastSay.guest1;
    for (let t = 0; t < 2 && !q.picks[s]; t += T) {
      kill(w);
      stay(p, b.x, WARD.z0 + OFFICE_Z + 1.4);
      for (const [id, o] of w.players) applyInput(w, id, { f: 0, s: 0, yaw: 0, pitch: 0, dt: T, atk: o === p && Math.floor(t * 4) % 2 === 0 });
      tickWorld(w, T);
    }
    assert(q.picks[s] && w.dir.lastSay.open1);
    assert(ticks(w, 60, () => ([...w.players.values()].forEach(tank), w.dir.lastSay.guest1 > cut && w.dir.lastSay.guest5)), 'all of it');
  }

  // the wrong one: no floor, and nobody comes back
  {
    const w = createWorld({ map: LAB, startCp: WARD_CP + 1, seed: 9 });
    for (const id of ['a', 'b', 'c', 'd']) addPlayer(w, id);
    ticks(w, 0.5);
    const q = w.dir.q;
    const ps = [...w.players.values()];
    ps.forEach((p) => stay(p, byGlass(p.side, 3), -60 + OFFICE_Z));
    q.picks = [q.common, q.sets[1].find((c) => c !== q.common)]; // (one right and one wrong is wrong)
    q.open = [true, true];
    assert(ticks(w, 3, () => q.act === 'out'), 'the doors are open all the same');
    ps.forEach((p, n) => stay(p, byGlass(p.side, 0.8 + n), WARD.z0 + OFFICE_Z - 3));
    assert(ticks(w, 2, () => q.act === 'tell') && w.gates.floor === 1, 'shut in');
    assert(ticks(w, 10, () => q.act === 'pit'), 'and it wasn’t them');
    assert.equal(w.horde.alive, 0, 'suddenly quiet');
    assert(ticks(w, Q.drop + 2, () => ps.every((p) => p.m.y < PIT.y + 0.1)), 'all the way down, all of you');
    assert(ps.every((p) => !p.c.down) && w.horde.alive === 0, 'nothing but people down there');
    assert(ticks(w, TURN.first + TURN.long + 1, () => w.horde.alive > 0), 'till one of them turns');
    assert(ps.every((p) => p.c.hp === p.c.maxHp), 'and gets up');
    ps.forEach((p) => (p.c.hp = 1e5));
    assert(ticks(w, TURN.spread + 1, () => q.freed.filter(Boolean).length === MACHINES.length), 'and all the rest');
    ps.forEach((p) => (p.c.hp = Math.min(p.c.hp, p.c.maxHp)));
    let t = 0;
    assert(ticks(w, Q.doom + 6, () => ((t += T), w.dir.q !== q)), 'then it’s over');
    const r = w.dir.q;
    ticks(w, 0.5);
    assert(r.act === 'sit' && w.gates.floor === 1 && r.dress.flat().every((o) => !o.id), 'from the start');
    assert(ps.every((p) => p.m.y > UP - 0.1), 'back up');
    assert(ticks(w, 40, () => w.dir.lastSay.again1));
    // (and even if you can't be hurt)
    const v = party(2, { startCp: WARD_CP + 3 });
    const was = v.dir.q;
    assert(ticks(v, 10 + Q.drop + Q.doom + 8, () => v.dir.q !== was), 'nobody gets out of there');
  }

  // the second room: four a side, two on both
  {
    for (let seed = 1; seed < 40; seed++) {
      const w = party(4, { startCp: WARD_CP + 4, seed });
      ticks(w, 0.1);
      const { sets: [a, b], common, n } = w.dir.q;
      assert(n === 1 && a.length === 4 && b.length === 4 && new Set(a).size === 4 && new Set(b).size === 4);
      const both = a.filter((c) => b.includes(c));
      assert(both.length === 2 && both[0] + both[1] === common);
    }
    // which room it is, out of the rules' own state and out of what everybody's sent (once the floor went, what's sent had a
    // count in it that was taken for the room, and the picture froze)
    for (const n of [0, 1]) for (const inside of [[0, 0], [2, 1], [4, 4]]) {
      assert.equal(hallOf({ n }), HALLS[n]);
      assert.equal(hallOf({ r: n, n: inside }), HALLS[n]);
      assert.equal(hallOf({ r: n, n: inside[0] }), HALLS[n]);
    }
    // there's health on the way to the second room, just inside it, and with the buttons at the end, on both sides
    for (const s of [0, 1]) {
      const zs = AID.filter((a) => sideOf(a.x) === s).map((a) => a.z);
      assert(zs.some((z) => z > MEET.z0 + OFFICE_Z && z < WARD.z0 + OFFICE_Z), 'in the airlock');
      assert(zs.some((z) => z < MEET.z0 + OFFICE_Z && z > MEET.z0 + OFFICE_Z - 4), 'inside the maze');
      assert(zs.filter((z) => z < MAZE_AT.z0 + DZ && z > MEET.z0 + DZ).length === 2, 'by the buttons');
    }
    // the mazes: a new pair for every number, the same for everybody with that number, and you can always get to everywhere
    {
      const seen = new Set();
      for (let seed = 1; seed < 300; seed++) {
        const [a, b] = makeMaze(seed);
        assert.deepEqual([...makeMaze(seed)[0].on], [...a.on], 'the same number, the same maze');
        for (const m of [a, b]) {
          assert(m.far.every((k) => k >= 0), 'nowhere shut off');
          assert(m.length >= 20 && m.length <= 48, `not a stroll, nor a trek: ${m.length} cells`);
          seen.add([...m.on].join(''));
        }
      }
      assert(seen.size > 590, 'and no two alike');
    }
    // You meet your four one at a time, each with a horde, and the shutter's down till they're dead
    {
      const w = party(4, { startCp: WARD_CP + 4 });
      const h = w.horde;
      ticks(w, 0.5);
      const q = w.dir.q;
      assert(q.sd > 0 && worldEntities(w)['d:0'].q.sd === q.sd, 'everybody’s told which');
      const ps = [...w.players.values()];
      assert(ticks(w, 20, () => w.gates.lockB === 0), 'he lets you in');
      assert(q.act === 'walk' && h.alive === 0);
      const met = [[], []];
      const go = (s, share) => {
        const { far, length } = SEG.sides[s];
        const [u, z] = cellAt([...far.keys()].reduce((a, k) => (Math.abs(far[k] - share * length) < Math.abs(far[a] - share * length) ? k : a), 0));
        ps.filter((p) => p.side === s).forEach((p, n) => stay(p, inFrom(s, u) + n * 0.4, z + DZ));
      };
      const T_ = [0, 1];
      for (const s of T_) for (let k = 0; k < 4; k++) {
        assert.equal(w.gates[SHUTTERS[s]], 1, 'shut');
        const was = h.alive;
        go(s, MEETINGS[k].at - 0.02);
        assert(ticks(w, 3, () => (ps.forEach(tank), q.met[s].on)), `${s} meets number ${k}`);
        assert(h.alive - was >= 9, `a horde, all at once: ${h.alive - was}`);
        const dressed = [];
        for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === DRESSED) dressed.push(h.id[i]);
        assert.equal(dressed.length, 1, 'one costume at a time');
        assert.equal(h.hp[h.id.indexOf(dressed[0])], 200, 'and it takes some killing');
        const cs = worldEntities(w)['d:0'].q.cs;
        met[s].push(cs[cs.indexOf(dressed[0]) + 1]);
        ticks(w, 2, () => (ps.forEach(tank), go(s, MEETINGS[k].at - 0.02), false));
        assert.equal(q.met[s].k, k, 'not till it’s dead');
        assert(ticks(w, 8, () => (ps.forEach(tank), kill(w), q.met[s].k === k + 1)));
      }
      assert.deepEqual(met, q.sets, 'all of them, once each');
      assert(w.dir.lastSay.end1, 'the first side there’s told to wait');
      assert(ticks(w, 2, () => q.act === 'hunt') && w.gates.endA + w.gates.endB === 0, 'both through');
      // and then it's waves, with nobody in costume
      assert(ticks(w, 12, () => (ps.forEach(tank), h.alive > 4)), 'here they come');
      for (let t = 0; t < 30; t += 1) {
        ticks(w, 1, () => (ps.forEach(tank), t % 6 > 3 && kill(w), false));
        assert.equal(of(w, DRESSED, 0) + of(w, DRESSED, 1), 0, 'you’ve seen all you’re going to');
      }
      assert(q.wave.n > 0 && w.dir.lastSay.end2);
    }
    // there before the other side? The buttons work, and there's something after you; but no door opens till they're there
    {
      const w = party(4, { startCp: WARD_CP + 4 });
      ticks(w, 0.3);
      const q = w.dir.q;
      q.calm = false;
      const ps = [...w.players.values()];
      const p = ps.find((o) => o.side === 0);
      ps.filter((o) => o.side === 0).forEach((o, n) => stay(o, inFrom(0, 4 + n), MAZE_AT.z0 + DZ - 3));
      q.met[0].k = MEETINGS.length;
      for (const lot of [1, 2, 3]) {
        assert(ticks(w, 12, () => (ps.forEach(tank), of(w, INTERN, 0) >= 4)), `lot ${lot} comes`);
        assert(ticks(w, 6, () => (ps.forEach(tank), kill(w), q.met[0].early.left === 0 && !w.horde.alive)), 'and that’s all of it, for now');
      }
      const row = HALLS[1].buttons[0];
      for (const b of row.slice(0, 2)) for (let t = 0; t < 0.6; t += T) {
        kill(w);
        stay(p, b.x, b.z + DZ + 1.2);
        for (const [id, o] of w.players) applyInput(w, id, { f: 0, s: 0, yaw: 0, pitch: 0, dt: T, atk: o === p && Math.floor(t * 4) % 2 === 0 });
        tickWorld(w, T);
      }
      assert.equal(q.picks[0], row[0].fit + row[1].fit, 'you can hit them');
      assert(q.act === 'walk' && !q.open[0] && w.gates.outC === 1, 'the door waits');
      // (down on your own there, and you get up there, not back at the start of the maze)
      ps.filter((o) => o.side === 0).forEach((o) => ((o.c.hp = 0), (o.c.down = 15)));
      assert(ticks(w, 1, () => !p.c.down) && p.m.z < MAZE_AT.z0 + DZ, 'back up in the same room');
      q.met[1].k = MEETINGS.length;
      assert(ticks(w, 1, () => q.open[0]) && q.act === 'hunt' && !q.open[1], 'and opens once they’re there');
    }
    // out of time, from when the doors open: more and more of them for both sides, wherever they are, and one side dead is everybody
    for (const where of ['maze', 'outside', 'through']) {
      const w = party(4, { startCp: WARD_CP + 4 });
      ticks(w, 0.3);
      const q = w.dir.q;
      assert(worldEntities(w)['d:0'].q.ck === undefined, 'not while he’s talking');
      q.calm = false;
      const ps = [...w.players.values()];
      ticks(w, 1);
      assert.equal(worldEntities(w)['d:0'].q.ck, 239, 'four minutes, and everybody can see it');
      q.met[0].k = MEETINGS.length; // (one side's through)
      if (where === 'through') q.met[1].k = MEETINGS.length;
      const [u, z] = cellAt(START);
      const sit = () => ps.forEach((p, n) => (tank(p), p.side === 0 || where === 'through' ? stay(p, inFrom(p.side, 4 + n), MAZE_AT.z0 + DZ - 3) : stay(p, inFrom(1, u) + n * 0.3, where === 'maze' ? z + DZ : MEET.z0 + OFFICE_Z + 1.5)));
      const about = [0, 1].map(() => 0);
      const most = () => [0, 1].forEach((s) => (about[s] = Math.max(about[s], of(w, INTERN, s) + of(w, PSYCHO, s))));
      q.clock = 239;
      ticks(w, 12, () => (sit(), most(), false));
      const first = [...about];
      ticks(w, 45, () => (sit(), most(), false));
      assert(q.act === (where === 'through' ? 'hunt' : 'walk') && worldEntities(w)['d:0'].q.ck === 0);
      assert([0, 1].every((s) => (where === 'through' || about[s] > first[s]) && about[s] >= 20), `${where}: more and more, on both sides: ${first} then ${about}`);
      if (where === 'through') assert.equal(q.wave.n, 2, 'straight to the last wave');
      ps.filter((p) => p.side === 1).forEach((p) => ((p.c.hp = 0), (p.c.down = 0.1)));
      assert(ticks(w, 6, () => (ps.filter((p) => p.side === 0).forEach(tank), w.dir.q !== q)), 'and that’s it for both');
      ticks(w, 0.5);
      assert(!(w.dir.q.clock > 1), 'a new clock');
    }
    // the one in costume gets lost? It comes to you
    {
      const w = party(2, { startCp: WARD_CP + 4 });
      const h = w.horde;
      ticks(w, 0.3);
      w.dir.q.calm = false;
      const p = [...w.players.values()].find((o) => o.side === 0);
      const near = [...SEG.sides[0].far.keys()].find((k) => SEG.sides[0].far[k] === Math.floor(SEG.sides[0].length * 0.86));
      const at = cellAt(near);
      const here = () => [...w.players.values()].forEach((o) => (tank(o), o === p && stay(o, inFrom(0, at[0]), at[1] + DZ)));
      assert(ticks(w, 3, () => (here(), w.dir.q.met[0].on)));
      const i = h.id.indexOf(w.dir.q.dress[0][0].id);
      const stuck = cellAt(OUT_CELL);
      assert(ticks(w, 14, () => (here(), w.dir.q.met[0].away > 9.8 ? true : ((h.x[i] = inFrom(0, stuck[0])), (h.z[i] = stuck[1] + DZ), false))), 'nobody’s seen it for a while');
      assert(ticks(w, 1.5, () => (here(), Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z) < 8)), 'so it comes');
      // (and knocked through the shutter, with somebody right by it)
      const [u, z] = cellAt(OUT_CELL);
      assert(ticks(w, 4, () => ([...w.players.values()].forEach((o) => (tank(o), o === p && stay(o, inFrom(0, u), z + DZ))), (h.hp[i] = 200), !w.dir.q.met[0].gone && ((h.x[i] = inFrom(0, u)), (h.z[i] = MAZE_AT.z0 + DZ - 0.3), (w.dir.q.met[0].gone = w.dir.q.met[0].away > 9)), h.z[i] > MAZE_AT.z0 + DZ + 0.6)), 'back this side of it');
    }
    // stand about in there and they find you
    {
      const w = party(2, { startCp: WARD_CP + 4 });
      ticks(w, 0.3);
      Object.assign(w.dir.q, { calm: false });
      const [u, z] = cellAt(START);
      assert(ticks(w, STRAYS.after + 3, () => ([...w.players.values()].forEach((p) => (tank(p), stay(p, inFrom(p.side, u), z + DZ))), w.horde.alive > 5)), 'come and get you');
    }
    // hugging a rack's no hiding place: they come round
    {
      const w = party(2, { startCp: WARD_CP + 4 });
      const h = w.horde;
      ticks(w, 0.3);
      w.dir.q.calm = false;
      w.dir.q.met.forEach((o) => Object.assign(o, { on: true }));
      const p = [...w.players.values()].find((o) => o.side === 0);
      for (let i = 0; i < PER_SIDE; i++) {
        const [a, b] = between(i);
        if (!SEG.on[i] || b - a === 1 || i % 7) continue;
        h.on.fill(0);
        h.alive = 0;
        const [u, z] = cellAt(a);
        const [v, y] = cellAt(b);
        const n = spawnHotdog(h, INTERN, { kind: 'walk', x: inFrom(0, v), y: UP, z: y + DZ, spread: 0 }, true, w.rand);
        const was = p.c.hp;
        const face = (z + y) / 2 + MAZE.thick / 2 + 0.36 + DZ; // (your back flat to it, and one the other side)
        assert(ticks(w, 40, () => (stay(p, inFrom(0, u), face), p.c.hp < was)), `it gets round to you: ${h.x[n]}, ${h.z[n]}`);
        tank(p);
      }
    }
    // a button's on till you hit it again; and mashing it isn't hitting it again
    {
      const w = party(2, { startCp: WARD_CP + 5 });
      ticks(w, 0.5);
      const q = w.dir.q;
      assert(ticks(w, 40, () => q.act === 'hunt'));
      const p = [...w.players.values()].find((o) => o.side === 0);
      const b = HALLS[1].buttons[0][1];
      const swing = () => {
        for (let i = 0; i < w.horde.used; i++) if (w.horde.on[i]) w.horde.on[i] = 0;
        stay(p, b.x + b.nx * 0.9, b.z + b.nz * 0.9 + HALLS[1].dz);
        p.m.yaw = Math.atan2(b.nx, b.nz);
        p.c.swings++;
        p.c.act = 1;
        p.c.actT = 0;
        tickWorld(w, 1 / 30);
        p.c.act = 0;
      };
      swing();
      assert.equal(q.picks[0], b.fit, 'on');
      swing(), ticks(w, 0.5), swing();
      assert.equal(q.picks[0], b.fit, 'mashing it: still on');
      ticks(w, 1.2), swing();
      assert.equal(q.picks[0], 0, 'and again: off');
      ticks(w, 1.2), swing();
      assert.equal(q.picks[0], b.fit, 'and on');
    }
    // sat in the airlock while the other side makes up its mind? Safe, till the third wave; and then it isn't, for anybody
    for (const n of [0, 1]) for (const quick of [true, false]) {
      const w = party(4, { startCp: WARD_CP + (n ? 5 : 1) });
      const h = w.horde;
      ticks(w, 0.5);
      const q = w.dir.q;
      const { dz, need } = HALLS[n];
      assert.equal(q.n, n);
      assert(ticks(w, 40, () => q.act === 'hunt'));
      const ps = [...w.players.values()];
      const out = ps.filter((p) => p.side === 1);
      const inside = ps.filter((p) => p.side === 0);
      const choose = (s) => ((q.hits[s] = q.sets[s].slice(0, need)), (q.picks[s] = q.hits[s].reduce((x, y) => x + y)), (q.open[s] = true));
      const sit = () => inside.forEach((p, k) => stay(p, inFrom(0, 10.5 + k * 1.2), WARD.z0 - 2.5 + dz));
      choose(0);
      const about = () => [...Array(h.used).keys()].filter((i) => h.on[i] && h.z[i] < WARD.z0 - 0.6 + dz).length;
      const hp = () => inside.reduce((x, p) => x + p.c.hp, 0);
      inside.forEach((p) => (p.c.hp = p.c.maxHp = 150));
      const all = hp();
      Object.assign(q.wave, { n: 1, rest: 0, left: null });
      ticks(w, 12, () => (sit(), out.forEach(tank), (q.wave.n = 1), false));
      assert(!q.swamp && hp() === all, 'nothing gets at you before that');
      Object.assign(q.wave, { n: 2, rest: 0, left: null });
      let came = 0;
      const t0 = w.time;
      assert(ticks(w, 12, () => (sit(), out.forEach(tank), (came = Math.max(came, about())) > 2)), 'they come in after you');
      assert(w.time - t0 > SWAMP.warn - 0.5 && w.dir.lastSay.swamp1, 'once he’s said so');
      if (quick) {
        choose(1);
        assert(ticks(w, 3, () => (sit(), q.act === 'out')));
        const left = hp();
        ticks(w, 4, () => (sit(), out.forEach(tank), false));
        assert(!q.swamp && about() === 0 && hp() === left, 'both done: safe again');
      } else {
        const dead = ticks(w, 40, () => (sit(), out.forEach(tank), w.dir.q !== q));
        assert(dead, 'or that’s the end of you both');
        console.log(`  room ${n + 1}: standing there, dead ${(w.time - t0).toFixed(0)} s after the third wave starts`);
      }
    }
    // how hard it is goes by how you're doing
    {
      const w = party(4, { startCp: WARD_CP + 1 });
      ticks(w, 0.5);
      for (let k = 0; k < 12 && w.dir.q.wave.n === 0; k++) ticks(w, 3, () => (kill(w), w.dir.q.wave.n > 0));
      assert(w.dir.heat > 1.1, `not a scratch: ${w.dir.heat}`);
      const was = w.dir.heat;
      const q = w.dir.q;
      ticks(w, 0.2);
      for (const p of w.players.values()) w.hurt(p, 1e7, 0, 0, true);
      assert(ticks(w, 8, () => w.dir.q !== q) && w.dir.heat < was, 'and if it kills you, less');
    }
    const H = HALLS[1];
    // it takes two; a third puts the first out. Both sides' right two, and the doors open; then it's in, and that's it
    const w = party(4, { startCp: WARD_CP + 5 });
    const h = w.horde;
    ticks(w, 0.5);
    const q = w.dir.q;
    const ps = [...w.players.values()];
    const press = (s, fit) => {
      const p = ps.find((o) => o.side === s);
      const b = H.buttons[s].find((k) => k.fit === fit);
      for (let t = 0; t < 0.6; t += T) {
        kill(w);
        stay(p, b.x + b.nx * 1.2, b.z + DZ + b.nz * 1.2);
        p.m.yaw = Math.atan2(b.nx, b.nz);
        for (const [id, o] of w.players) applyInput(w, id, { f: 0, s: 0, yaw: Math.atan2(b.nx, b.nz), pitch: 0, dt: T, atk: o === p && Math.floor(t * 4) % 2 === 0 });
        tickWorld(w, T);
      }
    };
    const [x1, x2] = q.sets[0].filter((c) => !(c & q.common));
    const good = q.sets[0].filter((c) => c & q.common);
    press(0, x1);
    assert(q.picks[0] === x1 && w.gates.outC === 1, 'one’s not enough');
    press(0, x2);
    assert(q.picks[0] === x1 + x2 && w.gates.outC === 0 && w.gates.outD === 1 && w.gates.outA === 1, 'any two open it');
    press(0, good[0]);
    assert.equal(q.picks[0], x2 + good[0], 'a third puts out the first');
    press(0, good[1]);
    assert.equal(q.picks[0], q.common);
    good.forEach((c) => press(1, c));
    assert(ticks(w, 3, () => q.act === 'out'));
    ps.forEach((p, n) => tank(p) && stay(p, byGlass(p.side, 1 + n), WARD.z0 + DZ - 3));
    assert(ticks(w, 15, () => q.over), 'both of them');
    assert(w.dir.lastSay.right2 && ticks(w, 25, () => w.dir.lastSay.mag6), 'and still no magnet');
    assert(ticks(w, 12, () => w.dir.stage === 'chem') && w.checkpoint === CHEM_CP, 'so on into the chemistry lab');
    ticks(w, 0.5);
    assert(w.gates.chemIn === 0 && ps.every((p) => p.side !== undefined && p.m.z < WARD.z0 + DZ), 'through the airlock, on the sides you were');
    // got one right and one wrong? Down you go; and you start again from here, not from the first room
    const v = party(4, { startCp: WARD_CP + 5 });
    ticks(v, 0.5);
    const g = v.dir.q;
    const vs = [...v.players.values()];
    const [one, bad] = [g.sets[0].find((c) => c & g.common), g.sets[0].find((c) => !(c & g.common))];
    g.picks = [one + bad, g.common];
    g.open = [true, true];
    assert(ticks(v, 3, () => g.act === 'out'));
    vs.forEach((p, n) => stay(p, byGlass(p.side, 0.8 + n), WARD.z0 + DZ - 3));
    assert(ticks(v, 12, () => g.act === 'pit'));
    assert(v.dir.lastSay.wrongB && ticks(v, Q.drop + 2, () => vs.every((p) => p.m.y < PIT.y + 0.1)), 'down');
    assert(ticks(v, Q.doom + 6, () => v.dir.q !== g));
    ticks(v, 0.5);
    assert(v.dir.q.n === 1 && v.dir.q.act === 'walk' && v.checkpoint === WARD_CP + 4 && vs.every((p) => p.m.y > UP - 0.1 && p.m.z < WARD.z0 + OFFICE_Z && p.m.z > MEET.z0 + OFFICE_Z), 'back at the start of this one');
  }

  // along the ceiling, or a wall, and down on you. You can knock it off a wall
  for (const [on, name] of [[1, 'the ceiling'], [2, 'the outside wall'], [3, 'the glass']]) {
    const w = party(2, { startCp: WARD_CP + 1 });
    const h = w.horde;
    ticks(w, 0.2);
    w.dir.q.wave.rest = 1e6;
    kill(w);
    w.dir.q.dress.flat().forEach((o) => (o.next = 0));
    const p = [...w.players.values()].find((o) => o.side === 0);
    stay(p, 9, -70 + OFFICE_Z);
    const go = () => spawnHotdog(h, INTERN, { kind: 'cling', on, x: 6, y: UP, z: -56 + OFFICE_Z, spread: 0, from: CLING.top(-56 + OFFICE_Z) - UP }, true, w.rand);
    const i = go();
    ticks(w, 0.6, () => (tank(p), stay(p, 9, -70 + OFFICE_Z), false));
    assert(h.cling[i] === on && h.y[i] > UP + 1.2 && Math.floor(packHorde(h)[6] / CLUNG) === on, `${name}: ${h.on[i]} ${h.cling[i]} ${h.y[i]} ${packHorde(h)}`);
    if (on > 1) assert(Math.abs(h.x[i] - CLING.x(5)[on - 2]) < 0.01, 'flat against it');
    assert(ticks(w, 9, () => (tank(p), stay(p, 9, -70 + OFFICE_Z), !h.cling[i] && h.state[i] !== CLIMBING && Math.abs(h.y[i] - UP) < 0.05)), 'then it lets go');
    assert(Math.abs(h.z[i] + 70 - OFFICE_Z) < 4, `by you: ${h.z[i]}`);
    const j = go();
    ticks(w, 0.3, () => (tank(p), false));
    damageHotdog(h, j, 5, h.x[j], h.z[j] + 1, 0.3, 0, w.events, p.id, 'light', w.time);
    assert(ticks(w, 1, () => (tank(p), Math.abs(h.y[j] - UP) < 1)), 'knocked down');
  }

  // your whole side goes down: you all get up together (a bot used to be left lying there)
  {
    const w = party(4, { startCp: WARD_CP + 1 });
    ticks(w, 0.3);
    w.dir.q.wave.rest = 1e6;
    const mine = [...w.players.values()].filter((p) => p.side === 0);
    Object.assign(mine[0].c, { down: 1, hp: 0 });
    ticks(w, 4);
    Object.assign(mine[1].c, { down: 1, hp: 0 });
    assert(ticks(w, 14, () => mine.every((p) => !p.c.down)), 'both');
  }

  // out of the ceiling: nobody can hit it on the way down, and it's on the floor when it lands
  {
    const w = party(2, { startCp: WARD_CP + 1 });
    const h = w.horde;
    ticks(w, 0.2);
    const i = spawnHotdog(h, INTERN, { kind: 'drop', x: 6, y: UP, z: -62 + OFFICE_Z, spread: 0, from: 3 }, true, w.rand);
    let last = 9;
    ticks(w, DROP.fall + DROP.land - 0.1, () => (assert(h.y[i] <= last + 1e-6 && h.state[i] === CLIMBING), (last = h.y[i]), false));
    assert(Math.abs(h.y[i] - UP) < 0.01);
    ticks(w, 0.3);
    assert(h.state[i] !== CLIMBING, 'and up');
  }

  // what the other side's got: Grace says, if everybody real's on one side and there are only bots on the other; and never if there's
  // somebody real on both. In all three rooms, and it goes by who's there now
  for (const [cp, name] of [[REHEARSAL_CP, 'rehearsal'], [WARD_CP + 1, 'office'], [WARD_CP + 5, 'maze']]) {
    // (who's a bot: [side, which of the two on it])
    const party_ = (...bots) => {
      const w = party(4, { startCp: cp });
      ticks(w, 0.3);
      const side = (s) => [...w.players.values()].filter((p) => p.side === s);
      for (const [s, n] of bots) side(s)[n].bot = true;
      const heard = (secs) => {
        const from = w.time;
        ticks(w, secs, () => ([...w.players.values()].forEach(tank), kill(w, (i) => w.horde.kind[i] === DRUNK), (w.dir.q.wave.rest = 1e6), false));
        return Object.entries(w.dir.lastSay).filter(([id, t]) => id.startsWith('has') && t >= from).map(([id]) => id);
      };
      return { w, side, heard, over: (s) => 'has' + w.dir.q.sets[s].reduce((a, b) => a + b, 0) };
    };
    for (const s of [0, 1]) {
      const g = party_([1 - s, 0], [1 - s, 1]);
      assert.deepEqual(g.heard(60), [g.over(1 - s)], `${name}: two of you on side ${s}, bots over there`);
      assert(LINES[g.over(1 - s)], `${name}: and there is such a line`);
      // somebody real turns up over there: not another word
      g.side(1 - s)[0].bot = false;
      ticks(g.w, 0.2);
      assert.deepEqual(g.heard(45), [], `${name}: they can tell you themselves`);
    }
    const one = party_([0, 1], [1, 0], [1, 1]);
    assert.deepEqual(one.heard(60), [one.over(1)], `${name}: on your own with bots`);
    assert.deepEqual(party_([0, 0], [1, 0]).heard(60), [], `${name}: one of you each side`);
  }

  // alone: Grace tells you what's on the other side, and yours is the only button
  {
    const s = localSession({ map: LAB, startCp: WARD_CP + 1, char: 'groom' });
    const w = s.world;
    const p = w.players.get(s.myId);
    tank(p);
    const idle = (o = {}) => s.input({ f: 0, s: 0, yaw: 0, pitch: 0, dt: T, ...o });
    for (let t = 0; t < 60; t += T) idle();
    const q = w.dir.q;
    assert(w.dir.lastSay['has' + q.sets[1 - p.side].reduce((a, b) => a + b, 0)], 'what’s over there');
    const b = BUTTONS[p.side].find((k) => k.fit === q.common);
    for (let t = 0; t < 6 && q.act === 'hunt'; t += T) kill(w), stay(p, b.x, WARD.z0 + OFFICE_Z + 1.3), idle({ atk: t % 0.5 < 0.1 });
    assert.equal(q.act, 'out');
    stay(p, DOORS[p.side], WARD.z0 + OFFICE_Z + 2);
    for (let i = 0; i < 450; i++) idle({ f: i < 150 ? 1 : 0 });
    assert(p.m.z < WARD.z0 + OFFICE_Z - 1 && p.m.z > MEET.z0 + OFFICE_Z && q.over, `in, and shut: ${p.m.z}`);
  }
}

// you, who can't die, and bots who play it properly
if (only !== 'rules') for (const n of Number(only) ? [Number(only)] : [3, 7]) {
  const s = localSession({ map: LAB, char: 'groom', seed: 3 });
  const bots = new BotTeam(s);
  for (const c of ['bestman', 'maid', 'dj', 'caterer', 'photo', 'crasher', 'manager'].slice(0, n)) bots.add(c);
  const w = s.world;
  const me = w.players.get(s.myId);
  tank(me);
  const way = [[0, -6], [0.3, -18], [6.7, -22], [6.7, -31], [DOORS[0], -35], [DOORS[0], -44]];
  let t = 0;
  let began = 0;
  let most = 0;
  const DT = 1 / 60;
  let hurt = 0;
  let seq = 0;
  let jam = 0; // (up against a pew: over it)
  let [px, pz] = [0, 0];
  let at0 = [0, 0, 0];
  let learnt = 0; // (the rehearsal)
  let first = 0; // (when the first room was done)
  for (; t < 900 && !(w.dir.q?.over && w.dir.q.n === 1); t += DT) {
    if (w.dir.q?.over && w.dir.q.n === PRACTICE) learnt ||= t;
    if (w.dir.q?.over && !w.dir.q.n) first ||= t;
    jam = Math.hypot(me.m.x - px, me.m.z - pz) < 0.01 ? jam + DT : 0;
    [px, pz] = [me.m.x, me.m.z];
    // (or getting nowhere, being jostled up against it: as bot.js)
    if (Math.hypot(me.m.x - at0[0], me.m.z - at0[1]) > 0.4) at0 = [me.m.x, me.m.z, t];
    if (t - at0[2] > 1.5) jam = Math.max(jam, 1);
    // (once you're in you go where you're meant to, and swing)
    // (and nobody's left behind: you go back for them, and help them up)
    const lost = w.dir.q && w.dir.q.act !== 'pit' && [...w.players.values()].find((p) => p !== me && p.side === me.side && p.c.down);
    const g = way.length || !w.dir.q || w.dir.q.calm ? null : lost ? [lost.m.x, UP, lost.m.z] : wardGoal(w, me, []);
    const on = g && Math.hypot(g[0] - me.m.x, g[2] - me.m.z) > 1.6 ? nextStep('me', me.m.x, me.m.y, me.m.z, ...g, w.time) : null; // (round whatever's in the way)
    const [x, z] = way[0] ?? (on ? [on.x, on.z] : g ? [g[0], g[2]] : [me.m.x, me.m.z]);
    if (way.length && Math.hypot(x - me.m.x, z - me.m.z) < 0.5) way.shift();
    // (at a button: look at it)
    const but = w.dir.q?.n !== undefined && HALLS[w.dir.q.n].buttons[me.side].find((b) => g && Math.hypot(b.x + b.nx * 0.9 - g[0], b.z + HALLS[w.dir.q.n].dz + b.nz * 0.9 - g[2]) < 0.1);
    const there = !on && Math.hypot(x - me.m.x, z - me.m.z) < (but ? 0.4 : 0.6);
    // (in the maze, or on the way back for somebody: at whoever's at you)
    let foe = null;
    if (w.dir.q?.act === 'walk' || lost) for (let i = 0; i < w.horde.used; i++) {
      const r = Math.hypot(w.horde.x[i] - me.m.x, w.horde.z[i] - me.m.z);
      if (w.horde.on[i] && !w.horde.cling[i] && r < (foe?.r ?? 2.2)) foe = { r, x: w.horde.x[i], z: w.horde.z[i] };
    }
    const yaw = foe ? Math.atan2(me.m.x - foe.x, me.m.z - foe.z) : there && but ? Math.atan2(but.nx, but.nz) : there ? (me.side ? Math.PI / 2 : -Math.PI / 2) : Math.atan2(me.m.x - x, me.m.z - z);
    s.input({ f: there || foe ? 0 : 1, s: !there && jam > 0.2 ? (Math.floor(t) % 2 ? 1 : -1) : 0, jump: !there && jam > 0.3, yaw, pitch: 0, dt: DT, use: Boolean(lost) && !foe && Math.hypot(lost.m.x - me.m.x, lost.m.z - me.m.z) < 2, atk: Boolean(g) && (!lost || foe) && (there || foe || me.m.z > WARD.z0 + HALLS[w.dir.q.n].dz + 3) && t % 0.5 < 0.1 }); // (not at a button on the way to another)
    if (me.c.maxHp < 1e6) tank(me); // (you still can't die, after a restart)
    bots.step(DT);
    if (!began && w.dir.stage === 'ward') began = t;
    most = Math.max(most, w.horde.alive);
    for (const e of w.log) if (e.seq > seq) {
      seq = e.seq;
      if (began && e.k === 'hurt' && e.p !== s.myId) hurt += e.dmg ?? 0;
    }
  }
  const q = w.dir.q;
  const down = [...w.players.values()].reduce((a, p) => a + (p.downs ?? 0), 0);
  console.log(`${n + 1} of you: in after ${began.toFixed(0)} s, rehearsed in ${(learnt - began).toFixed(0)}, the first room done ${(first - learnt).toFixed(0)} s after, and the second room ${(t - first).toFixed(0)} s after that; ${w.kills} killed, the bots took ${Math.round(hurt / ((t - began) / 60) / n)} each a minute, ${down} went down, ${most} about at most; sides ${[...w.players.values()].map((p) => p.side).join('')}`);
  assert(q?.over, 'the bots can do it');
}
console.log('ok');
