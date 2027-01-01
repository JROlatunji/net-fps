// The three who came after he'd played level 3's last fight (the Groom, Dec 28: enemies that make others invulnerable; one that “coats the ground in ethereal fire”, and moves; the hulk he wanted is Vurst: vurst.js).
// The host's side; no three.js. foes.js has everybody else, and asks here; foeshapes.js and foeposes.js are what they look like. Who they are, and every number, is Claude's, NOT approved.
//   the Chaperone     stood off to one side with a hand out to somebody. While there's one watching, nobody can lay a finger on them. Kill it, and they reel
//   the Candlelighter never still. Throws a fan of flames at your feet, and the deck burns where they land. Franks burn too
//   the Well-wisher   three lights going round its head; and then they come after you, one by one, wandering, and burst. Nothing's fired: they're sent. (The Franks had these, as fireworks. The Groom, Dec 28: “I liked the look and feel
//                     of the projectiles but don't want them to be rockets”, “recoloured to ethereal colours and given to a different cultist”)
import { CHAPERONE, SPACER, damageHotdog } from './horde.js';
import { clearLine, groundUnder } from './geo.js';
import { add, doing, face, fire, ouch, rnd, say, slot, walk } from './foes.js';
import { TIERS, Z, shift } from './tiers.js';

export const R = {
  chaperone: { reach: 13, back: 4.5, side: 6, run: 3.4 }, // m: no further than that from whoever it's looking after, or there's no light between them and they can be hurt (the Groom, Dec 29: “The chaperones cannot be so far away”); and where it likes to be: that far behind, that far off to one side
  candle: { run: 5.4, want: [9, 17], wind: 0.6, rest: [2, 3.2], v: 13, dmg: 16, fan: [-0.24, 0, 0.24], at: 2, hp: 210 },
  fire: { r: 2.5, long: 5.5, dps: 40, every: 0.25, most: 14 },
  wisher: { run: 3, want: [13, 21], far: 40, wind: 1.05, many: 3, gap: 0.34, rest: [2.4, 3.6], v: 13, dmg: 28, r: 2.9 },
  ring: { far: 9.5, v: 11, dmg: 45, out: 11, up: 5 }, // (a slam's, if it doesn't say: vurst.js does)
  gone: 1.1, // s everybody it was looking after reels for
};
const r1 = (v) => Math.round(v * 10) / 10;

// --- Who's being looked after. A Chaperone's `ward`: the number of a wall (lidwall.js), or somebody's id ---
// Does she protect it? The rule (the Groom, Jan 1): “if someone is shielded there's a visual link to the source”. So this is who can't be hurt, and it's who there's a line to (packRites), and there's nothing else that says
const holds = (c, f) => c.kind === CHAPERONE && !c.ally && c.near !== false && (c.flock ? c.flock === f.flock && (c.holds?.has(f.id) ?? true) : c.wall_ ? c.wall_ === f.wall : c.ward === f.id);
export function warded(V, f) {
  if (f.kind === CHAPERONE) return false;
  for (const c of V.f.all.values()) if (holds(c, f)) return true;
  return false;
}
export function chaperone(world, V, [x, y, z], yaw, { wall = 0, ward = 0 }) {
  const f = add(world, V, CHAPERONE, x, y, z, { yaw, wall_: wall, ward, floor: y });
  if (f) doing(f, 'out', 0.7);
  return f;
}
// (it's gone: so are they, nearly)
export function unwatched(world, V, f, e) {
  say(world, 'unward', { id: f.id, x: r1(e.x), y: r1(e.y ?? 0), z: r1(e.z) });
  for (const o of V.f.all.values()) if (o.kind !== CHAPERONE && (f.wall_ ? o.wall === f.wall_ : o.id === f.ward) && !warded(V, o) && !['out', 'reel', 'leap'].includes(o.do)) doing(o, 'reel', R.gone);
}
export function chaperoneStep(world, V, f, i, dt) {
  const h = world.horde;
  const at = wardAt(world, V, f);
  // (nobody left to look after: it'll come and see to you itself, then. By going: there's nothing else it does)
  if (!at) { if ((f.idle = (f.idle ?? 0) + dt) > 1.5) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, world.events, null, 'spent', world.time); return; }
  // (it keeps up with them, off to one side and a bit behind)
  const C = R.chaperone;
  const o = f.wall_ && V.walls?.find((q) => q.n === f.wall_);
  if (o) {
    const [s, c] = [-Math.sin(o.yaw), -Math.cos(o.yaw)];
    const e = f.e ?? 1;
    const to = { x: o.x - s * C.back - c * C.side * e, y: o.y, z: o.z - c * C.back + s * C.side * e };
    if (o.y < f.floor - 0.5 && TIERS.some((t) => t[4] === o.y)) f.floor = o.y; // (they've gone down: so does it)
    const T = TIERS.findLast((t) => f.floor >= t[4]);
    (to.x = Math.max(T[0] + 1, Math.min(T[1] - 1, to.x))), (to.z = Math.max(Z(T[3] - 1.2), Math.min(Z(T[2] + 1), to.z))), (to.y = f.floor);
    if (Math.hypot(to.x - h.x[i], to.z - h.z[i]) > 0.8) walk(world, h, i, 'chap' + f.id, to, C.run, dt, 0.4);
  }
  if (f.flock && Math.hypot(at[0] - h.x[i], at[2] - h.z[i]) > 5) walk(world, h, i, 'chap' + f.id, { x: at[0], y: h.y[i], z: at[2] }, C.run, dt, 0.4);
  f.near = Boolean(f.ward) || Math.hypot(at[0] - h.x[i], at[2] - h.z[i]) < C.reach;
  if (f.do !== 'watch') doing(f, 'watch');
  face(h, i, at[0] - h.x[i], at[2] - h.z[i], 4, dt);
}
export function wardAt(world, V, f) {
  // (everybody who was in the bubble with her: where they are, about)
  if (f.flock) { const h = world.horde; const all = [...V.f.all.values()].filter((q) => q.flock === f.flock && q.kind !== CHAPERONE).map((q) => slot(h, q.id)).filter((i) => i >= 0); const mid = (a) => all.reduce((t, i) => t + a[i], 0) / all.length; return all.length ? [mid(h.x), mid(h.y) + 1.6, mid(h.z)] : null; }
  if (f.wall_) { const o = V.walls?.find((q) => q.n === f.wall_); return o ? [o.x, o.y + 1.7, o.z] : null; }
  const i = slot(world.horde, f.ward);
  return i < 0 ? null : [world.horde.x[i], world.horde.y[i] + 1.8, world.horde.z[i]];
}

// --- The Candlelighter ---
export function candle(world, V, f, i, dt, q) {
  const h = world.horde;
  const C = R.candle;
  if (!q) return;
  if (f.do === 'wind') {
    face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 6, dt);
    if (f.t > 0) return;
    const from = [h.x[i] - Math.sin(h.yaw[i]) * 0.6, h.y[i] + 2.3, h.z[i] - Math.cos(h.yaw[i]) * 0.6];
    const t = Math.min(1.2, q.d / C.v) * 0.6;
    const to = [q.m.x + (q.m.vx ?? 0) * t, q.m.y + 0.05, q.m.z + (q.m.vz ?? 0) * t];
    for (const a of C.fan) {
      const [x, z] = [to[0] - from[0], to[2] - from[2]];
      const [c, s] = [Math.cos(a), Math.sin(a)];
      fire(world, V, 7, from, [from[0] + x * c - z * s, to[1], from[2] + x * s + z * c], C.v, C.dmg, f.id);
    }
    say(world, 'flames', { id: f.id });
    return doing(f, 'go'), void (f.cd = rnd(world, C.rest));
  }
  const see = q.d < 30 && clearLine(h.x[i], h.y[i] + 2.2, h.z[i], q.m.x, q.m.y + 1.2, q.m.z);
  if (f.cd <= 0 && see && q.d > 3) { const n = V.f.aim.get('c' + q.id) ?? 0; if (n < C.at) return V.f.aim.set('c' + q.id, n + 1), doing(f, 'wind', C.wind), void say(world, 'light', { id: f.id }); }
  // (round you, one way and then the other; and never still)
  const [x, z] = [(q.m.x - h.x[i]) / (q.d || 1), (q.m.z - h.z[i]) / (q.d || 1)];
  if ((f.turn = (f.turn ?? 2) - dt) <= 0) (f.turn = 1.2 + 2 * world.rand()), (f.way = world.rand() < 0.5 ? 1 : -1);
  if (!see && !f.isle) { const s = walk(world, h, i, q.id, q.m, C.run, dt); return void face(h, i, s.x, s.z, 7, dt); }
  const near = q.d < C.want[0] ? -1 : q.d > C.want[1] ? 0.7 : 0;
  const l = Math.hypot(1, near);
  const [a, b] = shift(h, i, ((-z * f.way + x * near) / l) * C.run * dt, ((x * f.way + z * near) / l) * C.run * dt, 0.4, false, 0.9);
  if (!a || !b) f.way = -f.way, (f.turn = 1);
  face(h, i, x, z, 6, dt);
}
// Where one lands, the deck's alight
export function alight(world, V, [x, y, z]) {
  const at = groundUnder(x, z, y + 0.8, 0.1);
  if (at < -1 || at < y - 3) return;
  const F = (V.f.fires ??= []);
  if (F.length >= R.fire.most) F.shift();
  F.push({ id: ++V.f.n, x, y: at, z, t: R.fire.long });
  say(world, 'alight', { x: r1(x), y: r1(at), z: r1(z) });
}
export const inFire = (V, x, y, z, more = 0) => (V.f.fires ?? []).some((o) => o.t > 0.3 && Math.hypot(o.x - x, o.z - z) < R.fire.r + more && Math.abs(o.y - y) < 0.7);
export function stepRites(world, V, dt) {
  { const h = world.horde;
  // (whoever was in the bubble with her: each has a line of light to her, and a shield, for as long as they're no further off than that. The Groom, Dec 31: “there's no visual connection”)
  for (const f of V.f.all.values()) if (f.kind === CHAPERONE && f.flock) { const i = slot(h, f.id); if (i >= 0) f.holds = new Set([...V.f.all.values()].filter((q) => { const n = q.flock === f.flock && q.kind !== CHAPERONE ? slot(h, q.id) : -1; return n >= 0 && Math.hypot(h.x[n] - h.x[i], h.z[n] - h.z[i]) < R.chaperone.reach; }).map((q) => q.id)); }
  }
  const F = V.f;
  const h = world.horde;
  for (const o of F.fires ?? []) o.t -= dt;
  F.fires = (F.fires ?? []).filter((o) => o.t > 0);
  if ((V.burnT = (V.burnT ?? 0) - dt) <= 0) {
    V.burnT = R.fire.every;
    if (F.fires.length) {
      for (const p of world.players.values()) if (!p.c.down && inFire(V, p.m.x, p.m.y, p.m.z)) ouch(world, p, R.fire.dps * R.fire.every, p.m.x, p.m.z + 0.01, true);
      for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === SPACER && inFire(V, h.x[i], h.y[i], h.z[i])) damageHotdog(h, i, 14, h.x[i], h.z[i] + 0.01, 0, 0, world.events, null, 'boom', world.time);
    }
  }
  // the ring off a slam, running out along the deck
  for (const w of F.waves ?? []) {
    if ((w.wait ?? 0) > 0) { w.wait -= dt; continue; }
    const Q = w.ring ?? R.ring;
    const was = w.r;
    w.r += Q.v * dt;
    for (const p of world.players.values()) {
      if (p.c.down || w.hit.has(p.id)) continue;
      const [x, z] = [p.m.x - w.x, p.m.z - w.z];
      const d = Math.hypot(x, z);
      if (d > w.r + 0.35 || d < was - 0.6 || Math.abs(p.m.y - w.y) > 0.55) continue;
      w.hit.add(p.id);
      const k = 1 - 0.35 * (d / Q.far);
      ouch(world, p, Q.dmg * k, w.x, w.z, true);
      if (!p.c.down) (p.m.vx = (x / (d || 1)) * Q.out * k), (p.m.vz = (z / (d || 1)) * Q.out * k), (p.m.vy = Q.up), (p.m.g = 0), say(world, 'thrown', { p: p.id });
    }
    for (const f of F.all.values()) if (f.kind === SPACER && !w.hit.has(f.id) && !['out', 'stuck', 'trip'].includes(f.do)) {
      const i = slot(h, f.id);
      const [x, z] = [h.x[i] - w.x, h.z[i] - w.z];
      const d = Math.hypot(x, z);
      if (i < 0 || d > w.r || Math.abs(h.y[i] - w.y) > 0.6) continue;
      w.hit.add(f.id), (f.kx = (x / (d || 1)) * 11), (f.kz = (z / (d || 1)) * 11), (h.vy[i] = 5), doing(f, 'trip', 1.7);
    }
  }
  F.waves = (F.waves ?? []).filter((w) => w.r < (w.ring ?? R.ring).far);
}

// --- The Well-wisher ---
// Stops, a good way off, with its arms up; the lights go round faster; and off they go, one after another, all over the place, to where you are. Then it's off somewhere else
export function wisher(world, V, f, i, dt, q) {
  const h = world.horde;
  const C = R.wisher;
  if (!q) return;
  if (f.do === 'aim') { face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 3, dt); if (f.t <= 0) (f.left = C.many), doing(f, 'fire', 0); return; }
  if (f.do === 'fire') {
    face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 2, dt);
    if (f.t > 0) return;
    if (f.left-- <= 0) return doing(f, 'go'), void ((f.cd = rnd(world, C.rest)), (f.to = null));
    const n = C.many - f.left - 2;
    const from = [h.x[i] + Math.cos(h.yaw[i]) * 0.35 * n, h.y[i] + 2.75, h.z[i] - Math.sin(h.yaw[i]) * 0.35 * n];
    const t = Math.min(1.6, q.d / C.v) * 0.7;
    fire(world, V, 6, from, [q.m.x + (q.m.vx ?? 0) * t + (world.rand() - 0.5) * 2, q.m.y + 0.6, q.m.z + (q.m.vz ?? 0) * t + (world.rand() - 0.5) * 2], C.v, C.dmg, f.id);
    f.t = C.gap;
    return;
  }
  const see = q.d < C.far && clearLine(h.x[i], h.y[i] + 2.6, h.z[i], q.m.x, q.m.y + 1.2, q.m.z);
  if (f.cd <= 0 && see && q.d > 5) { const n = V.f.aim.get('r' + q.id) ?? 0; if (n < 2) return V.f.aim.set('r' + q.id, n + 1), doing(f, 'aim', C.wind), void say(world, 'wishes', { id: f.id }); }
  const [x, z] = [(q.m.x - h.x[i]) / (q.d || 1), (q.m.z - h.z[i]) / (q.d || 1)];
  if (!see) { const s = walk(world, h, i, q.id, q.m, C.run, dt, 0.45); return void face(h, i, s.x, s.z, 4, dt); }
  if ((f.turn = (f.turn ?? 0) - dt) <= 0) (f.turn = 1.5 + 2 * world.rand()), (f.way = world.rand() < 0.5 ? 1 : -1);
  const near = q.d < C.want[0] ? -1 : q.d > C.want[1] ? 0.8 : 0;
  const l = Math.hypot(0.7, near) || 1;
  const [a, b] = shift(h, i, ((-z * f.way * 0.7 + x * near) / l) * C.run * dt, ((x * f.way * 0.7 + z * near) / l) * C.run * dt, 0.45, false, 0.9);
  if (!a || !b) f.way = -f.way;
  face(h, i, x, z, 4, dt);
}
export const packRites = (world, V) => {
  // [a Chaperone, where the middle of them is, and everybody there's a line to from her]. One line each: from whoever's nearest, if there are two of them at it. Or with nobody after that, it's one of the bosses she's got
  const h = world.horde;
  const all = [...V.f.all.values()], hers = new Map(all.filter((c) => c.kind === CHAPERONE).map((c) => [c, []]));
  const off = (c, f) => { const [a, b] = [slot(h, c.id), slot(h, f.id)]; return a < 0 || b < 0 ? 1e9 : Math.hypot(h.x[a] - h.x[b], h.z[a] - h.z[b]); };
  for (const f of all) { if (f.kind === CHAPERONE) continue; const c = [...hers.keys()].filter((q) => holds(q, f)).sort((a, b) => off(a, f) - off(b, f))[0]; if (c) hers.get(c).push(f.id); }
  const wd = [...hers].filter(([c, who]) => who.length || (c.ward && !c.ally && c.near !== false)).map(([c, who]) => { const p = wardAt(world, V, c); return p && [c.id, ...p.map(r1), ...who]; }).filter(Boolean);
  // (Ghrill's choir, and her: a line each. The same rule: js/concert.js)
  const her = V.boss?.what === 'ghrill' && !V.boss.dead ? slot(h, V.boss.id) : -1;
  if (her >= 0 && !['come', 'dying'].includes(V.boss.do)) for (const f of all) if (f.stall !== undefined && f.do !== 'rise') wd.push([f.id, r1(h.x[her]), r1(h.y[her] + 3.1), r1(h.z[her])]);
  const fi = (V.f.fires ?? []).map((o) => [o.id, r1(o.x), r1(o.y), r1(o.z), r1(o.t)]);
  return { ...(wd.length ? { wd } : {}), ...(fi.length ? { fi } : {}) };
};
