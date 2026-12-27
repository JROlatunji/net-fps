// Level 3 (the space station, docs/level-3.md) as plain numbers, no three.js in it. Its opening scene (opening.js draws and films it), and then
// the jumps, which have their own layout and their own way of moving: leaps.js, leapsrun.js. So this map (level1.js setMap(STATION)) is only a floor to stand on for the scene.
export const STATION = -3; // the map's number (level 2's is -2)
export const STATION_CP = 23; // its checkpoints (level1.js CHECKPOINTS): the opening scene,
export const LEAPS_CP = 24; // and the jumps

export function layStation({ box }) {
  box('floor', -4, 4, -1, 0, -4, 4);
}

// The opening, shot by shot, s in (the Groom's story, Dec 26): after the rocket, on past it, to the cake; it's too low, and burning; the plan; up on the space
// station; along it, and what's all over it; what they've scratched into it; they're after the astronauts; and it's scratched into them, and they're hotdogs; the ones who lead
// them; the cake comes up, and down they go; from right above; up they get, after it; one of them looks round; you dock; and over all of them to the far side
export const OPEN = { come: 0, low: 7, plan: 12.6, near: 20.2, crawl: 27.4, etch: 32.8, attack: 37, taken: 42.6, lords: 51.6, rise: 56.6, above: 62.4, faces: 66.6, turn: 69.8, dock: 75.6, across: 81.6, end: 95.8 };
// The cult's chant: from when, the length of one “hot dog”, and when it stops dead
export const CHANT = { from: 24.2, beat: 2.4, stop: 92.4 };
// How loud it is, 0 to 1
export const chantAt = (T) => {
  const O = OPEN;
  if (T < CHANT.from || T > CHANT.stop) return 0;
  // [from when, how loud, and at the end of it]
  const steps = [[CHANT.from, 0, 0.14], [O.crawl, 0.24, 0.4], [O.etch, 0.34, 0.46], [O.attack, 0.3, 0.3], [O.taken, 0.16, 0.4], [O.lords, 0.62, 0.74], [O.rise, 0.78, 1], [O.above, 1, 1], [O.turn, 0.34, 0.2], [O.dock, 0.22, 0.26], [O.across, 0.5, 0.95], [CHANT.stop, 1, 1]];
  const n = steps.findLastIndex(([t]) => T >= t);
  const [t0, a, b] = steps[n];
  return a + (b - a) * Math.min(1, (T - t0) / ((steps[n + 1]?.[0] ?? T + 1) - t0));
};
// [when, which line] (grace.js)
export const OPEN_SAYS = [[8.2, 'orb1'], [13.1, 'orb2'], [16.9, 'orb3'], [18.3, 'orb4'], [24.5, 'orb5'], [35.3, 'orb7'], [58.2, 'orb8'], [61.5, 'orb9'], [75.7, 'orb10'], [81.1, 'orb11'], [86.4, 'orb12']];
// [when, what to hear] (audio.js SPACE)
export const OPEN_NOISES = [[5.4, 'burn'], [8.8, 'burn'], [OPEN.near + 0.1, 'reveal'], [OPEN.crawl + 0.6, 'scratch'], [OPEN.crawl + 3.4, 'scratch'], [OPEN.attack + 0.1, 'hunt'], [OPEN.attack + 2.5, 'caught'], [OPEN.taken + 0.95, 'caught'], [OPEN.taken + 1.5, 'scratch'], [OPEN.taken + 2.4, 'scratch'], [OPEN.taken + 3.35, 'swell'], [OPEN.taken + 3.55, 'snap'], [OPEN.taken + 4, 'snap'], [OPEN.taken + 4.05, 'howl'], [OPEN.taken + 4.35, 'snap'], [OPEN.taken + 4.7, 'rip'], [OPEN.taken + 5.15, 'howl'], [OPEN.taken + 5.2, 'guts'], [OPEN.taken + 5.65, 'rip'], [OPEN.taken + 6.1, 'howl'], [OPEN.taken + 6.7, 'burst'], [OPEN.taken + 7.15, 'burst'], [OPEN.taken + 7.5, 'burst'], [OPEN.taken + 8, 'frank'], [OPEN.etch + 0.2, 'scratch'], [OPEN.etch + 1.5, 'scratch'], [OPEN.etch + 2.9, 'lit'], [OPEN.lords + 0.1, 'lords'], [OPEN.rise + 0.2, 'reveal'], [OPEN.turn + 1.3, 'neck'], [OPEN.turn + 4.6, 'lit'], [OPEN.dock + 3, 'dock'], [CHANT.stop, 'hush'], [CHANT.stop + 1, 'wake'], [CHANT.stop + 2.13, 'seen']];

// And how the jumps start, straight on from there (the Groom, Dec 27), in the airlock. s in: out of the white, and the rocket's door shuts behind you; straight ahead, up to the window
// into the station, and it's still going on in there, and there's a Frank; the shutter comes down on it; helmets on; out of your own eyes, and round to the right, to the gap; the magnet
// into the first of its holders; the air goes; and the far wall goes, all by itself; and off you go. (airlock.js draws it, leapsrun.js runs it)
export const LOCK = { ahead: 3, bang: 10.45, shut: 10.9, suit: 11.7, turn: 16.4, plug: 18.2, hall: 20.2, open: 22, end: 24.8 };
export const LOCK_SAYS = [[0.7, 'suitup1'], [4.6, 'suitup2'], [11.4, 'suitup3'], [12.7, 'suitup9'], [14.3, 'suitup4'], [17, 'suitup5'], [18.8, 'suitup6'], [22.9, 'suitup7'], [24.3, 'suitup8']];
// (audio.js SPACE. What's in there is through the glass)
const IN = LOCK.ahead - 1; // (when it started, in there: opening.js taken)
export const LOCK_NOISES = [[1.5, 'shut'], [LOCK.ahead + 0.1, 'reveal'], [IN + 1.6, 'scratch'], [IN + 3.55, 'snap'], [IN + 4, 'snap'], [IN + 4.05, 'howl'], [IN + 4.7, 'rip'], [IN + 5.2, 'guts'], [IN + 6.7, 'burst'], [IN + 7.15, 'burst'], [LOCK.bang, 'bang'], [LOCK.shut, 'shutter'], ...Array.from({ length: 6 }, (_, n) => [LOCK.suit + 0.95 + n * 0.42, 'helmet']), [LOCK.turn + 0.2, 'helmet'], [LOCK.hall + 0.5, 'air'], [LOCK.open, 'gone']];
