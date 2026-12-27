// Level 3's jumps: the magnet's had to pull you back to the same checkpoint again and again, and Grace has something to say about it (the Groom, Dec 27). Only you hear it, and the TV: it's
// about you, and nobody else has done anything wrong. The host's side, no three.js. The words are in grace.js (fell1 and the rest). When, and how often, are Claude's, NOT approved.
export const TEASE = { first: 4, every: 3, gap: 45 }; // pulled back to one checkpoint this many times, and then this many more; and s between any two of them, whoever they're to
export const TEASES = ['fell1', 'fell2', 'fell3', 'fell4', 'fell5', 'fell6', 'fell7', 'fell8', 'fell9', 'fell10', 'fell11', 'fell12', 'fell13', 'fell14'];
export const HIS = ['fell15', 'fell16']; // (only to Jamal: it's him she's marrying)

// You're back. V: the jumps' state; L: yours (leapsrun.js; a new checkpoint sets L.back to 0). Somebody's talking, or she's only just said one? Then it's the next time you're back
export function stepTease(world, V, p, { quiet, tease }) {
  const L = p.lv;
  L.back = (L.back ?? 0) + 1;
  if (p.bot || L.back < (L.tease ?? TEASE.first) || V.due || !quiet() || world.time < (V.teased ?? -99) + TEASE.gap) return;
  const can = p.c.role === 'groom' ? [...TEASES, ...HIS] : TEASES;
  V.told ??= new Set();
  if (can.every((id) => V.told.has(id))) for (const id of can) V.told.delete(id); // (all of them? Round again)
  const left = can.filter((id) => !V.told.has(id));
  const id = left[Math.floor(world.rand() * left.length)];
  V.told.add(id), (V.teased = world.time), (L.tease = L.back + TEASE.every);
  tease(id, p.id);
}
