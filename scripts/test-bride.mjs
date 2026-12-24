// Level 2's reactor hall (js/bride.js): the rules, and bots beating her. node scripts/test-bride.mjs [rules | how many bots]
import assert from 'node:assert/strict';
import { addPlayer, createWorld, localSession, tickWorld, worldEntities } from '../js/sim.js';
import { BotTeam } from '../js/bot.js';
import { BRIDE, BRIDE_CP, CHEM, CHEM_CP, GLASS, LAB, UP, byGlass, sideOf } from '../js/level2.js';
import { DRESSED, RAT, INTERN } from '../js/horde.js';
import { LINES } from '../js/grace.js';

const T = 1 / 30;
const worldEntitiesOf = (w) => Object.entries(worldEntities(w)).filter(([k]) => k.startsWith('c:'));
const only = process.argv[2];
const ticks = (w, s, each) => {
  for (let k = 0; k < s / T; k++) {
    tickWorld(w, T);
    if (each?.()) return true;
  }
  return false;
};
if (!only || only === 'rules') {
  const go = (n = 4, cp = BRIDE_CP) => {
    const w = createWorld({ map: LAB, seed: 4, startCp: cp });
    for (let i = 0; i < n; i++) addPlayer(w, 'p' + i, undefined, ['groom', 'bestman', 'maid', 'dj'][i % 4]);
    ticks(w, 0.3);
    const ps = [...w.players.values()];
    const put = (p, x, z, yaw = 0) => Object.assign(p.m, { x, y: UP, z, yaw, vx: 0, vy: 0, vz: 0 });
    const well = () => ps.forEach((p) => !p.c.down && (p.c.hp = p.c.maxHp));
    // (each side in its own corner, out of her way)
    const home = () => ps.forEach((p, k) => put(p, byGlass(p.side, 9 + k), -200));
    const till = (act, s = 90) => ticks(w, s, () => (well(), home(), w.dir.c.act === act));
    const press = (p, fit) => {
      const b = BRIDE.buttons[p.side].find((o) => o.fit === fit);
      const from = w.dir.c.picks[p.side];
      ticks(w, 1.6, () => (well(), clear(), put(p, b.x, b.z - 1.2, Math.PI), p.c.swings++, (p.c.act = 1), w.dir.c.picks[p.side] !== from));
      p.c.act = 0;
    };
    const clear = () => {
      const h = w.horde;
      for (let i = 0; i < h.used; i++) if (h.on[i]) (h.on[i] = 0), h.alive--;
    };
    return { w, ps, put, well, home, till, press, clear, a: ps.filter((p) => p.side === 0), b: ps.filter((p) => p.side === 1) };
  };
  {
    const { w, ps, put, well, home, till, press, clear, a, b } = go();
    const c = w.dir.c;
    assert(a.length === 2 && b.length === 2 && c.act === 'meet' && c.b.act === 'lie', 'she’s lying there');
    assert(till('find'), 'he wakes her, and then it starts');
    assert([...worldEntitiesOf(w)].every(([, v]) => v.sd !== undefined), 'everybody’s screen knows whose side they’re on');
    assert(c.b.act !== 'lie' && w.gates.veil === 1, 'up she gets, and so does the glass');
    assert(c.sets[0].filter((f) => c.sets[1].includes(f)).join() === String(c.common), 'one costume on both sides, and only one');
    assert(ticks(w, 12, () => (well(), home(), c.dress.flat().every((o) => o.id))), 'they all turn up');
    const h = w.horde;
    for (const s of [0, 1]) for (const o of c.dress[s]) assert(sideOf(h.x[h.id.indexOf(o.id)]) === s && h.kind[h.id.indexOf(o.id)] === DRESSED, 'on their own side');
    // wrong: it blows up, and they change
    const was = JSON.stringify(c.sets);
    press(a[0], c.sets[0].find((f) => f !== c.common));
    press(b[0], c.common);
    assert(c.picks[0] && c.picks[1], 'both hit one');
    ticks(w, 1);
    assert(c.act === 'find' && c.mess === 1 && JSON.stringify(c.sets) !== was && !c.picks[0], 'not that one');
    // right: and carry it. Four times
    for (let n = 0; n < 4; n++) {
      home();
      clear();
      press(a[0], c.common);
      press(b[0], c.common);
      assert(ticks(w, 2, () => (well(), clear(), c.act === 'ready')), 'there it is');
      assert(w.gates.veil === 0, 'and the glass is down');
      const [x, z] = BRIDE.plugs[n];
      ticks(w, 0.3);
      ps.forEach((p) => (p.mut = false));
      const [one, two] = n % 2 ? [b[0], a[0]] : [a[0], b[0]];
      put(one, BRIDE.stand.x, BRIDE.stand.z + 1.2);
      one.c.useHeld = true;
      assert(ticks(w, 1, () => (well(), clear(), c.act === 'held')), 'got it');
      one.c.useHeld = false;
      if (n === 1) {
        // (hang on to it, and it goes off; but the costumes are the same ones)
        const same = c.common;
        assert(ticks(w, 9, () => (well(), clear(), c.act === 'sides')) && c.poured === 1 && c.common === same, 'dropped it');
        assert(till('find', 20) && c.common === same);
        press(a[0], c.common), press(b[0], c.common);
        assert(ticks(w, 2, () => (well(), clear(), c.act === 'ready')));
        ps.forEach((p) => (p.mut = false));
        put(one, BRIDE.stand.x, BRIDE.stand.z + 1.2);
        one.c.useHeld = true;
        ticks(w, 1, () => (well(), clear(), c.act === 'held'));
        one.c.useHeld = false;
      }
      c.b.cd = 99;
      const spot = [x, z + 5];
      const throwAt = (p, tx, tz) => {
        ticks(w, 0.5, () => (clear(), well(), (c.b.cd = 99)));
        p.m.yaw = Math.atan2(p.m.x - tx, p.m.z - tz);
        p.c.atk = true;
        const did = ticks(w, 0.5, () => (clear(), c.act !== 'held'));
        p.c.atk = false;
        return did;
      };
      put(one, spot[0], spot[1] + 1);
      put(two, spot[0] + (x < GLASS ? 5 : -5), spot[1] + 1);
      assert(throwAt(one, two.m.x, two.m.z) && c.act === 'fly' && c.to === two.id, 'across');
      assert(ticks(w, 2, () => (clear(), well(), c.act === 'held')) && c.by === two.id && one.mut, 'and caught');
      put(two, spot[0], spot[1]);
      const hp = c.poured;
      assert(throwAt(two, x, z) && ticks(w, 2, () => (clear(), well(), c.poured > hp)), 'and at the cable');
      assert(c.cut & (1 << n), 'that one');
      if (n < 3) assert(c.act === 'sides' && till('find', 20), 'and round again');
    }
    assert(c.act === 'end' && c.b.act === 'fall' && !w.horde.alive, 'down she goes');
    home();
    ticks(w, 4);
    assert(c.loot && !c.got, 'they’re there to take');
    for (const n of [0, 1]) {
      put(a[n], c.loot[n][0], c.loot[n][1]);
      a[n].c.useHeld = true;
      ticks(w, 0.2);
      a[n].c.useHeld = false;
    }
    assert(c.done && c.got === 3, 'got them both');
    assert(ticks(w, 25, () => w.dir.told.has('got3')), 'off to the rocket');
    assert(worldEntities(w));
    const pack = JSON.stringify(worldEntities(w)).length;
    console.log('  sent:', pack, 'bytes');
  }
  {
    // out of the lab and into the hall
    const { w, ps, put, well } = go(4, CHEM_CP);
    w.dir.c.done = w.dir.t;
    assert(ticks(w, 40, () => (well(), ps.forEach((p, n) => put(p, GLASS + n * 0.4 - 0.6, CHEM.z0 - 3.5)), w.dir.stage === 'bride')) && w.checkpoint === BRIDE_CP, 'on into the reactor hall');
    ticks(w, 0.2);
    assert(ps.every((p) => p.m.z < BRIDE.z1), 'all in');
  }
  {
    // she hits, where she swings; and nobody carries it all the way there alone
    const { w, ps, put, till, clear, a, well } = go();
    till('find');
    const { b } = w.dir.c;
    put(a[0], byGlass(0, 2), BRIDE.home.z + 3);
    assert(ticks(w, 15, () => (clear(), put(a[0], byGlass(0, 2), b.z + 3), a[0].c.hp < a[0].c.maxHp)), 'too near');
    const { pathDist } = await import('../js/nav.js');
    w.dir.c.act = 'ready';
    ticks(w, 0.2);
    for (const [x, z] of BRIDE.plugs) {
      const far = pathDist('p' + x + z, BRIDE.stand.x, UP, BRIDE.stand.z - 2, x, UP, z + 2.4, w.time);
      console.log(`  a cable's ${far.toFixed(0)} m off; one person gets ${(CHEM.fuse * CHEM.carry).toFixed(0)}, and a throw's ${BRIDE.reach}`);
      assert(far - (BRIDE.reach - 2.4) > CHEM.fuse * CHEM.carry, 'it takes two');
      assert(far < 2 * CHEM.fuse * CHEM.carry, 'but not three');
    }
  }
  for (const id of ['bride1', 'bride9', 'made1', 'bad1', 'cut1', 'cut1b', 'cut2', 'cut3', 'fall1', 'got3', 'mag10']) assert(LINES[id], id);
  assert(RAT && INTERN !== undefined);
  console.log('ok  rules');
}
for (const n of only === 'rules' ? [] : only ? [Number(only)] : [2, 4, 7]) {
  const s = localSession({ map: LAB, char: 'groom', seed: Number(process.env.SEED ?? 3), startCp: BRIDE_CP });
  const bots = new BotTeam(s);
  for (const c of ['bestman', 'maid', 'dj', 'caterer', 'photo', 'crasher', 'manager'].slice(0, n)) bots.add(c);
  const w = s.world;
  w.players.delete(s.myId);
  const why = {};
  let [t, passes, wipes, most, downs] = [0, 0, 0, 0, 0];
  let act = '';
  for (; t < 900 && !w.dir.c?.done; t += 1 / 60) {
    bots.step(1 / 60);
    s.step?.(1 / 60);
    if (Math.floor(t * 30) === Math.floor((t - 1 / 60) * 30)) continue;
    tickWorld(w, T);
    for (const e of w.log) if (e.t > w.time - T / 2) {
      if (e.k === 'chemboom') why[e.why] = (why[e.why] ?? 0) + 1;
      if (e.k === 'chemthrow') passes++;
      if (e.k === 'wipe') wipes++;
      if (e.k === 'down') downs++;
    }
    most = Math.max(most, w.horde.alive);
    if (process.env.LOG && w.dir.c?.act !== act) console.log(t.toFixed(1), (act = w.dir.c?.act), 'cut', w.dir.c?.poured, 'by', w.dir.c?.by);
  }
  console.log(`${n} bots: ${w.dir.c?.done ? 'beat her' : 'NOT done'} in ${t.toFixed(0)} s, ${passes} thrown, went off ${JSON.stringify(why)}, ${downs} downs, ${wipes} wipes, ${most} about at most`);
  assert(w.dir.c?.done, 'the bots can do it');
}
