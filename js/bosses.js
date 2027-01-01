// The three, in level 3's last fight as a gunfight (docs/level-3-gunfight.md, “The bosses”; the Groom: “challenging but brief”). About 30 s each: one idea, three times, quicker each time, and it doesn't take
// longer for a bigger group. The host's side, no three.js. All of the numbers are Claude's, NOT approved.
//   Vurst     has a file of his own: vurst.js
//   Fûtlong   looks. It's a burning lane that swings across the tier. While his eye's open you can shoot it, and enough of that shuts it
//   Ghrill    leads her choir (concert.js). Shoot them and there's more; shoot her, and there isn't
import { CARVER, CHAPERONE, CHASING, SPACER, damageHotdog, MASTER, STARER, removeHotdog, spawnHotdog } from './horde.js';
import { clearLine, eachBox } from './geo.js';
import { Z } from './tiers.js';
import { U, guardVurst, stepVurst, wakeVurst } from './vurst.js';
import { balanceFor } from './cakebalance.js';
import { burst, doing, nearestOrb, ouch, domeOver, face, say, slot, wrap } from './foes.js';

export const B = {
  vurst: { third: U.third }, // (vurst.js has the rest)
  futlong: { come: [1.7, 2.35, 3.2, 4.5, 5.2] /* s: hung up there with his eye shut, and it opens; he's down; he's still; he's got up, all of him; and that's him in */, high: 15, dying: 3.6, third: 160, wind: 0.8, long: [3.5, 3.1, 2.8], wide: [0.62, 0.75, 0.9], lane: 0.075, dps: 190, them: 210, range: 62, rest: [1.9, 1.5, 1.2], shut: 1.8, kick: [3.4, 0.55, 50, 10] },
  ghrill: { all: 1500, at: [0, 4.8, 47.8], come: 2.4, dying: 2.6 }, // (up over the edge of the tier, looking in at you. What she does is concert.js)
};
const KIND = { vurst: CARVER, futlong: STARER, ghrill: MASTER };
export const BOSSES = ['vurst', 'futlong', 'ghrill'];
const r1 = (v) => Math.round(v * 10) / 10;

export function wakeBoss(world, V, what, many) {
  const h = world.horde;
  const at = { vurst: [U.at, 2, Z(40)], futlong: [0, 4, Z(52.4)], ghrill: [B.ghrill.at[0], B.ghrill.at[1], Z(B.ghrill.at[2])] }[what];
  const i = spawnHotdog(h, KIND[what], { kind: 'walk', x: at[0], y: at[1], z: at[2], yaw: Math.PI, spread: 0 }, true, world.rand);
  if (i < 0) return null;
  (h.y[i] = at[1]), (h.state[i] = CHASING);
  const part = Math.round((B[what].third ?? B[what].all) * (many > 1 ? many ** 0.9 : 0.48) * balanceFor(many).boss[BOSSES.indexOf(what)] * (V.ease ?? 1));
  const parts = what === 'ghrill' ? 1 : 3;
  const L = { id: h.id[i], what, part, parts, stage: 0, hp: part * parts, max: part * parts, do: 'come', t: what === 'futlong' ? B.futlong.come[4] : what === 'ghrill' ? B.ghrill.come : 1.5, n: 0, cd: 1, at, side: 1, aim: 0 };
  h.hp[i] = 1e6; // (how much it's got left is ours to say: guardBoss)
  V.boss = now = L;
  say(world, 'up', { id: L.id, who: what });
  if (what === 'vurst') wakeVurst(world, V, L, many);
  V.bossGuard = guardBoss, (V.lights = lights);
  return L;
}
let now = null;
function lights(h, i) {
  const s = -Math.sin(h.yaw[i]);
  const c = -Math.cos(h.yaw[i]);
  const at = (up, out, r) => [h.x[i] + s * out, h.y[i] + up, h.z[i] + c * out, r];
  // (on his knees, it's low, and it's the whole of his chest)
  if (h.kind[i] === CARVER) return now?.do === 'stun' ? at(2.5, 1.25, 0.95) : at(4.2, 0.8, 0.75);
  return h.kind[i] === STARER ? at(5.55, 0.6, 0.62) : at(4.5, 0.4, 0.62);
}
// How much of a hit counts; and what happens when it's lost another third
export function guardBoss(world, V, id, dmg, by, cause) {
  const L = V.boss;
  if (!L || L.id !== id || L.dead || L.do === 'gone' || L.do === 'come' || L.do === 'dying') return 0;
  if (L.what === 'vurst') return guardVurst(world, V, L, cause !== 'gun' && cause !== 'cast' ? dmg * 0.35 : dmg, cause === 'gun' && V.f.last?.by === by && V.f.last?.crit);
  // (with one of his Chaperones left, there's no hurting him at all: the Groom, Dec 29, “he could benefit from chaperones”)
  if (looked(V, L)) { if ((L.rang ?? -9) < world.time - 0.16) (L.rang = world.time), say(world, 'ward', { id }); return 0; }
  const crit = cause === 'gun' && V.f.last?.by === by && V.f.last?.crit;
  if (cause !== 'gun' && cause !== 'cast') dmg *= 0.35;
  const open = L.what === 'futlong' ? L.do === 'stare' : true;
  if (!open) dmg *= 0.12;
  else if (!crit) dmg *= 0.55;
  const floor = L.max - L.part * (L.stage + 1);
  L.hp = Math.max(open ? floor : floor + 1, L.hp - dmg);
  if (L.hp > floor) return 0.001;
  // (that's another third of him)
  L.stage++;
  say(world, 'third', { id, who: L.what, n: L.stage });
  if (L.stage >= L.parts) { (L.hp = 0), doing(L, 'dying', B[L.what].dying), say(world, 'dying', { id }); return 0.001; }
  doing(L, 'shut', B.futlong.shut);
  return 0.001;
}

const looked = (V, L) => L.what === 'futlong' && [...V.f.all.values()].some((f) => f.kind === CHAPERONE && f.ward === L.id && !f.ally && f.near !== false);

export function stepBoss(world, V, dt, up) {
  const L = V.boss;
  if (!L || L.dead) return;
  const h = world.horde;
  const i = slot(h, L.id);
  if (i < 0) return void (L.dead = true);
  (h.hp[i] = 1e6), (h.frozen[i] = 0), (h.kx[i] = h.kz[i] = 0), (h.state[i] = CHASING);
  L.t -= dt;
  const near = up.reduce((a, p) => { const d = Math.hypot(p.m.x - h.x[i], p.m.z - h.z[i]); return !a || d < a.d ? { p, m: p.m, d } : a; }, null);
  if (L.what === 'vurst') { stepVurst(world, V, L, i, dt, near, up); if (L.gone) (L.dead = true), (L.hp = 0), (h.hp[i] = 1), damageHotdog(h, i, 1e9, h.x[i], h.z[i] + 1, 0, 0, world.events, null, 'spent', world.time); return; }
  ({ futlong, ghrill })[L.what](world, V, L, i, dt, near, up);
}
const knock = (world, h, i, p, dmg, shove) => { if (ouch(world, p, dmg, h.x[i], h.z[i], true) && !p.c.down) { const d = Math.hypot(p.m.x - h.x[i], p.m.z - h.z[i]) || 1; (p.m.vx += ((p.m.x - h.x[i]) / d) * shove), (p.m.vz += ((p.m.z - h.z[i]) / d) * shove), (p.m.vy = Math.max(p.m.vy, 3.6)), (p.m.g = 0); } };

function futlong(world, V, L, i, dt, q, up) {
  const h = world.horde;
  const C = B.futlong;
  const s = Math.min(2, L.stage);
  if (L.do === 'come') {
    // (down out of the dark over the module, like something being lowered into a grave; his eye opens; and then he just drops. The Groom, Dec 29: “he needs an entrance animation”)
    const t = C.come[4] - L.t;
    const u = Math.max(0, (t - C.come[0]) / (C.come[1] - C.come[0]));
    h.y[i] = 4 + (u > 0 ? C.high * Math.max(0, 1 - u * u) : C.high + 5 * (1 - t / C.come[0]) ** 2), (h.yaw[i] = Math.PI);
    if (t >= C.come[0] && !L.down) (L.down = 1), say(world, 'eye', { id: L.id });
    if (t >= C.come[1] && L.down === 1) (L.down = 2), say(world, 'slam', { id: L.id });
    if (t >= C.come[3] && L.down === 2) (L.down = 3), say(world, 'tall', { id: L.id });
    if (L.t <= 0) (h.y[i] = 4), doing(L, 'go'), (L.cd = 0.4);
    return;
  }
  if (L.do === 'dying') { if (L.t <= 0) (L.dead = true), (h.hp[i] = 1), damageHotdog(h, i, 1e9, h.x[i], h.z[i] + 1, 0, 0, world.events, null, 'spent', world.time); return; }
  if (L.do === 'shut' || L.do === 'rest') { if (L.t <= 0) doing(L, 'go'), (L.cd = C.rest[s] * 0.5); return; }
  if (!q) return;
  const kick = () => { if (q.d < C.kick[0] && q.m.y > 3 && (L.kicked ?? -9) < world.time - 1.6) (L.kicked = world.time), say(world, 'kick', { id: L.id }), knock(world, h, i, q.p, C.kick[2], C.kick[3]); };
  const eye = [h.x[i] - Math.sin(h.yaw[i]) * 0.6, h.y[i] + 5.5, h.z[i] - Math.cos(h.yaw[i]) * 0.6];
  if (L.do === 'wind') {
    // (every other time, it's a bubble you've left that he's looking for, if there is one: and that's it open)
    const to = L.orb?.dome > 0 ? { x: L.orb.at[0], z: L.orb.at[2] } : q.m;
    face(h, i, to.x - h.x[i], to.z - h.z[i], L.orb ? 4 : 2, dt);
    if (L.t > 0) return;
    // (from one side of you to the other; and back again, the last time)
    const at = Math.atan2(-(to.x - h.x[i]), -(to.z - h.z[i]));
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
    for (const f of V.orbs ?? []) if (f.dome > 0 && !f.torn) {
      const [x, z] = [f.at[0] - h.x[i], f.at[2] - h.z[i]];
      if (Math.abs(wrap(Math.atan2(-x, -z) - L.aim)) < C.lane) burst(world, f, true);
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
  if (L.cd > 0) return;
  L.orb = (L.looks = (L.looks ?? 0) + 1) % 2 === 0 ? nearestOrb(V, h.x[i], h.z[i]) : null;
  if (L.orb) say(world, 'marked', { id: L.orb.id, long: C.wind + 1.7 });
  doing(L, 'wind', C.wind), say(world, 'windup', { id: L.id });
}

// Up over the steps with her arms out, keeping time. She's not in anything, and you can shoot her whenever you like: it's that, or see to everybody else
function ghrill(world, V, L, i, dt, q) {
  const h = world.horde;
  const [x, y, z] = B.ghrill.at;
  const up = L.do === 'come' ? Math.max(0, L.t / B.ghrill.come) : 0;
  (h.x[i] = x + 1.6 * Math.sin(world.time * Math.PI / 2)), (h.z[i] = Z(z)), (h.y[i] = y - 9 * up * up + 0.25 * Math.sin(world.time * Math.PI));
  if (q) face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 1.6, dt);
  if (L.do === 'come') { if (L.t <= 0) doing(L, 'sing'); return; }
  if (L.do === 'dying' && L.t <= 0) (L.dead = true), (h.hp[i] = 1), damageHotdog(h, i, 1e9, h.x[i], h.z[i] + 1, 0, 0, world.events, null, 'spent', world.time);
}
export function bossGone(world, V) {
  const L = V.boss;
  if (!L) return;
  const i = slot(world.horde, L.id);
  if (i >= 0) removeHotdog(world.horde, i);
  V.boss = null;
}
// [which, id, what it's doing, how many times it's changed its mind, how much is left, how many thirds have gone, which way it's looking, s left of what it's doing]
export const packBoss = (V, doingList) => (V.boss && !V.boss.dead ? { bo: [BOSSES.indexOf(V.boss.what), V.boss.id, doingList.indexOf(V.boss.do), V.boss.n % 100, Math.round((V.boss.hp / V.boss.max) * 1000) / 1000, V.boss.stage, Math.round((V.boss.aim ?? 0) * 1000) / 1000, r1(Math.max(0, V.boss.t)), ...(V.boss.full ? [Math.round((Math.max(0, V.boss.shield) / V.boss.full) * 100) / 100] : [])] } : {});
