// Vurst, in level 3's last fight, made again (the Groom, Dec 28: he “just blinks into existence. he is also just a bullet sponge and is very boring. he has bad attacks that aren't telegraphed or dangerous, and his animations are
// terrible”; the slam that the Bellringer had is his now; and there wants to be “a clear connection between Vurst and the wall… possibly through a force shield colour”). The host's side; no three.js. vurstpose.js is how he
// moves, vurstview.js what's round him, warnings.js what's drawn on the deck before anything lands. How he does it, and every number, is Claude's, NOT approved.
//   He's got the veil's own light round him, and he's tied to it. Nothing gets through that: but it breaks, if you shoot it enough, or at once if he runs into something solid. Then he's on his knees, with his light out, till he
//   gets up and it's back. Three times. Each time a third of the veil goes with it; and when he goes, so does the rest.
import { balanceFor } from './cakebalance.js';
import { COLUMNS, COLUMN_GATES, COVER_GATES, CRATES, FLIGHTS, HIGH, SMASHED, TIERS, WALKS, WALK_GATES, Z } from './tiers.js';
import { SPACER } from './horde.js';
import { clearLine, eachBox, groundUnder } from './geo.js';
import { burst, doing, face, nearestOrb, ouch, say, slot, wrap } from './foes.js';

export const U = {
  at: -19.4, // m across: where he comes through. Straight down on the far bubble in the chapel, if it's there; and then he's after the rest of them (the Groom, Dec 30)
  land: [-20.8, 22.2],
  third: 235, shield: 210, // for each of you (to the 0.9)
  come: [0.9, 2.5, 3.5, 4.2, 5.6], // s in: up out of the deck, behind the veil; at it, with his hands in it; through it; down; and on you
  walk: 3.4, turn: 2.7, rest: [1.15, 0.85, 0.55], quick: [1, 0.88, 0.76], // (each third: how long he waits, and how long he takes over it)
  charge: { wind: 1.05, lock: 0.32, run: [15, 17, 19], long: 34, wide: 1.5, dmg: 62, shove: 31, jam: 1.2 },
  slam: { wind: 1.0, after: 0.95, near: 9, dmg: 50, again: 0.62, twice: [0.3, 0.45, 0.65], ring: { far: 15, v: 12.5, dmg: 38, out: 19, up: 6.6 }, under: 2.8, shove: 27 },
  sweep: { wind: 0.62, after: 0.75, near: 6.6, arc: 1.15, dmg: 52, shove: 32 },
  rend: { wind: 1.1, after: 0.9, lanes: [3, 5, 5], apart: 0.3, long: 27, wide: 1, dmg: 50, shove: 13 },
  leap: { from: 9, far: 30, long: 1.2, high: 8, under: 2.8 },
  blow: { up: 7.6, long: 0.7, side: 0.9 }, // (whatever he hits you with, you go flying: the Groom, Dec 29: “Vurst doesn't actually smack people off the platform, his attacks need more power”. m/s up; s till you can do anything about it, and then you've your jets; and how much of it's to whichever side's nearer)
  tear: { none: 0.4, first: 5.5, again: 10, wind: 1.35, r: 2.3 }, // (he goes for the bubbles you've left, and there's no stopping him: s after he's down with you, if he didn't land on one, and if he did; s between, s he shows you first, and how near its heart he's got to pass)
  stun: 4, jammed: 4.8, rise: 1.5, dying: 3.6,
};
const r2 = (v) => Math.round(v * 100) / 100;
const IN = [-29, 29, 1.8, 25.4]; // where he can go: [x0, x1, z0, z1]
export const BUSY = ['emerge', 'stun', 'getup', 'dying'];

export function wakeVurst(world, V, L, many) {
  const n = (many > 1 ? many ** 0.9 : 0.48) * balanceFor(many).boss[0] * (V.ease ?? 1);
  Object.assign(L, { shield: Math.round(U.shield * n), full: Math.round(U.shield * n), last: '', tired: 0 });
  doing(L, 'emerge', U.come[4]);
  say(world, 'emerge', { id: L.id });
}
// How much of a hit counts (bosses.js guardBoss). Gives nothing, or that he's still here
export function guardVurst(world, V, L, dmg, crit) {
  if (L.do === 'emerge' || L.do === 'dying' || L.do === 'getup') return 0;
  if (L.shield > 0) {
    // (he's going for a bubble: it wears it down, but it doesn't stop him: “Vurst should not be stunnable when charging to burst a bubble”)
    L.shield = L.sure ? Math.max(1, L.shield - dmg) : L.shield - dmg;
    if (L.shield <= 0) broken(world, V, L, U.stun);
    return 0.001;
  }
  if (L.do !== 'stun') return 0;
  const floor = L.max - L.part * (L.stage + 1);
  L.hp = Math.max(floor, L.hp - dmg * (crit ? 1.25 : 0.8));
  if (L.hp > floor) return 0.001;
  L.stage++;
  say(world, 'third', { id: L.id, who: 'vurst', n: L.stage });
  if (L.stage >= L.parts) doing(L, 'dying', U.dying), say(world, 'dying', { id: L.id });
  else getup(world, L);
  return 0.001;
}
function broken(world, V, L, long) {
  (L.shield = 0), doing(L, 'stun', long), (L.queue = 0);
  const i = slot(world.horde, L.id);
  say(world, 'bare', { id: L.id, x: r2(world.horde.x[i]), y: r2(world.horde.y[i]), z: r2(world.horde.z[i]) });
}
const getup = (world, L) => (doing(L, 'getup', U.rise), say(world, 'getup', { id: L.id }));

export function stepVurst(world, V, L, i, dt, q, up) {
  const h = world.horde;
  const s = Math.min(2, L.stage);
  const quick = U.quick[s];
  const fwd = () => [-Math.sin(h.yaw[i]), -Math.cos(h.yaw[i])];
  if (L.do === 'emerge') {
    // (from a long way back, on the tier above: up out of it; at the veil; through; and down)
    const t = U.come[4] - L.t;
    const [a, b, c, d] = U.come;
    const k = (x, y) => Math.max(0, Math.min(1, (t - x) / (y - x)));
    h.x[i] = U.at + (U.land[0] - U.at) * k(c, d), (h.yaw[i] = Math.PI);
    if (t < c) (h.z[i] = Z(40 - 12.4 * k(a * 0.7, b))), (h.y[i] = 2);
    else { const u = k(c, d); (h.z[i] = Z(27.6 + (U.land[1] - 27.6) * u)), (h.y[i] = 2 * (1 - u) + 4 * 2.2 * u * (1 - u)); }
    if (t >= b && !L.at_) (L.at_ = 1), say(world, 'grip', { id: L.id });
    if (t >= c - 0.25 && L.at_ === 1) (L.at_ = 2), say(world, 'rip', { id: L.id });
    if (t >= d && L.at_ === 2) (L.at_ = 3), (L.tore = tearAt(world, V, h.x[i], h.z[i])), say(world, 'slam', { id: L.id }), say(world, 'shielded', { id: L.id });
    if (L.t <= 0) doing(L, 'go'), (L.cd = 0.2), (L.tear = L.tore ? U.tear.first : U.tear.none);
    return;
  }
  if (L.do !== 'leap' && L.do !== 'charge') h.y[i] = Math.max(0, Math.min(2, groundUnder(h.x[i], h.z[i], 0.8, 0.2)));
  // (he's taller than the walkways are: whatever length of one he walks into, it's down)
  if (L.do !== 'emerge' && h.y[i] < HIGH) WALKS.forEach(([x0, x1, z0, z1], n) => {
    if (!world.gates[WALK_GATES[n]] || h.x[i] < x0 - 0.9 || h.x[i] > x1 + 0.9 || h.z[i] > Z(z0) + 0.9 || h.z[i] < Z(z1) - 0.9) return;
    (world.gates[WALK_GATES[n]] = 0), say(world, 'smash', { n: SMASHED + n, id: L.id });
  });
  L.tear = (L.tear ?? U.tear.first) - dt;
  if (!['wind', 'charge', 'leap'].includes(L.do)) L.sure = 0;
  if (L.do === 'dying') { if (L.t <= 0) L.gone = 1; return; }
  if (L.do === 'stun') { if (L.t <= 0) getup(world, L); return; }
  if (L.do === 'getup') {
    if (L.jammed && L.t > 0.7) (h.x[i] -= fwd()[0] * 2.4 * dt), (h.z[i] -= fwd()[1] * 2.4 * dt);
    if (L.t < 0.55 && !L.shield) (L.shield = L.full), say(world, 'shielded', { id: L.id });
    if (L.t <= 0) (L.jammed = 0), doing(L, 'go'), (L.cd = 0.35);
    return;
  }
  if (L.do === 'after') { if (L.t <= 0) doing(L, 'go'), (L.cd = L.queue ? 0.05 : U.rest[s]); return; }
  if (!q) return;
  const hit = (p, dmg, shove, x = h.x[i], z = h.z[i]) => {
    if (!ouch(world, p, dmg, x, z, true) || p.c.down) return;
    const d = Math.hypot(p.m.x - x, p.m.z - z) || 1;
    const [a, b] = [(p.m.x - x) / d + U.blow.side * (Math.sign(p.m.x) || 1), (p.m.z - z) / d];
    const l = Math.hypot(a, b) || 1;
    (p.m.vx = (a / l) * shove), (p.m.vz = (b / l) * shove), (p.m.vy = U.blow.up), (p.m.g = 0), (p.blown = U.blow.long);
    say(world, 'smacked', { p: p.id, x: r2(p.m.x), y: r2(p.m.y), z: r2(p.m.z) });
  };
  const all = () => [...world.players.values()].filter((p) => !p.c.down);
  const ring = (more = 0) => { const [x, z] = fwd(); const at = [h.x[i] + x * 1.7, h.y[i], h.z[i] + z * 1.7]; (V.f.waves ??= []).push({ x: at[0], y: at[1], z: at[2], r: 0.4, hit: new Set(), ring: U.slam.ring, wait: more }); say(world, 'toll', { id: L.id, x: r2(at[0]), y: r2(at[1]), z: r2(at[2]), far: U.slam.ring.far, v: U.slam.ring.v, wait: more }); return at; };
  const under = (at, r, dmg) => { for (const p of all()) if (Math.hypot(p.m.x - at[0], p.m.z - at[2]) < r && Math.abs(p.m.y - at[1]) < 2) hit(p, dmg, U.slam.shove, at[0], at[2]); };
  const after = (t) => doing(L, 'after', t * quick);

  if (L.do === 'wind') {
    const m = L.orb ? { x: L.orb.at[0], z: L.orb.at[2] } : q.m;
    if (L.t > U.charge.lock) { face(h, i, m.x - h.x[i], m.z - h.z[i], L.orb ? 5 : 3.6, dt); L.aim = h.yaw[i]; }
    if (L.t <= 0) doing(L, 'charge', 3), (L.hits = new Set()), say(world, 'charge', { id: L.id });
    return;
  }
  if (L.do === 'charge') return charge(world, V, L, i, dt, s, hit, all);
  if (L.do === 'raise') {
    if (L.t > 0.3) face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 1.8, dt);
    if (L.t <= 0) { const at = ring(); under(at, U.slam.under, U.slam.dmg); if (world.rand() < U.slam.twice[s]) doing(L, 'again', U.slam.again), say(world, 'warn', { id: L.id, w: 'again', long: U.slam.again, x: r2(h.x[i]), y: r2(h.y[i]), z: r2(h.z[i]), a: r2(h.yaw[i]) }); else after(U.slam.after); }
    return;
  }
  // (sometimes that's only the first of them: the Groom, Dec 29)
  if (L.do === 'again') {
    if (L.t <= 0) { const at = ring(); under(at, U.slam.under, U.slam.dmg), after(U.slam.after + 0.25); }
    return;
  }
  if (L.do === 'sweep') {
    if (L.t > 0.2) face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 2.4, dt);
    if (L.t <= 0) {
      for (const p of all()) { const d = Math.hypot(p.m.x - h.x[i], p.m.z - h.z[i]); if (d < U.sweep.near && Math.abs(p.m.y - h.y[i]) < 2 && (d < 1.4 || Math.abs(wrap(Math.atan2(-(p.m.x - h.x[i]), -(p.m.z - h.z[i])) - h.yaw[i])) < U.sweep.arc)) hit(p, U.sweep.dmg, U.sweep.shove); }
      say(world, 'swept_', { id: L.id }), after(U.sweep.after);
    }
    return;
  }
  if (L.do === 'rend') {
    if (L.t <= 0) {
      for (const p of all()) if (p.m.y < h.y[i] + 1.1 && L.lanes.some((a) => { const [x, z] = [p.m.x - h.x[i], p.m.z - h.z[i]]; const on = x * -Math.sin(a) + z * -Math.cos(a); return on > 0.5 && on < U.rend.long && Math.abs(x * Math.cos(a) - z * Math.sin(a)) < U.rend.wide; })) hit(p, U.rend.dmg, U.rend.shove);
      for (const f of V.f.all.values()) if (f.kind === SPACER && f.do !== 'out') { const n = slot(h, f.id); const [x, z] = [h.x[n] - h.x[i], h.z[n] - h.z[i]]; if (n >= 0 && L.lanes.some((a) => { const on = x * -Math.sin(a) + z * -Math.cos(a); return on > 0 && on < U.rend.long && Math.abs(x * Math.cos(a) - z * Math.sin(a)) < 1; })) (h.vy[n] = 7), doing(f, 'trip', 1.7); }
      say(world, 'rent', { id: L.id }), after(U.rend.after);
    }
    return;
  }
  if (L.do === 'leap') {
    const u = 1 - Math.max(0, L.t) / U.leap.long;
    const [a, b] = [L.from_, L.to_];
    (h.x[i] = a[0] + (b[0] - a[0]) * u), (h.z[i] = a[1] + (b[1] - a[1]) * u), (h.y[i] = 4 * U.leap.high * u * (1 - u));
    if (L.t <= 0) { h.y[i] = 0; const at = [h.x[i], 0, h.z[i]]; tearAt(world, V, h.x[i], h.z[i]), under(at, U.leap.under, U.slam.dmg), ring(), after(U.slam.after); }
    return;
  }
  // (coming for you)
  L.cd -= dt;
  const off = face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], U.turn, dt);
  if (q.d > 4.5) (h.x[i] = Math.max(IN[0], Math.min(IN[1], h.x[i] + fwd()[0] * U.walk * dt))), (h.z[i] = Math.max(Z(IN[3] - 3), Math.min(Z(IN[2]), h.z[i] + fwd()[1] * U.walk * dt)));
  if ((L.cd > 0 || off > 0.6) && !(L.tear <= 0 && nearestOrb(V, h.x[i], h.z[i]))) return;
  // (there's a bubble left: he'll have that open. Straight through it, or if there's something solid in the way, down on top of it)
  const orb = L.tear <= 0 ? nearestOrb(V, h.x[i], h.z[i]) : null;
  L.orb = null;
  if (orb) {
    (L.tear = U.tear.again), (L.queue = 0), (L.sure = 1), say(world, 'marked', { id: orb.id, long: U.tear.wind });
    const [x, z] = [orb.at[0], orb.at[2]];
    const far = Math.hypot(x - h.x[i], z - h.z[i]);
    if (far > 3 && clearLine(h.x[i], 1.9, h.z[i], x, 1.9, z)) return (L.orb = orb), (L.last = 'wind'), doing(L, 'wind', U.tear.wind), say(world, 'warn', { id: L.id, w: 'wind', long: U.tear.wind, lock: U.charge.lock, x: r2(h.x[i]), y: r2(h.y[i]), z: r2(h.z[i]), a: r2(h.yaw[i]) });
    (L.last = 'leap'), (L.from_ = [h.x[i], h.z[i]]), (L.to_ = [Math.max(IN[0], Math.min(IN[1], x)), Math.max(Z(21.5), Math.min(Z(IN[2]), z))]), (h.yaw[i] = Math.atan2(-(x - h.x[i]), -(z - h.z[i])));
    return doing(L, 'leap', U.leap.long), say(world, 'warn', { id: L.id, w: 'leap', long: U.leap.long, x: r2(L.to_[0]), y: 0, z: r2(L.to_[1]), a: 0 });
  }
  // (anybody he can see: not always the same one)
  const pick = [];
  const add = (what, w) => { if (what !== L.last) for (let n = 0; n < w; n++) pick.push(what); };
  if (q.d < U.sweep.near - 0.8) add('sweep', 4), add('raise', 3);
  else if (q.d < U.slam.near) add('raise', 3), add('wind', 2), add('rend', 1);
  else add('wind', 3), add('rend', 2), s > 0 && q.d > U.leap.from && add('leap', 3);
  const what = pick[Math.floor(world.rand() * pick.length)] ?? 'raise';
  (L.last = what), (L.queue = !L.queue && s === 2 && world.rand() < 0.55 ? 1 : 0);
  const say_ = (w, long, more) => { doing(L, w, long * quick), say(world, 'warn', { id: L.id, w, long: r2(long * quick), x: r2(h.x[i]), y: r2(h.y[i]), z: r2(h.z[i]), a: r2(h.yaw[i]), ...more }); };
  if (what === 'wind') say_('wind', U.charge.wind, { lock: U.charge.lock });
  if (what === 'raise') say_('raise', U.slam.wind);
  if (what === 'sweep') say_('sweep', U.sweep.wind);
  if (what === 'rend') {
    // (one of them at each of you, as far as they go round; or spread about whoever's nearest)
    const at = Math.atan2(-(q.m.x - h.x[i]), -(q.m.z - h.z[i]));
    const n = U.rend.lanes[s];
    L.lanes = Array.from({ length: n }, (_, k) => r2(at + (k - (n - 1) / 2) * U.rend.apart));
    for (const p of up) { const a = Math.atan2(-(p.m.x - h.x[i]), -(p.m.z - h.z[i])); if (Math.abs(wrap(a - at)) > U.rend.apart * n * 0.5 && L.lanes.length < n + 3) L.lanes.push(r2(a)); }
    h.yaw[i] = at, say_('rend', U.rend.wind, { lanes: L.lanes });
  }
  if (what === 'leap') {
    const p = up[Math.floor(world.rand() * up.length)];
    L.from_ = [h.x[i], h.z[i]], (L.to_ = [Math.max(IN[0], Math.min(IN[1], p.m.x + (p.m.vx ?? 0) * 0.4)), Math.max(Z(21.5), Math.min(Z(IN[2]), p.m.z + (p.m.vz ?? 0) * 0.4))]);
    h.yaw[i] = Math.atan2(-(L.to_[0] - h.x[i]), -(L.to_[1] - h.z[i]));
    doing(L, 'leap', U.leap.long), say(world, 'warn', { id: L.id, w: 'leap', long: U.leap.long, x: r2(L.to_[0]), y: 0, z: r2(L.to_[1]), a: 0 });
  }
}
function tearAt(world, V, x, z) {
  const f = nearestOrb(V, x, z);
  if (!f || Math.hypot(f.at[0] - x, f.at[2] - z) > U.tear.r) return false;
  return burst(world, f, true), true;
}
function charge(world, V, L, i, dt, s, hit, all) {
  const h = world.horde;
  const C = U.charge;
  const [dx, dz] = [-Math.sin(h.yaw[i]), -Math.cos(h.yaw[i])];
  const [x, z] = [h.x[i] + dx * C.run[s] * dt, h.z[i] + dz * C.run[s] * dt];
  h.y[i] = 0;
  for (const p of all()) if (!L.hits.has(p.id) && p.m.y < 2.4 && Math.hypot(p.m.x - x, p.m.z - z) < C.wide + 0.45) L.hits.add(p.id), hit(p, C.dmg, C.shove);
  // (or any of his own who are in the way)
  for (const f of [...V.f.all.values()]) {
    const n = f.kind === SPACER && !['out', 'stuck'].includes(f.do) ? slot(h, f.id) : -1;
    if (n < 0 || L.hits.has(f.id) || h.y[n] > 2.4 || Math.hypot(h.x[n] - x, h.z[n] - z) > 1.9) continue;
    const side = (h.x[n] - x) * -dz + (h.z[n] - z) * dx > 0 ? 1 : -1;
    L.hits.add(f.id), (f.kx = dx * 9 - dz * side * 10), (f.kz = dz * 9 + dx * side * 10), (h.vy[n] = 6), doing(f, 'trip', 1.7), say(world, 'trip', { id: f.id });
  }
  // (through a bubble, and it's open. If that's what he was after, that's far enough)
  if (tearAt(world, V, x, z) && L.orb) return (h.x[i] = x), (h.z[i] = z), (L.orb = null), doing(L, 'after', 0.7);
  const at = [x + dx * 1.2, z + dz * 1.2];
  let into = null;
  CRATES.slice(0, SMASHED).forEach(([a, b, c, d], n) => {
    if (!world.gates[COVER_GATES[n]] || at[0] < a - 0.7 || at[0] > b + 0.7 || at[1] < Z(d) - 0.7 || at[1] > Z(c) + 0.7) return;
    (world.gates[COVER_GATES[n]] = 0), say(world, 'smash', { n, id: L.id });
  });
  // (and the columns: down they come)
  COLUMNS.forEach(([a, b, c, d], n) => {
    if (!world.gates[COLUMN_GATES[n]] || at[0] < a - 1.2 || at[0] > b + 1.2 || at[1] < Z(d) - 1.2 || at[1] > Z(c) + 1.2) return;
    (world.gates[COLUMN_GATES[n]] = 0), say(world, 'smash', { n: SMASHED + WALKS.length + n, id: L.id });
  });
  eachBox(at[0] - 0.5, at[1] - 0.5, at[0] + 0.5, at[1] + 0.5, (b) => (!b.people && b.max.y > 1.6 && b.min.y < 1 && b.kind !== 'deckstep' && !WALK_GATES.includes(b.gate) && !COLUMN_GATES.includes(b.gate) ? ((into = 'jam'), true) : false));
  if (at[1] < Z(TIERS[0][3] - 0.4) || (at[1] < Z(TIERS[0][3] - 4.4) && FLIGHTS.some(([a, b, n]) => !n && at[0] > a - 0.6 && at[0] < b + 0.6))) into = 'jam';
  // (something in the way of what he's after: over the top of it, then)
  if (into === 'jam' && L.sure && L.orb) return (L.from_ = [h.x[i], h.z[i]]), (L.to_ = [L.orb.at[0], L.orb.at[2]]), (L.orb = null), doing(L, 'leap', U.leap.long), say(world, 'warn', { id: L.id, w: 'leap', long: U.leap.long, x: r2(L.to_[0]), y: 0, z: r2(L.to_[1]), a: 0 });
  if (into === 'jam') return (L.jammed = 1), say(world, 'jam', { id: L.id }), broken(world, V, L, U.jammed);
  if (x < IN[0] || x > IN[1] || z > Z(IN[2])) return doing(L, 'after', 0.8);
  (h.x[i] = x), (h.z[i] = z);
  if (L.t <= 0) doing(L, 'after', 0.7);
}
