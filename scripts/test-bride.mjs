// Level 2's church (js/bride.js): the rules, and bots beating her. node scripts/test-bride.mjs [rules | how many bots]
import assert from 'node:assert/strict';
import { addPlayer, applyInput, createWorld, localSession, parseInput, tickWorld, worldEntities } from '../js/sim.js';
import { BotTeam } from '../js/bot.js';
import { BRIDE, BRIDE_CP, CHEM, CHEM_CP, GLASS, LAB, LAB_CP, PAD, UP, byGlass } from '../js/level2.js';
import { GUESTS, helping, menu, round } from '../js/bride.js';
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
      ticks(w, 1.6, () => (calm(), put(p, b.x, b.z - 1.2, Math.PI), p.c.swings++, (p.c.act = 1), w.dir.c.lit !== was || w.dir.c.act !== 'feed'));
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
    assert(ticks(w, SHOW.end + 1, () => (secs.push(1), w.dir.c.act !== 'show')) && w.dir.c.act === 'feed');
    assert(Math.abs(secs.length * T - SHOW.end) < 1.2 && ps[0].m.z === was, 'held still');
    for (const [, id] of SAYS) assert(LINES[id], id);
    assert(w.dir.told.has('wedding') && w.gates.pews === 0, 'and she’s been up the aisle');
    // seen it? Everybody says so, and it's skipped
    const q = go(2, { skip: false });
    ticks(q.w, 1.2);
    applyInput(q.w, 'p0', parseInput({ jump: true, dt: 0.02 }));
    assert(!ticks(q.w, 0.5, () => q.w.dir.c.act !== 'show'), 'not just the one of you');
    applyInput(q.w, 'p1', parseInput({ jump: true, dt: 0.02 }));
    assert(ticks(q.w, 0.5, () => q.w.dir.c.act === 'feed'), 'all of you');
  }
  {
    const { w, ps, put, calm, home, till, press, mix, get, look, throwIt, a, b } = go();
    const c = w.dir.c;
    for (let n = 0; n < 4; n++) {
      assert(till('feed'), 'hungry');
      const [menu_, same] = [menu(c.recipe), c.recipe];
      assert.equal(menu_.length, BRIDE.eats[n], 'so many of them');
      if (n === 0) {
        // the same again, till you've got it
        ticks(w, helping(2) + BRIDE.again + 3, () => (calm(), home(), false));
        assert(c.recipe === same && w.log.filter((e) => e.k === 'wedding' && e.what === 'munch').length > 2, 'and again');
        // not those: bang, and it's still the same ones
        const wrong = GUESTS.map((_, i) => 1 << i).filter((f) => !(same & f)).slice(0, 2);
        press(a[0], wrong[0]);
        press(a[0], wrong[0]);
        assert.equal(c.lit, 0, 'hit a lit one and it goes out');
        wrong.forEach((f) => press(a[0], f));
        ticks(w, 1);
        assert(c.act === 'feed' && !c.lit && c.recipe === same && w.log.some((e) => e.k === 'chemboom' && e.why === 'bad'));
      }
      assert(mix([a[0], b[0]]), 'there it is');
      ps.forEach((p) => (p.mut = false));
      const [one, two] = n % 2 ? [b[0], a[0]] : [a[0], b[0]];
      assert(get(one), 'got it');
      const her = c.b;
      const at = (r, t) => [her.x + Math.sin(t) * r, her.z + Math.cos(t) * r];
      // she comes round to face whoever's got it
      ticks(w, 4, () => (calm(), (her.cd = 9), (c.fuse = 8), put(one, ...at(7.5, 2)), put(two, ...at(6, 2 + Math.PI - 0.4)), false));
      assert(round(her, one.m) > 0.95, 'she can’t look away');
      assert(Math.hypot(one.m.px, one.m.pz) > 1, 'and it’s dragging them in');
      if (n === 0) {
        // from the front? No
        put(two, 3, -243.3);
        look(one, her);
        assert(!throwIt(one) && w.log.some((e) => e.k === 'say' && e.id === 'far2'), 'not from there');
        put(two, ...at(6, Math.atan2(one.m.x - her.x, one.m.z - her.z) + Math.PI - 0.4));
      }
      // round her, to the one behind
      look(one, two.m);
      assert(throwIt(one) && c.act === 'fly' && c.to === two.id, 'round her');
      let close = 99;
      assert(ticks(w, 3, () => (calm(), c.act === 'fly' && (close = Math.min(close, Math.hypot(c.at[0] - her.x, c.at[2] - her.z))), c.act === 'held')) && c.by === two.id);
      assert(close > 1.8, 'and not through her: ' + close.toFixed(1));
      look(two, her);
      assert(throwIt(two) && ticks(w, 2, () => (calm(), c.poured > n)), 'and into her back');
      if (n < 3) assert(c.act === 'hurt');
    }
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
  {
    // on your own you can't get round her with it, however you run
    const { w, put, calm, till, mix, get, a, ps } = go();
    const c = w.dir.c;
    till('feed');
    mix(a);
    get(a[0]);
    let best = 1;
    let t = 0;
    for (const r of [3.4, 4.2, 5.5]) for (let k = 0; k < 240; k++) {
      t += (CHEM.carry * T) / r;
      calm();
      c.fuse = 8;
      put(a[0], c.b.x + Math.sin(t) * r, c.b.z + Math.cos(t) * r);
      ps.slice(1).forEach((p, n) => put(p, 2 + n, -238.3));
      tickWorld(w, T);
      if (k > 90) best = Math.min(best, round(c.b, a[0].m));
    }
    console.log('  running rings round her: as far round as', best.toFixed(2), '(behind is', BRIDE.behind + ')');
    assert(best > BRIDE.behind + 0.15);
  }
  {
    // dragged: you slide, unless there's something in the way. And you can walk against it
    const { w, put, calm, a, till } = go();
    w.dir.cut = 3;
    w.dir.c.poured = 3;
    till('feed');
    const p = a[0];
    const slide = (x, z, f) => {
      put(p, x, z);
      const from = p.m.z;
      for (let k = 0; k < 60; k++) {
        calm();
        w.dir.c.meal = 2;
        tickWorld(w, T);
        for (let q = 0; q < 2; q++) applyInput(w, p.id, parseInput({ f, yaw: Math.PI, dt: T / 2 }));
      }
      return from - p.m.z;
    };
    const [free, behind, away] = [slide(GLASS, -243.3, 0), slide(3.4, -245.6, 0), slide(GLASS, -250.3, 1)];
    console.log(`  two seconds of it: ${free.toFixed(1)} m up the aisle, ${behind.toFixed(1)} behind a pew, ${away.toFixed(1)} walking away`);
    assert(free > 6 && behind < 0.6 && away < 0);
  }
  {
    // out of the bar and into the church
    const { w, ps, put } = go(4, { cp: CHEM_CP });
    w.dir.c.done = w.dir.t;
    assert(ticks(w, 40, () => (ps.forEach((p, n) => (put(p, GLASS + n * 0.4 - 0.6, CHEM.z0 - 3.5), (p.c.hp = p.c.maxHp))), w.dir.stage === 'bride')) && w.checkpoint === BRIDE_CP, 'on into the church');
  }
  for (const id of ['late1', 'feed1', 'feed5', 'bad1', 'made1', 'made2', 'drag1', 'drag2', 'far2', 'cut1', 'cut2', 'cut3', 'chest1', 'gone1', 'gone3', 'loot1', 'go1', 'go2', 'fly1', 'fly2', 'fly3', 'mag10']) assert(LINES[id], id);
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
}
