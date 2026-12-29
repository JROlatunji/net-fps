// Level 3's last fight, as a gunfight: “Five Minutes to Cake” (docs/level-3-gunfight.md, locked; the Groom, Dec 28). The cake's coming down: five minutes to shoot your way up three tiers to the experimental module, plug the
// magnet in, and hold the hill while it charges. The more it charges the more it pulls: their hats, their lids, them, and then the cake. Who comes, when, and how many; the clock; and the hill.
// decks.js calls this instead of finale.js (deckplan.js FIVE; ?fight=0 is how it was). foes.js and bosses.js have what they do, tiers.js where it is, gunview.js what you see. No three.js.
// The shape of it's his. All of the numbers are Claude's, NOT approved: they're for playing.
import { CANDLE, GLUTTON, KNEELER, WISHER, PALLBEARER, SPACER, USHER, WATCHER, removeHotdog, spawnHotdog } from './horde.js';
import { FRONT } from './ambush.js';
import { BLOCKS, COVER_GATES, CRATES, DOMES, ISLES, HILL, MODULE, PLUG, RIFTS, TIERS, VEIL_GATES, Z, inRing } from './tiers.js';
import { DOING, add, addPair, addSinger, doing, dropDome, guard, killed, newFoes, packFoes, pull, say, stepFoes, P as FOES } from './foes.js';
import { addWall, stepWalls } from './lidwall.js';
import { chaperone, packRites } from './rites.js';
import { balanceFor } from './cakebalance.js';
import { SAYS, lasts } from './doomed.js';
import { BUSY } from './vurst.js';
import { bossGone, packBoss, stepBoss, wakeBoss } from './bosses.js';

export const T = {
  clock: 300, // s you've got. Every go's the whole of it, from the way in: no checkpoints (the Groom, Dec 28)
  par: [70, 108, 163, 206], // s in that an ordinary team's done with the bottom, Vurst, the middle and Fûtlong
  pace: [0.6, 1.7, 1.5], // behind that, fewer of them; ahead of it, more: from, to, how quickly
  many: [1, 1], alone: 0.7, // how many Franks, at the bottom and in the middle: times what's written below
  quiet: [4, 3.5, 0, 10], // s of nothing after each
  shooters: 1.8, // times as many of the ones who shoot, all the way up (the Groom, Dec 29: “the whole level needs more shooter enemies”)
  first: 2.2, hold: 4.5, // s till anybody comes at all; and s the first of the ones who shoot are there before they do (the Groom, Dec 29: “at least a few seconds of reprieve for players before flak starts flying”)
  won: 13, // (and how long it takes to lose: doom.js)
  hill: { long: 75, tug: 1.6, sing: 0.5, pulls: [0.25, 0.5, 0.75], every: 3.6 },
};
const DOWN = [[-15, 0, Z(20.4)], [20, 0, Z(20.4)]]; // where they come up on the bottom tier: this side of the veil
const LEGS = ['bottom', 'vurst', 'middle', 'futlong', 'plug', 'hill'];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const r1 = (v) => Math.round(v * 10) / 10;

// Ready. d: the director's; what it keeps, if you've got to go again, is how many times that's been
export function layFive(world, V, d) {
  d.total = d.goes ? (d.total ?? 0) + 1 : 0;
  // (every go's easier than the last: down to under half as many)
  V.ease = Math.max(0.45, 1 - 0.18 * d.total);
  Object.assign(V, { plain: true, long: T.hill.long, f: newFoes(), clock: T.clock, leg: 'bottom', legT: 0, spent: 0, queue: [], started: false, rest: 0, charge: 0, pulled: 0, f_: 1, wall: Z(MODULE.z0), wrecks: [0, 1], boss: null });
  V.f_ = 1;
  for (const g of [...COVER_GATES, ...VEIL_GATES]) world.gates[g] = 1;
}
// (Kneelers, first of all: thirty, for four of you. It was twelve: “The opening needs way more kneelers”, his, Dec 29)
export const praying = (V, many) => Math.round((7 + 6.7 * many ** 0.9) * V.ease);
// (and not so many more for one or two of you)
const armed = (V, n) => (n > 0 ? Math.max(1, some(n * (1 + (T.shooters - 1) * Math.min(1, V.k / 2)))) : 0);

export function stepFive(world, V, dt, many, up, d) {
  const h = world.horde;
  if (V.act === 'late') {
    // (that's it: it's gone over your heads, and down. Nobody gets hurt, watching)
    if ((d.late ?? 1) === 1) while (SAYS[V.said ?? 0]?.[0] <= V.t) says(world, SAYS[V.said ?? 0][1]), (V.said = (V.said ?? 0) + 1);
    if (V.t > lasts(d.late ?? 1) && !world.fail) world.fail = 0.05;
    return;
  }
  V.clock -= dt, (V.spent += dt), (V.legT += dt);
  // (on your own, not as many again; and a team that's well ahead gets more of all of them)
  const k = (V.k = many ** 0.9 * V.ease * (many > 1 ? clamp(V.f_, 0.75, 1.35) : 0.5));
  V.long = T.hill.long * (many > 1 ? 1 : 0.7);
  const B = balanceFor(many);
  (V.B = B.groups), (V.lone = many === 1);
  V.kneelers = (n) => { for (let j = share(V, n, 'kneelers'); j > 0; j--) over(world, V, up); };
  if (V.clock <= 0) {
    (V.act = 'late'), (V.t = 0), (V.clock = 0);
    V.late = d.late = (d.late ?? 0) + 1;
    return void say(world, 'late');
  }
  stepBoss(world, V, dt, up);
  stepWalls(world, V, dt, up);
  stepFoes(world, V, dt, up);
  if (V.rest > 0) { V.rest -= dt; return; }
  V.rites = () => packRites(world, V);
  // (and for pictures and tests: stills-gunfight.mjs)
  V.one_ = (kind, at) => { const f = add(world, V, kind, ...at); if (f) (f.cd = 0), doing(f, 'out', 0.3); return f; };
  V.wall_ = (at, lids, ushers, posts = [], aisle = 0) => procession(world, V, at, lids, ushers, posts, aisle), (V.franks_ = (at, n, more) => { for (let j = 0; j < n; j++) { const f = add(world, V, SPACER, at[0] + (j - (n - 1) / 2) * 1.5, at[1], at[2], more); if (f) (f.cd = 0), doing(f, 'out', 0.3); } });
  const left = [...V.f.all.values()].filter((f) => !['soloist'].includes(f.kind) && f.wreck === undefined && !f.ally && f.kind !== WATCHER).length + crowd(h);
  const next = (leg, quiet = 0) => { (V.leg = leg), (V.legT = 0), (V.started = false), (V.queue = []), (V.rest = quiet); say(world, 'leg', { n: LEGS.indexOf(leg) }); };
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
  // (q[3]: what's got to be done with first. No more than two sorts of anything big at once: his)
  if (q && (!q[3] || q[3]()) && ((V.legT >= q[0] && (left < 14 + 7 * V.k || q[1] === 99)) || (left <= q[1] && V.gap > 1.4))) V.queue.shift(), (V.gap = 0), lot(V, q[4]), q[2]();
  return !V.queue.length;
}
const some = (v) => Math.max(0, Math.round(v));
const named = (names, list) => { names.split(' ').forEach((name, i) => (list[i][4] = name)); return list; };
// So many of them, for so many of you (cakebalance.js): what's written, times the number for the lot it comes in. What sorts there are in a lot is as written; only how many. What's left over is owed to the next time that lot comes round,
// and the first of each sort in each part of the fight always turns up
const SORT = { [USHER]: 'ushers', [WISHER]: 'wishers', [CANDLE]: 'candles', [GLUTTON]: 'gluttons', [PALLBEARER]: 'pallbearers', [SPACER]: 'franks' };
const lot = (V, name) => { V.G = name; V.E = V.B?.[name] ?? 1; };
function share(V, n, sort) {
  if (!(n > 0)) return 0;
  const owed = (V.owed ??= {});
  const key = `${V.G}:${sort}`;
  const due = (owed[key] ?? 0) + n * (V.E ?? 1);
  // (once in each part of the fight, whatever the number: the hill's four lots are one part)
  const seen = `${V.G?.replace(/\d+$/, '')}:${sort}`;
  const come = Math.max(seen in owed ? 0 : 1, Math.floor(due + 0.5));
  owed[seen] = 1;
  owed[key] = due - come;
  return come;
}
// Somebody says something. (Nobody does in here but where he's asked for it: the Groom, Dec 29. So it goes straight out, and doesn't wait its turn: director.js)
const says = (world, id) => world.events.push({ k: 'say', id, cut: 1 });
// Whoever `come` brings, they're there a while before they do anything about it
function held(V, come) {
  const was = new Set(V.f.all.keys());
  come();
  for (const [id, f] of V.f.all) if (!was.has(id)) f.cd = Math.max(f.cd, T.hold + 0.35 * (f.cd % 1));
}
// The first of them: Kneelers, up through the deck in front of you, and straight at you. Something easy to shoot (his: “giving them some easy target practice before the game becomes much harder”)
export function swarm(world, of, V = {}) {
  if ((V.E ?? 1) > 1 || V.lone) of = Math.max(Math.min(3, of), share(V, of, 'kneelers')); // (and never fewer than three in a rush, even alone) // (the balance can only add to these: “The opening needs way more kneelers”, his)
  const solid = [...CRATES, ...BLOCKS];
  let at = 0;
  for (let n = 0; n < of; n++) {
    let x, z;
    do { const k = at++; (x = (k % 2 ? 1 : -1) * (1.6 + 1.9 * Math.floor((k % 12) / 2)) + 0.5 * Math.sin(k * 5)), (z = 17.2 + 1.5 * (k % 3) - 0.9 * Math.floor(k / 12)); } while (solid.some(([x0, x1, z0, z1]) => x > x0 - 0.7 && x < x1 + 0.7 && z > z0 - 0.7 && z < z1 + 0.7) && at < 90);
    const i = spawnHotdog(world.horde, KNEELER, { kind: 'hole', x, y: 0, z: Z(z), yaw: Math.PI, spread: 0 }, true, world.rand);
    if (i >= 0) (world.horde.aggro[i] = 1), say(world, 'climb', { x: r1(x), z: r1(Z(z)) });
  }
}

// A wall of lids, and whoever's looking after it: a Chaperone off to the left of it or the right, or both ('l', 'r'), that goes along with it. (They were out on what's floating off the sides, forty metres off: the Groom, Dec 29, “it's
// visually wrong to have a light connection over the whole map”. aisle: as addWall
function procession(world, V, at, lids, ushers, posts, aisle = 0) {
  const w = addWall(world, V, at, Math.max(2, share(V, lids, 'lids')), share(V, ushers, 'ushers'), aisle);
  for (const p of posts) {
    const e = p === 'l' ? -1 : 1;
    const y = !aisle && Z(24) > at[2] ? 2 : 0;
    const f = chaperone(world, V, [at[0] + e * 6.5, y, y ? at[2] - 2.5 : Z(18.6)], Math.PI, { wall: w.n });
    if (f) f.e = e;
  }
  return w;
}
// Out on one of the ones that are floating
function outside(world, V, tier, e, kinds) {
  const n = ISLES.findIndex((o) => o.tier === tier && o.e === e);
  const o = ISLES[n];
  if (kinds.length) kinds = Array(Math.min(4, share(V, armed(V, kinds.length), SORT[kinds[0]]))).fill(kinds[0]);
  kinds.forEach((kind, j) => { const f = add(world, V, kind, ...o.spots[j % 4], { isle: n + 1, yaw: o.yaw }); if (f) doing(f, 'out', 0.7 + 0.2 * j); });
  say(world, 'rift', { x: r1(o.spots[0][0]), y: o.y, z: r1(o.spots[0][2]) });
}
const times = (kind, n) => Array(some(n)).fill(kind);
const busy = (V, ...kinds) => [...V.f.all.values()].some((f) => kinds.includes(f.kind));

// The bottom, one thing at a time. First Kneelers, and that's all; a breath; then the ones who shoot, who don't, to begin with; then a row of Pallbearers, down the steps from the tier above, with nobody looking after them: you can't
// just shoot your way through this (all his, Dec 29). And as it was before that (the Groom, Dec 28: he couldn't tell what the Chaperones were doing, with everything going on at once): people who shoot; a wall of lids, and that's all; a sniper; and then a Chaperone, on its
// own, out in the open, a long way from who it's looking after. And nobody ever comes from behind the veil: you couldn't get at them there
function bottom(world, V, dt, { k, left, next, d, many }) {
  const f = V.f_ * T.many[0] * (many > 1 ? 1 : T.alone);
  const [a, b] = DOWN;
  // (stood there looking at them won't keep everybody else away for ever)
  const alone = () => !V.walls?.length || V.legT > 56;
  if (V.legT > 0.7 && !V.told) (V.told = 1), says(world, 'five1');
  const out = squads(world, V, left, named('opening opening opening bottom1 bottom2 bottom3 bottom4 bottom5 bottom6', [
    [T.first, -1, () => swarm(world, Math.ceil(praying(V, many) * 0.45), V)],
    [T.first + 2.6, -1, () => swarm(world, Math.ceil(praying(V, many) * 0.3), V)],
    [T.first + 5.2, -1, () => swarm(world, Math.floor(praying(V, many) * 0.25), V)],
    [18, 2 + 0.4 * k, () => held(V, () => (mob(world, V, a, some(0.6 + 0.5 * k * f)), squad(world, V, USHER, b, 1 + some(0.65 * k), 2.4), squad(world, V, WISHER, [b[0] - 9, 0, b[2] - 0.6], 1 + some(0.32 * k), 3)))],
    [26, 3 + 0.7 * k, () => addWall(world, V, [0, 2, Z(35)], Math.max(2, share(V, 3 + some(0.35 * k), 'lids')), 0, 16.4)],
    // (somebody who shoots, from the side of it, if you're all stood in front of that)
    [33, 4 + k, () => (squad(world, V, WISHER, a, 1 + some(0.35 * k), 3), squad(world, V, USHER, b, some(0.6 * k), 2.4))],
    [40, 3 + k, () => ((V.singers = 1), mob(world, V, b, some(0.3 * k * f)), squad(world, V, USHER, a, some(0.6 * k), 2.4), outside(world, V, 0, 1, times(USHER, 0.4 + 0.3 * k)), V.kneelers(some(0.8 * k))), alone],
    // (it's there, on the left, in plain sight, before anybody's put behind it)
    [48, 2.5 + 0.7 * k, () => ((V.singers = 0), procession(world, V, [0, 2, Z(30)], 2 + some(0.5 * k), 0, ['l'], 16.4))],
    [56, 3 + k, () => (mob(world, V, a, some(0.6 + 0.4 * k * f)), squad(world, V, WISHER, b, some(0.4 * k), 3), squad(world, V, USHER, a, some(0.6 * k), 2.4), squad(world, V, GLUTTON, b, some(0.5 * k), 2.4), V.kneelers(some(0.4 * k))), alone],
  ]));
  choir(world, V, dt);
  if (out && V.legT > 42 && alone() && left <= 1 + 0.6 * k) (V.singers = 0), next('vurst', 0.2);
  void d, dt;
}
function vurst(world, V, dt, { many, k, left, next, d, up }) {
  lot(V, 'vurst');
  if (!V.started) (V.started = true), (V.more = 4), wakeBoss(world, V, 'vurst', many);
  // (his vow, from the jumps: the Groom's own words)
  if (V.legT > 0.35 && V.vowed !== 1) (V.vowed = 1), says(world, 'w_v');
  if (V.boss?.dead) {
    bossGone(world, V), says(world, 'five2');
    return unseal(world, 0), paced(V, 1), next('middle', T.quiet[1]);
  }
  if (BUSY.includes(V.boss?.do) && V.boss.do !== 'stun') return;
  // (not many: he's enough to be looking at)
  if ((V.more -= dt) <= 0) (V.more = 9), left < 2 + 0.9 * k && ((V.lots = (V.lots ?? 0) + 1) % 2 ? squad(world, V, USHER, DOWN[0], some(0.5 + 0.35 * k), 2.4) : mob(world, V, DOWN[1], some(0.7 + 0.35 * k), false));
  void up;
}
// The middle: a dome, and the deck on fire round it; then a wall that's looked after from out there, so you've got to go; and then a bell, and the fire
function middle(world, V, dt, { k, left, next, many }) {
  const f = V.f_ * T.many[1] * (many > 1 ? 1 : T.alone);
  const flames = 1 + some(0.28 * k);
  const out = squads(world, V, left, named('middle1 middle2 middle3 middle4 middle5', [
    [0.5, 99, () => (dropDome(world, V, DOMES[0]), squad(world, V, USHER, [0, 2, DOMES[0][2]], 1 + some(0.4 * k), 1.5), mob(world, V, RIFTS[1], some(0.6 * k * f)))],
    [4, 99, () => squad(world, V, CANDLE, RIFTS[0], flames, 3)],
    [16, 3 + k, () => { procession(world, V, [0, 2, Z(37.6)], 2 + some(0.6 * k), some(0.6 + 0.3 * k), many > 1 ? ['l', 'r'] : ['l']), (V.singers = 1 + some(0.3 * k)), outside(world, V, 1, 1, times(USHER, 0.2 + 0.25 * k)); }, () => !busy(V, WATCHER, CANDLE)],
    [27, 4 + k, () => (mob(world, V, RIFTS[1], some(0.6 + 0.6 * k * f)), squad(world, V, GLUTTON, RIFTS[0], some(0.6 + 0.4 * k), 2.6), V.kneelers(some(0.4 * k)))],
    [38, 3 + k, () => ((V.singers = 0), squad(world, V, WISHER, RIFTS[0], 1 + some(0.25 * k), 3), squad(world, V, CANDLE, RIFTS[1], flames, 3), squad(world, V, USHER, RIFTS[1], some(0.3 * k), 2.4)), () => !V.walls?.length],
  ]));
  choir(world, V, dt);
  if (out && V.legT > 30 && left <= 1 + 0.6 * k && !V.walls?.length && !busy(V, WATCHER)) (V.singers = 1), unseal(world, 1), next('futlong', 1);
}
function futlong(world, V, dt, { many, k, left, next, d }) {
  lot(V, 'futlong');
  if (!V.started) (V.started = true), (V.more = 8), (V.wrecks = [0, 1, 2, 3]), wakeBoss(world, V, 'futlong', many);
  choir(world, V, dt);
  if (V.legT > 0.5 && V.vowed !== 2) (V.vowed = 2), says(world, 'w_thick');
  if (V.boss?.dead) {
    bossGone(world, V), says(world, 'five3');
    return paced(V, 3), (V.singers = 0), next('plug', 2.5);
  }
  if ((V.more -= dt) <= 0) (V.more = 7), left < 4 + 2 * k && (V.kneelers(some(0.3 * k)), mob(world, V, RIFTS[2 + ((V.lots = (V.lots ?? 0) + 1) % 2)], some(0.7 + 0.5 * k * V.f_), false));
}
// Nothing at all, for a bit; and then somebody gets there
function plug(world, V, dt, { up, next }) {
  const by = up.find((p) => p.m.y > HILL.y && Math.hypot(p.m.x - PLUG.x, p.m.z - PLUG.z) < 3.2);
  if (!by) return;
  (V.plug = PLUG), (V.charge = 0), (V.pulled = 0), (V.wrecks = [2, 3]);
  say(world, 'plug', { p: by.id }), says(world, 'five4');
  next('hill', 1.4);
}
function hill(world, V, dt, { k, many, up, left, next, d }) {
  lot(V, `hill${V.pulled + 1}`); // (one for each quarter of the magnet's charge)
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
    if (V.pulled === 2) wakeBoss(world, V, 'ghrill', many), says(world, 'five5');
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
    if (V.pulled < 3) mob(world, V, at, some(0.4 + 0.2 * k * f), n % 2 === 0, 0.7);
    if (V.pulled < 3 && n % 2) squad(world, V, USHER, at, some(0.2 + 0.25 * k), 2.4);
    if (n === 3 && many > 1) addWall(world, V, [0, 2, Z(33)], Math.max(2, share(V, 2 + some(0.5 * k), 'lids')), share(V, some(0.6 + 0.3 * k), 'ushers')); // (up the steps at you)
    // (and everybody else, one after another: the end's got the lot)
    if (n % 4 === 1 && [...V.f.all.values()].filter((o) => o.kind === CANDLE).length < 1 + 0.3 * k) squad(world, V, CANDLE, RIFTS[2 + ((n >> 2) % 2)], 1, 2);
    if (n % 5 === 4) squad(world, V, WISHER, RIFTS[2 + (n % 2)], some(0.4 + 0.25 * k), 3);
    if (n % 6 === 2) outside(world, V, 2, n % 12 === 2 ? -1 : 1, times(USHER, 0.3 + 0.25 * k));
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

// Franks, and whoever's driving them
function mob(world, V, at, n, led = true, plug = 0) {
  horde(world, V, at, share(V, n, 'franks'), led, plug);
}
function horde(world, V, [x, y, z], n, led, plug) {
  // (so many and no more out of the one: the rest come out of the other)
  if (n > 22) horde(world, V, RIFTS.find(([a, b]) => a === -x && b === y) ?? RIFTS[0], Math.min(22, n - 22), false, plug), (n = 22);
  const boss = led && share(V, 1, 'leaders') ? add(world, V, USHER, x, y, z, { shell: FOES.usher.shell, led: 1 }) : null; // (who's driving them is one more to count)
  if (boss) doing(boss, 'out', 1);
  for (let j = 0; j < n; j++) {
    const a = j * 2.4;
    const f = add(world, V, SPACER, x + Math.sin(a) * (0.7 + 0.24 * j), y, z + Math.cos(a) * (0.7 + 0.14 * j), { boss: boss?.id ?? 0, plug: world.rand() < plug, hat: V.bare ? 0 : 1 });
    if (f) doing(f, 'out', 0.5 + 0.13 * j);
  }
  say(world, 'rift', { x: r1(x), y, z: r1(z) });
}
function squad(world, V, kind, [x, y, z], n, wide = 1.5) {
  if (kind === USHER || kind === WISHER) n = armed(V, n);
  n = share(V, n, SORT[kind]);
  if (kind === USHER || kind === WISHER) wide = Math.min(wide, 9 / Math.max(1, n));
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
// From the bottom, you come to where they had you (ambush.js), and there's nobody there: the ones who had you were all thrown clear (the Groom, Dec 29: “don't have any enemies surrounding us to start with”)
export const startAt = (V, k) => { const [x, y, z] = [FRONT[0], 0, FRONT[1]]; return [x + ((k % 5) - 2) * 1.3, y, z + Math.floor(k / 5) * 1.2]; };

// For the snapshot: the clock; how far on it is; the hill: how much it's charged, if somebody's in the ring, if it's going backwards; and everybody
export const packFive = (V) => ({
  cl: r1(V.clock), lg: LEGS.indexOf(V.leg), ...(V.act === 'late' ? { lt: Math.min(2, V.late ?? 1) } : {}),
  ...(V.leg === 'hill' ? { hd: Math.round((V.charge / V.long) * 1000) / 1000, in: V.on ?? 0, bk: V.back ?? 0, pu: V.pulled } : {}),
  ...(V.rites?.() ?? {}), ...packFoes(V), ...packBoss(V, DOING),
});
