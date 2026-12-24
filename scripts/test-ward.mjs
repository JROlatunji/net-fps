// Level 2's Quarantine (js/ward.js), with no browser: the doors that shut on half
// of you, the glass, the ones in costume and the button that fries them, somebody
// down, starting again, and all of it on your own and with bots. node scripts/test-ward.mjs [rules | bots | how many bots]
import assert from 'node:assert';
import { BUTTONS, DOORS, GRIDS, LAB, LOCK, MEET, QUARANTINE as Q, UP, WARD, WARD_CP, sideOf } from '../js/level2.js';
import { addPlayer, applyInput, createWorld, localSession, tickWorld, worldEntities } from '../js/sim.js';
import { DRESSED, INTERN, damageHotdog, spawnHotdog } from '../js/horde.js';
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
    const clear = (some = 1) => { for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] !== DRESSED && i % some === 0) damageHotdog(h, i, 1e6, 0, 0, 0, 0, w.events, null, 'door', w.time); };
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
    // a fight first: a crowd of them, and none in costume
    const wipe = () => { for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] !== DRESSED) damageHotdog(h, i, 1e6, 0, 0, 0, 0, w.events, null, 'door', w.time); };
    ticks(w, 2);
    assert.equal(q.phase, 'fight');
    assert(h.alive > 10 && of(w, DRESSED, 0) + of(w, DRESSED, 1) === 0);
    assert.equal(worldEntities(w)['d:0'].q.t, -1);
    // all dead: then it's one side's turn, and only theirs
    const fight = () => assert(ticks(w, 40, () => (wipe(), q.phase === 'turn')), 'quiet');
    fight();
    const first = q.turn;
    assert.equal(first, 0);
    const lines = () => w.log.filter((e) => e.k === 'say').map((e) => e.id + e.side);
    assert(ticks(w, 20, () => q.want[0]), 'the ones in costume');
    assert(lines().includes('turn11') && lines().includes('turn20'), 'each side’s told its half');
    assert.equal(of(w, DRESSED, 0), Q.dressed[0]);
    assert.equal(new Set(q.dressed[0].map((o) => o.fit)).size, Q.dressed[0], 'no two dressed the same');
    assert(q.dressed[0].some((o) => o.fit === q.want[0]));
    assert.equal(h.alive, Q.dressed[0], 'and nothing else at all');
    // the other side can stand about all day
    const safe = [...w.players.values()].filter((p) => p.side === 1);
    safe.forEach((p) => tank(p));
    ticks(w, 10);
    for (const p of safe) assert.equal(p.c.hp, 1e6, 'safe');
    // (side 0's done: side 1's turn, which is the one we play)
    q.burst[0] = 1;
    for (const o of q.dressed[0]) damageHotdog(h, slot(h, o.id), 1e6, 0, 0, 0, 0, w.events, null, 'zap', w.time);
    q.dressed[0] = [];
    q.want[0] = 0;
    assert(ticks(w, 25, () => q.turn === 1 && q.want[1]), 'then the other side’s');
    const [a, b] = [0, 1].map((s) => [...w.players.values()].find((p) => p.side === s));
    // a lot tougher than a plain one, but not for ever: beat the wrong one to death and it stays dead
    const big = (s, right = true) => q.dressed[s].find((o) => (o.fit === q.want[s]) === right)?.id;
    assert.equal(h.hp[slot(h, big(1))], Q.tough(2));
    assert(Q.tough(1) > 12 * 50);
    assert(!damageHotdog(h, slot(h, big(1)), 100, 0, 0, 0, 0, w.events, 'p1', 'heavy', w.time));
    assert.equal(h.hp[slot(h, big(1))], Q.tough(2) - 100, 'hurt');
    // swinging at your button does nothing while there's nothing on their grid
    const stay = (p, x, z, yaw = 0) => Object.assign(p.m, { x, y: UP, z, vx: 0, vz: 0, yaw });
    const clear = () => { for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] !== DRESSED) damageHotdog(h, i, 1e6, 0, 0, 0, 0, w.events, null, 'door', w.time); };
    const others = [...w.players.values()].filter((p) => p !== a && p !== b);
    let wrong = false; // (which of theirs is put where we say: the rest are kept out of it)
    const press = (p, where, secs, more) => {
      const s = p.side;
      for (let t = 0; t < secs; t += T) {
        others.forEach((o) => stay(o, DOORS[o.side], -98));
        stay(p, BUTTONS[s].x + (s ? 1 : -1), BUTTONS[s].z);
        clear();
        for (const o of q.dressed[1 - s]) {
          const i = slot(h, o.id);
          if (i >= 0) [h.x[i], h.z[i]] = (o.fit === q.want[1 - s]) !== wrong ? where : [s ? 1 : 26, -127];
        }
        more?.();
        const yaw = s ? Math.PI / 2 : -Math.PI / 2;
        for (const id of w.players.keys()) applyInput(w, id, { f: 0, s: 0, yaw: id === p.id ? yaw : 0, pitch: 0, dt: T, atk: id === p.id && Math.floor(t * 4) % 2 === 0 });
        tickWorld(w, T);
      }
    };
    const G = GRIDS[1];
    q.charge = [1, 1];
    press(a, [25, -100], 1.5, () => stay(b, 16, -98));
    assert.deepEqual(q.burst, [1, 0]);
    assert.equal(q.charge[1], 1, 'it doesn’t go off for nothing');
    // the wrong one: up it goes, but it doesn't count. And it stays dead
    wrong = true;
    press(a, [G.x, G.z], 1.6, () => stay(b, 16, -98));
    assert.deepEqual(q.burst, [1, 0]);
    assert(q.dressed[1].length < Q.dressed[0] && q.want[1], 'only the wrong one went');
    wrong = false;
    press(a, [25, -100], Q.charge + 0.5, () => stay(b, 16, -98));
    assert.equal(q.dressed[1].length, Q.dressed[0] - 1, 'still dead');
    // it's on the grid: the button, from the other side, fries it. And whoever's stood by it goes up in the air
    let up = 0;
    const was = b.c.hp;
    stay(b, G.x + 1.5, G.z);
    press(a, [G.x, G.z], 1.6, () => (up = Math.max(up, b.m.y)));
    assert.deepEqual(q.burst, [1, 1], 'burst');
    assert(up > UP + 1.5, `sent flying: ${up}`);
    assert(b.c.hp < was && b.c.hp > was - 60, 'and singed');
    assert.equal(of(w, DRESSED, 1), 0, 'and the ones it came with');
    ticks(w, 0.1);

    assert.equal(q.round, 1, 'both have had a turn: the next round');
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
    assert.deepEqual(r.burst, [1, 1]);
    assert(!r.calm && r.room === 2);
    // beating the right one to death does the job too
    {
      for (const p of w.players.values()) p.m.z = -98;
      assert(ticks(w, 60, () => (clear(), r.phase === 'turn' && r.want[r.turn])), 'another turn');
      const s = r.turn;
      damageHotdog(h, slot(h, r.dressed[s].find((o) => o.fit === r.want[s]).id), 1e6, 0, 0, 0, 0, w.events, 'p0', 'light', w.time);
      ticks(w, T * 2);
      assert.equal(r.burst[s], 2, 'counts');
      assert.equal(of(w, DRESSED, s), 0);
      r.burst = [1, 1];
      r.round = -1;
      r.phase = 'fight';
    }
    // what the screens are told; and done, when both sides are
    const d = worldEntities(w)['d:0'];
    assert.deepEqual([d.q.b, d.q.o], [[1, 1], 0]);
    r.burst[0] = Q.bursts;
    for (const p of w.players.values()) p.m.z = -98;
    ticks(w, 1);
    assert(!r.over, 'the others still need you');
    r.burst[1] = Q.bursts;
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
      if (w.dir.q?.phase === 'fight') for (let i = 0; i < h.used; i++) if (h.on[i]) damageHotdog(h, i, 1e6, 0, 0, 0, 0, w.events, null, 'door', w.time);
      if (t > 0.3 && t < 0.4) p.m.z = -98;
      const i = w.dir.q ? slot(h, w.dir.q.dressed[p.side ?? 0][0]?.id) : -1;
      assert((w.dir.q?.dressed[p.side ?? 0].length ?? 0) <= 1, 'one at a time, with nobody to shout which');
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
  console.log(`${n + 1} of you: in after ${began.toFixed(0)} s, done ${(t - began).toFixed(0)} s later (bursts ${q?.burst}); ${w.kills} killed, the bots took ${Math.round(hurt / ((t - began) / 60) / n)} each a minute, ${down} went down, ${most} about at most; sides ${[...w.players.values()].map((p) => p.side).join('')}`);
  assert(q?.over, 'the bots can do it');
}
console.log('ok');
