// The order of service: what the bride does with her magnet while she's waiting for somebody to eat, and when (docs/level-2.md 5). Rules, with no
// three.js, for bride.js. What each of them does is somewhere else, and goes on by itself once she's started it:
//
//   fling.js   throw, drop, back: something heavy, at one of you            → be somewhere else
//   field.js   pulse: rings along the floor · wall: lines, with a gap in    → jump · find the gap
//   sweeps.js  sweep: the pews, across the church · pipes: the organ's      → jump
//
// This picks the next one, does the bit with her hand, and the first time it comes up has it explained: it waits where it is, in plain sight, till you've
// been told what to do. One new thing at a time. And never two to jump at once: they'd get to you half a jump apart.
//
// The state, c.order: n, how many so far; cd, s till the next; last, what the last was; now, what her hand's busy with, t s into it (null: nothing); lesson, it's being explained;
// flung, there's something of fling.js's up; stage, which of the four, and did, what she's done in it so far

import { BRIDE as K, UP } from './level2.js';
import { dropAll, eyeing, newFling, pickUp, stepFling } from './fling.js';
import { PULSE, WALL, newField, pulse, putUpWall, wallAt } from './field.js';
import { LAID, walled } from './pews.js';
import { PIPES, SWEEP, about, aimAt, startPipes, startSweep, sweepAt } from './sweeps.js';

// What she does in each of the four stages (hardOf in bride.js), and s from when her hand's free again to the next. In this order the first time
// round, so you get all of it; then it's anybody's guess. The stages are the Groom's (Dec 25): a practice, with one of each and a long time between; then
// as it was; then two rings, twice as many things thrown, and the pews there and back; then worse. The numbers are Claude's, NOT approved
export const SERVICE = [['pulse', 'throw', 'sweep'], ['sweep', 'pulse', 'throw', 'drop'], ['pulse', 'sweep', 'throw', 'wall', 'pipes', 'drop'], ['sweep', 'back', 'pulse', 'wall', 'throw', 'pipes', 'drop']];
export const EVERY = [7, 3.4, 2.4, 2];
const FEW = [1, 1.5, 1.25, 1.1]; // (times that, with only so many of you out there)
// What gets said the first time (js/grace.js)
export const TOLD = { pulse: ['pulse1'], throw: ['fling1', 'fling2', 'fling3'], drop: [], back: ['fling4'], sweep: ['sweep1', 'sweep2'], pipes: ['pipes1', 'pipes2'], wall: ['wall1'] };
// (what they've got to have heard, to know what to do about it: the rest's only talk)
const KEY = (q) => (q === 'throw' ? 'fling3' : TOLD[q][0]);
const LEGS = new Set(['pulse', 'sweep', 'pipes']); // (jump)
const FLUNG = new Set(['throw', 'drop', 'back']);
const FIT = new Set(['belly', 'ready', 'held', 'fly', 'floor']); // when she'd do any of it
const DOWN = 0.87; // s into her slam that her fist lands
const PATIENCE = 14; // s she'll wait for them to finish telling you, at most
// Are they still telling you? (Only the bit you need: whatever Dr Quench has to say about it, he can say while it's coming)
const telling = (w, d, what) => d.lines.some((l) => l.id === KEY(what)) || (d.talking?.id === KEY(what) && w.time < d.talkTill);

export function newOrder(c) {
  c.mag = newFling();
  c.field = newField();
  c.order = { n: 0, cd: 2, last: '', now: null, t: 0, lesson: false, flung: null, side: 0, stage: 0, did: new Set() };
}

// Every tick, before anything else of hers: is there still any call for it? (She's been hit, or wants her hand for something else)
export function tidyOrder(w, d, c) {
  const [o, P, F] = [c.order, c.pews, c.field];
  const busy = o.now || o.flung || c.mag.list.length || P.pipes || F.wall || F.rings.length || (P.sweep && !P.sweep.cut);
  if (!busy || (FIT.has(c.act) && c.b.act !== 'hit')) return;
  if (c.mag.list.length) dropAll(w, c);
  if (P.pipes || F.wall || F.rings.length) w.events.push({ k: 'fizzle', x: c.b.x, y: UP + 3, z: c.b.z });
  P.pipes = F.wall = null;
  F.rings.length = 0;
  // (the pews go back where they belong)
  if (P.sweep && !P.sweep.cut) P.sweep.cut = [P.sweep.t, sweepAt(P.sweep).x];
  // (never got to the end of explaining it? The next one, then)
  const what = o.lesson ? (o.now ?? o.flung) : null;
  if (what && d.lines.some((l) => l.id === KEY(what))) for (const id of TOLD[what]) d.told.delete(id);
  d.lines = d.lines.filter((l) => !/^(fling|pulse|sweep|pipes|wall)/.test(l.id));
  Object.assign(o, { cd: 3, now: null, flung: null, lesson: false });
}

// What's next: [what, is it new to them], or null
function pick(w, d, c, hard, quiet, seen) {
  const [o, P, F] = [c.order, c.pews, c.field];
  const legs = P.sweep || P.pipes || F.rings.length;
  // (the wall and the pipes go from her to the doors: no use, with most of you round the back of her)
  const front = seen.filter((p) => p.m.z > PIPES.z0).length * 2 > seen.length;
  // (nothing that has to get past the barricades, while they're up)
  const could = SERVICE[hard].filter((q) => !(walled(P) && ['sweep', 'pipes', 'wall'].includes(q)) && !(LEGS.has(q) && legs) && !(q === 'wall' && F.wall) && (front || (q !== 'wall' && q !== 'pipes')) && (q !== 'sweep' || P.t > LAID + 1));
  if (o.stage !== hard) (o.stage = hard), o.did.clear();
  const news = (q) => TOLD[q].length > 0 && !d.told.has(KEY(q));
  // (a new one waits till nobody's talking: for a bit, and then she gets on with something else)
  const turn = could.find((q) => !o.did.has(q));
  if (turn && news(turn) && !quiet && o.cd > -5) return null;
  const due = could.find((q) => !o.did.has(q) && (!news(q) || quiet));
  if (due) return [due, news(due)];
  const known = could.filter((q) => !news(q));
  const next = known.filter((q) => q !== o.last);
  const from = next.length ? next : known;
  return from.length ? [from[Math.floor(w.rand() * from.length)], false] : null;
}

// One tick of it. idle: she's nothing better to do. at: where her fist lands; slam(x, z): and whoever it lands on. Says if she's busy with it, and stood still
export function stepOrder(w, d, c, dt, hard, idle, { tell, talking }, at, slam) {
  const [o, P, F, { b }] = [c.order, c.pews, c.field, c];
  const done = () => {
    // (somebody talked over the explanation? They've seen it now, all the same)
    if (o.lesson) d.told.add(KEY(o.last));
    Object.assign(o, { now: null, flung: null, lesson: false, cd: EVERY[hard] * (FEW[c.few] ?? 1) });
    b.cd = Math.max(b.cd, 0.8);
  };
  if (o.flung) {
    if (stepFling(w, c, dt, hard, o.lesson && telling(w, d, o.flung))) return true;
    done();
    return false;
  }
  if (o.now) {
    o.t += dt;
    const hold = o.lesson && telling(w, d, o.now) && o.t < PATIENCE;
    if (o.now === 'pulse') {
      if (b.act !== 'pulse') Object.assign(b, { act: 'pulse', t: 0 });
      const was = b.t;
      b.t = hold ? Math.min(b.t + dt, 0.5) : b.t + dt;
      const many = PULSE.many[hard];
      for (let n = 0; n < many; n++) {
        const t = DOWN + n * PULSE.apart;
        if (was >= t || b.t < t) continue;
        const [x, z] = at(b);
        pulse(c, hard, x, z);
        w.events.push({ k: 'pulse', x, y: UP, z, n });
        if (!n) slam(x, z);
      }
      if (b.t > DOWN + (many - 1) * PULSE.apart + 0.9) done();
      return true;
    }
    // (up it all goes; and once it's off, so's her hand)
    const it = o.now === 'sweep' ? P.sweep : o.now === 'pipes' ? P.pipes : F.wall;
    if (!it) return done(), false;
    it.hold = hold;
    const gone = it.t - (o.now === 'sweep' ? SWEEP.line : o.now === 'pipes' ? PIPES.up : WALL.up);
    const act = gone < 0 ? (o.now === 'wall' ? 'raise' : 'lift') : o.now === 'pipes' ? 'hurl' : o.now === 'sweep' ? 'swipe' : 'raise';
    if (b.act !== act) Object.assign(b, { act, t: 0 });
    b.t += dt;
    if (gone > (o.now === 'sweep' ? 1.1 : 0.6)) done();
    return true;
  }
  o.cd -= dt;
  if (!idle || o.cd > 0) return false;
  const seen = [...w.players.values()].filter(about);
  if (!seen.length) return false;
  // (anybody she can just reach out and hit, she does. For a bit)
  if (o.cd > -4 && seen.some((p) => Math.hypot(p.m.x - b.x, p.m.z - b.z) < K.sweep.r)) return false;
  const next = pick(w, d, c, hard, !talking(w), seen);
  if (!next) return false;
  const [what, lesson] = next;
  Object.assign(o, { n: o.n + 1, last: what, lesson, t: 0 });
  o.did.add(what);
  if (FLUNG.has(what)) {
    o.flung = what;
    pickUp(w, c, lesson && what === 'throw' ? 0 : hard, what, seen);
    Object.assign(b, { act: 'lift', t: 0 });
  } else {
    o.now = what;
    if (what === 'sweep') P.sweep = startSweep(hard, (o.side = 1 - o.side), lesson, aimAt(w, P));
    else if (what === 'pipes') P.pipes = startPipes(hard, lesson);
    else if (what === 'wall') putUpWall(w, c, hard, hard > 2, lesson);
    w.events.push({ k: what === 'pulse' ? 'pulseup' : what + 'up', x: b.x, y: UP + 3, z: b.z });
  }
  if (lesson) for (const id of TOLD[what]) tell(w, id);
  return true;
}
// Has it gone? No (the first time one comes back)
export function wallNews(w, c, tell) {
  const o = c.field.wall;
  if (o?.back && wallAt(o).lap === 0 && wallAt(o).ph === 'go' && wallAt(o).k > 0.45) for (const id of ['wall2', 'wall3']) tell(w, id);
}
// Which way she's looking while she does it: [x, z], or null for down the church
export const facing = (w, c) => (c.order.flung ? eyeing(w, c) : null);
