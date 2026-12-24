// Level 2's Quarantine (js/ward.js), with no browser: the lists, the doors that
// shut on half of you, the glass, three goes on your own and with bots, the
// wrong one, somebody down, and starting again. node scripts/test-ward.mjs [rules | bots | how many bots]
import assert from 'node:assert';
import { DOORS, GLASS, LAB, LOCK, MEET, QUARANTINE as Q, UP, WARD, WARD_CP, sideOf } from '../js/level2.js';
import { addPlayer, applyInput, createWorld, localSession, tickWorld, worldEntities } from '../js/sim.js';
import { DRESSED, INTERN, damageHotdog } from '../js/horde.js';
import { guests } from '../js/ward.js';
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
  // the lists: three to find, each different, and nobody else in the ward dressed the same
  let a = 1;
  const rand = () => ((a = (a * 16807) % 2147483647) / 2147483647);
  for (let n = 0; n < 3000; n++) {
    const go = n % 3;
    const { want, all } = guests(go, rand);
    assert.equal(all.length, Q.dressed[go]);
    assert.equal(new Set(want).size, Q.faces);
    for (const f of want) {
      assert.equal(all.filter((x) => x === f).length, 1, 'only one like it');
      assert.equal([1, 2, 4, 8].filter((b) => f & b).length + [16, 32].filter((b) => f & b).length, go === 2 ? 2 : 1);
    }
  }

  // the way in: everybody in, and even, or the front doors stay open and the inner ones shut
  {
    const w = party(5);
    ticks(w, 0.1);
    w.dir.loose = true;
    w.horde.on.fill(0);
    w.horde.alive = 0;
    w.dir.met = true;
    for (const id of ['lab1', 'lab2']) w.dir.told.add(id);
    ticks(w, 0.2);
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
    assert(ticks(w, 40, () => {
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
    for (const s of [0, 1]) {
      assert.equal(of(w, DRESSED, s), Q.dressed[0]);
      assert.equal(of(w, INTERN, s), Q.plain(2));
    }
    // while Dr Quench talks: nobody comes for you, though they're all on the move
    const from = new Map([...q.who.keys()].map((id) => [id, [h.x[slot(h, id)], h.z[slot(h, id)]]]));
    let long = 0;
    assert(ticks(w, 40, () => {
      long += T;
      if (q.calm) for (let i = 0; i < h.used; i++) if (h.on[i]) assert(![3, 4].includes(h.state[i]), 'nobody swings');
      return !q.calm;
    }), 'he finishes');
    console.log(`he talks for ${long.toFixed(0)} s`);
    assert(long < 22);
    assert(w.dir.told.has('ward7'));
    let moved = 0;
    for (const [id, [x, z]] of from) moved += Math.hypot(h.x[slot(h, id)] - x, h.z[slot(h, id)] - z) > 3 ? 1 : 0;
    assert(moved >= 6, `the dressed-up ones walk about: ${moved} of ${from.size}`);
    // a while of it: the glass holds, they all stay in, and the dressed-up ones never touch you
    let packed = 0;
    let looks = 0;
    ticks(w, 25, () => {
      for (const [id, o] of q.who) {
        const i = slot(h, id);
        assert(i >= 0);
        assert.equal(sideOf(h.x[i]), o.side, 'on its own side');
        assert(h.z[i] < WARD.z1 && h.z[i] > WARD.z0 && h.x[i] > WARD.x[o.side][0] && h.x[i] < WARD.x[o.side][1], 'in the ward');
        assert([1, 5].includes(h.state[i]), 'never attacks');
        looks++;
        for (let k = 0; k < h.used; k++) if (h.on[k] && h.lead[k] === id && Math.hypot(h.x[k] - h.x[i], h.z[k] - h.z[i]) < 4.5) packed++;
      }
      for (const p of w.players.values()) assert.equal(sideOf(p.m.x), p.side);
      return false;
    });
    console.log(`about ${(packed / looks).toFixed(1)} plain ones round each dressed-up one`);
    assert(packed / looks > 1, 'in packs');
    for (const s of [0, 1]) assert([...w.players.values()].some((p) => p.side === s && p.c.hp < 1e6), 'the plain ones come for you, on both sides');
    // the wrong one: nothing worse than your time wasted, and it's back up in a bit. And it takes meaning it
    const wrong = [...q.who].find(([, o]) => o.n < 0 && o.side === 0)[0];
    const before = of(w, INTERN, 0);
    damageHotdog(h, slot(h, wrong), 1e6, 0, 0, 0, 0, w.events, 'p0', 'light', w.time);
    ticks(w, T);
    assert(of(w, INTERN, 0) <= before + 1, 'no more of them for it');
    assert.equal(q.got[0], 0);
    assert.equal(of(w, DRESSED, 0), Q.dressed[0] - 1);
    ticks(w, Q.back + 0.3);
    assert.equal(of(w, DRESSED, 0), Q.dressed[0], 'back up');
    {
      const p = w.players.get('p0');
      const one = slot(h, [...q.who].find(([, o]) => o.side === 0)[0]);
      const swing = (off) => {
        h.hp[one] = 150;
        for (let i = 0; i < h.used; i++) if (i !== one && h.on[i] && Math.hypot(h.x[i] - h.x[one], h.z[i] - h.z[one]) < 6) h.x[i] = h.x[one] - 5;
        Object.assign(p.m, { x: h.x[one] + 1.2, y: UP, z: h.z[one] });
        for (let k = 0; k < 14; k++) {
          Object.assign(p.m, { x: h.x[one] + 1.2, z: h.z[one] });
          applyInput(w, 'p0', { f: 0, s: 0, yaw: Math.PI / 2 + off, pitch: 0, dt: T, atk: k < 3 });
        }
        return 150 - h.hp[one];
      };
      p.c.hp = p.c.maxHp = 1e6;
      assert.equal(swing(0.5), 0, 'caught at the edge of a swing: not touched');
      assert(swing(0) > 0, 'looked at, and hit');
      assert(!damageHotdog(h, one, 1e6, 0, 0, 0, 0, w.events, 'p0', 'boom', w.time), 'nor by a blast');
    }
    // both sides have to finish: one alone doesn't bring the next faces
    const kill = (s) => [...q.who].filter(([, o]) => o.side === s && o.n >= 0).forEach(([id]) => damageHotdog(h, slot(h, id), 1e6, 0, 0, 0, 0, w.events, s ? 'p1' : 'p0', 'light', w.time));
    kill(0);
    ticks(w, 3);
    assert.equal(q.go, 0);
    assert.equal(q.got[0], 7);
    kill(1);
    ticks(w, 2);
    assert.equal(q.go, 1, 'new faces');
    assert.equal(of(w, DRESSED, 0), Q.dressed[1]);
    // somebody down gets up on their own side
    const p = w.players.get('p1');
    p.c.down = 14.9;
    p.c.hp = 0;
    ticks(w, 0.5);
    assert(!p.c.down && sideOf(p.m.x) === p.side && p.m.z > -47, 'back by their own door');
    // and somebody who joins late goes to the smaller side
    w.players.get('p3').side = 0;
    addPlayer(w, 'late');
    ticks(w, 0.2);
    assert.equal(w.players.get('late').side, 1);
    assert.equal(sideOf(w.players.get('late').m.x), 1);
    // everyone down: the go you were on again, not the room, and no speech
    for (const o of w.players.values()) Object.assign(o.c, { down: 1, hp: 0 });
    ticks(w, 4);
    assert.equal(w.dir.stage, 'ward');
    assert.equal(w.dir.q.go, 1);
    assert(!w.dir.q.calm);
    for (const o of w.players.values()) assert.equal(sideOf(o.m.x), o.side);
    // what the screens need
    const d = worldEntities(w)['d:0'];
    assert.equal(d.q.w[0].length, 3);
    assert.equal(d.q.f.length, 4 * Q.dressed[1]);
    // to the end, and out, to meet at the far side
    for (let go = 0; go < 3; go++) {
      const k = w.dir.q;
      for (const s of [0, 1]) for (const [id] of [...k.who].filter(([, o]) => o.side === s && o.n >= 0)) damageHotdog(h, slot(h, id), 1e6, 0, 0, 0, 0, w.events, 'p' + s, 'light', w.time);
      ticks(w, 2.2);
    }
    assert(w.dir.q.over, 'done');
    assert.equal(h.alive, 0);
    assert.equal(w.gates.labOut, 0);
  }

  // alone: Grace does the shouting, only for your side
  {
    const s = localSession({ map: LAB, startCp: WARD_CP, char: 'groom' });
    const w = s.world;
    const p = w.players.get(s.myId);
    const h = w.horde;
    const idle = { f: 0, s: 0, yaw: 0, pitch: 0, dt: T };
    tank(p);
    const said = [];
    let t = 0;
    for (; t < 200 && !w.dir.q?.over; t += T) {
      s.input(idle);
      for (const e of w.log) if (e.k === 'say' && /^fit/.test(e.id) && !said.includes(e)) {
        said.push(e);
        assert.equal(e.side, p.side);
        const q = w.dir.q;
        const id = [...q.who].find(([, o]) => o.side === p.side && 'fit' + o.fit === e.id && o.n >= 0)?.[0];
        assert(id, 'she names one that’s wanted');
        damageHotdog(h, slot(h, id), 1e6, 0, 0, 0, 0, w.events, s.myId, 'light', w.time);
      }
    }
    assert(w.dir.q.over && said.length === 9, `alone, by Grace's word: ${said.length}`);
    // (walk it: out of the ward and into the room beyond)
    Object.assign(p.m, { x: DOORS[p.side], y: UP, z: WARD.z0 + 3 });
    for (let i = 0; i < 150; i++) s.input({ ...idle, f: 1 });
    assert(p.m.z < WARD.z0 - 1 && p.m.z > MEET.z0, `out the far end: ${p.m.z}`);
    console.log(`alone it's ${t.toFixed(0)} s with Grace calling, killing each on her word`);
  }
}

// you, tanked, killing one now and then, and bots who play it properly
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
  let mine = 0;
  for (; t < 330 && !w.dir.q?.over; t += DT) {
    const [x, z] = way[0] ?? [me.m.x, me.m.z];
    if (way.length && Math.hypot(x - me.m.x, z - me.m.z) < 0.5) way.shift();
    s.input({ f: way.length ? 1 : 0, s: 0, yaw: Math.atan2(me.m.x - x, me.m.z - z), pitch: 0, dt: DT });
    bots.step(DT);
    if (!began && w.dir.stage === 'ward') began = t;
    // (you get one of your side's now and then, as somebody would who's being shouted at)
    if (w.dir.q && !w.dir.q.calm && (mine += DT) > 14) {
      mine = 0;
      const id = [...w.dir.q.who].find(([, o]) => o.side === me.side && o.n >= 0)?.[0];
      if (id) damageHotdog(w.horde, slot(w.horde, id), 1e6, 0, 0, 0, 0, w.events, s.myId, 'light', w.time);
    }
    most = Math.max(most, w.horde.alive);
    for (const e of w.log) if (e.seq > seq) {
      seq = e.seq;
      if (began && e.k === 'hurt' && e.p !== s.myId) hurt += e.dmg ?? 0;
    }
  }
  const q = w.dir.q;
  const down = [...w.players.values()].reduce((a, p) => a + (p.downs ?? 0), 0);
  console.log(`${n + 1} of you: in after ${began.toFixed(0)} s, done ${(t - began).toFixed(0)} s later (go ${q?.go}); ${w.kills} killed, the bots took ${Math.round(hurt / ((t - began) / 60) / n)} each a minute, ${down} went down, ${most} about at most; sides ${[...w.players.values()].map((p) => p.side).join('')}`);
  assert(q?.over, 'the bots can do it');
}
console.log('ok');
