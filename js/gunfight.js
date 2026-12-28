// Level 3's last fight, as a gunfight: “Five Minutes to Cake” (docs/level-3-gunfight.md, locked; the Groom, Dec 28). The cake's coming down: five minutes to shoot your way up three tiers to the experimental module, plug the
// magnet in, and hold the hill while it charges. The more it charges the more it pulls: their hats, their lids, them, and then the cake. Who comes, when, and how many; the clock; and the hill.
// decks.js calls this instead of finale.js (deckplan.js FIVE; ?fight=0 is how it was). foes.js and bosses.js have what they do, tiers.js where it is, gunview.js what you see. No three.js.
// The shape of it's his. All of the numbers are Claude's, NOT approved: they're for playing.
import { CHASING, GLUTTON, STAGGERED, KNEELER, PALLBEARER, SPACER, USHER, WATCHER, removeHotdog, spawnHotdog } from './horde.js';
import { FRONT } from './ambush.js';
import { BLOCKS, COVER_GATES, CRATES, DOMES, HILL, MODULE, PLUG, RIFTS, TIERS, VEIL_GATES, Z, inRing } from './tiers.js';
import { DOING, add, addPair, addSinger, doing, dropDome, guard, killed, newFoes, packFoes, pull, say, stepFoes, P as FOES } from './foes.js';
import { addWall, stepWalls } from './lidwall.js';
import { holesOpen, leaveHoles, openHole, packHoles, stepHoles } from './holes.js';
import { bossGone, packBoss, stepBoss, wakeBoss } from './bosses.js';

export const T = {
  clock: 300, // s you've got. Every go's the whole of it, from the way in: no checkpoints (the Groom, Dec 28)
  par: [58, 95, 150, 190], // s in that an ordinary team's done with the bottom, Vurst, the middle and Fûtlong
  pace: [0.6, 1.7, 1.5], // behind that, fewer of them; ahead of it, more: from, to, how quickly
  many: [1.7, 1.7], alone: 0.6,
  arms: [0.6, 0.14], // of the Franks: how many have got fireworks, and how many are already lit. The rest are only after you with their hands // how many, at the bottom and in the middle: times what's written below
  quiet: [4, 5, 0, 10], // s of nothing after each
  late: 4.6, won: 7.5,
  hill: { long: 75, tug: 1.6, sing: 0.5, pulls: [0.25, 0.5, 0.75], every: 3.6 },
};
const LEGS = ['bottom', 'vurst', 'middle', 'futlong', 'plug', 'hill'];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const r1 = (v) => Math.round(v * 10) / 10;

// Ready. d: the director's; what it keeps, if you've got to go again, is how many times that's been
export function layFive(world, V, d) {
  d.total = d.goes ? (d.total ?? 0) + 1 : 0;
  // (every go's easier than the last: down to under half as many)
  V.ease = Math.max(0.45, 1 - 0.16 * d.total);
  Object.assign(V, { plain: true, long: T.hill.long, f: newFoes(), clock: T.clock, leg: 'bottom', legT: 0, spent: 0, queue: [], started: false, rest: 0, charge: 0, pulled: 0, f_: 1, wall: Z(MODULE.z0), wrecks: [0, 1], boss: null });
  V.f_ = 1;
  for (const g of [...COVER_GATES, ...VEIL_GATES]) world.gates[g] = 1;
}
// (the ones who had hold of you: ambush.js)
export const praying = (V, many) => Math.round(3 + 2.6 * many ** 0.9 * V.ease);

export function stepFive(world, V, dt, many, up, d) {
  const h = world.horde;
  if (V.act === 'late') {
    // (that's it: it's gone over your heads, and down. Nobody gets hurt, watching)
    if (V.t > T.late && !world.fail) world.fail = 0.05;
    return;
  }
  V.clock -= dt, (V.spent += dt), (V.legT += dt);
  // (on your own, not as many again; and a team that's well ahead gets more of all of them)
  const k = (V.k = many ** 0.9 * V.ease * (many > 1 ? clamp(V.f_, 0.75, 1.35) : 0.75));
  V.long = T.hill.long * (many > 1 ? 1 : 0.7);
  V.kneelers = (n) => { for (let j = 0; j < n; j++) over(world, V, up); };
  if (V.clock <= 0) {
    (V.act = 'late'), (V.t = 0), (V.clock = 0);
    d.late = (d.late ?? 0) + 1;
    return void say(world, 'late');
  }
  stepBoss(world, V, dt, up);
  stepWalls(world, V, dt, up);
  stepFoes(world, V, dt, up);
  if (V.rest > 0) { V.rest -= dt; return; }
  V.open = (n) => openHole(world, V, n);
  // (and for pictures and tests: stills-gunfight.mjs)
  V.wall_ = (at, lids, ushers) => addWall(world, V, at, lids, ushers), (V.franks_ = (at, n, more) => { for (let j = 0; j < n; j++) { const f = add(world, V, SPACER, at[0] + (j - (n - 1) / 2) * 1.5, at[1], at[2], more); if (f) (f.cd = 0), doing(f, 'out', 0.3); } });
  const left = [...V.f.all.values()].filter((f) => !['soloist'].includes(f.kind) && f.wreck === undefined && !f.ally && f.kind !== WATCHER).length + crowd(h);
  stepHoles(world, V, dt, left);
  const next = (leg, quiet = 0) => { leaveHoles(world, V); (V.leg = leg), (V.legT = 0), (V.started = false), (V.queue = []), (V.rest = quiet); say(world, 'leg', { n: LEGS.indexOf(leg) }); };
  const leg = { bottom, vurst, middle, futlong, plug, hill }[V.leg];
  leg(world, V, dt, { k, many, up, left, next, d });
}
// (won, down here: the way up's open)
const unseal = (world, n) => { if (world.gates[VEIL_GATES[n]]) (world.gates[VEIL_GATES[n]] = 0), say(world, 'unseal', { n }); };
const crowd = (h) => { let n = 0; for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === KNEELER && !h.side[i]) n++; return n; };
// How many more, or fewer, by how you're doing against the clock
const paced = (V, n) => { const by = T.par[n]; V.f_ = by > 10 ? clamp(1 + ((by - V.spent) / by) * T.pace[2], T.pace[0], T.pace[1]) : 1; };
// One lot after another: [s in at the latest, how many can be left before it comes sooner, what comes]
function squads(world, V, left, list) {
  if (!V.started) (V.started = true), (V.queue = list), (V.gap = 0);
  V.gap += 1 / 30;
  const q = V.queue[0];
  // (never so many of them that you can't see the deck: if you've not dealt with the last lot, the next can wait)
  if (q && ((V.legT >= q[0] && (left < 10 + 4.5 * V.k || q[1] === 99)) || (left <= q[1] && V.gap > 1.4))) V.queue.shift(), (V.gap = 0), q[2]();
  return !V.queue.length;
}
const some = (v) => Math.max(0, Math.round(v));

// (on your own there's only one of them, so only one to go and see to)
function bottom(world, V, dt, { k, left, next, d, many }) {
  const f = V.f_ * T.many[0] * (many > 1 ? 1 : T.alone);
  const at = [RIFTS[0], RIFTS[1]];
  const out = squads(world, V, left, [
    [0.6, 99, () => (mob(world, V, at[0], some(1 + 0.8 * k * f)), squad(world, V, USHER, at[1], some(0.6 * k), 2.4))],
    [10, 2 + 0.6 * k, () => (V.open(0), squad(world, V, USHER, at[1], some(0.7 + 0.8 * k), 2.4))],
    // (straight down the Aisle, and there's nothing to shoot at from in front of it)
    [20, 3 + k, () => addWall(world, V, [0, 2, Z(33)], 2 + some(0.7 * k), some(0.7 + 0.45 * k))],
    [30, 4 + k, () => (many > 1 && V.open(1), (V.singers = 1 + some(0.2 * k)), squad(world, V, USHER, at[0], some(0.6 * k), 2.4), V.kneelers(some(0.4 * k)))],
    [44, 3 + k, () => (mob(world, V, at[1], some(0.6 + 0.8 * k * f)), squad(world, V, GLUTTON, at[0], some(0.6 * k), 2.4), squad(world, V, PALLBEARER, at[1], some(0.4 * k), 1.6), squad(world, V, USHER, at[0], some(0.3 + 0.7 * k), 2.4))],
  ]);
  choir(world, V, dt);
  if (out && V.legT > 34 && !holesOpen(V) && !V.walls?.length && left <= 1 + 0.6 * k) (V.singers = 0), next('vurst', 1.2);
  void d, dt;
}
function vurst(world, V, dt, { many, k, left, next, d, up }) {
  if (!V.started) (V.started = true), (V.more = 7), wakeBoss(world, V, 'vurst', many);
  if (V.boss?.dead) {
    bossGone(world, V);
    return unseal(world, 0), paced(V, 1), next('middle', T.quiet[1]);
  }
  if ((V.more -= dt) <= 0) (V.more = 6.5), left < 6 + 3 * k && mob(world, V, RIFTS[(V.lots = (V.lots ?? 0) + 1) % 2], some(0.7 + 0.3 * k), false), (V.lots % 2 || k > 2) && squad(world, V, USHER, RIFTS[V.lots % 2 ? 0 : 1], some(0.4 + 0.35 * k), 2.4); // (he's not on his own) // (he doesn't look where he's going)
  void up;
}
function middle(world, V, dt, { k, left, next, many }) {
  const f = V.f_ * T.many[1] * (many > 1 ? 1 : T.alone);
  const out = squads(world, V, left, [
    [0.5, 99, () => (dropDome(world, V, DOMES[0]), squad(world, V, USHER, [0, 2, DOMES[0][2]], 1 + some(0.6 * k), 1.5), mob(world, V, RIFTS[1], some(0.8 * k * f)))],
    [5, 99, () => (V.singers = 1 + some(0.35 * k))],
    [12, 3 + k, () => (V.open(3), addWall(world, V, [0, 4, Z(51)], 2 + some(0.8 * k), some(0.7 + 0.5 * k)))],
    [22, 3 + k, () => (many > 1 && V.open(2), squad(world, V, GLUTTON, RIFTS[0], some(0.8 + 0.5 * k), 2.6), squad(world, V, PALLBEARER, RIFTS[1], some(0.4 * k), 1.6), squad(world, V, USHER, RIFTS[1], some(0.4 * k), 2.4))],
    [34, 3 + k, () => (squad(world, V, USHER, RIFTS[0], some(0.7 + 0.8 * k), 2), mob(world, V, RIFTS[1], some(0.6 + 0.7 * k * f)), V.kneelers(some(0.4 * k)))],
    [46, 3 + k, () => (addWall(world, V, [0, 4, Z(51)], 2 + some(0.5 * k), some(0.6 + 0.4 * k)), squad(world, V, USHER, RIFTS[1], some(0.5 * k), 2.4))],
  ]);
  choir(world, V, dt);
  const dome = [...V.f.all.values()].some((o) => o.kind === WATCHER);
  if (out && V.legT > 30 && left <= 1 + 0.6 * k && !V.walls?.length && !dome && !holesOpen(V)) (V.singers = 1), unseal(world, 1), next('futlong', 1);
}
function futlong(world, V, dt, { many, k, left, next, d }) {
  if (!V.started) (V.started = true), (V.more = 8), (V.wrecks = [0, 1, 2, 3]), wakeBoss(world, V, 'futlong', many);
  choir(world, V, dt);
  if (V.boss?.dead) {
    bossGone(world, V);
    return paced(V, 3), (V.singers = 0), next('plug', 2.5);
  }
  if ((V.more -= dt) <= 0) (V.more = 7), left < 4 + 2 * k && (V.kneelers(some(0.3 * k)), mob(world, V, RIFTS[2 + ((V.lots = (V.lots ?? 0) + 1) % 2)], some(0.7 + 0.5 * k * V.f_), false));
}
// Nothing at all, for a bit; and then somebody gets there
function plug(world, V, dt, { up, next }) {
  const by = up.find((p) => p.m.y > HILL.y && Math.hypot(p.m.x - PLUG.x, p.m.z - PLUG.z) < 3.2);
  if (!by) return;
  (V.plug = PLUG), (V.charge = 0), (V.pulled = 0), (V.wrecks = [2, 3]);
  say(world, 'plug', { p: by.id });
  next('hill', 1.4);
}
function hill(world, V, dt, { k, many, up, left, next, d }) {
  const H = T.hill;
  const on = up.some((p) => inRing(p.m));
  const sung = V.boss && !V.boss.dead && V.boss.do === 'sing';
  // (a Frank at the plug, or her: it goes back down. Nobody in the ring: it waits. And it never gives back a quarter it's had)
  const floor = V.pulled ? H.pulls[V.pulled - 1] * V.long : 0;
  V.back = V.f.tug > 0 || sung ? 1 : 0;
  V.on = on ? 1 : 0;
  V.charge = clamp(V.charge + dt * ((on && !V.f.tug && !sung ? 1 : 0) - (V.f.tug > 0 ? H.tug : 0) - (sung ? H.sing : 0)), floor, V.long);
  if (V.charge >= V.long) return win(world, V);
  if (V.pulled < 3 && V.charge >= H.pulls[V.pulled] * V.long) {
    V.pulled++;
    pull(world, V, ['hats', 'lids', 'franks'][V.pulled - 1]);
    if (V.pulled === 2) wakeBoss(world, V, 'ghrill', many);
    if (V.pulled === 3) addPair(world, V, [0, 2, Z(33)]), many > 5 && addPair(world, V, [-9, 2, Z(36)]);
  }
  if (V.boss?.dead) bossGone(world, V), V.kneelers(some(1 + k));
  if (!V.started) (V.started = true), (V.more = 0), (V.wave = 0), (V.singers = 1 + (many > 3 ? 1 : 0));
  choir(world, V, dt);
  // everything they've got: up the steps, over the edges, and out of the rifts
  if ((V.more -= dt) <= 0 && left < (V.boss ? 4 + 1.5 * k : 5 + 2.6 * k)) { // (fewer, while she's there: she's the one that matters)
    const f = many > 1 ? V.f_ : Math.min(1, V.f_) * 0.75;
    const n = V.wave++;
    V.more = H.every * (V.boss ? 1.5 : 1) * (many > 2 ? 1 : many > 1 ? 1.4 : 2.3);
    const at = RIFTS[n % 2];
    if (V.pulled < 3) mob(world, V, at, some(0.5 + 0.42 * k * f), n % 2 === 0, 0.6);
    if (n === 3 && many > 1) addWall(world, V, [0, 2, Z(33)], 2 + some(0.5 * k), some(0.6 + 0.3 * k)); // (up the steps at you)
    if (n % 3 === 1 && V.pulled < 3) V.kneelers(some(0.3 + 0.35 * k * f));
    if (V.pulled >= 3) n % 2 ? V.kneelers(some(0.3 + 0.4 * k * f)) : squad(world, V, USHER, RIFTS[2 + ((n >> 1) % 2)], some(0.4 + 0.35 * k * f));
    if (n % 3 === 2) squad(world, V, USHER, RIFTS[2 + (n % 2)], some(0.3 + 0.45 * k));
    if (n % 5 === 3) squad(world, V, V.pulled < 2 ? PALLBEARER : GLUTTON, at, some(0.5 + 0.4 * k), 2);
  }
  void next, d;
}
function choir(world, V, dt) {
  if (!V.singers || (V.singIn = (V.singIn ?? 1) - dt) > 0) return;
  let n = 0;
  for (const f of V.f.all.values()) if (f.wreck !== undefined) n++;
  if (n < V.singers) addSinger(world, V), (V.singIn = 9);
}
function win(world, V) {
  (V.act = 'clear'), (V.t = 0), (V.charge = V.long);
  say(world, 'charged');
  // (everybody left goes up on it, one way or another: gunview.js)
  bossGone(world, V);
  const h = world.horde;
  V.f.shots.length = 0;
  for (let i = 0; i < h.used; i++) if (h.on[i]) say(world, 'swept', { id: h.id[i], kind: h.kind[i], x: r1(h.x[i]), y: r1(h.y[i]), z: r1(h.z[i]) }), removeHotdog(h, i);
  V.f.all.clear();
  for (const p of world.players.values()) if (p.c.down) world.events.push({ k: 'heal', p: p.id, up: 1 }), Object.assign(p.c, { down: 0, held: null, hp: p.c.maxHp }), (p.revive = 0);
}

// What a Frank's got hold of
export const armed = (world) => { const u = world.rand(); return u < T.arms[0] ? { gun: 1 } : u < T.arms[0] + T.arms[1] ? { lit: 1 } : {}; };
// Franks, and whoever's driving them
function mob(world, V, [x, y, z], n, led = true, plug = 0) {
  // (so many and no more out of the one: the rest come out of the other)
  if (n > 22) mob(world, V, RIFTS.find(([a, b]) => a === -x && b === y) ?? RIFTS[0], Math.min(22, n - 22), false, plug), (n = 22);
  const boss = led ? add(world, V, USHER, x, y, z, { shell: FOES.usher.shell, led: 1 }) : null;
  if (boss) doing(boss, 'out', 1);
  for (let j = 0; j < n; j++) {
    const a = j * 2.4;
    const f = add(world, V, SPACER, x + Math.sin(a) * (0.7 + 0.24 * j), y, z + Math.cos(a) * (0.7 + 0.14 * j), { boss: boss?.id ?? 0, plug: world.rand() < plug, hat: V.bare ? 0 : 1, ...armed(world) });
    if (f) doing(f, 'out', 0.5 + 0.13 * j);
  }
  say(world, 'rift', { x: r1(x), y, z: r1(z) });
}
function squad(world, V, kind, [x, y, z], n, wide = 1.5) {
  for (let j = 0; j < n; j++) {
    const f = add(world, V, kind, x + (j - (n - 1) / 2) * wide, y, z + (j % 2) * 0.8, kind === PALLBEARER && V.pulled >= 2 ? { lid: 0 } : {});
    if (f) doing(f, 'out', 0.7 + 0.3 * j);
  }
  if (n) say(world, 'rift', { x: r1(x), y, z: r1(z) });
}
// A Kneeler, up over the edge of whatever tier most of you are on, and behind you if it can
function over(world, V, up) {
  const m = up[Math.floor(world.rand() * up.length)]?.m ?? { x: 0, y: 0, z: Z(4), yaw: 0 };
  const n = m.y > 3 ? 2 : m.y > 1.4 ? 1 : 0;
  const [x0, x1, z0, z1, y] = TIERS[n];
  let best = null;
  for (let j = 0; j < 9; j++) {
    const e = world.rand() < 0.5 ? -1 : 1;
    let z = z0 + 1.5 + world.rand() * (z1 - z0 - 3);
    if (n === 0 && e < 0) z = 1.5 + 8.5 * world.rand(); // (the Gallery's along there)
    if (n === 0 && e > 0 && z > 7.5 && z < 13) z = 3; // (and the way out on to the Boom)
    if (n === 1 && e < 0) z = 39.6 + 3 * world.rand();
    if (n === 1 && e > 0 && z > 27 && z < 32) z += 5;
    if (n === 2 && e > 0 && z > 45.4 && z < 50.2) z += 5;
    const at = [e < 0 ? x0 + 0.6 : x1 - 0.6, Z(z), (e * Math.PI) / 2];
    const d = Math.hypot(at[0] - m.x, at[1] - m.z);
    const seen = ((at[0] - m.x) * -Math.sin(m.yaw ?? 0) + (at[1] - m.z) * -Math.cos(m.yaw ?? 0)) / (d || 1);
    const score = Math.abs(d - 12) + 5 * seen + 2 * world.rand();
    if (!best || score < best.score) best = { at, score };
  }
  const [x, z, yaw] = best.at;
  const i = spawnHotdog(world.horde, KNEELER, { kind: 'hole', x, y, z, yaw, spread: 0 }, true, world.rand);
  if (i >= 0) say(world, 'climb', { x: r1(x), z: r1(z) });
  return i;
}

export { guard as guardFive };
export function fiveEvent(world, V, e) {
  if (e.k === 'kill') killed(world, V, e);
}
// From the bottom, you come to where they had you (ambush.js), and the ones who weren't thrown clear are still all round you, getting over it: more of them in front than behind. n: the how-manyth of how many
export const DAZED = [1.5, 2.3]; // s till the first of them's over it, and the last
export function ringed(n, of) {
  const e = n % 2 ? 1 : -1;
  const u = of > 1 ? Math.floor(n / 2) / Math.max(1, Math.ceil(of / 2) - 1) : 0;
  for (let k = 0; k < 17; k++) {
    const a = e * (0.16 + 2.6 * u ** 1.7 + 0.1 * k * (k % 2 ? 1 : -1));
    const r = 5.4 + 1.3 * (n % 3);
    const [x, z] = [FRONT[0] + Math.sin(a) * r * 1.15, 9 + Math.cos(a) * r];
    if (z > 1 && !(z < 9 && Math.abs(x) < 4.4) /* (the back rows of you) */ && ![...CRATES, ...BLOCKS].some(([x0, x1, z0, z1]) => x > x0 - 0.7 && x < x1 + 0.7 && z > z0 - 0.7 && z < z1 + 0.7)) return [x, Z(z), Math.atan2(x - FRONT[0], Z(z) - FRONT[1])];
  }
  return [0, Z(16 + n), 0];
}
export function daze(world) {
  const h = world.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === KNEELER) (h.state[i] = STAGGERED), (h.t[i] = DAZED[0] + (DAZED[1] - DAZED[0]) * world.rand());
}
export const startAt = (V, k) => { const [x, y, z] = [FRONT[0], 0, FRONT[1]]; return [x + ((k % 5) - 2) * 1.3, y, z + Math.floor(k / 5) * 1.2]; };
void CHASING;

// For the snapshot: the clock; how far on it is; the hill: how much it's charged, if somebody's in the ring, if it's going backwards; and everybody
export const packFive = (V) => ({
  cl: r1(V.clock), lg: LEGS.indexOf(V.leg),
  ...(V.leg === 'hill' ? { hd: Math.round((V.charge / V.long) * 1000) / 1000, in: V.on ?? 0, bk: V.back ?? 0, pu: V.pulled } : {}),
  ...packHoles(V), ...packFoes(V), ...packBoss(V, DOING),
});
