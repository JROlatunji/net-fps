// Level 3's last fight, as a gunfight: “Five Minutes to Cake” (docs/level-3-gunfight.md, locked; the Groom, Dec 28). The cake's coming down: five minutes to shoot your way up three tiers to the experimental module, plug the
// magnet in, and hold the hill while it charges. The more it charges the more it pulls: their hats, their lids, them, and then the cake. Who comes, when, and how many; the clock; and the hill.
// decks.js calls this instead of finale.js (deckplan.js FIVE; ?fight=0 is how it was). foes.js and bosses.js have what they do, tiers.js where it is, gunview.js what you see. No three.js.
// The shape of it's his. All of the numbers are Claude's, NOT approved: they're for playing.
import { KNEELER, WATCHER, damageHotdog, removeHotdog } from './horde.js';
import { FRONT } from './ambush.js';
import { DECKS_CP as deckAt } from './deckplan.js';
import { BURN_GATES, COLUMN_GATES, COVER_GATES, HILL, MODULE, PLUG, TIERS, VEIL_GATES, WALK_GATES, Z } from './tiers.js';
import { DOING, add, burst, doing, guard, shut, killed, newFoes, packFoes, pull, say, stepFoes } from './foes.js';
import { addWall, stepWalls } from './lidwall.js';
import { chaperone, packRites } from './rites.js';
import { balanceFor, easeOf } from './cakebalance.js';
import { DARK, SAYS, lasts } from './doomed.js';
import { SAYS as HOME, W } from './homeward.js';
import { bossGone, packBoss, stepBoss, wakeBoss } from './bosses.js';
import { comeOut, muster, trickle, waves } from './ranks.js';
import { postFor, tied } from './gaze.js';
import { explain, once } from './overheard.js';
import { LENGTHS } from './voice-lengths.js';
import { C, openConcert, stepConcert } from './concert.js';

export const T = {
clock: 300, // s you've got, from the way in
  // (checkpoints: the Groom, Jan 2. “Each checkpoint starts at tier 1, 2 or 3, with the timer restarting each reset”; “5 mins for tier 1, 3 mins for tier 2, 1 minute for tier 3 etc but the specific times you have to play test”.) s, if you're
  // starting from each of them; where that is in the running order; and s to breathe, before anybody's there
  clocks: [300, 180, 90], from: [0, 92, 175], breathe: [0, 2.5, 1],
  vurst: 50, futlong: 120, // s in that they come, whatever you've done by then (his, Dec 29: “Vurst for example should appear at a set time no matter what, if we haven't cleared enemies by then, it's our fault. Same with futlong”)
  early: 3, // s after there's nobody left, if that's sooner
  first: 1.4, // s till anybody moves
  chaps: [1, 1, 1, 2, 2, 2, 2, 2, 2], // Chaperones with Fûtlong, for so many of you
  won: W.end, // (and how long it takes to lose: doom.js)
  hill: { long: 50, first: 0.34, grab: 5.2 }, // (the magnet. It's not for charging any more, his, Jan 2: it's how far she's let it pull the cake. long: all the way; first: how much of it there's been by the time she's got hold of it; and when that is, s in)
};
const AGAIN = 4; // goes between Grace telling you to get the magnet up there: your first, and then only every fourth after that (the Groom, Jan 1: “the first time and every 3-4 wipes”)
const ON = { bottom: 0, vurst: 0, middle: 1, futlong: 1, plug: 2, hill: 2 }; // (which tier it is)
const LEGS = ['bottom', 'vurst', 'middle', 'futlong', 'plug', 'hill'];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const r1 = (v) => Math.round(v * 10) / 10;

// Ready. d: the director's; what it keeps, if you've got to go again, is how many times that's been
export function layFive(world, V, d) {
  d.total = d.goes ? (d.total ?? 0) + 1 : 0;
  // (every go's easier than the last, down to a point: but only the tier it went wrong on. cakebalance.js)
  d.by ??= [0, 0, 0]; // (not `on`: that's drinks.js's, for the next level being ready behind the scorecard)
  if (d.goes && d.onTier !== undefined) d.by[d.onTier]++;
  V.eases = d.by.map(easeOf), (V.ease = V.eases[0]), (d.onTier = 0);
  const k = (d.tier ??= 0);
  Object.assign(V, { plain: true, long: T.hill.long, f: newFoes(), from: k, clock: T.clocks[k], leg: ['bottom', 'middle', 'plug'][k], legT: 0, spent: T.from[k], started: false, rest: T.breathe[k], charge: 0, wall: Z(MODULE.z0), wrecks: [], boss: null });
  for (const g of [...COVER_GATES, ...VEIL_GATES, ...WALK_GATES, ...COLUMN_GATES, ...BURN_GATES]) world.gates[g] = 1;
  // (what's been won already: the way up's open, and what Vurst came down on has gone)
  for (let n = 0; n < k; n++) world.gates[VEIL_GATES[n]] = 0;
  if (k) for (const g of COVER_GATES) world.gates[g] = 0;
  world.horde.shut = (i, by) => shut(world, V, i, by); // (nothing gets in to a Kneeler, either: horde.js)
}
const some = (v) => Math.max(0, Math.round(v));
// How many of them this time, out in the open and in the bubbles
const troops = (V, n, many) => balanceFor(many).foes[n].map((q) => Math.max(1, some(q * V.eases[n])));

export function stepFive(world, V, dt, many, up, d) {
  const h = world.horde;
  if (V.act === 'late') {
    // (that's it: it's gone over your heads, and down. Nobody gets hurt, watching)
    if ((d.late ?? 1) === 1) while (SAYS[V.said ?? 0]?.[0] <= V.t) says(world, SAYS[V.said ?? 0][1]), (V.said = (V.said ?? 0) + 1);
    if (V.t > lasts(d.late ?? 1) && !world.fail) (world.fail = DARK), say(world, 'blank');
    return;
  }
  (d.onTier = ON[V.leg]), (V.ease = V.eases[d.onTier]);
  (V.freed ? 0 : (V.clock -= dt)), (V.spent += dt), (V.legT += dt); // (not while she's dying: you've done it)
  if (V.clock <= 0) {
    (V.act = 'late'), (V.t = 0), (V.clock = 0);
    V.late = d.late = (d.late ?? 0) + 1;
    return void say(world, 'late');
  }
  stepBoss(world, V, dt, up);
  stepWalls(world, V, dt, up);
  stepFoes(world, V, dt, up);
  orbs(world, V, dt);
  if (V.rest > 0) { V.rest -= dt; return; }
  V.rites = () => packRites(world, V);
  // (and for pictures and tests: stills-gunfight.mjs)
  V.one_ = (kind, at) => { const f = add(world, V, kind, ...at); if (f) (f.cd = 0), doing(f, 'out', 0.3); return f; };
  V.wall_ = (at, lids, ushers, posts = [], aisle = 0) => procession(world, V, at, lids, ushers, posts, aisle);
  const left = [...V.f.all.values()].filter((f) => f.stall === undefined && !f.ally && f.kind !== WATCHER).length + crowd(h);
  // (nobody left, for a bit)
  V.calm = left ? 0 : (V.calm ?? 0) + dt;
  const next = (leg, quiet = 0) => { (V.leg = leg), (V.legT = 0), (V.started = false), (V.calm = 0), (V.rest = quiet); say(world, 'leg', { n: LEGS.indexOf(leg) }); };
  const leg = { bottom, vurst, middle, futlong, plug, hill }[V.leg];
  leg(world, V, dt, { many, up, next });
}
// A bubble with nobody left in it goes; and so does one whose time's up: and whoever was in it's after you
function orbs(world, V, dt) {
  const h = world.horde;
  for (const f of [...V.f.all.values()]) {
    if (f.kind !== WATCHER || !(f.dome > 0)) continue;
    let n = 0;
    for (const o of V.f.all.values()) if (o.hid === f.id) n++;
    for (let i = 0; i < h.used && !n; i++) if (h.on[i] && h.kind[i] === KNEELER && Math.hypot(h.x[i] - f.at[0], h.y[i] - f.at[1], h.z[i] - f.at[2]) < f.R) n++;
    f.bare = n || !f.key ? 0 : (f.bare ?? 0) + dt;
    if (f.bare > 0.6 || (f.due -= dt) <= 0) burst(world, f);
  }
}
const burstAll = (world, V) => { for (const f of [...V.f.all.values()]) if (f.kind === WATCHER) burst(world, f); };
// (won, down here: the way up's open)
const unseal = (world, n) => { if (world.gates[VEIL_GATES[n]]) (world.gates[VEIL_GATES[n]] = 0), say(world, 'unseal', { n }); };
const crowd = (h) => { let n = 0; for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === KNEELER && !h.side[i]) n++; return n; };
// You've got to the next of them: and if it goes wrong, it's here you start again. (And never with less on the clock than you'd have if it had)
function reached(world, V, k) {
  const d = world.dir;
  if ((d.tier ?? 0) >= k) return;
  (d.tier = k), (V.clock = Math.max(V.clock, T.clocks[k]));
  world.checkpoint = deckAt + k, world.events.push({ k: 'checkpoint', cp: world.checkpoint });
}
// Somebody says something. (Nobody does in here but where he's asked for it: the Groom, Dec 29. So it goes straight out, and doesn't wait its turn: director.js)
const says = (world, id) => { world.events.push({ k: 'say', id, cut: 1 }); if (['plug', 'hill'].includes(world.dir.dk?.leg)) world.dir.dk.saidT = world.time + (LENGTHS[id] ?? 4) + 0.3; }; // (on the hill, whatever she's got to explain waits for it: overheard.js)
// A wall of lids, and whoever's looking after it: a Chaperone off to the left of it or the right, or both ('l', 'r'), that goes along with it. (They were out on what's floating off the sides, forty metres off: the Groom, Dec 29, “it's
// visually wrong to have a light connection over the whole map”. aisle: as addWall
function procession(world, V, at, lids, ushers, posts, aisle = 0) {
  const w = addWall(world, V, at, lids, ushers, aisle);
  for (const p of posts) {
    const e = p === 'l' ? -1 : 1;
    const y = !aisle && Z(TIERS[1][2]) > at[2] ? 2 : 0;
    const f = chaperone(world, V, [at[0] + e * 6.5, y, y ? at[2] - 2.5 : Z(21.6)], Math.PI, { wall: w.n });
    if (f) f.e = e;
  }
  return w;
}
// The bottom: a mob of them, straight at you; and then there's the bubbles, and they leave you be till you're in there with them, but for a few at a time who come out after you (ranks.js trickle)
function bottom(world, V, dt, { many, up, next }) {
  if (!V.started) {
    const open = balanceFor(many).foes[0][0], [, hid] = troops(V, 0, many); // (however many goes you've had, it's the whole mob: that's the best bit)
    (V.started = true), muster(world, V, 0, [open, hid], many, true);
    V.loose = waves(many, open).flatMap(([at, who]) => who.map((what, k) => [at + (at ? (5 * k) / who.length : 0), what]));
    V.loose = V.loose.filter(([at, what]) => at >= 5 || void comeOut(world, V, what, true)); // (the first of them are there when you are)
  }
  while (V.loose?.length && V.loose[0][0] <= V.legT) comeOut(world, V, V.loose.shift()[1]);
  trickle(world, V, dt, many, up);
  if (V.legT > 0.7 && !V.told) (V.told = 1), world.dir.total % AGAIN || says(world, 'five1');
  if (V.legT > 16 && V.told === 1 && (V.orbs ?? []).some((f) => f.dome > 0)) (V.told = 2), once(world, V, 'gulp1');
  if (V.spent >= T.vurst) next('vurst');
}
function vurst(world, V, dt, { many, up, next }) {
  trickle(world, V, dt, many, up);
  if (!V.started) (V.started = true), wakeBoss(world, V, 'vurst', many);
  // (his vow, from the jumps: the Groom's own words)
  if (V.legT > 0.35 && V.vowed !== 1) (V.vowed = 1), says(world, 'w_v');
  if (!V.boss?.dead) return;
  // (whatever's left down there comes up after you)
  bossGone(world, V), says(world, 'five2'), burstAll(world, V), unseal(world, 0), reached(world, V, 1), next('middle', 3.5); // (and a breather, on the way up)
}
// The middle: the same again, all of it at once, as the veil goes
function middle(world, V, dt, { many, next }) {
  if (!V.started) (V.started = true), muster(world, V, 1, troops(V, 1, many), many);
  if ((V.spent >= T.futlong && V.legT > 4) || (V.calm > T.early && V.legT > 4)) next('futlong');
}
// Fûtlong, and his Chaperones: there's no hurting him while there's one of them left (bosses.js)
function call(world, V, n) {
  for (let k = 0; k < n; k++) { if (V.boss) chaperone(world, V, postFor(world, V, V.boss), Math.PI, { ward: V.boss?.id ?? 0 }); }
}
function futlong(world, V, dt, { many, next }) {
  if (!V.started) {
    (V.started = true), wakeBoss(world, V, 'futlong', many);
    const n = T.chaps[Math.min(8, many)];
    V.called = 0, V.asked = V.hinted = V.praised = V.opened = 0, call(world, V, n);
  }
  // (what Grace makes of it: grace.js look1 to look3)
  if (V.boss && !['come', 'dying'].includes(V.boss.do) && !V.boss.dead) {
    if (V.legT > 6.4 && !V.asked && !V.boss.undone) (V.asked = V.legT), once(world, V, 'look1');
    else if (V.asked && !V.hinted && !V.boss.undone && V.legT > V.asked + 20) (V.hinted = 1), once(world, V, 'look2');
    // (one of them's gone: and is that all of them?)
    const more = [...V.f.all.values()].some((f) => tied(V, f));
    if (V.boss.undone && more && !V.praised && !V.opened) (V.praised = 1), once(world, V, 'look3');
    if (V.boss.undone && !more && !V.opened && once(world, V, 'look6')) V.opened = 1;
  }
  // (each third of him that goes, he has some more of them out: so it's together, and apart, and together again)
  if (V.boss && !V.boss.dead && V.boss.do !== 'dying' && V.boss.stage > V.called) V.called = V.boss.stage, call(world, V, 1);
  if (V.legT > 0.5 && V.vowed !== 2) (V.vowed = 2), says(world, 'w_thick');
  if (!V.boss?.dead) return;
  bossGone(world, V), says(world, 'five3'), burstAll(world, V), unseal(world, 1), reached(world, V, 2), next('plug', 1.5);
}
// Somebody gets there
function plug(world, V, dt, { up, next }) {
  const by = up.find((p) => p.m.y > HILL.y && Math.hypot(p.m.x - PLUG.x, p.m.z - PLUG.z) < 3.2);
  if (!by) return;
  (V.plug = PLUG), (V.charge = 0);
  say(world, 'plug', { p: by.id }), says(world, 'five4');
  next('hill');
}
// It's in, and the cake's on its way; and then up she comes, and she's got hold of it, and that's as far as it goes till she's dead (the Groom, Jan 2: “No more stand on the platform to charge up the magnet. The win condition is only Ghrill
// dying”). Nothing touches her while there's one of her choir left, and they're all hiding in bubbles, both sides of you and back down the way you came: none of those goes till you go in and pop it. concert.js
function hill(world, V, dt, { many, up }) {
  const H = T.hill;
  if (!V.started) {
    V.started = true;
    const all = muster(world, V, 2, troops(V, 2, many), many);
    for (const f of all) f.due = 1e9;
    openConcert(world, V, all);
  }
  if (!V.boss && !V.freed && V.legT > C.her_) wakeBoss(world, V, 'ghrill', many);
  // (and she says hers as she comes up, like the other two: his, Jan 2)
  if (V.boss?.do === 'come' && V.legT > C.her_ + 0.5 && V.vowed !== 3) (V.vowed = 3), says(world, 'w_g');
  const her = V.boss?.what === 'ghrill' ? V.boss : null;
  V.stuck = her && !her.dead && !['come', 'dying'].includes(her.do) ? 1 : 0;
  if (her && (her.do === 'dying' || her.dead)) (V.freed = 1), (V.charge = Math.min(V.long, V.charge + (dt * V.long) / 3)); // (she's let go, and it comes all the rest of the way at once)
  else if (!V.stuck) V.charge = H.first * V.long * clamp(V.legT / H.grab, 0, 1);
  explain(world, V);
  stepConcert(world, V, dt, up);
  if (her?.dead) win(world, V);
}
// Who's not moving: everybody, for the first couple of seconds; and whoever's in a bubble, till one of you is
export const stillAt = (V) => (x, z) => {
  if (V.act !== 'fight') return false;
  if (V.leg === 'bottom' && V.legT < T.first) return 'still';
  for (const f of V.orbs ?? []) if (f.dome > 0 && !f.awake && Math.hypot(x - f.at[0], z - f.at[2]) < f.R + 0.2) return 'still';
  return false;
};
function win(world, V) {
  (V.act = 'clear'), (V.t = 0), (V.charge = V.long);
  say(world, 'charged');
  // (everybody left goes up on it, one way or another: gunview.js)
  bossGone(world, V), V.con && (V.con.over = true);
  const h = world.horde;
  V.f.shots.length = 0;
  for (let i = 0; i < h.used; i++) if (h.on[i]) say(world, 'swept', { id: h.id[i], kind: h.kind[i], x: r1(h.x[i]), y: r1(h.y[i]), z: r1(h.z[i]) }), removeHotdog(h, i);
  V.f.all.clear();
  for (const p of world.players.values()) if (p.c.down) world.events.push({ k: 'heal', p: p.id, up: 1 }), Object.assign(p.c, { down: 0, held: null, hp: p.c.maxHp }), (p.revive = 0);
}
// (and Grace, all the way home: decks.js, every tick of it)
export const homeward = (world, V) => { while (HOME[V.home ?? 0]?.[0] <= V.t) says(world, HOME[V.home ?? 0][1]), (V.home = (V.home ?? 0) + 1); };

export { guard as guardFive };
export function fiveEvent(world, V, e) {
  if (e.k === 'kill') killed(world, V, e);
}
// From the bottom, you come to where they had you (ambush.js), and there's nobody there: the ones who had you were all thrown clear (the Groom, Dec 29: “don't have any enemies surrounding us to start with”)
export const startAt = (V, k) => {
  // (the middle: either side of the way up out of the tunnel; and the top: along the front of it)
  if (V.from === 1) return [(k % 2 ? -1 : 1) * (3.7 + 1.35 * (Math.floor(k / 2) % 5)), 2, Z(28.7 + 1.1 * Math.floor(k / 10))];
  if (V.from === 2) return [((k % 5) - 2) * 1.5, 4, Z(50.4 + 1.1 * Math.floor(k / 5))];
  const [x, y, z] = [FRONT[0], 0, FRONT[1]];
  return [x + ((k % 5) - 2) * 1.2, y, z + Math.floor(k / 5) * 0.9];
};

// For the snapshot: the clock; how far on it is; the hill: how much it's charged, if somebody's in the ring, if it's going backwards; and everybody
export const packFive = (V) => ({
  cl: r1(V.clock), lg: LEGS.indexOf(V.leg), ...(V.act === 'late' ? { lt: Math.min(2, V.late ?? 1) } : {}),
  ...(V.leg === 'hill' ? { hd: Math.round((V.charge / V.long) * 1000) / 1000, in: 1, ch: V.con?.n ?? 0, ...(V.stuck ? { st: 1 } : {}) } : {}),
  ...(V.rites?.() ?? {}), ...packFoes(V), ...packBoss(V, DOING),
});
