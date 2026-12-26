// Level 2's church: the bride (docs/level-2.md 5 and 6), as rules with no three.js: director.js runs it, js/church.js draws it, and
// js/bridecut.js has the timing of the scenes.
//
//   show    the wedding (a scene; once)
//   vortex  the ring on her hand drags in everything: guests, flowers, forks, whatever isn't nailed down. A few seconds of that and nobody can stand.
//           Hold on to a pew. Then one of you lets go, and in they go: you're eaten, and covered in flux. Nobody goes in twice. (The Groom's,
//           Dec 25, after Destiny's Garden of Salvation). It doesn't stop when she's got somebody: she's filling up with flux, and it goes on till whoever's in
//           there has smacked Dr Quench out of the pump (fluxpump.js), or she's full. More than one of you can go in. It's only a waste (his, Dec 26)
//   ray     she's full, or she got somebody she'd had before: the magnet quenches, all the way across the church, and that's everybody. (Nobody in there, and nobody
//           left who could go? Then she has one of you off a pew, so you see why: the Groom, Dec 25)
//   belly   he's out, and it's stopped. Whoever's in there is in there with guests in three costumes. They shout which; everybody else hits those
//           pictures (and all the while the congregation's getting up, pews.js, and she's throwing the church at you, order.js). The right three and the punch is made. They're still in there, till it's gone off in her back (stomach.js)
//   ready, held, fly, floor   chem.js stepFlask, as in the bar: throw it down, and somebody who hasn't had it picks it up. As it's made she puts the pews right across the
//           church (pewplan.js fortOf), and nobody gets over those, so there has to be somebody in every section. In her back, and that's a cable gone. Goes off?
//           Three new costumes, and somebody else has to go in. The wrong three, and what you've made is deformed (bad): it goes off, or she has it and brings up
//           whoever's in there, and the cable's still on. (All the Groom's, Dec 25)
//   hurt    a breather between one cable and the next time. The way out of her's open, and it lasts till whoever's in there has used it
//   fall    all of them: she thrashes about till whoever's inside is out (throes), and then her end (a scene: herend.js) · loot: get the magnet · go: hold it up to the great
//           round door behind the altar (pry: s since), and get to the rocket · launch: (a scene) and that's level 2
//
// The state, w.dir.c, is chem.js's (act, t, fuse, by, to, at, poured, need), and:
//   blow    s till it has you off your feet; air: who it has, { id: { t, x, z } }, and where it got them
//   guts    who's inside her, and doc, where Dr Quench is: fluxpump.js (gut: the first of them, an id); charge: s till the ray; why: what set it off
//   recipe  the kinds in there, a bit each (GUESTS); lit: the buttons that are
//   bad     what's been made isn't right; walls: how many barricades there are, this time
//   b       her: { x, z, yaw, act, t, cd }; order: what she's doing with the magnet (order.js); mag: what she's got up in the air, to throw at you (fling.js);
//           field: what's coming at you out of the ring (field.js); pews: them, and whoever's sat in them (pews.js)
//   few     how many of you there are out here; lone, only the one
//   got     3: you've got the magnet
// A player: eaten, they've been eaten (for good, whatever happens to them in there); inside, they're in there now; grip, holding on; loose, s they
// haven't been, with it blowing

import { BELLY, BRIDE as K, CHEM, COSTUMES, GLASS, GULP, PAD, UP, WARD, byGlass, inBelly, inFrom } from './level2.js';
import { solidAt } from './geo.js';
import { INTERN, PSYCHO, RAT, damageHotdog, inCone, removeHotdog, spawnHotdog } from './horde.js';
import { boom, noFlask, presses, stepFlask } from './chem.js';
import { looking, sides } from './ward.js';
import { dodge, packFling } from './fling.js';
import { packField, ringIn, stepField, wallIn } from './field.js';
import { facing, newOrder, stepOrder, tidyOrder, wallNews } from './order.js';
import { AIR, LAID, getUp, grip, landsAt, newPews, packPews, paceOf, pewBy, reseat, stepPews, tear, walled } from './pews.js';
import { BAD, chat } from './goochat.js';
import { ALONE, JAR, pouredBy } from './pour.js';
import { PEW, PEWS, fencesOf, fortOf, pewUnder, planOf, sectionOf, winds } from './pewplan.js';
import { relay, wayTo } from './relayrun.js';
import { legsIn } from './sweeps.js';
import { OTHERS, behindHer, leaving, swallowing } from './stomach.js';
import { DOC, FILL, LIGHT, float, land, smacked } from './fluxpump.js';
import { END, END_NOISES, END_SAYS, PRY, THROES, LAUNCH, LAUNCH_NOISES, LAUNCH_SAYS, NOISES, SAYS, SHOW } from './bridecut.js';

const up = (p) => !p.c.down;
export const FLASK = ['ready', 'held', 'fly', 'floor'];
export const WATCHING = new Set(['show', 'fall', 'launch']); // scenes: everybody's held still, and nothing can hurt them
// What there is to have on, in the order of the buttons (level2.js BRIDE.buttons: a bit each, and the same bits as the costumes). Three of them are in there
// with whoever she's eaten. Anybody else in there's only there to fight (the Groom, Dec 25)
export const GUESTS = COSTUMES;
const count = (bits) => GUESTS.filter((_, n) => bits & (1 << n)).length;
export const menu = (bits) => GUESTS.map((_, n) => n).filter((n) => bits & (1 << n));
// How far on it is, 0 to 3: a stage for each cable. The first's a practice, and then it's worse every time (the Groom, Dec 25)
export const hardOf = (c) => Math.min(3, c.poured);
// What there is to hold on to: the pews, wherever they are by now, and the posts up the walls. [x0, x1, z0, z1]
const POSTS = K.posts.flatMap((z) => [[WARD.x[0][0], WARD.x[0][0] + 0.55, z - 0.35, z + 0.35], [WARD.x[1][1] - 0.55, WARD.x[1][1], z - 0.35, z + 0.35]]);
export const holdBy = (m) => m.y < UP + 1.5 && (pewBy(m, K.vortex.grip) || POSTS.some(([a, b, c, e]) => Math.hypot(m.x - Math.max(a, Math.min(b, m.x)), m.z - Math.max(c, Math.min(e, m.z))) < K.vortex.grip));
// The way in, for whoever it's got: from f, k of the way (0 to 1), round and round and up to the ring on her hand; and she puts them in her
// mouth. flight: s it takes
export const flight = (f) => 1.9 + Math.hypot(f.x - K.vortex.hand[0], f.z - K.vortex.hand[2]) / 13;
export function flyAt(f, k) {
  const { hand: [hx, hy, hz], mouth: [mx, my, mz], caught } = K.vortex;
  if (k > caught) {
    const v = (k - caught) / (1 - caught);
    const u = v * v * (3 - 2 * v);
    return [hx + (mx - hx) * u, hy - 0.9 + (my - hy) * u, hz + (mz - hz) * u + 0.7 * Math.sin(Math.PI * u)];
  }
  const q = k / caught;
  const u = q ** 1.7;
  const a = 10 * q * q + f.x;
  const r = 2.3 * Math.sin(Math.PI * q) * (1 - 0.4 * q);
  return [f.x + (hx - f.x) * u + Math.cos(a) * r, Math.max(UP + 0.3 * Math.min(1, q * 8), UP + (hy - 0.9 - UP) * u + 1.6 * Math.sin(Math.PI * q) + Math.sin(a) * r * 0.7), f.z + (hz - f.z) * u];
}

// How far round her somebody at m is: 1 right in front, -1 right behind. (She faces +Z at yaw 0, as her model does)
export const round = (b, m) => {
  const [dx, dz] = [m.x - b.x, m.z - b.z];
  return (dx * Math.sin(b.yaw) + dz * Math.cos(b.yaw)) / (Math.hypot(dx, dz) || 1);
};
const facingHer = (b, m, r, wide) => {
  const [dx, dz] = [b.x - m.x, b.z - m.z];
  const l = Math.hypot(dx, dz);
  return l < r && (l < 1.5 || Math.acos(Math.max(-1, Math.min(1, (-dx * Math.sin(m.yaw) - dz * Math.cos(m.yaw)) / l))) - Math.atan2(1.5, l) < wide);
};
// Near enough, and looking at her? Then that's where it's going: her front, her back or the side of her, whichever's yours (the Groom, Dec 26: it had to be her back)
export const hitAt = (b, m, wide = 0.45) => {
  if (!facingHer(b, m, K.reach, wide)) return null;
  const l = Math.hypot(m.x - b.x, m.z - b.z) || 1;
  return { id: 'her', x: b.x + ((m.x - b.x) / l) * 0.8, y: UP + 3.1, z: b.z + ((m.z - b.z) / l) * 0.8 };
};

// Which section somebody's in, 0 at the doors; and is it the one she's in?
export const sectionAt = (c, m) => (walled(c.pews) ? sectionOf(c.pews.lay, m.z) : 0);
export const through = (c, m) => sectionAt(c, m) === (walled(c.pews) ? fencesOf(c.pews.lay).length : 0);
const HIGH = 3.4; // m up it goes on the way
// Where it can be thrown down: anywhere it gets to without going through a pew, or anybody sat on one (the Groom, Dec 25). What stops you getting over the barricades doesn't stop it
export const BOX = {
  x0: WARD.x[0][0], x1: WARD.x[1][1], z0: K.z0 + 8, z1: K.z1,
  clear: (m, x, z) => {
    for (let k = 0; k <= 1; k += 0.04) if (1.5 * (1 - k) + HIGH * Math.sin(Math.PI * k) < OVER && pewUnder(m.x + (x - m.x) * k, m.z + (z - m.z) * k, k < 0.12 ? 0.05 : 0.4) >= 0) return false;
    return true;
  },
};
const OVER = PEW.h + 0.95; // m up that's clear of them, and the jar hangs down a bit
const ROOM = {
  key: 'church', any: true, stand: K.stand, x0: WARD.x[0][0], bands: K.bands, box: BOX, high: HIGH, fuse: (c) => K.fuse[hardOf(c)] * (c.lone ? K.lone.fuse : c.pair && winds(c.pews.lay) ? K.two : 1),
  goal: (c) => [c.b.x, UP, c.b.z + 5], finish: (c, m, bot) => (through(c, m) ? hitAt(c.b, m, bot ? 9 : undefined) : null),
};

export function enterBride(w, d) {
  d.q = null;
  sides(w);
  const all = [...w.players.values()];
  for (const p of all) (p.mut = p.skip = p.inside = p.grip = p.air = false), (p.c.vial = 0);
  d.told.add('mut1'); // (that was the bar)
  if (d.finale) d.told.add('wedding').add('flux4'), (d.cut = K.cables); // (started from her end: level1.js CHECKPOINTS)
  const first = !d.told.has('wedding');
  // (all died? Whatever's off her stays off, and everybody can go in again)
  for (const p of all) p.eaten = p.been = false;
  d.turn = null;
  const poured = d.cut ?? 0;
  d.c = {
    guts: [], doc: { at: first ? 'in' : 'out', t: 9 }, flo: null,
    get gut() { return this.guts[0]?.id ?? null; },
    set gut(id) { this.guts = id ? [{ id, t: 0, exit: 0 }] : []; },
    room: ROOM, act: first ? 'show' : 'hurt', t: 0, mix: 0, on: [], fuse: 0, by: null, to: null, k: 0, long: 1, at: null, got: 0, poured, need: K.cables, was: {}, holdT: {},
    aid: {}, next: 3, recipe: 0, lit: 0, hitAt: {}, swung: {}, sure: 0, charge: 0, blow: 0, air: {}, why: null,
    b: { x: K.home.x, z: K.home.z, yaw: 0, act: 'idle', t: 0, cd: 3 },
  };
  // (seen the wedding? Then it's been a different room for a while)
  d.c.pews = newPews(first ? 0 : d.finale ? 1 : 1 + poured, hardOf(d.c));
  newOrder(d.c);
}

const change = (c, act) => Object.assign(c, { act, t: 0 });
const kill = (w) => {
  const h = w.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i]) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, w.events, null, 'door', w.time);
};
const place = (p, x, z, yaw = 0) => Object.assign(p.m, { x, y: UP, z, yaw, vx: 0, vy: 0, vz: 0, px: 0, pz: 0 });
// Three kinds, and not just the ones it was last time
function choose(w, c) {
  const was = c.recipe;
  do c.recipe = GUESTS.map((_, i) => [w.rand(), i]).sort((a, b) => a[0] - b[0]).slice(0, K.kinds).reduce((a, [, i]) => a | (1 << i), 0); while (c.recipe === was);
}
function openWide(w, d, c, all) {
  noFlask(w);
  d.turn = null;
  const first = !d.told.has('flux4');
  const V = K.vortex;
  if (!c.pews.lay) reseat(w, c, 0); // (they've been through the wedding, and it's a mess. Up they go)
  Object.assign(c, { weak: null, by: null, to: null, mark: null, at: null, holdT: {}, guts: [], why: null, lit: 0, land: null, bad: false, said: first, air: {}, made: false, spent: false, warned: false, flo: null, lump: null, deserted: false, plus: false, met: false, hurried: false, blow: first ? FILL.blow : V.blow[hardOf(c)], charge: first ? FILL.first : FILL.every[hardOf(c)] });
  if (c.doc.at === 'out') c.doc = { at: 'back', t: 0 };
  for (const p of all) p.loose = 0;
  change(c, 'vortex');
}
// It's stopped: whoever's still in the air comes down where they are
function letDown(c, all) {
  for (const p of all) {
    p.grip = false;
    if (!p.air) continue;
    p.air = false;
    if (solidAt(p.m.x, UP + 0.5, p.m.z)) p.m.x = GLASS;
    p.m.y = Math.max(UP + 0.05, p.m.y);
    p.m.vy = 0;
  }
  c.air = {};
}
const fresh = (all) => all.filter((p) => !p.eaten);
// (nobody in there any more)
function clearOut(w, c) {
  const h = w.horde;
  c.lump = c.flo = null;
  for (let i = 0; i < h.used; i++) if (h.on[i] && inBelly({ z: h.z[i] })) removeHotdog(h, i);
}
// Out of her: up, if they're dead; and if they aren't, the other way
function out(w, c, p, dead) {
  p.inside = false;
  p.m.lg = 0;
  c.guts = c.guts.filter((g) => g.id !== p.id);
  const [x, z] = dead ? [GLASS + 1.2, K.spit] : behindHer(c.b);
  place(p, x, z, Math.PI);
  if (!c.guts.length) clearOut(w, c);
  w.events.push(dead ? { k: 'spat', p: p.id, x: GLASS, y: UP + 4, z: K.spit - 2 } : { k: 'passed', p: p.id, x, y: UP + 1.6, z });
}

export function stepBride(w, d, dt, on) {
  const { tell, call, talking } = on;
  const c = d.c;
  const { b } = c;
  const all = [...w.players.values()];
  if (!all.length) return; // (the TV, with nobody in yet)
  const was = c.t;
  sides(w);
  c.t += dt;
  c.few = all.filter((p) => !p.inside).length;
  c.lone = c.few === 1;
  c.pair = all.filter((p) => up(p) && !p.inside).length <= 2;
  c.left = fresh(all).length; // (goes left)
  c.spread = !walled(c.pews) ? null : [new Set(all.filter((p) => up(p) && !p.inside && (!p.mut || p.id === c.by)).map((p) => sectionAt(c, p.m))).size, fencesOf(c.pews.lay).length + 1];
  if (c.act !== 'show' && !c.pews.lay) reseat(w, c, 0);
  c.pews.smashed = !c.pews.lay && c.t >= SHOW.run;
  tidyOrder(w, d, c);
  stepPews(w, c, dt);
  stepField(w, c, dt);
  wallNews(w, c, tell);
  if (c.pews.sweep?.back) tell(w, 'sweep3');
  presses(w, c);
  for (const p of all) p.m.px = p.m.pz = p.m.lg = 0;
  if (c.doc.at === 'out' && c.doc.t < DOC.out && c.doc.t + dt >= DOC.out) w.events.push({ k: 'wedding', what: 'flop', x: DOC.spot[0], y: UP + 1, z: DOC.spot[1] });
  c.doc.t += dt;
  if (c.doc.at === 'back' && c.doc.t > DOC.back) c.doc = { at: 'in', t: 0 };
  for (const g of c.guts) g.t += dt;
  if (c.guts.some((g) => !w.players.has(g.id))) (c.guts = c.guts.filter((g) => w.players.has(g.id))), c.guts.length || ((c.deserted = true), clearOut(w, c)); // (they've left the game)
  Object.assign(w.gates, { chemOut: 0, chemIn: 0, lockB: 1, between: 0, hallIn: 1, pews: c.act === 'show' && c.t < SHOW.run ? 1 : 0, apse: c.act === 'launch' || c.pry > PRY.clear ? 0 : 1 });
  const at = (list, fn) => list.forEach(([t, id]) => was < t && c.t >= t && fn(id));
  const noise = (what, x = b.x, z = b.z) => w.events.push({ k: 'wedding', what, x, y: UP + 3, z });

  if (c.act === 'show') {
    // (either side of the doors, out of her way, looking up the aisle)
    all.forEach((p) => {
      const n = all.filter((o) => o.side === p.side).indexOf(p);
      place(p, byGlass(p.side, 5.2 + (n % 4) * 1.5), K.z1 - 3.4 - (n >> 2) * 1.2);
    });
    at(SAYS, (id) => call(w, id));
    at(NOISES, (what) => noise(what, GLASS, what === 'organ' ? K.altar : c.t < SHOW.run ? K.z1 : K.altar));
    const people = all.filter((p) => !p.bot);
    c.skips = people.filter((p) => p.skip).length;
    if (c.t < SHOW.end && !(people.length && c.skips >= people.length && c.t > 1)) return;
    d.told.add('wedding');
    Object.assign(b, { x: K.home.x, z: K.home.z, yaw: 0, act: 'idle', t: 0, cd: 3 });
    openWide(w, d, c, all);
    w.events.push({ k: 'title', text: 'The Bride' });
    if (c.t < 1) for (const id of ['late1', 'late2']) tell(w, id);
    return;
  }
  // (nobody's left behind)
  all.forEach((p, n) => !p.inside && p.m.z > K.z1 - 0.3 && place(p, byGlass(p.side, 4 + (n % 4) * 0.9), K.z1 - 1.8, p.m.yaw));
  w.pickups.forEach((k, n) => {
    if (k.z > K.z1) return;
    c.aid[n] = k.used ? (c.aid[n] ?? 0) + dt : 0;
    if (c.aid[n] > K.aidEvery) k.used = false;
  });

  if (c.act === 'hurt') {
    // she's reeling, and everything the magnet had hold of has dropped; and back up the aisle, to do it again
    const gone = within(w, d, c, dt, on);
    if (c.poured >= c.need) return throes(w, d, c, dt, all, on, gone);
    if (b.act === 'hit' && (b.t += dt) < 1.6) return;
    const [dx, dz] = [K.home.x - b.x, K.home.z - b.z];
    const r = Math.hypot(dx, dz);
    if (r > 0.15) {
      if (b.act !== 'walk') Object.assign(b, { act: 'walk', t: 0 });
      b.x += (dx / r) * Math.min(r, 3.4 * dt);
      b.z += (dz / r) * Math.min(r, 3.4 * dt);
    } else idle(w, c, dt);
    turnTo(b, 0, dt);
    if (!gone || c.t < K.rest(all.length) || r > 0.15) return;
    return openWide(w, d, c, all);
  }
  if (c.act === 'vortex') return stepVortex(w, d, c, dt, all, on);
  if (c.act === 'ray') return stepRay(w, c, dt, all);
  if (c.act === 'belly') return stepBelly(w, d, c, dt, all, on);
  if (FLASK.includes(c.act)) return stepCarry(w, d, c, dt, all, on);

  if (c.act === 'fall') {
    // (stood in the aisle, looking at her: it's all going to go over them)
    all.forEach((p, n) => place(p, GLASS - 0.9 + (n % 4) * 1.35, K.home.z + 12.4 + (n >> 2) * 1.2, 0));
    at(END_NOISES, (what) => noise(what, K.home.x, K.home.z + 3));
    at(END_SAYS, (id) => call(w, id));
    for (const p of all) p.eaten = false; // (it's only Dr Quench who's got it on him now: the Groom)
    if (c.t < END.end) return;
    return change(c, 'loot');
  }
  if (c.act === 'loot') {
    if (c.t > 0.3) tell(w, 'loot1');
    const p = all.find((o) => up(o) && Math.hypot(o.m.x - K.loot[0], o.m.z - K.loot[1]) < K.take && (o.press || (o.bot && c.t > 15)));
    if (!p) return;
    c.got = 3;
    c.mag3 = p.id; // (who's got it)
    w.events.push({ k: 'loot', n: 0, p: p.id, x: K.loot[0], y: UP + 0.6, z: K.loot[1] });
    d.lines.length = 0;
    call(w, 'go1');
    return change(c, 'go');
  }
  if (c.act === 'go') {
    // (they've left the game? It's where it was)
    const holder = w.players.get(c.mag3);
    if (!holder) return (c.mag3 = null), change(c, 'loot');
    // the door's stuck: nobody's going anywhere till whoever's got it holds it up to it
    if (c.pry === undefined) {
      if (c.t > 1) for (const id of ['door1', 'door2']) tell(w, id);
      const at = up(holder) && Math.abs(holder.m.x - GLASS) < K.pry.r && holder.m.z < K.pry.z;
      if (!at || !(holder.press || (holder.bot && c.t > 8))) return;
      c.pry = 0;
      d.lines.length = 0; // (no need to be told now)
      noise('pry', GLASS, K.z0);
    }
    const pried = c.pry;
    c.pry += dt;
    for (const [t, what] of [[PRY.drop, 'wall'], [PRY.roll, 'hatch'], [PRY.end, 'wall2']]) if (pried < t && c.pry >= t) noise(what, GLASS, K.z0);
    if (c.pry < PRY.clear) return;
    if (pried < PRY.clear) d.lines.length = 0, call(w, 'door3');
    const people = all.some((p) => !p.bot) ? all.filter((p) => !p.bot) : all;
    const [inn, of] = [people.filter((p) => aboard(p.m)).length, people.length];
    Object.assign(c, { in: inn, of });
    c.wait = inn ? (c.wait ?? 0) + dt : 0;
    if (inn && inn < of && c.wait > 10) tell(w, 'go2');
    if (inn < of && c.wait < PAD.wait) return;
    noise('bay', PAD.x, PAD.z);
    return change(c, 'launch');
  }
  if (c.act === 'launch') {
    all.forEach((p, n) => place(p, PAD.x - 1.5 + (n % 4), PAD.z - 1.4 + (n >> 2) * 0.9));
    at(LAUNCH_SAYS, (id) => call(w, id));
    at(LAUNCH_NOISES, (what) => noise(what, PAD.x, PAD.z));
    if (c.t > LAUNCH.end) on.over();
  }
}
export const aboard = (m) => m.x > PAD.bay.x0 - 0.2 && m.x < PAD.bay.x1 + 0.2 && m.z < PAD.bay.z1 - 0.4;

// The last cable's off: she thrashes about, roaring, back to where she started; and there's time for whoever's in there to get out (the Groom, Dec 26)
function throes(w, d, c, dt, all, on, gone) {
  const { b } = c;
  if (b.act !== 'flail') d.finale && on.call(w, 'gone3'), Object.assign(b, { act: 'flail', t: 0 }), w.events.push({ k: 'wedding', what: 'roar', x: b.x, y: UP + 5, z: b.z });
  const was = b.t;
  b.t += dt;
  if (Math.floor(b.t / 2.2) > Math.floor(was / 2.2)) w.events.push({ k: 'wedding', what: 'roar', x: b.x, y: UP + 5, z: b.z });
  const [dx, dz] = [K.home.x - b.x, K.home.z - b.z];
  const r = Math.hypot(dx, dz) || 1;
  b.x += (dx / r) * Math.min(r, 2 * dt), (b.z += (dz / r) * Math.min(r, 2 * dt));
  turnTo(b, 0, dt);
  if (b.t < THROES.least || (!gone && b.t < THROES.most)) return;
  for (const g of [...c.guts]) out(w, c, w.players.get(g.id), false); // (too slow. Out you come)
  over(w, d, c, all);
}
// Every cable's off her
function over(w, d, c, all) {
  Object.assign(c.b, { act: 'idle', t: 0 });
  for (const p of all) p.mut = false;
  kill(w);
  d.lines.length = 0;
  change(c, 'fall');
}

// --- The vortex ------------------------------------------------------------------------------
const TUG = 1.2; // s after it blows that she has somebody off their pew, when there's nobody left who can go in. Claude's, NOT approved
const WARN = 17; // s before she's full that you're told nobody has let go: long enough to get in there, and find him. Claude's, NOT approved
const HURRY = 0.72; // and how full she is when he asks whoever's in there to get on with it
function stepVortex(w, d, c, dt, all, { call, tell }) {
  const { b } = c;
  const left = fresh(all);
  const add = (...ids) => ids.forEach((id) => d.lines.push({ id, at: w.time, stage: d.stage }));
  if (b.act !== 'feed') Object.assign(b, { act: 'feed', t: 0 });
  b.t += dt;
  turnTo(b, 0, dt);
  const blown = c.t >= c.blow;
  if (blown && c.t - dt < c.blow) w.events.push({ k: 'wedding', what: 'blow', x: b.x, y: UP + 6, z: b.z });
  // Nobody in there, and nobody who hasn't been? It's as good as over, so nobody has to stand and wait for it (the Groom, Dec 26): whoever she gets, it's back
  // to the checkpoint, where anybody can go in again
  const done = !left.length && !c.guts.length;
  if (done) {
    if (c.t > 0.5 && !c.spent) (c.spent = c.t), (c.said = true), (d.lines.length = 0), call(w, 'ray3'), add('flux8');
  } else if (!d.told.has('flux4')) for (const id of ['late1', 'late2', 'ring1', 'ring2', 'ring3', 'flux1', 'flux2', 'flux3', 'flux4']) tell(w, id);
  else if (c.t > 0.5 && !c.said) {
    c.said = true;
    // (he's off again. And how much of it is there?)
    const n = (d.backs = (d.backs ?? 0) + 1);
    const last = left.length === 1 && all.length > 1;
    if (d.wasted) (d.wasted = false), call(w, 'ring8');
    else call(w, ['back1', 'back2', 'back3', 'back4'][(n - 1) % 4]), add(last ? 'ring5' : 'ring4');
  }
  // her own guests go first: whoever's on their feet, and then whoever isn't
  tear(w, c, c.t, c.blow);
  const h = w.horde;
  const [mx, , mz] = K.vortex.hand;
  const [ex, ey, ez] = K.vortex.mouth;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || inBelly({ z: h.z[i] })) continue;
    const [dx, dz] = [ex - h.x[i], ez + 1.2 - h.z[i]];
    const l = Math.hypot(dx, dz) || 1;
    if (l < 1.6 || (l < 2.5 && !blown)) { removeHotdog(h, i); w.events.push({ k: 'gulp', x: ex, y: ey, z: ez }); continue; }
    const v = Math.min(l, (blown ? 15 : 4 + 3 * (c.t / c.blow)) * dt);
    h.x[i] += (dx / l) * v;
    h.z[i] += (dz / l) * v;
    if (blown) h.y[i] = Math.max(h.y[i], UP + 0.4 + (ey - UP - 1.4) * Math.max(0, 1 - l / 16) ** 1.4);
  }
  // (twice: who went in again. They're gone, for everybody to see, and they watch the rest of it from outside: game.js filmBride)
  const fire = (why, who = null) => {
    c.why = why;
    if (why === 'all') d.wasted = true; // (and she'll say so, next time: ring8)
    c.twice = who;
    d.lines.length = 0;
    letDown(c, all);
    change(c, 'ray');
    w.events.push({ k: 'wedding', what: 'ray', x: b.x, y: UP + 5, z: b.z });
    call(w, 'quench1');
    add('quench2');
  };
  const lift = (p) => {
    p.air = true;
    p.grip = false;
    p.c.held = null;
    c.air[p.id] = { t: 0, x: p.m.x, z: p.m.z };
    w.events.push({ k: 'offfeet', p: p.id, x: p.m.x, y: p.m.y, z: p.m.z });
    // (been in already? Then you're told what's wrong with that before she gets them)
    if (p.eaten && !done) call(w, 'ray2');
  };
  for (const p of all) {
    const f = c.air[p.id];
    if (f) {
      f.t += dt;
      const k = Math.min(1, f.t / flight(f));
      const [x, y, z] = flyAt(f, k);
      Object.assign(p.m, { x, y, z, vx: 0, vy: 0, vz: 0, px: 0, pz: 0 });
      if (k < 1) continue;
      if (p.eaten) return fire(done ? 'all' : 'twice', p.id);
      swallow(w, d, c, p, call);
      continue;
    }
    if (p.inside) continue;
    p.grip = up(p) && p.c.useHeld && !p.c.held && holdBy(p.m);
    if (!up(p)) { p.loose = -3; continue; } // (and time to grab something, if you're got up in the middle of it)
    if (p.grip) { p.loose = 0; continue; }
    if (blown) {
      // (a moment to grab at something, and then it's got you)
      if ((p.loose = (p.loose ?? 0) + dt) < 0.4) continue;
      lift(p);
      continue;
    }
    const [dx, dz] = [mx - p.m.x, mz + 2 - p.m.z];
    const l = Math.hypot(dx, dz);
    const v = K.vortex.drag[0] + (K.vortex.drag[1] - K.vortex.drag[0]) * (c.t / c.blow) ** 2;
    if (l > 2) Object.assign(p.m, { px: (dx / l) * v, pz: (dz / l) * v });
  }
  for (const id of Object.keys(c.air)) if (!w.players.has(id)) delete c.air[id];
  if (c.guts.length) {
    const who = stuck(w, d, c, dt, call);
    if (who) return stopped(w, d, c, who, all, call);
    if (c.guts.length && c.t > c.charge * HURRY && !c.hurried) (c.hurried = true), call(w, 'flux7');
  }
  if (Object.keys(c.air).length) return;
  // (nobody left, and all hanging on? She has one of you anyway)
  const could = all.filter((p) => up(p) && !p.inside);
  if (done && c.spent && c.t > Math.max(c.blow, c.spent) + TUG && could.length) return lift(could[Math.floor(w.rand() * could.length)]);
  if (!c.guts.length && left.length && c.t > c.charge - WARN && !c.warned) (c.warned = true), call(w, 'ray1');
  if (c.t >= c.charge) fire(c.guts.length ? 'late' : left.length ? 'none' : 'all');
}
// In they go. It doesn't stop: she's still filling up
function swallow(w, d, c, p, call) {
  delete c.air[p.id];
  p.air = p.grip = false;
  p.eaten = p.inside = true;
  if (!c.guts.length) {
    choose(w, c);
    Object.assign(c, { worn: null, lump: null, flo: null, floN: -1, nextIn: 2.2, hurried: false });
    d.last = d.turn = p.id;
  }
  c.guts.push({ id: p.id, t: 0, exit: 0, back: p.been });
  p.been = true;
  c.rings = (c.rings ?? 0) + 1;
  const [x, y, z] = K.vortex.mouth;
  w.events.push({ k: 'eaten', p: p.id, x, y, z });
  place(p, BELLY.in[0], BELLY.in[1], 0);
  if (c.guts.length > 1 && !c.plus) (c.plus = true), call(w, 'plus1'), d.lines.push({ id: 'plus2', at: w.time, stage: d.stage });
}
// He's stuck in the pump, and they're in there with him: round it all goes. Says who's just smacked him out of it
function stuck(w, d, c, dt, call) {
  for (const g of [...c.guts]) {
    const p = w.players.get(g.id);
    if (!up(p)) {
      // (that was their go, all the same: the Groom, Dec 25. And she's no emptier)
      out(w, c, p, true);
      d.missed = true;
      if (!c.guts.length && fresh(w.players.size ? [...w.players.values()] : []).length) call(w, 'died3');
      continue;
    }
    p.m.lg = LIGHT;
    if (g.t < GULP) place(p, BELLY.in[0], BELLY.in[1], 0), (p.m.lg = LIGHT); // (still on the way down)
    else if (!c.met) (c.met = true), call(w, d.missed && !g.back ? ((d.missed = false), 'belly5') : g.back ? 'belly6' : 'belly' + (1 + c.poured));
  }
  if (!c.guts.length) return null;
  const hard = hardOf(c);
  swallowing(w, c, dt, menu(c.recipe).map((n) => GUESTS[n]), OTHERS[hard], K.inside.most[hard], K.inside.every[hard]);
  float(w, c, dt);
  return smacked(w, c);
}
// Out he goes, and round goes the pump: she lets go of everybody, and her mouth shuts
function stopped(w, d, c, who, all, call) {
  letDown(c, all);
  land(w, c);
  c.doc = { at: 'out', t: 0 };
  w.events.push({ k: 'wedding', what: 'gurgle', x: c.b.x, y: UP + 4, z: c.b.z });
  w.events.push({ k: 'flux', p: who.id, x: BELLY.pump[0], y: UP + 2.6, z: BELLY.pump[1] + 1 });
  Object.assign(c, { lit: 0, sure: 0, bots: 0, talked: 0 });
  Object.assign(c.b, { act: 'idle', t: 0, cd: 2.5 });
  c.order.cd = 1.6;
  c.next = 0.3; // (and the first of them are up already)
  d.lines = d.lines.filter((l) => !/^(ring|late|flux|back|plus|belly|ray)/.test(l.id));
  const first = !d.told.has('flux9');
  for (const id of ['late1', 'late2', 'ring1', 'ring2', 'ring3', 'flux1', 'flux2', 'flux3', 'flux4', 'flux9']) d.told.add(id);
  const people = c.guts.some((g) => !w.players.get(g.id)?.bot);
  const shouts = people ? ['shout1'] : []; // (and shout2 with it, for everybody who isn't in there)
  const n = (d.outs = (d.outs ?? 0) + 1);
  const said = first ? ['flux9', 'flux10', ...shouts, 'flux11', 'who1', 'who2', 'who3']   : [...(n === 3 ? ['flux5', 'flux6'] : []), ...shouts, ['spat1', 'spat2', 'spat3', 'spat4'][(n - 2) % 4]];
  call(w, said[0]);
  for (const id of said.slice(1)) d.lines.push({ id, at: w.time, stage: d.stage, ...(id === 'shout1' && all.length > 1 ? { also: 'shout2' } : {}), ...(/^(flux11|who|spat)/.test(id) ? { idle: true, keep: 45 } : {}) });
  change(c, 'belly');
}
// The quench (quench.js): how far out from her it's got, in m, or null while it's still charging up. (Cold, and then heat: the Groom's, Dec 25)
export const burstAt = (t) => (t < K.ray.aim ? null : K.ray.reach * Math.min(1, (t - K.ray.aim) / K.ray.over));
function stepRay(w, c, dt, all) {
  const out = burstAt(c.t);
  if (out !== null && c.t - dt < K.ray.aim) w.events.push({ k: 'wedding', what: 'burst', x: c.b.x, y: UP + 5, z: c.b.z });
  if (out !== null) for (const p of all) {
    if (!up(p) || (p.inside ? 9 : Math.hypot(p.m.x - c.b.x, p.m.z - c.b.z)) > out) continue;
    p.c.hp = Math.min(p.c.hp, 1);
    p.c.shield = p.c.rage = 0;
    p.c.inv = 0;
    w.hurt(p, 9999, GLASS, K.home.z, true);
  }
  if (c.t < K.ray.aim + K.ray.over + 4) return;
  for (const p of all) p.inside = false;
  c.guts = [];
  clearOut(w, c);
  change(c, 'hurt'); // (somebody turned up in the middle of it)
}

// --- Inside her ------------------------------------------------------------------------------
// Whoever's in there, whatever everybody else is up to: what's in there with them, and how they get out. Says if there's nobody (left)
function within(w, d, c, dt, { call }) {
  for (const g of [...c.guts]) {
    const who = w.players.get(g.id);
    if (!up(who)) {
      out(w, c, who, true);
      if (c.made) { call(w, 'died2'); continue; } // (they'd done their bit: it counts)
      if (c.guts.length) continue; // (there's still somebody in there)
      // (that was their go, all the same: the Groom, Dec 25)
      call(w, 'died1');
      d.missed = true; // (he'll tell the next one in: belly5)
      d.turn = null;
      change(c, 'hurt');
      return true;
    }
    if (!g.exit) continue;
    if (!leaving(w, g, who, dt, () => call(w, 'out3'))) continue;
    out(w, c, who, false);
    if (!c.guts.length) c.t = Math.min(c.t, K.rest(w.players.size) - K.catch); // (and time to get to a pew)
  }
  if (!c.guts.length) return true;
  const hard = hardOf(c);
  if (!c.guts.some((g) => g.exit)) swallowing(w, c, dt, menu(c.recipe).map((n) => GUESTS[n]), OTHERS[hard], K.inside.most[hard], K.inside.every[hard]);
  return false;
}
function stepBelly(w, d, c, dt, all, on) {
  const { call, tell } = on;
  const { b } = c;
  guests(w, c, dt, 1);
  her(w, d, c, dt, on);
  if (c.deserted && !c.guts.length && !c.made) return (d.turn = null), openWide(w, d, c, all); // (they've left the game)
  within(w, d, c, dt, on);
  if (c.act !== 'belly') return; // (that's them dead)
  if (c.t > 0.5 && c.t < 3) for (const id of ['dance1', 'dance2']) tell(w, id);
  // (a bot can't shout: she listens for it)
  if (c.guts.length && c.guts.every((g) => w.players.get(g.id)?.bot)) {
    if (!c.talked ? c.t > 4 : c.t - c.talked > K.hint) (c.talked = c.t), call(w, 'sees' + c.recipe);
  }

  // the buttons: anybody outside, any of them. Hit a lit one and it goes out
  for (const p of all) {
    if (!up(p) || p.inside) continue;
    let fit = !p.bot && p.c.act && c.swung[p.id] !== p.c.swings ? looking(p.m, K.buttons) : 0;
    if (fit && inCone(w.horde, p.m.x, p.m.y, p.m.z, p.m.yaw, 1.8, 0.9, 1).length) fit = 0;
    if (fit) c.swung[p.id] = p.c.swings;
    else if (p.bot && w.time > (c.bots ?? 0)) {
      const want = botButton(c, p, all);
      if (want && Math.hypot(want.x - p.m.x, want.z - p.m.z) < 1.6) (fit = want.fit), (c.bots = w.time + 0.7);
    }
    if (!fit || w.time - (c.hitAt[fit] ?? -9) < 0.6) continue;
    c.hitAt[fit] = w.time;
    c.lit ^= fit;
    c.sure = 0;
    const o = K.buttons.find((q) => q.fit === fit);
    w.events.push({ k: 'press', x: o.x, y: UP, z: o.z });
  }
  if (count(c.lit) < K.kinds || (c.sure += dt) < 0.8) return;
  // the right three, or something that was never meant to be (the Groom, Dec 25). Either way it's in the bowl, and here come the pews
  c.bad = c.lit !== c.recipe;
  c.made = !c.bad;
  Object.assign(c, { at: null, holdT: {}, chat: null }); // (at: once it's all in the jar, pour.js)
  change(c, 'ready');
  for (const p of all) p.mut = false;
  w.events.push({ k: c.bad ? 'wrong' : 'right', x: K.stand.x, y: UP + 1, z: K.stand.z });
  d.lines = d.lines.filter((l) => !/^(shout|sees|belly|bad|flux|who|spat)/.test(l.id));
  const next = (...ids) => ids.forEach((id) => d.lines.push({ id, at: w.time, stage: d.stage }));
  const once = (id) => !d.told.has(id) && d.told.add(id);
  call(w, c.bad ? 'bad1' : once('made1') ? 'made1' : 'made2');
  c.walls = Math.min(hardOf(c) ? 2 : 1, all.filter((p) => !p.inside).length - 1);
  if (c.walls > 0) reseat(w, c, hardOf(c), fortOf(hardOf(c), c.walls)), next(...(once('fort1') ? ['fort1', ...(!c.bad && once('made1b') ? ['made1b'] : []), 'fort3'] : ['fort2']));
  w.events.push({ k: 'pouring', s: c.walls > 0 ? LAID / paceOf(c.pews.lay) : ALONE, x: K.stand.x, y: UP + 1, z: K.stand.z });
  if (c.bad && once('bad2')) next('bad2');
  if (!c.bad && once('made1b')) next('made1b');
}
// A bot works them out for itself if there's nobody real to; or if you've been at it a good long while, it helps, one at a time
function botButton(c, p, all) {
  const people = all.some((o) => !o.bot && !o.inside && up(o));
  if (c.t < (people ? 38 : 6)) return null;
  const left = menu(c.recipe & ~c.lit);
  const wrong = menu(c.lit & ~c.recipe);
  const bots = all.filter((o) => o.bot && up(o) && !o.inside);
  const n = (wrong.length ? wrong : left)[bots.indexOf(p)];
  return n === undefined ? null : K.buttons[n];
}


const openOut = (c) => c.guts.forEach((g) => (g.exit ||= 0.01));
// How long it'll sit in the bowl
const sits = (c) => (c.bad ? K.sour : K.sits);
// --- It's made: down the church with it, and into her back ---------------------------------------------
function stepCarry(w, d, c, dt, all, on) {
  const { call } = on;
  const { b } = c;
  within(w, d, c, dt, on);
  guests(w, c, dt, K.rules.passing);
  if (b.act === 'hit' && (b.t += dt) < 1.6) void 0;
  else {
    if (b.act === 'hit') Object.assign(b, { act: 'idle', t: 0, cd: 1.5 });
    her(w, d, c, dt, on, c.act === 'fly');
  }
  // (there's nothing to touch till it's all in the jar, and that's as the last of the barricades comes down; nor for long, if it's not right: it won't sit there for ever)
  if (c.act === 'ready' && !c.at) {
    if (pouredBy(c.pews.lay, c.pews.t, c.t) < 1) return;
    c.at = [K.stand.x, UP + JAR, K.stand.z];
    w.events.push({ k: 'brewed', bad: c.bad ? 1 : 0, x: K.stand.x, y: UP + 1, z: K.stand.z });
  }
  if (c.bad) chat(w, c, on.talking(w), (id) => call(w, id), BAD);
  if (c.act === 'held' && c.walls > 0 && through(c, { z: c.at?.[2] ?? 0 }) && !d.told.has('hot1')) d.told.add('hot1'), call(w, 'hot1');
  const again = () => {
    noFlask(w);
    for (const p of all) p.mut = false;
    Object.assign(c, { by: null, to: null, mark: null, at: null, holdT: {}, land: null });
  };
  // That's that lot gone (the Groom, Dec 25). Whoever's in there's blown out of her, and somebody else goes in, for three new costumes
  const spoilt = () => {
    again();
    d.turn = null;
    c.made = c.bad = false;
    openOut(c);
    if (walled(c.pews)) reseat(w, c, hardOf(c));
    change(c, 'hurt');
  };
  const says = (o, id) => call(o, /^boom(?!Twice)/.test(id) ? 'again2' : id);
  if (c.act === 'ready' && c.t > sits(c)) return boom(w, c, spoilt, K.stand.x, UP, K.stand.z, 'bad', () => says(w, 'boomBad'));
  stepFlask(w, d, c, dt, {
    call: says,
    next: spoilt,
    poured: () => {
      // (that's not what she wanted at all. Up comes whoever's in there, and the cable's still on)
      if (c.bad) {
        const who = c.guts.map((g) => w.players.get(g.id));
        spoilt();
        Object.assign(b, { act: 'hit', t: 0 });
        w.events.push({ k: 'heave', x: b.x, y: UP + 5, z: b.z });
        d.lines = d.lines.filter((l) => !/^(hot|made|bad|again2|sour)/.test(l.id));
        for (const p of who) out(w, c, p, true);
        return void call(w, 'heave1');
      }
      again();
      const n = c.poured++;
      d.cut = c.poured;
      d.turn = null;
      kill(w);
      d.lines = d.lines.filter((l) => !/^(hot|made|again2|fort)/.test(l.id));
      w.events.push({ k: 'cableoff', n, x: b.x - Math.sin(b.yaw), y: UP + 4.6, z: b.z - Math.cos(b.yaw), left: c.need - c.poured });
      Object.assign(b, { act: 'hit', t: 0 });
      reseat(w, c, hardOf(c), c.poured >= c.need ? 1 : 0); // (the magnet kicks, and everybody's sat somewhere else. The last time: well out of the way)
      change(c, 'hurt');
      c.lump = null;
      openOut(c); // (and it's blown the way out open)
      if (c.poured >= c.need) call(w, c.guts.length ? 'gone1' : 'gone3');
      else if (c.guts.length && !d.told.has('out1')) {
        d.told.add('out1');
        call(w, 'out1');
        d.lines.push({ id: 'out2', at: w.time, stage: d.stage });
      } else if (c.poured < c.need && !d.told.has('plan1')) {
        d.told.add('plan1');
        call(w, 'plan1');
        d.lines.push({ id: 'plan2', at: w.time, stage: d.stage }, { id: 'cut1', at: w.time, stage: d.stage, idle: true });
      } else if (c.poured <= 4) call(w, 'cut' + (c.poured - 1));
    },
  });
}

// --- Her -----------------------------------------------------------------------------------
const ahead = (b, a, r) => [b.x + Math.sin(b.yaw) * a - Math.cos(b.yaw) * r, b.z + Math.cos(b.yaw) * a + Math.sin(b.yaw) * r];
export const slamAt = (b) => ahead(b, 3, 1.5);
const off = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const turnTo = (b, want, dt, rate = K.turn) => {
  const o = off(want, b.yaw);
  b.yaw += Math.max(-rate * dt, Math.min(rate * dt, o));
  return o;
};
function step(b, v, dt, dx, dz) {
  const [x, z] = [b.x + dx * v * dt, b.z + dz * v * dt];
  if (Math.hypot(x - K.home.x, z - K.home.z) > K.leash) return false;
  b.x = x;
  b.z = z;
  return true;
}
const swing = (b) => (b.last = b.last === 'slam' ? 'sweep' : 'slam', Object.assign(b, { act: b.last, t: 0 }));
// Halfway through hitting somebody? The rest of it
function attack(w, d, c, dt, call) {
  const { b } = c;
  if (b.act !== 'sweep' && b.act !== 'slam') return false;
  const was = b.t;
  b.t += dt;
  const hit = (x, z, r, dmg, ok = () => true) => {
    for (const p of w.players.values()) if (up(p) && !p.inside && p.m.y < UP + 2.5 && Math.hypot(p.m.x - x, p.m.z - z) < r && ok(p)) w.hurt(p, dmg, x, z, true);
  };
  if (b.act === 'sweep' && was < 0.8 && b.t >= 0.8) {
    w.events.push({ k: 'bridesweep', x: b.x, y: UP + 1, z: b.z });
    hit(b.x, b.z, K.sweep.r, K.sweep.dmg, (p) => round(b, p.m) > 0.1);
  }
  if (b.act === 'slam' && was < 0.87 && b.t >= 0.87) {
    const [x, z] = slamAt(b);
    w.events.push({ k: 'brideslam', x, y: UP, z });
    hit(x, z, K.slam.r, K.slam.dmg);
  }
  if (b.t > (b.act === 'sweep' ? 1.6 : 2.2)) Object.assign(b, { act: 'idle', t: 0, cd: K.again(hardOf(c)) });
  return true;
}
function idle(w, c, dt) {
  c.b.t += dt;
  c.b.act = 'idle';
}
// Whoever's got it is the only one in there with her?
const alone = (w, c) => c.walls > 0 && c.by && [...w.players.values()].every((p) => (p.id === c.by) === (up(p) && !p.inside && through(c, p.m)));
// By herself: whoever's nearest, as far as her cords let her go
function her(w, d, c, dt, { call, tell, talking }, only = false) {
  const { b } = c;
  if (attack(w, d, c, dt, call)) return;
  const hit = (x, z) => {
    for (const p of w.players.values()) if (up(p) && !p.inside && p.m.y < UP + 2.5 && Math.hypot(p.m.x - x, p.m.z - z) < K.slam.r) w.hurt(p, K.slam.dmg, x, z, true);
  };
  if (stepOrder(w, d, c, dt, hardOf(c), !only, { tell, talking }, slamAt, hit)) {
    const at = facing(w, c);
    if (at) turnTo(b, Math.atan2(at[0] - b.x, at[1] - b.z), dt, K.turn * 0.5);
    else if (c.order.now && c.order.now !== 'pulse') turnTo(b, 0, dt);
    return;
  }
  b.t += dt;
  b.cd -= dt;
  if (only) return void (b.act = 'lost'); // (it's in the air: she's no idea)
  let who = null;
  let near = K.sees;
  for (const p of w.players.values()) {
    const r = Math.hypot(p.m.x - b.x, p.m.z - b.z);
    if (up(p) && !p.inside && r < near) (near = r), (who = p);
  }
  const at = who ? [who.m.x, who.m.z] : [K.home.x, K.home.z + (Math.hypot(b.x - K.home.x, b.z - K.home.z) < 0.4 ? 9 : 0)];
  const [dx, dz] = [at[0] - b.x, at[1] - b.z];
  const r = Math.hypot(dx, dz);
  // (only one of you out here, and they've got the punch? Nobody's there to keep her looking the other way)
  const turn = turnTo(b, Math.atan2(dx, dz), dt, (c.lone || alone(w, c)) && c.act === 'held' ? K.turn * K.lone.turn : K.turn);
  b.act = 'idle';
  if (who && b.cd <= 0 && r < K.sweep.r - 0.3 && Math.abs(turn) < 0.5) return swing(b);
  if (r < 2.6 || (who && Math.abs(turn) > 1)) return;
  if (step(b, K.speed, dt, Math.sin(b.yaw), Math.cos(b.yaw))) b.act = 'walk';
}

// Who gets up out of the pews and has a go. k: how many of them, against all of it
function guests(w, c, dt, k) {
  const h = w.horde;
  const v = K.wave[hardOf(c)];
  const n = w.players.size - c.guts.length;
  if ((c.next -= dt) > 0) return;
  const room = Math.min(70, Math.round(v.most(n) * k * K.rules.crowd)) - outside(h) - c.pews.rise.length;
  if (room <= 0) return;
  // (a pew at a time. Nobody left sat down? Then they come in through the roof)
  if (getUp(w, c, room)) return void (c.next = Math.max(0.35, K.rise[hardOf(c)] / n));
  c.next = Math.max(0.2, K.rise[hardOf(c)] / 3 / n);
  const at = dropAt(w);
  let u = w.rand() * 10;
  if (at) spawnHotdog(h, (u -= v.of[0]) < 0 ? INTERN : (u -= v.of[1]) < 0 ? RAT : PSYCHO, at, true, w.rand);
}
function outside(h) {
  let n = 0;
  for (let i = 0; i < h.used; i++) if (h.on[i] && !inBelly({ z: h.z[i] })) n++;
  return n;
}
function dropAt(w) {
  for (let k = 0; k < 14; k++) {
    const x = inFrom(w.rand() < 0.5 ? 0 : 1, 0.6 + w.rand() * 5.5);
    const z = K.bands[Math.floor(w.rand() * K.bands.length)] + w.rand() - 0.5;
    if (solidAt(x, UP + 0.5, z) || [...w.players.values()].some((p) => Math.hypot(p.m.x - x, p.m.z - z) < 3)) continue;
    return { kind: 'drop', x, y: UP, z, from: 6, spread: 0 };
  }
  return null;
}
export const brideNow = (w) => {
  const c = w.dir.c;
  const n = c ? hardOf(c) : 0;
  // (only the one or two of you out there? Not so many at a time)
  return c?.few < 3 ? { slots: Math.min(2, K.slots[n]), every: K.every[n] + 0.25 } : { slots: K.slots[n], every: K.every[n] };
};

// For everyone's screens (with chem.js packChem). a: ACTS; t: s into it; b: her [x, z, yaw, which clip, s in]; k: how full of flux she is (0 to
// 1), bl: s till it has you off your feet, fl: who it has, [id, s, from x, z]; u: who's inside her (the first of them), us: all of them, [id, s since she had them, s into going out or -1]; r: which costumes with; hq: where Dr Quench is (DOCS), and for how long; cs: which of them has got which on, [id, costume, …]; tw: who went in twice, while it quenches; x: the way out of her's open; l: which buttons are lit (and while it's pouring, which it's coming from); th: it's got as far as the section she's in, bd: it's deformed, sl: s till it goes off where it is; al: there was nobody left for her to eat; lt: nobody got him out of the pump in time; lf: how many of you still can go in; sc: how many sections there's somebody in, and how many there are; g: things
// got; mg: what she's got in the air (fling.js); pw, sw, pp: the pews, and what's coming along the floor (pews.js); fr, fw: the field (field.js); s: how many want to skip it; in, of: aboard; mh: who's got the magnet; dr: s since they held it up to the door
// (open's not used any more: it was pulling the magnet's power supply out of her. These go by position)
export const ACTS = ['show', 'hurt', 'vortex', 'ray', 'belly', 'ready', 'held', 'fly', 'open', 'fall', 'loot', 'go', 'launch', 'floor'];
export const MOVES = ['idle', 'walk', 'sweep', 'slam', 'hit', 'feed', 'drag', 'lost', 'kneel', 'lift', 'hurl', 'pulse', 'swipe', 'raise', 'flail'];
export const DOCS = ['in', 'out', 'back'];
export function packBride(c) {
  const r = (v) => Math.round(v * 100) / 100;
  const { b } = c;
  return {
    a: ACTS.indexOf(c.act), t: r(c.t), b: [r(b.x), r(b.z), r(b.yaw), Math.max(0, MOVES.indexOf(b.act)), r(b.t)], g: c.got,
    ...(c.act === 'vortex' ? { k: r(Math.min(1, c.t / c.charge)), bl: r(Math.max(0, c.blow - c.t)), fl: Object.entries(c.air).map(([id, f]) => [id, r(f.t), r(f.x), r(f.z)]) } : {}), ...(c.act === 'belly' ? { l: c.lit, n: K.kinds, } : {}), ...(c.act === 'ready' && !c.at ? { l: c.lit } : {}), hq: [DOCS.indexOf(c.doc.at), r(Math.min(99, c.doc.t))], ...(c.guts.length ? { u: c.gut, us: c.guts.map((g) => [g.id, r(Math.min(99, g.t)), g.leave === undefined ? -1 : r(g.leave)]), r: c.recipe, cs: c.worn ?? [] } : {}), ...(c.guts.some((g) => g.exit) ? { x: 1 } : {}), ...(c.act === 'ray' && c.twice ? { tw: c.twice } : {}), ...(FLASK.includes(c.act) ? { th: c.at && through(c, { z: c.at[2] }) ? 1 : 0, ...(c.bad ? { bd: 1 } : {}), ...(c.act === 'ready' && c.t > sits(c) - 12 ? { sl: Math.ceil(sits(c) - c.t) } : {}) } : {}), lf: c.left ?? 0, ...(c.spread ? { sc: c.spread } : {}), ...(c.act === 'ray' && c.why === 'all' ? { al: 1 } : {}), ...(c.act === 'ray' && c.why === 'late' ? { lt: 1 } : {}), ...(c.act === 'show' ? { s: c.skips ?? 0 } : {}),
    ...(c.mag?.list.length ? { mg: packFling(c, hardOf(c)) } : {}), ...packPews(c.pews), ...packField(c.field),
    ...(c.act === 'go' ? { in: c.in ?? 0, of: c.of ?? 0 } : {}), ...(c.mag3 && ['go', 'launch'].includes(c.act) ? { mh: c.mag3 } : {}), ...(c.pry !== undefined ? { dr: r(Math.min(99, c.pry)) } : {}),
  };
}

// --- The bots ------------------------------------------------------------------------------
// Something coming along the floor at p, right now? Then jump. (They see most of them)
export function jumps(w, p) {
  const c = w.dir.c;
  if (!c?.pews || p.inside || p.c.down || (c.order.n * 5 + p.id.charCodeAt(p.id.length - 1) * 7) % 10 < 2) return false;
  const s = Math.min(legsIn(c.pews, p.m)?.s ?? 9, ringIn(c.field, p.m)?.s ?? 9);
  return s > 0.03 && s < 0.2;
}
// Somewhere else to be: out from under a pew that's coming down, or wherever there's a gap in the lines
function mind(c, p) {
  const { x, z } = p.m;
  if (c.pews.t < LAID) for (let k = 0; k < PEWS; k++) {
    const left = landsAt(k) - c.pews.t;
    if (left < 0 || left > 1.3) continue;
    const [px, pz, turn] = planOf(c.pews.lay)[k];
    const [hx, hz] = turn % 2 ? [0.4, 2.2] : [2.2, 0.4];
    if (Math.abs(x - px) > hx + AIR.r + 0.35 || Math.abs(z - pz) > hz + AIR.r + 0.35) continue;
    return hx < hz ? [px + (x < px ? -1 : 1) * 1.5, UP, z] : [x, UP, pz + (z < pz ? -1 : 1) * 1.5];
  }
  const o = wallIn(c.field, p.m);
  return o && !o.in && o.s < 3.6 && (c.order.n * 3 + p.id.charCodeAt(p.id.length - 1) * 7) % 10 > 1 ? [o.x, UP, z] : null;
}
const nearest = (list, x, z) => list.reduce((a, p) => (!a || Math.hypot(p.m.x - x, p.m.z - z) < Math.hypot(a.m.x - x, a.m.z - z) ? p : a), null);
export function brideJob(w, p) {
  const job = jobOf(w, p);
  const c = w.dir.c;
  if (!job || p.inside || job.job === 'flee' || !winds(c.pews.lay) || c.pews.t < LAID) return job;
  // (the last cable: round the ends of the pews)
  const at = wayTo(c.pews.lay, p.m, job.at);
  return at === job.at ? job : { ...job, at, job: ['take', 'help'].includes(job.job) ? 'go' : job.job };
}
function jobOf(w, p) {
  const c = w.dir.c;
  if (!c) return null;
  const { b } = c;
  const all = [...w.players.values()];
  const n = all.filter((o) => o.side === p.side).indexOf(p);
  const wait = [byGlass(p.side ?? 0, 3.5 + (n % 4) * 1.6), UP, K.bands[0] - (n >> 2)];
  if (WATCHING.has(c.act)) return { at: [p.m.x, UP, p.m.z], job: 'go' };
  if (c.act === 'go' && !(c.pry > PRY.clear)) return { at: [GLASS + (c.mag3 === p.id ? 0 : (n % 2 ? 1 : -1) * (3.4 + n)), UP, K.pry.z - (c.mag3 === p.id ? 1.6 : -1.5)], job: 'go' };
  if (c.act === 'go') return { at: [PAD.x - 1.2 + (n % 3) * 1.2, UP, PAD.z - 1 - (p.side ?? 0)], job: 'go' };
  if (c.act === 'loot') return { at: c.t > 14 && n === 0 ? [K.loot[0], UP, K.loot[1]] : [GLASS + 2.5 + n, UP, K.loot[1]], job: 'go' };
  const h = w.horde;
  // (whatever's nearest; but not through her)
  const fight = () => {
    let foe = null;
    for (let i = 0; i < h.used; i++) {
      if (!h.on[i] || inBelly({ z: h.z[i] }) !== Boolean(p.inside) || (!p.inside && sectionAt(c, { z: h.z[i] }) !== sectionAt(c, p.m))) continue; // (they can get over the barricades. You can't)
      const r = Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z);
      if (!foe || r < foe[3]) foe = [h.x[i], h.y[i], h.z[i], r];
    }
    return { at: foe ? foe.slice(0, 3) : p.inside ? [BELLY.x, UP, BELLY.z] : wait, job: 'fight' };
  };
  if (p.inside && c.act === 'vortex') return { at: [BELLY.pump[0], UP, BELLY.pump[1] + 2], job: 'take' }; // (and smack him: fluxpump.js)
  if (p.inside) return c.guts.some((g) => g.exit) ? { at: [BELLY.out[0], UP, BELLY.out[1]], job: 'go' } : fight();
  const away = dodge(c, p) ?? mind(c, p);
  if (away) return { at: away, job: c.by === p.id && c.act === 'held' ? 'carry' : 'flee' };
  const ups = all.filter((o) => up(o) && !o.inside);
  const holder = c.by ? w.players.get(c.by) : null;
  const down = all.find((o) => o.c.down && !o.inside && nearest(ups.filter((q) => q.bot && q !== holder && (sectionAt(c, q.m) === sectionAt(c, o.m) || (q.mut && winds(c.pews.lay)))), o.m.x, o.m.z) === p);
  if (down && !(c.act === 'vortex' && c.t > c.blow - 3)) return { at: [down.m.x, down.m.y, down.m.z], job: 'help' };
  // (round her: at so many m, at so much of an angle from where somebody is)
  const about = (from, r, a) => {
    const t = Math.atan2(from.x - b.x, from.z - b.z) + a;
    return [b.x + Math.sin(t) * r, UP, b.z + Math.cos(t) * r];
  };
  if (c.act === 'vortex' || (c.act === 'hurt' && c.t > K.rest(all.length) - 2)) {
    // hold on, all of you, spread out along the pews. (Somebody real goes first, every time: a bot only lets go when they've all been)
    const bots = ups.filter((o) => o.bot);
    const k = bots.indexOf(p);
    const mine = bots.find((o) => !o.eaten) === p && !fresh(all).some((o) => !o.bot) && !c.guts.length && !all.some((o) => o.air); // (and never two at once: his, Dec 26)
    const s = p.m.x < GLASS ? 0 : 1;
    const post = K.posts.reduce((a, z) => (Math.abs(z - p.m.z) < Math.abs(a - p.m.z) ? z : a), K.posts[0]);
    const spots = [];
    for (const o of bots.slice(0, k + 1)) spots.push(grip(o.m, spots));
    // (nearly out of time, and not there yet? Whatever's nearest, whoever else has got hold of it: nobody's to be sucked in who didn't mean to be)
    const [x, z] = (c.act === 'vortex' && c.t > c.blow - 2 && grip(p.m)) || (spots[k] ?? [inFrom(s, 1), post]); // (a post, while they're all up in the air)
    const at = [x, UP, z];
    return { at: p.grip || holdBy(p.m) ? [p.m.x, p.m.y, p.m.z] : at, job: mine && c.act === 'vortex' && c.t > c.blow + 1 + (k % 2) * 0.4 ? 'let' : 'hold' };
  }
  if (FLASK.includes(c.act)) {
    const job = passing(w, c, p, ups);
    if (job) return job;
  }
  if (c.act === 'belly') {
    const o = botButton(c, p, all);
    if (o) return { at: [o.x, UP, o.z - 0.9], job: 'go' };
  }
  if (['sweep', 'slam'].includes(b.act) && b.t < 0.9) {
    const r = Math.hypot(p.m.x - b.x, p.m.z - b.z) || 1;
    if (r < K.sweep.r + 0.6) return { at: [p.m.x + ((p.m.x - b.x) / r) * 3, UP, p.m.z + ((p.m.z - b.z) / r) * 3], job: 'flee' };
  }
  return fight();
}
// Getting it to her: somebody in every section, whoever's in the first picks it up, and over it goes
function passing(w, c, p, ups) {
  const { b } = c;
  if (winds(c.pews.lay)) {
    const job = relay(w, c, p, ups);
    if (job !== undefined) return job;
  }
  const zs = fencesOf(c.pews.lay);
  const last = zs.length;
  const clean = ups.filter((o) => !o.mut);
  const holder = c.act === 'held' ? w.players.get(c.by) : null;
  // where to wait in each: by the stand; over a barricade from whoever's throwing; and last, round the side of her
  const post = (n) => {
    if (!n) return [K.stand.x, UP, K.stand.z - 1.6];
    const from = holder && sectionAt(c, holder.m) === n - 1 ? holder.m.x : K.stand.x + (n > 1 ? 5 : 0);
    return [Math.max(2, Math.min(25, from)), UP, zs[n - 1] - 2.6];
  };
  if (c.act === 'ready' && walled(c.pews) && c.pews.t < LAID) {
    // (they're coming down. Wherever there's nobody real, a bot goes; and the rest where there's fewest)
    const many = Array.from({ length: last + 1 }, (_, n) => ups.filter((o) => !o.bot && sectionAt(c, o.m) === n).length);
    const bots = ups.filter((o) => o.bot).sort((x, y) => x.m.z - y.m.z || (x.id < y.id ? -1 : 1)); // (nearest her first)
    c.posts ??= {};
    if (c.posts.lay !== c.pews.lay || c.posts.turns !== c.pews.turns) c.posts = { lay: c.pews.lay, turns: c.pews.turns };
    for (const o of bots) if (c.posts[o.id] === undefined) {
      const had = many.map((v, n) => v + bots.filter((q) => c.posts[q.id] === n).length);
      const least = Math.min(...had);
      c.posts[o.id] = had.lastIndexOf(least);
    }
    return { at: post(c.posts[p.id] ?? 0), job: 'catch' };
  }
  const mine = sectionAt(c, p.m);
  if (c.act === 'ready') {
    const by = clean.filter((o) => sectionAt(c, o.m) === 0);
    const me = nearest(by.filter((o) => o.bot), K.stand.x, K.stand.z);
    if (p === me && (!by.some((o) => !o.bot) || c.t > CHEM.shy + 6)) return { at: [K.stand.x, UP, K.stand.z - 1.1], job: 'take' };
    return p.mut || !mine ? null : { at: post(mine), job: 'catch' };
  }
  if (holder === p) {
    const mark = ROOM.finish(c, p.m, true);
    if (mine < last) {
      const far = (o) => Math.hypot(o.m.x - p.m.x, o.m.z - p.m.z);
      const on = clean.filter((o) => o !== p && sectionAt(c, o.m) === mine + 1).sort((x, y) => (x.bot ? 2 : 0) - (y.bot ? 2 : 0) + far(x) - far(y));
      const to = on.find((o) => far(o) < CHEM.lob[2] + 0.8);
      return { at: [Math.max(1, Math.min(26, (on[0] ?? p).m.x)), UP, zs[mine] + 1.35], job: 'carry', to, lob: c.fuse < 0.9 };
    }
    // the rest of the way: round the side of her
    const t = Math.atan2(p.m.x - b.x, p.m.z - b.z);
    const way = Math.sin(t - b.yaw) >= 0 ? 1 : -1;
    return { at: [b.x + Math.sin(t + way * 0.7) * 6, UP, b.z + Math.cos(t + way * 0.7) * 6], job: 'carry', mark };
  }
  if (c.act === 'floor' || (c.act === 'fly' && c.land)) {
    const n = sectionAt(c, { z: c.land[2] });
    const real = clean.some((o) => !o.bot && sectionAt(c, o.m) === n && Math.hypot(o.m.x - c.land[0], o.m.z - c.land[2]) < 5) && (c.act === 'fly' || c.fuse > 1.8);
    if (!real && nearest(clean.filter((o) => o.bot && sectionAt(c, o.m) === n), c.land[0], c.land[2]) === p) return { at: [c.land[0], UP, c.land[2]], job: 'take' };
  }
  // in there with her, and somebody else has got it? Keep her looking the other way
  if (holder && last && mine === last && sectionAt(c, holder.m) === last) {
    const t = Math.atan2(holder.m.x - b.x, holder.m.z - b.z) + Math.PI;
    return { at: [b.x + Math.sin(t) * 4, UP, b.z + Math.cos(t) * 4], job: 'catch' };
  }
  return p.mut || !mine ? null : { at: post(mine), job: 'catch' };
}
