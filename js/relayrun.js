// The last cable (the Groom's drawing, Dec 25): the pews wind from the punch to her, with a way round one end of every row (pewplan.js WINDING). How a bot
// gets about in there, and where it goes to be thrown the punch: for bride.js. Only numbers and rules, no three.js.
//
// With it in its hands a bot runs round one row and throws it over the next, to somebody who's run on ahead. That's two throws, so three of them can do
// it; two of them have only the one throw, so it's run round two rows first. If it's somebody real who's got it, there's a bot over the very next row, straight across from them.

import { BRIDE as K, CHEM, UP } from './level2.js';
import { LAID } from './pews.js';
import { CHURCH, fencesOf, sectionOf, wallsOf } from './pewplan.js';

// Is it one of these who's playing them, and not somebody real? (guest: guest.js. Whoever's trying the room out can have them count as people)
export const plays = (p) => Boolean(p.bot || p.guest);
const EDGE = 0.5; // m past the end of a row that's clear of it
// Which end of row [z, x0, x1] is open, and which way that is
const endOf = ([, x0, x1]) => (x0 > CHURCH.x0 ? [x0, -1] : [x1, 1]);

// Where to head for, to get from m to `at`: that, or the next way round
export function wayTo(lay, m, at) {
  const walls = wallsOf(lay);
  const past = (wall) => (m.x - endOf(wall)[0]) * endOf(wall)[1] > EDGE;
  // (halfway round the end of one? The rest of the way)
  const by = walls.find((wall) => Math.abs(m.z - wall[0]) < 0.85 && past(wall));
  if (by) return [m.x, UP, by[0] + (at[2] < by[0] ? -2.4 : 2.4)];
  const [from, to] = [sectionOf(lay, m.z), sectionOf(lay, at[2])];
  if (from === to) return at;
  const on = to > from;
  const wall = walls[on ? from : from - 1];
  const [x, way] = endOf(wall);
  return past(wall) ? [x + way * 1.2, UP, wall[0] + (on ? -2.4 : 2.4)] : [x + way * 1.6, UP, wall[0] + (on ? 1 : -1)];
}
// And how far that is, in m
export function farTo(lay, m, o) {
  const walls = wallsOf(lay);
  const [from, to] = [sectionOf(lay, m.z), sectionOf(lay, o.z)];
  let [x, z, r] = [m.x, m.z, 0];
  for (let k = from; k !== to; k += Math.sign(to - from)) {
    const wall = walls[to > from ? k : k - 1];
    const gx = endOf(wall)[0] + endOf(wall)[1];
    r += Math.hypot(gx - x, wall[0] - z);
    [x, z] = [gx, wall[0]];
  }
  return r + Math.hypot(o.x - x, o.z - z);
}

// What bot p does about the punch; null: nothing; undefined: the same as in any other stage (bride.js passing)
export function relay(w, c, p, ups) {
  const { lay } = c.pews;
  const walls = wallsOf(lay);
  const zs = fencesOf(lay);
  const last = zs.length;
  const sect = (m) => sectionOf(lay, m.z);
  const clean = ups.filter((o) => !o.mut);
  const holder = c.act === 'held' ? w.players.get(c.by) : null;
  if (c.act === 'held' && !holder) return null;
  // in section n: where whoever brings it comes round the row before; or straight across from them
  const post = (n) => {
    if (!n) return [K.stand.x, UP, K.stand.z - 1.6];
    const x = holder && sect(holder.m) === n - 1 ? holder.m.x : n > 1 ? endOf(walls[n - 2])[0] : K.stand.x;
    return [Math.max(2, Math.min(25, x)), UP, zs[n - 1] - 2.2];
  };
  const near = (list, at) => list.reduce((a, o) => (!a || farTo(lay, o.m, at) < farTo(lay, a.m, at) ? o : a), null);
  const spot = (n) => ({ x: post(n)[0], z: post(n)[2] });

  if (c.act === 'ready') {
    if (p.mut) return null;
    // whoever's real is where they are. One of us by the punch if none of them are, and then the ones it can't do without
    const real = clean.filter((o) => !plays(o));
    const bots = clean.filter((o) => plays(o));
    const key = `${c.pews.turns} ${bots.map((o) => o.id)}`;
    if (c.posts?.key !== key) {
      c.posts = { key };
      const had = Array.from({ length: last + 1 }, (_, n) => real.filter((o) => sect(o.m) === n).length);
      const left = [...bots];
      while (left.length) {
        const least = Math.min(...had);
        const n = had[0] ? (clean.length < 3 ? [3, 2, 4, 1] : [2, 4, 1, 3]).find((q) => had[q] === Math.min(...had.slice(1))) : least === had[0] ? 0 : had.indexOf(least);
        const o = c.pews.t < LAID ? left.reduce((a, q) => (Math.hypot(q.m.x - spot(n).x, q.m.z - spot(n).z) < Math.hypot(a.m.x - spot(n).x, a.m.z - spot(n).z) ? q : a)) : near(left, spot(n));
        left.splice(left.indexOf(o), 1);
        c.posts[o.id] = n;
        had[n]++;
      }
    }
    const n = c.posts[p.id] ?? 0;
    if (c.pews.t < LAID || n) return { at: post(n), job: 'catch' };
    // (once everybody's there, or they've had long enough)
    const there = bots.every((o) => sect(o.m) === (c.posts[o.id] ?? 0));
    const theirs = real.some((o) => !sect(o.m));
    if (p === near(bots.filter((o) => !c.posts[o.id]), K.stand) && (theirs ? c.t > CHEM.shy + 6 : there || c.t > 14)) return { at: [K.stand.x, UP, K.stand.z - 1.1], job: 'take' };
    return { at: post(0), job: 'catch' };
  }

  // Which row it's going over next: `to` is the section on the far side of it
  const at = holder ? holder.m : { x: c.land?.[0] ?? c.at[0], z: c.land?.[2] ?? c.at[2] };
  const here = sect(at);
  const others = clean.filter((o) => o !== holder);
  if (c.pass?.by !== c.by || c.pass?.lay !== c.pews.turns) c.pass = { by: c.by, lay: c.pews.turns, to: 0 };
  if (holder && !plays(holder)) c.pass.to = Math.min(last, here + 1);
  else if (holder && c.pass.to <= here) {
    const real = [here + 1, here + 2].find((n) => n <= last && others.some((o) => !plays(o) && sect(o.m) === n));
    c.pass.to = real ?? Math.min(last, here + (others.length < 2 && !here ? 3 : 2));
  }
  const to = holder ? c.pass.to : here;

  if (holder === p) {
    if (here === last) return undefined;
    const far = (o) => Math.hypot(o.m.x - p.m.x, o.m.z - p.m.z);
    const can = others.filter((o) => sect(o.m) === here + 1 && far(o) < CHEM.lob[2] + 0.6).sort((x, y) => (plays(x) ? 2 : 0) - (plays(y) ? 2 : 0) + far(x) - far(y));
    // (over the one it's meant to go over; or this one, if there's no time left for that)
    if (can.length && (to === here + 1 || c.fuse < 1.6)) return { at: [can[0].m.x, UP, zs[here] + 1.35], job: 'carry', to: can[0], past: zs[here] - 1 };
    if (to === here + 1 && others.some((o) => sect(o.m) === to)) return { at: [near(others.filter((o) => sect(o.m) === to), at).m.x, UP, zs[here] + 1.35], job: 'carry' };
    return { at: post(to), job: 'carry' }; // (nobody there? On round)
  }
  if (p.mut) return holder && here === last && sect(p.m) === last ? undefined : null;
  const bots = others.filter((o) => plays(o));
  if (!holder && c.land) {
    // it's on the floor, or on its way there: whoever's nearest
    const real = others.some((o) => !plays(o) && farTo(lay, o.m, at) < 5) && (c.act === 'fly' || c.fuse > 1.8);
    const first = near(bots, at);
    if (!real && first === p) return { at: [c.land[0], UP, c.land[2]], job: 'take' };
    // (and everybody else on, to where it's going after that)
    const rest = bots.filter((o) => real || o !== first);
    const next = Math.min(last, here + 2);
    const n = p === near(rest, { x: endOf(walls[Math.max(0, next - 2)])[0], z: zs[next - 1] - 2.2 }) ? next : last;
    return { at: post(n), job: 'catch' };
  }
  if (here === last) return sect(p.m) === last ? undefined : { at: post(last), job: 'catch' };
  // one of us there to catch it, one where it's going after that, and the rest ready behind them
  if (p === near(bots, spot(to))) return { at: post(to), job: 'catch' };
  return { at: post(Math.min(last, to + 2)), job: 'catch' };
}
