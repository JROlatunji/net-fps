// Who's sat waiting in the bride's stomach (the Groom, Dec 25), for church.js: two each of the three costumes that are in there this time, so nobody
// inside can be put wrong by one that isn't. They've got numbers, and they're not going anywhere: only the ones that drop in are after you.

import { BELLY as B, UP } from './level2.js';
import { GUESTS, menu } from './bride.js';
import { INTERN } from './horde.js';

// The chairs, bolted together in a row down either side: [which side, where the first one is, how many]; and m from one to the next (belly.js)
export const ROWS = [[-1, B.z - 2.9, 5], [1, B.z - 1.5, 5]];
export const APART = 0.8;
// (every other one's taken)
const CHAIRS = ROWS.flatMap(([s, z]) => [0, 2, 4].map((k) => ({ s, z: z + k * APART })));

export function waiting(recipe, time) {
  const fits = menu(recipe).map((n) => GUESTS[n]);
  return fits.length ? CHAIRS.map(({ s, z }, n) => {
    const fit = fits[(n + (s > 0 ? 1 : 0)) % fits.length];
    // (each in character: costume-clips.js)
    return { kind: INTERN, x: B.x + s * (B.w - 0.8), y: UP + 0.34, z, yaw: (s * Math.PI) / 2, clip: 'sat' + fit, t: time + n * 0.9, fit, lean: 0, roll: 0, size: 1 };
  }) : [];
}
