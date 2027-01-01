// Vurst, in level 3's last fight, made again (the Groom, Dec 28: he “just blinks into existence. he is also just a bullet sponge and is very boring. he has bad attacks that aren't telegraphed or dangerous, and his animations are
// terrible”; the slam that the Bellringer had is his now; and there wants to be “a clear connection between Vurst and the wall… possibly through a force shield colour”). The host's side; no three.js. vurstpose.js is how he
// moves, vurstview.js what's round him, warnings.js what's drawn on the deck before anything lands. How he does it, and every number, is Claude's, NOT approved.
//   Dec 31, the Groom's: he eats bubbles, and that's his shield. He comes down on one. Shoot the shield off and he's on his knees, looking at the next; then he runs for it, and there's no stopping him, but it's him you're hurting now.
//   Get it open before he's there and he goes without. When there are none left, he's nothing. Each third of him that goes, a third of the veil goes with it.
import { balanceFor } from './cakebalance.js';
import { COLUMNS, COLUMN_GATES, COVER_GATES, CRATES, FLIGHTS, SMASHED, TIERS, WALKS, Z } from './tiers.js';
import { SPACER } from './horde.js';
import { groundUnder } from './geo.js';
import { once } from './overheard.js';
import { burst, doing, face, nearestOrb, ouch, say, slot, wrap } from './foes.js';

export const U = {
  at: -9.6, // m across: where he comes through. Straight down beside the far bubble in the chapel, where everybody can see what he does to it; and then he's after the rest of them (the Groom, Dec 30 and 31)
  land: [-9.6, 21.8],
  third: 235, shield: 210, // for each of you (to the 0.9)
  come: [0.9, 2.5, 3.5, 4.2, 5.6], // s in: up out of the deck, behind the veil; at it, with his hands in it; through it; down; and on you
  walk: 3.4, turn: 2.7, rest: [1.15, 0.85, 0.55], quick: [1, 0.88, 0.76], // (each third: how long he waits, and how long he takes over it)
  charge: { wind: 1.05, lock: 0.32, run: [15, 17, 19], long: 34, wide: 1.5, dmg: 62, shove: 31, jam: 1.2 },
  slam: { wind: 1.0, after: 0.95, near: 9, dmg: 50, again: 0.62, twice: [0.3, 0.45, 0.65], ring: { far: 15, v: 12.5, dmg: 38, out: 19, up: 6.6 }, under: 2.8, shove: 27 },
  sweep: { wind: 0.62, after: 0.75, near: 6.6, arc: 1.15, dmg: 52, shove: 32 },
  rend: { wind: 1.1, after: 0.9, lanes: [3, 5, 5], apart: 0.3, long: 27, wide: 1, dmg: 50, shove: 13,
    // (and they stay up: the Groom, Jan 1. s; what stood in them does to you, a second, and how often; m either side; m high: you can go over them)
    stay: 4, dps: 40, every: 0.25, in: 0.8, high: 1.1 },
  leap: { from: 9, far: 30, long: 1.2, high: 8, under: 2.8 },
  blow: { up: 7.6, long: 0.7, side: 0.9 }, // (whatever he hits you with, you go flying: the Groom, Dec 29: “Vurst doesn't actually smack people off the platform, his attacks need more power”. m/s up; s till you can do anything about it, and then you've your jets; and how much of it's to whichever side's nearer)
  // He eats bubbles (the Groom, Dec 31: “can he eat them to gain shield? He'll then go for another bubble when his shield bursts”). share: how much of a shield one's worth, by how big it is; run: m/s, a bit less than you can; wide: m, of him, on the way
  share: (r) => 0.5 + 0.25 * (r - 3), run: 7.5, wide: 1.9, barge: 38,
  // (he's got his hands in it, and it's going down: it's his at `gulp`. Get its heart before that, and it isn't. “It's not obvious that Vurst steals shields, because there's no animation for him to do that”: the Groom, Dec 31.
  // more: with every one he's had he's bigger, he waits less, and it all comes out of him in a ring when it's down. So each he gets is worse for you, and each you get to first is better: his)
  eat: { reach: 1.4, gulp: 1.8, long: 3.3 }, more: 0.22, harder: 0.3, // (harder: and every one after the first, he hits this much harder)
 
  press: 0.3, starved: 0.5, // (the more of you there are, the less of a breather he takes: that's how he's hard for eight of you, and not by taking all night to shoot. And with nothing left to eat, less again)
  stun: 3, sooner: 0.75, longer: 1.4, jammed: 3.2, rise: 1.5, dying: 3.6, // (sooner: with another of them to go to, he's up quicker. longer: and with none, he's down for a good while. So a bubble left for him's always worse for you)
};
const r2 = (v) => Math.round(v * 100) / 100;
const IN = [-29, 29, 1.8, 25.4]; // where he can go: [x0, x1, z0, z1]
export const BUSY = ['emerge', 'stun', 'getup', 'dying', 'eat'];

export function wakeVurst(world, V, L, many) {
  const n = (many > 1 ? many ** 0.9 : 0.48) * balanceFor(many).boss[0] * (V.ease ?? 1);
  Object.assign(L, { shield: 0, ate: 0, full: Math.round(U.shield * n), meal: null, last: '', tired: 0 });
  doing(L, 'emerge', U.come[4]);
  say(world, 'emerge', { id: L.id });
}
// How much of a hit counts (bosses.js guardBoss): it's his shield, while he has one; and then it's him, whatever he's doing. Gives nothing, or that he's still here
export function guardVurst(world, V, L, dmg, crit) {
  if (L.do === 'emerge' || L.do === 'dying') return 0;
  if (L.shield > 0) {
    L.shield -= dmg;
    if (L.shield <= 0) kneel(world, V, L, U.stun);
    return 0.001;
  }
  L.hp = Math.max(0, L.hp - dmg * (crit ? 1.25 : 0.8));
  // (each third of him that goes, a third of the wall goes with it)
  while (L.stage < L.parts && L.hp <= L.max - L.part * (L.stage + 1)) L.stage++, say(world, 'third', { id: L.id, who: 'vurst', n: L.stage });
  if (L.hp <= 0) doing(L, 'dying', U.dying), say(world, 'dying', { id: L.id });
  return 0.001;
}
// Down on his knees. And looking at the next one he'll have: whichever's farthest off, so there's time to get there first
function kneel(world, V, L, long) {
  const h = world.horde;
  const i = slot(h, L.id);
  (L.shield = 0), (L.queue = 0), (L.orb = null);
  L.meal = (V.orbs ?? []).filter((f) => f.dome > 0).sort((a, b) => Math.hypot(b.at[0] - h.x[i], b.at[2] - h.z[i]) - Math.hypot(a.at[0] - h.x[i], a.at[2] - h.z[i]))[0] ?? null;
  doing(L, 'stun', (long *= L.meal ? U.sooner : U.longer));
  if (L.meal) say(world, 'marked', { id: L.meal.id, long: long + 6 }), once(world, V, 'gulp4');
  say(world, 'bare', { id: L.id, x: r2(h.x[i]), y: r2(h.y[i]), z: r2(h.z[i]) });
}
// That's one of them gone, and he's got his shield. Whoever was in it's after you (foes.js burst)
function eat(world, V, L, f) {
  L.shield = Math.max(1, Math.round(L.full * U.share(f.R)));
  (L.meal = null), L.ate++;
  burst(world, f, true);
  say(world, 'eaten', { id: L.id, x: r2(f.at[0]), y: r2(f.at[1]), z: r2(f.at[2]) }), say(world, 'shielded', { id: L.id });
}
// At it: he's got hold of it, and it's going down
function bite(world, V, L, f) {
  L.meal = f, doing(L, 'eat', U.eat.long), (L.ate_ = 0);
  say(world, 'eating', { id: L.id, orb: f.id });
  once(world, V, L.ate ? 'gulp6' : 'gulp2');
}
const getup = (world, L) => ((L.meal = null), doing(L, 'getup', U.rise), say(world, 'getup', { id: L.id }));

// What came up out of the deck, and is still there: is (x, y, z) in it? more: m further out
export const inTeeth = (V, x, y, z, more = 0) => (V.f.teeth ?? []).some((r) => y > r.y - 1 && y < r.y + U.rend.high && r.lanes.some((a) => { const [dx, dz] = [x - r.x, z - r.z]; const on = dx * -Math.sin(a) + dz * -Math.cos(a); return on > 0.9 && on < U.rend.long && Math.abs(dx * Math.cos(a) - dz * Math.sin(a)) < U.rend.in + more; }));
function stepTeeth(world, V, dt) {
  const { f } = V;
  if (!f.teeth?.length) return;
  for (const r of f.teeth) r.t -= dt;
  f.teeth = f.teeth.filter((r) => r.t > 0);
  if ((f.teethT = (f.teethT ?? 0) - dt) > 0) return;
  f.teethT = U.rend.every;
  for (const p of world.players.values()) if (!p.c.down && inTeeth(V, p.m.x, p.m.y, p.m.z)) ouch(world, p, U.rend.dps * U.rend.every, p.m.x, p.m.z + 0.01, true);
}

export function stepVurst(world, V, L, i, dt, q, up) {
  const h = world.horde;
  // (they go when he does)
  if (L.do === 'dying') V.f.teeth = []; else stepTeeth(world, V, dt);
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
    if (t >= d && L.at_ === 2) (L.at_ = 3), say(world, 'slam', { id: L.id }), land(world, V, L);
    if (L.t > 0) return;
    const f = nearestOrb(V, h.x[i], h.z[i]);
    if (f && Math.hypot(f.at[0] - h.x[i], f.at[2] - h.z[i]) < f.R + 3) return bite(world, V, L, f);
    // (it's the first thing he does, whatever's left: “he always goes for a bubble as his first action. If we're fast enough we can pop all of them to starve him of a shield, but it's dangerous”: the Groom, Jan 2. And if you have, he's got nothing)
    if (f) return (L.meal = f), say(world, 'marked', { id: f.id, long: 7 }), once(world, V, 'gulp4'), doing(L, 'charge', 9), (L.hits = new Set()), void say(world, 'charge', { id: L.id });
    return doing(L, 'go'), void (L.cd = 0.6);
  }
  if (L.do !== 'leap' && L.do !== 'charge') h.y[i] = Math.max(0, Math.min(2, groundUnder(h.x[i], h.z[i], 0.8, 0.2)));
  if (L.do === 'dying') { if (L.t <= 0) L.gone = 1; return; }
  if (L.do === 'stun') {
    if (L.meal?.dome > 0 && L.t < U.stun * U.sooner - 0.5) face(h, i, L.meal.at[0] - h.x[i], L.meal.at[2] - h.z[i], 3, dt); // (he can't take his eyes off it)
    if (L.t > 0) return;
    if (!(L.meal?.dome > 0)) return getup(world, L);
    // (and off he goes. There's no stopping him: it's him you're hurting, though)
    return doing(L, 'charge', 9), (L.hits = new Set()), say(world, 'charge', { id: L.id });
  }
  if (L.do === 'eat') {
    const t = U.eat.long - L.t;
    const f = L.meal;
    if (f) {
      // (somebody's got to the heart of it first)
      if (!(f.dome > 0)) return once(world, V, 'gulp5'), kneel(world, V, L, U.stun);
      face(h, i, f.at[0] - h.x[i], f.at[2] - h.z[i], 7, dt);
      if (t >= U.eat.gulp) eat(world, V, L, f);
    } else if (!L.ate_ && t > U.eat.gulp + 1.05) {
      L.ate_ = 1, (V.f.waves ??= []).push({ x: h.x[i], y: h.y[i], z: h.z[i], r: 0.4, hit: new Set(), ring: U.slam.ring, wait: 0 });
      say(world, 'toll', { id: L.id, x: r2(h.x[i]), y: r2(h.y[i]), z: r2(h.z[i]), far: U.slam.ring.far, v: U.slam.ring.v, wait: 0 }), once(world, V, 'gulp3');
    }
    if (L.t <= 0) doing(L, 'go'), (L.cd = 0.35);
    return;
  }
  if (L.do === 'getup') {
    if (L.jammed && L.t > 0.7) (h.x[i] -= fwd()[0] * 2.4 * dt), (h.z[i] -= fwd()[1] * 2.4 * dt);
    if (L.t <= 0) (L.jammed = 0), doing(L, 'go'), (L.cd = 0.35);
    return;
  }
  if (L.do === 'after') { if (L.t <= 0) doing(L, 'go'), (L.cd = L.queue ? 0.05 : rest(V, L, up, s)); return; }
  if (!q) return;
  const hit = (p, dmg, shove, x = h.x[i], z = h.z[i]) => {
    if (!ouch(world, p, Math.round(dmg * (1 + U.harder * Math.max(0, L.ate - 1))), x, z, true) || p.c.down) return;
    const d = Math.hypot(p.m.x - x, p.m.z - z) || 1;
    const [a, b] = [(p.m.x - x) / d + U.blow.side * (Math.sign(p.m.x) || 1), (p.m.z - z) / d];
    const l = Math.hypot(a, b) || 1;
    (p.m.vx = (a / l) * shove), (p.m.vz = (b / l) * shove), (p.m.vy = U.blow.up), (p.m.g = 0), (p.blown = U.blow.long);
    say(world, 'smacked', { p: p.id, x: r2(p.m.x), y: r2(p.m.y), z: r2(p.m.z) });
  };
  const all = () => [...world.players.values()].filter((p) => !p.c.down);
  const ring = (more = 0) => { const [x, z] = fwd(); const at = [h.x[i] + x * 1.7, h.y[i], h.z[i] + z * 1.7]; (V.f.waves ??= []).push({ x: at[0], y: at[1], z: at[2], r: 0.4, hit: new Set(), ring: U.slam.ring, wait: more }); say(world, 'toll', { id: L.id, x: r2(at[0]), y: r2(at[1]), z: r2(at[2]), far: U.slam.ring.far, v: U.slam.ring.v, wait: more }); return at; };
  const under = (at, r, dmg) => { for (const p of all()) if (Math.hypot(p.m.x - at[0], p.m.z - at[2]) < r && Math.abs(p.m.y - at[1]) < 2) hit(p, dmg, U.slam.shove, at[0], at[2]); };
  const after = (t) => doing(L, 'after', (t * quick) / (1 + 0.06 * (Math.min(8, up.length) - 1)));

  if (L.do === 'wind') {
    const { m } = q;
    if (L.t > U.charge.lock) { face(h, i, m.x - h.x[i], m.z - h.z[i], 3.6, dt); L.aim = h.yaw[i]; }
    if (L.t <= 0) doing(L, 'charge', 3), (L.hits = new Set()), say(world, 'charge', { id: L.id });
    return;
  }
  if (L.do === 'charge' && L.meal) return dash(world, V, L, i, dt, hit, all);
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
      (V.f.teeth ??= []).push({ x: h.x[i], y: h.y[i], z: h.z[i], lanes: L.lanes, t: U.rend.stay }), (V.f.teethT = U.rend.every);
      say(world, 'rent', { id: L.id }), after(U.rend.after);
    }
    return;
  }
  if (L.do === 'leap') {
    const u = 1 - Math.max(0, L.t) / U.leap.long;
    const [a, b] = [L.from_, L.to_];
    (h.x[i] = a[0] + (b[0] - a[0]) * u), (h.z[i] = a[1] + (b[1] - a[1]) * u), (h.y[i] = 4 * U.leap.high * u * (1 - u));
    if (L.t <= 0) { h.y[i] = 0; const at = [h.x[i], 0, h.z[i]]; under(at, U.leap.under, U.slam.dmg), ring(), after(U.slam.after); }
    return;
  }
  // (coming for you)
  L.cd -= dt;
  const off = face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], U.turn, dt);
  if (q.d > 4.5) (h.x[i] = Math.max(IN[0], Math.min(IN[1], h.x[i] + fwd()[0] * U.walk * dt))), (h.z[i] = Math.max(Z(IN[3] - 3), Math.min(Z(IN[2]), h.z[i] + fwd()[1] * U.walk * dt)));
  if (L.cd > 0 || off > 0.6) return;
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
// He's down: beside the bubble that was waiting for him; and everything on the deck that's not a pillar's gone flying
function land(world, V, L) {
  CRATES.slice(0, SMASHED).forEach((_, n) => { if (world.gates[COVER_GATES[n]]) (world.gates[COVER_GATES[n]] = 0), say(world, 'smash', { n, id: L.id }); });
}
const pillar = (world, L, at) => {
  const n = COLUMNS.findIndex(([a, b, c, d], k) => world.gates[COLUMN_GATES[k]] && at[0] > a - 0.9 && at[0] < b + 0.9 && at[1] > Z(d) - 0.9 && at[1] < Z(c) + 0.9);
  if (n >= 0) (world.gates[COLUMN_GATES[n]] = 0), say(world, 'smash', { n: SMASHED + WALKS.length + n, id: L.id });
  return n >= 0;
};
const rest = (V, L, up, s) => (U.rest[s] / ((1 + U.press * (Math.min(8, up.length) - 1)) * (1 + U.more * (L.ate ?? 0)))) * (L.shield <= 0 && !(V.orbs ?? []).some((f) => f.dome > 0) ? U.starved : 1);
// After his next one: straight at it, through anything. Get it open before he's there, and he's got nothing: down he goes again
function dash(world, V, L, i, dt, hit, all) {
  const h = world.horde;
  const f = L.meal;
  if (!(f.dome > 0)) return once(world, V, 'gulp5'), kneel(world, V, L, U.stun);
  const [x, z] = [f.at[0] - h.x[i], f.at[2] - h.z[i]];
  const d = Math.hypot(x, z) || 1;
  h.yaw[i] = Math.atan2(-x, -z), (h.y[i] = 0);
  (h.x[i] += (x / d) * Math.min(d, U.run * dt)), (h.z[i] += (z / d) * Math.min(d, U.run * dt));
  pillar(world, L, [h.x[i] + (x / d) * 1.4, h.z[i] + (z / d) * 1.4]);
  for (const p of all()) if (!L.hits.has(p.id) && p.m.y < 2.4 && Math.hypot(p.m.x - h.x[i], p.m.z - h.z[i]) < U.wide) L.hits.add(p.id), hit(p, U.barge, U.charge.shove * 0.7);
  if (d < f.R + U.eat.reach) say(world, 'slam', { id: L.id }), bite(world, V, L, f);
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
  const at = [x + dx * 1.4, z + dz * 1.4];
  // (a pillar's good for one of these: it stops him, and down it comes. If he's no shield on, that's him on his knees)
  if (pillar(world, L, at)) return L.shield > 0 ? (say(world, 'jam', { id: L.id }), doing(L, 'after', 1)) : ((L.jammed = 1), say(world, 'jam', { id: L.id }), kneel(world, V, L, U.jammed));
  if (at[1] < Z(TIERS[0][3] - 0.4) || (at[1] < Z(TIERS[0][3] - 4.4) && FLIGHTS.some(([a, b, n]) => !n && at[0] > a - 0.6 && at[0] < b + 0.6))) return doing(L, 'after', 0.8);
  if (x < IN[0] || x > IN[1] || z > Z(IN[2])) return doing(L, 'after', 0.8);
  (h.x[i] = x), (h.z[i] = z);
  if (L.t <= 0) doing(L, 'after', 0.7);
}
