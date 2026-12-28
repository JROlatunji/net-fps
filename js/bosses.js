// The three, in level 3's last fight as a gunfight (docs/level-3-gunfight.md, “The bosses”; the Groom: “challenging but brief”). About 30 s each: one idea, three times, quicker each time, and it doesn't take
// longer for a bigger group. The host's side, no three.js. All of the numbers are Claude's, NOT approved.
//   Vurst     charges. He goes through anything low; but a wall, or a tall crate, and he's stuck in it, with his light showing
//   Fûtlong   looks. It's a burning lane that swings across the tier. While his eye's open you can shoot it, and enough of that shuts it
//   Ghrill    sings, and the magnet runs down. She's in a cake dome. In, break it, hit her; at half she's gone, and back on the other side with another
import { CARVER, CHASING, KNEELER, SPACER, damageHotdog, MASTER, STARER, removeHotdog, spawnHotdog } from './horde.js';
import { clearLine, eachBox } from './geo.js';
import { COVER_GATES, CRATES, FLIGHTS, HILL, SMASHED, TIERS, Z } from './tiers.js';
import { doing, ouch, dropDome, domeOver, face, fire, rnd, say, slot, wrap } from './foes.js';

export const B = {
  vurst: { third: 225, wind: [1, 0.82, 0.66], run: [13, 14.5, 16], jam: [4.4, 3.9, 3.4], walk: 3, rest: [1.1, 0.8, 0.6], dmg: 75, shove: 13, r: 1.15 },
  futlong: { third: 185, wind: 0.8, long: [3.5, 3.1, 2.8], wide: [0.62, 0.75, 0.9], lane: 0.075, dps: 190, them: 210, range: 62, rest: [1.9, 1.5, 1.2], shut: 1.8, kick: [3.4, 0.55, 50, 10] },
  ghrill: { half: 330, dome: 4.9, side: 10.4, z: 50.6, every: 2.4, dmg: 24, v: 15, reel: 2.4, gone: 1.7, hush: 1.1 },
};
const KIND = { vurst: CARVER, futlong: STARER, ghrill: MASTER };
export const BOSSES = ['vurst', 'futlong', 'ghrill'];
const r1 = (v) => Math.round(v * 10) / 10;

export function wakeBoss(world, V, what, many) {
  const h = world.horde;
  const at = { vurst: [0, 0, Z(15.5)], futlong: [0, 4, Z(55)], ghrill: [B.ghrill.side, 4, Z(B.ghrill.z)] }[what];
  const i = spawnHotdog(h, KIND[what], { kind: 'walk', x: at[0], y: at[1], z: at[2], yaw: Math.PI, spread: 0 }, true, world.rand);
  if (i < 0) return null;
  (h.y[i] = at[1]), (h.state[i] = CHASING);
  const part = Math.round((B[what].third ?? B[what].half) * (many > 1 ? many ** 0.9 : 0.6));
  const parts = what === 'ghrill' ? 2 : 3;
  const L = { id: h.id[i], what, part, parts, stage: 0, hp: part * parts, max: part * parts, do: 'come', t: 1.5, n: 0, cd: 1, at, side: 1, aim: 0 };
  h.hp[i] = 1e6; // (how much it's got left is ours to say: guardBoss)
  V.boss = now = L;
  say(world, 'up', { id: L.id, who: what });
  if (what === 'ghrill') home(world, V, L);
  V.bossGuard = guardBoss, (V.lights = lights), (V.domeGone = (id) => { if (V.boss?.id === id) doing(V.boss, 'reel', B.ghrill.reel); });
  return L;
}
function home(world, V, L) {
  L.dome = dropDome(world, V, [L.side * B.ghrill.side, 4, Z(B.ghrill.z)], B.ghrill.dome, 2.1)?.id;
}
let now = null;
const V_ = (h, i) => now?.id === h.id[i] && now.do === 'jam';
function lights(h, i) {
  const s = -Math.sin(h.yaw[i]);
  const c = -Math.cos(h.yaw[i]);
  const at = (up, out, r) => [h.x[i] + s * out, h.y[i] + up, h.z[i] + c * out, r];
  // (stuck, it's his back you've got: and there's the light, coming through the cracks in it)
  if (h.kind[i] === CARVER && V_(h, i)) return at(3.1, -0.75, 0.95);
  return h.kind[i] === CARVER ? at(4.4, 0.9, 0.75) : h.kind[i] === STARER ? at(5.55, 0.6, 0.62) : at(4.5, 0.4, 0.62);
}
// How much of a hit counts; and what happens when it's lost another third
export function guardBoss(world, V, id, dmg, by, cause) {
  const L = V.boss;
  if (!L || L.id !== id || L.dead || L.do === 'gone' || L.do === 'come') return 0;
  const crit = cause === 'gun' && V.f.last?.by === by && V.f.last?.crit;
  if (cause !== 'gun' && cause !== 'cast') dmg *= 0.35;
  const open = L.what === 'vurst' ? L.do === 'jam' : L.what === 'futlong' ? L.do === 'stare' : true;
  if (!open) dmg *= 0.12;
  else if (L.what === 'futlong' && !crit) dmg *= 0.55;
  if (L.what === 'ghrill' && crit && L.do === 'sing') doing(L, 'reel', B.ghrill.hush);
  const floor = L.max - L.part * (L.stage + 1);
  L.hp = Math.max(open ? floor : floor + 1, L.hp - dmg);
  if (L.hp > floor) return 0.001;
  // (that's another third of him)
  L.stage++;
  say(world, 'third', { id, who: L.what, n: L.stage });
  if (L.stage >= L.parts) { (L.dead = true), (L.hp = 0); return 1e9; }
  if (L.what === 'ghrill') { doing(L, 'gone', B.ghrill.gone), say(world, 'vanish', { id }); V.kneelers?.(3); }
  else doing(L, L.what === 'futlong' ? 'shut' : 'rise', L.what === 'futlong' ? B.futlong.shut : 1.1);
  return 0.001;
}

export function stepBoss(world, V, dt, up) {
  const L = V.boss;
  if (!L || L.dead) return;
  const h = world.horde;
  const i = slot(h, L.id);
  if (i < 0) return void (L.dead = true);
  (h.hp[i] = 1e6), (h.frozen[i] = 0), (h.kx[i] = h.kz[i] = 0), (h.state[i] = CHASING);
  L.t -= dt;
  const near = up.reduce((a, p) => { const d = Math.hypot(p.m.x - h.x[i], p.m.z - h.z[i]); return !a || d < a.d ? { p, m: p.m, d } : a; }, null);
  ({ vurst, futlong, ghrill })[L.what](world, V, L, i, dt, near, up);
}
const knock = (world, h, i, p, dmg, shove) => { if (ouch(world, p, dmg, h.x[i], h.z[i], true) && !p.c.down) { const d = Math.hypot(p.m.x - h.x[i], p.m.z - h.z[i]) || 1; (p.m.vx += ((p.m.x - h.x[i]) / d) * shove), (p.m.vz += ((p.m.z - h.z[i]) / d) * shove), (p.m.vy = Math.max(p.m.vy, 3.6)), (p.m.g = 0); } };

function vurst(world, V, L, i, dt, q) {
  const h = world.horde;
  const C = B.vurst;
  const s = Math.min(2, L.stage);
  const [x0, x1, z0, z1] = [-26.4, 26.4, 1.6, 22.4];
  h.y[i] = L.do === 'come' ? 14 * Math.max(0, L.t - 0.7) : 0;
  if (L.do === 'come') { if (L.t <= 0.7 && !L.down) (L.down = 1), say(world, 'slam', { id: L.id }); if (L.t <= 0) doing(L, 'go'), (L.cd = 0.5); return; }
  if (['rise', 'jam', 'skid', 'rest'].includes(L.do)) {
    if (L.do === 'rise' && L.free) (h.x[i] -= -Math.sin(h.yaw[i]) * 1.6 * dt), (h.z[i] -= -Math.cos(h.yaw[i]) * 1.6 * dt);
    if (L.t <= 0) (L.free = 0), doing(L, L.do === 'jam' ? 'rest' : 'go', C.rest[s]), (L.cd = C.rest[s] * 0.6);
    return;
  }
  if (!q) return;
  if (L.do === 'wind') {
    // (he picks his line, and that's that: so get out of it)
    if (L.t > 0.24) face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 3.4, dt);
    if (L.t <= 0) doing(L, 'charge', 3.2), (L.hits = new Set()), say(world, 'charge', { id: L.id });
    return;
  }
  if (L.do === 'charge') {
    const [dx, dz] = [-Math.sin(h.yaw[i]), -Math.cos(h.yaw[i])];
    const go = C.run[s] * dt;
    const [x, z] = [h.x[i] + dx * go, h.z[i] + dz * go];
    for (const p of world.players.values()) if (!p.c.down && !L.hits.has(p.id) && p.m.y < 2.2 && Math.hypot(p.m.x - x, p.m.z - z) < 1.75) L.hits.add(p.id), knock(world, h, i, p, C.dmg, C.shove);
    // (or any of his own who are in the way)
    for (const f of [...V.f.all.values()]) {
      const n = f.kind === SPACER && !['out', 'stuck'].includes(f.do) ? slot(h, f.id) : -1;
      if (n < 0 || L.hits.has(f.id) || h.y[n] > 2.4 || Math.hypot(h.x[n] - x, h.z[n] - z) > 1.9) continue;
      const side = (h.x[n] - x) * -dz + (h.z[n] - z) * dx > 0 ? 1 : -1;
      L.hits.add(f.id), (f.kx = dx * 9 - dz * side * 10), (f.kz = dz * 9 + dx * side * 10), (h.vy[n] = 6), doing(f, 'trip', 1.7), say(world, 'trip', { id: f.id });
    }
    // what's he run into?
    const at = [x + dx * 0.9, z + dz * 0.9];
    let into = null;
    CRATES.slice(0, SMASHED).forEach(([a, b, c, d], n) => {
      if (!world.gates[COVER_GATES[n]] || at[0] < a - 0.7 || at[0] > b + 0.7 || at[1] < Z(d) - 0.7 || at[1] > Z(c) + 0.7) return;
      (world.gates[COVER_GATES[n]] = 0), say(world, 'smash', { n, id: L.id });
    });
    eachBox(at[0] - 0.5, at[1] - 0.5, at[0] + 0.5, at[1] + 0.5, (b) => (!b.people && b.max.y > 1.6 && b.min.y < 1 && b.kind !== 'deckstep' ? ((into = 'jam'), true) : false));
    // (into the front of the next tier, or the steps up it)
    if (at[1] < Z(TIERS[0][3] - 0.4) || (at[1] < Z(TIERS[0][3] - 4.4) && FLIGHTS.some(([a, b, n]) => !n && at[0] > a - 0.6 && at[0] < b + 0.6))) into = 'jam';
    if (!into && (x < x0 || x > x1 || z > Z(z0))) into = 'skid';
    if (into) return doing(L, into, into === 'jam' ? C.jam[s] : 1), (L.free = into === 'jam' ? 1 : 0), void say(world, into, { id: L.id });
    (h.x[i] = x), (h.z[i] = z);
    if (L.t <= 0) doing(L, 'skid', 0.9);
    return;
  }
  // (squaring up to you)
  L.cd -= dt;
  const off = face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 2.8, dt);
  if (q.d > 7) (h.x[i] = Math.max(x0, Math.min(x1, h.x[i] - Math.sin(h.yaw[i]) * C.walk * dt))), (h.z[i] = Math.max(Z(z1 - 3), Math.min(Z(z0), h.z[i] - Math.cos(h.yaw[i]) * C.walk * dt)));
  if (L.cd <= 0 && off < 0.5) doing(L, 'wind', C.wind[s]), say(world, 'windup', { id: L.id });
}

function futlong(world, V, L, i, dt, q, up) {
  const h = world.horde;
  const C = B.futlong;
  const s = Math.min(2, L.stage);
  if (L.do === 'come') { h.y[i] = 4 + 10 * Math.max(0, L.t - 0.7); if (L.t <= 0.7 && !L.down) (L.down = 1), say(world, 'slam', { id: L.id }); if (L.t <= 0) (h.y[i] = 4), doing(L, 'go'), (L.cd = 0.6); return; }
  if (L.do === 'shut' || L.do === 'rest') { if (L.t <= 0) doing(L, 'go'), (L.cd = C.rest[s] * 0.5); return; }
  if (!q) return;
  const kick = () => { if (q.d < C.kick[0] && q.m.y > 3 && (L.kicked ?? -9) < world.time - 1.6) (L.kicked = world.time), say(world, 'kick', { id: L.id }), knock(world, h, i, q.p, C.kick[2], C.kick[3]); };
  const eye = [h.x[i] - Math.sin(h.yaw[i]) * 0.6, h.y[i] + 5.5, h.z[i] - Math.cos(h.yaw[i]) * 0.6];
  if (L.do === 'wind') {
    face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 2, dt);
    if (L.t > 0) return;
    // (from one side of you to the other; and back again, the last time)
    const at = Math.atan2(-(q.m.x - h.x[i]), -(q.m.z - h.z[i]));
    L.way = world.rand() < 0.5 ? 1 : -1;
    (L.from = at - L.way * C.wide[s]), (L.to = at + L.way * C.wide[s]), (L.long = C.long[s]), (L.aim = L.from);
    return doing(L, 'stare', L.long), void say(world, 'stare', { id: L.id });
  }
  if (L.do === 'stare') {
    const u = 1 - L.t / L.long;
    L.aim = L.from + (L.to - L.from) * (s === 2 ? 1 - Math.abs(1 - 2 * u) : u);
    h.yaw[i] += wrap(L.aim - h.yaw[i]) * Math.min(1, dt * 7);
    for (const p of up) {
      const d = Math.hypot(p.m.x - h.x[i], p.m.z - h.z[i]);
      const off = Math.abs(wrap(Math.atan2(-(p.m.x - h.x[i]), -(p.m.z - h.z[i])) - L.aim));
      if (d > C.range || off > C.lane + 0.55 / Math.max(1, d) || !clearLine(...eye, p.m.x, p.m.y + 1.1, p.m.z) || domeOver(V, p.m.x, p.m.y + 1, p.m.z)) continue;
      const o = (L.sore ??= {});
      o[p.id] = (o[p.id] ?? 0) + C.dps * dt;
      if (o[p.id] >= 4) ouch(world, p, Math.floor(o[p.id]), eye[0], eye[2], true), (o[p.id] = 0);
    }
    // (and he doesn't look out for his own)
    for (const f of [...V.f.all.values()]) {
      const n = f.kind === SPACER ? slot(h, f.id) : -1;
      if (n < 0) continue;
      const [x, z] = [h.x[n] - h.x[i], h.z[n] - h.z[i]];
      const d = Math.hypot(x, z);
      if (d < C.range && Math.abs(wrap(Math.atan2(-x, -z) - L.aim)) < C.lane + 0.5 / Math.max(1, d) && clearLine(...eye, h.x[n], h.y[n] + 1.1, h.z[n])) damageHotdog(h, n, C.them * dt, h.x[i], h.z[i], 0, 0, world.events, null, 'boom', world.time);
    }
    kick();
    if (L.t <= 0) doing(L, 'rest', C.rest[s]);
    return;
  }
  L.cd -= dt;
  face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 1.8, dt);
  kick();
  if (L.cd <= 0) doing(L, 'wind', C.wind), say(world, 'windup', { id: L.id });
}

function ghrill(world, V, L, i, dt, q, up) {
  const h = world.horde;
  const C = B.ghrill;
  (h.x[i] = L.side * C.side), (h.z[i] = Z(C.z)), (h.y[i] = L.do === 'gone' ? -40 : 4);
  if (q && L.do !== 'gone') face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 1.6, dt);
  if (L.do === 'come') { if (L.t <= 0) doing(L, 'sing'); return; }
  if (L.do === 'gone') { if (L.t <= 0) (L.side = -L.side), (h.x[i] = L.side * C.side), (h.y[i] = 4), doing(L, 'come', 1.2), home(world, V, L), say(world, 'up', { id: L.id, who: 'ghrill', again: 1 }); return; }
  if (L.do === 'reel') { if (L.t <= 0) doing(L, 'sing'); return; }
  // (singing: the magnet's running down, all the while: gunfight.js)
  if ((L.cd -= dt) > 0) return;
  L.cd = C.every;
  const eye = [h.x[i], h.y[i] + 4.3, h.z[i]];
  const p = up.filter((o) => clearLine(...eye, o.m.x, o.m.y + 1.2, o.m.z)).sort((a, b) => Math.hypot(a.m.x - HILL.x, a.m.z - HILL.z) - Math.hypot(b.m.x - HILL.x, b.m.z - HILL.z))[0];
  if (p) for (const off of [-0.2, 0, 0.2]) fire(world, V, 4, eye, [p.m.x, p.m.y + 1, p.m.z], C.v, C.dmg, L.id, off);
  void rnd, KNEELER;
}
export function bossGone(world, V) {
  const L = V.boss;
  if (!L) return;
  const i = slot(world.horde, L.id);
  if (i >= 0) removeHotdog(world.horde, i);
  V.boss = null;
}
// [which, id, what it's doing, how many times it's changed its mind, how much is left, how many thirds have gone, which way it's looking, s left of what it's doing]
export const packBoss = (V, doingList) => (V.boss && !V.boss.dead ? { bo: [BOSSES.indexOf(V.boss.what), V.boss.id, doingList.indexOf(V.boss.do), V.boss.n % 100, Math.round((V.boss.hp / V.boss.max) * 1000) / 1000, V.boss.stage, Math.round((V.boss.aim ?? 0) * 1000) / 1000, r1(Math.max(0, V.boss.t))] } : {});
