// Level 2's Quarantine (js/ward.js), with no browser: the doors that shut on half
// of you, the glass, the couples, the arrows, what goes wrong and who puts it right, the first dance, somebody
// down, starting again, and all of it on your own and with bots. node scripts/test-ward.mjs [rules | bots | how many bots]
import assert from 'node:assert';
import { AID_SENT, BUTTONS, DOORS, GLASS, LAB, LOCK, MEET, QUARANTINE as Q, UP, WARD, WARD_CP, byGlass, plateAt, roomOf, sideOf } from '../js/level2.js';
import { addPlayer, applyInput, createWorld, localSession, tickWorld, worldEntities } from '../js/sim.js';
import { INTERN, LOVER, MAD, damageHotdog, spawnHotdog } from '../js/horde.js';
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
  const rest = (w) => (kill(w, (i) => w.horde.kind[i] !== INTERN), (w.dir.q.pools = [0, 0]));
  const lines = (w) => w.log.filter((e) => e.k === 'say').map((e) => e.id + (e.side ?? ''));

  // the hall, four of you: first a fight, and they're all plain
  {
    const w = party(4, { startCp: WARD_CP });
    const h = w.horde;
    ticks(w, 0.5);
    const q = w.dir.q;
    assert.equal(w.dir.stage, 'ward');
    assert.equal(q.act, 'guests');
    for (const s of [0, 1]) assert.equal(of(w, INTERN, s), Q.start(2), 'the guests');
    const were = Array.from({ length: h.used }, (_, i) => [h.x[i], h.z[i]]);
    let long = 0;
    assert(ticks(w, 40, () => ((long += T), !q.calm)), 'he finishes');
    assert(long < 10 && w.dir.told.has('ward7'));
    were.forEach(([x, z], i) => assert(Math.hypot(h.x[i] - x, h.z[i] - z) < 0.3 && h.yaw[i] === 0, 'not one of them moves'));
    ticks(w, 1);
    assert(q.asleep[0] && q.asleep[1]);
    assert.equal(q.left, Q.guests(2) * 2);
    // hit one, and that side turns round; the other side's take a bit longer
    damageHotdog(h, were.findIndex((_, i) => h.on[i] && sideOf(h.x[i]) === 0), 1, 0, 0, 0, 0, w.events, 'p0', 'light', w.time);
    ticks(w, 0.1);
    assert.deepEqual(q.asleep, [false, true]);
    for (const p of w.players.values()) stay(p, DOORS[p.side] + (/[23]/.test(p.id) ? (p.side ? 2.2 : -2.2) : 0), -48);
    assert(ticks(w, Q.wake + 2, () => !q.asleep[1]), 'then the rest');
    ticks(w, 12, () => {
      for (const p of w.players.values()) assert.equal(sideOf(p.m.x), p.side);
      return false;
    });
    for (const p of w.players.values()) assert(p.c.hp < 1e6, 'everybody’s been hit');
    // everyone down: the same part, and whoever's dead stays dead
    kill(w, (i) => i % 2);
    ticks(w, 0.1);
    const left = q.left;
    assert(left < Q.guests(2) * 2);
    for (const o of w.players.values()) Object.assign(o.c, { down: 1, hp: 0 });
    ticks(w, 4);
    const r = w.dir.q;
    assert(r !== q && !r.calm && r.act === 'guests' && r.left <= left && r.left > 0, 'again, with fewer of them, and no speech');
    for (const o of w.players.values()) tank(o);
    // one knocked out through a wall comes back; so does one nobody can get at
    r.asleep = [false, false];
    r.pools = [0, 0];
    kill(w);
    let i = spawnHotdog(h, INTERN, { kind: 'walk', x: 6.4, y: UP, z: -60, spread: 0 }, true, w.rand);
    h.x[i] = -9;
    ticks(w, T * 2);
    assert(h.x[i] > -2.5, 'back in the hall');
    let far = 0;
    ticks(w, Q.lost + 1, () => {
      if (far < Q.lost - 0.1) h.x[i] = 12.8, h.z[i] = -47;
      far = Math.max(far, r.dry);
      for (const p of w.players.values()) stay(p, DOORS[p.side], -44);
      return h.x[i] < 5;
    });
    assert(h.x[i] < 5, 'in again');
    kill(w);
    ticks(w, 0.2);
    assert.equal(r.act, 'couple');
  }

  // who wears what: one costume on both sides, and only one, always
  for (let seed = 1; seed < 40; seed++) {
    const w = party(4, { startCp: WARD_CP + 1, seed });
    ticks(w, 0.3);
    const q = w.dir.q;
    for (const n of [0, 1, 2]) {
      if (n) {
        q.n = n;
        q.ring = seed % 4;
        q.act = 'turn';
        q.spin = { dir: 1, t: 99 };
        ticks(w, T * 2);
      }
      assert.equal(q.act, 'couple');
      const [a, b] = q.sets;
      assert(a.length && b.length && !a.some((c) => b.includes(c)) && !a.includes(q.common) && !b.includes(q.common), 'only the couple match');
      const coats = [0, 1].some((s) => roomOf(q.ring, s) === 'coats');
      for (const c of [...a, ...b, q.common]) assert.equal(c > 16 && c !== 32, Boolean(n && coats), 'two things each with the cloakroom there');
      if (!n) assert.deepEqual(q.hurts, [null, null], 'nothing wrong the first time');
      else assert.equal(q.hurts.filter(Boolean).length, coats ? 1 : 2);
    }
  }

  // a couple, all the way
  {
    const w = party(4, { startCp: WARD_CP + 1 });
    const h = w.horde;
    ticks(w, 0.5);
    const q = w.dir.q;
    const at = Array.from(h.x);
    assert(ticks(w, 40, () => !q.asleep[0] || (assert(h.x.every((x, i) => h.kind[i] === LOVER || Math.abs(x - at[i]) < 0.4)), false)), 'nobody stirs till it’s been explained');
    assert(['pair1', 'pair2'].every((id) => lines(w).includes(id)), 'why, and how');
    rest(w);
    ticks(w, 0.1);
    for (const p of w.players.values()) tank(p), stay(p, byGlass(p.side, 4), -62);
    ticks(w, 12);
    assert.equal(h.alive, 2);
    const pair = () => q.pair.map((id) => slot(h, id));
    for (const [s, i] of pair().entries()) assert(sideOf(h.x[i]) === s && Math.abs(h.x[i] - GLASS) < 2, 'as near each other as they can get');
    for (const p of w.players.values()) assert.equal(p.c.hp, 1e6, 'they never hurt you');
    assert(q.ready > 5 && lines(w).includes('pair3'));
    // one button's no good; nor both, apart; both together is
    const [a, b] = [0, 1].map((s) => [...w.players.values()].find((p) => p.side === s));
    const press = (who, secs) => {
      for (let t = 0; t < secs; t += T) {
        for (const p of w.players.values()) if (p === a || p === b) stay(p, BUTTONS[p.side].x + (p.side ? 1 : -1), BUTTONS[p.side].z);
        for (const [id, p] of w.players) applyInput(w, id, { f: 0, s: 0, yaw: p.side ? Math.PI / 2 : -Math.PI / 2, pitch: 0, dt: T, atk: who.includes(p) && Math.floor(t * 4) % 2 === 0 });
        tickWorld(w, T);
      }
    };
    press([a], 1.5);
    assert.equal(q.n, 0, 'not on your own');
    press([], 2);
    press([b], 1.5);
    assert.equal(q.n, 0, 'nor one after the other');
    a.c.hp = 10;
    a.c.maxHp = 100;
    press([a, b], 1);
    assert.equal(q.n, 1, 'together');
    assert.equal(a.c.hp, 60, 'and it does you good');
    tank(a);
    assert.equal(h.alive, 0);
    assert.equal(q.act, 'turn');
    // round go the rooms: only if you agree which way
    const back = plateAt(0, 'back');
    const on = plateAt(1, 'on');
    ticks(w, 6, () => (stay(a, back.x, back.z), stay(b, on.x, on.z), false));
    assert(!q.spin, 'different arrows');
    const same = plateAt(1, 'back');
    assert(ticks(w, 4, () => (stay(a, back.x, back.z), stay(b, same.x, same.z), q.spin)), 'the same one');
    ticks(w, Q.spin + 0.3);
    assert.equal(q.ring, 3);
    assert.equal(q.act, 'couple');
    assert.deepEqual([roomOf(q.ring, 0), roomOf(q.ring, 1)], ['coats', 'cold']);
    assert.deepEqual(q.hurts, [null, 'dark']);
    // the dark: put right from the other side, for as long as somebody's stood there
    const cure = plateAt(0, 'cure');
    ticks(w, 0.2, () => (stay(a, cure.x, cure.z), false));
    assert(q.cured[1]);
    ticks(w, 0.2, () => (stay(a, 5, -62), false));
    assert(!q.cured[1]);
    assert(ticks(w, 14, () => lines(w).includes('curedark0')), 'the side that can help is told');
    // health, sent across
    assert(!AID_SENT(1).some((n) => !w.pickups[n].used));
    const med = plateAt(0, 'med');
    ticks(w, Q.dose + 0.3, () => (stay(a, med.x, med.z), false));
    assert.equal(AID_SENT(1).filter((n) => !w.pickups[n].used).length, 1, 'over there');
    assert.equal(AID_SENT(0).filter((n) => !w.pickups[n].used).length, 0, 'not here');
    // kill one of them, and the other goes berserk, on its own side, till it's dead. Then there's another couple
    rest(w);
    assert(ticks(w, 4, () => q.pair[0] && q.pair[1]));
    const was = q.common;
    damageHotdog(h, slot(h, q.pair[0]), 1e6, 0, 0, 0, 0, w.events, 'p0', 'light', w.time);
    ticks(w, 0.1);
    assert.equal(of(w, MAD, 1), 1);
    assert.equal(q.madSide, 1);
    assert(lines(w).includes('heart1'));
    const hp = b.c.hp;
    ticks(w, 5, () => (stay(b, 20, -62), rest(w), false));
    assert(b.c.hp < hp - 15, 'and it means it');
    kill(w, (i) => h.kind[i] !== MAD);
    assert(ticks(w, Q.again + 1, () => q.pair[0] && q.pair[1]), 'another couple');
    assert.equal(q.common, was, 'in the same things');
    // gas and fire hurt, till somebody sees to it
    q.hurts = ['gas', null];
    q.sting = [0.1, 9];
    rest(w);
    const before = a.c.hp;
    ticks(w, 4, () => (stay(a, 5, -62), stay(b, 20, -55), rest(w), false));
    assert(a.c.hp < before, 'stings');
    const now = a.c.hp;
    const fan = plateAt(1, 'cure');
    ticks(w, 4, () => (stay(b, fan.x, fan.z), rest(w), false));
    assert.equal(a.c.hp, now, 'fixed');
    // somebody down gets up on their own side; somebody late goes to the smaller side
    b.c.down = 14.9;
    b.c.hp = 0;
    ticks(w, 0.5);
    assert(!b.c.down && sideOf(b.m.x) === b.side && b.m.z > -47, 'back by their own door');
    [...w.players.values()].find((o) => o.side === 1 && o !== b).side = 0;
    addPlayer(w, 'late');
    ticks(w, 0.2);
    assert.equal(w.players.get('late').side, 1);
    // everyone down: the couple you were on, and the ones who are together stay together
    for (const o of w.players.values()) Object.assign(o.c, { down: 1, hp: 0 });
    ticks(w, 4);
    const r = w.dir.q;
    assert(r !== q && r.act === 'couple' && r.n === 1 && r.done.length === 1 && r.ring === 3);
    const d = worldEntities(w)['d:0'].q;
    assert.deepEqual([d.t, d.n, d.o], [1, 1, 0]);
  }

  // the first dance: the glass goes up, both teams together, for the length of a song
  {
    const w = party(4, { startCp: WARD_CP + 3 });
    ticks(w, 0.5);
    const q = w.dir.q;
    assert.equal(q.act, 'dance');
    assert.equal(w.gates.glass, 0);
    const a = [...w.players.values()].find((p) => p.side === 0);
    stay(a, GLASS - 1, -62, -Math.PI / 2);
    for (let i = 0; i < 40; i++) {
      for (const id of w.players.keys()) applyInput(w, id, { f: id === a.id ? 1 : 0, s: 0, yaw: -Math.PI / 2, pitch: 0, dt: T });
      tickWorld(w, T);
    }
    assert(a.m.x > GLASS + 1, 'straight through where it was');
    assert(w.horde.alive > 10);
    assert(ticks(w, Q.song + 1, () => q.over), 'the song ends');
    ticks(w, T);
    assert(w.horde.alive === 0 && w.gates.labOut === 0);
    const end = ['dance3', 'mag1', 'mag2', 'mag3'];
    ticks(w, 22);
    assert.deepEqual(lines(w).filter((id) => end.includes(id)), end, 'no magnet, so further in');
  }

  // alone: the other half of each couple's still over there, and one button does
  {
    const s = localSession({ map: LAB, startCp: WARD_CP + 1, char: 'groom' });
    const w = s.world;
    const p = w.players.get(s.myId);
    tank(p);
    let t = 0;
    for (; t < 260 && !w.dir.q?.over; t += T) {
      const q = w.dir.q;
      if (q?.act === 'couple' && !q.asleep[p.side]) rest(w);
      if (q?.act === 'turn') stay(p, plateAt(p.side, 'on').x, plateAt(p.side, 'on').z);
      if (q?.ready) stay(p, BUTTONS[p.side].x + (p.side ? 1 : -1), BUTTONS[p.side].z);
      s.input({ f: 0, s: 0, yaw: p.side ? Math.PI / 2 : -Math.PI / 2, pitch: 0, dt: T, atk: t % 0.5 < 0.1 });
    }
    assert(w.dir.q.over && w.dir.q.n === 3, 'alone');
    // (walk it: out of the hall and into the room beyond)
    stay(p, DOORS[p.side], WARD.z0 + 3);
    for (let i = 0; i < 150; i++) s.input({ f: 1, s: 0, yaw: 0, pitch: 0, dt: T });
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
  console.log(`${n + 1} of you: in after ${began.toFixed(0)} s, done ${(t - began).toFixed(0)} s later (${q?.n} couples); ${w.kills} killed, the bots took ${Math.round(hurt / ((t - began) / 60) / n)} each a minute, ${down} went down, ${most} about at most; sides ${[...w.players.values()].map((p) => p.side).join('')}`);
  assert(q?.over, 'the bots can do it');
}
console.log('ok');
