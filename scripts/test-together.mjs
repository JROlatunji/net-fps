// Can you get through the wedding's bar (js/chem.js) ONLY if you work together? (The Groom, Dec 26: “make cooperation essential to completing the
// level”. docs/level-2.md: “Teamwork you can't skip… nobody can do it alone”)
// node scripts/test-together.mjs [rules | check | how many] [games] [together | passing | apart | all] [skilled | good | clumsy | all] [just this run: 2 to 4]
//   together  whoever isn't carrying it keeps the rats off whoever is, is there to catch it, and gets people up
//   passing   they're there to catch it, but nobody looks after anybody: they fight what's nearest to them
//   apart     nor that. They pull their taps, and they'll throw it to whoever's about
//   skilled   played by the bots' own brain, which never panics and never misses
//   good      as good in a fight, but it takes them as long as it takes people: a while to sort out who's going where, and a second to throw it
//   clumsy    scripts/clumsy.mjs: slow to turn, late to notice, and flailing (but they've a big swing and a special, and sometimes use them)
// Together has to get through, clumsy or not. The others mustn't, however good they are.
// (to try numbers out: TUNE='{"SWARM":{"taps":8},"HANG":{"dmg":2},"RUN":{"bite":3},"CHEM":{"round":60},"runs":{"pack":[[0,3],[0,5],[1,6]]}}')
import assert from 'node:assert/strict';
import { addPlayer, applyInput, createWorld, parseInput, stepPlayer, tickWorld, worldEntities } from '../js/sim.js';
import { Bot } from '../js/bot.js';
import { CHEM, CHEM_CP, LAB, UP } from '../js/level2.js';
import { chemInput, chemJob } from '../js/chem.js';
import { HOLDING, PACKED, RAT, ROBOT, spawnHotdog } from '../js/horde.js';
import { nextStep, pathDist } from '../js/nav.js';
import { foes as bother } from '../js/crew.js';
import { charge, roles } from '../js/party.js';
import { SWARM } from '../js/swarm.js';
import { HANG, ON, RUN, WADE, weigh } from '../js/ratrun.js';
import { LEAF, STAFF, TABLES } from '../js/tables.js';
import { SHUTS, WALL, wallsFor } from '../js/walls.js';
import { Clumsy } from './clumsy.mjs';

const T = 1 / 30;
const CAST = ['groom', 'bestman', 'maid', 'dj', 'caterer', 'photo', 'crasher', 'manager', 'flower', 'bartender', 'ex', 'ring', 'maid', 'dj', 'crasher', 'caterer'];
const PLAYABLE = Object.keys(roles);
const LIMIT = Number(process.env.LIMIT) || 420; // s: past this, they're not getting through
if (process.env.TUNE) {
  const { runs = {}, shut, ...rest } = JSON.parse(process.env.TUNE);
  if (shut) SHUTS.set(shut); // (which rows, whatever run it is: tables.js ROWS)
  for (const [k, v] of Object.entries(rest)) Object.assign({ SWARM, HANG, RUN, CHEM, WADE, STAFF, WALL }[k], v);
  for (const [k, list] of Object.entries(runs)) list.forEach((v, i) => ((k === 'slots' || k === 'every' ? CHEM.runs : SWARM.runs)[i + 1][k] = Array.isArray(v) ? (x) => v[0] + v[1] * x : v));
}

// A bit further along the way there than the next step, as you'd look; and whether there's something to climb first
function ahead(key, m, goal, time) {
  let at = m;
  let climb = false;
  for (let k = 0; k < 4 && Math.hypot(at.x - m.x, at.z - m.z) < 1.8; k++) {
    const on = nextStep(key, at.x, at.y, at.z, ...goal, time);
    if (!on || (on.climb > 0.5 && k > 1)) break;
    at = on;
    if (on.climb > 0.5) {
      climb = on.y > m.y + 0.5;
      break;
    }
  }
  // (well past it, or they'd think they were there)
  const r = Math.hypot(at.x - m.x, at.z - m.z) || 1;
  const k = Math.max(1, 2 / r);
  return { x: m.x + (at.x - m.x) * k, z: m.z + (at.z - m.z) * k, climb };
}

export function play(n, seed, how, skill, each, only = 0) {
  const w = createWorld({ map: LAB, seed, startCp: CHEM_CP });
  delete w.dir.c.show; // (not the scene as you walk in: barcut.js)
  const who = Array.from({ length: n }, (_, i) => {
    const p = addPlayer(w, 'p' + i, undefined, CAST[i]);
    p.bot = true; // (so the crew's plan has them down for things. It makes them no weaker in here)
    return [p, skill === 'clumsy' ? new Clumsy(seed * 31 + i) : new Bot({ nav: 'tog' + i, spread: i * 2.4 }), {}];
  });
  const runs = [0, 1, 2, 3].map(() => ({ t: 0, hurt: 0, downs: 0, lost: {}, wipes: 0, about: 0, near: 0, carry: 0, under: 0, throws: 0 }));
  let seq = 0;
  let t = 0;
  let dice = seed * 7717 + 5;
  const rnd = () => ((dice = (dice * 16807) % 2147483647) % 10000) / 10000;
  // (only: just the one run, from the taps)
  const start = only && (() => (Object.assign(w.dir, { practised: true }), Object.assign(w.dir.c, { poured: only - 1, made: true }), w.horde.on.fill(0), (w.horde.alive = 0)));
  for (; t < LIMIT && !w.dir.c?.done && w.dir.stage !== 'bride' && !(only && w.dir.c?.poured >= only); t += T) {
    if (start && w.dir.c && w.dir.c.poured < only - 1) start();
    const view = worldEntities(w);
    const d = view['d:0'];
    const packed = view['h:0'].a;
    const c = w.dir.c;
    const team = who.map(([p]) => ({ id: p.id, x: p.m.x, y: p.m.y, z: p.m.z, down: Boolean(p.c.down), sauce: 0, hp: p.c.hp, maxHp: p.c.maxHp }));
    if (c) for (const [p, brain, o] of who) {
      if (p.c.down) {
        applyInput(w, p.id, parseInput({ dt: T, yaw: p.m.yaw }));
        continue;
      }
      let job = chemJob(w, p, how);
      if (skill !== 'skilled') {
        // (a while to work out who's going where, and nobody picks it up till they've stopped shouting)
        const last = (o.sort ??= { act: null });
        if (last.act !== c.act) (last.act = c.act), (last.go = 1.5 + 5 * rnd()), (last.up = 9 + 9 * rnd());
        if (c.act === 'ready' && ((job.job === 'catch' && c.t < last.go) || (job.job === 'take' && c.t < last.up))) job = { at: [CHEM.stand.x + 2 * Math.sin(p.id.charCodeAt(1)), p.m.y, CHEM.stand.z - 2], job: 'fight' };
      }
      const busy = job.job !== 'fight';
      const dogs = bother(w, p, job, packed);
      const goal = job.at;
      let input;
      if (skill === 'clumsy') {
        const far = Math.hypot(goal[0] - p.m.x, goal[2] - p.m.z);
        const on = far > 2 ? ahead('clumsy' + p.id, p.m, goal, w.time) : { x: goal[0], z: goal[2] };
        const foes = [];
        for (let k = 0; k < dogs.length; k += PACKED) foes.push({ id: dogs[k], x: dogs[k + 2] / 100, z: dogs[k + 3] / 100 });
        input = brain.input(p.m, foes, on, T, { rush: busy });
        // (they run when there's nothing on them; and they jump what they've walked into, when they've noticed)
        input.sprint = !brain.fight;
        o.step = on.climb ? (o.step ?? 0) + T : 0;
        // (or they've been pushing at something for a moment and got nowhere)
        o.jam = input.f && Math.hypot(p.m.x - (o.x ?? 1e9), p.m.z - (o.z ?? 1e9)) < 0.03 ? (o.jam ?? 0) + T : Math.max(0, (o.jam ?? 0) - T * 0.5);
        [o.x, o.z] = [p.m.x, p.m.z];
        input.jump = o.step > 0.35 || o.jam > 0.4;
        // (three or more on them: a big swing, not a tap. And their special, once it's ready and there's a crowd, when they remember it)
        const crowd = foes.filter((f) => Math.hypot(f.x - p.m.x, f.z - p.m.z) < 2.8).length;
        o.big = crowd >= 3 || (o.big && o.wind % 1 > 0.05) ? 1 : 0;
        o.wind = ((o.wind ?? 0) + T) % 1;
        if (o.big && job.job !== 'switch') input.atk = o.wind < 0.72;
        if (p.c.fizz >= charge(p.c.role).min && foes.filter((f) => Math.hypot(f.x - p.m.x, f.z - p.m.z) < 6).length >= 4 && brain.rnd() < T * 0.8) o.sw = (o.sw ?? 0) + 1;
        input.sw = o.sw ?? 0;
      } else input = brain.input({ me: view[p.id], c: view['c:' + p.id], horde: dogs, d: { ...d, goal }, id: p.id, team: how !== 'together' || job.job === 'carry' || job.job === 'catch' ? [] : team, hunt: true }, T);
      // (it takes them a moment to see who to throw it to)
      const slow = skill !== 'skilled' && job.job === 'carry' && c.t < 0.9 ? { ...job, to: null, mark: null } : job;
      applyInput(w, p.id, parseInput(chemInput(w, p, slow, input)));
    }
    tickWorld(w, T);
    each?.(w, t);
    if (!w.dir.c) continue;
    const r = runs[Math.min(3, w.dir.c.poured)];
    r.t += T;
    r.about += w.horde.alive * T;
    const got = w.dir.c.act === 'held' && w.players.get(w.dir.c.by);
    if (got) {
      r.carry += T;
      if (got.under) r.under += T;
      for (let i = 0; i < w.horde.used; i++) if (w.horde.on[i] && Math.hypot(w.horde.x[i] - got.m.x, w.horde.z[i] - got.m.z) < 3) r.near += T;
    }
    for (const e of w.log) if (e.seq > seq) {
      seq = e.seq;
      if (e.k === 'hurt') r.hurt += e.dmg ?? 0;
      if (e.k === 'down') r.downs++;
      if (e.k === 'wipe') r.wipes++;
      if (e.k === 'chemthrow') r.throws++;
      if (e.k === 'chemboom') r.lost[e.why] = (r.lost[e.why] ?? 0) + 1;
    }
  }
  return { t, done: Boolean(w.dir.c?.done || w.dir.stage === 'bride' || (only && w.dir.c?.poured >= only)), at: (w.dir.c?.poured ?? 0) + 1, runs };
}

// The rules of it: the tables, and rats that hang on
async function rules() {
  const w = createWorld({ map: LAB, seed: 4, startCp: CHEM_CP });
  delete w.dir.c.show; // (not the scene as you walk in: barcut.js)
  const T2 = 1 / 60;
  for (let k = 0; k < 4; k++) addPlayer(w, 'p' + k, undefined, ['groom', 'bestman', 'maid', 'dj'][k]);
  const ps = [...w.players.values()];
  const h = w.horde;
  const tick = (s, each) => {
    for (let t = 0; t < s; t += T) {
      tickWorld(w, T);
      if (each?.()) return true;
    }
    return false;
  };
  tick(0.2);
  const c = w.dir.c;
  const none = () => (h.on.fill(0), (h.alive = 0), (c.next = 99), (c.pack = null), (h.grabs = undefined));
  // --- the rows that shut: none in the practice, then more and more; never more than there are of you ---
  for (let n = 2; n <= 16; n++) for (const poured of [0, 1, 2, 3]) {
    const rows = wallsFor(poured, n);
    assert(rows.length + 1 <= Math.max(1, n), `${n} of you, ${rows.length} rows`);
    assert(poured ? rows.length : !rows.length);
  }
  assert.deepEqual([0, 1, 2, 3].map((k) => wallsFor(k, 4).length), [0, 1, 2, 3], 'one, two, three');
  const put = (p, x, z, yaw = 0) => Object.assign(p.m, { x, y: UP, z, yaw, vx: 0, vy: 0, vz: 0 });
  const well = () => ps.forEach((p) => ((p.c.hp = 150), (p.c.down = 0)));
  const robots = () => [...h.kind].filter((k, i) => i < h.used && h.on[i] && k === ROBOT).length;
  // the practice has no tables; then the robots come down with them, and you're never left inside one; and some of them stay
  assert(!TABLES.some((r) => w.gates[r.gate]), 'nothing but the bar');
  put(ps[0], 13.5, CHEM.benches[3][2] + 0.1);
  put(ps[1], 13.5, CHEM.benches[3][2] + 3);
  none();
  Object.assign(c, { poured: 1, act: 'mix', t: 0 });
  tick(LEAF.after + LEAF.lands + 1.5, well);
  assert(TABLES.every((r) => w.gates[r.gate]) && Math.abs(ps[0].m.z - CHEM.benches[3][2]) > CHEM.bench.deep / 2, 'down they come');
  tick(LEAF.look + 0.5, well);
  assert.equal(robots(), STAFF.stay(1, 4));
  assert(tick(20, () => (ps.forEach((p) => (p.c.hp = Math.max(1, p.c.hp))), ps.some((p) => p.c.hp < 100))), 'and come for you');
  // --- while it's on the stand, they wait: you can walk through. Pick it up, and the first one shuts, just before whoever's got it can get there ---
  const give = (p, poured) => {
    none();
    ps.forEach((o) => (o.mut = false));
    Object.assign(c, { poured, slid: poured, jobs: null, act: 'mix', t: 0 });
    tick(0.1, () => none());
    Object.assign(c, { act: 'ready', t: 0, at: [CHEM.stand.x, UP + 1, CHEM.stand.z] });
    tick(0.5, () => none());
    assert(c.walls.every((r) => r.state === 'wait' && !w.gates[r.gate]), 'waiting');
    Object.assign(c, { act: 'held', by: p.id, t: 1, fuse: 30, free: false });
  };
  for (const [n, poured] of [[2, 2], [4, 1], [4, 3]]) {
    void n;
    const [a, b, d, e] = ps;
    give(a, poured);
    const row = c.walls[0];
    put(a, CHEM.stand.x, CHEM.stand.z + 1.2);
    put(b, CHEM.stand.x + 1, CHEM.stand.z + 1.2);
    [d, e].forEach((p, k) => put(p, 4 + 3 * k, -188));
    // (one carries it, and one with their hands free sets off a moment later)
    const [x0, x1] = row.gaps[0];
    const run = (p, sprint, key) => {
      const s = nextStep(key + p.id, p.m.x, p.m.y, p.m.z, (x0 + x1) / 2, UP, row.z - 2.5, w.time) ?? { x: (x0 + x1) / 2, z: row.z - 2.5 };
      applyInput(w, p.id, parseInput({ f: 1, sprint, yaw: Math.atan2(p.m.x - s.x, p.m.z - s.z), dt: T }));
    };
    let shutAt = null;
    tick(9, () => {
      none();
      well();
      c.fuse = 30;
      run(a, false, 'car');
      if (c.t > 1.4) run(b, true, 'run');
      shutAt ??= w.gates[row.gate] ? c.t : null;
      return c.t > 8;
    });
    assert(shutAt && a.m.z > row.z, `it shut in front of them (${shutAt?.toFixed(1)} s)`);
    assert(b.m.z < row.z, 'and the other one got through');
    // too high for anybody; and the rats come over it anyway
    for (const cr of [0, 1]) {
      let s = { x: (x0 + x1) / 2, y: UP, z: row.z + 2.4, vx: 0, vy: 0, vz: 0, g: 1, yaw: 0, pitch: 0, k: 1, h: 0, cr, dr: 1 };
      for (let t = 0; t < 1.6; t += T2) s = stepPlayer(s, { f: 1, s: 0, yaw: 0, pitch: 0, sprint: true, jump: true, dt: T2 });
      assert(s.z > row.z, 'nobody jumps it');
    }
    const i = spawnHotdog(h, RAT, { kind: 'walk', x: (x0 + x1) / 2, y: UP, z: row.z + 4, spread: 0 }, true, w.rand);
    const ids = h.id[i];
    [a, d, e].forEach((p, k) => put(p, 24 - k, -188));
    put(b, (x0 + x1) / 2, row.z - 5);
    c.by = b.id;
    c.act = 'mixless'; // (nobody's: just so nothing opens)
    assert(tick(5, () => (well(), !h.on[i] || h.id[i] !== ids || h.z[i] < row.z - 0.5 || h.cling[i] >= ON)), 'but rats do');
    c.act = 'held';
    // it lands on the other side: open again, and the next one's going
    none();
    Object.assign(c, { act: 'floor', at: [b.m.x, UP, row.z - 3], land: [b.m.x, UP, row.z - 3], fuse: 4, t: 0 });
    put(b, 24, row.z - 3);
    tick(0.1, () => none());
    assert(row.state === 'open' && !w.gates[row.gate], 'open again');
    if (c.walls[1]) assert(c.walls[1].state === 'going', 'and the next');
    // it's gone off: they all open, and wait
    c.fuse = 0.01;
    tick(0.2, () => (none(), well(), false));
    assert(c.act === 'mix' && c.walls.every((r) => r.state === 'wait' && !w.gates[r.gate]), 'and wait again');
  }
  // --- everybody else is green? Nothing goes off in anybody's hands for that; and when it does go off, nobody's green, and it's the same bar ---
  give(ps[0], 3);
  ps[1].mut = ps[2].mut = true;
  const from = c.poured;
  tick(0.1, () => none());
  assert(c.act === 'held' && ps[1].mut);
  c.fuse = 0.01;
  tick(0.5, () => (none(), well(), false));
  assert(c.act === 'mix' && c.poured === from && ps.every((p) => !p.mut), 'start it again');
  none();
  well();

  // --- a rat that lands on you hangs on ---
  const on = (p) => [...h.cling].filter((v, i) => i < h.used && h.on[i] && v >= ON && [...w.players.keys()].sort()[(v - ON) >> 2] === p.id).length;
  const [a, b] = ps;
  const others = () => ps.slice(2).forEach((p, k) => put(p, 24 + k, -190));
  const hold = (p) => Object.assign(c, { act: 'held', by: p.id, fuse: 9, t: 1, poured: 3 });
  const pile = (p, n) => {
    none();
    for (let k = 0; k < n; k++) {
      const i = spawnHotdog(h, RAT, { kind: 'walk', x: p.m.x, y: UP, z: p.m.z, spread: 0 }, true, w.rand);
      h.cling[i] = ON + (k % 4) + 4 * [...w.players.keys()].sort().indexOf(p.id);
      h.state[i] = HOLDING;
      h.t[i] = 0.9;
    }
  };
  others();
  put(a, 13.5, -198.8);
  put(b, 4, -224);
  none();
  hold(a);
  for (let k = 0; k < 12; k++) spawnHotdog(h, RAT, { kind: 'walk', x: 10 + (k % 6) * 1.4, y: UP, z: -196.5 - 5 * (k % 2), spread: 0 }, true, w.rand);
  assert(tick(6, () => (put(a, 13.5, -198.8), (a.c.hp = 150), (c.fuse = 9), on(a) >= 2)), 'they get hold of whoever’s got it');
  // each one slows you down
  const far = (n) => {
    pile(a, n);
    put(a, 5, -198.8, -Math.PI / 2);
    tick(0.4, () => (put(a, 5, -198.8, -Math.PI / 2), (a.c.hp = 150), (c.fuse = 9), false)); // (it comes on quickly, not at once)
    a.c.hp = 150;
    const x = a.m.x;
    for (let k = 0; k < 20; k++) applyInput(w, a.id, parseInput({ f: 1, yaw: -Math.PI / 2, dt: T2 }));
    return a.m.x - x;
  };
  hold(a);
  const [free, two] = [far(0), far(2)];
  assert(two < free * 0.7 && two > free * 0.35, `slower with two on you (${two.toFixed(2)} m, and ${free.toFixed(2)})`);
  // and with a crowd of them round your feet, whether or not they've got hold of you; and it wears off
  const wade = (n) => {
    put(a, 5, -198.8);
    none();
    for (let k = 0; k < n; k++) spawnHotdog(h, RAT, { kind: 'walk', x: 5 + Math.cos(k * 1.3), y: UP, z: -198.8 + Math.sin(k * 1.3), spread: 0 }, true, w.rand);
    for (let t = 0; t < 0.4; t += T) weigh(w, null, T);
    return a.drag;
  };
  assert(wade(5) < 0.75, 'you can’t just run through them');
  none();
  for (let t = 0; t < 2; t += T) weigh(w, null, T);
  assert(a.drag > 0.98, 'and away you go');
  // four, and you're under them: no going anywhere, and no throwing it
  hold(a);
  assert(far(4) < 0.05 && a.under, 'under them');
  put(b, 8, -198.8);
  c.free = true;
  tick(0.4, () => ((a.c.atk = true), (c.fuse = 9), (a.c.hp = 150), false));
  assert.equal(c.act, 'held', 'nor throwing it');
  a.c.atk = false;
  // and you can't do a thing about it yourself. But somebody else can, in one big swing
  const swing = (p, at) => {
    p.m.yaw = Math.atan2(p.m.x - at.m.x, p.m.z - at.m.z);
    for (let t = 0; t < 1.1; t += T2) {
      applyInput(w, p.id, parseInput({ yaw: p.m.yaw, atk: t < 0.7, dt: T2 }));
      if (Math.floor(t * 30) !== Math.floor((t - T2) * 30)) tickWorld(w, T);
      (c.fuse = 9), (c.next = 99), (a.c.hp = 150);
    }
  };
  pile(a, 4);
  put(a, 5, -198.8);
  tick(0.07);
  swing(a, b);
  assert(a.under && on(a) >= 4, 'not you, with your hands full');
  put(b, a.m.x + 1.6, a.m.z);
  swing(b, a);
  assert(!a.under && on(a) <= 1, 'but they can');
  // and so can every one of you, looking straight ahead, in a few goes (the Photographer and the Florist used to shoot over them)
  for (const role of PLAYABLE) {
    const was = b.c.role;
    b.c.role = role;
    pile(a, 5);
    hold(a);
    put(b, a.m.x + 1.15, a.m.z);
    tick(0.07);
    let n = 0;
    while (a.under && n < 5) (b.c.hp = b.c.maxHp), swing(b, a), n++;
    for (let t = 0; t < 1.5; t += T2) applyInput(w, b.id, parseInput({ yaw: b.m.yaw, dt: T2 })); // (done with that one)
    b.c.role = was;
    assert(!a.under, `${role} can’t get them off`);
  }
  // with your hands free, you can hit them off yourself
  Object.assign(c, { act: 'ready', by: null, t: 0, at: [CHEM.stand.x, UP, CHEM.stand.z] });
  a.c.vial = 0;
  put(b, 4, -224);
  pile(a, 3);
  tick(0.07);
  assert(on(a) === 3 && !a.under);
  swing(a, b);
  assert(on(a) === 0, 'with your hands free, off they come');
  // somebody puts a shield round you, or they're frozen: off they come as well
  pile(a, 4);
  hold(a);
  tick(0.07);
  assert(a.under);
  a.c.shield = 1;
  tick(0.1);
  assert(!on(a) && !a.under, 'nothing can hurt you in there');
  a.c.shield = 0;
  pile(a, 3);
  for (let i = 0; i < h.used; i++) if (h.on[i]) h.frozen[i] = 2;
  tick(0.1);
  assert(!on(a), 'frozen');
  a.c.vial = 0;
  // it's thrown: they're off after whoever's got it now
  pile(a, 3);
  put(b, 12, -198.8);
  hold(b);
  assert(tick(2.5, () => ((c.fuse = 9), on(a) === 0)), 'it was only ever the drink they were after');

  // --- a bar melts: that's all the rats done, and everybody up again ---
  none();
  for (let k = 0; k < 20; k++) spawnHotdog(h, RAT, { kind: 'walk', x: 5 + k, y: UP, z: -215, spread: 0 }, true, w.rand);
  ps[3].c.down = 2;
  ps[3].c.hp = 0;
  ps[2].c.hp = 40;
  Object.assign(c, { poured: 1, act: 'held', by: b.id, t: 1, fuse: 5, free: true });
  put(b, CHEM.door, CHEM.z0 + 1.4);
  b.c.useHeld = true;
  tick(0.1);
  b.c.useHeld = false;
  assert(c.poured === 2 && !rats().length && !ps[3].c.down && ps[3].c.hp > 0 && ps[2].c.hp > 100, 'a fresh start');
  function rats() {
    return [...h.kind].filter((k, i) => i < h.used && h.on[i] && k === RAT);
  }
  console.log('ok  rules');
}

if (process.argv[2] === 'rules') await rules();
else if (process.argv[2] === 'check') {
  // (what test-*.mjs runs: the short of it)
  await rules();
  for (const [n, how, skill, least, most] of [[4, 'together', 'good', 3, 4], [4, 'apart', 'skilled', 0, 1], [8, 'together', 'good', 3, 4], [8, 'apart', 'skilled', 0, 1]]) {
    const all = [1, 2, 3, 4].map((s) => play(n, s, how, skill));
    const through = all.filter((o) => o.done).length;
    console.log(`  ${n} ${skill}, ${how}: ${through} of 4 got through${through ? ` in ${Math.round(all.filter((o) => o.done).reduce((a, o) => a + o.t, 0) / through)} s` : ''}`);
    assert(through >= least && through <= most, how === 'together' ? 'working together, you get through' : 'and on your own, you don’t');
  }
  console.log('ok');
} else if (process.argv[1].endsWith('test-together.mjs') || process.argv[1].endsWith('tt.mjs')) {
  const n = Number(process.argv[2]) || 4;
  const games = Number(process.argv[3]) || 6;
  const hows = ['together', 'passing', 'apart'].filter((h) => !process.argv[4] || process.argv[4] === 'all' || process.argv[4] === h);
  const only = Number(process.argv[6]) || 0;
  const skills = ['skilled', 'good', 'clumsy'].filter((s) => !process.argv[5] || process.argv[5] === 'all' || process.argv[5] === s);
  for (const how of hows) for (const skill of skills) {
    const all = Array.from({ length: games }, (_, k) => play(n, k + 1, how, skill, null, only));
    const through = all.filter((o) => o.done);
    console.log(`${n} ${skill}, ${how}${only ? `, run ${only}` : ''}: ${through.length} of ${games} got through${through.length ? ` in ${Math.round(through.reduce((a, o) => a + o.t, 0) / through.length)} s` : ''}${only ? `; went off ${(all.reduce((a, o) => a + Object.values(o.runs[only - 1].lost).reduce((x, y) => x + y, 0), 0) / games).toFixed(1)} times each, ${(all.reduce((a, o) => a + o.runs[only - 1].downs, 0) / games).toFixed(1)} down, ${all.reduce((a, o) => a + o.runs[only - 1].wipes, 0)} wipes` : through.length < games ? `; the rest got as far as run ${all.filter((o) => !o.done).map((o) => o.at).join(', ')}` : ''}`);
    if (process.env.MORE) for (const k of [1, 2, 3]) {
      const sum = (f) => all.reduce((a, o) => a + f(o.runs[k]), 0);
      const why = {};
      for (const o of all) for (const [y, v] of Object.entries(o.runs[k].lost)) why[y] = (why[y] ?? 0) + v;
      const [t, carry] = [sum((r) => r.t) || 1, sum((r) => r.carry) || 1];
      console.log(`    run ${k + 1}: ${(t / games).toFixed(0)} s; ${(sum((r) => r.about) / t).toFixed(0)} about, ${(sum((r) => r.near) / carry).toFixed(1)} on the carrier, buried ${((100 * sum((r) => r.under)) / carry).toFixed(0)}% of the time; each lost ${(sum((r) => r.hurt) / n / games).toFixed(0)}; ${(sum((r) => r.downs) / games).toFixed(1)} down, ${sum((r) => r.wipes)} wipes, ${(sum((r) => r.throws) / games).toFixed(1)} thrown; went off ${JSON.stringify(why)}`);
    }
  }
}
