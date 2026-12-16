// The intro cutscene's camera (three.js-free maths, for game.js): while the
// director's stage is 'intro', the camera leaves the Groom's head and follows
// these shots, timed to Grace's lines (grace.js INTRO). The world keeps
// running underneath; players can't move until it ends or someone skips.

import { FLOOR_H } from './level1.js';

const Y1 = FLOOR_H; // the apartment's floor (floor 1)
// [from s, camera from, camera to, look from, look to]
const SHOTS = [
  // in the apartment, over the Groom's shoulder to the front windows
  [0, [3, Y1 + 1.8, 60], [1.5, Y1 + 1.7, 52], [0, Y1 + 1.5, 44], [0, Y1 + 1.4, 44]],
  // out of the window: the street below, crawling
  [5, [0, 9, 43], [0, 11, 38], [0, 0, 20], [0, 0, 0]],
  // the skyline, toward the harbour (where it started)
  [10, [-4, 16, 38], [-4, 20, 30], [40, 60, -300], [60, 90, -330]],
  // Canal Street, where the cart guy is
  [16, [-20, 14, -30], [-40, 12, -34], [-60, 0, -52], [-90, 0, -52]],
  // back inside: the party
  [21, [-2, Y1 + 1.6, 49], [-1, Y1 + 1.7, 50], [0, Y1 + 1.4, 56], [0, Y1 + 1.4, 56]],
  // the box with Grace's name on it
  [25, [3.5, Y1 + 1.4, 50], [3.2, Y1 + 1.3, 50.6], [5, Y1 + 0.5, 50], [5, Y1 + 0.5, 50]],
];

const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const ease = (t) => t * t * (3 - 2 * t);

// Where the camera is and what it looks at, t seconds into the intro
export function introShot(t, total = 30) {
  let i = 0;
  while (i + 1 < SHOTS.length && t >= SHOTS[i + 1][0]) i++;
  const [start, from, to, lookFrom, lookTo] = SHOTS[i];
  const end = i + 1 < SHOTS.length ? SHOTS[i + 1][0] : total;
  const k = ease(Math.min(1, Math.max(0, (t - start) / (end - start))));
  return { pos: lerp3(from, to, k), look: lerp3(lookFrom, lookTo, k), cut: t - start < 0.05 };
}
