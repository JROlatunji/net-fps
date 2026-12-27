// What the three who lead the cult say on level 3's jumps, and when (the Groom, Dec 27: six lines in the whole level, the wedding vows gone wrong. docs/level-3-look-plan.md, "What the
// three say"). The host's side: each is said once, to everybody, as the first of you gets there, and never over anybody else. Only the first one gets an answer. No three.js.
// The words are in grace.js (w_dear and the rest); the voices are audio/grace/w_*.mp3, made by scripts/cult-voices.py. Where each goes is Claude's; he's seen it, and said to publish.
const box = (x0, x1, y0, y1, z0, z1) => ({ x, y, z }) => x > x0 && x < x1 && y > y0 && y < y1 && z > z0 && z < z1;
export const VOWS = [
  ['w_dear', box(1, 6, -2, 1, -28, -17), 'w_who', 'w_who_b'], // the first thing you land on outside. Nobody to be seen
  ['w_thick', box(3, 10, -22.5, -19, -116, -105)], // the end of the ledge, before the massive leap: Fûtlong's straight ahead, in front of the Sun
  ['w_speak', box(98, 108, -35.5, -32, -205, -195)], // off the lift
  ['w_v', box(141, 150, -44.5, -41, -21, -10)], // the last shaft: Vurst's on the wall over the tiny hole
  ['w_g', box(138, 160, -56, -52, 40, 54)], // in front of the portals, and Ghrill
];
const KEEP = 20; // s one waits for somebody to stop talking, before it's too late to say it
const LONG = 14; // s the last door would ever wait for the last one

// Every tick. who: whoever counts (nobody real? the bots). quiet(): nobody's talking, or waiting to
export function stepVows(V, now, who, { say, quiet }) {
  V.vow ??= 0; // (the next one)
  for (let i = VOWS.length - 1; i >= V.vow; i--) {
    if (!who.some((p) => p.m.g && !(p.lv?.out > 0) && VOWS[i][1](p.m))) continue;
    (V.vow = i + 1), (V.due = [i, now]);
  }
  if (!V.due) return;
  const [i, at] = V.due;
  if (now - at > KEEP) return void (V.due = null);
  if (!quiet()) return;
  V.due = null;
  for (const id of [VOWS[i][0], ...VOWS[i].slice(2)]) say(id);
}

// The last one, once the last door's ready to go: true when it's been said, and it can
export function lastVow(V, now, { say, quiet }) {
  V.ready ??= now;
  if (now - V.ready > LONG) return true;
  if (!quiet()) return false;
  if (V.done) return true;
  (V.done = true), say('w_all');
  return false;
}
