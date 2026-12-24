// Level 2's reactor hall: the bride (docs/level-2.md), as rules with no three.js: director.js runs it, js/bridehall.js draws it.
//
// The Groom (Dec 25): “it combines the two mechanisms. To make the concoction, we have to identify the right intern costumes and we
// have to then carry the concoction to the bride to blow one of her power cords off. When we blow 4 off, she's defeated and we can
// take the magnet and power supply.” So nothing in here is new but her:
//
//   meet   you're all in, he's delighted, and he pulls the lever. She gets up
//   find   the glass is up between the two sides, as in the first room: three costumes each, and one's on both. Both sides hit its
//          button and there's a concoction. Get it wrong and it goes off in the mixer, and they all change clothes
//   ready, held, fly   the glass is down, and it's the chemistry lab again (chem.js stepFlask), with rats: bride to groom to bride,
//          nobody twice, and the last one throws it at one of her four cables
//   sides  back to your own side, and round again. Drop it, and the costumes are the same ones as before
//   end    four gone, and so is she. Take the magnet and the power supply
//
// All that time she's after you: she's on her feet, as far as her cables let her go, and she sweeps, and slams her ring hand down.
//
// The state, w.dir.c, is chem.js's (act, t, fuse, by, to, at, poured, need), and:
//   cut    which cables are gone, a bit each; got: which of the two things you've taken (1 the magnet, 2 the power supply)
//   sets, common, picks, dress   as ward.js: each side's costumes, the one on both, what they've hit, and who's in them
//   b      her: { x, z, yaw, act, t, cd }

import { BRIDE as K, COSTUMES, GLASS, PLAYTEST_HATS, QUARANTINE as Q, UP, WARD, byGlass, inFrom, sideOf } from './level2.js';
import { rayWall, solidAt } from './geo.js';
import { DRESSED, INTERN, RAT, damageHotdog, inCone, spawnHotdog } from './horde.js';
import { chemJob, noFlask, presses, stepFlask, wearOff } from './chem.js';
import { looking, sides } from './ward.js';

const up = (p) => !p.c.down;
const sum = (list) => list.reduce((a, b) => a + b, 0);
const shuffled = (list, rand) => list.map((o) => [rand(), o]).sort((a, b) => a[0] - b[0]).map((o) => o[1]);
export const FLASK = ['ready', 'held', 'fly'];

// The cable you'd throw it at from here: whichever you're looking at most nearly, near enough, with nothing in the way
export function cableAt(cut, m, wide = K.aim) {
  const [lx, lz] = [-Math.sin(m.yaw), -Math.cos(m.yaw)];
  let best = null;
  let near = wide;
  K.plugs.forEach(([x, z], n) => {
    if (cut & (1 << n)) return;
    const [dx, dz] = [x - m.x, z - m.z];
    const r = Math.hypot(dx, dz);
    if (r > K.reach) return;
    const off = r < 1 ? 0 : Math.acos(Math.max(-1, Math.min(1, (dx * lx + dz * lz) / r)));
    if (off > near || rayWall(m.x, m.y + 1.6, m.z, dx, 0, dz, r) < r - 1.2) return;
    near = off;
    best = { id: 'cable', n, x, y: UP + 0.4, z };
  });
  return best;
}
// (for chem.js: the same as the lab, but it's made here and thrown at those. The bots go for the first one left)
const first = (c) => K.plugs.findIndex((_, n) => !(c.cut & (1 << n)));
const ROOM = {
  key: 'bride', stand: K.stand, x0: WARD.x[0][0], bands: K.bands, at: () => false,
  goal: (c) => {
    const [x, z] = K.plugs[Math.max(0, first(c))];
    return [x, UP, z + 2.4];
  },
  finish: (c, m, bot) => cableAt(c.cut, m, bot ? 9 : K.aim),
};

export function enterBride(w, d) {
  d.q = null;
  sides(w);
  for (const p of w.players.values()) (p.mut = false), (p.c.vial = 0);
  // (all died? Whatever's off her stays off)
  const cut = d.cut ?? 0;
  d.c = {
    room: ROOM, act: 'meet', t: 0, mix: 0, on: [], fuse: 0, by: null, to: null, k: 0, long: 1, at: null, cut, got: 0, poured: [0, 1, 2, 3].filter((n) => cut & (1 << n)).length, need: 4, was: {}, holdT: {},
    aid: {}, next: 2, picks: [0, 0], swung: {}, sure: 0, dress: [[], []], mess: 0, up: d.told.has('bride7'),
    b: { x: K.home.x, z: K.home.z, yaw: 0, act: d.told.has('bride7') ? 'idle' : 'lie', t: 0, cd: 5 },
  };
  costumes(w, d.c);
}

function costumes(w, c) {
  const all = shuffled(COSTUMES, w.rand);
  c.common = all[0];
  c.sets = [0, 1].map((s) => shuffled([all[0], ...all.slice(1 + s * 2, 3 + s * 2)], w.rand));
}

const change = (c, act) => Object.assign(c, { act, t: 0 });
const kill = (w, kinds) => {
  const h = w.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i] && (!kinds || kinds.includes(h.kind[i]))) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, w.events, null, 'door', w.time);
};
const glassUp = (c) => c.act === 'find';

export function stepBride(w, d, dt, on) {
  const { tell, call, talking } = on;
  const c = d.c;
  const all = [...w.players.values()];
  sides(w);
  c.t += dt;
  presses(w, c);
  const G = w.gates;
  Object.assign(G, { chemOut: 0, chemIn: 0, lockB: 1, between: 0, hallIn: 1, veil: glassUp(c) ? 1 : 0 });
  // (nobody's left behind)
  all.forEach((p, n) => p.m.z > K.z1 - 0.3 && Object.assign(p.m, { x: byGlass(p.side, 2.6 + (n % 4) * 0.9), y: UP, z: K.z1 - 1.6, vx: 0, vy: 0, vz: 0 }));
  aid(w, c, dt);
  if (c.act === 'end') return stepEnd(w, d, c, dt, all, on);
  her(w, d, c, dt, call);

  if (c.act === 'meet') {
    if (!c.up) {
      for (const id of ['bride1', 'bride2', 'bride3', 'bride4', 'bride5', 'bride6']) if (d.t > 1) tell(w, id);
      if (!d.told.has('bride6') || talking(w)) return;
      c.up = true;
      Object.assign(c.b, { act: 'rise', t: 0 });
      w.events.push({ k: 'lever', x: K.lever.x, y: K.lever.y, z: K.lever.z });
    }
    if (c.b.act === 'rise' || c.t < 1.5) return;
    for (const id of ['bride7', 'bride8', 'bride9']) tell(w, id);
    return begin(w, c);
  }
  if (c.act === 'sides') {
    // everybody back where they belong, and up it comes. (It doesn't wait for ever)
    const wrong = all.filter((p) => sideOf(p.m.x) !== p.side || Math.abs(p.m.x - GLASS) < 0.5);
    c.in = all.length - wrong.length;
    rats(w, c, dt, 0.5);
    if (c.t > 2 && (!wrong.length || c.t > K.back)) begin(w, c);
    return;
  }
  if (c.act === 'find') return stepFind(w, d, c, dt, all, on);

  // it's made: the chemistry lab again
  rats(w, c, dt, 1);
  if (w.horde.alive > 1) tell(w, 'rats1');
  stepFlask(w, d, c, dt, {
    call,
    next: (bang) => {
      noFlask(w);
      Object.assign(c, { by: null, to: null, mark: null, at: null, holdT: {}, picks: [0, 0], sure: 0 });
      wearOff(w, call);
      change(c, 'sides');
      if (!bang) call(w, 'sides1');
    },
    poured: (by, mark) => {
      const n = mark.n;
      c.cut |= 1 << n;
      d.cut = c.cut;
      c.poured++;
      noFlask(w);
      Object.assign(c, { by: null, to: null, mark: null, at: null, holdT: {}, picks: [0, 0], sure: 0 });
      w.events.push({ k: 'cableoff', n, x: mark.x, y: UP + 1.4, z: mark.z, left: c.need - c.poured });
      if (c.poured >= c.need) {
        for (const p of all) p.mut = false;
        change(c, 'end');
        Object.assign(c.b, { act: 'fall', t: 0 });
        w.events.push({ k: 'bridefall', x: c.b.x, y: UP, z: c.b.z });
        kill(w);
        d.lines.length = 0;
        return call(w, 'fall1');
      }
      Object.assign(c.b, { act: 'hit', t: 0, cd: 3 });
      wearOff(w, () => {});
      costumes(w, c);
      change(c, 'sides');
      call(w, 'cut' + c.poured);
      if (c.poured === 1) d.lines.push({ id: 'cut1b', at: w.time, stage: d.stage });
    },
  });
}

// The glass comes up. Anybody on the wrong side of it is put on the right one
function begin(w, c) {
  for (const p of w.players.values()) {
    const s = sideOf(p.m.x);
    const off = Math.max(0.8, Math.abs(p.m.x - GLASS));
    if (s !== p.side || off > Math.abs(p.m.x - GLASS)) p.m.x = byGlass(p.side, off);
  }
  kill(w, [RAT]);
  c.dress = c.sets.map((set) => set.map((fit, k) => ({ fit, id: 0, next: 1 + k * 1.3 })));
  Object.assign(c, { picks: [0, 0], sure: 0, next: 1, asked: 0 });
  change(c, 'find');
  w.gates.veil = 1;
  w.events.push({ k: 'veil', x: GLASS, y: UP, z: K.stand.z - 6, up: 1 });
}

// Where one can come in, on side s: down out of the dark, clear of everybody
function dropAt(w, s) {
  for (let k = 0; k < 14; k++) {
    const x = inFrom(s, 1 + w.rand() * 12);
    const z = K.bands[Math.floor(w.rand() * 3)] + w.rand() * 2 - 1;
    if (solidAt(x, UP + 0.5, z) || [...w.players.values()].some((p) => Math.hypot(p.m.x - x, p.m.z - z) < 3)) continue;
    return { kind: 'drop', x, y: UP, z, from: 6, spread: 0 };
  }
  return null;
}

// Which one's on both sides?
function stepFind(w, d, c, dt, all, { call, talking }) {
  const h = w.horde;
  const team = [0, 1].map((s) => all.filter((p) => p.side === s));
  const here = [0, 1].filter((s) => team[s].length);
  const real = team.map((list) => list.some((p) => !p.bot));
  // (nobody's left on the wrong side: got up over there, or only just joined)
  for (const p of all) if (sideOf(p.m.x) !== p.side) p.m.x = byGlass(p.side, Math.max(0.8, Math.abs(p.m.x - GLASS)));
  const about = [0, 0];
  const alive = new Set();
  for (let i = 0; i < h.used; i++) if (h.on[i]) (h.kind[i] === INTERN && about[sideOf(h.x[i])]++), alive.add(h.id[i]);
  c.next -= dt;
  for (const s of here) {
    // the three of them: killed one? It's back in a bit, so you can always look again
    for (const o of c.dress[s]) {
      if (o.id && alive.has(o.id)) continue;
      if (o.id) (o.id = 0), (o.next = K.again);
      if ((o.next -= dt) > 0) continue;
      const at = dropAt(w, s);
      const i = at ? spawnHotdog(h, DRESSED, at, true, w.rand) : -1;
      if (i < 0) continue;
      o.id = h.id[i];
      h.hp[i] *= 2; // (long enough to see what it's wearing)
      w.events.push({ k: 'dressed', x: at.x, y: UP, z: at.z, side: s });
    }
    if (c.next > 0 || about[s] >= K.interns(team[s].length, c.poured)) continue;
    const at = dropAt(w, s);
    if (at) spawnHotdog(h, INTERN, at, true, w.rand);
  }
  if (c.next <= 0) c.next = 0.8;

  for (const s of here) {
    const was = c.picks[s];
    for (const p of team[s]) {
      const fit = !p.bot && p.c.act && c.swung[p.id] !== p.c.swings ? reaching(w, p) : 0;
      if (fit) (c.picks[s] = fit), (c.swung[p.id] = p.c.swings);
      const b = p.bot && !real[s] && up(p) ? botPick(c, s, real) : null;
      if (b && Math.hypot(b.x - p.m.x, b.z - p.m.z) < 1.6) c.picks[s] = b.fit;
    }
    if (c.picks[s] === was) continue;
    const b = K.buttons[s].find((o) => o.fit === c.picks[s]);
    w.events.push({ k: 'press', x: b.x, y: UP, z: b.z, side: s });
    c.sure = 0;
  }
  if (!here.every((s) => c.picks[s])) {
    // (nobody real on the other side to ask? They say. HATS: with one person that's only PLAYTEST_HATS, and it's TEMPORARY: level2.js)
    const people = all.filter((p) => !p.bot).length;
    const ask = people > 1 || PLAYTEST_HATS ? here.find((s) => real[s] && !real[1 - s] && !c.picks[s]) : undefined;
    if (ask !== undefined && c.t > 7 && c.t - (c.asked || -99) > Q.nag && !talking(w)) (c.asked = c.t), call(w, 'has' + sum(c.sets[1 - ask]), ask);
    return;
  }
  if ((c.sure += dt) < 0.8) return;
  if (here.every((s) => c.picks[s] === c.common)) {
    kill(w);
    change(c, 'ready');
    w.gates.veil = 0;
    Object.assign(c, { at: [K.stand.x, UP + 0.98, K.stand.z], holdT: {}, next: 1.5 });
    w.events.push({ k: 'veil', x: GLASS, y: UP, z: K.stand.z - 6, up: 0 }, { k: 'right', x: K.stand.x, y: UP + 1, z: K.stand.z });
    call(w, d.told.has('made1') ? 'made2' : 'made1');
    d.told.add('made1');
    return;
  }
  // not that: it goes off in the mixer, over whoever's by it, and they all go and change
  w.events.push({ k: 'chemboom', x: K.stand.x, y: UP + 1, z: K.stand.z, why: 'bad' }, { k: 'wrong', x: K.stand.x, y: UP, z: K.stand.z });
  for (const p of all) if (up(p)) w.hurt(p, K.bad, K.stand.x, K.stand.z, true);
  costumes(w, c);
  c.mess++;
  kill(w, [DRESSED]);
  c.dress = c.sets.map((set) => set.map((fit, k) => ({ fit, id: 0, next: 1.5 + k * 1.3 })));
  Object.assign(c, { picks: [0, 0], sure: 0, asked: 0, t: 0 });
  call(w, 'bad1');
}
function reaching(w, p) {
  const m = p.m;
  const fit = looking(m, K.buttons[p.side]);
  return fit && !inCone(w.horde, m.x, m.y, m.z, m.yaw, 1.8, 0.9, 1).length ? fit : 0;
}
// (a bot goes along with somebody real; or works it out, if there's nobody)
const botPick = (c, s, real) => {
  const want = real[1 - s] ? c.picks[1 - s] : c.t > 13 ? c.common : 0;
  return want && want !== c.picks[s] ? K.buttons[s].find((b) => b.fit === want) : null;
};

// The rats, once there's something to carry. k: how many of them, against all of it
function rats(w, c, dt, k) {
  if ((c.next -= dt) > 0 || w.horde.alive >= Math.round(K.rats(w.players.size, c.poured) * k)) return;
  c.next = Math.max(0.25, 2 / w.players.size);
  const at = dropAt(w, w.rand() < 0.5 ? 0 : 1);
  if (at) spawnHotdog(w.horde, RAT, at, true, w.rand);
}
export const brideNow = (w) => ({ slots: Math.min(3, 1 + Math.ceil(((w.dir.c?.poured ?? 0) + 1) / 2)), every: 1.5 });

function aid(w, c, dt) {
  w.pickups.forEach((k, n) => {
    if (k.z > K.z1) return;
    c.aid[n] = k.used ? (c.aid[n] ?? 0) + dt : 0;
    if (c.aid[n] > K.aidEvery) k.used = false;
  });
}

// --- Her -----------------------------------------------------------------------------------
// She faces +Z at yaw 0 (her model does). a m ahead of her, and b to her right
const ahead = (b, a, r) => [b.x + Math.sin(b.yaw) * a - Math.cos(b.yaw) * r, b.z + Math.cos(b.yaw) * a + Math.sin(b.yaw) * r];
export const slamAt = (b) => ahead(b, 3, 1.5);
function her(w, d, c, dt, call) {
  const b = c.b;
  const was = b.t;
  b.t += dt;
  const then = (act, cd = 0) => Object.assign(b, { act, t: 0, cd: Math.max(b.cd, cd) });
  const hit = (x, z, r, dmg, ok = () => true) => {
    for (const p of w.players.values()) if (up(p) && p.m.y < UP + 2.5 && Math.hypot(p.m.x - x, p.m.z - z) < r && ok(p)) w.hurt(p, dmg, x, z, true);
  };
  if (b.act === 'lie') return;
  if (b.act === 'rise') return void (b.t > 5 && then('idle', 3));
  if (b.act === 'hit') return void (b.t > 1.6 && then('idle', 2));
  if (b.act === 'sweep') {
    if (was < 0.8 && b.t >= 0.8) {
      w.events.push({ k: 'bridesweep', x: b.x, y: UP + 1, z: b.z });
      hit(b.x, b.z, K.sweep.r, K.sweep.dmg, (p) => Math.cos(Math.atan2(p.m.x - b.x, p.m.z - b.z) - b.yaw) > 0.1);
    }
    return void (b.t > 1.6 && then('idle', K.rest(c.poured)));
  }
  if (b.act === 'slam') {
    if (was < 0.87 && b.t >= 0.87) {
      const [x, z] = slamAt(b);
      w.events.push({ k: 'brideslam', x, y: UP, z });
      hit(x, z, K.slam.r, K.slam.dmg);
      if (!d.told.has('slam1')) d.told.add('slam1'), call(w, 'slam1');
    }
    return void (b.t > 2.6 && then('idle', K.rest(c.poured)));
  }
  b.cd -= dt;
  // whoever's nearest, if they're near enough to bother with; whoever's carrying it, first
  let who = null;
  let near = K.sees;
  for (const p of w.players.values()) {
    const r = Math.hypot(p.m.x - b.x, p.m.z - b.z) - (c.act === 'held' && c.by === p.id ? 3 : 0);
    if (up(p) && r < near) (near = r), (who = p);
  }
  const at = who ? [who.m.x, who.m.z] : [K.home.x, K.home.z + (Math.hypot(b.x - K.home.x, b.z - K.home.z) < 0.4 ? 9 : 0)];
  const [dx, dz] = [at[0] - b.x, at[1] - b.z];
  const r = Math.hypot(dx, dz);
  const turn = Math.atan2(Math.sin(Math.atan2(dx, dz) - b.yaw), Math.cos(Math.atan2(dx, dz) - b.yaw));
  b.yaw += Math.max(-K.turn * dt, Math.min(K.turn * dt, turn));
  b.act = 'idle';
  if (who && b.cd <= 0 && r < K.sweep.r - 0.3 && Math.abs(turn) < 0.5) {
    b.last = b.last === 'slam' ? 'sweep' : 'slam';
    return void then(b.last);
  }
  // (as far as her cables go)
  if (r < 2.6 || (who && Math.abs(turn) > 1)) return;
  const [x, z] = [b.x + Math.sin(b.yaw) * K.speed * dt, b.z + Math.cos(b.yaw) * K.speed * dt];
  if (Math.hypot(x - K.home.x, z - K.home.z) > K.leash) return;
  Object.assign(b, { x, z, act: 'walk' });
}

// She's down. The magnet's come off her finger, and the power supply's out of her chest
function stepEnd(w, d, c, dt, all, { tell, call }) {
  const b = c.b;
  b.t += dt;
  // (back to the middle of the altar as she goes, so she comes down along the aisle, and what's come off her is either side of it)
  const k = Math.min(1, dt * 5);
  b.x += (K.home.x - b.x) * k;
  b.z += (K.home.z - b.z) * k;
  b.yaw -= Math.atan2(Math.sin(b.yaw), Math.cos(b.yaw)) * k;
  if (c.done) {
    for (const id of ['got1', 'got2', 'got3']) if (c.t > 1) tell(w, id);
    return;
  }
  if (c.t < 3.4) return;
  if (!c.loot) (c.loot = K.loot.map((o) => [...o])), call(w, 'fall2');
  c.loot.forEach(([x, z], n) => {
    if (c.got & (1 << n)) return;
    const p = all.find((o) => up(o) && Math.hypot(o.m.x - x, o.m.z - z) < K.take && (o.press || (o.bot && c.t > 14)));
    if (!p) return;
    c.got |= 1 << n;
    w.events.push({ k: 'loot', n, p: p.id, x, y: UP + 0.6, z });
  });
  if (c.got === 3) (c.done = d.t), (c.t = 0);
}

// For everyone's screens (with chem.js packChem). a: ACTS; b: her [x, z, yaw, which clip, s in]; x: cables gone; g: things got; l: where they are;
// cs: who's in what; pk: what each side's hit; in: how many are back on their side
export const ACTS = ['meet', 'find', 'ready', 'held', 'fly', 'sides', 'end'];
export const MOVES = ['lie', 'rise', 'idle', 'walk', 'sweep', 'slam', 'hit', 'fall'];
export function packBride(c) {
  const r = (v) => Math.round(v * 100) / 100;
  const { b } = c;
  return {
    a: ACTS.indexOf(c.act), b: [r(b.x), r(b.z), r(b.yaw), MOVES.indexOf(b.act), r(b.t)], x: c.cut, g: c.got, ...(c.loot ? { l: c.loot.flat().map(r) } : {}),
    ...(c.act === 'find' ? { cs: c.dress.flat().flatMap((o) => (o.id ? [o.id, o.fit] : [])), pk: c.picks } : {}), ...(c.act === 'sides' ? { in: c.in ?? 0 } : {}),
  };
}

// --- The bots ------------------------------------------------------------------------------
export function brideJob(w, p) {
  const c = w.dir.c;
  if (!c) return null;
  const s = p.side ?? 0;
  const mates = [...w.players.values()].filter((o) => o.side === s);
  const n = mates.indexOf(p);
  const wait = [byGlass(s, 2.5 + (n % 4) * 1.6), UP, K.bands[0] - 1.5 - (n >> 2)];
  if (c.act === 'meet') return { at: wait, job: 'go' };
  if (c.act === 'end') {
    const k = c.loot ? [0, 1].filter((i) => !(c.got & (1 << i))) : [];
    const mine = k[[...w.players.values()].filter((o) => o.bot).indexOf(p) % Math.max(1, k.length)];
    return { at: mine === undefined || c.t < 13 ? wait : [c.loot[mine][0], UP, c.loot[mine][1]], job: 'go' };
  }
  const out = away(c, p);
  if (FLASK.includes(c.act)) {
    const job = chemJob(w, p);
    return out && job?.job !== 'carry' ? out : job;
  }
  // somebody down, that they can get to?
  const down = mates.find((o) => o.c.down && mates.filter((q) => q.bot && up(q)).every((q) => Math.hypot(q.m.x - o.m.x, q.m.z - o.m.z) >= Math.hypot(p.m.x - o.m.x, p.m.z - o.m.z)));
  if (down) return { at: [down.m.x, down.m.y, down.m.z], job: 'help' };
  if (out) return out;
  if (c.act === 'sides') return { at: wait, job: 'go' };
  const real = [0, 1].map((k) => [...w.players.values()].some((o) => o.side === k && !o.bot));
  if (n === 0 && !real[s]) {
    const b = botPick(c, s, real);
    if (b) return { at: [b.x, UP, b.z - 0.9], job: 'go' };
  }
  const h = w.horde;
  let foe = null;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || sideOf(h.x[i]) !== s) continue;
    const r = Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z);
    if (!foe || r < foe[3]) foe = [h.x[i], h.y[i], h.z[i], r];
  }
  return { at: foe ? foe.slice(0, 3) : wait, job: 'fight' };
}
// (out of her way, when she's winding up)
function away(c, p) {
  const { b } = c;
  if (!['sweep', 'slam'].includes(b.act) || b.t > 0.9) return null;
  const r = Math.hypot(p.m.x - b.x, p.m.z - b.z) || 1;
  return r < K.sweep.r + 0.6 ? { at: [p.m.x + ((p.m.x - b.x) / r) * 3, UP, p.m.z + ((p.m.z - b.z) / r) * 3], job: 'flee' } : null;
}
