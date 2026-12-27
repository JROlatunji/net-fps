// Which of the portals it is, on level 3's jumps (section 8). Ghrill leads the cult's responses: the portals answer two at a time, one either side of her, from the middle outwards, the
// lower six and then the upper six. One of them never answers: it's where they all come from (the Groom, Dec 27: the cult's from the garden), and she can give orders to all of the others,
// but not to that. So it's the way on. And that's all you get: nothing she does tells you which it is, however long you take (his: no clues).
// They only let you through once she's done, till the next round: or guessing would be as quick as watching. All of it's on the beat of the music (answersview.js): 150 a minute, so a pair
// every other beat, on the kick and then the snare; three bars of that, and three with the way open. No three.js.
export const BEAT = 0.8; // s between one pair and the next, and she keeps time by it all the way through
export const ROUND = 12 * BEAT; // s
export const PAIRS = [[2, 3], [1, 4], [0, 5], [8, 9], [7, 10], [6, 11]]; // (by their places in leaps.js PORTAL)
const SUNG = PAIRS.length * BEAT;
const LATE = 0.25; // s either side that you'd still get through: what you see's by the music you can hear, and that's never quite the host's clock

// Where it's up to. n: which round; b: which pair, or -1; k: how far to the next beat, 0 to 1; open: you can get through
export function singing(T) {
  const n = Math.floor(T / ROUND);
  const u = T - n * ROUND;
  return { n, b: u < SUNG ? Math.floor(u / BEAT) : -1, k: (u % BEAT) / BEAT, open: u >= SUNG };
}
export const letsBy = (T) => { const u = ((T % ROUND) + ROUND) % ROUND; return u > SUNG - LATE || u < LATE; };
// (stood where they are)
export const facing = (x, y, z) => x > 135 && x < 162 && z > 38 && z < 54 && y > -56 && y < -45;
