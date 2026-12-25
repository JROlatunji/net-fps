// The bots in the wedding's bar (chem.js), working together: who's over the next table to catch it, who keeps the rats off whoever's got it, who
// gets people up. chem.js chemJob asks; bot.js does it. (Rules, with no three.js.) scripts/test-together.mjs plays it this way, and not.

import { CHEM, GLASS, UP } from './level2.js';
import { clearLine, rayWall } from './geo.js';
import { nextStep, pathDist } from './nav.js';
import { BREAKER, DRUNK, PACKED, CLUNG } from './horde.js';
import { ON } from './ratrun.js';
import { ROWS, hands, legOf, shutNow } from './tables.js';

const up = (p) => !p.c.down;
const gap = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const walk = (w, p, at) => pathDist('crew' + p.id, at[0], UP, at[2], p.m.x, p.m.y, p.m.z, w.time); // (one field each: how far it is to them, from anywhere)
export const inReach = (a, b) => gap(a, b) < CHEM.lob[2] + 0.6 && rayWall(a.x, UP + 1.6, a.z, b.x - a.x, 0, b.z - a.z, 99) >= gap(a, b) - 0.2;
const nearest = (list, x, z) => list.reduce((a, p) => (!a || Math.hypot(p.m.x - x, p.m.z - z) < Math.hypot(a.m.x - x, a.m.z - z) ? p : a), null);

// Which table everybody's got to, and since when. (Somebody real on their way through doesn't count till they've stopped there: the bots would all
// change places every time they went over another one)
export function settle(w, c) {
  const rows = shutNow(w);
  const was = (c.legs ??= {});
  for (const p of w.players.values()) {
    const leg = legOf(p.m.z, rows);
    if (was[p.id]?.leg !== leg) was[p.id] = { leg, at: w.time };
  }
}
const at_ = (w, c, p, leg) => c.legs?.[p.id]?.leg === leg && w.time - c.legs[p.id].at > 1.3;

// Could it get there, if somebody on side s went first?
function enough(clean, s, rows) {
  const n = hands(rows);
  return clean.filter((p) => p.side === s).length >= Math.ceil(n / 2) && clean.filter((p) => p.side !== s).length >= Math.floor(n / 2);
}
// Who's going to pick it up: somebody real who's stood by it, if they still can; or a bot
export function starter(w, c, rows) {
  const clean = [...w.players.values()].filter((p) => up(p) && !p.mut);
  const { x, z } = CHEM.stand;
  const real = clean.filter((p) => !p.bot);
  const by = nearest(real.filter((p) => legOf(p.m.z, rows) === 0), x, z);
  if (by && c.t < CHEM.shy) return by;
  // (somebody real's gone on ahead? Then whoever starts has to be on the side that gets it to them)
  const on = real.find((p) => legOf(p.m.z, rows) > 0 && at_(w, c, p, legOf(p.m.z, rows)));
  const want = on ? on.side ^ (legOf(on.m.z, rows) & 1) : null;
  const old = w.players.get(c.starter);
  if (old && up(old) && !old.mut && old.bot && (want === null || old.side === want)) return old;
  const bots = clean.filter((p) => p.bot && enough(clean, p.side, rows));
  const p = nearest(bots.filter((o) => o.side === want), x, z) ?? nearest(bots, x, z) ?? nearest(clean.filter((o) => o.bot), x, z);
  c.starter = p?.id;
  return p;
}

// Where to catch it, over a row: right behind it, down the side of the room it's coming
const LANES = [5, 2 * GLASS - 5];
function laneFor(from, rows, leg, still = null) {
  // (it has to come round the end of anything that's open, before it gets to that row)
  const row = rows[leg - 1];
  const round = [CHEM.benches[0][2], CHEM.benches[3][2]].some((z) => z > row.z + 0.1 && z < from.m.z && !rows.some((r) => r.z === z));
  const s = Math.abs(from.m.x - GLASS) > 2.5 ? (from.m.x < GLASS ? 0 : 1) : from.side;
  return Math.min(CHEM.x1 - 2.5, Math.max(CHEM.x0 + 2.5, still ?? (round ? LANES[s] : from.m.x)));
}
// Who's over each table, for `from` to get it to: [{ p, leg, at }]
export function relay(w, c, rows, from) {
  const was = (c.posts ??= {});
  const all = [...w.players.values()].filter((p) => up(p) && !p.mut && p !== from);
  const taken = new Set();
  const out = [];
  // (while it's on the stand, whoever's going to pick it up is all over the place, keeping the rats off: line up with somebody real who's stood where
  // they're going to be, or with the stand)
  const first = legOf(from.m.z, rows) + 1;
  const there = c.act === 'ready' ? all.find((p) => !p.bot && legOf(p.m.z, rows) > 0 && at_(w, c, p, legOf(p.m.z, rows))) : null;
  const still = c.act !== 'ready' ? null : there ? there.m.x : rows[0].z === ROWS[0].z ? CHEM.stand.x : null;
  let side = from.side;
  for (let leg = first; leg <= rows.length; leg++) {
    side = 1 - side;
    const at = [laneFor(from, rows, leg, still), UP, rows[leg - 1].z - 2.4];
    const can = all.filter((p) => p.side === side && !taken.has(p.id));
    // (somebody real who's gone and stood there; whoever was going there already; or whichever bot's nearest)
    const p = can.find((o) => !o.bot && at_(w, c, o, leg)) ?? can.find((o) => o.id === was[leg] && o.bot) ?? can.filter((o) => o.bot).map((o) => [walk(w, o, at), o]).sort((a, b) => a[0] - b[0])[0]?.[1];
    if (!p) break;
    was[leg] = p.id;
    taken.add(p.id);
    out.push({ p, leg, at });
  }
  return out;
}

// With it in your hands, and a table in the way: where to take it, and who to throw it to
export function over(w, c, p, rows) {
  const leg = legOf(p.m.z, rows);
  const can = [...w.players.values()].filter((o) => o !== p && up(o) && !o.mut && o.side !== p.side);
  const on = can.filter((o) => legOf(o.m.z, rows) > leg);
  const to = on.filter((o) => inReach(p.m, o.m)).sort((a, b) => legOf(b.m.z, rows) - legOf(a.m.z, rows) || b.m.z - a.m.z)[0];
  if (to) return { at: [p.m.x, UP, p.m.z], to };
  const next = nearest(on, p.m.x, p.m.z) ?? null;
  const at = [Math.min(CHEM.x1 - 1.2, Math.max(CHEM.x0 + 1.2, next?.m.x ?? laneFor(p, rows, leg + 1))), UP, rows[leg].z + 1.35];
  // (nobody over there in time? Anybody who could, rather than let it go off)
  // (or over it anyway, and hope: it lasts a bit on the floor, and they can jump)
  const by = c.fuse < 1.3;
  return { at, to: by && !on.length ? can.find((o) => inReach(p.m, o.m)) ?? null : null, lob: by };
}

// It's been thrown: who's going to pick it up? Somebody real if they're right there and there's time; or the nearest who can. (Every man for himself: only if
// it's landed by them)
export function picker(w, c, how) {
  if (!c.land) return null;
  const [x, , z] = c.land;
  const rows = shutNow(w);
  const leg = legOf(z, rows);
  const far = (p) => Math.hypot(p.m.x - x, p.m.z - z) + 3 * Math.abs(legOf(p.m.z, rows) - leg);
  const can = [...w.players.values()].filter((p) => up(p) && !p.mut && p.side !== c.side && (how !== 'apart' || far(p) < 6)).sort((a, b) => far(a) - far(b));
  const real = can.find((p) => !p.bot && far(p) < 5);
  if (real && (c.act === 'fly' || c.fuse > 1.8)) return real;
  const was = can.find((p) => p.id === c.pick && p.bot);
  const p = was ?? can.find((o) => o.bot) ?? null;
  c.pick = p?.id;
  return p;
}

// Everybody who isn't carrying it or waiting for it: who they're looking after, and where to stand
export function guard(w, c, p, busy, from, rows) {
  const spare = [...w.players.values()].filter((o) => o.bot && up(o) && !busy.has(o.id)).sort((a, b) => (a.id < b.id ? -1 : 1));
  const k = spare.indexOf(p);
  if (k < 0 || !from) return null;
  // (before it's picked up, every other one goes over with whoever's catching it)
  const posts = c.act === 'ready' ? relay(w, c, rows, from) : [];
  const who = posts.length && k % 2 ? posts[(k >> 1) % posts.length].p : from;
  const a = k * 2.4 + 0.6;
  return { at: [who.m.x + Math.cos(a) * 1.3, who.m.y, who.m.z + Math.sin(a) * 1.3], job: 'fight', guard: who.id };
}

// The two nearest get them out
export function rescue(w, p, who) {
  const near = [...w.players.values()].filter((o) => o.bot && o !== who && up(o)).sort((a, b) => gap(a.m, who.m) - gap(b.m, who.m));
  const k = near.indexOf(p);
  if (k < 0 || k > 1) return null;
  const a = Math.atan2(p.m.z - who.m.z, p.m.x - who.m.x) + (k ? 0.5 : 0); // (from whichever side they're coming)
  return { at: [who.m.x + Math.cos(a) * 1.1, who.m.y, who.m.z + Math.sin(a) * 1.1], job: 'fight', guard: who.id };
}

// Stay with them. (Its own way of fighting is to back off from two or more: no good to whoever it's meant to be looking after)
export function stick(p, job, out) {
  const [dx, dz] = [job.at[0] - p.m.x, job.at[2] - p.m.z];
  const r = Math.hypot(dx, dz);
  if (r > 5 || (r > 1 && !clearLine(p.m.x, UP + 0.6, p.m.z, job.at[0], UP + 0.6, job.at[2]))) return; // (further off, it finds its own way)
  const [sin, cos] = [Math.sin(out.yaw), Math.cos(out.yaw)];
  const go = Math.min(1, r / 0.5);
  out.f = ((dx * -sin + dz * -cos) / (r || 1)) * go;
  out.s = ((dx * cos + dz * -sin) / (r || 1)) * go;
  out.sprint = r > 1.6;
}

// What a bot in the bar's bothered about, out of the horde as it's sent: if it's looking after somebody, what's on them, and then what's near them;
// if it's busy, only what's right on it itself; or anything at all. (Never what's up on the ceiling, or drunk)
export function foes(w, p, job, packed) {
  const from = job?.guard ? w.players.get(job.guard) : null;
  const near = job?.job === 'carry' || job?.job === 'take' ? 0 : job && job.job !== 'fight' ? 1.9 : 99;
  const pick = (test) => {
    const out = [];
    for (let n = 0; n < packed.length; n += PACKED) {
      const cling = Math.floor(packed[n + 6] / CLUNG);
      if (packed[n + 1] === DRUNK || (cling && cling < ON)) continue;
      const at = { x: packed[n + 2] / 100, z: packed[n + 3] / 100 };
      // (without who it's hanging on to: bot.js would take the number for a yellow one's, and never touch it)
      if (test(at, gap(at, p.m), cling, packed[n + 1])) for (let k = 0; k < PACKED; k++) out.push(k === 6 ? packed[n + k] % CLUNG : packed[n + k]);
    }
    return out;
  };
  if (from && from !== p) {
    const on = from.hung ? pick((at, mine, cling) => (cling >= ON && gap(at, from.m) < 0.7) || mine < 1) : [];
    return on.length ? on : pick((at, mine, cling, kind) => gap(at, from.m) < (kind === BREAKER ? 6 : 3.4) || mine < 1.5);
  }
  return pick((at, mine) => mine < near);
}

// Hurt, and there's time: to a health pack
export function patch(w, p) {
  if (p.c.hp > p.c.maxHp * 0.5) return null;
  let best = null;
  for (const k of w.pickups) {
    if (k.used || k.z > CHEM.z1 || k.z < CHEM.z0) continue;
    const r = gap(k, p.m);
    if (r < 22 && (!best || r < best[0])) best = [r, k];
  }
  return best && nextStep('patch' + p.id, p.m.x, p.m.y, p.m.z, best[1].x, best[1].y, best[1].z, w.time) ? { at: [best[1].x, best[1].y, best[1].z], job: 'patch' } : null;
}
