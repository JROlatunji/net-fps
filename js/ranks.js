// Who's stood where in level 3's last fight (the Groom, Dec 29: “All the enemies for tier 1 spawns right at the beginning. Some attack immediately, others walk slowly towards the center where the group is, while other groups of
// enemies hide inside these shields”; and the same on tier 2, and again behind you once the magnet's in). His maps of it: “Five Minutes to Cake battle plan”, and then “Bigger level plan”. How many there are is cakebalance.js; gunfight.js says when. No three.js.
// No Franks (his), and no Gluttons in a bubble: “that's unfair”. Where each bubble goes, and who's in the mix, is Claude's: the map's.
import { CANDLE, GLUTTON, KNEELER, PALLBEARER, USHER, WISHER, spawnHotdog } from './horde.js';
import { groundUnder, solidAt } from './geo.js';
import { FRONT } from './ambush.js';
import { HIGH, ISLES, LOW, ROOFS, TABLE, TIERS, TUNNEL, WALKS, Z } from './tiers.js';
import { add, doing, dropDome, say } from './foes.js';

export const R = 7.5; // m, a bubble: so there's a bit of the chapel, or of the kitchen, inside it. (It was 10: they came down with the rest of it, Dec 30)
// Lettered as on the map: [x, z in from the way in, and how big]. One near and one far, on each tier, and smaller on the second, so there's room round them (the Groom, Dec 30)
export const SPOT = { A: [-21, 17.6, R], B: [21, 10, R], C: [-14.5, 33.2, 5.5], D: [17.4, 39, 5.5] };
// The two sides of the bottom tier aren't the same fight (his, too): the chapel's close up, and full of Kneelers; the catering's a long way to see, and full of whoever shoots. How much of each kind's on its own side
const SIDE = { kneeler: [-1, 0.8], usher: [1, 0.8] };
// Where there's a roof to shoot from: the porch, the stacks, and the walkways; and the top table
export const PERCHES = [
  [ROOFS[1], WALKS[4], ROOFS[1], ROOFS[0], ROOFS[1], WALKS[5], WALKS[1]].map(([a, b, c, d]) => [a, b, c, d, HIGH]),
  [[...TABLE, 2 + LOW]],
];
export const MIX = [
  { kneeler: 0.45, usher: 0.31, wisher: 0.09, pall: 0.1, glutton: 0.05 },
  { kneeler: 0.24, usher: 0.33, wisher: 0.13, pall: 0.12, candle: 0.1, glutton: 0.08 },
  { kneeler: 0.44, usher: 0.3, wisher: 0.12, pall: 0.09, glutton: 0.05 },
];
const KIND = { usher: USHER, wisher: WISHER, pall: PALLBEARER, candle: CANDLE, glutton: GLUTTON };
export const HOLD = 5; // s before any of the ones who shoot does (“at least a few seconds of reprieve for players before flak starts flying”)

// Two to a tier, so there's room in the middle; one, on your own. Behind you, at the end: the nearest two, and all four for four of you and up
export function keysFor(n, hid, many = 4) {
  if (!hid) return [];
  if (many < 2) return [n ? 'D' : 'A'];
  return n === 0 ? ['A', 'B'] : n === 1 || many < 4 ? ['C', 'D'] : ['C', 'D', 'A', 'B'];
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
    const f = dropDome(world, V, [x, z > TIERS[1][2] ? 2 : 0, Z(z)], r, 1.7);
    if (f) f.key = key, there && (doing(f, 'go'), (f.dome = 1));
    return f;
  }).filter(Boolean);
  if (!orbs.length) (open += hid), (hid = 0);
  const list = Object.entries(sorts(n, open + hid)).flatMap(([k, c]) => Array(c).fill(k));
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  list.sort((a, b) => (b === 'glutton') - (a === 'glutton')); // (them first: so they're all out in the open)
  // (who's in which bubble: Kneelers in the chapel's, as many as go, and whoever shoots in the other)
  if (n === 0 && orbs.length > 1) {
    const lean = (q) => (SIDE[q]?.[0] ?? 0) + (rand() - 0.5) * 1.6;
    const all = list.slice(open).map((q) => [q, lean(q)]).sort((a, b) => a[1] - b[1]).map(([q]) => q);
    const half = Math.ceil(all.length / 2);
    all.forEach((q, k) => (list[open + (k < half ? k * 2 : (k - half) * 2 + 1)] = q));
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
      if (i >= 0) (h.y[i] = y), n === 2 && !more.hid && h.id[i] % 3 === 0 && (h.tgt[i] = 1); // (some of them are after the plug: gunfight.js plugged)
      return;
    }
    const f = add(world, V, KIND[what], x, y, Z(z), more);
    if (!f) return;
    f.cd = HOLD + 3 * rand();
    if (!there) doing(f, 'out', 0.9);
    if (!more.hid && !more.isle && !more.perch) f.stroll = 1;
  };
  const [x0, x1] = [TIERS[Math.min(n, 1)][0] + 1.4, TIERS[Math.min(n, 1)][1] - 1.4];
  const y = n ? 2 : 0;
  const clear = (x, z) => orbs.every((f) => Math.hypot(f.at[0] - x, f.at[2] - Z(z)) > f.R + 0.9) && !(Math.abs(x) < 3.3 && z > TUNNEL.down - 0.6 && z < TUNNEL.up + 0.8) && (n || Math.hypot(x - FRONT[0], Z(z) - FRONT[1]) > 7.5);
  const band = (a, b, wide = 1) => () => [(x0 + (x1 - x0) * rand()) * wide, a + (b - a) * rand()];
  let out = 0, up = 0;
  list.forEach((what, k) => {
    if (k >= open) {
      // in one of them: round its heart, not on it
      const f = orbs[(k - open) % orbs.length];
      const [x, z] = find(() => { const [a, r] = [rand() * 6.283, 1.9 + Math.sqrt(rand()) * (f.R - 2.8)]; return [f.at[0] + Math.sin(a) * r, -182 - f.at[2] + Math.cos(a) * r]; }, f.at[1]);
      return put(what, x, f.at[1], z, { hid: f.id });
    }
    // (out on what's floating off the sides: “reasons to use the sides”, his. And up on whatever's got a top to it)
    if (what === 'usher' && n < 2 && out < Math.min(8, Math.floor(many * 0.9) + 1)) {
      const i = n * 2 + (out % 2);
      const s = ISLES[i].spots[(out++ >> 1) % 4];
      return put(what, s[0], s[1], -182 - s[2], { isle: i + 1, yaw: ISLES[i].yaw });
    }
    if (what === 'usher' && n < 2 && up < many + 1) {
      const [a, b, c, d, y] = PERCHES[n][up++ % PERCHES[n].length];
      const at = [a + 0.8 + (b - a - 1.6) * rand(), y, Z(c + 0.8 + (d - c - 1.6) * rand())];
      return put(what, at[0], y, -182 - at[2], { perch: at });
    }
    const near = what === 'kneeler';
    const at = n === 0 ? (near ? band(10, 20, 0.8) : band(12, 25.6)) : n === 1 ? (near ? band(29, 40) : band(34, 47.6)) : near ? band(38, 47.6) : band(28.5, 47.6);
    const side = n === 0 && SIDE[what] && rand() < SIDE[what][1] ? SIDE[what][0] : 0;
    const [x, z] = find(side ? () => { const p = at(); return [side * (6.5 + (Math.abs(p[0]) / x1) * (x1 - 6.5)), p[1]]; } : at, y, clear);
    put(what, x, y, z);
  });
  if (!there) say(world, 'muster', { n });
  return orbs;
}
