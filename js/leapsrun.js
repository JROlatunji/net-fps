// Level 3's jumps, played (docs/level-3.md, "In the game"): the rules (leaps.js), by the shared movement (sim.js stepPlayer, so your own machine works it out too), and what only
// the host decides: handrails, falling, the portals, who's shooting, and the room at the end. No three.js: leapsview.js draws it.
// Falling costs you nothing but the way back from your last handrail. Nothing here can be hit, so nobody's special fills up, and nobody brings one in (the Groom, Dec 26).
import { leaps } from './leaps.js';

const BACK = 0.9; // s from falling to being back at your handrail
const DEN = 2.6; // s till the cult has you, through one of the wrong portals
const HURRY = 90; // s the room waits, once half of you are in it. Then whoever's left is brought along (Claude's, NOT approved)
const ALL_IN = 2; // s after the last one's in, till the door opens
const THROUGH = 6; // s from the first of you getting to the end of the corridor, till it's over
const SHOT = { every: 0.9, far: 62, v: 19, r: 0.95, push: 0.15, life: 4 };
const DID = [null, 'shoved', 'blown', 'stranded', 'portal'];

// One step of it. All of it's in the state, as plain numbers, so that it's the same on your own machine as on the host's. lp: 1, in here; T: the clock everything moves by; od: the last door's open;
// ju: you've pushed; fu: what's left in your jets; jh: holding jump; bu: they're lit; fl: they're holding you up; lo: tumbling; gr: s you can still jump for; ri: on the lift; ad: s stuck; sx, sz, sk: sliding, which way; wh, po: what's happened to you
export function stepLeap(state, input) {
  const J = leaps();
  const [sin, cos] = [Math.sin(input.yaw), Math.cos(input.yaw)];
  let [x, z] = state.h ? [0, 0] : [-sin * input.f + cos * input.s, -cos * input.f - sin * input.s];
  const l = Math.hypot(x, z);
  if (l > 0) (x /= l), (z /= l);
  const s = { p: [state.x, state.y, state.z], v: [state.vx, state.vy, state.vz], on: Boolean(state.g), ride: state.ri ?? 0, pushed: Boolean(state.ju), fuel: state.fu ?? J.P.fuel, held: Boolean(state.jh), lit: 0, floating: false, slip: state.sx || state.sz ? [state.sx, state.sz] : null, slick: Boolean(state.sk), lost: Boolean(state.lo), burn: Boolean(state.bu), adrift: state.ad ?? 0, grace: state.gr ?? 0 };
  const T = (state.T ?? 0) + input.dt;
  const what = input.dt > 0 ? J.step(s, { x, z, run: Boolean(input.sprint), jump: Boolean(input.jump) && !state.h }, T, input.dt, Boolean(state.od)) : null;
  return {
    ...state, x: s.p[0], y: s.p[1], z: s.p[2], vx: s.v[0], vy: s.v[1], vz: s.v[2], g: s.on ? 1 : 0, yaw: input.yaw, pitch: input.pitch, T,
    ri: s.ride ? 1 : 0, ju: s.pushed ? 1 : 0, fu: s.fuel, jh: s.held ? 1 : 0, bu: s.burn ? 1 : 0, fl: s.floating ? 1 : 0, lo: s.lost ? 1 : 0, gr: s.grace, ad: s.adrift, sx: s.slip?.[0] ?? 0, sz: s.slip?.[1] ?? 0, sk: s.slick ? 1 : 0, wh: Math.max(0, DID.indexOf(what)), po: what === 'portal' ? s.portal : -1,
  };
}

const at = ([x, y, z], yaw = 0, m = {}) => ({ x, y, z, vx: 0, vy: 0, vz: 0, g: 1, yaw, pitch: 0, k: 1, h: 0, lp: 1, T: m.T ?? 0, od: m.od ?? 0 });
const inRoom = (J, m) => m.y < -80 && m.x < J.DOOR.x0 && m.x > J.DOOR.x0 - 21;
const fresh = () => ({ rail: 0, out: 0, den: 0, falls: 0 });

export function enterLeaps(world, d) {
  const J = leaps();
  const way = Math.floor(world.rand() * J.PORTAL.length);
  // (how low you'd be in each stretch of it, if you were doing it right)
  const low = [];
  const run = J.run({ way });
  for (const g of run.segs) low[g.sec] = Math.min(low[g.sec] ?? 99, g.pos(0, g.t0)[1], g.pos(1, g.t1)[1]);
  d.lv = { way, low, half: -1, all: -1, open: 0, end: -1, shot: 0, bolts: [], begun: false };
  for (const p of world.players.values()) p.lv = fresh();
}

// Before each step of yours (sim.js applyInput): the clock, kept near everybody else's, and the door
export function readyLeap(world, p) {
  const { m } = p;
  if (!m.lp) Object.assign(m, { lp: 1, g: 0 });
  if (m.T === undefined || Math.abs(m.T - world.dir.t) > 0.12) m.T = world.dir.t;
  m.od = world.dir.lv?.open ?? 0;
  p.c.fizz = 0;
}

// And after it: what's happened to you
export function afterLeap(world, p) {
  const d = world.dir;
  if (d.stage !== 'leaps' || !d.lv || !p.m.wh) return;
  const J = leaps();
  const L = (p.lv ??= fresh());
  const { m } = p;
  const what = DID[m.wh];
  const tell = (what, more = {}) => world.events.push({ k: 'leap', p: p.id, what, ...more });
  if (what === 'stranded') return fall(world, p);
  if (what !== 'portal') {
    if (!(L.said > world.time)) tell(what);
    L.said = world.time + 0.6;
    return;
  }
  const o = J.PORTAL[m.po];
  if (m.po === d.lv.way) (p.m = at(J.BEHIND, -Math.PI / 2, m)), tell('right', { yaw: -Math.PI / 2 });
  else if (o.cult) (p.m = at(J.DEN, m.yaw, m)), (L.den = DEN), tell('den');
  else Object.assign(m, { vx: o.n[0] * 24, vy: 7, vz: o.n[1] * 24, g: 0, ju: 1, fu: 0, gr: 0 }), tell('wrong');
}

function fall(world, p) {
  const L = p.lv;
  if (L.out > 0) return;
  (L.out = BACK), (L.den = 0), L.falls++;
  world.events.push({ k: 'leap', p: p.id, what: 'fell' });
}

// Every tick, on the host
export function stepLeaps(world, d, dt, { over }) {
  const J = leaps();
  const V = d.lv;
  if (!V.begun) (V.begun = true), world.events.push({ k: 'leap', what: 'start', yaw: 0 });
  const all = [...world.players.values()];
  const real = all.filter((p) => !p.bot);
  const who = real.length ? real : all;
  for (const p of real) {
    const L = (p.lv ??= fresh());
    const { m } = p;
    if (L.out > 0) {
      if ((L.out -= dt) > 0) continue;
      const [x, y, z, yaw] = J.RAILS[L.rail];
      p.m = at([x, y, z], yaw, m);
      world.events.push({ k: 'leap', p: p.id, what: 'back', yaw });
      continue;
    }
    if (L.den > 0) {
      if ((L.den -= dt) <= 0) fall(world, p);
      continue;
    }
    if (m.g) for (let i = J.RAILS.length - 1; i > L.rail; i--) {
      const [x, y, z] = J.RAILS[i];
      if (Math.hypot(m.x - x, m.z - z) >= J.GRAB || Math.abs(m.y - y) >= 1) continue;
      L.rail = i;
      world.events.push({ k: 'leap', p: p.id, what: 'rail', sec: J.RAILS[i][4] });
      break;
    }
    const sec = J.RAILS[L.rail][4];
    if (m.y < Math.min(V.low[sec], V.low[sec + 1] ?? 99) - 14) fall(world, p);
  }
  all.filter((p) => p.bot).forEach((p, n) => guide(world, d, p, n, dt));
  shoot(world, d, dt, real);
  room(world, d, dt, all, who);
  // the end of the corridor: where the first of the three fights is going to be
  if (V.end < 0 && who.some(({ m }) => m.y < -80 && Math.hypot(m.x - J.GOAL[0], m.z - J.GOAL[2]) < 3)) V.end = THROUGH;
  if (V.end >= 0 && ((V.end -= dt) <= 0 || who.every(({ m }) => m.y < -80 && m.x > J.DOOR.x1 + 6))) over();
}

// Bots don't play it: each goes round it without a slip, a few seconds behind the last, so you can see the way. Then they wait for you
function guide(world, d, p, n, dt) {
  const J = leaps();
  const V = d.lv;
  const L = (p.lv ??= fresh());
  if (!L.run) {
    if (V.laid === world.time) return; // (one a tick)
    V.laid = world.time;
    L.run = J.run({ way: V.way, delay: d.t + 2 + 2.4 * n });
    const wait = L.run.segs.findIndex((g) => g.sec === 11 && g.kind === 'wait' && g.t1 - g.t0 > 6);
    (L.till = L.run.segs[wait].t0), (L.on = L.run.segs[wait].t1);
    if (d.t > 5) L.q = L.till; // (turned up late: straight to the room)
  }
  // (its own clock's the one everything moves by, till it's in the room)
  const was = L.q ?? d.t;
  let q = L.q === undefined ? d.t : L.q + (V.open ? dt : 0);
  if (L.q === undefined && q >= L.till) L.q = q = L.till;
  if (V.open && L.q !== undefined && q < L.on) L.q = q = L.on + 0.4 * n;
  if (L.q !== undefined) L.q = q;
  const inside = L.q !== undefined && !V.open;
  const [x, y, z] = inside ? J.PADS[(n + 1) % J.PADS.length] : J.where(L.run, q).p;
  const next = inside ? null : J.where(L.run, q + 0.1).p;
  const { m } = p;
  const go = q > was || L.q === undefined;
  const k = 1 / Math.max(dt, 1e-3);
  const far = Math.hypot(x - m.x, z - m.z) > 3; // (through a portal)
  const [vx, vz] = far || !go ? [0, 0] : [(x - m.x) * k, (z - m.z) * k];
  const yaw = next && Math.hypot(next[0] - x, next[2] - z) > 0.05 ? Math.atan2(x - next[0], z - next[2]) : m.yaw;
  const kind = inside ? 'wait' : J.where(L.run, q).s.kind;
  p.m = { ...at([x, y, z], yaw, m), T: d.t, od: V.open, vx, vz, vy: far ? 0 : (y - m.y) * k, g: kind === 'jump' || kind === 'drop' ? 0 : 1 };
  p.c.down = 0;
}

// The three over the tiny hole
function shoot(world, d, dt, real) {
  const J = leaps();
  const V = d.lv;
  const [x, y, z] = J.GUN[1];
  const near = real.filter(({ m, lv }) => !(lv.out > 0) && m.z < z && z - m.z < SHOT.far && Math.abs(m.x - x) < 25 && m.y < y + 4 && m.y > y - 40);
  if (near.length && (V.shot -= dt) <= 0) {
    V.shot = SHOT.every / Math.min(3, near.length);
    const { m } = near[Math.floor(world.rand() * near.length)];
    const g = J.GUN[Math.floor(world.rand() * J.GUN.length)];
    const p = [g[0], g[1] + 1.9, g[2]];
    const v = [m.x - p[0], m.y + 1 - p[1], m.z - p[2]];
    const l = Math.hypot(...v) || 1;
    const b = { p, v: v.map((q) => (q / l) * SHOT.v), t: SHOT.life };
    V.bolts.push(b);
    world.events.push({ k: 'leap', what: 'bolt', from: p.map((q) => Math.round(q * 100) / 100), v: b.v.map((q) => Math.round(q * 100) / 100) });
  }
  for (const b of V.bolts) {
    b.t -= dt;
    for (let i = 0; i < 3; i++) b.p[i] += b.v[i] * dt;
    for (const p of near) {
      const { m } = p;
      if (b.t <= 0 || Math.hypot(b.p[0] - m.x, b.p[1] - m.y - 0.9, b.p[2] - m.z) >= SHOT.r) continue;
      b.t = 0;
      (m.vx += b.v[0] * SHOT.push), (m.vz += b.v[2] * SHOT.push), (m.g = 0);
      world.events.push({ k: 'leap', p: p.id, what: 'hit' });
    }
  }
  V.bolts = V.bolts.filter((b) => b.t > 0);
}

// The room at the bottom: the door opens once you're all in it. Nobody gets left behind for good
function room(world, d, dt, all, who) {
  const J = leaps();
  const V = d.lv;
  if (V.open || !who.length) return;
  const here = who.filter((p) => inRoom(J, p.m)).length;
  (V.n = here), (V.of = who.length);
  V.half = here * 2 >= who.length ? (V.half < 0 ? HURRY : V.half - dt) : -1;
  V.all = here === who.length ? (V.all < 0 ? ALL_IN : V.all - dt) : -1;
  const late = V.half <= 0 && V.half > -1;
  if (!(late && here < who.length) && !(V.all <= 0 && V.all > -1)) return;
  V.open = 1;
  world.events.push({ k: 'leap', what: 'open' });
  let n = 0;
  for (const p of all) {
    if (p.bot || inRoom(J, p.m)) continue;
    const L = (p.lv ??= fresh());
    (L.rail = J.RAILS.length - 1), (L.out = L.den = 0);
    p.m = at(J.PADS[(n++ * 5 + 2) % J.PADS.length], -Math.PI / 2, p.m);
    world.events.push({ k: 'leap', p: p.id, what: 'brought', yaw: -Math.PI / 2 });
  }
}

export const packLeaps = (d) => {
  const V = d.lv;
  return { T: Math.round(d.t * 100) / 100, o: V.open, n: V.n ?? 0, of: V.of ?? 0, ...(V.half > 0 && V.n < V.of ? { l: Math.ceil(V.half) } : {}) };
};
