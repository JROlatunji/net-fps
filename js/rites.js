// The three who came after he'd played level 3's last fight (the Groom, Dec 28: enemies that make others invulnerable; one that “coats the ground in ethereal fire”, and moves; and “hulks that slam the ground to throw you off the map”).
// The host's side; no three.js. foes.js has everybody else, and asks here; foeshapes.js and foeposes.js are what they look like. Who they are, and every number, is Claude's, NOT approved.
//   the Chaperone     stood off to one side with a hand out to somebody. While there's one watching, nobody can lay a finger on them. Kill it, and they reel
//   the Candlelighter never still. Throws a fan of flames at your feet, and the deck burns where they land. Franks burn too
//   the Bellringer    walks at you with a church bell; or jumps, if you're a long way off. Down it comes, and a ring runs out along the deck: jump it, or it throws you. Your jets might save you. He's open for a moment after
import { BELLRINGER, CHAPERONE, KINDS, SPACER, damageHotdog } from './horde.js';
import { clearLine, groundUnder, rayWall } from './geo.js';
import { add, doing, face, fire, ouch, rnd, say, slot, walk } from './foes.js';
import { edge, shift } from './tiers.js';

export const R = {
  candle: { run: 5.4, want: [9, 17], wind: 0.6, rest: [2, 3.2], v: 13, dmg: 16, fan: [-0.24, 0, 0.24], at: 2, hp: 210 },
  fire: { r: 2.5, long: 5.5, dps: 40, every: 0.25, most: 14 },
  bell: { run: 2.9, from: 5.6, wind: 1.05, open: 1.7, again: 1.6, hide: 0.3, crit: 1.5, ring: { far: 9.5, v: 11, dmg: 45, out: 11, up: 5 }, leap: { from: 11, every: 7, long: 1.25, high: 7, far: 26 } },
  gone: 1.1, // s everybody it was looking after reels for
};
const r1 = (v) => Math.round(v * 10) / 10;

// --- Who's being looked after. A Chaperone's `ward`: the number of a wall (lidwall.js), or somebody's id ---
export const watching = (V) => [...V.f.all.values()].filter((f) => f.kind === CHAPERONE && !f.ally && f.do !== 'out');
export function warded(V, f) {
  if (f.kind === CHAPERONE) return false;
  for (const c of V.f.all.values()) if (c.kind === CHAPERONE && !c.ally && (c.wall_ ? c.wall_ === f.wall : c.ward === f.id)) return true;
  return false;
}
export function chaperone(world, V, [x, y, z], yaw, { wall = 0, ward = 0, post = 0 }) {
  const f = add(world, V, CHAPERONE, x, y, z, { yaw, wall_: wall, ward, post });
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
  if (f.do !== 'watch') doing(f, 'watch');
  face(h, i, at[0] - h.x[i], at[2] - h.z[i], 4, dt);
}
export function wardAt(world, V, f) {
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
  // the ring off a bell, running out along the deck
  for (const w of F.waves ?? []) {
    const was = w.r;
    w.r += R.bell.ring.v * dt;
    for (const p of world.players.values()) {
      if (p.c.down || w.hit.has(p.id)) continue;
      const [x, z] = [p.m.x - w.x, p.m.z - w.z];
      const d = Math.hypot(x, z);
      if (d > w.r + 0.35 || d < was - 0.6 || Math.abs(p.m.y - w.y) > 0.55) continue;
      w.hit.add(p.id);
      const k = 1 - 0.35 * (d / R.bell.ring.far);
      ouch(world, p, R.bell.ring.dmg * k, w.x, w.z, true);
      if (!p.c.down) (p.m.vx = (x / (d || 1)) * R.bell.ring.out * k), (p.m.vz = (z / (d || 1)) * R.bell.ring.out * k), (p.m.vy = R.bell.ring.up), (p.m.g = 0), say(world, 'thrown', { p: p.id });
    }
    for (const f of F.all.values()) if (f.kind === SPACER && !w.hit.has(f.id) && !['out', 'stuck', 'trip'].includes(f.do)) {
      const i = slot(h, f.id);
      const [x, z] = [h.x[i] - w.x, h.z[i] - w.z];
      const d = Math.hypot(x, z);
      if (i < 0 || d > w.r || Math.abs(h.y[i] - w.y) > 0.6) continue;
      w.hit.add(f.id), (f.kx = (x / (d || 1)) * 11), (f.kz = (z / (d || 1)) * 11), (h.vy[i] = 5), doing(f, 'trip', 1.7);
    }
  }
  F.waves = (F.waves ?? []).filter((w) => w.r < R.bell.ring.far);
}

// --- The Bellringer ---
export function bell(world, V, f, i, dt, q) {
  const h = world.horde;
  const C = R.bell;
  const toll = () => {
    const at = [h.x[i] - Math.sin(h.yaw[i]) * 1.5, h.y[i], h.z[i] - Math.cos(h.yaw[i]) * 1.5];
    (V.f.waves ??= []).push({ x: at[0], y: at[1], z: at[2], r: 0.4, hit: new Set() });
    say(world, 'toll', { id: f.id, x: r1(at[0]), y: r1(at[1]), z: r1(at[2]) }), doing(f, 'open', C.open);
  };
  if (f.do === 'leap') {
    const u = 1 - Math.max(0, f.t) / C.leap.long;
    (h.x[i] = f.from_[0] + (f.to[0] - f.from_[0]) * u), (h.z[i] = f.from_[2] + (f.to[2] - f.from_[2]) * u);
    (h.y[i] = f.from_[1] + (f.to[1] - f.from_[1]) * u + 4 * C.leap.high * u * (1 - u)), (h.vy[i] = 0);
    if (f.t <= 0) h.y[i] = f.to[1], (f.leapt = world.time), toll();
    return;
  }
  if (f.do === 'open') { if (f.t <= 0) doing(f, 'go'), (f.cd = C.again); return; }
  if (!q) return;
  if (f.do === 'wind') { if (f.t > 0.35) face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 2.4, dt); if (f.t <= 0) toll(); return; }
  const off = face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 2.6, dt);
  if (q.d < C.from && Math.abs(q.m.y - h.y[i]) < 1.6 && f.cd <= 0 && off < 0.8) return doing(f, 'wind', C.wind), void say(world, 'raise', { id: f.id });
  // (a long way off, and he can see you've got somewhere to stand: there's a mark where he's coming down)
  if ((q.d > C.leap.from || Math.abs(q.m.y - h.y[i]) > 1.6) && q.d < C.leap.far && world.time - (f.leapt ?? f.born ?? (f.born = world.time)) > C.leap.every) {
    const d = q.d || 1;
    const to = [q.m.x - ((q.m.x - h.x[i]) / d) * 1.6, 0, q.m.z - ((q.m.z - h.z[i]) / d) * 1.6];
    to[1] = groundUnder(to[0], to[2], q.m.y + 0.8, 0.1);
    if (to[1] > -1 && !edge(to[0], to[1], to[2]) && rayWall(to[0], to[1] + 0.4, to[2], 0, 1, 0, 6) > 5) return (f.from_ = [h.x[i], h.y[i], h.z[i]]), (f.to = to), doing(f, 'leap', C.leap.long), void say(world, 'leap', { id: f.id, x: r1(to[0]), y: r1(to[1]), z: r1(to[2]) });
  }
  if (q.d > 3) walk(world, h, i, q.id, q.m, C.run, dt, 0.7);
}
// How much of a hit counts: not a lot, but for just after he's brought it down
export const belled = (f, dmg, crit) => dmg * (f.do === 'open' ? R.bell.crit * (crit ? 1.2 : 1) : R.bell.hide);
export const packRites = (world, V) => {
  const wd = watching(V).map((f) => { const p = wardAt(world, V, f); return p && [f.id, ...p.map(r1)]; }).filter(Boolean);
  let ho = 0;
  for (const f of V.f.all.values()) if (f.kind === CHAPERONE && f.post) ho |= 1 << (f.post - 1);
  const fi = (V.f.fires ?? []).map((o) => [o.id, r1(o.x), r1(o.y), r1(o.z), r1(o.t)]);
  return { ...(wd.length ? { wd } : {}), ...(ho ? { ho } : {}), ...(fi.length ? { fi } : {}) };
};
void KINDS, BELLRINGER;
