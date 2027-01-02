// Drink calls (no three.js): the sim calls drink() when a rule says someone
// drinks, it's tallied per player and goes out as a `drink` event, and the
// HUD shows the banner. The solo rules, approved by the Groom (PROGRESS.md):
//   you go down: a shot (you're the Groom)
//   an objective fails, you're grabbed or pinned, Grace says "hotdog": a sip
//   the boss's signature attack (the torch throw) lands: a shot
//   a Cheers break after each objective: everyone drinks

import { HEAP } from './names.js';
import { MAP } from './level1.js';
import { LAB } from './level2.js';
import { STATION } from './level3.js';

// Off for now (the Groom, Dec 20): sips, shots, the Cheers break's drink, the
// HUD tally and the sips a fast detour earns are all switched off until the
// main loop is settled. Set DRINKING back to true to restore every one of them.
// (The Bartender's special and its wine sway are combat and stay on
// either way.)
export const DRINKING = false;

export const WHY = {
  down: 'You went down',
  fail: 'The objective failed',
  lasso: 'Lassoed',
  pin: 'Pinned by a Wiener Dog',
  hotdog: 'Grace said "hotdog"',
  torch: 'Hit by the Don',
  cheers: 'Cheers!',
};

export function createDrinks() {
  return new Map(); // player id → { sips, shots }
}

// who: a player id, or null for everyone in the world
export function drink(world, who, kind, why) {
  if (!DRINKING) return;
  const ids = who == null ? [...world.players.keys()] : [who];
  for (const id of ids) {
    let d = world.drinks.get(id);
    if (!d) world.drinks.set(id, (d = { sips: 0, shots: 0 }));
    if (kind === 'shot') d.shots++;
    else d.sips++;
  }
  world.events.push({ k: 'drink', p: who ?? '*', kind, why });
}

export function packDrinks(world) {
  const out = {};
  for (const [id, d] of world.drinks) out[id] = [d.sips, d.shots];
  return out;
}

// --- The scorecard (the Groom, Dec 23) -------------------------------------------
// Shub-Dogoth's dead: everyone's numbers, and they say who drinks. The best in a
// column (gold) gives a drink away, to whoever they pick; the worst (red) drinks.
// Sent in d:0 as `sc`: { r: rows, s: [[from, to]...], o: s since it was settled }.
export const CARD = { at: 0.5, pick: 7.5, end: 36, bot: 2, load: 25, alone: 8 }; // s into the stage: it's up; givers pick; whoever hasn't picked loses it; (bots take this long)
// each column: how to read it, and which ends of it count
export const COLUMNS = [
  { name: 'Hotdogs', of: (p) => p.c.kills, gold: 1, red: 1 },
  { name: HEAP, of: (p, w) => w.horde.dealt?.get(p.id) ?? 0, gold: 1, red: 1, share: 1 }, // (share: shown as a % of everybody's)
  { name: 'Revives', of: (p) => p.ups ?? 0, gold: 1 },
  { name: 'Downs', of: (p) => p.downs ?? 0, red: 1, low: 1 }, // (low: the fewer the better)
];
// Level 2 has no hotdogs and no Shub-Dogoth: it's Interns, and throws of the concoction (sim.js flushEvents)
const COLUMNS2 = [{ ...COLUMNS[0], name: 'Interns' }, { name: 'Throws', of: (p) => p.throws ?? 0, gold: 1 }, ...COLUMNS.slice(2)];
// Level 3: the cult, and the three who lead it (bosses.js guardBoss), and who kept falling off: the jumps, and the last fight (sim.js flushEvents)
const COLUMNS3 = [{ ...COLUMNS[0], name: 'Cultists' }, { ...COLUMNS[1], name: 'Bosses' }, { name: 'Falls', of: (p) => p.fell ?? 0, red: 1, low: 1 }, ...COLUMNS.slice(2)];
export const columnsOf = (level) => [COLUMNS, COLUMNS2, COLUMNS3][level - 1]; // (1, 2 or 3)
// Who's at one end of a column: everyone tied there; and from 10 players, whoever's
// next too, if that makes two. Nobody, when they're all the same.
function ends(values, high, n) {
  const sorted = [...new Set(values)].sort((a, b) => (high ? b - a : a - b));
  if (sorted.length < 2) return [];
  const at = (v) => values.flatMap((x, i) => (x === v ? [i] : []));
  const first = at(sorted[0]);
  const next = sorted.length > 2 ? at(sorted[1]) : [];
  return n >= 10 && first.length + next.length <= 2 ? [...first, ...next] : first;
}
// rows: [id, [a number for each column], gives, drinks, gold columns, red columns]
export function scoreRows(world) {
  const all = [...world.players.values()];
  if (all.length < 2) return null; // (nobody to drink with)
  const people = all.filter((p) => !p.bot);
  const on = people.length > 1 ? people : all; // (bots don't drink; but on your own with them you see how it goes)
  const columns = columnsOf(MAP.seed === LAB ? 2 : MAP.seed === STATION ? 3 : 1);
  const cols = columns.map((c) => on.map((p) => c.of(p, world)));
  const rows = on.map((p) => [p.id, [], 0, 0, [], []]);
  columns.forEach((c, k) => {
    if (c.gold) for (const i of ends(cols[k], !c.low, on.length)) if (cols[k][i] > 0) rows[i][2]++, rows[i][4].push(k);
    if (c.red) for (const i of ends(cols[k], Boolean(c.low), on.length)) rows[i][3]++, rows[i][5].push(k);
  });
  rows.forEach((r, i) => (r[1] = cols.map((c, k) => (columns[k].share ? Math.round((100 * c[i]) / (c.reduce((a, b) => a + b, 0) || 1)) : c[i]))));
  return rows.sort((a, b) => b[2] - b[3] - (a[2] - a[3]) || b[1][0] - a[1][0]);
}
export function stepCard(world) {
  const d = world.dir;
  if (d.t < CARD.at) return;
  // (level 2's loading behind it, sim.js layNext: is everybody's machine there? Nobody's holds it up for ever)
  if (d.on) d.ready = d.t - d.onT > CARD.load || [...world.players.values()].every((p) => p.bot || p.rd);
  // (on your own there's nobody to drink with: it only says it's over)
  d.card ??= { r: scoreRows(world) ?? [], s: [], at: world.players.size < 2 ? d.t : -1 };
  if (d.card.at >= 0 || d.t < CARD.pick) return;
  const here = d.card.r.filter(([id]) => world.players.has(id));
  if (d.t > CARD.pick + CARD.bot)
    for (const [id] of here) {
      if (!world.players.get(id).bot) continue;
      const to = here.filter(([o]) => o !== id);
      while (to.length && give(world, id, to[Math.floor(world.rand() * to.length)][0]));
    }
  if (d.t > CARD.end || !here.some(([id]) => left(d.card, id) > 0)) d.card.at = d.t;
}
export const left = (card, id) => (card.r.find((r) => r[0] === id)?.[2] ?? 0) - card.s.filter((s) => s[0] === id).length;
export function give(world, from, to) {
  const { card, t } = world.dir;
  if (!card || card.at >= 0 || t < CARD.pick || from === to || left(card, from) <= 0 || !card.r.some((r) => r[0] === to)) return false;
  card.s.push([from, to]);
  return true;
}
// (n: there's another level after this, and g: everybody's ready for it)
export const packCard = ({ card, t, on, ready }) => (card ? { sc: { r: card.r, s: card.s, p: t >= CARD.pick ? 1 : 0, ...(card.at >= 0 ? { o: 1 } : {}), ...(on ? { n: 1 } : {}), ...(on && ready ? { g: 1 } : {}) } } : {});
export function clearScores(world) {
  delete world.dir.card;
  world.horde.dealt?.clear();
  for (const p of world.players.values()) p.ups = p.downs = p.throws = p.fell = 0;
}
