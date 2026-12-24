// Level 2's Quarantine (js/ward.js), with no browser: the doors that shut on half
// of you, the glass, who to save, and how it goes wrong, somebody
// down, starting again, and all of it on your own and with bots. node scripts/test-ward.mjs [rules | bots | how many bots]
import assert from 'node:assert';
import { BUTTONS, DOORS, costumeOf, GRIDS, LAB, LOCK, MEET, QUARANTINE as Q, UP, WARD, WARD_CP, sideOf } from '../js/level2.js';
import { addPlayer, applyInput, createWorld, localSession, tickWorld, worldEntities } from '../js/sim.js';
import { HUMAN, INTERN, damageHotdog, spawnHotdog } from '../js/horde.js';
import { wardGoal } from '../js/ward.js';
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
    for (const id of ['lab1', 'lab2', 'lab3', 'lab4', 'lab5', 'lab6', 'lab7', 'lab8', 'lab9']) w.dir.told.add(id);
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

  // the room itself, four of you
  {
    const w = party(4, { startCp: WARD_CP });
    const h = w.horde;
    ticks(w, 0.5);
    const q = w.dir.q;
    assert.equal(w.dir.stage, 'ward');
    // the ceremony: they're all in their places with their backs to you, and stay like that while he talks
    for (const s of [0, 1]) assert.equal(of(w, INTERN, s), Q.start(2), 'the guests');
    const total = Q.halls[0](2) * 2;
    const at = (i) => [h.x[i], h.z[i]];
    const were = Array.from({ length: h.used }, (_, i) => at(i));
    let long = 0;
    assert(ticks(w, 40, () => ((long += T), !q.calm)), 'he finishes');
    console.log(`he talks for ${long.toFixed(0)} s`);
    assert(long < 10 && w.dir.told.has('ward7'));
    were.forEach(([x, z], i) => assert(Math.hypot(h.x[i] - x, h.z[i] - z) < 0.3 && h.yaw[i] === 0, 'not one of them moves'));
    ticks(w, 1);
    assert(q.asleep[0] && q.asleep[1]);
    assert.equal(q.left, total);
    // hit one, and that side turns round; the other side's take a bit longer
    const one = were.findIndex((_, i) => h.on[i] && sideOf(h.x[i]) === 0);
    damageHotdog(h, one, 1, 0, 0, 0, 0, w.events, 'p0', 'light', w.time);
    ticks(w, 0.1);
    assert.deepEqual(q.asleep, [false, true]);
    for (const p of w.players.values()) Object.assign(p.m, { x: DOORS[p.side] + (/[23]/.test(p.id) ? (p.side ? 2.2 : -2.2) : 0), z: -48 });
    assert(ticks(w, Q.wake + 2, () => !q.asleep[1]), 'then the rest');
    ticks(w, 12, () => {
      for (const p of w.players.values()) assert.equal(sideOf(p.m.x), p.side);
      return false;
    });
    for (const p of w.players.values()) assert(p.c.hp < 1e6, 'everybody’s been hit');
    // everyone down: the same room, and whoever's dead stays dead
    const clear = (some = 1) => { for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] !== HUMAN && i % some === 0) damageHotdog(h, i, 1e6, 0, 0, 0, 0, w.events, null, 'door', w.time); };
    clear(2);
    ticks(w, 0.1);
    const left = q.left;
    assert(left < total && w.gates.hallA === 1, `${left} to go, and the door's shut`);
    for (const o of w.players.values()) Object.assign(o.c, { down: 1, hp: 0 });
    ticks(w, 4);
    assert.equal(w.dir.stage, 'ward');
    assert(w.dir.q !== q && !w.dir.q.calm && w.dir.q.room === 0, 'the ceremony again, and no speech');
    assert(w.dir.q.left <= left && w.dir.q.left > 0);
    for (const o of w.players.values()) tank(o);
    // one knocked through the shut door comes back; so does one nobody can get at
    {
      const q = w.dir.q;
      q.asleep = [false, false];
      q.pool = 0;
      clear();
      const i = spawnHotdog(h, INTERN, { kind: 'walk', x: 6.4, y: UP, z: -60, spread: 0 }, true, w.rand);
      h.z[i] = -70.5;
      ticks(w, T * 2);
      assert(h.z[i] > -70, 'back in the room');
      let far = 0;
      ticks(w, Q.lost + 1, () => {
        if (far < Q.lost - 0.1) h.x[i] = 12.8, h.z[i] = -47;
        far = Math.max(far, q.dry);
        for (const p of w.players.values()) Object.assign(p.m, { x: DOORS[p.side], z: -44 });
        return h.x[i] < 5;
      });
      assert(h.x[i] < 5, 'out of a cage again');
      q.pool = 4;
    }
    // kill them all, and it's the reception, and then the steriliser
    for (const room of [1, 2]) {
      w.dir.q.asleep = [false, false];
      assert(ticks(w, 60, () => (clear(), w.dir.q.room === room)), 'the next room');
      ticks(w, 0.2);
      assert.equal(w.gates[['hallA', 'hallB'][room - 1]], 0, 'its door opens');
      assert.equal(w.gates.labOut, 1);
      if (room === 1) for (const s of [0, 1]) assert.equal(of(w, INTERN, s), Q.start(2), 'dancing');
    }
    assert(!w.dir.q.begun && h.alive === 0, 'nothing in there till you are');
  }

  // the steriliser, four of you
  {
    const w = party(4, { startCp: WARD_CP + 2 });
    const h = w.horde;
    ticks(w, 0.5);
    const q = w.dir.q;
    assert.equal(q.room, 2);
    for (const p of w.players.values()) p.m.z = -98;
    // everybody's in there in costume, not moving, till it's been explained
    ticks(w, 2);
    const wipe = (s) => { for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] !== HUMAN && (s === undefined || sideOf(h.x[i]) === s)) damageHotdog(h, i, 1e6, 0, 0, 0, 0, w.events, null, 'door', w.time); };
    const lines = () => w.log.filter((e) => e.k === 'say').map((e) => e.id + (e.side ?? ''));
    for (const s of [0, 1]) {
      assert(of(w, INTERN, s) > 8, 'a crowd');
      assert.equal(of(w, HUMAN, s), 1, 'and one to save');
    }
    assert.notEqual(q.want[0], q.want[1]);
    for (let id = 0; id < 300; id++) assert.notEqual(costumeOf(id, q.want[0]), q.want[0], 'nobody else is dressed like it');
    const at = Array.from(h.x);
    assert(ticks(w, 40, () => !q.asleep[0] || (assert(h.x.every((x, i) => Math.abs(x - at[i]) < 0.4)), false)), 'they stand there till Grace is done');
    assert(['hall2', 'ward6', 'ward8'].every((id) => lines().includes(id)), 'why, and how');
    // both sides at once, then; and the one to save never hurts anybody
    const [a, b] = [0, 1].map((s) => [...w.players.values()].find((p) => p.side === s));
    const others = [...w.players.values()].filter((p) => p !== a && p !== b);
    const stay = (p, x, z, yaw = 0) => Object.assign(p.m, { x, y: UP, z, vx: 0, vz: 0, yaw });
    const clear = () => wipe();
    q.pools = [0, 0];
    clear();
    ticks(w, 0.1);
    for (const p of w.players.values()) tank(p);
    ticks(w, 12);
    assert.equal(h.alive, 2);
    assert(Math.min(...[a, b].map((p) => Math.hypot(h.x[slot(h, q.human[p.side])] - p.m.x, h.z[slot(h, q.human[p.side])] - p.m.z))) < 3, 'it comes after you');
    for (const p of w.players.values()) assert.equal(p.c.hp, 1e6, 'and can’t bring itself to hurt you');
    // it can be killed, but not easily, and it gets over it
    const one = () => slot(h, q.human[1]);
    assert.equal(h.hp[one()], Q.tough(2));
    damageHotdog(h, one(), 100, 0, 0, 0, 0, w.events, 'p1', 'heavy', w.time);
    assert.equal(h.hp[one()], Q.tough(2) - 100);
    ticks(w, Q.heal + 0.5);
    assert.equal(h.hp[one()], Q.tough(2), 'all better');
    // p at their button, hitting it; the one the other side's saving is put where we say
    const G = GRIDS[1];
    const press = (p, where, secs, more) => {
      const s = p.side;
      for (let t = 0; t < secs; t += T) {
        others.forEach((o) => stay(o, DOORS[o.side], -98));
        stay(p, BUTTONS[s].x + (s ? 1 : -1), BUTTONS[s].z);
        const i = slot(h, q.human[1 - s]);
        if (i >= 0) [h.x[i], h.z[i]] = where;
        more?.();
        const yaw = s ? Math.PI / 2 : -Math.PI / 2;
        for (const id of w.players.keys()) applyInput(w, id, { f: 0, s: 0, yaw: id === p.id ? yaw : 0, pitch: 0, dt: T, atk: id === p.id && Math.floor(t * 4) % 2 === 0 });
        tickWorld(w, T);
      }
    };
    press(a, [25, -100], 1.5, () => stay(b, 16, -98));
    assert.deepEqual(q.saved, [0, 0]);
    assert.equal(q.charge[1], 1, 'it doesn’t go off for nothing');
    // with another of them on there too: a FAIL. Both dead, nobody saved, and there's another to save in a bit
    const extra = spawnHotdog(h, INTERN, { kind: 'walk', x: G.x + 1, y: UP, z: G.z, spread: 0 }, true, w.rand);
    const was = q.human[1];
    press(a, [G.x, G.z], 1.2, () => (stay(b, 16, -98), h.on[extra] && ([h.x[extra], h.z[extra]] = [G.x + 1, G.z])));
    assert.deepEqual(q.saved, [0, 0], 'it doesn’t count');
    assert(slot(h, was) < 0 && lines().includes('lost2'), 'and it’s dead');
    assert(!lines().includes('lost11'), 'told off once');
    assert(ticks(w, Q.again + 2, () => q.human[1]), 'another');
    assert(q.lefts[1] > 0, 'and more of the rest with it');
    // kill it and it's the same
    damageHotdog(h, one(), 1e6, 0, 0, 0, 0, w.events, 'p1', 'light', w.time);
    ticks(w, 0.1);
    assert(lines().includes('lost11'));
    assert.deepEqual(q.saved, [0, 0]);
    assert(ticks(w, Q.again + 2, () => (q.pools = [0, 0], clear(), q.human[1])));
    ticks(w, 0.1);
    // on its own: saved. And whoever's stood by it goes up in the air
    let up = 0;
    press(a, [25, -100], Q.charge, () => stay(b, 16, -98));
    stay(b, G.x + 1.5, G.z);
    const hp = b.c.hp;
    press(a, [G.x, G.z], 1.6, () => (up = Math.max(up, b.m.y)));
    assert.deepEqual(q.saved, [0, 1], 'saved');
    assert(up > UP + 1.5, `sent flying: ${up}`);
    assert(b.c.hp < hp && b.c.hp > hp - 60, 'and singed');
    assert.equal(of(w, HUMAN, 1), 0);
    assert.equal(q.round, 0, 'the other side’s still at it');
    assert(q.human[0]);
    q.saved[0] = 1;
    h.on.fill(0);
    h.alive = 0;
    q.human[0] = 0;
    ticks(w, 0.1);
    assert.equal(q.round, 1, 'then the next, together');
    assert(q.lefts[0] && q.lefts[1]);
    // somebody down gets up on their own side; somebody late goes to the smaller side
    b.c.down = 14.9;
    b.c.hp = 0;
    ticks(w, 0.5);
    assert(!b.c.down && sideOf(b.m.x) === b.side && b.m.z > -96, 'back by the door');
    others.find((o) => o.side === 1).side = 0;
    addPlayer(w, 'late');
    ticks(w, 0.2);
    assert.equal(w.players.get('late').side, 1);
    assert.equal(sideOf(w.players.get('late').m.x), 1);
    // everyone down: again, with what's burst still burst, and no speech
    for (const o of w.players.values()) Object.assign(o.c, { down: 1, hp: 0 });
    ticks(w, 4);
    assert.equal(w.dir.stage, 'ward');
    const r = w.dir.q;
    assert(r !== q);
    assert.deepEqual(r.saved, [1, 1]);
    assert(!r.calm && r.room === 2);
    // what the screens are told; and done, when both sides are
    const d = worldEntities(w)['d:0'];
    assert.deepEqual([d.q.b, d.q.o], [[1, 1], 0]);
    r.saved[0] = Q.rounds;
    for (const p of w.players.values()) p.m.z = -98;
    ticks(w, 1);
    assert(!r.over, 'the others still need you');
    r.saved[1] = Q.rounds;
    ticks(w, 1);
    assert(r.over && h.alive === 0 && w.gates.labOut === 0);
  }

  // alone: there's nobody over there to press it, so it goes by itself
  {
    const s = localSession({ map: LAB, startCp: WARD_CP + 2, char: 'groom' });
    const w = s.world;
    const p = w.players.get(s.myId);
    const h = w.horde;
    const idle = { f: 0, s: 0, yaw: 0, pitch: 0, dt: T };
    tank(p);
    let t = 0;
    for (; t < 160 && !w.dir.q?.over; t += T) {
      const q = w.dir.q;
      if (q && !q.asleep[p.side]) for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === INTERN) damageHotdog(h, i, 1e6, 0, 0, 0, 0, w.events, null, 'door', w.time);
      if (t > 0.3 && t < 0.4) p.m.z = -98;
      const i = q && !q.asleep[p.side] ? slot(h, q.human[p.side]) : -1;
      if (i >= 0) [h.x[i], h.z[i]] = [GRIDS[p.side].x, GRIDS[p.side].z];
      s.input(idle);
    }
    assert(w.dir.q.over, 'alone, with it on the grid');
    // (walk it: out of the ward and into the room beyond)
    Object.assign(p.m, { x: DOORS[p.side], y: UP, z: WARD.z0 + 3 });
    for (let i = 0; i < 150; i++) s.input({ ...idle, f: 1 });
    assert(p.m.z < WARD.z0 - 1 && p.m.z > MEET.z0, `out the far end: ${p.m.z}`);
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
    const yaw = there ? (me.side ? Math.PI / 2 : -Math.PI / 2) : Math.atan2(me.m.x - x, me.m.z - z);
    s.input({ f: there ? 0 : 1, s: 0, jump: !there && jam > 0.3, yaw, pitch: 0, dt: DT, atk: Boolean(g) && t % 0.5 < 0.1 });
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
  console.log(`${n + 1} of you: in after ${began.toFixed(0)} s, done ${(t - began).toFixed(0)} s later (saved ${q?.saved}); ${w.kills} killed, the bots took ${Math.round(hurt / ((t - began) / 60) / n)} each a minute, ${down} went down, ${most} about at most; sides ${[...w.players.values()].map((p) => p.side).join('')}`);
  assert(q?.over, 'the bots can do it');
}
console.log('ok');
