// The pews in the bride's church, and everybody sat in them (docs/level-2.md 5; the Groom, Dec 25: “the enemies and pews on the side stay
// there and don't do anything”). Rules, with no three.js: bride.js steps them, js/congregation.js draws them, scripts/test-chapel.mjs checks
// them. Where they stand is js/pewplan.js.
//
//   the seating plan  every cable you melt, the magnet kicks: all twenty go up in the air, and come down somewhere else. So it's never the same room
//                     twice. There's a mark on the floor where each is going to land. You can hold on to any of them, or get up on one
//   the congregation  it's sat in them, waiting. A pew at a time, whoever's nearest you gets up, and they're who you fight. Hit one that's sat down, and
//                     it's up there and then, and so's everybody next to it
//   sweeps, pipes     sweeps.js
//
// The state, c.pews (P): lay, how many times they've been laid out (0: the wedding's); t, s since they last went up; hard, how hard it was by then
// (it's who's sat in them); smashed, she's been through the middle of them (at the wedding); seats, who's still sat down: a bit for each of a pew's three; rise, who's
// on their way up: [{ k, j, t }]; swung, how many swings each of you'd had, last time anybody looked; set, which have landed; todo, bits of floor for nav.js to look at again, one a tick

import { BRIDE as K, UP } from './level2.js';
import { FENCE, FORT, PEW, PEWS, ROWS_MOST, STAND, fence, halfOf, nameOf, planOf, stand, wallsOf } from './pewplan.js';
import { INTERN, PEER, PSYCHO, RAT, ROBOT, damageHotdog, inCone, spawnHotdog } from './horde.js';
import { rayWall, solidAt } from './geo.js';
import { regate } from './nav.js';
import { about, hopOf, shove, soft, stepSweeps, swept, sweptBy } from './sweeps.js';

// All Claude's numbers, NOT approved
export const AIR = { up: 0.04, first: 1.55, each: 0.075, high: 4.4, dmg: 18, r: 0.25 }; // s between one going up and the next; s till the first's down, and between them; m up; what one does if it lands on you, and how near
export const RISE = 0.8; // s it takes one of them to get up
const clamp = (v) => Math.max(0, Math.min(1, v));
export const liftsAt = (k) => AIR.up * ((k * 7) % PEWS);
export const landsAt = (k) => AIR.first + AIR.each * ((k * 13 + 5) % PEWS);
export const LAID = AIR.first + AIR.each * PEWS;
// (the barricades take their time: you've got to be on the right side of them. s of its clock, a second)
export const paceOf = (lay) => (lay >= FORT ? 0.5 : 1);
export const walled = (P) => P.lay >= FORT;

// --- Who's sat where ------------------------------------------------------------------------
// (the same on everybody's machine, out of numbers they've all got)
const roll = (n) => {
  let t = Math.imul(n + 0x6d2b79f5, 0x2c1b3c6d) >>> 0;
  t = Math.imul(t ^ (t >>> 15), 0x297a2d39) >>> 0;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const WHO = [INTERN, RAT, PSYCHO, PEER, ROBOT];
// Seat j of pew k: { kind, fit }, or null if nobody took it. (fit: nobody out here's in costume, once the fight's on. That's only who's inside her: it'd put you wrong)
export function guestOf(lay, hard, k, j) {
  const n = lay * 97 + k * 3 + j;
  if (roll(n) < 0.14) return null;
  const of = K.wave[hard].of;
  let u = roll(n + 5000) * of.reduce((a, b) => a + b);
  const kind = WHO[of.findIndex((v) => (u -= v) < 0)] ?? INTERN;
  // (one that big wants the pew to itself)
  if (kind === ROBOT && j !== 1) return { kind: INTERN, fit: 0 };
  return { kind, fit: 0 };
}
const full = (lay, hard, k) => [0, 1, 2].reduce((a, j) => a | (guestOf(lay, hard, k, j) ? 1 << j : 0), 0);

// lay: which plan to start with (0: the wedding's; or straight into the fight, everybody down and seated)
export function newPews(lay, hard) {
  for (let n = 0; n < ROWS_MOST; n++) if (STAND.on[PEWS + n]) fence(n, 0);
  const P = { lay, from: Math.max(0, lay - 1), turns: lay, t: 99, hard, smashed: false, seats: new Uint8Array(PEWS).map((_, k) => full(lay, hard, k)), rise: [], swung: new Map(), set: new Uint8Array(PEWS).fill(1), todo: [], sweep: null, pipes: null, her: [K.home.x, K.home.z] };
  planOf(lay).forEach((at, k) => {
    if (STAND.box[k]) P.todo.push(rect(k));
    stand(k, 1, at);
    if (STAND.box[k]) P.todo.push(rect(k));
  });
  return P;
}
const rect = (k) => ({ min: { ...STAND.box[k].min }, max: { ...STAND.box[k].max } });

// --- Where a pew is, just now -----------------------------------------------------------------
// o: x, z; y (m off the floor); yaw; tip (rad over on its back); roll. fly: it's in the air, on its way to a new place
export function poseOf(P, k, o = {}) {
  const [x, z, turn] = planOf(P.lay)[k];
  Object.assign(o, { x, z, y: 0, yaw: (turn * Math.PI) / 2, tip: 0, roll: 0, fly: false });
  if (P.lay && P.t < landsAt(k)) {
    const [x0, z0, t0] = planOf(P.from)[k];
    const u = clamp((P.t - liftsAt(k)) / (landsAt(k) - liftsAt(k)));
    const e = soft(clamp(u / 0.72)); // (over it first, and then straight down)
    const wide = 2.6 * Math.sin(Math.PI * e);
    const high = AIR.high + 0.45 * (k % 4);
    const from = (t0 * Math.PI) / 2;
    const round = Math.atan2(Math.sin(o.yaw - from), Math.cos(o.yaw - from)) + (k % 2 ? 1 : -1) * Math.PI * 2;
    o.x = x0 + (x - x0) * e + wide * Math.cos(k * 2.4);
    o.z = z0 + (z - z0) * e + wide * Math.sin(k * 2.4);
    o.y = high * (u < 0.3 ? soft(u / 0.3) : u < 0.76 ? 1 + 0.05 * Math.sin(u * 19 + k) : 1 - ((u - 0.76) / 0.24) ** 2);
    o.yaw = from + round * e;
    o.roll = 0.35 * Math.sin(Math.PI * e) * Math.sin(k * 1.7 + u * 7);
    o.fly = true;
    return o;
  }
  if (swept(P, k)) return sweptBy(P, k, o);
  o.y = hopOf(P, k);
  o.tip = o.y * 0.12;
  return o;
}
// On the floor where it's meant to be, and solid?
export const settled = (P, k) => !(P.smashed && k >= 10) && (!P.lay || P.t >= landsAt(k)) && !swept(P, k) && hopOf(P, k) < 0.12;
// Somebody sat on it: [x, y, z] of the seat's middle, m up (from where the pew stands) and m forward of the back
export function seatOf(o, j, up, on) {
  const u = on * Math.cos(o.tip) - up * Math.sin(o.tip) + 0.575 * Math.sin(o.tip);
  const y = on * Math.sin(o.tip) + up * Math.cos(o.tip) + 0.36 * Math.sin(o.tip);
  const [s, c, a] = [Math.sin(o.yaw), Math.cos(o.yaw), PEW.seats[j]];
  return [o.x + a * c - u * s, o.y + y + a * Math.sin(o.roll), o.z - a * s - u * c];
}

// --- What happens -----------------------------------------------------------------------------
// Everybody up, and sat somewhere else. (fort: or across the church, in the way: pewplan.js fortOf)
export function reseat(w, c, hard, fort = 0) {
  const P = c.pews;
  P.todo = [...Array(PEWS + ROWS_MOST).keys()].filter((k) => STAND.on[k]).map(rect);
  STAND.on.fill(0);
  if (!fort) P.turns++;
  Object.assign(P, { from: P.lay, lay: fort || P.turns, t: 0, hard, smashed: false, rise: [], sweep: null, pipes: null });
  P.set.fill(0);
  for (let k = 0; k < PEWS; k++) P.seats[k] = full(P.lay, hard, k);
  w.events.push({ k: 'pewsup', x: c.b.x, y: UP + 3, z: c.b.z + 10 });
}
// Pew k's come down: on anybody who didn't look up
function land(w, P, k) {
  const [x, z, turn] = planOf(P.lay)[k];
  const [hx, hz] = halfOf(turn);
  const on = (m) => Math.abs(m.x - x) < hx + AIR.r && Math.abs(m.z - z) < hz + AIR.r;
  for (const p of w.players.values()) {
    if (!about(p) || !on(p.m)) continue;
    // (out from under it, the short way)
    const [dx, dz] = hx < hz ? [Math.sign(p.m.x - x) || 1, 0] : [0, Math.sign(p.m.z - z) || 1];
    if (dx) p.m.x = x + dx * (hx + 0.45);
    else p.m.z = z + dz * (hz + 0.45);
    if (p.m.y < UP + 1.4 && w.hurt(p, AIR.dmg, x, z, true)) shove(p, dx * 6, dz * 6, 3);
  }
  const h = w.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.y[i] < UP + 1.4 && on({ x: h.x[i], z: h.z[i] })) damageHotdog(h, i, 200, x, z, 1, 2, w.events, null, 'boom', w.time);
  w.events.push({ k: 'pewland', n: k, x, y: UP, z });
}
export function stepPews(w, c, dt) {
  const P = c.pews;
  P.t += dt * paceOf(P.lay);
  P.her = [c.b.x, c.b.z];
  // (as the first of them land. The first time, it's her name that's up)
  if (P.lay > 1 && P.t >= AIR.first && P.t - dt * paceOf(P.lay) < AIR.first) w.events.push({ k: 'title', text: nameOf(P.lay) });
  stepSweeps(w, P, dt);
  const plan = planOf(P.lay);
  for (let k = 0; k < PEWS; k++) {
    const on = settled(P, k);
    if (on === Boolean(STAND.on[k])) continue;
    if (!on) { STAND.on[k] = 0; continue; }
    stand(k, 1, plan[k]);
    if (P.set[k]) continue; // (only hopped, or been across and back)
    P.set[k] = 1;
    land(w, P, k);
    if (STAND.box[k]) P.todo.push(rect(k));
  }
  // (every one of them down? Then nobody's getting past)
  if (walled(P) && P.t >= LAID) wallsOf(P.lay).forEach(([z, x0, x1], n) => {
    if (STAND.on[PEWS + n]) return;
    fence(n, 1, [z, x0, x1]);
    P.todo.push(rect(PEWS + n));
    for (const p of w.players.values()) if (about(p) && p.m.x > x0 - 0.36 && p.m.x < x1 + 0.36 && Math.abs(p.m.z - z) < FENCE.deep / 2 + 0.36) p.m.z = z + (p.m.z < z ? -1 : 1) * (FENCE.deep / 2 + 0.42), (p.m.vz = 0), (p.m.y = Math.min(p.m.y, UP + 0.1));
    if (n < 2) w.events.push({ k: 'fence', x: c.b.x, y: UP + 2, z });
  });
  const b = P.todo.shift();
  if (b) regate(b);
  provoke(w, P);
  // and whoever's getting up
  for (const r of [...P.rise]) {
    if ((r.t += dt) < RISE) continue;
    P.rise.splice(P.rise.indexOf(r), 1);
    const o = poseOf(P, r.k);
    const { kind } = guestOf(P.lay, P.hard, r.k, r.j) ?? { kind: INTERN };
    const near = [...w.players.values()].filter(about);
    // (off the front of it or over the back, whichever's nearer somebody)
    const far = ([x, , z]) => (solidAt(x, UP + 0.5, z) ? 50 : 0) + Math.min(99, ...near.map((p) => Math.hypot(p.m.x - x, p.m.z - z)));
    const [x, , z] = [seatOf(o, r.j, 0, 1), seatOf(o, r.j, 0, -1)].sort((a, b) => far(a) - far(b))[0];
    spawnHotdog(w.horde, kind, { kind: 'drop', x, y: UP, z, from: 0.9, spread: 0 }, true, w.rand);
  }
}
// Hit one of them while it's sat there, and up it gets, in time for the rest of your swing; and so does everybody next to it. (Only if you meant to: not if
// there's something on its feet in the way. And bots never do)
function provoke(w, P) {
  for (const p of w.players.values()) {
    const { c, m } = p;
    const was = P.swung.get(p.id);
    P.swung.set(p.id, c.swings);
    if (was === undefined || was === c.swings || p.bot || !c.act || !about(p)) continue;
    const [far, wide] = c.role === 'photo' || c.role === 'flower' ? [16, 0.05] : [2.6, 0.7];
    if (inCone(w.horde, m.x, m.y, m.z, m.yaw, far, wide, 1).length) continue;
    let best = null;
    for (let k = 0; k < PEWS; k++) {
      if (!P.seats[k] || !settled(P, k)) continue;
      const o = poseOf(P, k);
      for (let j = 0; j < 3; j++) {
        if (!(P.seats[k] & (1 << j))) continue;
        const [x, , z] = seatOf(o, j, 0, 0);
        const [dx, dz] = [x - m.x, z - m.z];
        const r = Math.hypot(dx, dz);
        const off = Math.acos(Math.max(-1, Math.min(1, (-dx * Math.sin(m.yaw) - dz * Math.cos(m.yaw)) / (r || 1))));
        if (r > far || off > wide + Math.atan2(0.4, r) || (best && r > best.r) || rayWall(m.x, m.y + 1.6, m.z, dx, 0, dz, r) < r - 0.3) continue;
        // (on your side of the pew)
        const [f, b] = [seatOf(o, j, 0, 0.95), seatOf(o, j, 0, -0.95)];
        best = { r, k, j, at: Math.hypot(f[0] - m.x, f[2] - m.z) < Math.hypot(b[0] - m.x, b[2] - m.z) ? f : b };
      }
    }
    if (!best) continue;
    const { k, j, at } = best;
    P.seats[k] &= ~(1 << j);
    spawnHotdog(w.horde, guestOf(P.lay, P.hard, k, j)?.kind ?? INTERN, { kind: 'walk', x: at[0], y: UP, z: at[2], spread: 0, yaw: Math.atan2(at[0] - m.x, at[2] - m.z) }, true, w.rand);
    for (let q = 0; q < 3; q++) if (P.seats[k] & (1 << q)) (P.seats[k] &= ~(1 << q)), P.rise.push({ k, j: q, t: RISE - 0.4 - 0.12 * q });
    w.events.push({ k: 'getup', x: at[0], y: UP, z: at[2] });
  }
}
// The magnet's on, and nobody stays sat down (the Groom, Dec 25: all of them, no exceptions). Half of them lose their grip, one after another, and go in her
// mouth; the rest hang on to the pew till it stops. t: s it's been on; blow: s till it has everybody off their feet
export function tear(w, c, t, blow) {
  const P = c.pews;
  if (!c.weak) {
    if (t < 0.4 * blow || P.t < LAID) return;
    const all = [];
    for (let k = 0; k < PEWS; k++) for (let j = 0; j < 3; j++) if (P.seats[k] & (1 << j) && (guestOf(P.lay, P.hard, k, j)?.kind === RAT || w.rand() < 0.5)) all.push([w.rand(), k, j]);
    c.weak = all.sort((a, b) => a[0] - b[0]).map(([, k, j], n) => [t + ((blow + 3 - t) * n) / all.length, k, j]);
  }
  while (c.weak.length && t >= c.weak[0][0]) {
    const [, k, j] = c.weak.shift();
    if (!(P.seats[k] & (1 << j))) continue;
    P.seats[k] &= ~(1 << j);
    const [x, y, z] = seatOf(poseOf(P, k), j, 1, 0);
    w.events.push({ k: 'torn', x, y: UP + y, z });
  }
}
// The next pew gets up: whoever's nearest one of you, and no more of them than there's room for. Says if anybody did
export function getUp(w, c, room) {
  const P = c.pews;
  if (P.t < LAID + 0.3 || room <= 0) return false;
  const all = [...w.players.values()].filter(about);
  const best = [];
  for (let k = 0; k < PEWS; k++) {
    if (!P.seats[k] || !settled(P, k) || hopOf(P, k)) continue;
    const [x, z] = planOf(P.lay)[k];
    const r = Math.min(99, ...all.map((p) => Math.hypot(p.m.x - x, p.m.z - z)));
    best.push([(r < 4 ? 20 : r) + w.rand() * 6, k]); // (not right on top of you)
  }
  if (!best.length) return false;
  const k = best.sort((a, b) => a[0] - b[0])[0][1];
  let n = 0;
  for (let j = 0; j < 3 && n < room; j++) {
    if (!(P.seats[k] & (1 << j))) continue;
    P.seats[k] &= ~(1 << j);
    P.rise.push({ k, j, t: -0.24 * n++ });
  }
  const [x, z] = planOf(P.lay)[k];
  w.events.push({ k: 'getup', x, y: UP, z });
  return true;
}

// --- Holding on -------------------------------------------------------------------------------
// The spot beside a pew nearest to m, to hold on to it from: [x, z]. taken: ones somebody's in already (the bots: all at one end of one pew, they'd
// jostle each other off it)
export function grip(m, taken = []) {
  let best = null;
  const free = (x, z) => !taken.some((o) => o && Math.hypot(o[0] - x, o[1] - z) < 0.95) && !solidAt(x, UP + 0.5, z);
  for (let k = 0; k < PEWS; k++) {
    const b = STAND.on[k] && STAND.box[k];
    if (!b) continue;
    const wide = b.max.x - b.min.x > b.max.z - b.min.z;
    const [lo, hi, at] = wide ? [b.min.x + 0.5, b.max.x - 0.5, m.x] : [b.min.z + 0.5, b.max.z - 0.5, m.z];
    for (const s of [-1, 1]) for (const step of [0, 1, -1, 2, -2]) {
      const a = Math.max(lo, Math.min(hi, at)) + step;
      if (a < lo - 1e-6 || a > hi + 1e-6) continue;
      const [x, z] = wide ? [a, (s < 0 ? b.min.z : b.max.z) + s * 0.45] : [(s < 0 ? b.min.x : b.max.x) + s * 0.45, a];
      const r = Math.hypot(m.x - x, m.z - z);
      if ((!best || r < best[2]) && free(x, z)) best = [x, z, r];
    }
  }
  return best;
}
// Is m close enough to hold on to one? r: how close
export const pewBy = (m, r) => STAND.box.some((b, k) => STAND.on[k] && Math.hypot(m.x - Math.max(b.min.x, Math.min(b.max.x, m.x)), m.z - Math.max(b.min.z, Math.min(b.max.z, m.z))) < r);

// --- For everyone's screens ---------------------------------------------------------------------
// [lay, t, hard, smashed, who's sat (a digit a pew), who's getting up (seat, t, …), and how they were laid out before]; sw: a sweep [side, t, v, laps, held up, the middle of it]; pp: the pipes [t, v, rows, held up]
export function packPews(P) {
  const r = (v) => Math.round(v * 100) / 100;
  return {
    pw: [P.lay, r(Math.min(9, P.t)), P.hard, P.smashed ? 1 : 0, P.seats.join(''), P.rise.flatMap((q) => [q.k * 3 + q.j, r(q.t)]), P.from],
    ...(P.sweep ? { sw: [P.sweep.side, r(P.sweep.t), P.sweep.v, P.sweep.laps, P.sweep.hold ? 1 : 0, r(P.sweep.z), ...(P.sweep.cut ?? []).map(r)] } : {}),
    ...(P.pipes ? { pp: [r(P.pipes.t), P.pipes.v, P.pipes.rows, P.pipes.hold ? 1 : 0] } : {}),
  };
}
export function unpackPews({ pw, sw, pp, b }) {
  const [lay, t, hard, smashed, seats, up, from] = pw;
  return {
    lay, from, t, hard, smashed: Boolean(smashed), seats: Uint8Array.from(seats, Number), rise: Array.from({ length: up.length / 2 }, (_, n) => ({ k: Math.floor(up[n * 2] / 3), j: up[n * 2] % 3, t: up[n * 2 + 1] })),
    sweep: sw ? { side: sw[0], t: sw[1], v: sw[2], laps: sw[3], hold: Boolean(sw[4]), z: sw[5], cut: sw.length > 6 ? [sw[6], sw[7]] : null } : null, her: b ?? [K.home.x, K.home.z], pipes: pp ? { t: pp[0], v: pp[1], rows: pp[2], hold: Boolean(pp[3]) } : null,
  };
}
// Somebody else is hosting: the same ones solid here, so you bump into what they say you bump into
export function followPews(br) {
  if (!br?.pw) return;
  const P = unpackPews(br);
  planOf(P.lay).forEach((at, k) => stand(k, settled(P, k), at));
  const zs = P.t >= LAID ? wallsOf(P.lay) : [];
  for (let n = 0; n < ROWS_MOST; n++) fence(n, zs[n] !== undefined, zs[n]);
}
