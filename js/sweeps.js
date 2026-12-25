// What the bride sends along the floor (docs/level-2.md 5; the Groom, Dec 25: “jump over objects swept at us”). Rules, with no three.js: order.js
// says when, pews.js steps them, js/congregation.js draws them, scripts/test-chapel.mjs checks them.
//
//   sweep  the five pews down one side of the church line up end to end along the wall, tip over on their backs, guests and all, and go straight
//          across to the other side. Later on, they come back, and back again. Wherever in the church it'll go through most of you (the Groom, Dec 25: round
//          the back of her was somewhere she never swept), and it looks again each time it turns round. What's in the way, they go up and over: her too
//   pipes  the organ's, off the wall behind her and rolling down the church to the doors, one lot after another
//
// Jump, or it has your legs. Any pew that's stood in the way hops over it too, just before it gets to you. Her guests don't.
//
// The state, on c.pews (P): sweep, { side, t, v, laps, z (the middle of it), hold, hit, cut, back (it's just come back) }; her, where she is; pipes, { t, v, rows, hold, hit }. hold: Grace is still telling you what to do;
// cut: she's let go of them, [when, how far across]

import { damageHotdog } from './horde.js';
import { BELLY, BRIDE as K, UP } from './level2.js';
import { HEAPS } from './fling.js';
import { CHURCH, halfOf, planOf } from './pewplan.js';

// All Claude's numbers, NOT approved. (Four of a thing: by how hard it's got, hardOf in bride.js)
export const SWEEP = {
  v: [7, 9, 10, 11.5], laps: [1, 1, 2, 3], // m/s; there, or there and back (the Groom's, for the third stage), or and there again
  line: 1.3, turn: 0.9, home: 1.1, // s to line up; at the far side, before it comes back; and to go back where they belong
  in: 0.9, apart: 4.45, half: 11.4, z: [-274.3, -250], aim: 14, shut: 0.55, // m off the wall it starts; from one of them to the next; half of how much of the church that is; where the middle of it can be; m/s it moves over to get you, and how far through lining up it stops
  dmg: 24, clear: 0.5, reach: 0.6, // m off the floor you've got to be; m either side of its middle that gets you
};
export const PIPES = {
  v: [8.5, 9, 9.5, 11], rows: [1, 2, 2, 3], apart: 1.25, up: 1.4, // m/s; how many lots; s between them; s off the wall and down in front of her
  z0: -262.6, z1: -237.3, x: [4, 13.5, 23], long: 9.2, r: 0.32,
  dmg: 20, clear: 0.42, reach: 0.5,
};
const HOP = { high: 1.5, from: 3.2, over: 0.7 }; // m; how near it is as they start to go up, and are right up
const clamp = (v) => Math.max(0, Math.min(1, v));
export const soft = (v) => v * v * (3 - 2 * v);
const WIDE = CHURCH.x1 - CHURCH.x0 - 2 * SWEEP.in; // m from one side to the other

export const startSweep = (hard, side, hold = false, z = SWEEP.z[1]) => ({ side, z, t: 0, v: SWEEP.v[hard], laps: SWEEP.laps[hard], hold, hit: Array.from({ length: SWEEP.laps[hard] }, () => new Set()) });
export const startPipes = (hard, hold = false) => ({ t: 0, v: PIPES.v[hard], rows: PIPES.rows[hard], hold, hit: Array.from({ length: PIPES.rows[hard] }, () => new Set()) });

// Where a sweep's got to: { ph: line, go, turn, home, done; k: how far through that; x; dir: which way it's going; lap }
export function sweepAt(S) {
  const [from, dir] = S.side ? [CHURCH.x1 - SWEEP.in, -1] : [CHURCH.x0 + SWEEP.in, 1];
  const to = from + dir * WIDE;
  const long = WIDE / S.v;
  let t = S.t;
  if (S.cut) return { ph: t - S.cut[0] < SWEEP.home ? 'home' : 'done', k: clamp((t - S.cut[0]) / SWEEP.home), x: S.cut[1], dir, lap: 0 };
  if (t < SWEEP.line) return { ph: 'line', k: t / SWEEP.line, x: from, dir, lap: 0 };
  t -= SWEEP.line;
  if (t < long) return { ph: 'go', k: t / long, x: from + dir * S.v * t, dir, lap: 0 };
  t -= long;
  // (there; and back; and there)
  for (let lap = 1; lap < S.laps; lap++) {
    const [a, d] = lap % 2 ? [to, -dir] : [from, dir];
    if (t < SWEEP.turn) return { ph: 'turn', k: t / SWEEP.turn, x: a, dir: -d, lap: lap - 1 };
    t -= SWEEP.turn;
    if (t < long) return { ph: 'go', k: t / long, x: a + d * S.v * t, dir: d, lap };
    t -= long;
  }
  const odd = S.laps % 2;
  return { ph: t < SWEEP.home ? 'home' : 'done', k: clamp(t / SWEEP.home), x: odd ? to : from, dir: odd ? dir : -dir, lap: S.laps - 1 };
}
// Where the middle of it wants to be, to go through as many of you as it can. (If that's past her, then with one of them dead in line with her, so it's
// only the one that has to go over her)
export function aimAt(w, P) {
  const who = [...w.players.values()].filter(about).map((p) => p.m.z);
  const now = P.sweep?.z ?? SWEEP.z[1];
  if (!who.length) return now;
  const mid = who.reduce((a, b) => a + b) / who.length;
  let best = null;
  const see = (z, neat) => {
    const near = Math.abs(z - P.her[1]) < SWEEP.half + 2;
    const s = who.filter((q) => Math.abs(q - z) < SWEEP.half - 0.4).length - (near && !neat ? 0.3 : 0) - 0.01 * Math.abs(z - mid) - 0.01 * Math.abs(z - now);
    if (z >= SWEEP.z[0] && z <= SWEEP.z[1] && (!best || s > best[0])) best = [s, z];
  };
  for (let z = SWEEP.z[0]; z <= SWEEP.z[1]; z += 0.5) see(z, false);
  see(SWEEP.z[1], false);
  for (let n = -3; n < 5; n++) see(P.her[1] + n * SWEEP.apart, true);
  return best[1];
}
// How far up one of them is as it goes by, its middle at x, z: over her, and the altar, and the presents down the walls. [x, z, m from its middle that's solid (x, z), how far
// up, m it takes to get there]
const LUMPS = [[K.home.x, K.altar - 1, 1.7, 0.5, 1.6, 2.2], ...HEAPS.map(([, x, z]) => [x, z, 0.6, 0.5, 2.1, 1.8])];
const HER = [1.6, 1.3, 9.6, 4.6];
const over = (P, x, z) => {
  const up = (a, b, rx, rz, high, run) => (Math.abs(z - b) < 2.2 + rz ? high * soft(clamp((rx + run - Math.abs(x - a)) / run)) : 0);
  return Math.max(up(...P.her, ...HER), ...LUMPS.map((o) => up(...o)));
};
const LOW = 0.35; // (m up: any higher, and it goes over your head)
const lineZ = (S, n) => S.z + (n - 2) * SWEEP.apart;
// Would it go through somebody at x, z, or over them, or nowhere near?
const through = (P, x, z) => Math.abs(z - P.sweep.z) < SWEEP.half && over(P, x, lineZ(P.sweep, Math.max(0, Math.min(4, Math.round((z - P.sweep.z) / SWEEP.apart) + 2)))) < LOW;
// Where row n of the pipes is (z), or null: on its way (k: how far, 0 to 1), or gone
export function pipesAt(G, n) {
  const t = G.t - PIPES.up - n * PIPES.apart;
  if (t < 0) return { ph: 'up', k: clamp(1 + t / PIPES.up), z: PIPES.z0 };
  const z = PIPES.z0 + G.v * t;
  return { ph: z < PIPES.z1 ? 'go' : 'gone', k: clamp((z - PIPES.z0) / (PIPES.z1 - PIPES.z0)), z: Math.min(z, PIPES.z1) };
}
export const pipesOver = (G) => pipesAt(G, G.rows - 1).ph === 'gone';

// Is pew k off with the rest of its side? (And which of the five it is, in the line: nearest her first)
export const swept = (P, k) => Boolean(P.sweep) && Math.floor(k / 5) === P.sweep.side && sweepAt(P.sweep).ph !== 'done';
export const placeInLine = (P, k) => {
  const plan = planOf(P.lay);
  const side = Math.floor(k / 5) * 5;
  let n = 0;
  for (let q = side; q < side + 5; q++) if (plan[q][1] < plan[k][1] || (plan[q][1] === plan[k][1] && q < k)) n++;
  return n;
};
// Where one of those is: o (pews.js poseOf) has where it belongs in it, and comes back with where it's got to
export function sweptBy(P, k, o) {
  const a = sweepAt(P.sweep);
  const [x, z] = [a.x, lineZ(P.sweep, placeInLine(P, k))];
  const high = over(P, a.x, z);
  // (on its back, feet first)
  const facing = (dir) => (dir > 0 ? -Math.PI / 2 : Math.PI / 2);
  const round = (from, to, e) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * e;
  if (a.ph === 'line' || a.ph === 'home') {
    const u = a.ph === 'line' ? a.k : 1 - a.k; // (0 where it belongs, 1 in the line)
    const e = soft(clamp(u / 0.75));
    const yaw = facing(a.ph === 'line' ? a.dir : a.dir);
    o.y = 2.3 * Math.sin(Math.PI * Math.min(1, u / 0.98)) ** 0.8 + high * e;
    o.tip = (Math.PI / 2) * soft(clamp((u - 0.45) / 0.45));
    o.yaw = round(o.yaw, yaw, e);
    [o.x, o.z] = [o.x + (x - o.x) * e, o.z + (z - o.z) * e];
    return o;
  }
  Object.assign(o, { x, z, tip: Math.PI / 2, yaw: facing(a.dir), y: high });
  // (round it comes, to go back)
  if (a.ph === 'turn') (o.yaw = facing(a.dir) + Math.PI * soft(a.k)), (o.y = high + 1.1 * Math.sin(Math.PI * a.k));
  return o;
}
// How far up a pew that's stood there is, with one of these going under it: x, z, its half widths
export function hopOf(P, k) {
  if (!P.sweep && !P.pipes) return 0;
  const [x, z, turn] = planOf(P.lay)[k];
  const [hx, hz] = halfOf(turn);
  const up = (off, half) => soft(clamp((HOP.from - Math.max(0, Math.abs(off) - half)) / (HOP.from - HOP.over)));
  let high = 0;
  if (P.sweep) {
    const a = sweepAt(P.sweep);
    if (a.ph === 'go' && z + hz > P.sweep.z - SWEEP.half && z - hz < P.sweep.z + SWEEP.half) high = up(a.x - x, hx);
  }
  if (P.pipes && z + hz > PIPES.z0) for (let n = 0; n < P.pipes.rows; n++) {
    const a = pipesAt(P.pipes, n);
    if (a.ph === 'go') high = Math.max(high, up(a.z - z, hz));
  }
  return high * HOP.high;
}

// Off your feet: [vx, vz] is which way
export function shove(p, vx, vz, vy = 4) {
  if (!p.c.down) Object.assign(p.m, { vx, vz, vy, g: 0 });
}
export const about = (p) => !p.c.down && !p.inside && p.m.z > BELLY.near;

// One tick of whichever's going
export function stepSweeps(w, P, dt) {
  const h = w.horde;
  // (whatever's between where it was and where it is)
  const legs = (hit, along, was, now, ok, { dmg, clear, reach }, dir) => {
    const [lo, hi] = [Math.min(was, now) - reach, Math.max(was, now) + reach];
    for (const p of w.players.values()) {
      if (!about(p) || hit.has(p.id) || p.m[along] < lo || p.m[along] > hi || !ok(p.m.x, p.m.z) || p.m.y > UP + clear) continue;
      hit.add(p.id);
      const v = 7.5 * dir;
      if (w.hurt(p, dmg, p.m.x - (along === 'x' ? dir : 0), p.m.z - (along === 'z' ? dir : 0), true)) shove(p, along === 'x' ? v : 0, along === 'z' ? v : 0);
    }
    for (let i = 0; i < h.used; i++) {
      if (!h.on[i] || hit.has('h' + h.id[i]) || h[along][i] < lo || h[along][i] > hi || h.y[i] > UP + clear || !ok(h.x[i], h.z[i])) continue;
      hit.add('h' + h.id[i]);
      damageHotdog(h, i, 150, h.x[i] - (along === 'x' ? dir : 0), h.z[i] - (along === 'z' ? dir : 0), 1, 4, w.events, null, 'boom', w.time);
    }
  };
  const S = P.sweep;
  if (S) {
    const was = sweepAt(S);
    S.t = S.hold ? Math.min(S.t + dt, SWEEP.line - 0.05) : S.t + dt;
    const now = sweepAt(S);
    // (moving over to get as many of you as it can: up to a moment before it sets off, so you can see where)
    if (!S.cut && (now.ph === 'line' || now.ph === 'turn') && (S.hold || now.k < SWEEP.shut)) S.z += Math.max(-SWEEP.aim * dt, Math.min(SWEEP.aim * dt, aimAt(w, P) - S.z));
    S.back = now.ph === 'go' && now.lap === 1 && now.k < 0.3;
    if (now.ph === 'go') {
      if (was.ph !== 'go') w.events.push({ k: 'sweepgo', x: now.x, y: UP, z: S.z });
      legs(S.hit[now.lap], 'x', was.ph === 'go' ? was.x : now.x, now.x, (x, z) => through(P, x, z), SWEEP, now.dir);
    } else if (was.ph === 'go') w.events.push({ k: 'sweepend', x: now.x, y: UP, z: S.z });
    if (now.ph === 'done') P.sweep = null;
  }
  const G = P.pipes;
  if (G) {
    const was = Array.from({ length: G.rows }, (_, n) => pipesAt(G, n));
    G.t = G.hold ? Math.min(G.t + dt, PIPES.up - 0.05) : G.t + dt;
    was.forEach((a, n) => {
      const b = pipesAt(G, n);
      if (b.ph === 'go') {
        if (a.ph === 'up') w.events.push({ k: 'pipedown', x: 13.5, y: UP, z: b.z });
        legs(G.hit[n], 'z', a.z, b.z, () => true, PIPES, 1);
      } else if (a.ph === 'go') w.events.push({ k: 'pipecrash', x: 13.5, y: UP, z: b.z });
    });
    if (pipesOver(G)) P.pipes = null;
  }
}
// S till one of these gets to m, if it's coming (or null): for the bots, and for the warning on your screen. from: which way it's coming from, [x, z]
export function legsIn(P, m) {
  let best = null;
  const see = (s, from) => s > -0.05 && (!best || s < best.s) && (best = { s, from });
  if (P.sweep) {
    const a = sweepAt(P.sweep);
    if (through(P, m.x, m.z)) {
      if (a.ph === 'go') see(((m.x - a.x) * a.dir) / P.sweep.v, [m.x - a.dir, m.z]);
      else if (a.ph === 'line') see(SWEEP.line * (1 - a.k) + ((m.x - a.x) * a.dir) / P.sweep.v, [m.x - a.dir, m.z]);
      else if (a.ph === 'turn') see(SWEEP.turn * (1 - a.k) + ((a.x - m.x) * a.dir) / P.sweep.v, [m.x + a.dir, m.z]);
    }
  }
  if (P.pipes) for (let n = 0; n < P.pipes.rows; n++) {
    const t = PIPES.up + n * PIPES.apart + (m.z - PIPES.z0) / P.pipes.v - P.pipes.t;
    if (m.z > PIPES.z0 && pipesAt(P.pipes, n).ph !== 'gone') see(t, [m.x, m.z - 1]);
  }
  return best;
}
