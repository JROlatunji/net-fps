// Level 3 (the space station, docs/level-3.md) as plain numbers, no three.js in it. So far only its opening scene: opening.js draws and films it.
// Its own map (level1.js setMap(STATION)): there's nothing on it yet but a floor to stand on.
export const STATION = -3; // the map's number (level 2's is -2)
export const STATION_CP = 23; // its checkpoint (level1.js CHECKPOINTS)

export function layStation({ box }) {
  box('floor', -4, 4, -1, 0, -4, 4);
}

// The opening, shot by shot, s in: you come up on the cake; it goes past the window; after it, and there's the space station; over the far end of it, and
// who's there; one of them looks round; the rocket's tied up; and all of you in the airlock, till the floor opens
export const OPEN = { miss: 0, window: 7.2, chase: 14.6, over: 23.6, turn: 33.4, dock: 39.2, lock: 44.4, hatch: 50, end: 56.5 };
// [when, which line] (grace.js)
export const OPEN_SAYS = [[1.4, 'orb1'], [8.4, 'orb2'], [11.6, 'orb3'], [17.4, 'orb4'], [20.6, 'orb5'], [25.2, 'orb6'], [29.6, 'orb7'], [40, 'orb8'], [45, 'orb9'], [47.4, 'orb10']];
// [when, what to hear] (audio.js SPACE)
export const OPEN_NOISES = [[5.2, 'whoosh'], [OPEN.chase + 3, 'reveal'], [OPEN.over + 0.2, 'choir'], [OPEN.over + 5.4, 'crumbs'], [OPEN.turn + 1.6, 'neck'], [OPEN.turn + 4.5, 'seen'], [OPEN.dock + 2.9, 'dock'], [OPEN.lock + 0.2, 'doors'], [OPEN.hatch - 1, 'air'], [OPEN.hatch, 'hatch'], [OPEN.hatch + 4.7, 'seen']];
