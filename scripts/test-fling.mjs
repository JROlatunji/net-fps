// What the bride picks up and throws (js/fling.js, when js/order.js says): each way she does it, that standing still gets you hit and moving gets you out of it, and
// when she drops the lot. node scripts/test-fling.mjs
import assert from 'node:assert/strict';
import { addPlayer, createWorld, tickWorld, worldEntities } from '../js/sim.js';
import { BRIDE as K, BRIDE_CP, GLASS, LAB, UP } from '../js/level2.js';
import { FLING, HEAPS, PH, dodge, pickUp, unpackFling } from '../js/fling.js';
import { INTERN, spawnHotdog } from '../js/horde.js';
import { LINES } from '../js/grace.js';

const T = 1 / 30;
const go = (n = 3, poured = 0) => {
  const w = createWorld({ map: LAB, seed: 4, startCp: BRIDE_CP });
  for (let i = 0; i < n; i++) addPlayer(w, 'p' + i, undefined, ['groom', 'bestman', 'maid', 'dj'][i % 4]);
  w.dir.told.add('wedding');
  tickWorld(w, T);
  const c = w.dir.c;
  const ps = [...w.players.values()];
  Object.assign(c, { act: 'belly', t: 5, recipe: 7, gut: null, poured, nextIn: 99 });
  ps.slice(0, poured).forEach((p) => (p.eaten = true));
  const put = (p, x, z) => Object.assign(p.m, { x, y: UP, z, vx: 0, vy: 0, vz: 0, g: 1 });
  const calm = () => {
    const h = w.horde;
    for (let i = 0; i < h.used; i++) if (h.on[i]) (h.on[i] = 0), h.alive--;
  };
  const run = (s, each, clear = true) => {
    for (let k = 0; k < s / T; k++) {
      if (clear) calm();
      ps.forEach((p, i) => !each.stay && put(p, 3 + i * 4, -238));
      if (each(k * T)) return true;
      tickWorld(w, T);
    }
    return false;
  };
  return { w, c, ps, put, run, hurt: (p) => p.c.maxHp - p.c.hp };
};
const lift = (all, mode, hard, to) => {
  const { w, c } = all;
  for (const id of ['fling1', 'fling2', 'fling3', 'fling4', 'pulse1', 'dance1', 'dance2']) w.dir.told.add(id);
  Object.assign(c.order, { cd: 99, flung: null, now: null });
  tickWorld(w, T);
  Object.assign(c.order, { flung: mode, cd: 99 });
  pickUp(w, c, hard, mode, to);
  // (just the one, to look at)
  c.mag.list.length = 1;
  return c.mag.list[0];
};
{
  // the first one: a power supply, one of them, once you've been told; it waits till she's finished; and it's said the once
  const { w, c, run } = go();
  for (const id of ['pulse1', 'dance1', 'dance2']) w.dir.told.add(id); // (one new thing at a time: scripts/test-chapel.mjs)
  assert(run(40, () => c.mag?.list.length), 'up it goes');
  assert(c.mag.list.length === 1 && HEAPS[c.mag.list[0].n][0] === 'supply' && c.b.act === 'lift');
  assert(run(20, () => w.log.some((e) => e.k === 'maglock')));
  assert(!w.dir.lines.some((l) => /^fling/.test(l.id)) && w.dir.told.has('fling3'), 'all said, before it comes');
  assert(run(5, () => !c.mag.list.length));
  assert(run(60, () => c.mag.list.length), 'and again');
}
for (const mode of ['throw', 'drop', 'back']) {
  const poured = mode === 'throw' || mode === 'drop' ? 0 : 2;
  const hard = poured ? 3 : 0;
  // stood still: hit, once, and no more than it says. Nobody else is
  const all = go(3, poured);
  const { w, c, ps, put, run, hurt } = all;
  const [x, z] = [GLASS + 5, -262];
  const o = lift(all, mode, hard, [ps[2]]);
  assert(run(12, () => (put(ps[2], x, z), !c.mag.list.length)), mode);
  const { dmg } = FLING;
  assert.equal(hurt(ps[2]), mode === 'back' ? 2 * dmg : dmg, mode + ': stood still'); // (and again, as it goes home)
  assert(!hurt(ps[0]) && !hurt(ps[1]), 'nobody else');
  assert.equal(o.hit.size, 1);
  // it locks, and you walk (5.5 m/s) the way a bot would, from a third of a second later: missed
  const b = go(3, poured);
  const q = lift(b, mode, hard, [b.ps[2]]);
  const me = { x, z };
  const free = b.ps[2];
  q.id = 1; // (one they'd see coming)
  let moved = 0;
  assert(b.run(12, () => {
    b.put(free, me.x, me.z);
    const ph = PH[q.ph];
    const s = ph === 'lock' && q.t < 0.34 ? null : dodge(b.c, free);
    if (s) {
      const [dx, dz] = [s[0] - me.x, s[2] - me.z];
      const l = Math.hypot(dx, dz) || 1;
      (me.x += (dx / l) * Math.min(l, 5.5 * T)), (me.z += (dz / l) * Math.min(l, 5.5 * T)), (moved += Math.min(l, 5.5 * T));
    }
    b.put(free, me.x, me.z);
    return !b.c.mag.list.length;
  }));
  assert(moved > 0.5 && !b.hurt(free), `${mode}: out of the way (${moved.toFixed(1)} m)`);
  console.log(`  ${mode}: ${dmg} if you stand there, and ${moved.toFixed(1)} m gets you out of it`);
}
{
  // later on it goes where you're going: keep running and it's got you
  for (const hard of [0, 3]) {
    const all = go(3, hard ? 2 : 0);
    const { c, ps, put, run, hurt } = all;
    lift(all, 'throw', hard, [ps[2]]);
    let x = 1;
    const was = {};
    run(9, () => {
      const o = c.mag.list[0];
      if (o && PH[o.ph] !== 'up') x = Math.min(27, x + 6 * T);
      put(ps[2], x, -264);
      ps[2].m.vx = 6;
      if (o && PH[o.ph] === 'lock') was.ahead = o.bx - x;
      return !c.mag.list.length;
    });
    if (hard) assert(was.ahead > -4, 'ahead of you');
    else assert.equal(hurt(ps[2]), 0, 'behind you');
  }
}
{
  // guests in the way of it get it too; and when she's sick, or the ring's wanted for something else, it's all dropped on the spot
  const all = go();
  const { w, c, ps, put, run } = all;
  const o = lift(all, 'throw', 0, [ps[2]]);
  run(9, () => (put(ps[2], 20, -262), PH[o.ph] === 'fly'));
  const i = w.horde.alive;
  spawnHotdog(w.horde, INTERN, { kind: 'drop', x: 20.5, y: UP, z: -262, from: 0, spread: 0 }, true, w.rand);
  assert(w.horde.alive === i + 1);
  const g = w.horde.on.lastIndexOf(1);
  const hp = w.horde.hp[g];
  run(2, () => (put(ps[2], 5, -240), w.horde.on[g] && Object.assign(w.horde.x, { [g]: 20.5 }) && Object.assign(w.horde.z, { [g]: -262 }), !c.mag.list.length), false);
  assert(!w.horde.on[g] || w.horde.hp[g] < hp, 'a guest');
  for (const how of [() => (c.act = 'vortex'), () => (c.b.act = 'hit')]) {
    Object.assign(c, { act: 'belly', t: 9 });
    c.b.act = 'idle';
    lift(all, 'throw', 0, [ps[2]]);
    run(1, () => (ps.forEach((p) => (p.c.hp = 100)), false));
    assert.equal(c.mag.list.length, 1);
    // what everybody's sent
    const br = worldEntities(w)['d:0'].br;
    const s = unpackFling(br.mg[0]);
    assert(s.kind === HEAPS[s.n][0] && s.mode === 'throw' && s.to === 'p2' && s.shut === FLING.lock[0]);
    how();
    tickWorld(w, T);
    assert(!c.mag.list.length && !worldEntities(w)['d:0'].br.mg, 'dropped');
  }
}
for (const id of ['fling1', 'fling2', 'fling3', 'fling4']) assert(LINES[id], id);
console.log('ok  what she throws');
