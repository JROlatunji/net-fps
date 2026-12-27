import { CARVER, CARVER2, CHASING, KINDS, MASTER, RECOVERING, SINGER, STARER, STARER2, STAGGERED, WATCHER, WINDING, spawnHotdog } from './horde.js';
import { ALTAR, DECKS } from './deckplan.js';
import { F, burn, keepOut, sees, volley } from './finale.js';

export const KIND = { carver: [CARVER, CARVER2], starer: [STARER, STARER2], master: [MASTER, MASTER] };
export const T = {
  carver: { run: [3.2, 3.9], reach: [4, 3], arc: 1.15, wind: [1.15, 1], rest: 1.2, dmg: [22, 15], shove: 9, turn: 2.4 },
  starer: { run: [1.5, 1.8], turn: [1.5, 1.9], near: 4 },
};
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const r2 = (v) => Math.round(v * 100) / 100;

export function slotOf(h, id) {
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.id[i] === id) return i;
  return -1;
}
export const standing = (world, V) => [...world.players.values()].filter((p) => !p.c.down && !(V.out.get(p.id) > 0));
const beat = (world, what, more = {}) => world.events.push({ k: 'deck', what, ...more });

// One of them, knelt until its turn. n: how many of you
export function kneel(world, V, [what, x, z, small], n) {
  const h = world.horde;
  const kind = KIND[what][small];
  const i = spawnHotdog(h, kind, { kind: 'walk', x, y: 0, z, yaw: 0, spread: 0 }, true, world.rand);
  if (i < 0) return null;
  const hp = Math.round(KINDS[kind].hp * n ** 0.9);
  h.hp[i] = hp, (h.state[i] = CHASING);
  const L = { what, small, id: h.id[i], home: [x, z], hp, max: hp, up: false, dead: false, do: 'walk', t: 0, cuts: 0, grab: 6, look: null, gaze: 0, held: null, arm: 0, open: 0, sw: 0, yaw: 0 };
  V.lords.push(L);
  return L;
}
export function wake(world, V, L, by) {
  if (L.up || L.dead) return;
  (L.up = true), (L.t = 1.4), (L.do = 'rise');
  beat(world, 'up', { id: L.id, who: L.what, by });
  V.woke?.(L);
}

// What a hit does to one of them: how much of it counts. (horde.js damageHotdog asks, for any of the `own` kinds)
export function guard(world, V, id, dmg, by, cause) {
  if (cause === 'gone') return dmg; // (ours: decks.js)
  const p = world.players.get(by);
  if (V.act === 'on' || !p) return 0;
  // (the last deck's one big fight: no shell, no back, no Choir in the way. Anything you hit, you hurt. finale.js)
  if (V.plain) {
    const kind = world.horde.kind[slotOf(world.horde, id)];
    if (kind === WATCHER || kind === SINGER) return dmg;
    const L = V.lords.find((o) => o.id === id);
    if (!L || L.dead) return 0;
    if (!L.up) return 0; // (they get up when they're good and ready: finale.js)
    return dmg;
  }
}

// --- Each tick, on the host ---
export function stepLords(world, V, dt) {
  const h = world.horde;
  const all = standing(world, V);
  for (const L of V.lords) {
    if (L.dead) continue;
    const i = slotOf(h, L.id);
    if (i < 0) continue;
    L.hp = h.hp[i], (h.frozen[i] = 0), (h.kx[i] = h.kz[i] = 0);
    if (!L.up) { h.state[i] = CHASING; continue; }
    L.t -= dt;
    if (L.do === 'rise') { if (L.t <= 0) L.do = 'walk'; continue; }
    ({ carver, starer: stares, master: sings })[L.what](world, V, L, i, dt, all);
  }
}
const away = (h, i, p) => Math.hypot(p.m.x - h.x[i], p.m.z - h.z[i]);
const nearest = (h, i, all) => all.reduce((a, p) => (!a || away(h, i, p) < away(h, i, a) ? p : a), null);
function turn(h, i, x, z, rate, dt) {
  const d = wrap(Math.atan2(-(x - h.x[i]), -(z - h.z[i])) - h.yaw[i]);
  h.yaw[i] += Math.max(-rate * dt, Math.min(rate * dt, d));
  return Math.abs(d);
}
function walk(h, i, V, x, z, speed, dt) {
  const [dx, dz] = [x - h.x[i], z - h.z[i]];
  const d = Math.hypot(dx, dz) || 1;
  const o = DECKS[V.n];
  const go = Math.min(d, speed * dt);
  const edge = KINDS[h.kind[i]].radius + 0.6;
  h.x[i] = Math.max(o.x0 + edge, Math.min(o.x1 - edge, h.x[i] + (dx / d) * go));
  h.z[i] = Math.max(o.z0 + edge, Math.min(o.z1 - edge, h.z[i] + (dz / d) * go));
  // (round the altar)
  {
    const [ax, az] = [h.x[i] - ALTAR.x, h.z[i] - ALTAR.z];
    const [w, e] = [ALTAR.w + 1.4, ALTAR.d + 1.4];
    if (Math.abs(ax) < w && Math.abs(az) < e) w - Math.abs(ax) < e - Math.abs(az) ? (h.x[i] = ALTAR.x + Math.sign(ax || 1) * w) : (h.z[i] = ALTAR.z + e);
    keepOut(h, i); // (and round everything else out there, and never into the nooks)
  }
}
const facing = (h, i, p) => { const d = away(h, i, p) || 1; return ((p.m.x - h.x[i]) * -Math.sin(h.yaw[i]) + (p.m.z - h.z[i]) * -Math.cos(h.yaw[i])) / d; };
// It swings: whoever's in front of it's hurt, and sent flying
function swipe(world, h, i, all, reach, arc, dmg, shove) {
  for (const p of all) {
    const d = away(h, i, p);
    if (!sees(h.x[i], 1.4, h.z[i], p) || d > reach + 0.7 || p.m.y > KINDS[h.kind[i]].height * 0.6 || (d > 0.8 && facing(h, i, p) < Math.cos(arc))) continue;
    if (!world.hurt(p, dmg, h.x[i], h.z[i], true) || p.c.down) continue;
    const m = p.m;
    (m.vx += ((m.x - h.x[i]) / (d || 1)) * shove), (m.vz += ((m.z - h.z[i]) / (d || 1)) * shove), (m.vy = Math.max(m.vy, 3)), (m.g = 0);
  }
}

function carver(world, V, L, i, dt, all) {
  const h = world.horde;
  const C = T.carver;
  const s = L.small;
  const p = nearest(h, i, all);
  if (['wind', 'reach'].includes(L.do)) {
    h.state[i] = WINDING;
    if (p && L.t > 0.35) turn(h, i, p.m.x, p.m.z, C.turn * 0.5, dt);
    if (L.t > 0) return;
    swipe(world, h, i, all, C.reach[s], C.arc, C.dmg[s], C.shove), beat(world, 'slam', { id: L.id });
    return void ((L.do = 'rest'), (L.t = C.rest));
  }
  if (L.do === 'rest' || L.do === 'reel') {
    h.state[i] = L.do === 'reel' ? STAGGERED : RECOVERING;
    if (L.t <= 0) L.do = 'walk';
    return;
  }
  h.state[i] = CHASING;
  if (!p) return;
  const off = turn(h, i, p.m.x, p.m.z, C.turn, dt);
  const d = away(h, i, p);
  if (d < C.reach[s] * 0.85 && off < 0.6) return void ((L.do = 'wind'), (L.t = C.wind[s]), beat(world, L.do, { id: L.id }));
  if (d > C.reach[s] * 0.6) walk(h, i, V, p.m.x, p.m.z, C.run[s], dt);
}

function stares(world, V, L, i, dt, all) {
  const h = world.horde;
  const S = T.starer;
  const s = L.small;
  const eye = [h.x[i], KINDS[h.kind[i]].height * 0.88, h.z[i]];
  const can = (o) => o && !(o.c.cloak > 0) && away(h, i, o) < F.stare.range && sees(...eye, o);
  let p = all.find((o) => o.id === L.look);
  if (!can(p)) {
    p = null;
    L.gaze = Math.max(0, L.gaze - F.stare.fade * dt);
    if (L.gaze <= 0) {
      const q = all.filter(can).sort((a, b) => away(h, i, a) - away(h, i, b))[0];
      if (q && q.id !== L.look) beat(world, 'look', { id: L.id, p: q.id });
      L.look = q?.id ?? null;
    }
  } else L.gaze = Math.min(F.stare.lock + 1, L.gaze + dt);
  if (p && L.gaze >= F.stare.lock) burn(world, p, F.stare.burn * dt, eye, L);
  h.state[i] = L.do === 'rest' ? RECOVERING : CHASING;
  const q = nearest(h, i, all);
  if (!q) return;
  turn(h, i, q.m.x, q.m.z, S.turn[s], dt);
  const d = away(h, i, q);
  if (d > S.near && L.do === 'walk') walk(h, i, V, q.m.x, q.m.z, S.run[s], dt);
}
// And Ghrill (finale.js): she keeps her distance, and sings at you, three at a time. Catch her, and there's nothing to stop you
function sings(world, V, L, i, dt, all) {
  const h = world.horde;
  const p = nearest(h, i, all);
  const eye = [h.x[i], 4.3, h.z[i]];
  if (L.do === 'wind') {
    h.state[i] = WINDING;
    if (p) turn(h, i, p.m.x, p.m.z, 2, dt);
    if (L.t > 0) return;
    const q = all.filter((o) => sees(...eye, o)).sort((a, b) => away(h, i, a) - away(h, i, b))[0];
    if (q) volley(world, V, eye, q);
    return void ((L.do = 'walk'), (L.t = F.volley.every));
  }
  h.state[i] = CHASING;
  if (!p) return;
  turn(h, i, p.m.x, p.m.z, 1.5, dt);
  const d = away(h, i, p);
  if (d < F.volley.keep - 2) walk(h, i, V, 2 * h.x[i] - p.m.x, 2 * h.z[i] - p.m.z, 1.7, dt);
  else if (d > F.volley.keep + 5) walk(h, i, V, p.m.x, p.m.z, 1.9, dt);
  if (L.t <= 0 && all.some((o) => sees(...eye, o))) (L.do = 'wind'), (L.t = F.volley.wind), beat(world, 'wind', { id: L.id });
}

// One of the three's dead
export function lordKill(world, V, id) {
  const L = V.lords.find((o) => o.id === id);
  if (!L || L.dead) return null;
  (L.dead = true), (L.hp = 0);
  beat(world, 'dead', { id, who: L.what, small: L.small });
  return L;
}

// [id, which, how much it's got left, small, awake, cuts, s it's been staring, who at (or who it's got), s it's open for, what it's doing]
const WHAT = ['carver', 'starer', 'master'];
export const DOES = ['walk', 'rise', 'wind', 'reach', 'rest', 'reel'];
export const packLords = (V) => V.lords.map((L) => [L.id, WHAT.indexOf(L.what), L.dead ? 0 : Math.max(0.01, r2(L.hp / L.max)), L.small, L.up ? 1 : 0, L.cuts, r2(L.gaze), (L.what === 'carver' ? L.held : L.away > 0 ? null : L.look) ?? 0, r2(L.open), Math.max(0, DOES.indexOf(L.do))]);
export const readLord = (a) => ({ id: a[0], what: WHAT[a[1]], hp: a[2], small: a[3], up: a[4], cuts: a[5], gaze: a[6], who: a[7] || null, open: a[8], do: DOES[a[9]] });

