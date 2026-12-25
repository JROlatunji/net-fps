// Level 2's third room, the chemistry lab (docs/level-2.md), as rules with no three.js: director.js runs it, js/chemlab.js draws it.
//
// The way out's sealed, and there's a concoction that melts it. It's at one end and the door's at the other, and it goes off
// if anybody holds it for more than eight seconds, so nobody can carry it all the way. The Groom's rules (Dec 25):
//
//   - you throw it down ahead of you, and whoever gets to it next has it
//   - once you've passed it on you're MUTATED (it's over your head), and if you touch it again it explodes
//
// So it takes at least two of you, and who's still clean to carry the next one is what you have to talk about. Get it
// to the door three or four times and it's melted through. When there's no clean pair left, it wears off, for everybody.
// (Claude had four pipes at the door too, and only the mutated could see which was safe. The Groom: “This is supposed to be
// teaching the player to pass the concoction, not pick an intern (that was last room)”. One thing a room)
//
// The state, w.dir.c:
//   act     mix: all of you at a switch, pouring the next one · ready: it's on the stand · held: somebody's got it · fly: it's in the air
//   mix     how much of it's in (0 to 1); on: which switches are being held
//   t       s of that; fuse: s left before it goes off in their hands
//   by      who's got it, or threw it; to: who it's going to; k: how far it's got (0 to 1); long: s it takes
//   at      where it is: [x, y, z]
//   poured  how many so far, of need
// and on each player: mut (they've passed one on)

import { CHEM, DZ, MEET, UP, WARD, byGlass } from './level2.js';
import { rayWall, solidAt } from './geo.js';
import { pathDist } from './nav.js';
import { BREAKER, DRUNK, RAT, WINDING, damageHotdog, removeHotdog, spawnHotdog } from './horde.js';
import { sides } from './ward.js';
import { pourOne } from './drunk.js';
import { SWARM, stepSwarm } from './swarm.js';
import { chat, lastWords } from './goochat.js';
import { fly, weigh } from './ratrun.js';
import { packTables, setTables } from './tables.js';
import { alone, canFinish, legOf, packWalls, section, shutNow, stepWalls } from './walls.js';
import { guard, over, patch, picker, relay, rescue, settle, starter, stick } from './crew.js';

const up = (p) => !p.c.down;
// Where it's made and what it's for, in this room (c.room: bride.js has its own). goal: where p is taking it; finish: what they can throw it
// at from here, if that's how it ends; at: are they stood where they can pour it; far: or trying to throw it there
const HERE = {
  key: 'chemdoor', stand: CHEM.stand, x0: CHEM.x0, bands: CHEM.bands,
  goal: () => DOOR_AT, finish: () => null, at: (m) => atDoor(m), far: (m) => barsFrom(m),
};
const roomOf = (c) => c.room ?? HERE;
const DOOR_AT = [CHEM.door, UP, CHEM.z0 + 1];
const BANDS = CHEM.bands;

export function enterChem(w, d) {
  d.q = null;
  // (all died? Back to the start of it, but not the practice, if you'd done that)
  const poured = d.practised ? 1 : 0;
  sides(w);
  for (const p of w.players.values()) (p.mut = p.under = false), (p.c.vial = p.hung = 0), (p.drag = 1);
  d.c = { act: 'mix', mix: 0, on: [], t: 0, fuse: 0, by: null, to: null, k: 0, long: 1, at: null, poured, made: poured > 0, need: CHEM.need, next: 3, aid: {}, was: {}, holdT: {} };
  if (!poured) regulars(w);
  d.told.add('pounce1'); // (Grace's tip about Franks: they've heard it, and there's enough to say in here)
}

// Who's in the bar already, the first time only: along the front of it, and round the other tables. They pass out once you've poured one
function regulars(w) {
  const [bar, ...rest] = CHEM.benches;
  const off = CHEM.bench.deep / 2 + 0.85;
  const at = (x, z, s) => [x, z + s * off, s > 0 ? 0 : Math.PI]; // (facing it)
  const spots = [
    ...[5.2, 6.4, 9.1, 18.4, 19.7, 22.3].map((x) => at(x, bar[2], 1)), ...[7.6, 16.8].map((x) => at(x, bar[2], -1)),
    ...rest.flatMap(([a, b, z], n) => [at(a + 2 + n, z, n % 2 ? 1 : -1), at((a + b) / 2 + 1, z, n % 2 ? -1 : 1), at((a + b) / 2 + 2.2, z, n % 2 ? -1 : 1)]),
  ];
  // (the ones you can see first, first)
  for (const [x, z, yaw] of spots.slice(0, CHEM.drunks(w.players.size))) if (!solidAt(x, UP + 0.5, z)) pourOne(w.horde, x, UP, z, yaw, w.rand);
}

// Where it comes down if whoever's got it throws it now (the bar: nobody has to be there). m: them. Never in a wall, or on a table: over it, or short
export function lobTo(m) {
  const [dx, dz] = [-Math.sin(m.yaw), -Math.cos(m.yaw)];
  const [level, least, most, up_] = CHEM.lob;
  const free = (r) => {
    const [x, z] = [m.x + dx * r, m.z + dz * r];
    return x > CHEM.x0 + 0.5 && x < CHEM.x1 - 0.5 && z > CHEM.z0 + 0.5 && z < CHEM.z1 - 0.5 && ![-0.35, 0, 0.35].some((e) => solidAt(x + dx * e, UP + 0.5, z + dz * e));
  };
  const want = Math.max(least, Math.min(most, level + (m.pitch ?? 0) * up_));
  for (let k = 0; k <= 60; k++) for (const e of [1, -1]) {
    const r = want + e * k * 0.12;
    if (r > 0.6 && r < most + 1.2 && free(r)) return [m.x + dx * r, UP, m.z + dz * r];
  }
  return [m.x, UP, m.z];
}

// Who may it go to, from `by`? Anybody who hasn't had it. (It was only ever the other side, till Dec 26: the Groom took the sides out of the bar, as
// he had with the bride)
export const mayCatch = (by, p) => p !== by && !p.mut;

// Who you'd throw it to: whoever you're looking at most nearly, near enough, with nothing in the way. Right or wrong
export function aimed(w, p, players = w.players.values(), far = CHEM.toss) {
  const [lx, lz] = [-Math.sin(p.m.yaw), -Math.cos(p.m.yaw)];
  let best = null;
  let near = CHEM.aim;
  for (const o of players) {
    if (o === p || o.id === p.id || !up(o)) continue;
    const [dx, dz] = [o.m.x - p.m.x, o.m.z - p.m.z];
    const r = Math.hypot(dx, dz);
    if (r > far || r < 0.3 || Math.abs(o.m.y - p.m.y) > 2) continue;
    const off = Math.acos(Math.max(-1, Math.min(1, (dx * lx + dz * lz) / r))) + r * 0.003; // (one behind the other? The one in front)
    if (off > near || rayWall(p.m.x, p.m.y + 1.6, p.m.z, dx, 0, dz, r) < r - 0.2) continue;
    near = off;
    best = o;
  }
  return best;
}

// The switches: one for each of you, in a ring
export const switches = (n) => Array.from({ length: Math.max(1, n) }, (_, k) => {
  const a = ((k + 0.5) / Math.max(1, n)) * Math.PI * 2;
  return [CHEM.stand.x + Math.sin(a) * CHEM.ring, CHEM.stand.z + Math.cos(a) * CHEM.ring];
});
// The nearest to m that nobody's on
export const switchBy = (m, spots, on = []) => spots.reduce((best, [x, z], k) => {
  const r = Math.hypot(m.x - x, m.z - z);
  return !on[k] && r < CHEM.by && (best < 0 || r < Math.hypot(m.x - spots[best][0], m.z - spots[best][1])) ? k : best;
}, -1);
// Near enough to pour it on the bars: one press, no holding (the Groom, Dec 25)
export const atDoor = (m) => m.z < CHEM.z0 + 2.6 && m.y < UP + 0.6 && Math.abs(m.x - CHEM.door) < 2.2;
export const barY = (n) => UP + 0.55 + ((CHEM.need - 1 - n) * 2.1) / (CHEM.need - 1);
// Looking at the bars from further off? (You can't throw it at them. His: say so)
export function barsFrom(m) {
  const [dx, dz] = [CHEM.door - m.x, CHEM.z0 + 0.25 - m.z];
  const r = Math.hypot(dx, dz);
  if (r > CHEM.bars || m.y > UP + 1.5) return false;
  const off = Math.acos(Math.max(-1, Math.min(1, (-dx * Math.sin(m.yaw) - dz * Math.cos(m.yaw)) / r))) - Math.atan2(1.6, r);
  return off < 0.25 && rayWall(m.x, UP + 1.6, m.z, dx, 0, dz, r) >= r - 0.7;
}

export const noFlask = (w) => {
  for (const p of w.players.values()) p.c.vial = 0;
};
function next(w, c) {
  noFlask(w);
  Object.assign(c, { act: 'mix', mix: 0, on: [], t: 0, by: null, to: null, at: null, holdT: {} });
}
// Everybody's fresh again
function freshen(w) {
  for (const p of w.players.values()) p.mut = false;
}
// Too few left who aren't green to get it there? Then that's that go over (the Groom, Dec 26: “an attempt to start again, not a wipe”): it's gone, and nobody's
// green, and you make another for the same bar. It used to wear off by itself, which was Claude's, and he didn't want it
function giveUp(w, c, again, call) {
  if (canFinish(w) || ![...w.players.values()].some((p) => p.mut)) return false;
  if (c.act !== 'mix') {
    w.events.push({ k: 'chemboom', x: c.at?.[0] ?? CHEM.stand.x, y: (c.at?.[1] ?? UP) + 0.6, z: c.at?.[2] ?? CHEM.stand.z, why: 'none' });
    c.lost = (c.lost ?? 0) + 1;
    (c.pack = null), (c.next = SWARM.taps);
    again();
  }
  freshen(w);
  w.events.push({ k: 'cured' });
  call(w, 'cured1');
  return true;
}

// It goes off. why: 'twice' (they'd had it already), 'long', 'down'
function boom(w, c, again, x, y, z, why, call) {
  w.events.push({ k: 'chemboom', x, y: y + 1, z, why });
  c.lost = (c.lost ?? 0) + 1;
  noFlask(w);
  for (const p of w.players.values()) {
    const r = Math.hypot(p.m.x - x, p.m.z - z);
    if (up(p) && r < CHEM.blast.r && Math.abs(p.m.y - y) < 2.5) w.hurt(p, Math.round((r < 0.05 || c.room ? CHEM.blast.dmg : CHEM.blast.near) * (1 - (0.6 * r) / CHEM.blast.r)), x, z, true);
  }
  const h = w.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i] && Math.hypot(h.x[i] - x, h.z[i] - z) < (c.room ? CHEM.blast.r : CHEM.blast.rats)) damageHotdog(h, i, 400, x, z, 1, 6, w.events, null, 'boom', w.time);
  if (!c.room) (c.pack = null), (c.next = SWARM.taps);
  again(true);
  call(w, { twice: 'boomTwice', long: 'boomLong', down: 'boomUnder', burst: 'boomBurst', under: 'boomUnder', left: 'boomLeft' }[why]);
}

// Who the Breakthrough's after: whoever's got it, or is about to
export const carrying = (w) => {
  const c = ['chem', 'bride'].includes(w.dir.stage) ? w.dir.c : null;
  return c?.act === 'held' ? c.by : c?.act === 'fly' ? (c.mark ? c.by : c.to) : null;
};
// It's burst (specials.js breaker): everybody near, them and you, and the concoction with whoever's got it
export function breakBurst(w, e) {
  const B = CHEM.breaker;
  for (const p of w.players.values()) {
    const r = Math.hypot(p.m.x - e.x, p.m.z - e.z);
    if (!up(p) || r > B.r || Math.abs(p.m.y - e.y) > 2.5) continue;
    if (w.dir.stage === 'chem' && section(w, p.m.z) !== section(w, e.z)) continue; // (a shut row's in the way: walls.js)
    if (w.dir.c?.act === 'held' && w.dir.c.by === p.id) w.dir.c.struck = true;
    w.hurt(p, Math.round(B.dmg * (1 - (0.5 * r) / B.r)), e.x, e.z, true);
  }
  // (or it's on the floor, right by him)
  if (w.dir.c?.act === 'floor' && Math.hypot(w.dir.c.at[0] - e.x, w.dir.c.at[2] - e.z) < B.r) w.dir.c.struck = true;
  const h = w.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] !== BREAKER && Math.hypot(h.x[i] - e.x, h.z[i] - e.z) < B.r) damageHotdog(h, i, 400, e.x, e.z, 1, 6, w.events, e.by, 'boom', w.time);
  const by = e.by && w.players.get(e.by);
  if (by) by.c.kills++, w.kills++;
  if (w.dir.stage === 'chem' && !w.dir.c.done) spill(w, e);
}
// (the Groom, Dec 26: they need to burst swarms of rats, and a noxious cloud of gas you've got to keep out of)
function spill(w, e) {
  const B = CHEM.burst;
  const h = w.horde;
  const n = Math.round(B.rats(w.players.size) * Math.max(0.5, 1 - 0.15 * (w.dir.c.lost ?? 0)));
  for (let k = 0; k < n && h.alive < CHEM.horde; k++) {
    const i = spawnHotdog(h, RAT, { kind: 'walk', x: e.x, y: UP, z: e.z, spread: 0 }, true, w.rand);
    if (i < 0) break;
    const a = (k / n) * Math.PI * 2 + w.rand() * 0.5;
    const r = B.out * (0.6 + 0.7 * w.rand());
    h.hp[i] = SWARM.hp;
    h.y[i] = UP + 0.5;
    fly(h, i, e.x + Math.cos(a) * r, e.z + Math.sin(a) * r, 0.55, 5 + 2 * w.rand());
  }
  w.hazards.push({ k: 'gas', x: e.x, y: UP, z: e.z, r: B.gas.r, t: B.gas.t, life: B.gas.t, dps: B.gas.dps, wait: B.gas.wait });
  w.events.push({ k: 'spill', x: e.x, y: UP + 1, z: e.z, n });
  if (!w.dir.told.has('gas1')) w.dir.told.add('gas1'), w.dir.lines.push({ id: 'gas1', at: w.time, stage: w.dir.stage });
}

// What everybody's just pressed (tap), and what they're holding (press)
export function presses(w, c) {
  for (const p of w.players.values()) {
    const was = c.was[p.id] ?? {};
    const now = { atk: p.c.atk, use: p.c.useHeld };
    p.tap = (now.atk && !was.atk) || (now.use && !was.use);
    p.press = now.use || (p.id === c.by && now.atk);
    c.was[p.id] = now;
  }
}

export function stepChem(w, d, dt, { tell, call, talking }) {
  const c = d.c;
  const all = [...w.players.values()];
  sides(w);
  c.t += dt;
  settle(w, c);
  if (!c.done) chat(w, c, talking(w), (id) => call(w, id));
  weigh(w, c.act === 'held' && !c.done ? c.by : null, dt);
  // (nobody's left behind)
  all.forEach((p, n) => {
    if (p.m.z > WARD.z0 + DZ - 0.4) Object.assign(p.m, { x: byGlass(p.side, 1 + (n % 4) * 0.9), y: UP, z: MEET.z0 + DZ + 2 + (n % 3), vx: 0, vy: 0, vz: 0 });
  });
  setTables(w);
  stepWalls(w, c, dt, () => !d.told.has('tab2') && (d.told.add('tab2'), call(w, 'tab2')));
  if (!c.done && giveUp(w, c, () => next(w, c), call)) return;
  w.gates.chemIn = 0;
  w.gates.lockB = 1;
  w.gates.between = 0;
  w.gates.chemOut = c.done && d.t - c.done > CHEM.melt ? 0 : 1; // (once the last bar's run)
  if (c.done) {
    if (d.t - c.done > 2) for (const id of ['mag9', 'mag10']) tell(w, id);
    // (the last word's Jamal's, as the first of you goes through the door: what's in there. Then the next doors open, and it's a chapel: grace.js)
    if (all.some((p) => p.m.z < CHEM.z0 - 0.4)) c.out = true;
    if (c.out && d.told.has('mag10')) for (const id of ['mag7', 'mag8']) tell(w, id);
    // (on through, everybody who's on their feet, and it's the reactor hall. A bit of a wait for the last of you, and no more)
    const [on, ups] = [all.filter((p) => p.m.z < CHEM.z0 - 2.5).length, all.filter(up).length];
    c.wait = on ? (c.wait ?? 0) + dt : 0;
    if (on && (on >= ups || c.wait > 14) && d.told.has('mag8') && !talking(w)) c.on2 = true;
    return;
  }
  // (he's barred the door; and once there's one made, it's got a face)
  // (somebody's just been sick on somebody, and you were near enough to see it)
  if (!c.poured && w.log.some((e) => e.k === 'drunksick' && e.to && all.some((p) => Math.hypot(p.m.x - e.x, p.m.z - e.z) < 12)) && !d.lines.length && !talking(w) && (c.made || d.told.has('chem4b'))) tell(w, 'sick1'), tell(w, 'sick2');
  for (const id of c.made ? ['chem5', 'chem6', 'chem7', 'chem8'] : ['chem1', 'chem2', 'chem3', 'chem3b', 'chem4', 'chem4b']) if (d.t > 1) tell(w, id);
  aid(w, c, dt);
  stepSwarm(w, c, dt);
  if (c.poured && w.horde.alive > 2) tell(w, 'rat1'), tell(w, 'rat2');
  breakers(w, c, dt, call);

  presses(w, c);

  if (c.act === 'mix') {
    // everybody on their feet at a switch of their own, and holding it: all of them at once, or nothing comes out
    const here = all.filter(up);
    const spots = switches(all.length);
    c.on = spots.map(() => 0);
    for (const p of here) {
      const k = switchBy(p.m, spots, c.on);
      if (k >= 0 && p.c.useHeld && !p.c.held) c.on[k] = 1;
    }
    const held = c.on.reduce((a, b) => a + b, 0);
    if (here.length < all.length || held < all.length) return;
    c.mix = Math.min(1, c.mix + dt / CHEM.fill);
    if (c.mix < 1) return;
    Object.assign(c, { act: 'ready', t: 0, on: [], at: [CHEM.stand.x, UP + 0.98, CHEM.stand.z] });
    if (!c.made) {
      c.made = true;
      d.lines = d.lines.filter((l) => !l.id.startsWith('chem')); // (you've worked it out)
    }
    w.events.push({ k: 'brewed', x: CHEM.stand.x, y: UP + 1, z: CHEM.stand.z });
    return;
  }
  stepFlask(w, d, c, dt, { call, next: () => next(w, c), poured: (holder) => {
      c.poured++;
      c.lost = 0;
      d.practised = true;
      round(w); // (the drunk ones too, after the first: out cold)
      freshen(w); // (it's a new bar: everybody can have it again)
      w.events.push({ k: 'poured', x: CHEM.door, y: UP + 1.4, z: CHEM.z0 + 0.4, n: c.poured, of: c.need });
      if (c.poured >= c.need) {
        noFlask(w);
        Object.assign(c, { act: 'mix', mix: 0, on: [], done: d.t, by: null, at: null });
        for (const p of all) p.mut = false;
        const h = w.horde;
        for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === BREAKER) removeHotdog(h, i); // (nobody goes off once it's over)
        for (let i = 0; i < h.used; i++) if (h.on[i]) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, w.events, null, 'door', w.time);
        w.events.push({ k: 'melted', x: CHEM.door, y: UP + 1.4, z: CHEM.z0 });
        d.lines = d.lines.filter((l) => !l.id.startsWith('chem')); // (too late to explain it now)
        for (const id of ['chem1', 'chem2', 'chem3', 'chem3b', 'chem4', 'chem4b', 'chem5', 'chem6', 'chem7', 'chem8']) d.told.add(id);
        if (lastWords(w, c.poured, (id) => call(w, id))) d.lines = [{ id: 'melt1', at: w.time, stage: d.stage }];
        else call(w, 'melt1');
        return void d.lines.push({ id: 'melt2', at: w.time, stage: d.stage });
      }
      // (it, and him, and then her)
      const said = lastWords(w, c.poured, (id) => call(w, id));
      if (!said) call(w, 'pour' + Math.min(3, c.poured));
      // (never mind whatever else anybody was going to say about the last one)
      d.lines = d.lines.filter((l) => !/^(hang|break|rat|mut|boom|far|cured|tab|gas|floor|goo\d)/.test(l.id));
      if (said) d.lines.unshift({ id: 'pour' + Math.min(3, c.poured), at: w.time, stage: d.stage });
      // (and he pulls the tables out: tables.js)
      const say = [[], ['tab1', 'tab1b', 'tab1c', 'tab6'], ['tab5', 'tab7'], ['tab3', 'tab4']][c.poured];
      for (const id of say.length && !d.told.has(say[0]) ? say : c.poured > 1 ? [c.poured < 3 ? 'pour2b' : 'pour3b'] : []) d.told.add(id), d.lines.push({ id, at: w.time, stage: d.stage });
      return next(w, c);
  } });
}

// A bar's melted: the fumes see off everything in there, and everybody's up again, and a bit better. (So the next one's a fresh go at it, and
// nobody limps into it)
function round(w) {
  const h = w.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i]) h.kind[i] === BREAKER ? removeHotdog(h, i) : damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, w.events, null, 'door', w.time);
  w.dir.c.pack = null;
  w.dir.c.next = SWARM.taps;
  w.hazards = w.hazards.filter((z) => z.k !== 'gas');
  for (const p of w.players.values()) {
    const was = p.c.hp;
    if (p.c.down) Object.assign(p.c, { down: 0, hp: 0, held: null, kd: 0 }), (p.revive = 0);
    p.c.hp = Math.min(p.c.maxHp, p.c.hp + CHEM.round);
    if (p.c.hp > was) w.events.push({ k: 'heal', p: p.id, ...(was <= 0 ? { up: 1 } : {}) });
  }
}

// The concoction itself, from when there's one on the stand: picked up, carried, thrown, caught, poured, or gone off. next(): get ready for
// another; poured(holder, what): it got where it was going
export function stepFlask(w, d, c, dt, { call, next: again, poured }) {
  const all = [...w.players.values()];
  const room = roomOf(c);
  const holder = c.by ? w.players.get(c.by) : null;
  if (c.act === 'ready') {
    for (const p of all) {
      const by = up(p) && !p.c.held && p.press && Math.hypot(p.m.x - room.stand.x, p.m.z - room.stand.z) < CHEM.reach;
      c.holdT[p.id] = by ? (c.holdT[p.id] ?? 0) + dt : 0;
      if (c.holdT[p.id] < CHEM.take) continue;
      if (p.mut) return boom(w, c, again, p.m.x, p.m.y, p.m.z, 'twice', call);
      return take(w, c, p);
    }
  } else if (c.act === 'held') {
    if (!holder) return again();
    c.at = [holder.m.x, holder.m.y + 1.1, holder.m.z];
    if (c.struck) return (c.struck = false), boom(w, c, again, holder.m.x, holder.m.y, holder.m.z, 'burst', call);
    if (!up(holder)) return boom(w, c, again, holder.m.x, holder.m.y, holder.m.z, c.mobbed ? 'under' : 'down', call);
    c.mobbed = holder.hung > 1;
    if (c.mobbed && all.length > 1 && !d.told.has('hang1')) d.told.add('hang1'), call(w, 'hang1'), d.lines.push({ id: 'hang2', at: w.time, stage: d.stage });
    c.fuse -= dt;
    holder.c.vial = Math.max(0.05, c.fuse);
    if (c.fuse <= 0) return boom(w, c, again, holder.m.x, holder.m.y, holder.m.z, holder.under ? 'under' : 'long', call);
    if (holder.under) return; // (under a pile of rats: ratrun.js)
    // Press, or press and hold, and it goes to whoever you're looking at, or whoever you look at next. (But let go of the button you
    // picked it up with first. It used to want a fresh press at just the right moment, and he held Attack and nothing happened)
    if (!holder.press) c.free = true;
    if (!holder.press || !c.free || c.t < CHEM.settle) return;
    if (room.at?.(holder.m)) return poured(holder);
    if (!c.room) {
      const land = lobTo(holder.m);
      holder.c.vial = 0;
      holder.mut = true; // (it's what it does to you)
      Object.assign(c, { act: 'fly', t: 0, to: null, mark: null, k: 0, long: 0.3 + Math.hypot(land[0] - holder.m.x, land[2] - holder.m.z) / CHEM.speed, land, from: [holder.m.x, holder.m.y + 1.5, holder.m.z] });
      w.events.push({ k: 'chemthrow', p: holder.id, x: holder.m.x, y: holder.m.y + 1.5, z: holder.m.z });
      if (!d.told.has('mut1')) d.told.add('mut1'), call(w, 'mut1');
      return;
    }
    // (the church: at what it's for, if it's nearer the middle of what you're looking at than anybody is)
    const mark = room.finish(c, holder.m);
    const to = mark ? { id: mark.id, m: mark, mark } : aimed(w, holder, undefined, c.room ? CHEM.throw : CHEM.toss);
    if (!to && room.far?.(holder.m, c)) {
      if (w.time - (c.farT ?? -9) > 5) (c.farT = w.time), call(w, room.says?.(c) ?? 'far1');
      return; // (it's still in their hands)
    }
    if (!to) return void (holder.tap && w.events.push({ k: 'nope', p: holder.id, what: 'throw' }));
    const r = Math.hypot(to.m.x - holder.m.x, to.m.z - holder.m.z);
    holder.c.vial = 0;
    holder.mut = true; // (it's what it does to you)
    Object.assign(c, { act: 'fly', t: 0, to: to.id, mark: to.mark ?? null, k: 0, long: 0.25 + r / CHEM.speed, bend: room.bend?.(c, holder.m, to.m) ?? null, from: [holder.m.x, holder.m.y + 1.5, holder.m.z] });
    w.events.push({ k: 'chemthrow', p: holder.id, to: to.id, x: holder.m.x, y: holder.m.y + 1.5, z: holder.m.z });
    if (!d.told.has('mut1')) d.told.add('mut1'), call(w, 'mut1');
  } else if (c.act === 'fly' && !c.room) {
    c.k = Math.min(1, c.t / c.long);
    c.at = c.from.map((v, n) => v + (c.land[n] - v) * c.k);
    c.at[1] += 1.5 * Math.sin(Math.PI * c.k);
    if (c.k < 1) return;
    Object.assign(c, { act: 'floor', t: 0, at: [...c.land], fuse: CHEM.floor, holdT: {}, struck: false });
    w.events.push({ k: 'chemland', x: c.at[0], y: c.at[1], z: c.at[2] });
    if (!d.told.has('floor1')) d.told.add('floor1'), call(w, 'floor1');
  } else if (c.act === 'floor') {
    // (on the floor: somebody has to pick it up. And it had better be the right one)
    const [x, y, z] = c.at;
    if (c.struck) return (c.struck = false), boom(w, c, again, x, y, z, 'burst', call);
    if ((c.fuse -= dt) <= 0) return boom(w, c, again, x, y, z, 'left', call);
    // (nothing to press: you've only to get to it. The right one first, if there are two of you there)
    const by = (r, ok) => all.filter((p) => up(p) && !p.c.held && ok(p) && Math.abs(p.m.y - y) < 1.2 && Math.hypot(p.m.x - x, p.m.z - z) < r).sort((o, q) => Math.hypot(o.m.x - x, o.m.z - z) - Math.hypot(q.m.x - x, q.m.z - z))[0];
    const right = by(CHEM.grab, (p) => !p.mut);
    if (right) return take(w, c, right);
    const wrong = by(CHEM.touch, (p) => p.mut);
    if (wrong) return boom(w, c, again, wrong.m.x, wrong.m.y, wrong.m.z, 'twice', call);
  } else if (c.act === 'fly') {
    const to = c.mark ? { m: c.mark, c: {} } : w.players.get(c.to);
    if (!to || !holder) return again();
    c.k = Math.min(1, c.t / c.long);
    c.at = [0, 1, 2].map((n) => c.from[n] + ([to.m.x, to.m.y + 1.2, to.m.z][n] - c.from[n]) * c.k);
    c.at[1] += 1.4 * Math.sin(Math.PI * c.k);
    // (the bride's in the way? Her ring swings it round her)
    if (c.bend) (c.at[0] += c.bend[0] * 4 * c.k * (1 - c.k)), (c.at[2] += c.bend[1] * 4 * c.k * (1 - c.k));
    if (c.k < 1) return;
    if (c.mark) return poured(holder, c.mark);
    const [x, z] = [to.m.x, to.m.z];
    if (!up(to)) return boom(w, c, again, x, to.m.y, z, 'down', call);
    if (to.mut) return boom(w, c, again, x, to.m.y, z, 'twice', call);
    take(w, c, to);
  }
}

// s of it in your hands: less for every one you've poured, and for more of you (not in the bride's room: c.room)
export const fuseOf = (w, c) => (c.room ? c.room.fuse(c) : Math.min(CHEM.fuse, CHEM.fuses(Math.min(3, c.poured), w.players.size) + CHEM.mercy * (c.lost ?? 0)));
function take(w, c, p) {
  c.struck = c.free = c.mobbed = false;
  c.hands = (c.hands ?? 0) + 1;
  Object.assign(c, { act: 'held', t: 0, fuse: fuseOf(w, c), by: p.id, to: null, holdT: {} });
  c.full = p.c.vial = c.fuse;
  p.c.act = 0;
  p.c.charge = 0;
  w.events.push({ k: 'chemtake', p: p.id, x: p.m.x, y: p.m.y + 1.1, z: p.m.z });
}

// Health, there again a bit after it's been taken
function aid(w, c, dt) {
  w.pickups.forEach((k, n) => {
    if (k.z > CHEM.z1) return;
    c.aid[n] = k.used ? (c.aid[n] ?? 0) + dt : 0;
    if (c.aid[n] > CHEM.aidEvery) k.used = false;
  });
}

// How many swing at one of you at once, and how often (the rats themselves: swarm.js)
export const chemNow = (w) => {
  const { slots, every } = CHEM.runs[Math.min(CHEM.runs.length - 1, w.dir.c?.poured ?? 0)] ?? CHEM.runs[1];
  return w.players.size < 4 ? { slots: Math.max(3, slots - 1), every: every * 1.2 } : { slots, every }; // (only two or three of you? A bit easier)
};

// The Breakthrough: from the first time anybody's got it, one after another, coming at them from up ahead
function breakers(w, c, dt, call) {
  const B = CHEM.breaker;
  if (c.poured < 2) return;
  c.nextB = (c.nextB ?? B.first) - dt;
  // (on the last one, he's about before you've even picked it up)
  const early = c.act === 'ready' && c.poured === CHEM.need - 1 && c.t > B.early;
  if (c.nextB > 0 || !(c.act === 'held' || early)) return;
  const h = w.horde;
  let about = 0;
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === BREAKER) about++;
  if (about >= B.most(w.players.size, c.poured)) return;
  const p = w.players.get(c.by);
  if (!early && !p) return;
  // (never in on somebody by themselves: there'd be nowhere to go)
  if (early ? [...w.players.values()].some((o) => up(o) && alone(w, o)) : alone(w, p)) return;
  // (nor after the last of you who can have it: they couldn't throw it to anybody)
  if (!early && ![...w.players.values()].some((o) => o !== p && !o.mut)) return;
  let x;
  let z;
  if (early) {
    // (as far from everybody as he can be)
    const who = [...w.players.values()].filter(up);
    [x, z] = BANDS.slice(1).flatMap((b) => [4, 13.5, 23].map((a) => [a, b])).map(([a, b]) => [a, b, Math.min(...who.map((o) => Math.hypot(o.m.x - a, o.m.z - b)))]).sort((o, q) => q[2] - o[2])[0];
  } else {
    z = [...BANDS].reverse().find((b) => b < p.m.z - 9 && b > p.m.z - 20) ?? BANDS.at(-1);
    x = p.m.x > (CHEM.x0 + CHEM.x1) / 2 ? p.m.x - 4 : p.m.x + 4;
    if (Math.hypot(x - p.m.x, z - p.m.z) < 7) return;
  }
  if (solidAt(x, UP + 0.5, z)) return;
  const i = spawnHotdog(h, BREAKER, { kind: 'drop', x, y: UP, z, from: CHEM.top - UP - 0.2, spread: 0 }, true, w.rand);
  if (i < 0) return;
  c.nextB = B.every(c.poured);
  w.events.push({ k: 'breaker', x, y: UP, z });
  if (!w.dir.told.has('break1')) {
    w.dir.told.add('break1'), call(w, 'break1');
    w.dir.lines.push({ id: 'break2', at: w.time, stage: w.dir.stage });
  }
}

// For everyone's screens. h: who's got it; f: s left; at: where it is
const ACTS = ['mix', 'ready', 'held', 'fly', 'floor'];
export function packChem(c) {
  const r = (v) => Math.round(v * 100) / 100;
  return { a: ACTS.indexOf(c.act), b: c.act === 'mix' ? r(c.mix) : 1, sw: c.on, p: c.poured, n: c.need, h: c.act === 'held' ? c.by : null, f: r(Math.max(0, c.fuse)), fl: c.act === 'held' ? r(c.full ?? CHEM.fuse) : c.act === 'floor' ? CHEM.floor : CHEM.fuse, at: c.at?.map(r) ?? null, o: c.done ? 1 : 0, ...(c.room ? {} : { tb: packTables(c), wl: packWalls(c) }) };
}

// --- The bots --------------------------------------------------------------------------
const toDoor = (w, x, z, c = w.dir.c) => {
  const at = roomOf(c).goal(c);
  return pathDist(roomOf(c).key + at[0] + at[2], x, UP, z, ...at, w.time);
};
// Where best to catch it: as near the door as you can get and still have a clear throw from whoever's got it
const spotsIn = (room) => (room.spots ??= room.bands.flatMap((z) => Array.from({ length: 10 }, (_, k) => [room.x0 + 1.4 + k * 2.75, z])).filter(([x, z]) => !solidAt(x, UP + 0.5, z)));
function catchAt(w, c, m) {
  const SPOTS = spotsIn(roomOf(c));
  if (c.spot && w.time - c.spot.t < 0.4) return c.spot.at;
  // (they've time yet: go on ahead, as far as they'll have got by then and a throw on from there)
  if (c.act !== 'held' || c.fuse > 3.2) {
    const want = toDoor(w, m.x, m.z) - (c.act === 'held' ? Math.max(0, c.fuse - 2) : fuseOf(w, c) - 2) * CHEM.carry * 0.9 - 7;
    // (and down the same side of the room: it won't go right across it)
    const at = SPOTS.map(([x, z]) => [Math.abs(toDoor(w, x, z) - Math.max(2, want)) + 0.3 * Math.abs(x - m.x), x, z]).sort((a, b) => a[0] - b[0])[0];
    c.spot = { t: w.time, at: [at[1], UP, at[2]] };
    return c.spot.at;
  }
  let best = null;
  let far = Infinity;
  for (const [x, z] of SPOTS) {
    const [dx, dz] = [x - m.x, z - m.z];
    const r = Math.hypot(dx, dz);
    if (r > (c.room ? CHEM.toss - 1.5 : CHEM.lob[2] - 0.7) || r < 3 || rayWall(m.x, UP + 1.6, m.z, dx, 0, dz, r) < r) continue;
    const l = toDoor(w, x, z);
    if (l < far) (far = l), (best = [x, UP, z]);
  }
  c.spot = { t: w.time, at: best };
  return best;
}
const nearest = (list, x, z) => list.reduce((a, p) => (!a || Math.hypot(p.m.x - x, p.m.z - z) < Math.hypot(a.m.x - x, a.m.z - z) ? p : a), null);

// What this bot's for just now: { at: [x, y, z], job, to, guard }. how: 'together', or (for scripts/test-together.mjs) 'passing', with nobody
// looking after anybody, or 'apart', with nobody going on ahead to catch it either
export function chemJob(w, p, how = 'together') {
  const c = w.dir.c;
  if (!c) return null;
  if (c.done) return { at: [CHEM.door, UP, CHEM.z0 - 4], job: 'go' };
  const room = roomOf(c);
  const { stand } = room;
  const all = [...w.players.values()].filter(up);
  const holder = c.by ? w.players.get(c.by) : null;
  // about to go off, and right by it? Away; unless you're carrying: then you keep going
  const h0 = w.horde;
  let brk = -1;
  for (let i = 0; i < h0.used; i++) if (h0.on[i] && h0.kind[i] === BREAKER) {
    const r = Math.hypot(h0.x[i] - p.m.x, h0.z[i] - p.m.z);
    if (h0.state[i] === WINDING && h0.aux[i] && r < CHEM.breaker.r + 0.8 && p !== holder) return { at: [p.m.x + ((p.m.x - h0.x[i]) / (r || 1)) * 4, UP, p.m.z + ((p.m.z - h0.z[i]) / (r || 1)) * 4], job: 'flee' };
    if (!(h0.state[i] === WINDING && h0.aux[i])) brk = i;
  }
  const rows = shutNow(w);
  const with_ = how === 'together';
  // (who's got it, or is just about to; and who's over each table for them)
  const loose = !c.room && (c.act === 'fly' || c.act === 'floor');
  const from = c.act === 'held' ? holder : loose ? picker(w, c, how) ?? holder : c.act === 'fly' ? w.players.get(c.to) ?? holder : c.act === 'ready' && rows.length ? starter(w, c, rows) : null;
  const posts = rows.length && from && how !== 'apart' ? relay(w, c, rows, from) : [];
  const busy = new Set([from?.id, ...posts.map((o) => o.p.id)]);
  if (with_) {
    // (whoever's nearest that's got nothing else on; or anybody, if there's nobody it'd be waiting for)
    const free = all.filter((b) => b.bot && b !== holder);
    const down = [...w.players.values()].find((o) => o.c.down && section(w, o.m.z) === section(w, p.m.z) && (nearest(free.filter((b) => !busy.has(b.id)), o.m.x, o.m.z) ?? (c.act === 'mix' ? nearest(free, o.m.x, o.m.z) : null)) === p);
    if (down) return { at: [down.m.x, down.m.y, down.m.z], job: 'help' };
    if (c.act === 'mix' && c.t < 14) {
      const pack = patch(w, p);
      if (pack) return pack;
    }
  }
  // (they're under a pile of rats: never mind what else you were on your way to do, if there's nobody nearer. They can't throw it to you till they're out)
  if (with_ && c.act === 'held' && holder.under && holder !== p) {
    const by = rescue(w, p, holder);
    if (by) return by;
  }
  // (it's on the floor, or nearly: whoever's going to pick it up, goes)
  if (loose && from === p && p !== holder) return { at: [c.land[0], UP, c.land[2]], job: 'take' };
  if (c.act === 'held' && holder === p && legOf(p.m.z, rows) < rows.length) return { ...over(w, c, p, rows), job: 'carry' };
  if (c.act === 'held' && holder === p) {
    const left = toDoor(w, p.m.x, p.m.z);
    const makes = left / CHEM.carry + 0.4 < c.fuse;
    const can = makes ? [] : all.filter((o) => mayCatch(p, o) && Math.hypot(o.m.x - p.m.x, o.m.z - p.m.z) < (c.room ? CHEM.toss : CHEM.lob[2] + 1.5) - 0.4 && rayWall(p.m.x, p.m.y + 1.6, p.m.z, o.m.x - p.m.x, 0, o.m.z - p.m.z, 99) >= Math.hypot(o.m.x - p.m.x, o.m.z - p.m.z) - 0.2);
    const by = can.map((o) => [toDoor(w, o.m.x, o.m.z), o]).sort((a, b) => a[0] - b[0])[0];
    // (as far on as you can with it, and then to whoever's furthest ahead)
    const to = by && (c.fuse < 2.2 || (by[0] < left - (c.room ? 7 : 3) && c.fuse < 4.5)) ? by[1] : null;
    // (nobody there? Better on the floor than in its hands)
    const lob = !c.room && !makes && !to && c.fuse < 1;
    return { at: room.goal(c), job: 'carry', to, lob, mark: room.finish(c, p.m, true) };
  }
  const clean = all.filter((o) => !o.mut);
  if (c.act === 'mix') {
    // a switch: whichever nobody real's at, in order
    const spots = switches(w.players.size);
    const taken = [];
    for (const o of w.players.values()) if (!o.bot) {
      const k = switchBy(o.m, spots, taken);
      if (k >= 0) taken[k] = 1;
    }
    const free = spots.map((_, k) => k).filter((k) => !taken[k]);
    const k = free[[...w.players.values()].filter((o) => o.bot).indexOf(p)];
    if (k !== undefined) return { at: [spots[k][0], UP, spots[k][1]], job: 'switch' };
  }
  if (c.act === 'ready' && rows.length) {
    // (somebody real first, if there's anybody it wouldn't blow up; and not till they're all in place)
    const set = posts.every((o) => legOf(o.p.m.z, rows) === o.leg && (!o.p.bot || Math.hypot(o.p.m.x - o.at[0], o.p.m.z - o.at[2]) < 4));
    // (and never without anybody real, if there's one who still could: they were winning it for him. He'd have to be a long time about it)
    const yours = clean.some((o) => !o.bot);
    const with1 = !yours || posts.some((o) => !o.p.bot);
    if (p === from) return p.bot && (how === 'apart' || (posts.length === rows.length && set && with1) || c.t > (yours ? CHEM.shyer : 25)) ? { at: [stand.x, UP, stand.z - 1.1], job: 'take' } : { at: [stand.x, UP, stand.z - 1.6], job: 'fight', guard: p.id };
  } else if (c.act === 'ready') {
    // (somebody real first, if there's anybody it wouldn't blow up)
    const real = clean.some((o) => !o.bot);
    const mine = nearest(clean.filter((o) => o.bot), stand.x, stand.z);
    const other = mine && nearest(clean.filter((o) => o.bot && o !== mine), stand.x, stand.z);
    if (p === mine && (!real || c.t > CHEM.shy)) return { at: [stand.x, UP, stand.z - 1.1], job: 'take' };
    if (p === other) return { at: catchAt(w, c, stand) ?? [stand.x, UP, room.bands[1]], job: 'catch' };
    if (mine) busy.add(mine.id).add(other?.id);
  }
  const post = posts.find((o) => o.p === p);
  if (post) return { at: post.at, job: 'catch' };
  if (holder && (c.act === 'held' || c.act === 'fly')) {
    const able = clean.filter((o) => o.bot && o !== holder && o !== from && legOf(o.m.z, rows) >= legOf(from.m.z, rows) && !busy.has(o.id));
    const at = able.length && legOf(from.m.z, rows) === rows.length ? catchAt(w, c, from.m) : null;
    // (the same one, till it's changed hands)
    if (!able.some((o) => o.id === c.catcher)) c.catcher = at ? nearest(able, at[0], at[2]).id : null;
    if (at && c.catcher === p.id) return { at, job: 'catch' };
    if (at) busy.add(c.catcher);
  }
  // the Breakthrough first, if there's one after them
  const free = all.filter((o) => o.bot && !busy.has(o.id));
  if (brk >= 0 && (!with_ || free.length < 2 || nearest(free, h0.x[brk], h0.z[brk]) === p)) return { at: [h0.x[brk], h0.y[brk], h0.z[brk]], job: 'fight' };
  const by = with_ && guard(w, c, p, busy, from, rows);
  if (by) return by;
  const h = w.horde;
  let foe = null;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.kind[i] === DRUNK || (h.cling[i] && h.cling[i] < 4)) continue; // (they're no bother: left for you)
    const m = Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z);
    if (!foe || m < foe[3]) foe = [h.x[i], h.y[i], h.z[i], m];
  }
  return { at: foe ? foe.slice(0, 3) : [stand.x + (p.side ? 2 : -2), UP, stand.z - 3], job: 'fight' };
}

// And what that makes of the buttons its brain would have pressed
export function chemInput(w, p, job, input) {
  const out = doJob(w, p, job, input);
  // (it's on the floor, or coming down, and it's not for you? Keep your feet off it)
  const c = w.dir.c;
  if (!c || c.room || !['fly', 'floor'].includes(c.act) || !p.mut) return out;
  const [dx, dz] = [p.m.x - c.land[0], p.m.z - c.land[2]];
  const r = Math.hypot(dx, dz);
  if (r > CHEM.touch + 1.1) return out;
  const [sin, cos] = [Math.sin(out.yaw), Math.cos(out.yaw)];
  return { ...out, f: (dx * -sin + dz * -cos) / (r || 1), s: (dx * cos + dz * -sin) / (r || 1) };
}
function doJob(w, p, job, input) {
  const c = w.dir.c;
  if (!job || !c) return input;
  const out = { ...input };
  if (job.job === 'take') {
    out.atk = false;
    const on = !c.room && (c.act === 'fly' || c.act === 'floor') ? { x: c.land[0], z: c.land[2] } : roomOf(c).stand;
    const [dx, dz] = [on.x - p.m.x, on.z - p.m.z];
    out.use = Math.hypot(dx, dz) < (on === roomOf(c).stand ? CHEM.reach : CHEM.grab - 0.2) && c.act !== 'fly';
    // (nearly there's as near as it goes by itself: right up to it)
    if (!out.use && Math.hypot(dx, dz) < 3) (out.yaw = Math.atan2(-dx, -dz)), (out.f = 1), (out.s = 0);
  } else if (job.job === 'switch') {
    // (hold it, unless there's one right on you)
    const h = w.horde;
    let near = false;
    for (let i = 0; i < h.used; i++) if (h.on[i] && Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z) < 1.9) near = true;
    // (or they've all agreed to: five seconds in every eight, together, whatever's biting them)
    if ((!near || w.time % 8 < 5) && Math.hypot(p.m.x - job.at[0], p.m.z - job.at[2]) < CHEM.by - 0.25) (out.use = true), (out.atk = out.jump = false), (out.f = out.s = 0);
  } else if (job.guard && job.guard !== p.id) {
    stick(p, job, out);
  } else if (job.job === 'let') {
    out.use = out.atk = out.jump = false;
  } else if (job.job === 'hold') {
    const [dx, dz] = [job.at[0] - p.m.x, job.at[2] - p.m.z];
    const r = Math.hypot(dx, dz);
    out.use = r < 0.7;
    out.atk = false;
    // (right up to it: what they call there isn't near enough to get hold of anything)
    if (r > 0.25 && r < 1.7) (out.yaw = Math.atan2(-dx, -dz)), (out.f = 1), (out.s = 0);
  } else if (job.job === 'help') {
    out.use = Math.hypot(p.m.x - job.at[0], p.m.z - job.at[2]) < 1.9;
  } else if (job.job === 'carry') {
    out.atk = false;
    if (!roomOf(c).any) out.jump = false; // (in the church you can: over the pews with it)
    out.sw = p.c.swSeen;
    out.use = Boolean(roomOf(c).at?.(p.m));
    if (out.use) (out.f = 0), (out.s = 0);
    const to = job.mark ?? job.to?.m;
    if (!c.room) {
      // (short, or long, so it comes down by them; or just on ahead)
      if ((to || job.lob) && c.t > CHEM.settle + 0.45) {
        if (to) out.yaw = Math.atan2(p.m.x - to.x, p.m.z - to.z);
        out.pitch = to ? Math.max(-0.6, Math.min(0.45, (Math.max(Math.hypot(to.x - p.m.x, to.z - p.m.z) - 0.8, job.past === undefined ? 0 : (p.m.z - job.past) / Math.max(0.5, (p.m.z - to.z) / Math.hypot(to.x - p.m.x, to.z - p.m.z))) - CHEM.lob[0]) / CHEM.lob[3])) : 0.3;
        out.f = out.s = 0;
        out.atk = w.time % 0.3 < 0.12;
      }
      return out;
    }
    // (somebody stood in between? It'd go to them: a step to the side, and look again)
    const hit = to && job.to && !job.mark && aimed(w, { id: p.id, m: { ...p.m, yaw: Math.atan2(p.m.x - to.x, p.m.z - to.z) } }, undefined, roomOf(c).any ? CHEM.throw : CHEM.toss);
    if (hit && hit.id !== job.to.id && c.fuse > 0.9) (out.yaw = Math.atan2(p.m.x - to.x, p.m.z - to.z)), (out.f = 0), (out.s = p.id.length % 2 ? 1 : -1);
    else if (to && c.t > CHEM.settle + (roomOf(c).any ? 0 : 0.45)) { // (it takes them a moment, as it would you)
      out.yaw = Math.atan2(p.m.x - to.x, p.m.z - to.z);
      out.f = out.s = 0;
      out.atk = w.time % 0.3 < 0.12; // (a tap)
    }
  }
  return out;
}
