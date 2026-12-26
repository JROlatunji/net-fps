// Level 3 (the space station, docs/level-3.md) as plain numbers, no three.js in it. So far only its opening scene: opening.js draws and films it.
// Its own map (level1.js setMap(STATION)): there's nothing on it yet but a floor to stand on.
export const STATION = -3; // the map's number (level 2's is -2)
export const STATION_CP = 23; // its checkpoint (level1.js CHECKPOINTS)

export function layStation({ box }) {
  box('floor', -4, 4, -1, 0, -4, 4);
}

// The opening, shot by shot, s in (the Groom's story, Dec 26): the cake's too low, and burning; the plan; up on the space station; along it, and what's all over it;
// what they've scratched into it; the cake comes over, and down they go; from right above; and up they get, after it; you dock; and over all of them to the far side
export const OPEN = { low: 0, plan: 6.4, near: 14, crawl: 21.2, etch: 27.2, rise: 31.4, above: 37, faces: 41.4, dock: 45.6, across: 51.4, end: 65.6 };
// The cult's chant: from when, the length of one “hot dog”, and when it stops dead
export const CHANT = { from: 18, beat: 2.4, stop: 62.2 };
// How loud it is, 0 to 1
export const chantAt = (T) => {
  const O = OPEN;
  if (T < CHANT.from || T > CHANT.stop) return 0;
  const [a, b, k] = T < O.crawl ? [0, 0.14, (T - CHANT.from) / (O.crawl - CHANT.from)] : T < O.rise ? [0.24, 0.5, (T - O.crawl) / (O.rise - O.crawl)] : T < O.dock ? [0.8, 1, (T - O.rise) / 4] : T < O.across ? [0.22, 0.26, 1] : [0.5, 0.9, (T - O.across) / 7];
  return a + (b - a) * Math.min(1, k);
};
// [when, which line] (grace.js)
export const OPEN_SAYS = [[0.9, 'orb1'], [6.9, 'orb2'], [10.7, 'orb3'], [12.1, 'orb4'], [18.3, 'orb5'], [29.9, 'orb7'], [33, 'orb8'], [35.7, 'orb9'], [45.5, 'orb10'], [50.9, 'orb11'], [56.2, 'orb12']];
// [when, what to hear] (audio.js SPACE)
export const OPEN_NOISES = [[0.05, 'burn'], [3.4, 'burn'], [OPEN.near + 0.1, 'reveal'], [OPEN.crawl + 0.6, 'scratch'], [OPEN.crawl + 3.4, 'scratch'], [OPEN.etch + 0.2, 'scratch'], [OPEN.etch + 1.5, 'scratch'], [OPEN.etch + 2.9, 'lit'], [OPEN.rise + 0.2, 'reveal'], [OPEN.dock + 3, 'dock'], [CHANT.stop, 'hush'], [CHANT.stop + 1, 'wake'], [CHANT.stop + 2.13, 'seen']];
