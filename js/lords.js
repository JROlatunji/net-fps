// The three who lead the cult, in a fight (docs/level-3.md, “The Devoted”): Vurst (the Carver), Fûtlong (the Starer) and Ghrill (the Choirmaster), and the Choir. The host's side, and no
// three.js: decks.js says who's where and when, and decksview.js draws them. Each is one of the horde (so everything you've got can hit it), but it's moved from here (horde.js KINDS `own`),
// and what a hit does to it goes through guard(). There's a small one of the first two, to learn on. What each does is the plan's; every number's Claude's, NOT approved.
//   the Carver: only the cult's own knife cuts its shell. One cut at each shoulder (hit it from its left, and from its right), and then everybody. It grabs people: hit it till it lets go
//   the Starer: looks at one of you, and only its back's soft. Too long, and it's got you: so somebody jumps up, hits the back of its head, and it looks at them instead
//   the Choirmaster: nothing touches it while its Choir's alive. Kill them in the order they lit up, and you've 12 s
import { CARVER, CARVER2, CHASING, CHORISTER, HOLDING, KINDS, MASTER, RECOVERING, SINGER, STARER, STARER2, STAGGERED, WATCHER, WINDING, removeHotdog, spawnHotdog } from './horde.js';
import { ALTAR, DECKS } from './deckplan.js';
import { F, burn, keepOut, sees, volley } from './finale.js';

export const KIND = { carver: [CARVER, CARVER2], starer: [STARER, STARER2], master: [MASTER, MASTER] };
export const T = {
  knife: { lies: 20, lasts: 20, take: 1.5, next: 3 }, // s on the floor, s in your hand till it's melted, m to pick it up; s till another Bearer
  carver: { run: [3.2, 3.9], reach: [4, 3], arc: 1.15, wind: [1.15, 1], rest: 1.2, dmg: [22, 15], shove: 9, turn: 2.4, grab: 11, grabs: 0.9, squeeze: 9, arm: [110, 70], cut: 5.5 },
  starer: { run: [1.5, 1.8], turn: [1.5, 1.9], near: 4, reach: [3.4, 2.6], wind: 1, rest: 1.6, dmg: [18, 13], stare: 14, late: 5.5, apart: 1.5, hop: 0.45, away: [5, 3.6] }, // (stare: s till it's got you; late: when somebody ought to do something; hop: m off the ground; away: on your own, s it looks, and s it looks away)
  choir: { first: 0.9, each: 0.8, again: 9, deaf: 1, calm: 1 },
  master: { open: 12, wait: 1.6 },
};
// The hits you aim at one of them. Anything else (a special, a push) would get the wrong one of the Choir by mistake, or the shell from across the deck
const AIMED = new Set(['light', 'heavy', 'camera', 'push', 'cork', 'spray']); // (spray: level 3's auto rifle, rifles.js)
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const r2 = (v) => Math.round(v * 100) / 100;

export function slotOf(h, id) {
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.id[i] === id) return i;
  return -1;
}
export const standing = (world, V) => [...world.players.values()].filter((p) => !p.c.down && !(V.out.get(p.id) > 0));
const beat = (world, what, more = {}) => world.events.push({ k: 'deck', what, ...more });

// One of them, knelt, till somebody hits it. n: how many of you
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
    if (L.held && by !== L.held && (L.arm -= dmg) <= 0) letGo(world, V, L, by);
    return dmg;
  }
  const no = (what = 'clang') => (world.time - (V.clang?.get(id + by) ?? -9) > 0.12 && ((V.clang ??= new Map()).set(id + by, world.time), beat(world, what, { id, p: by })), 0);
  const c = V.choir;
  const n = c ? c.row.findIndex((o) => o.id === id) : -1;
  if (n >= 0) {
    if (cause === 'spray') return n === c.order[c.next] ? dmg : 0; // (the auto rifle's all over the place: only the right one counts, and the rest don't mind)
    if (!AIMED.has(cause)) return 0;
    if (n === c.order[c.next]) return dmg;
    if (c.deaf <= 0) wrong(world, V, by);
    return 0;
  }
  const L = V.lords.find((o) => o.id === id);
  if (!L || L.dead) return 0;
  if (!L.up) return wake(world, V, L, by), 0;
  const h = world.horde;
  const i = slotOf(h, id);
  const [dx, dz] = [p.m.x - h.x[i], p.m.z - h.z[i]];
  const d = Math.hypot(dx, dz) || 1;
  if (L.what === 'carver') {
    // (it's got somebody: anything you do to it goes on making it let go)
    if (L.held && by !== L.held && (L.arm -= dmg) <= 0) letGo(world, V, L, by);
    if (L.cuts === 3) return dmg;
    if (V.knife?.by !== by || !AIMED.has(cause) || d > T.carver.cut) return no();
    const side = dx * Math.cos(h.yaw[i]) - dz * Math.sin(h.yaw[i]) > 0 ? 2 : 1;
    if (L.cuts & side) return no('same');
    L.cuts |= side;
    if (L.held) letGo(world, V, L, by);
    (L.do = 'reel'), (L.t = 1.1);
    beat(world, L.cuts === 3 ? 'bare' : 'cut', { id, p: by, side });
    return 0;
  }
  if (L.what === 'starer') {
    const behind = (dx * -Math.sin(h.yaw[i]) + dz * -Math.cos(h.yaw[i])) / d < 0.2;
    if (!behind) return no();
    if (p.m.y > T.starer.hop && by !== L.look && AIMED.has(cause) && L.sw <= 0) look(world, L, by), beat(world, 'took', { id, p: by });
    return dmg;
  }
  return L.open > 0 ? dmg : no();
}

function letGo(world, V, L, by) {
  const p = world.players.get(L.held);
  if (p?.c.held?.id === L.id) p.c.held = null;
  if (L.held) beat(world, 'letgo', { id: L.id, p: L.held, by });
  (L.held = null), (L.grab = T.carver.grab), (L.do = 'rest'), (L.t = T.carver.rest);
}
function look(world, L, id) {
  (L.look = id), (L.gaze = 0), (L.sw = T.starer.apart), (L.away = 0), (L.alone = 0);
}

// Everybody lets go of everybody (the deck's done, or it's started again)
export function drop(world, V) {
  for (const L of V.lords) if (L.held) letGo(world, V, L);
}

// --- The Choir ---
export function assemble(world, V, [x0, x1, z], n) {
  const c = (V.choir = { row: [], order: [], next: 0, t: 0, deaf: 0, quiet: 0, done: false });
  for (let k = 0; k < n; k++) c.row.push({ x: x0 + ((x1 - x0) * k) / (n - 1), z, id: 0 });
  stand(world, c);
  return c;
}
function stand(world, c) {
  const h = world.horde;
  for (const o of c.row) {
    const i = o.id ? slotOf(h, o.id) : -1;
    if (i >= 0) h.hp[i] = KINDS[CHORISTER].hp;
    else {
      const k = spawnHotdog(h, CHORISTER, { kind: 'walk', x: o.x, y: 0, z: o.z, yaw: Math.PI, spread: 0 }, true, world.rand);
      o.id = k >= 0 ? h.id[k] : 0;
    }
  }
  c.order = c.row.map((_, k) => [world.rand(), k]).sort((a, b) => a[0] - b[0]).map(([, k]) => k);
  (c.next = 0), (c.t = 0), (c.quiet = 0), (c.shown = false);
}
function wrong(world, V, by) {
  const c = V.choir;
  beat(world, 'wrong', { p: by });
  stand(world, c);
  c.t = -0.8;
  c.deaf = 0.8 + T.choir.deaf;
  V.angry?.();
}
// Which of them's lit, or -1
export function lit(c) {
  const k = Math.floor((c.t - T.choir.first) / T.choir.each);
  return c.t < T.choir.first || k + c.next >= c.order.length ? -1 : c.order[k + c.next];
}
export const sung = (c) => c.t > T.choir.first + T.choir.each * (c.order.length - c.next);
export function stepChoir(world, V, dt) {
  const c = V.choir;
  if (!c || c.done) return;
  c.deaf = Math.max(0, c.deaf - dt);
  const was = lit(c);
  c.t += dt;
  const now = lit(c);
  if (now >= 0 && now !== was) beat(world, 'sing', { n: now, x: c.row[now].x, z: c.row[now].z });
  if (!sung(c)) return void (c.quiet = 0);
  if (!c.shown) (c.shown = true), V.sang?.();
  // (nobody's done anything for a while? What's left of it, again)
  if ((c.quiet += dt) > T.choir.again) (c.t = 0), (c.quiet = 0);
}
// One of the horde's been killed: was it one of them?
export function choirKill(world, V, id) {
  const c = V.choir;
  const n = c ? c.row.findIndex((o) => o.id === id) : -1;
  if (n < 0) return false;
  (c.row[n].id = 0), c.next++, (c.deaf = T.choir.deaf), (c.quiet = 0);
  // (they'd hardly started? You've seen enough of it, then)
  c.t = Math.max(c.t, T.choir.first + T.choir.each * c.order.length);
  if (c.next < c.order.length) beat(world, 'right', { n: c.next, x: c.row[n].x, z: c.row[n].z });
  else (c.done = true), beat(world, 'hush', { x: c.row[n].x, z: c.row[n].z }), V.hushed?.();
  return true;
}

// --- Each tick, on the host ---
export function stepLords(world, V, dt, n) {
  const h = world.horde;
  const all = standing(world, V);
  for (const L of V.lords) {
    if (L.dead) continue;
    const i = slotOf(h, L.id);
    if (i < 0) continue;
    L.hp = h.hp[i], (h.frozen[i] = 0), (h.kx[i] = h.kz[i] = 0);
    if (!L.up) { h.state[i] = CHASING; continue; }
    L.t -= dt;
    // (the cake's going over: they've all stopped to look. js/decks.js)
    if (V.over > 0) {
      if (L.held) letGo(world, V, L);
      h.state[i] = CHASING;
      continue;
    }
    if (L.do === 'rise') { if (L.t <= 0) L.do = 'walk'; continue; }
    (V.plain ? { carver, starer: stares, master: sings } : { carver, starer, master })[L.what](world, V, L, i, dt, all, n);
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
  if (V.n === 2) {
    const [ax, az] = [h.x[i] - ALTAR.x, h.z[i] - ALTAR.z];
    const [w, e] = [ALTAR.w + 1.4, ALTAR.d + 1.4];
    if (Math.abs(ax) < w && Math.abs(az) < e) w - Math.abs(ax) < e - Math.abs(az) ? (h.x[i] = ALTAR.x + Math.sign(ax || 1) * w) : (h.z[i] = ALTAR.z + e);
    if (V.plain) keepOut(h, i); // (and round everything else out there, and never into the nooks)
  }
}
const facing = (h, i, p) => { const d = away(h, i, p) || 1; return ((p.m.x - h.x[i]) * -Math.sin(h.yaw[i]) + (p.m.z - h.z[i]) * -Math.cos(h.yaw[i])) / d; };
// It swings: whoever's in front of it's hurt, and sent flying
function swipe(world, h, i, all, reach, arc, dmg, shove) {
  for (const p of all) {
    const d = away(h, i, p);
    if (d > reach + 0.7 || p.m.y > KINDS[h.kind[i]].height * 0.6 || (d > 0.8 && facing(h, i, p) < Math.cos(arc))) continue;
    if (!world.hurt(p, dmg, h.x[i], h.z[i], true) || p.c.down) continue;
    const m = p.m;
    (m.vx += ((m.x - h.x[i]) / (d || 1)) * shove), (m.vz += ((m.z - h.z[i]) / (d || 1)) * shove), (m.vy = Math.max(m.vy, 3)), (m.g = 0);
  }
}

function carver(world, V, L, i, dt, all) {
  const h = world.horde;
  const C = T.carver;
  const s = L.small;
  L.grab -= dt;
  if (L.held) {
    const p = world.players.get(L.held);
    // (they've wriggled out of it, or they're down)
    if (!p || p.c.down || p.c.held?.id !== L.id || L.t <= 0) return letGo(world, V, L);
    h.state[i] = HOLDING;
    const r = KINDS[h.kind[i]].radius + 0.9;
    const [x, z] = [h.x[i] - Math.sin(h.yaw[i]) * r, h.z[i] - Math.cos(h.yaw[i]) * r];
    (p.m.x += (x - p.m.x) * Math.min(1, dt * 8)), (p.m.z += (z - p.m.z) * Math.min(1, dt * 8));
    return;
  }
  const p = nearest(h, i, all);
  if (['wind', 'reach'].includes(L.do)) {
    h.state[i] = WINDING;
    if (p && L.t > 0.35) turn(h, i, p.m.x, p.m.z, C.turn * 0.5, dt);
    if (L.t > 0) return;
    if (L.do === 'wind') swipe(world, h, i, all, C.reach[s], C.arc, C.dmg[s], C.shove), beat(world, 'slam', { id: L.id });
    else {
      const q = all.filter((o) => away(h, i, o) < C.reach[s] + 0.5 && o.m.y < 2.5 && !o.c.held && facing(h, i, o) > 0.4 && !(o.c.shield > 0 || o.c.rage > 0 || o.c.cloak > 0)).sort((a, b) => away(h, i, a) - away(h, i, b))[0];
      if (q) {
        // (held the way a Wiener Dog holds you: it squeezes, and mashing gets you out of it. sim.js, combat.js)
        q.c.held = { kind: 'pin', id: L.id, mash: 0 };
        (q.c.act = 0), (L.held = q.id), (L.arm = C.arm[s] * Math.min(4, all.length)), (L.t = C.squeeze), (h.state[i] = HOLDING);
        beat(world, 'grab', { id: L.id, p: q.id }), V.grabbed?.(q);
        return;
      }
      L.grab = 4;
    }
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
  if (d < C.reach[s] * 0.85 && off < 0.6) return void ((L.do = L.grab <= 0 ? 'reach' : 'wind'), (L.t = L.do === 'reach' ? C.grabs : C.wind[s]), beat(world, L.do, { id: L.id }));
  if (d > C.reach[s] * 0.6) walk(h, i, V, p.m.x, p.m.z, C.run[s], dt);
}

function starer(world, V, L, i, dt, all) {
  const h = world.horde;
  const S = T.starer;
  const s = L.small;
  L.sw -= dt;
  let p = all.find((o) => o.id === L.look);
  // (they're down, or over the edge, or hidden: somebody else, then)
  if (!p || p.c.cloak > 0) {
    const q = nearest(h, i, all.filter((o) => !(o.c.cloak > 0)));
    if (!q) return void ((h.state[i] = CHASING), (L.look = null), (L.gaze = 0));
    look(world, L, q.id), (p = q), beat(world, 'look', { id: L.id, p: q.id }), V.stared?.(q);
  }
  // there's only one of you, so nobody can take it off you: it looks away by itself, every so often
  if (all.length < 2) {
    L.alone = (L.alone ?? 0) + dt;
    if (L.away > 0) {
      (L.away -= dt), (L.gaze = 0), (h.state[i] = RECOVERING), (L.do = 'walk');
      if (L.away <= 0) L.alone = 0;
      return;
    }
    if (L.alone > S.away[0]) return void ((L.away = S.away[1]), (h.yaw[i] = wrap(Math.atan2(-(p.m.x - h.x[i]), -(p.m.z - h.z[i])) + Math.PI)), beat(world, 'away', { id: L.id }));
  }
  L.gaze += dt;
  if (L.gaze > S.late && L.gaze - dt <= S.late) V.tooLong?.(p);
  if (L.gaze >= S.stare && all.length > 1) {
    beat(world, 'got', { id: L.id, p: p.id });
    if (!p.c.invincible) world.hurt(p, 999, h.x[i], h.z[i], true);
    return void ((L.look = null), (L.gaze = 0));
  }
  if (L.do === 'wind') {
    h.state[i] = WINDING;
    if (L.t > 0) return;
    swipe(world, h, i, all, S.reach[s], 0.9, S.dmg[s], 5), beat(world, 'slam', { id: L.id, soft: 1 });
    return void ((L.do = 'rest'), (L.t = S.rest));
  }
  if (L.do === 'rest' && L.t <= 0) L.do = 'walk';
  h.state[i] = L.do === 'rest' ? RECOVERING : CHASING;
  const off = turn(h, i, p.m.x, p.m.z, S.turn[s], dt);
  const d = away(h, i, p);
  if (L.do === 'walk' && d < S.reach[s] * 0.85 && off < 0.5) return void ((L.do = 'wind'), (L.t = S.wind), beat(world, 'wind', { id: L.id }));
  if (d > S.near && L.do === 'walk') walk(h, i, V, p.m.x, p.m.z, S.run[s], dt);
}

function master(world, V, L, i, dt, all, n) {
  const h = world.horde;
  if (L.open > 0) {
    h.state[i] = STAGGERED;
    if ((L.open -= dt) <= 0) (L.open = 0), (L.t = T.master.wait), beat(world, 'shut', { id: L.id });
    return;
  }
  h.state[i] = CHASING;
  const p = nearest(h, i, all);
  if (p) turn(h, i, p.m.x, p.m.z, 1.5, dt);
  if (V.choir?.done) (L.open = T.master.open), (V.choir = null), beat(world, 'open', { id: L.id }), V.opened?.();
  else if (!V.choir && L.t <= 0) assemble(world, V, DECKS[V.n].choir, n), beat(world, 'choir', { id: L.id });
}

// The last deck's Fûtlong (finale.js): it looks at whoever it can see, and once it's been looking for long enough, it burns. Get behind something, and it cools off you.
// Up close, it swings, as before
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
  if (L.do === 'wind') {
    h.state[i] = WINDING;
    if (L.t > 0) return;
    swipe(world, h, i, all, S.reach[s], 0.9, S.dmg[s], 5), beat(world, 'slam', { id: L.id, soft: 1 });
    return void ((L.do = 'rest'), (L.t = S.rest));
  }
  if (L.do === 'rest' && L.t <= 0) L.do = 'walk';
  h.state[i] = L.do === 'rest' ? RECOVERING : CHASING;
  const q = nearest(h, i, all);
  if (!q) return;
  const off = turn(h, i, q.m.x, q.m.z, S.turn[s], dt);
  const d = away(h, i, q);
  if (L.do === 'walk' && d < S.reach[s] * 0.85 && off < 0.5) return void ((L.do = 'wind'), (L.t = S.wind), beat(world, 'wind', { id: L.id }));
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
  if (L.held) letGo(world, V, L);
  (L.dead = true), (L.hp = 0);
  if (L.what === 'master' && V.choir) disperse(world, V);
  beat(world, 'dead', { id, who: L.what, small: L.small });
  return L;
}
export function disperse(world, V) {
  for (const o of V.choir?.row ?? []) { const i = o.id ? slotOf(world.horde, o.id) : -1; if (i >= 0) removeHotdog(world.horde, i); }
  V.choir = null;
}

// [id, which, how much it's got left, small, awake, cuts, s it's been staring, who at (or who it's got), s it's open for, what it's doing]
const WHAT = ['carver', 'starer', 'master'];
export const DOES = ['walk', 'rise', 'wind', 'reach', 'rest', 'reel'];
export const packLords = (V) => V.lords.map((L) => [L.id, WHAT.indexOf(L.what), L.dead ? 0 : Math.max(0.01, r2(L.hp / L.max)), L.small, L.up ? 1 : 0, L.cuts, r2(L.gaze), (L.what === 'carver' ? L.held : L.away > 0 ? null : L.look) ?? 0, r2(L.open), Math.max(0, DOES.indexOf(L.do))]);
export const readLord = (a) => ({ id: a[0], what: WHAT[a[1]], hp: a[2], small: a[3], up: a[4], cuts: a[5], gaze: a[6], who: a[7] || null, open: a[8], do: DOES[a[9]] });

