// Who's sat waiting in the bride's stomach (the Groom, Dec 25), for church.js: two each of the three kinds that are in there this time, so nobody
// inside can be put wrong by one that isn't. They've got numbers, and they're not going anywhere: only the ones that drop in are after you.

import { BELLY as B, UP } from './level2.js';
import { GUESTS, menu } from './bride.js';
import { BREAKER, INTERN, PEER, PSYCHO, RAT, ROBOT } from './horde.js';

// The chairs, bolted together in a row down either side: [which side, where the first one is, how many]; and m from one to the next (belly.js)
export const ROWS = [[-1, B.z - 2.9, 5], [1, B.z - 1.5, 5]];
export const APART = 0.8;
// (every other one's taken)
const CHAIRS = ROWS.flatMap(([s, z]) => [0, 2, 4].map((k) => ({ s, z: z + k * APART })));
// How each kind of them fits on one: m up; m forward; how big. (The robes hang down to the floor in front, so that one's sunk through the seat)
const FIT = { [INTERN]: [0.34, 0.05, 1], [PSYCHO]: [0.34, 0.05, 1], [RAT]: [0.5, 0, 1], [BREAKER]: [0.1, 0.1, 0.6], [PEER]: [-0.62, 0.12, 0.85], [ROBOT]: [0.1, 0.1, 0.75] };

export function waiting(recipe, time) {
  const kinds = menu(recipe).map((n) => GUESTS[n]);
  return kinds.length ? CHAIRS.map(({ s, z }, n) => {
    const kind = kinds[(n + (s > 0 ? 1 : 0)) % kinds.length];
    const [up, on, size] = FIT[kind];
    return { kind, x: B.x + s * (B.w - 0.75 - on), y: UP + up, z, yaw: (s * Math.PI) / 2, clip: kind === INTERN || kind === PSYCHO ? 'sit' : 'idle', t: time * 0.7 + n * 0.9, fit: 0, lean: 0, roll: 0, size };
  }) : [];
}
