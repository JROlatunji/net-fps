// Level 2's first encounter (js/ward.js), with no browser: the doors that shut on half of you, the guests and who's in
// what, the buttons, the airlock that waits for everybody, the floor, being down, and all of it on your own and with
// bots. node scripts/test-ward.mjs [rules | bots | how many bots]
import assert from 'node:assert';
import { BUTTONS, COSTUMES, DOORS, LAB, LOCK, MACHINES, MEET, PIT, PLAYTEST_HATS, QUARANTINE as Q, TURN, UP, WARD, WARD_CP, byGlass, sideOf } from '../js/level2.js';
import { addPlayer, applyInput, createWorld, localSession, tickWorld, worldEntities } from '../js/sim.js';
import { CLIMBING, DRESSED, DROP, INTERN, damageHotdog, spawnHotdog } from '../js/horde.js';
import { facing, wardGoal } from '../js/ward.js';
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
    assert.equal(w.checkpoint, WARD_CP);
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
    // the three in costume turn up, on each side; kill one and there's another in the same thing
    const out = () => q.dress.map((d) => d.map((o) => slot(h, o.id) >= 0));
    assert(ticks(w, 30, () => out().flat().every(Boolean)), 'all six');
    for (const s of [0, 1]) for (const o of q.dress[s]) assert(sideOf(h.x[slot(h, o.id)]) === s && h.kind[slot(h, o.id)] === DRESSED);
    const o = q.dress[0][1];
    const was = o.id;
    damageHotdog(h, slot(h, o.id), 1e6, 0, 0, 0, 0, w.events, 'p0', 'light', w.time);
    ticks(w, 1);
    assert(!o.id, 'gone');
    assert(ticks(w, Q.back + 2, () => o.id && o.id !== was), 'and another');
    // it never lets up, however many you kill
    ticks(w, 20, () => (kill(w, (i) => i % 3), false));
    ticks(w, Q.most + 1);
    assert(of(w, INTERN, 0) >= Q.hunt(2) - 1 && of(w, INTERN, 1) >= Q.hunt(2) - 1, 'still coming');
    // down, with a mate standing: they get you up or nobody does. With nobody: you do, in the end
    const ps = [...w.players.values()];
    const [a, a2] = ps.filter((p) => p.side === 0);
    Object.assign(a.c, { down: 1, hp: 0 });
    ticks(w, 17, () => (tank(a2), stay(a2, 3, -48), false));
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
        kill(w, (i) => h.kind[i] === DRESSED && Math.abs(h.z[i] - b.z) > 5);
        stay(p, b.x, WARD.z0 + 1.4);
        for (const [id, o2] of w.players) applyInput(w, id, { f: 0, s: 0, yaw: 0, pitch: 0, dt: T, atk: o2 === p && Math.floor(t * 4) % 2 === 0 });
        tickWorld(w, T);
      }
    };
    const b1 = ps.find((p) => p.side === 1);
    assert.equal(facing({ x: BUTTONS[0][2].x, y: UP, z: WARD.z0 + 1.4, yaw: 0 }, 0), COSTUMES[2]);
    const wrong = q.sets[0].find((c) => c !== q.common);
    hit(a, wrong);
    assert.deepEqual(q.picks, [wrong, 0]);
    assert(w.gates.outA === 0 && w.gates.outB === 1, 'any button opens your door, the wrong one too, and only yours');
    assert(w.dir.lastSay.open1, 'quick, in');
    Object.assign(a2.c, { down: 1, hp: 0 });
    assert(ticks(w, 15, () => (tank(a), (a2.c.down = Math.min(a2.c.down, 5)), stay(a, 5, -48), stay(a2, 3, -52), w.dir.lastSay.fetch1)), 'it won’t shut on somebody down');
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
    stay(a, byGlass(0, 1), WARD.z0 - 3);
    for (let t = 0; t < 2; t += T) {
      for (const [id, o2] of w.players) applyInput(w, id, { f: o2 === a ? 1 : 0, s: 0, yaw: -Math.PI / 2, pitch: 0, dt: T, jump: o2 === a });
      tickWorld(w, T);
    }
    assert(sideOf(a.m.x) === 0 && a.m.x > byGlass(0, 0.7), `up against it: ${a.m.x}`);
    ps.forEach((p, n) => tank(p) && stay(p, byGlass(p.side, 1 + n), WARD.z0 - 3));
    stay(a2, 3, -52);
    ticks(w, 3, () => (kill(w), false));
    assert(q.act === 'out', 'one still out there');
    assert(ticks(w, 25, () => (kill(w), stay(a2, 3, -52), w.dir.lastSay.stay1)), 'she says so');
    stay(a2, 12, WARD.z0 - 3);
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
    ticks(w, 25);
    const end = ['in1', 'mag1', 'mag2', 'mag3'].map((id) => w.dir.lastSay[id]);
    assert(end.every((t, n) => t && (!n || t > end[n - 1])), 'no magnet, so further in');
    const d = worldEntities(w)['d:0'].q;
    assert.equal(d.o, 1);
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
      stay(p, b.x, WARD.z0 + 1.4);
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
    ps.forEach((p) => stay(p, byGlass(p.side, 3), -60));
    q.picks = [q.common, q.sets[1].find((c) => c !== q.common)]; // (one right and one wrong is wrong)
    q.open = [true, true];
    assert(ticks(w, 3, () => q.act === 'out'), 'the doors are open all the same');
    ps.forEach((p, n) => stay(p, byGlass(p.side, 0.8 + n), WARD.z0 - 3));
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

  // out of the ceiling: nobody can hit it on the way down, and it's on the floor when it lands
  {
    const w = party(2, { startCp: WARD_CP + 1 });
    const h = w.horde;
    ticks(w, 0.2);
    const i = spawnHotdog(h, INTERN, { kind: 'drop', x: 6, y: UP, z: -62, spread: 0, from: 3 }, true, w.rand);
    let last = 9;
    ticks(w, DROP.fall + DROP.land - 0.1, () => (assert(h.y[i] <= last + 1e-6 && h.state[i] === CLIMBING), (last = h.y[i]), false));
    assert(Math.abs(h.y[i] - UP) < 0.01);
    ticks(w, 0.3);
    assert(h.state[i] !== CLIMBING, 'and up');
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
    for (let t = 0; t < 6 && q.act === 'hunt'; t += T) kill(w), stay(p, b.x, WARD.z0 + 1.3), idle({ atk: t % 0.5 < 0.1 });
    assert.equal(q.act, 'out');
    assert(PLAYTEST_HATS, 'the hats are said only while the Groom’s play testing: with it off, take the has* check above out too');
    console.log('TEMPORARY: Grace is giving away the other side’s hats (PLAYTEST_HATS in js/level2.js). Take it out before the party');
    stay(p, DOORS[p.side], WARD.z0 + 2);
    for (let i = 0; i < 450; i++) idle({ f: i < 150 ? 1 : 0 });
    assert(p.m.z < WARD.z0 - 1 && p.m.z > MEET.z0 && q.over, `in, and shut: ${p.m.z}`);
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
  for (; t < 420 && !w.dir.q?.over; t += DT) {
    jam = Math.hypot(me.m.x - px, me.m.z - pz) < 0.01 ? jam + DT : 0;
    [px, pz] = [me.m.x, me.m.z];
    // (once you're in you go where you're meant to, and swing)
    const g = way.length || !w.dir.q || w.dir.q.calm ? null : wardGoal(w, me, []);
    const [x, z] = way[0] ?? (g ? [g[0], g[2]] : [me.m.x, me.m.z]);
    if (way.length && Math.hypot(x - me.m.x, z - me.m.z) < 0.5) way.shift();
    const there = Math.hypot(x - me.m.x, z - me.m.z) < 0.6;
    // (at the button: look at it)
    const yaw = there && z < WARD.z0 + 1.5 && z > WARD.z0 ? 0 : there ? (me.side ? Math.PI / 2 : -Math.PI / 2) : Math.atan2(me.m.x - x, me.m.z - z);
    s.input({ f: there ? 0 : 1, s: 0, jump: !there && jam > 0.3, yaw, pitch: 0, dt: DT, atk: Boolean(g) && (there || me.m.z > WARD.z0 + 3) && t % 0.5 < 0.1 }); // (not at a button on the way to another)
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
  console.log(`${n + 1} of you: in after ${began.toFixed(0)} s, done ${(t - began).toFixed(0)} s later; ${w.kills} killed, the bots took ${Math.round(hurt / ((t - began) / 60) / n)} each a minute, ${down} went down, ${most} about at most; sides ${[...w.players.values()].map((p) => p.side).join('')}`);
  assert(q?.over, 'the bots can do it');
}
console.log('ok');
