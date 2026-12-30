// Level 2's chemistry lab (js/chem.js): the rules, and bots getting through it. node scripts/test-chem.mjs [rules | how many bots]
import { solidAt } from '../js/geo.js';
import assert from 'node:assert/strict';
import { addPlayer, createWorld, localSession, tickWorld, worldEntities } from '../js/sim.js';
import { BotTeam } from '../js/bot.js';
import { CHEM, CHEM_CP, LAB, UP } from '../js/level2.js';
import { lineTime } from '../js/grace.js';
import { SHOW, filmAt } from '../js/barcut.js';
import { mayCatch, switches , lobTo } from '../js/chem.js';
import { RAT, BREAKER, DRUNK, damageHotdog, spawnHotdog } from '../js/horde.js';

const T = 1 / 30;
// (how many there are, not counting the drunk ones)
const sober = (w) => [...w.horde.kind].filter((k, i) => i < w.horde.used && w.horde.on[i] && k !== DRUNK).length;
const ticks = (w, s, each) => {
  for (let k = 0; k < s / T; k++) {
    tickWorld(w, T);
    if (each?.()) return true;
  }
  return false;
};
const only = process.argv[2];
const party = (n, seed = 4) => {
  const w = createWorld({ map: LAB, seed, startCp: CHEM_CP });
  delete w.dir.c.show; // (not the scene as you walk in: barcut.js)
  for (let i = 0; i < n; i++) addPlayer(w, 'p' + i, undefined, ['groom', 'bestman', 'maid', 'dj', 'crasher', 'photo'][i % 6]);
  ticks(w, 0.4);
  return w;
};
// everybody by a switch (or only some of them), and nothing pressed
const mix = (w, c, ps, some = ps.length) => {
  const at = switches(ps.length);
  return ticks(w, CHEM.fill + 1.5, () => (quiet(w), ps.forEach((p, k) => Object.assign(p.m, { x: at[k][0], y: UP, z: at[k][1] + (k < some ? 0 : 6), vx: 0, vz: 0 })), c.act !== 'mix'));
};
const quiet = (w) => {
  w.horde.on.fill(0);
  w.horde.alive = 0;
  for (const p of w.players.values()) if (!p.c.down) p.c.hp = p.c.maxHp;
};
if (!only || only === 'rules') {
  // four of them, stood in a square, two a side; one hands it to another
  const go = () => {
    const w = party(4);
    const c = w.dir.c;
    const ps = [...w.players.values()];
    const [a, b] = [0, 1].map((s) => ps.filter((p) => p.side === s));
    assert(a.length === 2 && b.length === 2, 'two a side');
    const put = (p, x, z, yaw = 0) => Object.assign(p.m, { x, y: UP, z, yaw, vx: 0, vy: 0, vz: 0 });
    const clear = () => ps.forEach((p, n) => put(p, 2 + n * 3, -224.8));
    const look = (p, o) => (p.m.yaw = Math.atan2(p.m.x - o.m.x, p.m.z - o.m.z));
    clear();
    const get = (p) => {
      mix(w, c, ps);
      ps.forEach((o) => (o.c.useHeld = false));
      clear();
      put(p, CHEM.stand.x, CHEM.stand.z + 1.2);
      p.c.useHeld = true;
      ticks(w, 0.8, () => (quiet(w), c.act !== 'ready'));
      p.c.useHeld = false;
    };
    const pass = (p, o) => {
      put(p, 12, -190.8);
      put(o, 18, -190.8);
      look(p, o);
      ticks(w, 0.7, () => (quiet(w), false));
      p.c.atk = true;
      ticks(w, 0.1);
      p.c.atk = false;
      ticks(w, 1.2, () => (quiet(w), c.act !== 'fly'));
      if (c.act === 'floor') Object.assign(o.m, { x: c.at[0], z: c.at[2] }); // (and they get to it, and that's all it takes)
      ticks(w, 0.4, () => (quiet(w), c.act !== 'floor'));
    };
    return { w, c, a, b, ps, put, clear, get, pass, look };
  };
  {
    // walking in (js/barcut.js): everybody's held still while the camera has the room, he's had his say and she's had hers before it's over, and only once
    const w = createWorld({ map: LAB, seed: 4, startCp: CHEM_CP });
    const p = addPlayer(w, 'p0', undefined, 'groom');
    const said = () => Object.keys(w.dir.lastSay);
    ticks(w, 1);
    assert(p.m.h !== undefined && worldEntities(w)['d:0'].cm.sh > 0, 'it’s on');
    let s = 1;
    while (w.dir.c.show !== undefined && s < 30) tickWorld(w, T), (s += T);
    console.log(`  the scene: ${s.toFixed(1)} s`);
    assert(s > SHOW.end - 1 && s < 16 && said().slice(0, 2).join() === 'chem1,chem4' && w.time - w.dir.lastSay.chem4 >= lineTime('chem4'), 'both of them, to the end');
    assert(worldEntities(w)['d:0'].cm.sh === undefined && w.dir.c.act === 'mix');
    ticks(w, 25);
    assert(said().join().startsWith('chem1,chem4,chem2,chem3,chem3b,chem4b'), said().join());
    w.hurt(p, 1e5, 0, 0, true);
    const c = w.dir.c;
    assert(ticks(w, 20, () => w.dir.c !== c) && w.dir.c.show === undefined, 'not again');
    // the camera's never inside anything, and it ends on the bars
    for (let t = 0; t <= SHOW.end; t += 0.05) {
      const [[x, y, z]] = filmAt(t);
      assert(x > CHEM.x0 + 0.5 && x < CHEM.x1 - 0.5 && y > UP + 1 && y < CHEM.top - 0.3 && z > CHEM.z0 + 1 && !solidAt(x, y, z), 'at ' + t);
    }
  }
  const booms = (w) => w.log.filter((e) => e.k === 'chemboom').map((e) => e.why);
  {
    // it starts with nobody in there but you. Three at their switches won't do it: it takes everybody, at once
    const { w, c, ps } = go();
    ticks(w, 25);
    assert(sober(w) === 0 && c.act === 'mix', 'nobody comes till you’ve got one');
    assert(!mix(w, c, ps, 3) && c.mix === 0, 'three of the four');
    assert(c.on.reduce((x, y) => x + y) === 3 && worldEntities(w)['d:0'].cm.sw.filter(Boolean).length === 3, 'and theirs are going in all the same');
    assert(mix(w, c, ps) && c.act === 'ready', 'all four');
    ticks(w, 6);
    assert.equal(sober(w), 0, 'still nobody');
    // the first run's a practice: nobody, however long you carry it; but it hurts as much as it ever does
    ps[0].c.hp = 140;
    Object.assign(ps[0].m, { x: CHEM.stand.x, z: CHEM.stand.z + 1.2 });
    ps[0].c.useHeld = true;
    assert(ticks(w, 1, () => c.act === 'held'));
    ps[0].c.useHeld = false;
    assert(ticks(w, 9, () => c.act === 'mix') && w.log.some((e) => e.k === 'hurt' && e.p === ps[0].id && e.dmg === CHEM.blast.dmg));
    assert(ticks(w, 20) === false && sober(w) === 0);
    // and then every one's worse than the last
    // (once it's been picked up, that is: they don't all come till then. swarm.js)
    const worst = [1, 2, 3].map((k) => {
      quiet(w);
      Object.assign(c, { poured: k, act: 'held', by: ps[0].id, t: 1, fuse: 9, next: 0, pack: null });
      let most = 0;
      ticks(w, 14, () => (ps.forEach((p) => ((p.c.hp = p.c.maxHp), (p.c.down = 0))), (c.fuse = 9), (most = Math.max(most, w.horde.alive)), false));
      return most;
    });
    ps[0].c.vial = 0;
    Object.assign(c, { act: 'mix', by: null, t: 0 });
    console.log('  about at once in each run:', 0, ...worst);
    // all dead? You don't have to do the practice again
    w.dir.practised = true;
    ps.forEach((p) => w.hurt(p, 1e5, 0, 0, true));
    assert(ticks(w, 12, () => w.dir.c !== c) && w.dir.c.poured === 1 && w.dir.stage === 'chem', 'back at the second');
    assert(worst[0] > 4 && worst[1] > worst[0] + 3 && worst[2] > worst[1] + 3);
    assert(w.dir.told.has('chem1') && w.dir.told.has('chem2'));
  }
  {
    // the drunk ones: in the bar before you are, no trouble to anybody, sick on each other, and only there the first time
    const w = party(4);
    const c = w.dir.c;
    const ps = [...w.players.values()];
    const h = w.horde;
    const sots = () => [...h.kind].map((k, i) => (i < h.used && h.on[i] && k === DRUNK ? i : -1)).filter((i) => i >= 0);
    assert(sots().length >= 8 && sots().length === h.alive, 'they’re in already');
    const was = sots().map((i) => [h.x[i], h.z[i]]);
    // (stood right in the middle of them, for a good while)
    ticks(w, 40, () => (ps.forEach((p, n) => Object.assign(p.m, { x: h.x[sots()[n]] + 0.7, z: h.z[sots()[n]] })), false));
    assert(!w.log.some((e) => e.k === 'hurt') && ps.every((p) => p.c.hp === p.c.maxHp), 'not one of them touches you');
    // (two ticks in the same instant, on a host that stuttered: nobody's lost)
    ticks(w, 3, () => (tickWorld(w, 0), false));
    assert(sots().every((i) => Number.isFinite(h.x[i]) && Number.isFinite(h.z[i])), 'nobody’s somewhere that isn’t anywhere');
    assert(sots().some((i, n) => Math.hypot(h.x[i] - was[n][0], h.z[i] - was[n][1]) > 0.8), 'they wander');
    const sick = w.log.filter((e) => e.k === 'drunksick');
    console.log(`  drunk: ${sots().length} of them, sick ${sick.length} times in 40 s, ${sick.filter((e) => e.to).length} on somebody`);
    assert(sick.length > 5 && sick.some((e) => e.to), 'and they’re sick, on each other');
    const one = sots()[0];
    damageHotdog(h, one, 9999, 0, 0, 1, 1, w.events, ps[0].id, 'light', w.time);
    assert(!h.on[one], 'you can kill them');
    // once you've poured one, that's them done; and they're not there if you start again after it
    mix(w, c, ps);
    c.act = 'held', c.by = ps[0].id, c.t = 9, c.fuse = 5, c.free = true;
    Object.assign(ps[0].m, { x: CHEM.door, y: UP, z: CHEM.z0 + 1.5 });
    ps[0].c.useHeld = true;
    ticks(w, 0.2);
    ps[0].c.useHeld = false;
    assert(c.poured === 1 && !sots().length, 'out cold');
    w.dir.practised = true;
    ps.forEach((p) => w.hurt(p, 1e5, 0, 0, true));
    assert(ticks(w, 12, () => w.dir.c !== c) && !sots().length, 'and gone');
  }
  {
    // across, and once each
    const { w, c, a, b, ps, get, pass, put } = go();
    get(a[0]);
    assert(c.act === 'held' && c.by === a[0].id && a[0].c.vial > 7);
    assert(worldEntities(w)['c:' + a[0].id].vl > 7);
    pass(a[0], b[0]);
    assert(c.act === 'held' && c.by === b[0].id, 'caught');
    assert(a[0].mut && !b[0].mut, 'and whoever threw it’s mutated');
    assert(worldEntities(w)['c:' + a[0].id].mu === 1);
    assert(c.fuse > 6, 'eight more seconds');
    // on the door
    ticks(w, 0.1);
    // (one press, right by it, whichever way you're looking)
    put(b[0], CHEM.door + 1.5, CHEM.z0 + 2.2, 2);
    ticks(w, 0.5);
    assert(!c.poured, 'not by itself');
    b[0].c.atk = true;
    ticks(w, T * 1.5);
    b[0].c.atk = false;
    // (him, and the bars)
    assert(w.log.some((e) => e.k === 'poured'), 'one press');
    assert(c.poured === 1 && [...w.players.values()].every((p) => !p.mut) && !booms(w).length, 'poured; and it’s a new bar, so nobody’s green');
    a[0].mut = true;
    // mutated, and picks it up: bang
    get(a[0]);
    assert.deepEqual(booms(w), ['twice']);
    assert(w.log.some((e) => e.k === 'hurt' && e.p === a[0].id && e.dmg > 80), 'and it hurts');
    assert(ps.every((p) => !p.mut), 'and once it’s gone off, nobody’s green');
    // thrown when everybody else is green: nothing happens in the air. It lands, has its four seconds, and then it's the same bar again, and nobody's green
    ps.forEach((p) => (p.mut = p !== a[1]));
    get(a[1]);
    put(a[1], 12, -190.8, -Math.PI / 2);
    ticks(w, 0.7, () => (quiet(w), false));
    a[1].c.atk = true;
    ticks(w, 0.1);
    a[1].c.atk = false;
    assert(c.act === 'fly' && ticks(w, 1.5, () => (quiet(w), c.act === 'floor')) && booms(w).length === 1, 'it lands');
    assert(!ticks(w, CHEM.floor - 0.3, () => (quiet(w), c.act !== 'floor')) && ticks(w, 0.6, () => (quiet(w), c.act === 'mix')));
    assert(booms(w).at(-1) === 'left' && c.poured === 1 && ps.every((p) => !p.mut));
  }
  {
    // the clock (the Groom): stopped while it's in the air, however little was left; four seconds once it's down; and a whole eight for whoever
    // picks it up. The same for every bar, however many of you there are, and however often it's gone off
    for (const [n, poured, lost] of [[2, 0, 0], [4, 1, 0], [4, 3, 2], [9, 3, 0]]) {
      const w = party(n);
      const c = w.dir.c;
      const [p, o, ...rest] = [...w.players.values()];
      const put = (q, x, z, yaw = 0) => Object.assign(q.m, { x, y: UP, z, yaw, pitch: 0, vx: 0, vz: 0 });
      const still = (s, each) => ticks(w, s, () => (quiet(w), (c.next = c.nextB = 99), rest.forEach((q, k) => put(q, 2 + k, -186)), each?.()));
      Object.assign(c, { poured, lost, act: 'floor', t: 0, fuse: 0.1, at: [8, UP, -190.8], land: [8, UP, -190.8] });
      put(o, 24, -190.8);
      put(p, 8, -190.8, -Math.PI / 2);
      ticks(w, T);
      assert(c.act === 'held' && c.by === p.id && c.fuse === CHEM.fuse, `${n} of you, bar ${poured}: ${c.fuse}`);
      still(0.6);
      c.fuse = 0.5;
      p.c.atk = true;
      ticks(w, T);
      p.c.atk = false;
      const left = c.fuse;
      assert(c.act === 'fly' && left > 0.4);
      const at = w.time;
      still(1.5, () => c.act !== 'fly' || (assert.equal(c.fuse, left), assert.equal(worldEntities(w)['d:0'].cm.f, Math.round(left * 100) / 100), false));
      assert(c.act === 'floor' && c.fuse === CHEM.floor && w.time - at > 0.5, 'longer in the air than it had left');
      still(2);
      assert(c.act === 'floor' && Math.abs(c.fuse - 2) < 0.1);
      put(o, c.at[0], c.at[2]);
      ticks(w, T);
      assert(c.act === 'held' && c.by === o.id && c.fuse === CHEM.fuse && !booms(w).length, 'all of it again');
    }
  }
  {
    // the last moment on your own screen counts, though it's a bit late getting here; and at your own feet, you've time to step back
    const { w, c, a, get, put } = go();
    get(a[0]);
    ticks(w, 0.6);
    put(a[0], 8, -190.8, -Math.PI / 2);
    c.fuse = 0.01;
    ticks(w, 0.1);
    a[0].c.atk = true;
    ticks(w, T);
    a[0].c.atk = false;
    assert(c.act === 'fly' && !booms(w).length, 'just in time');
    c.land = [a[0].m.x, UP, a[0].m.z];
    ticks(w, 2, () => (quiet(w), false));
    assert(c.act === 'floor' && !booms(w).length, 'it’s at your feet');
    put(a[0], c.at[0] + 3, c.at[2]);
    ticks(w, 0.1);
    put(a[0], c.at[0], c.at[2]);
    ticks(w, 0.1);
    assert.deepEqual(booms(w), ['twice'], 'but don’t go back to it');
  }
  {
    // you can throw it at nobody: a short way, where you're looking (further, looking up); and it's four seconds to pick it up
    const { w, c, a, b, get, put } = go();
    const lob = (pitch) => {
      get(a[0]);
      ticks(w, 0.1);
      put(a[0], 8, -190.8, Math.PI); // (at the wall behind them, a good way off)
      a[0].m.yaw = -Math.PI / 2;
      a[0].m.pitch = pitch;
      ticks(w, 0.5, () => (quiet(w), false));
      a[0].c.atk = true;
      ticks(w, 0.1);
      a[0].c.atk = false;
      a[0].m.pitch = 0;
      assert(ticks(w, 1.5, () => (quiet(w), c.act === 'floor')), 'nobody there, and it goes');
      return Math.hypot(c.at[0] - 8, c.at[2] + 190.8);
    };
    const level = lob(0);
    assert(Math.abs(level - CHEM.lob[0]) < 0.2 && c.fuse > CHEM.floor - 0.1 && a[0].mut, `${level} m`);
    ticks(w, CHEM.floor - 1, () => (quiet(w), false));
    assert(c.act === 'floor');
    ticks(w, 1.2, () => (quiet(w), false));
    assert.deepEqual(booms(w), ['left'], 'nobody picked it up');
    for (const p of w.players.values()) p.mut = false;
    assert(lob(0.4) > level + 1, 'further, looking up');
    const [gx, , gz] = c.at;
    a[1].mut = true;
    put(a[1], gx + CHEM.touch + 0.2, gz);
    ticks(w, 0.2, () => (quiet(w), false));
    assert(c.act === 'floor', 'the wrong one, by it but not on it');
    put(b[0], gx + CHEM.grab - 0.2, gz);
    put(a[1], gx, gz);
    ticks(w, 0.1, () => (quiet(w), false));
    assert(c.act === 'held' && c.by === b[0].id && c.fuse > 6, 'and a fresh go for whoever does');
    // and over a table, never on it
    Object.assign(c, { poured: 3 });
    ticks(w, 0.1);
    for (const [, , z] of CHEM.benches) for (const x of [6, 13.5, 21]) for (const d of [1.2, 2, 3, 4]) for (const pitch of [-0.5, 0, 0.5]) {
      const [lx, ly, lz] = lobTo({ x, y: UP, z: z + d, yaw: 0, pitch });
      assert(!solidAt(lx, ly + 0.5, lz), `${lx}, ${lz}`);
      if (d < 2.1 && pitch === 0) assert(lz < z, 'over it');
    }
  }
  {
    const { w, a, get, pass } = go();
    get(a[0]);
    pass(a[0], a[1]);
    assert(!booms(w).length && w.dir.c.by === a[1].id, 'to anybody: there are no sides in here');
  }
  {
    const { w, c, a, b, get, pass, put } = go();
    get(a[0]);
    assert(ticks(w, 9, () => (quiet(w), booms(w).length)), 'nor for ever');
    assert.deepEqual(booms(w), ['long']);
  }
  {
    // the Breakthrough: it goes for whoever's got it, past anybody nearer; but it doesn't set the concoction off (the Groom, Dec 27)
    const { w, c, a, b, ps, get, put } = go();
    const h = w.horde;
    const clear = () => {
      for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] !== BREAKER) (h.on[i] = 0), h.alive--;
      ps.forEach((p) => !p.c.down && (p.c.hp = p.c.maxHp));
    };
    c.poured = 2;
    get(a[0]);
    const stand = () => {
      put(a[0], 13.5, -191.8);
      [a[1], b[0], b[1]].forEach((p, n) => put(p, 9 + n, -198.1));
      c.fuse = 8;
    };
    assert(ticks(w, 8, () => (clear(), stand(), h.kind.some((k, i) => h.on[i] && k === BREAKER))), 'here he comes');
    const i = [...h.kind].findIndex((k, n) => h.on[n] && k === BREAKER);
    assert(ticks(w, 25, () => (clear(), stand(), w.log.some((e) => e.k === 'breakburst'))), 'and it’s after them, not you');
    ticks(w, 0.2, () => (clear(), stand(), false));
    assert(!h.on[i] && w.log.some((e) => e.k === 'breakburst'));
    assert.deepEqual(booms(w), [], 'and the concoction didn’t go with him');
    assert.equal(c.act, 'held');
    assert.equal(c.by, a[0].id);
    c.poured = 0; // (nobody else, for this)
    // killed? It still goes off, but you've time to get clear
    const n = spawnHotdog(h, BREAKER, { kind: 'walk', x: 6, y: UP, z: -198.8, spread: 0 }, true, w.rand);
    put(b[0], 8, -198.8);
    assert.equal(damageHotdog(h, n, 9999, 0, 0, 1, 1, w.events, b[0].id, 'heavy', w.time), false);
    ps.filter((p) => p !== b[0]).forEach((p, k) => put(p, 20 + k, -224.3));
    const kills = b[0].c.kills;
    ticks(w, 1);
    assert(h.on[n], 'swelling');
    put(b[0], 14, -198.8);
    b[0].c.hp = b[0].c.maxHp;
    ticks(w, 0.5);
    assert((!h.on[n] || h.kind[n] !== BREAKER) && b[0].c.hp === b[0].c.maxHp && b[0].c.kills === kills + 1, 'gone, and you weren’t there');
    // and he was full of rats, and gas: a moment to get out of it, and then it hurts, till it's gone
    assert([...h.kind].filter((k, i) => h.on[i] && k === RAT).length >= CHEM.burst.rats(4) - 1, 'rats'); // (one may have died already)
    const gone = () => (w.horde.on.fill(0), (w.horde.alive = 0));
    const [gas] = w.hazards;
    assert(gas.k === 'gas');
    ticks(w, CHEM.burst.gas.wait, () => (gone(), false));
    put(b[0], gas.x, gas.z);
    ticks(w, 1, () => (gone(), false));
    const was = b[0].c.hp;
    assert(was < b[0].c.maxHp && was > b[0].c.maxHp - 25, `${was}: it hurts in there`);
    put(b[0], gas.x + CHEM.burst.gas.r + 1, gas.z);
    ticks(w, 1, () => (gone(), false));
    assert(b[0].c.hp >= was - 1, 'and not out here');
    ticks(w, CHEM.burst.gas.t, () => (gone(), false));
    assert(!w.hazards.length);
  }
  {
    // nobody can carry it there on their own, and two can
    const w = party(4);
    const { pathDist } = await import('../js/nav.js');
    // (in the practice there are no tables: but it's still too far for one, tables.js)
    {
      const far = pathDist('p', CHEM.stand.x, UP, CHEM.stand.z - 1, CHEM.door, UP, CHEM.z0 + 1.1, w.time);
      console.log(`  in the practice it's ${far.toFixed(0)} m`);
      assert(far > CHEM.fuse * CHEM.carry && !w.gates.tableB);
    }
    Object.assign(w.dir.c, { poured: 1, act: 'ready' });
    ticks(w, 0.1);
    assert(w.gates.tableB && w.gates.tableC && w.gates.tableD);
    for (const x of [CHEM.door]) {
      const far = pathDist('t' + x, CHEM.stand.x, UP, CHEM.stand.z - 1, x, UP, CHEM.z0 + 1.1, w.time);
      console.log(`  the door's  ${far.toFixed(0)} m off; one person gets ${(CHEM.fuse * CHEM.carry).toFixed(0)}`);
      assert(far > CHEM.fuse * CHEM.carry + CHEM.throw && far < 2 * CHEM.fuse * CHEM.carry + CHEM.throw);
    }
  }
}
for (const n of only === 'rules' ? [] : only ? [Number(only)] : [1, 3, 7]) {
  // one real person who only fights, and bots; and then bots by themselves
  const s = localSession({ map: LAB, char: 'groom', seed: Number(process.env.SEED ?? 3), startCp: CHEM_CP });
  const bots = new BotTeam(s);
  for (const c of ['bestman', 'maid', 'dj', 'caterer', 'photo', 'crasher', 'manager'].slice(0, n)) bots.add(c);
  const w = s.world;
  const me = w.players.get(s.myId);
  if (n > 1) w.players.delete(s.myId);
  const why = {};
  let stay = [0, 0, 0];
  let [t, passes, wipes, most] = [0, 0, 0, 0];
  for (; t < 600 && !w.dir.c?.done; t += 1 / 60) {
    if (n === 1) {
      const { chemInput, chemJob } = await import('../js/chem.js');
      me.bot = true;
      const job = chemJob(w, me);
      const { nextStep } = await import('../js/nav.js');
      const on = job && Math.hypot(job.at[0] - me.m.x, job.at[2] - me.m.z) > 0.8 ? nextStep('me', me.m.x, me.m.y, me.m.z, ...job.at, w.time) : null;
      const yaw = on ? Math.atan2(me.m.x - on.x, me.m.z - on.z) : me.m.yaw;
      if (Math.hypot(me.m.x - stay[0], me.m.z - stay[1]) > 0.4 || !on) stay = [me.m.x, me.m.z, t]; // (caught on a corner: as bot.js)
      s.input(chemInput(w, me, job, { f: on ? 1 : 0, s: t - stay[2] > 1 ? Math.sign(Math.sin(t * 2)) : 0, yaw, pitch: 0, dt: 1 / 60, atk: t % 0.5 < 0.1, jump: Boolean(on?.climb > 0.5) }));
      me.c.hp = me.c.maxHp;
    }
    bots.step(1 / 60);
    s.step?.(1 / 60);
    if (Math.floor(t * 30) !== Math.floor((t - 1 / 60) * 30)) {
      if (n > 1) tickWorld(w, T); // (with somebody real, their input does that)
      for (const e of w.log) if (e.t > w.time - T / 2) {
        if (e.k === 'chemboom') why[e.why] = (why[e.why] ?? 0) + 1;
        if (e.k === 'chemthrow') passes++;
        if (e.k === 'wipe') wipes++;
      }
      most = Math.max(most, w.horde.alive);
    }
    if (process.env.LOG && Math.floor(t) !== Math.floor(t - 1 / 60) && Math.floor(t) % 2 === 0) console.log(t.toFixed(0), JSON.stringify({ ...w.dir.c, was: 0, aid: 0, holdT: 0, spot: 0, at: w.dir.c?.at?.map(Math.round) }), [...w.players.values()].map((p) => `${p.id}:${p.side}${p.mut ? 'M' : ''} ${p.m.x.toFixed(0)},${p.m.z.toFixed(0)} ${p.c.hp | 0}${p.c.down ? 'D' : ''}`).join(' | '));
  }
  console.log(`${n} bots${n === 1 ? ' and one more' : ''}: ${w.dir.c?.done ? 'through' : 'NOT through'} in ${t.toFixed(0)} s, ${passes} thrown, went off ${JSON.stringify(why)}, ${wipes} wipes, ${most} about at most`);
  assert(w.dir.c?.done, 'the bots can do it');
}
console.log('ok', typeof mayCatch);
