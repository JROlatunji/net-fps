// How long winning level 3's last fight takes, and when everything in it happens: for the rules (gunfight.js) and for what you see (rescue.js, birth.js). No three.js. What happens is the Groom's (Dec 29); how long is Claude's, NOT approved.
// s since the magnet was charged: (it's hauled in: tiersview.js); round in a circle, and down it comes; they're coming; the light; they're on their knees; you run for it, off the deck; through the station, and the airlock you came in by; the ship lets go; aboard, dancing, and out through the window; over the station, and they're everywhere; and then their mark is; it
// changes; it's born; what it's called; and that's all
export const W = { circle: 2.6, swarm: 9.4, light: 14, awe: 15.1, run: 18.6, inside: 20.7, leave: 26.4, aboard: 32.6, out: 38, loom: 46.4, change: 51.6, born: 59.8, name: 63.8, end: 70.2 };
// What Grace says, and when (grace.js won1)
export const SAYS = [[3.3, 'won1'], [10, 'won2'], [15.4, 'won3'], [27.4, 'won4'], [32.9, 'won5']];
// Where the ship is, as it goes: z: m out from the station, straight back; tip: how far round it's turned, 0 to 1; on: m it's gone by itself, the way it's pointing. (It's well clear before it turns: test-gunfight.mjs)
export function going(s) {
  const soft = (v) => ((v = Math.max(0, Math.min(1, v))), v * v * (3 - 2 * v));
  const t = Math.max(0, s - 0.7);
  return { z: 32 * soft(t / 3.6) ** 1.25, tip: soft((s - 2.5) / 2), on: 11 * Math.max(0, s - 3.9) ** 2, burn: soft((s - 3.6) / 0.6) };
}
export const CAKE_1 = 1.31; // m across: what it was on the cart, in level 1 (scenery.js)
