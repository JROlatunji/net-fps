// The church while the bride's fight's on (docs/level-2.md 5): the seating plans, the guests getting up, and everything the magnet sends at you that
// isn't thrown (that's test-fling.mjs). js/pewplan.js, js/pews.js, js/sweeps.js, js/field.js, js/order.js. Is every one of them fair: does standing there get you
// hit, and does doing the right thing, on foot, from anywhere in the room, get you out of it? node scripts/test-chapel.mjs [plans | seats | legs | wall | order]
import assert from 'node:assert/strict';
import { addPlayer, applyInput, createWorld, parseInput, tickWorld, worldEntities } from '../js/sim.js';
import { AID, BRIDE as K, BRIDE_CP, GLASS, LAB, UP } from '../js/level2.js';
import { NAMES, PEWS, PLANS, STAND, halfOf, nameOf, planOf } from '../js/pewplan.js';
import { AIR, LAID, followPews, getUp, grip, guestOf, landsAt, packPews, reseat, settled } from '../js/pews.js';
import { PIPES, SWEEP, aimAt, legsIn, startPipes, startSweep, sweepAt } from '../js/sweeps.js';
import { PULSE, WALL, inGap, pulse, putUpWall, ringIn, wallAt, wallIn } from '../js/field.js';
import { SERVICE, TOLD } from '../js/order.js';
import { HEAPS, pickUp } from '../js/fling.js';
import { solidAt } from '../js/geo.js';
import { pathDist } from '../js/nav.js';
import { INTERN, PSYCHO, RAT, ROBOT, spawnHotdog } from '../js/horde.js';
import { LINES } from '../js/grace.js';

const T = 1 / 30;
const only = process.argv[2];
const [X0, X1] = [-0.6, 27.6];
const CAST = ['groom', 'bestman', 'maid', 'dj', 'caterer', 'photo', 'crasher', 'manager', 'flower', 'ring', 'bartender', 'ex'];
// n of you, in the fight, in the lay-th seating plan, and she's got her hands behind her back
const go = (n = 4, { lay = 1, hard = 0 } = {}) => {
  const w = createWorld({ map: LAB, seed: 4, startCp: BRIDE_CP });
  for (let i = 0; i < n; i++) addPlayer(w, 'p' + i, undefined, CAST[i % 12]);
  for (const id of ['wedding', 'dance1', 'dance2', ...Object.values(TOLD).flat(), 'wall2', 'wall3', 'sweep3']) w.dir.told.add(id);
  tickWorld(w, T);
  const c = w.dir.c;
  const ps = [...w.players.values()];
  Object.assign(c, { act: 'belly', t: 20, recipe: 7, gut: null, made: true, nextIn: 99, next: 999, big: 999, talked: 99 });
  while (c.pews.lay < lay) reseat(w, c, hard);
  c.pews.t = 99;
  for (let k = 0; k < 60; k++) (c.order.cd = 9), (c.t = 20), tickWorld(w, T);
  const put = (p, x, z) => Object.assign(p.m, { x, y: UP, z, vx: 0, vy: 0, vz: 0, g: 1 });
  const clear = () => {
    const h = w.horde;
    for (let i = 0; i < h.used; i++) if (h.on[i]) (h.on[i] = 0), h.alive--;
  };
  // each(t, dt) moves whoever it likes, twice a tick, as their own machines would
  const run = (secs, each, { calm = true } = {}) => {
    for (let t = 0; t < secs; t += T) {
      Object.assign(c, { t: 20, next: calm ? 999 : c.next });
      c.order.cd = c.b.cd = 9;
      if (calm) clear();
      if (each?.(t)) return true;
      tickWorld(w, T);
    }
    return false;
  };
  const step = (p, i) => { for (let q = 0; q < 2; q++) applyInput(w, p.id, parseInput({ yaw: 0, pitch: 0, dt: T / 2, ...i })); };
  return { w, c, P: c.pews, F: c.field, ps, put, run, step, clear, lost: (p) => p.c.maxHp - p.c.hp };
};
const rects = (plan) => plan.map(([x, z, turn]) => {
  const [hx, hz] = halfOf(turn);
  return [x - hx, x + hx, z - hz, z + hz];
});
const off = ([a, b, c, d], x, z) => Math.hypot(Math.max(a - x, 0, x - b), Math.max(c - z, 0, z - d));

if (!only || only === 'plans') {
  // the plans: twenty pews, none on top of another, nor on anything else that's got to be got to
  PLANS.forEach((plan, n) => {
    const R = rects(plan);
    assert.equal(R.length, PEWS, NAMES[n]);
    R.forEach((r, i) => {
      const say = `${NAMES[n]}, pew ${i}`;
      assert(r[0] >= X0 - 1e-6 && r[1] <= X1 + 1e-6, say + ': through the wall');
      R.forEach((q, j) => j > i && assert(!(r[0] < q[1] && r[1] > q[0] && r[2] < q[3] && r[3] > q[2]), `${say} and ${j}`));
      assert(off(r, K.home.x, K.home.z) > K.leash + 1, say + ': where she walks');
      assert(off(r, K.stand.x, K.stand.z) > 1.8, say + ': the punch');
      for (const b of K.buttons) assert(off(r, b.x, b.z) > 3, say + ': the buttons');
      for (const a of AID) assert(off(r, a.x, a.z) > 0.7, say + ': the champagne');
      if (n) for (const h of HEAPS) assert(off(r, h[1], h[2]) > 0.8, say + ': the presents');
      assert(off(r, GLASS, K.spit) > 0.9, say + ': where she drops you');
      assert(!(Math.abs(plan[i][0] - GLASS) < 3.4 + (r[1] - r[0]) / 2 && r[2] < -276), say + ': the way to the rocket');
    });
  });
  // up they go, and down they come, solid where it says and nowhere else; you can get from the doors to her back; and there's one near enough to grab
  const { w, c, P, ps, put, run } = go(4, { lay: 1 });
  for (let n = 1; n < 6; n++) {
    const was = planOf(P.lay);
    reseat(w, c, Math.min(3, n));
    assert(STAND.on.every((on) => !on) && was.every(([x, z]) => !solidAt(x, UP + 0.5, z)), 'all up at once');
    const plan = planOf(P.lay);
    let down = 0;
    ps.forEach((p) => put(p, GLASS, -262.5));
    run(LAID + 1.6, () => {
      const now = STAND.on.reduce((a, b) => a + b);
      assert(now >= down, 'one after another');
      down = now;
      plan.forEach((_, k) => assert.equal(Boolean(STAND.on[k]), P.t >= landsAt(k)));
    });
    assert(w.log.some((e) => e.k === 'title' && e.text === nameOf(P.lay)), 'and it says which');
    const R = rects(plan);
    for (let x = X0 + 0.3; x < X1 - 0.3; x += 0.45) for (let z = -284; z < -238; z += 0.45) assert.equal(solidAt(x, UP + 1, z) || (Math.abs(x - GLASS) < 1.8 && z < -280), R.some((r) => off(r, x, z) < 1e-3) || (Math.abs(x - GLASS) < 1.8 && z < -280), `${NAMES[1 + ((P.lay - 1) % 4)]} ${x.toFixed(1)} ${z.toFixed(1)}`);
    const way = [[3, -238], [GLASS, -238.5], [24, -238]].map(([x, z], i) => pathDist('a' + n + i, x, UP, z, GLASS, UP, -276.5, w.time + n));
    assert(way.every((d) => d < 62), 'a way round to her back: ' + way.map(Math.round));
    let far = 0;
    for (let x = 1; x < 27; x += 1.5) for (let z = -266; z < -238; z += 1.5) if (!solidAt(x, UP + 0.5, z)) far = Math.max(far, grip({ x, z })[2]);
    assert(far < 8.5, 'something to hold on to: ' + far.toFixed(1));
    console.log(`  ${NAMES[1 + ((P.lay - 1) % 4)]}: ${way.map(Math.round).join(', ')} m to her back, never more than ${far.toFixed(1)} m from a pew`);
  }
  // under one, as it lands: hurt, and out from under it. Next to it: neither
  {
    const { w, c, P, ps, put, run, lost } = go(3, { lay: 1 });
    reseat(w, c, 1);
    const [k] = [2];
    const [x, z, turn] = planOf(P.lay)[k];
    const [hx, hz] = halfOf(turn);
    run(LAID, () => P.t < landsAt(k) - 0.02 && (put(ps[0], x + 0.3, z + 0.1), put(ps[1], x + (hx < hz ? 1.4 : 0), z + (hx < hz ? 0 : 1.4)), put(ps[2], GLASS, -262.5), false));
    assert.equal(lost(ps[0]), AIR.dmg);
    assert(!lost(ps[1]) && !solidAt(ps[0].m.x, UP + 0.5, ps[0].m.z), 'out from under it');
  }
  console.log('ok  the seating plans');
}
if (!only || only === 'seats') {
  // everybody's sat down till it's their turn: then it's the pew nearest somebody, and they come off it as real as any
  for (const hard of [0, 1, 2, 3]) {
    const { w, c, P, ps, put, run, clear } = go(4, { lay: 1 + hard, hard });
    const seats = [...P.seats].reduce((a, s) => a + [0, 1, 2].filter((j) => s & (1 << j)).length, 0);
    assert(seats > 40 && seats <= 60, `${seats} sat down`);
    ps.forEach((p, i) => put(p, 11 + i, -240));
    assert(!w.horde.alive);
    const before = P.seats.slice();
    assert(getUp(w, c, 2), 'up');
    const { k } = P.rise[0];
    assert(P.rise.length === 2 && P.rise.every((r) => r.k === k && !(P.seats[k] & (1 << r.j)) && before[k] & (1 << r.j)), 'two, if that’s all there’s room for');
    const kinds = P.rise.map((r) => guestOf(P.lay, P.hard, r.k, r.j).kind);
    run(1.4, () => ps.forEach((p, i) => put(p, 11 + i, -240)), { calm: false });
    const h = w.horde;
    const got = [...Array(h.used).keys()].filter((i) => h.on[i]);
    const [x, z] = planOf(P.lay)[k];
    assert.deepEqual(got.map((i) => h.kind[i]).sort(), kinds.sort(), 'who was sat there');
    assert(got.every((i) => Math.hypot(h.x[i] - x, h.z[i] - z) < 4.5 && !solidAt(h.x[i], UP + 0.5, h.z[i])), 'off their own pew');
    clear();
    // all of them, till there's nobody left; and then it's through the roof
    let n = 2;
    while (getUp(w, c, 3)) (n += P.rise.length), (P.rise.length = 0);
    assert(n === seats && P.seats.every((s) => !s), 'every one of them');
    c.next = 0;
    run(3, () => (ps.forEach((p, i) => put(p, 11 + i, -240)), h.alive > 0), { calm: false });
    assert(h.alive > 0, 'and there’s always more');
  }
  // hit one while it's sat there: up it gets, in time to be hit, and so does the rest of the pew. But not by a bot, nor on your way to hitting something else
  for (const [who, bot, other] of [[0, false, false], [5, false, false], [0, true, false], [0, false, true]]) {
    const { w, P, ps, put, run, step, clear } = go(6, { lay: 1 });
    const k = [2, 3, 4].find((q) => P.seats[q] & 2);
    const [x, z] = planOf(P.lay)[k];
    const p = ps[who];
    p.bot = bot;
    p.c.fizz = 0;
    const back = p.c.role === 'photo' ? 2.5 : 1.5;
    clear();
    if (other) spawnHotdog(w.horde, INTERN, { kind: 'walk', x: x + 0.3, y: UP, z: z + 1, spread: 0 }, true, w.rand);
    put(p, x, z + back);
    const sat = P.seats[k];
    let n = 0;
    run(0.9, (t) => {
      ps.forEach((q) => q !== p && put(q, 26, -238));
      Object.assign(p.m, { x, z: z + back, y: UP });
      step(p, { atk: t > 0.1 && t < 0.2, yaw: 0, pitch: p.c.role === 'photo' ? -0.1 : 0 });
      n = Math.max(n, w.horde.alive);
    }, { calm: false });
    const hit = w.log.some((e) => (e.k === 'hit' || e.k === 'kill') && e.by === p.id);
    if (bot || other) assert(P.seats[k] === sat, `${bot ? 'a bot' : 'not that one'}: they stay put`);
    else assert(hit && !P.seats[k] && n + P.rise.length >= 2, `${p.c.role ?? 'the groom'}: hit it, and up they get`);
  }
  // the vortex: all of them, no exceptions (the Groom, Dec 25). On their feet? Into her mouth, wherever they were, over whatever's in the way. Sat down? About half
  // lose their grip and go the same way, and the rest hang on, and are still there after
  for (const lay of [1, 2, 3, 4]) {
    const { w, c, P, ps, clear } = go(4, { lay, hard: 3 });
    clear();
    const h = w.horde;
    for (let n = 0; n < 24; n++) spawnHotdog(h, [INTERN, PSYCHO, RAT, ROBOT][n % 4], { kind: 'walk', x: 1 + (n % 8) * 3.6, y: UP, z: -240 - Math.floor(n / 8) * 8 - (n % 3), spread: 0 }, true, w.rand);
    const count = () => [...P.seats].reduce((a, s) => a + [0, 1, 2].filter((j) => s & (1 << j)).length, 0);
    const before = count();
    Object.assign(c, { act: 'vortex', t: 0, blow: 5, charge: 99, weak: null, air: {}, by: null, gut: null });
    let empty = 0;
    for (let t = 0; t < 10; t += T) {
      ps.forEach((p, i) => (Object.assign(p.m, { x: i % 2 ? 0.4 : 26.6, y: UP, z: K.posts[i >> 1], vx: 0, vy: 0, vz: 0 }), (p.c.useHeld = true), (p.c.hp = 1000)));
      tickWorld(w, T);
      if (!h.alive && !empty) empty = c.t;
    }
    assert(c.act === 'vortex' && empty && empty < 9, `${NAMES[lay]}: ${h.alive} still on their feet`);
    const after = count();
    assert(after > before * 0.25 && after < before * 0.7, `${before} sat down, and ${after} hung on`);
    assert.equal(w.log.filter((e) => e.k === 'torn').length, before - after);
    for (let k = 0; k < PEWS; k++) for (let j = 0; j < 3; j++) assert(!(P.seats[k] & (1 << j)) || guestOf(P.lay, P.hard, k, j).kind !== RAT, 'rats have got nothing to hold on with');
  }
  // not while they're up in the air, nor while they're being swept
  const { w, c, P } = go(4);
  reseat(w, c, 1);
  assert(!getUp(w, c, 3), 'not up there');
  P.t = 99;
  tickWorld(w, T);
  P.sweep = startSweep(1, 0);
  for (let n = 0; n < 40; n++) getUp(w, c, 3);
  assert(P.rise.length && P.rise.every((r) => r.k >= 5), 'nor from under a sweep');
  // and everybody else's machine has the same ones solid
  const all = go(2, { lay: 2, hard: 2 });
  all.P.sweep = startSweep(2, 1);
  all.run(14, (t) => {
    if (Math.abs(t - 4) < T / 2) all.P.pipes = startPipes(2);
    if (Math.abs(t - 9) < T / 2) reseat(all.w, all.c, 3);
    const mine = STAND.box.map((b, k) => [STAND.on[k], b.min.x, b.max.x, b.min.z, b.max.z]);
    const br = JSON.parse(JSON.stringify(worldEntities(all.w)['d:0'].br));
    STAND.on.fill(0);
    followPews(br);
    const off = STAND.box.filter((b, k) => STAND.on[k] !== mine[k][0] && STAND.on[k]).length;
    assert(off <= 1, 'the same room');
    STAND.box.forEach((b, k) => mine[k][0] && STAND.on[k] && assert(Math.abs(b.min.x - mine[k][1]) + Math.abs(b.max.z - mine[k][4]) < 1e-6));
    STAND.box.forEach((b, k) => ((STAND.on[k] = mine[k][0]), ([b.min.x, b.max.x, b.min.z, b.max.z] = mine[k].slice(1))));
  });
  console.log('  on the wire:', JSON.stringify(packPews(all.P)).length, 'bytes');
  console.log('ok  everybody in them');
}
// Twelve of you, spread about, where there isn't a pew
const spread = ({ ps, put }, seed, z0 = -262, z1 = -237.6, in_ = 0.6) => {
  let n = seed * 7919;
  const rnd = () => ((n = (n * 48271) % 2147483647) / 2147483647);
  ps.forEach((p) => {
    let [x, z] = [0, 0];
    do [x, z] = [X0 + in_ + rnd() * (X1 - X0 - 2 * in_), z0 + rnd() * (z1 - z0)]; while (grip({ x, z })[2] < 0.4 || solidAt(x, UP + 0.5, z) || STAND.box.some((b, k) => STAND.on[k] && off([b.min.x, b.max.x, b.min.z, b.max.z], x, z) < 0.4));
    put(p, x, z);
  });
};
if (!only || only === 'legs') {
  const HAZARDS = {
    sweep: { start: (a, hard, n) => (a.P.sweep = startSweep(hard, n % 2)), on: (a) => a.P.sweep, dmg: SWEEP.dmg, times: (h) => SWEEP.laps[h], z: [-258.6, -241] },
    pipes: { start: (a, hard) => (a.P.pipes = startPipes(hard)), on: (a) => a.P.pipes, dmg: PIPES.dmg, times: (h) => PIPES.rows[h], z: [-262, -237.8] },
    pulse: { start: (a, hard) => { for (let n = 0; n < PULSE.many[hard]; n++) pulse(a.c, hard, GLASS, K.home.z + 3), (a.F.rings.at(-1).t = -n * PULSE.apart); }, on: (a) => a.F.rings.length, dmg: PULSE.dmg, times: (h) => PULSE.many[h], z: [-262, -237.6] },
  };
  for (const [what, H] of Object.entries(HAZARDS)) for (const hard of [0, 1, 2, 3]) {
    // stood there: it's got you, once each time it goes by. (Knocked about a bit by the last one, but never twice by the same one)
    const all = go(12, { lay: 1 + hard, hard });
    spread(all, hard + 1, ...H.z, 1.3); // (not right up against the wall, behind where it starts)
    all.ps.forEach((p) => (p.c.hp = p.c.maxHp = 1000));
    const at = all.ps.map((p) => [p.m.x, p.m.z]);
    H.start(all, hard, hard);
    assert(all.run(20, () => (all.ps.forEach((p, i) => p.m.y <= UP + 0.01 && all.put(p, ...at[i])), !H.on(all))), what);
    for (const p of all.ps) assert.equal(all.lost(p), H.dmg * H.times(hard), `${what} ${hard}: stood still`);
    // and a jump, about when anybody would (a third of a second before it's on you, or as late as a fifth): from anywhere, every time
    for (const when of [0.32, 0.2]) {
      const b = go(12, { lay: 1 + hard, hard });
      for (let seed = 1; seed < 4; seed++) {
        spread(b, seed + hard * 10, ...H.z);
        b.ps.forEach((p) => (p.c.hp = p.c.maxHp));
        H.start(b, hard, seed);
        const hops = b.ps.map(() => 0);
        assert(b.run(20, () => {
          b.ps.forEach((p, i) => {
            const s = Math.min(legsIn(b.P, p.m)?.s ?? 9, ringIn(b.F, p.m)?.s ?? 9);
            const jump = s < when && s > 0 && p.m.g === 1;
            if (jump) hops[i]++;
            b.step(p, { jump });
          });
          return !H.on(b);
        }));
        b.ps.forEach((p, i) => assert(!b.lost(p), `${what} ${hard}: jumped it ${hops[i]} times from ${p.m.x.toFixed(1)}, ${p.m.z.toFixed(1)}, and it still got them (${b.lost(p)})`));
        assert(hops.every((n) => n >= H.times(hard)), 'and they did have to');
      }
    }
  }
  // her guests don't look where they're going; and it's nobody's business if you're inside her, or behind her
  const a = go(3, { lay: 1, hard: 1 });
  a.put(a.ps[0], GLASS, -277), (a.ps[1].inside = true), a.put(a.ps[1], GLASS, -250);
  a.put(a.ps[2], GLASS, -240);
  a.clear();
  spawnHotdog(a.w.horde, INTERN, { kind: 'walk', x: 15, y: UP, z: -252, spread: 0 }, true, a.w.rand);
  const S = (a.P.sweep = startSweep(1, 0));
  a.run(8, () => (a.put(a.ps[0], GLASS, -277), a.put(a.ps[1], GLASS, -250), a.put(a.ps[2], GLASS, -240), !a.P.sweep), { calm: false });
  assert(!S.hit[0].has('p0') && !S.hit[0].has('p1') && S.hit[0].has('p2') && a.w.log.some((e) => e.k === 'kill'), 'only whoever’s in the way');
  // it goes where most of you are, wherever that is: round the back of her as much as anywhere (the Groom, Dec 25). Up and over her, and the altar, so right by
  // one of those there's room underneath; and nowhere else
  for (const [z0, z1, say] of [[-284.6, -273, 'behind her'], [-268, -249, 'either side of her'], [-262, -241, 'in the pews'], [-283, -263, 'all round her']]) for (const hard of [0, 1, 2, 3]) {
    const b = go(12, { lay: 1 + hard, hard });
    for (const jump of [false, true]) {
      spread(b, hard + 3, z0, z1, 2.8);
      b.ps.forEach((p) => (p.c.hp = p.c.maxHp = 1000));
      const at = b.ps.map((p) => [p.m.x, p.m.z]);
      b.P.sweep = startSweep(hard, hard % 2, false, aimAt(b.w, b.P));
      const { hit } = b.P.sweep;
      b.run(25, () => {
        b.ps.forEach((p, i) => (jump ? b.step(p, { jump: (legsIn(b.P, p.m)?.s ?? 9) < 0.3 && p.m.g === 1 }) : p.m.y <= UP + 0.01 && b.put(p, ...at[i])));
        return !b.P.sweep;
      });
      if (jump) b.ps.forEach((p) => assert(!b.lost(p), `${say}, ${hard}: jumped it`));
      else for (const [lap, got] of hit.entries()) at.forEach(([x, z], i) => assert(got.has('p' + i) || (Math.abs(x - GLASS) < 7 && (Math.abs(z - K.home.z) < 5.8 || z < -278)), `${say}, ${hard}, lap ${lap}: stood still at ${x.toFixed(1)}, ${z.toFixed(1)}, and it missed them`));
    }
  }
  // most of them here and one over there: it's the most it can get. And they all run for it while it's lining up? It comes too, there and at the turn
  {
    const b = go(5, { lay: 1, hard: 2 });
    const stay = (zs) => b.ps.forEach((p, i) => b.put(p, 5 + i * 0.6, zs[i]));
    stay([-240, -278, -279, -280, -281]);
    b.P.sweep = startSweep(2, 0, false, aimAt(b.w, b.P));
    const S = b.P.sweep;
    b.ps.forEach((p) => (p.c.hp = p.c.maxHp = 1000));
    b.run(20, () => (stay(sweepAt(S).lap || sweepAt(S).ph === 'turn' ? [-258, -259, -260, -261, -262] : [-240, -278, -279, -280, -281]), !b.P.sweep));
    assert.deepEqual([...S.hit[0]].filter((q) => q[0] === 'p').sort(), ['p1', 'p2', 'p3', 'p4'], 'most of them');
    assert.equal([...S.hit[1]].filter((q) => q[0] === 'p').length, 5, 'and after them, on the way back');
  }
  // up on a pew: her field goes by underneath. But the pew won't stand there for a sweep
  const b = go(2, { lay: 1 });
  const [x, z] = planOf(1)[2];
  for (const p of b.ps) Object.assign(p.m, { x, z, y: UP + 1.15, vx: 0, vy: 0, vz: 0, g: 1 });
  pulse(b.c, 0, GLASS, K.home.z + 3);
  b.run(5, () => (b.ps.forEach((p) => b.step(p, {})), !b.F.rings.length));
  assert(b.ps.every((p) => !b.lost(p) && p.m.y > UP + 1), 'over the top of it');
  b.P.sweep = startSweep(0, 1);
  b.run(8, () => (b.ps.forEach((p) => b.step(p, {})), !b.P.sweep));
  assert(b.ps.every((p) => b.lost(p) === SWEEP.dmg), 'no hiding up there');
  console.log('ok  jump, and it misses; don’t, and it doesn’t');
}
if (!only || only === 'wall') {
  let worst = 9;
  for (const hard of [0, 1, 2, 3]) {
    // stood still: everybody that isn't in a gap
    const a = go(12, { lay: 1 + hard, hard });
    spread(a, 3);
    const at = a.ps.map((p) => [p.m.x, p.m.z]);
    putUpWall(a.w, a.c, hard, false);
    const { gaps } = a.F.wall;
    assert(gaps.length === 2 && gaps.every((g) => g - WALL.gap[hard] / 2 > X0 && g + WALL.gap[hard] / 2 < X1));
    const o = a.F.wall;
    assert(a.run(15, () => (a.ps.forEach((p, i) => p.m.y <= UP + 0.01 && a.put(p, ...at[i])), !a.F.wall)));
    a.ps.forEach((p, i) => assert.equal(a.lost(p), inGap(o, gaps, at[i][0]) ? 0 : WALL.dmg, 'only the gaps'));
    // run for it: from anywhere, half a second after you see it, over whatever's in the way. There, and back
    for (let seed = 1; seed < 7; seed++) {
      const b = go(12, { lay: 1 + ((hard + seed) % 4), hard });
      spread(b, seed + 20, -259);
      putUpWall(b.w, b.c, hard, true);
      const last = b.ps.map(() => [0, 0, 0]);
      let [seen, lap] = [0, 0];
      assert(b.run(25, () => {
        const o = b.F.wall;
        if (!o) return true;
        const now = wallAt(o);
        if (now.lap !== lap) (lap = now.lap), (seen = 0);
        if ((seen += T) < 0.5) return void b.ps.forEach((p) => b.step(p, {}));
        b.ps.forEach((p, i) => {
          const to = wallIn(b.F, p.m);
          if (!to) return b.step(p, {});
          const dx = to.x - p.m.x;
          if (Math.abs(dx) < 0.3) return b.step(p, {});
          worst = Math.min(worst, to.in ? 9 : to.s);
          // (sprinting, facing the way you're going; and over it, if there's something there)
          const stuck = Math.abs(p.m.x - last[i][0]) < 0.03;
          last[i][0] = p.m.x;
          b.step(p, { yaw: dx > 0 ? -Math.PI / 2 : Math.PI / 2, f: 1, sprint: true, jump: stuck });
        });
      }), 'it goes');
      b.ps.forEach((p, i) => assert(!b.lost(p), `wall ${hard}, ${NAMES[1 + ((hard + seed) % 4)]}: they ran for the gap and never got there (${p.m.x.toFixed(1)}, ${p.m.z.toFixed(1)})`));
    }
  }
  console.log(`ok  there's always time to get to the gap (${worst.toFixed(1)} s to spare, at worst)`);
}
if (!only || only === 'order') {
  const did = [];
  // whatever she picks: never two to jump at once; everything she's got, at every stage; and each new one's explained before it comes
  for (const hard of [0, 1, 2, 3]) {
    const w = createWorld({ map: LAB, seed: 7 + hard, startCp: BRIDE_CP });
    for (let i = 0; i < 4; i++) addPlayer(w, 'p' + i, undefined, CAST[i]);
    for (const id of ['wedding', 'dance1', 'dance2']) w.dir.told.add(id);
    tickWorld(w, T);
    const c = w.dir.c;
    const ps = [...w.players.values()];
    Object.assign(c, { act: 'belly', t: 20, gut: null, made: true, talked: 99 });
    for (let n = 0; n < hard; n++) reseat(w, c, hard);
    ps.slice(0, hard).forEach((p) => (p.eaten = true));
    const seen = new Set();
    const first = {};
    let run = 0;
    let [dodges, had] = [0, 0]; // (how many times in all there's something to jump, or get out of the way of)
    for (let t = 0; t < 150; t += T) {
      Object.assign(c, { t: 20, next: 999, big: 999, poured: hard, need: 4 });
      ps.forEach((p, i) => (Object.assign(p.m, { x: 4 + i * 6, z: -242 - i * 3, y: UP, vx: 0, vz: 0 }), (p.c.hp = 100), (p.c.down = 0)));
      tickWorld(w, T);
      const legs = [c.pews.sweep, c.pews.pipes, c.field.rings.length].filter(Boolean).length;
      assert(legs <= 1, 'one at a time');
      const now = c.order.flung ?? c.order.now;
      if (now && c.order.n > had) {
        had = c.order.n;
        dodges += { pulse: PULSE.many[hard], sweep: SWEEP.laps[hard], pipes: PIPES.rows[hard], wall: hard > 2 ? 2 : 1 }[now] ?? c.mag.list.length * (now === 'back' ? 2 : 1);
      }
      if (now) {
        seen.add(now);
        if (first[now] === undefined && TOLD[now].length) {
          first[now] = c.order.lesson;
          assert(c.order.lesson, now + ' comes with an explanation');
        }
      }
      const key = now === 'throw' ? 'fling3' : TOLD[now]?.[0];
      const goes = { pulse: 'pulse', sweep: 'sweepgo', pipes: 'pipedown', wall: 'wallgo', throw: 'maglock', back: 'maglock' }[now];
      for (const e of w.log) if (e.t > w.time - T / 2 && e.k === goes && c.order.lesson) assert(!w.dir.lines.some((l) => l.id === key) && (w.dir.talking?.id !== key || w.time >= w.dir.talkTill - 1e-6), `${now}: not till she’s finished telling you`);
      run = Math.max(run, legs);
    }
    assert.deepEqual([...seen].sort(), [...new Set(SERVICE[hard])].sort(), 'all of it: ' + [...seen]);
    did.push(dodges);
  }
  // the Groom's four stages (Dec 25): the first's a practice; and after the second cable there's two rings, twice as many fridges, and the pews there and back
  assert(did[0] < did[1] * 0.6 && did[1] < did[2] * 0.75 && did[2] < did[3] * 0.9, 'more and more of it: ' + did);
  const lot = (hard) => { const a = go(4, { lay: 1, hard }); pickUp(a.w, a.c, hard, 'throw', a.ps); return a.c.mag.list.length; };
  const lots = [0, 1, 2, 3].map(lot);
  assert(lots[0] === 1 && lots[2] === 2 * lots[1] && lots[3] > lots[2], 'how many things: ' + lots);
  assert(PULSE.many[2] === 2 && SWEEP.laps[2] === 2 && PULSE.many[0] === 1 && SWEEP.laps[0] === 1 && K.cables === 4);
  assert([1, 2, 3].every((h) => [2, 4, 8, 12].every((n) => K.wave[h].most(n) > K.wave[h - 1].most(n))) && K.wave[0].most(4) <= 3);
  console.log(`  in two and a half minutes there are ${did.join(', ')} things to jump or dodge, stage by stage`);
  // everybody behind her? Nothing that only goes the other way
  {
    const a = go(4, { lay: 1, hard: 2 });
    a.c.poured = 2;
    const did = new Set();
    for (let t = 0; t < 90; t += T) {
      Object.assign(a.c, { t: 20, next: 999, big: 999 });
      a.ps.forEach((p, i) => (a.put(p, 4 + i * 6, -278), (p.c.hp = 100), (p.c.down = 0)));
      tickWorld(a.w, T);
      did.add(a.c.order.flung ?? a.c.order.now);
    }
    assert(did.has('sweep') && did.has('pulse') && did.has('throw') && !did.has('wall') && !did.has('pipes'), 'round the back: ' + [...did]);
  }
  // she's hit: it all stops, and the pews go home
  const a = go(4, { lay: 2, hard: 2 });
  a.P.sweep = startSweep(2, 0);
  putUpWall(a.w, a.c, 2, false);
  pulse(a.c, 2, GLASS, -266);
  a.run(2.2);
  assert(sweepAt(a.P.sweep).ph === 'go' && a.F.wall && a.F.rings.length);
  a.c.b.act = 'hit';
  tickWorld(a.w, T);
  assert(!a.F.wall && !a.F.rings.length && !a.P.pipes && sweepAt(a.P.sweep).ph === 'home', 'dropped');
  a.c.b.act = 'idle';
  a.run(2);
  assert(!a.P.sweep && [...Array(PEWS).keys()].every((k) => settled(a.P, k) && STAND.on[k]), 'back where they were');
  for (const id of [...Object.values(TOLD).flat(), 'dance1', 'dance2', 'plan1', 'plan2', 'wall2', 'wall3', 'sweep3', 'ring6']) assert(LINES[id], id);
  console.log('ok  the order of service');
}
