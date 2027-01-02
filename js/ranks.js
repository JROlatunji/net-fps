// Who's stood where in level 3's last fight (the Groom, Dec 29: “All the enemies for tier 1 spawns right at the beginning. Some attack immediately, others walk slowly towards the center where the group is, while other groups of
// enemies hide inside these shields”; and the same on tier 2, and again behind you once the magnet's in). His maps of it: “Five Minutes to Cake battle plan”, and then “Bigger level plan”. How many there are is cakebalance.js; gunfight.js says when. No three.js.
// No Franks (his), and no Gluttons in a bubble: “that's unfair”. Where each bubble goes, and who's in the mix, is Claude's: the map's.
import { CANDLE, CHAPERONE, GLUTTON, KNEELER, PALLBEARER, USHER, WISHER, spawnHotdog } from './horde.js';
import { groundUnder, solidAt } from './geo.js';
import { FRONT } from './ambush.js';
import { ISLES, LOW, TABLE, TIERS, TUNNEL, Z } from './tiers.js';
import { add, doing, dropDome, say } from './foes.js';

// The bottom's (the Groom's plan, Dec 31, “Vurst eats the bubbles”): three sizes of them, small, medium and big, and each of them a problem of its own. The bigger it is the more shield it's worth to him (vurst.js share).
// [x, z in from the way in, how big, and who's mostly in it, further up].
export const R = 5; // m, a big one
export const SPOT = {
  A: [-17, 5, 3, ''], F: [17, 5, 3, ''], B: [-25.4, 13, 4, ''], E: [25.4, 13, 4, ''], C: [-16, 21, R, ''], D: [16, 21, R, ''],
  G: [-9.6, 36.6, 4, ''], H: [-19.4, 44, 4, 'kneeler'], I: [9.4, 39, 4, 'usher'], J: [18.4, 40.6, 4, ''],
  K: [-9, 61, 3, ''], L: [9, 61, 3, ''], // (up by the module: the hill's)
};
// Who's in which, for 1, 2, 4 and 8 of you. All of them die in a second once you can hit them: it's getting to where you can. A: runners, so you know what a bubble is. F: they shoot, so keep moving. B: lids, that want one of you in
// front and one behind. E: fire and Gluttons, so don't stop. C: what he comes down on: lids and runners at once. D: a Chaperone, and nothing hurts the rest till she's gone. What he gets if you're not there first
const SIZES = [1, 2, 4, 8];
export const WHO = {
  A: { kneeler: [3, 4, 6, 9] }, F: { usher: [0, 2, 4, 6] }, B: { pall: [0, 1, 2, 3], usher: [0, 1, 2, 4] }, E: { candle: [1, 1, 2, 3], glutton: [1, 1, 2, 2], kneeler: [1, 2, 3, 5] },
  C: { pall: [1, 1, 2, 5], kneeler: [1, 2, 8, 20], candle: [0, 1, 2, 4] }, D: { chap: [0, 1, 1, 2], wisher: [0, 1, 3, 8], usher: [0, 1, 5, 11] },
};
// And who's loose: s in, and who, for four of you. It's a mob, straight at you, the moment you've got a gun in your hands: “it should feel frantic to start with” (the Groom, Dec 31. It had been a handful at a time, and “painfully
// boring”). The first lot are stood there as the doors open, all of them in front of you, and nearly all of them only run at you: they're for shooting. By 20 s that's them done with, and whoever's in the bubbles isn't coming all at once: that's your breather
export const WAVES = [[0, { kneeler: 14, wisher: 1, usher: 2 }], [5, { kneeler: 8, usher: 2 }], [11, { kneeler: 8, wisher: 1, usher: 2 }]];
// They come out of the bubbles, too, a few at a time (his, Dec 31: “Some enemies should leave their bubble and fight us, trickling out over time”). from: s in; every: s, on your own, and sooner the more of you there are; keep: how much
// of a bubble stays in it, so there's always something in there worth going in for
export const TRICKLE = { from: 19, every: 5, keep: 0.4, gang: [1, 1, 1, 2, 2, 2, 3, 3, 3] };
const between = (a, many) => { const m = Math.min(8, many); const k = Math.max(0, SIZES.findLastIndex((q) => q <= m)); return k >= 3 ? a[3] : a[k] + ((a[k + 1] - a[k]) * (m - SIZES[k])) / (SIZES[k + 1] - SIZES[k]); };
const total = (o) => Object.values(o).reduce((a, b) => a + b, 0);
const whoIn = (key, many) => Object.fromEntries(Object.entries(WHO[key]).map(([k, v]) => [k, k === 'pall' ? Math.floor(between(v, many)) : between(v, many)])); // (never more lids than there are of you to get round them)
// (what there'd be if nobody'd touched it: cakebalance.js says how many there are, and it's shared out like that)
export const PLAN = (many) => [Math.round((38 * (many + 1)) / 5), Math.round(keysFor(0, 1, many).reduce((a, k) => a + total(whoIn(k, many)), 0))];
const scaled = (o, by) => Object.entries(o).flatMap(([k, v]) => Array(Math.max(v >= 0.75 ? 1 : 0, k === 'pall' ? Math.floor(v * by + 0.3) : Math.round(v * by))).fill(k));
export const waves = (many, open) => WAVES.map(([at, o]) => [at, scaled(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, (v * (many + 1)) / 5])), open / PLAN(many)[0])]);
// Where there's a roof to shoot from: the porch, the stacks, and the walkways; and the top table
export const PERCHES = [
  [],
  [[...TABLE, 2 + LOW]],
];
export const MIX = [
  { kneeler: 0.45, usher: 0.31, wisher: 0.09, pall: 0.1, glutton: 0.05 },
  { kneeler: 0.24, usher: 0.33, wisher: 0.13, pall: 0.12, candle: 0.1, glutton: 0.08 },
  { kneeler: 0.44, usher: 0.3, wisher: 0.12, pall: 0.09, glutton: 0.05 },
];
export const FAR = 14; // m from where you start, on the bottom, before there's anybody at all: “Being ambushed right at the beginning feels bad” (his, Dec 30)
const KIND = { usher: USHER, wisher: WISHER, pall: PALLBEARER, candle: CANDLE, glutton: GLUTTON, chap: CHAPERONE };
export const HOLD = [8, 5, 5]; // (the bottom, the middle, and behind you) s before any of the ones who shoot does (“at least a few seconds of reprieve for players before flak starts flying”)

// How many of Ghrill's choir there are, for so many of you, and that's how many bubbles: one of them in each, and everybody else who's in there with it (the Groom, Jan 2: “Number of bubbles to pop and choir to kill changes with number of players”)
export const CHOIR = [3, 3, 4, 4, 5, 5, 6, 6, 6];
// Which there are, for so many of you. The first of the bottom ones is where Vurst comes down (vurst.js). Behind you, at the end: what's up there, and a couple from the bottom
export function keysFor(n, hid, many = 4) {
  if (!hid) return [];
  const k = many < 2 ? 0 : many < 4 ? 1 : 2;
  return n === 0 ? (k ? ['C', 'D', 'B', 'E', 'A', 'F'] : ['C', 'E', 'A']) : n === 1 ? ['G', 'J', 'H', 'I'].slice(0, [2, 3, 4][k]) : ['I', 'K', 'H', 'L', 'G', 'J'].slice(0, CHOIR[Math.min(8, many)]);
}
// So many of each, that add up
export function sorts(n, many) {
  const all = Object.entries(MIX[n]).map(([k, v]) => [k, v * many]);
  const o = Object.fromEntries(all.map(([k, v]) => [k, Math.floor(v)]));
  let left = many - Object.values(o).reduce((a, b) => a + b, 0);
  for (const [k] of all.sort((a, b) => (b[1] % 1) - (a[1] % 1))) if (left-- > 0) o[k]++;
  return o;
}

// All of them, at once. n: 0 the bottom, 1 the middle, 2 behind you, once the magnet's in; [open, hid]: how many are out in the open, and how many are in bubbles; there: they've been there all along
export function muster(world, V, n, [open, hid], many, there = false) {
  const rand = world.rand;
  const h = world.horde;
  const orbs = keysFor(n, hid, many).map((key) => {
    const [x, z, r] = SPOT[key];
    const f = dropDome(world, V, [x, z > TIERS[2][2] ? 4 : z > TIERS[1][2] ? 2 : 0, Z(z)], r, 1.7);
    if (f) (f.key = key), there && (doing(f, 'go'), (f.dome = 1));
    return f;
  }).filter(Boolean);
  if (!orbs.length) (open += hid), (hid = 0);
  const by = n ? 0 : hid / PLAN(many)[1];
  if (!n) open = hid = 0; // (the loose ones come when they come: gunfight.js bottom)
  const list = Object.entries(sorts(n, open + hid)).flatMap(([k, c]) => Array(c).fill(k));
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  // (them first: so they're all out in the open. And a Well-wisher or two, if it's the start of it: something to dodge, the Groom, Dec 30)
  let sent = n < 2 ? Math.min(2, Math.ceil(many / 2)) : 0;
  const front = list.filter((q) => q === 'glutton' || (q === 'wisher' && sent-- > 0));
  const rest = [...list]; for (const q of front) rest.splice(rest.indexOf(q), 1);
  list.splice(0, list.length, ...front, ...rest);
  // (who's in which bubble: each has a kind of its own, as far as they go round. The same number in each)
  const inside = orbs.map((f) => (n ? [] : scaled(whoIn(f.key, many), by)));
  if (n) {
    const room = (k) => Math.floor(hid / orbs.length) + (k < hid % orbs.length ? 1 : 0);
    for (const q of list.splice(open)) {
      const free = orbs.map((_, k) => k).filter((k) => inside[k].length < room(k));
      const want = (k) => (SPOT[orbs[k].key][3] === q ? 2 : SPOT[orbs[k].key][3] ? 0 : 1) + rand() * 0.9;
      const best = free.map((k) => [want(k), k]).sort((a, b) => b[0] - a[0])[0]?.[1] ?? 0;
      inside[best].push(q);
    }
  }
  const used = [];
  // somewhere to stand: on the deck, with nobody and nothing in the way. from: gives [x, z] to try
  const find = (from, y, may = () => true) => {
    let apart = 2.2;
    let at = null;
    for (let k = 0; k < 260; k++) {
      at = from();
      if (k % 40 === 39) apart *= 0.82;
      const [x, z] = at;
      if (used.every((u) => (u[0] - x) ** 2 + (u[1] - z) ** 2 > apart * apart) && Math.abs(groundUnder(x, Z(z), y + 0.6, 0.35) - y) < 0.05 && ![[0, 0], [0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]].some(([a, b]) => solidAt(x + a, y + 0.7, Z(z) + b)) && may(x, z)) break;
    }
    used.push(at);
    return at;
  };
  const put = (what, x, y, z, more = {}) => {
    if (what === 'kneeler') {
      const i = spawnHotdog(h, KNEELER, { kind: 'walk', x, y, z: Z(z), yaw: Math.PI, spread: 0 }, true, rand);
      if (i >= 0) (h.y[i] = y);
      return;
    }
    const f = add(world, V, KIND[what], x, y, Z(z), more);
    if (!f) return;
    if (more.hid && n === 0) f.flock = more.hid; // (whoever a Chaperone in there's looking after, in it and out of it: rites.js)
    f.cd = HOLD[n] + (n ? 3 : 7) * rand();
    if (!there) doing(f, 'out', 0.9);
    if (!more.hid && !more.isle && !more.perch) f.stroll = 1;
  };
  const [x0, x1] = [TIERS[Math.min(n, 1)][0] + 1.4, TIERS[Math.min(n, 1)][1] - 1.4];
  const y = n ? 2 : 0;
  const clear = (x, z) => orbs.every((f) => Math.hypot(f.at[0] - x, f.at[2] - Z(z)) > f.R + 0.9) && !(Math.abs(x) < 3.3 && z > TUNNEL.down - 0.6 && z < TUNNEL.up + 0.8) && (n || Math.hypot(x - FRONT[0], Z(z) - FRONT[1]) > FAR) && (n !== 1 || V.from !== 1 || z > 33.5 || Math.abs(x) > 15); // (and not on top of you, if it's from there you're starting)
  const band = (a, b, wide = 1) => () => [(x0 + (x1 - x0) * rand()) * wide, a + (b - a) * rand()];
  let out = 0, up = 0;
  inside.forEach((all, k) => all.forEach((what) => {
    // in one of them: round its heart, not on it
    const f = orbs[k];
    const [x, z] = find(() => { const [a, r] = [rand() * 6.283, 1.6 + Math.sqrt(rand()) * (f.R - 2.3)]; return [f.at[0] + Math.sin(a) * r, -182 - f.at[2] + Math.cos(a) * r]; }, f.at[1]);
    put(what, x, f.at[1], z, { hid: f.id });
  }));
  list.forEach((what) => {
    // (out on what's floating off the sides: “reasons to use the sides”, his. And up on whatever's got a top to it)
    if (what === 'usher' && n === 1 && out < Math.min(8, Math.floor(many * 0.9) + 1)) {
      const i = (n - 1) * 2 + (out % 2);
      const s = ISLES[i].spots[(out++ >> 1) % 4];
      return put(what, s[0], s[1], -182 - s[2], { isle: i + 1, yaw: ISLES[i].yaw });
    }
    if (what === 'usher' && n === 1 && up < many + 1) {
      const [a, b, c, d, y] = PERCHES[n][up++ % PERCHES[n].length];
      const at = [a + 0.8 + (b - a - 1.6) * rand(), y, Z(c + 0.8 + (d - c - 1.6) * rand())];
      return put(what, at[0], y, -182 - at[2], { perch: at });
    }
    const near = what === 'kneeler';
    const at = n === 0 ? (near ? band(9, 26, 1) : band(12, 25.8)) : n === 1 ? (near ? band(29, 40) : band(34, 47.6)) : near ? band(38, 47.6) : band(28.5, 47.6);
    const [x, z] = find(at, y, clear);
    put(what, x, y, z);
  });
  if (!there) say(world, 'muster', { n });
  return orbs;
}
// One of the loose ones: straight in through the wall, in front of you. there: they're stood on the deck already, between the two big bubbles, looking at you
export function comeOut(world, V, what, there = false) {
  const h = world.horde;
  const rand = world.rand;
  let x, z;
  for (let k = 0; k < 60; k++) {
    x = there ? 21 * rand() - 10.5 : (rand() < 0.5 ? -1 : 1) * (3.6 + 6 * rand()), (z = there ? 19.6 + 5.8 * rand() : 25.4 + 0.8 * rand());
    if (!there) break;
    const apart = 1.9 - 0.02 * k;
    let ok = !solidAt(x, 0.7, Z(z)) && !solidAt(x + 0.5, 0.7, Z(z)) && !solidAt(x - 0.5, 0.7, Z(z)) && (V.orbs ?? []).every((f) => Math.hypot(f.at[0] - x, f.at[2] - Z(z)) > f.R + 0.8);
    for (let i = 0; i < h.used && ok; i++) if (h.on[i] && Math.hypot(h.x[i] - x, h.z[i] - Z(z)) < apart) ok = false;
    if (ok) break;
  }
  if (what === 'kneeler') { const i = spawnHotdog(h, KNEELER, { kind: 'walk', x, y: 0, z: Z(z), yaw: Math.PI, spread: 0 }, true, rand); if (i >= 0) h.y[i] = 0; return; }
  const f = add(world, V, KIND[what], x, 0, Z(z), {});
  if (f) (f.cd = (there ? 4.5 : 1.5) + 2.5 * rand()), there || doing(f, 'out', 0.6);
}
// Who's in it, the ones who'd be first out of it at the front: a Glutton (it's not fair to have one in there with you: his), then whoever runs, then whoever shoots. Not a Chaperone, nor whoever's got a lid
const FIRST = [GLUTTON, WISHER, KNEELER, USHER, CANDLE];
const within = (world, V, f) => {
  const h = world.horde;
  const all = [];
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.id[i] === f.id) continue;
    const o = V.f.all.get(h.id[i]);
    if (o ? o.hid === f.id : h.kind[i] === KNEELER && Math.hypot(h.x[i] - f.at[0], h.y[i] - f.at[1], h.z[i] - f.at[2]) < f.R) all.push(i);
  }
  return all;
};
// A few of them out of one bubble, on the side you're on; and it's a different bubble each time, as long as there's one with enough in it
export function trickle(world, V, dt, many, up) {
  if (V.legT < TRICKLE.from && V.leg === 'bottom') return;
  if (V.boss && V.boss.do === 'emerge') return;
  if ((V.drip = (V.drip ?? 0) - dt) > 0 || !up.length) return;
  const h = world.horde;
  const m = Math.min(8, many);
  const gang = TRICKLE.gang[m];
  V.drip = (TRICKLE.every * gang * (V.boss ? 1.8 : 1)) / m ** 0.7;
  const may = (V.orbs ?? []).filter((f) => f.dome > 0 && !f.awake && f.key && V.boss?.meal !== f).map((f) => { const all = within(world, V, f); f.most = Math.max(f.most ?? 0, all.length); return { f, all, spare: all.length - Math.max(1, Math.ceil(f.most * TRICKLE.keep)) }; }).filter((o) => o.spare > 0);
  const o = may.sort((a, b) => (a.f.drips ?? 0) - (b.f.drips ?? 0) || b.spare - a.spare)[0];
  if (!o) return;
  const { f } = o;
  f.drips = (f.drips ?? 0) + 1;
  const q = [...up].sort((a, b) => Math.hypot(a.m.x - f.at[0], a.m.z - f.at[2]) - Math.hypot(b.m.x - f.at[0], b.m.z - f.at[2]))[0];
  const at = Math.atan2(q.m.x - f.at[0], q.m.z - f.at[2]);
  const go = o.all.filter((i) => FIRST.includes(h.kind[i])).sort((a, b) => FIRST.indexOf(h.kind[a]) - FIRST.indexOf(h.kind[b])).slice(0, Math.min(gang, o.spare));
  go.forEach((i, k) => {
    // (just outside of it, wherever there's room)
    for (let n = 0; n < 24; n++) {
      const a = at + (k - (go.length - 1) / 2) * 0.35 + (n % 2 ? 1 : -1) * 0.13 * n;
      const [x, z] = [f.at[0] + Math.sin(a) * (f.R + 0.9), f.at[2] + Math.cos(a) * (f.R + 0.9)];
      if (solidAt(x, 0.7, z) || Math.abs(groundUnder(x, z, 0.6, 0.35)) > 0.05) continue;
      (h.x[i] = x), (h.z[i] = z), (h.y[i] = 0), (h.yaw[i] = a + Math.PI);
      const e = V.f.all.get(h.id[i]);
      if (e) (e.hid = 0), (e.flock = 0) /* (out of there, and she's not looking after them any more) */, (e.ok = [x, 0, z]), (e.cd = 0.8 + rand1(world)), doing(e, 'out', 0.5);
      say(world, 'slip', { id: f.id, x: Math.round(x * 10) / 10, z: Math.round(z * 10) / 10 });
      return;
    }
  });
}
const rand1 = (world) => world.rand();
