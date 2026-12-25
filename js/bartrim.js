// What hangs in the wedding's bar (js/weddingbar.js) that nobody can walk into, so the rules don't know it's there, for the TV's camera to keep out of
// (game.js observe): it used to climb up into the drapes, and sit inside a balloon. Boxes, as nyc.js's trim. No three.js

import { CHEM as K, UP } from './level2.js';

const box = (x0, x1, y0, y1, z0, z1) => ({ min: { x: x0, y: UP + y0, z: z0 }, max: { x: x1, y: UP + y1, z: z1 } });
const [x0, x1, z] = K.benches[0];
const S = K.stand;
const HIGH = K.top - UP;
export const BAR_TRIM = [
  box(K.x0, K.x1, 2.5, HIGH, K.z0, K.z1), // the drapes, the bunting, the chandeliers and the loose balloons
  box(x0, x1, 2.15, HIGH, z - 0.4, z + 0.45), // the bottles over the bar, and its sign
  box(S.x - 0.5, S.x + 0.5, 0.95, HIGH, S.z - 0.5, S.z + 0.5), // the jar, and the shaker over it
  ...[[-2.6, -1.4], [2.6, -1.3], [-2.9, 1.2], [2.9, 1.3]].map(([x, d]) => box(S.x + x - 0.5, S.x + x + 0.5, 2.1, HIGH, S.z + d - 0.25, S.z + d + 0.45)), // the balloons round it
];
