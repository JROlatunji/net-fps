// Level 3 (the space station, docs/level-3.md) as plain numbers, no three.js in it. So far only its opening scene: opening.js draws and films it.
// Its own map (level1.js setMap(STATION)): there's nothing on it yet but a floor to stand on.
export const STATION = -3; // the map's number (level 2's is -2)
export const STATION_CP = 23; // its checkpoint (level1.js CHECKPOINTS)

export function layStation({ box }) {
  box('floor', -4, 4, -1, 0, -4, 4);
}

// The opening, shot by shot, s in (the Groom's story, Dec 26): after the rocket, on past it, to the cake; it's too low, and burning; the plan; up on the space
// station; along it, and what's all over it; they're after the astronauts; and they've got the last of them; what they've scratched into it; the ones who lead
// them; the cake comes up, and down they go; from right above; up they get, after it; one of them looks round; you dock; and over all of them to the far side
export const OPEN = { come: 0, low: 7, plan: 12.6, near: 20.2, crawl: 27.4, attack: 32.8, taken: 38.4, etch: 41.4, lords: 45.6, rise: 50.6, above: 56.4, faces: 60.6, turn: 63.8, dock: 69.6, across: 75.6, end: 89.8 };
// The cult's chant: from when, the length of one “hot dog”, and when it stops dead
export const CHANT = { from: 24.2, beat: 2.4, stop: 86.4 };
// How loud it is, 0 to 1
export const chantAt = (T) => {
  const O = OPEN;
  if (T < CHANT.from || T > CHANT.stop) return 0;
  // [from when, how loud, and at the end of it]
  const steps = [[CHANT.from, 0, 0.14], [O.crawl, 0.24, 0.4], [O.attack, 0.3, 0.3], [O.taken, 0.16, 0.16], [O.etch, 0.34, 0.46], [O.lords, 0.62, 0.74], [O.rise, 0.78, 1], [O.above, 1, 1], [O.turn, 0.34, 0.2], [O.dock, 0.22, 0.26], [O.across, 0.5, 0.95], [CHANT.stop, 1, 1]];
  const n = steps.findLastIndex(([t]) => T >= t);
  const [t0, a, b] = steps[n];
  return a + (b - a) * Math.min(1, (T - t0) / ((steps[n + 1]?.[0] ?? T + 1) - t0));
};
// [when, which line] (grace.js)
export const OPEN_SAYS = [[8.2, 'orb1'], [13.1, 'orb2'], [16.9, 'orb3'], [18.3, 'orb4'], [24.5, 'orb5'], [33.5, 'orb6'], [44, 'orb7'], [52.2, 'orb8'], [55.5, 'orb9'], [69.7, 'orb10'], [75.1, 'orb11'], [80.4, 'orb12']];
// [when, what to hear] (audio.js SPACE)
export const OPEN_NOISES = [[5.4, 'burn'], [8.8, 'burn'], [OPEN.near + 0.1, 'reveal'], [OPEN.crawl + 0.6, 'scratch'], [OPEN.crawl + 3.4, 'scratch'], [OPEN.attack + 0.1, 'hunt'], [OPEN.attack + 2.5, 'caught'], [OPEN.taken + 1.15, 'caught'], [OPEN.etch + 0.2, 'scratch'], [OPEN.etch + 1.5, 'scratch'], [OPEN.etch + 2.9, 'lit'], [OPEN.lords + 0.1, 'lords'], [OPEN.rise + 0.2, 'reveal'], [OPEN.turn + 1.3, 'neck'], [OPEN.turn + 4.6, 'lit'], [OPEN.dock + 3, 'dock'], [CHANT.stop, 'hush'], [CHANT.stop + 1, 'wake'], [CHANT.stop + 2.13, 'seen']];
