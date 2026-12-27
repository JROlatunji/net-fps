// Which of the portals it is, on level 3's jumps (section 8), and how you'd know. Ghrill leads the cult's responses: the portals answer two at a time, one either side of him, from the
// middle outwards, the lower six and then the upper six. One of them never answers, and he bows to it: it's where they all come from (the Groom, Dec 27: the cult's from the garden), and
// he can give orders to all of the others, but not to that. So it's the way on. The puzzle's Claude's, NOT approved till he's played it.
// They only let you through once he's done, till the next round: or guessing would be as quick as watching. All of it goes by the level's own clock, so it's the same for everybody, and
// one round's as long as a phrase of the music (answersview.js keeps that in step). No three.js.
export const ROUND = 8; // s
export const BEAT = 0.75; // s between one pair and the next
export const PAIRS = [[2, 3], [1, 4], [0, 5], [8, 9], [7, 10], [6, 11]]; // (by their places in leaps.js PORTAL)
const SUNG = PAIRS.length * BEAT;
const LATE = 0.2; // s either side that you'd still get through: what you see's a little behind the host
const PATIENT = 2; // rounds, and then he turns to it, and there's no missing it

// Where it's up to. n: which round; b: which pair, or -1; k: how far through that, 0 to 1; open: you can get through
export function singing(T) {
  const n = Math.floor(T / ROUND);
  const u = T - n * ROUND;
  return u < SUNG ? { n, b: Math.floor(u / BEAT), k: (u % BEAT) / BEAT, open: false } : { n, b: -1, k: (u - SUNG) / (ROUND - SUNG), open: true };
}
export const letsBy = (T) => { const u = ((T % ROUND) + ROUND) % ROUND; return u > SUNG - LATE || u < LATE; };
// (stood where they are)
export const facing = (x, y, z) => x > 135 && x < 162 && z > 38 && z < 54 && y > -56 && y < -45;

// The host, every tick: V.sung is the first whole round anybody was there for
export function stepAnswers(V, T, who) {
  if (V.sung === undefined && who.some(({ m }) => m.g && facing(m.x, m.y, m.z))) V.sung = Math.ceil(T / ROUND - 0.02);
  if (V.found && !(V.sung <= singing(T).n - PATIENT)) V.sung = singing(T).n - PATIENT; // (somebody's been through it: he'll show the rest of you)
}
export const packAnswers = (V) => [V.way, V.sung ?? -1];
export const turned = (T, sung) => sung >= 0 && singing(T).n >= sung + PATIENT;
