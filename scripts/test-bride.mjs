// Level 2's church (js/bride.js): the rules, and bots beating her. node scripts/test-bride.mjs [rules | how many bots]
import assert from 'node:assert/strict';
import { addPlayer, applyInput, createWorld, localSession, parseInput, tickWorld, worldEntities } from '../js/sim.js';
import { BotTeam } from '../js/bot.js';
import { BELLY, BRIDE, BRIDE_CP, CHEM_CP, GLASS, GULP, LAB, LAB_CP, PAD, UP, byGlass, CHEM, inBelly } from '../js/level2.js';
import { GUESTS, RING, hot, menu } from '../js/bride.js';
import { END, LAUNCH, SAYS, SHOW } from '../js/bridecut.js';
import { LINES } from '../js/grace.js';

const T = 1 / 30;
const only = process.argv[2];
const ticks = (w, s, each) => {
  for (let k = 0; k < s / T; k++) {
    tickWorld(w, T);
    if (each?.()) return true;
  }
  return false;
};
if (!only || only === 'rules') {
  const go = (n = 4, { cp = BRIDE_CP, skip = true } = {}) => {
    const w = createWorld({ map: LAB, seed: 4, startCp: cp });
    for (let i = 0; i < n; i++) addPlayer(w, 'p' + i, undefined, ['groom', 'bestman', 'maid', 'dj'][i % 4]);
    if (skip && cp === BRIDE_CP) w.dir.told.add('wedding'), ticks(w, 0.1), Object.assign(w.dir.c, { act: 'hurt', t: 0 });
    ticks(w, 0.2);
    const ps = [...w.players.values()];
    const put = (p, x, z, yaw = 0) => Object.assign(p.m, { x, y: UP, z, yaw, vx: 0, vy: 0, vz: 0 });
    const calm = () => {
      ps.forEach((p) => !p.c.down && (p.c.hp = p.c.maxHp));
      const h = w.horde;
      for (let i = 0; i < h.used; i++) if (h.on[i]) (h.on[i] = 0), h.alive--;
    };
    const home = () => ps.forEach((p, k) => put(p, byGlass(p.side, 9 + k), -238.3));
    const till = (act, s = 30) => ticks(w, s, () => (calm(), home(), w.dir.c.act === act));
    const press = (p, fit) => {
      const b = BRIDE.buttons.find((o) => o.fit === fit);
      const was = w.dir.c.lit;
      ticks(w, 1.6, () => (calm(), put(p, b.x, b.z - 1.2, Math.PI), p.c.swings++, (p.c.act = 1), w.dir.c.lit !== was || w.dir.c.act !== 'belly'));
      p.c.act = 0;
    };
    const mix = (who) => {
      menu(w.dir.c.recipe).forEach((n, k) => press(who[k % who.length], 1 << n));
      return ticks(w, 1.5, () => (calm(), w.dir.c.act === 'ready'));
    };
    const get = (p) => {
      put(p, BRIDE.stand.x, BRIDE.stand.z - 1.2);
      p.c.useHeld = true;
      const got = ticks(w, 1, () => (calm(), w.dir.c.act === 'held'));
      p.c.useHeld = false;
      return got;
    };
    const look = (p, o) => (p.m.yaw = Math.atan2(p.m.x - o.x, p.m.z - o.z));
    const throwIt = (p, s = 0.6) => {
      p.c.atk = false;
      ticks(w, 0.1, () => (calm(), false));
      p.c.atk = true;
      const did = ticks(w, s, () => (calm(), w.dir.c.act !== 'held'));
      p.c.atk = false;
      return did;
    };
    return { w, ps, put, calm, home, till, press, mix, get, look, throwIt, a: ps.filter((p) => p.side === 0), b: ps.filter((p) => p.side === 1) };
  };
  {
    // the wedding: everybody's held still till it's over, all of it gets said, and it's only the once
    const { w, ps } = go(3, { skip: false });
    assert.equal(w.dir.c.act, 'show');
    applyInput(w, 'p0', parseInput({ f: 1, dt: 0.05 }));
    const was = ps[0].m.z;
    const secs = [];
    assert(ticks(w, SHOW.end + 1, () => (secs.push(1), w.dir.c.act !== 'show')) && w.dir.c.act === 'ring');
    assert(Math.abs(secs.length * T - SHOW.end) < 1.2 && ps[0].m.z === was, 'held still');
    for (const [, id] of SAYS) assert(LINES[id], id);
    assert(w.dir.told.has('wedding') && w.gates.pews === 0, 'and she’s been up the aisle');
    // seen it? Everybody says so, and it's skipped
    const q = go(2, { skip: false });
    ticks(q.w, 1.2);
    applyInput(q.w, 'p0', parseInput({ jump: true, dt: 0.02 }));
    assert(!ticks(q.w, 0.5, () => q.w.dir.c.act !== 'show'), 'not just the one of you');
    applyInput(q.w, 'p1', parseInput({ jump: true, dt: 0.02 }));
    assert(ticks(q.w, 0.5, () => q.w.dir.c.act === 'ring'), 'all of you');
  }
  // into the ring with p; and it lets go of them where they land
  const goIn = ({ w, put, home, calm }, p) => ticks(w, 3, () => (calm(), w.dir.c.act === 'ring' && (home(), put(p, RING.x, RING.z)), w.dir.c.act !== 'ring'));
  {
    const all = go();
    const { w, ps, put, calm, home, till, press, mix, get, look, throwIt } = all;
    const c = w.dir.c;
    assert.equal(c.need, 4, 'a cable each');
    const seen = [];
    for (let n = 0; n < 4; n++) {
      assert(till('ring'), 'the ring');
      const p = ps[n];
      assert(goIn(all, p) && c.act === 'belly' && c.gut === p.id && inBelly(p.m) && p.eaten && p.inside, 'eaten');
      assert.equal(menu(c.recipe).length, 3, 'three kinds');
      seen.push(c.recipe);
      // held still on the way down; then the three kinds turn up, and nothing else, and they can't get at anybody outside, nor these at them
      assert(!ticks(w, GULP - 0.5, () => (home(), put(p, BELLY.x, BELLY.z + 2), w.horde.on.some((on, i) => on && inBelly({ z: w.horde.z[i] })))), 'nobody till you’ve landed');
      const kinds = new Set();
      ticks(w, 9, () => {
        ps.forEach((q) => q !== p && !q.c.down && ((q.c.hp = q.c.maxHp), put(q, byGlass(q.side, 9), -238.3)));
        p.c.hp = p.c.maxHp;
        put(p, BELLY.x, BELLY.z + 4);
        const h = w.horde;
        for (let i = 0; i < h.used; i++) if (h.on[i] && inBelly({ z: h.z[i] })) kinds.add(GUESTS.indexOf(h.kind[i])), assert(Math.abs(h.x[i] - BELLY.x) < BELLY.w && Math.abs(h.z[i] - BELLY.z) < BELLY.d, 'and in the room');
      });
      assert.deepEqual([...kinds].sort(), menu(c.recipe), 'one of each, always');
      if (n === 0) {
        // the wrong three: bang; the one inside's still inside
        const wrong = GUESTS.map((_, i) => 1 << i).filter((f) => !(c.recipe & f));
        const by = ps[1];
        const at = p.m.z;
        for (const f of wrong) (calm(), press(by, f));
        ticks(w, 1);
        assert(c.act === 'belly' && !c.lit && p.inside && Math.abs(p.m.z - at) < 8 && w.log.some((e) => e.k === 'chemboom' && e.why === 'bad'), 'not those');
        press(by, 1 << menu(c.recipe)[0]);
        press(by, 1 << menu(c.recipe)[0]);
        assert.equal(c.lit, 0, 'hit a lit one and it goes out');
      }
      const others = ps.filter((q) => q !== p);
      assert(mix(others), 'brewed');
      assert(!p.inside && !inBelly(p.m) && !c.gut && p.eaten, 'and out they come');
      // four pairs of hands, no two the same; and till then it's no use to anybody
      const line = [others[0], others[1], p, others[2]];
      line.forEach((q, k) => put(q, 4 + k * 5, -243.8));
      assert(get(line[0]));
      const her = c.b;
      line.forEach((q, k) => {
        const spot = (o, m) => put(o, 5 + m * 5, -245.2);
        const stay = () => (calm(), (c.fuse = 7), (her.cd = 9), line.forEach(spot));
        assert.equal(c.by, q.id);
        assert.equal(c.hands, k + 1);
        if (k === 3) return;
        assert(!hot(c));
        if (k === 0 && n === 0) {
          ticks(w, 0.7, () => (stay(), put(q, her.x, her.z - 6), (her.yaw = 0), look(q, her), (q.c.atk = c.t > 0.5), false));
          assert(c.act === 'held' && w.log.some((e) => e.k === 'say' && e.id === 'weak1'), 'not charged yet');
          q.c.atk = false;
        }
        q.c.atk = false;
        ticks(w, 0.6, stay);
        line.forEach(spot);
        look(q, line[k + 1].m);
        q.c.atk = true;
        assert(ticks(w, 0.5, () => (stay(), look(q, line[k + 1].m), c.act === 'fly')) && c.to === line[k + 1].id, 'thrown');
        q.c.atk = false;
        assert(ticks(w, 2, () => (stay(), c.act === 'held')), 'and caught');
      });
      assert(hot(c), 'charged');
      const last = line[3];
      last.c.atk = false;
      const back = () => (calm(), (c.fuse = 7), (her.cd = 9), others.concat(p).forEach((q, k) => q !== last && put(q, 4 + k, -238.3)), put(last, her.x - Math.sin(her.yaw) * 6, her.z - Math.cos(her.yaw) * 6), look(last, her), false);
      ticks(w, 0.6, back);
      last.c.atk = true;
      assert(ticks(w, 0.5, () => (back(), c.act === 'fly')) && ticks(w, 2, () => (calm(), c.poured > n)), 'and into her back');
      last.c.atk = false;
      if (n < 3) assert(c.act === 'hurt');
    }
    const [a, b] = [ps.filter((p) => p.side === 0), ps.filter((p) => p.side === 1)];
    assert(new Set(seen).size > 1, 'not the same three every time');
    // her chest: the more of you, the quicker
    assert.equal(c.act, 'open');
    const pull = (who) => {
      c.pull = 0;
      let t = 0;
      for (; t < 20 && c.pull < 0.9; t += T) {
        calm();
        ps.forEach((p, k) => (put(p, c.b.x + (k - 1.5) * 0.6, c.b.z + 2.6), (p.c.useHeld = who.includes(p))));
        tickWorld(w, T);
      }
      return t;
    };
    const [alone, both] = [pull([a[0]]), pull(ps)];
    console.log(`  her power supply: ${alone.toFixed(1)} s on your own, ${both.toFixed(1)} s with all four of you`);
    assert(alone < 12 && both < alone / 2.5);
    assert(ticks(w, 3, () => c.act === 'fall') && c.got & 2);
    ps.forEach((p) => (p.c.useHeld = false));
    assert(ticks(w, END.end + 1, () => c.act === 'loot') && ticks(w, 0.2) === false && w.gates.apse === 0, 'down she comes, and so does the wall');
    put(a[0], ...BRIDE.loot);
    a[0].c.useHeld = true;
    assert(ticks(w, 0.5, () => c.act === 'go') && c.got === 3);
    // aboard: all of you, or it waits
    ps.slice(1).forEach((p, k) => put(p, PAD.x - 1 + k, PAD.z));
    put(ps[0], PAD.x, PAD.z1 - 3);
    assert(!ticks(w, 5, () => c.act !== 'go') && c.in === 3);
    put(ps[0], PAD.x, PAD.z - 1);
    assert(ticks(w, 1, () => c.act === 'launch'));
    assert(ticks(w, LAUNCH.end + 1, () => w.dir.stage === 'demo'), 'and that’s level 2');
    console.log('  sent:', JSON.stringify(worldEntities(w)).length, 'bytes');
    assert(ticks(w, 20, () => w.dir.card), 'the scorecard');
    applyInput(w, 'p0', parseInput({ replay: true, dt: 0.02 }));
    ticks(w, 0.2);
    assert(w.dir.stage === 'lab' && w.checkpoint === LAB_CP, 'again? From the train');
  }
  // the ray, whichever way you ask for it: that's everybody, wherever they are. And you're back at the ring, with what's off her still off
  for (const why of ['none', 'twice']) {
    const all = go();
    const { w, ps, put, calm, home, till } = all;
    w.dir.cut = 1;
    ps[0].eaten = true;
    w.dir.c.poured = 1;
    till('ring');
    if (why === 'twice') assert(goIn(all, ps[0]));
    else assert(ticks(w, BRIDE.ring.first + 1, () => (calm(), home(), w.dir.c.act !== 'ring')));
    assert(w.dir.c.act === 'ray' && w.dir.c.why === why, why);
    ps.forEach((p, k) => put(p, 3 + k * 7, -238 - k * 12));
    assert(ticks(w, BRIDE.ray.aim + BRIDE.ray.over + 0.2, () => ps.every((p) => p.c.down)), 'every one of you');
    assert(ticks(w, 12, () => w.dir.c.act === 'hurt' && ps.every((p) => !p.c.down)), 'again');
    assert(w.dir.c.poured === 1 && w.dir.c.need === 4 && ps[0].eaten && ps.slice(1).every((p) => !p.eaten));
  }
  {
    // the ring drags you, but you can walk away from it, and it never takes you the last step
    const { w, ps, put, calm, till } = go();
    w.dir.cut = w.dir.c.poured = 3;
    ps.slice(0, 3).forEach((p) => (p.eaten = true));
    till('ring');
    const slide = (p, z, f, s = 3) => {
      put(p, GLASS, z);
      for (let k = 0; k < s * 30; k++) {
        calm();
        w.dir.c.t = 4;
        tickWorld(w, T);
        for (let q = 0; q < 2; q++) applyInput(w, p.id, parseInput({ f, yaw: Math.PI, dt: T / 2 }));
      }
      return z - p.m.z;
    };
    const [stood, away] = [slide(ps[0], -254, 0), slide(ps[0], -254, 1)];
    slide(ps[0], -258, 0, 12);
    console.log(`  the ring at its worst: 3 s of it is ${stood.toFixed(1)} m stood still, ${away.toFixed(1)} walking away`);
    assert(stood > 1.5 && away < -5 && w.dir.c.act === 'ring', 'stood still for ever, and not eaten twice');
  }
  {
    // dead in there: out you come, and it doesn't count. And somebody leaves, or turns up: a cable less, a cable more
    const all = go(5);
    const { w, ps, till, home, calm } = all;
    const c = w.dir.c;
    till('ring');
    assert.equal(c.need, 5);
    goIn(all, ps[2]);
    ticks(w, GULP + 0.5, () => (calm(), home, false));
    w.hurt(ps[2], 9999, 0, 0, true);
    ticks(w, 0.1);
    assert(!ps[2].inside && !ps[2].eaten && !inBelly(ps[2].m) && ps[2].c.down && c.poured === 0 && c.need === 5 && w.dir.told.size, 'died');
    assert(till('ring') && c.need === 5);
    w.players.delete('p4');
    ticks(w, 0.1);
    assert.equal(c.need, 4);
    addPlayer(w, 'late', undefined, 'crasher');
    ticks(w, 0.1);
    assert.equal(c.need, 5);
    // whoever's inside goes home: the ring's straight back
    ps.pop();
    goIn(all, ps[1]);
    w.players.delete('p1');
    ps.splice(1, 1);
    ticks(w, 0.1);
    assert(c.act === 'ring' && c.need === 4);
  }
  {
    // dropped, on the way: the same three again, and nobody has to go back in for them
    const all = go();
    const { w, ps, calm, till, mix, get } = all;
    const c = w.dir.c;
    till('ring');
    goIn(all, ps[0]);
    ticks(w, GULP + 1, calm);
    mix(ps.slice(1));
    const was = c.recipe;
    get(ps[1]);
    c.fuse = 0.01;
    ticks(w, 0.2, () => (calm(), false));
    assert(c.act === 'belly' && !c.gut && c.recipe === was && ps.every((p) => !p.mut), 'again');
    assert(mix(ps) && c.poured === 0);
  }
  {
    // out of the bar and into the church
    const { w, ps, put } = go(4, { cp: CHEM_CP });
    w.dir.c.done = w.dir.t;
    assert(ticks(w, 40, () => (ps.forEach((p, n) => (put(p, GLASS + n * 0.4 - 0.6, CHEM.z0 - 3.5), (p.c.hp = p.c.maxHp))), w.dir.stage === 'bride')) && w.checkpoint === BRIDE_CP, 'on into the church');
  }
  for (const id of ['late1', 'made1b', 'ring1', 'ring2', 'ring3', 'ring4', 'ring5', 'ray1', 'ray2', 'belly1', 'belly6', 'shout1', 'shout2', 'bad1', 'again2', 'died1', 'made1', 'made2', 'made3', 'hot1', 'weak1', 'far2', 'cut1', 'cut2', 'cut3', 'chest1', 'gone1', 'gone3', 'loot1', 'go1', 'go2', 'fly1', 'fly2', 'fly3', 'mag10', 'sees7', 'sees56']) assert(LINES[id], id);
  assert(!Object.values(LINES).some(([, t]) => /power supply/.test(t) && /rocket/.test(t)), 'it’s the magnet’s');
  console.log('ok  rules');
}
for (const n of only === 'rules' ? [] : only ? [Number(only)] : [2, 4, 7]) {
  const s = localSession({ map: LAB, char: 'groom', seed: Number(process.env.SEED ?? 3), startCp: BRIDE_CP });
  const bots = new BotTeam(s);
  for (const c of ['bestman', 'maid', 'dj', 'caterer', 'photo', 'crasher', 'manager'].slice(0, n)) bots.add(c);
  const w = s.world;
  w.players.delete(s.myId);
  w.dir.told.add('wedding');
  Object.assign(w.dir.c, { act: 'hurt', t: 0 });
  const why = {};
  let [t, passes, wipes, downs, most] = [0, 0, 0, 0, 0];
  const cords = [];
  let act = '';
  for (; t < 900 && w.dir.stage === 'bride'; t += 1 / 60) {
    bots.step(1 / 60);
    s.step?.(1 / 60);
    if (Math.floor(t * 30) === Math.floor((t - 1 / 60) * 30)) continue;
    tickWorld(w, T);
    for (const e of w.log) if (e.t > w.time - T / 2) {
      if (e.k === 'chemboom') why[e.why] = (why[e.why] ?? 0) + 1;
      if (e.k === 'chemthrow') passes++;
      if (e.k === 'wipe') wipes++;
      if (e.k === 'down') downs++;
      if (e.k === 'cableoff') cords.push(Math.round(t));
    }
    most = Math.max(most, w.horde.alive);
    if (process.env.LOG && w.dir.c?.act !== act) console.log(t.toFixed(1), (act = w.dir.c?.act), 'cords gone', w.dir.c?.poured, 'by', w.dir.c?.by);
  }
  console.log(`${n} bots: ${w.dir.stage === 'demo' ? 'in space' : 'NOT done, ' + w.dir.c?.act} in ${t.toFixed(0)} s (cords at ${cords.join(', ')}), ${passes} thrown, went off ${JSON.stringify(why)}, ${downs} downs, ${wipes} wipes, ${most} about at most`);
  assert(w.dir.stage === 'demo', 'the bots can do it');
  assert.equal(cords.length, n, 'a cable each');
}
