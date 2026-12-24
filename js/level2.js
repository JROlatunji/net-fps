// Level 2 (the lab, docs/level-2.md) as plain numbers, with no three.js in it:
// its own map, nothing to do with New York. level1.js setMap(LAB) lays it out
// in place of the city, on every machine at once; js/lab.js draws it.
//
// So far the arrival and the first room, Quarantine (docs/level-2.md).
// North is -Z, as everywhere:
//
//   the train (z 0..4) on a viaduct over the sea → a landing and a walkway
//   of steel grating → stairs → the terrace, and the lab's front wall with two
//   doors → an airlock behind each → two wards side by side, glass between
//   them → a room at the far end where the two teams meet. The rocket's on its
//   own rock beyond, out of reach.
//
// Every number here is Claude's, from the Groom's concept picture. NOT approved.

export const LAB = -2; // the map's number (level1.js MAP.seed; a random city's are above 0)
export const LAB_CP = 10; // its checkpoints (level1.js CHECKPOINTS): the train,
export const WARD_CP = 11; // and Quarantine

export const SEA = -6.5; // m: the water. (Under this you're in it: back to the train)
export const UP = 3.2; // the terrace
export const CAR = { x0: -9, x1: 9, z0: 0, z1: 4, h: 3, door: [-1.9, 1.9], doorH: 2.72 };
// the grating, west to east and north to south, all level with the train's floor
export const DECKS = [
  { x0: -5, x1: 5, z0: -8, z1: 0 },
  { x0: -2.5, x1: 3, z0: -20, z1: -8 },
  { x0: -2.5, x1: 9.5, z0: -24, z1: -20 },
];
export const STAIRS = { x0: 4.5, x1: 9, z0: -30, z1: -24, n: 8 };
export const TERRACE = { x0: -3, x1: 25, z0: -37, z1: -30 };
export const FRONT = -37; // the lab's front wall
export const LABS = { x0: -3, x1: 28.6, z0: -86, roof: 11.4, tower: { x0: 10.5, x1: 26, z0: -52, top: 18.4 } };
export const HOLE = { x0: 0, x1: 7.6, top: 9.4 }; // where something came out through the wall
export const DOORS = [11.6, 15.4]; // (their middles)
export const DOOR = { w: 1.9, h: 2.5, deep: 1.3 };
export const PHONE = { x: 17.6, y: UP + 1.6 }; // the speakerphone
export const WINDOW = { x0: 13, x1: 20, y0: 13, y1: 16.2 }; // Dr Quench's
export const ROCKET = { x: -30, y: 0.5, z: -100 };
// railings: [x0, z0, x1, z1, y]
export const RAILS = [
  [-5, -8, -5, 0, 0], [5, -8, 5, 0, 0], [-5, -8, -2.5, -8, 0], [3, -8, 5, -8, 0],
  [-2.5, -24, -2.5, -8, 0], [3, -20, 3, -8, 0], [3, -20, 9.5, -20, 0], [9.5, -24, 9.5, -20, 0],
  [-2.5, -24, 4.5, -24, 0], [9, -24, 9.5, -24, 0],
  [-3, -30, 4.5, -30, UP], [9, -30, 25, -30, UP], [-3, -37, -3, -30, UP], [25, -37, 25, -30, UP],
];
// lumps of the wall, on the terrace (solid): [x, z, w, h, d]
export const RUBBLE = [[1.1, -35.9, 1.7, 0.9, 1.3], [3.4, -36.2, 2.3, 1.3, 1.4], [6.1, -35.8, 1.8, 0.8, 1.5], [4.6, -34.6, 1.0, 0.5, 0.9], [-1.4, -35.4, 1.1, 0.7, 1.0], [8.4, -34.9, 0.9, 0.45, 0.8]];

// Interns wandering about outside, to warm up on (docs/level-2.md, Arrival): where the first ones stand
export const WANDER = [[2.4, -21.5, 0], [12.5, -33.2, UP], [6.8, -34, UP], [1.4, -16, 0], [19, -33, UP], [0.4, -33.4, UP], [7.6, -22, 0], [15.6, -34.6, UP], [22, -34, UP], [9.8, -32, UP]];
export const wanderers = (players) => Math.min(WANDER.length, 2 + 2 * players);

// --- Quarantine: two wards with glass between them, one for each team ---
export const GLASS = 13.5; // its middle (x): team 0's west of it, team 1's east
export const sideOf = (x) => (x < GLASS ? 0 : 1);
export const WARD = { x: [[-0.6, 13.35], [13.65, 27.6]], z0: -79, z1: -46, top: UP + 5.4 };
// Each front door has an airlock behind it (the Groom, Dec 24): the front doors shut once you're all in
// and the two sides are even, and 'lockIn', into the wards, open once Dr Quench has had his say.
// 'labOut' are the ways out at the far end.
export const WARD_GATES = ['labA', 'labB'];
export const PASSAGE = { w: 2.8 }; // the airlocks: from the front doors to WARD.z1
export const EXIT = 2.2;
export const MEET = { x0: 8.6, x1: 18.4, z0: -85 };
export const CAGES = [-52, -62.5, -73]; // (their middles, z) down each outside wall
export const CAGE = { deep: 2.3, half: 1.7 };
export const BEDS = [[6.2, -57.6, 2.2, 1.1], [9.6, -67.4, 1.1, 2.2]]; // [m in from the outside wall, z, w, l]
export const SCREENS = { z: [-54.5, -68.5], w: 6.4, h: 2.5, y: UP + 2.35 }; // on the glass, two for each team
// in the airlock, or past it? (clear of its front door)
export const inWard = (m) => m.z < FRONT - DOOR.deep - 0.75;
// the nth of team s, in from the front door
export const wardSpot = (s, n) => ({ x: DOORS[s] + [0, -0.85, 0.85][n % 3], y: UP, z: -44.6 + 1.15 * (Math.floor(n / 3) % 4), yaw: 0 });
// what Dr Quench has dressed them in; one wears any of these at once (added up)
export const FITS = { top: 1, veil: 2, flowers: 4, party: 8, bow: 16, balloons: 32 };
export const HATS = [1, 2, 4, 8];
export const EXTRAS = [16, 32];
// How it goes (all Claude's numbers, NOT approved): the dressed-up ones a ward has each go;
// the plain ones come in waves: how many hunt n players down at once, wherever they are; the breather once
// a wave's dead (s), and the most between one and the next; how many more keep to the packs, and how fast
// those fill up again (a second), and s between strays from them; how many may be swinging at one player, and how often each can (s);
// s before Grace reads one out, and with nobody on the other side to shout; s before a wrong one's back up.
// It's a horde, with few of them hitting you, NOT few of them: too many hits and nobody lived, too few
// monsters and nobody came (the Groom, Dec 24). scripts/test-people.mjs checks for both.
export const QUARANTINE = {
  faces: 3, dressed: [5, 7, 7], hunt: (n) => Math.round(2 + 2.5 * n), breather: 5, most: 18, packs: (n) => Math.min(14, 6 + 2 * n), rate: 0.4, stray: 5,
  slots: 2, every: 1.5, call: 15, alone: 4, back: 5,
};
// s: how long it's quiet about people still outside, then before they're brought in; about the sides
// being uneven, and between saying so; and before it stops asking and evens them up itself
export const LOCK = { late: 9, bring: 30, odd: 3, again: 11, force: 60, clear: 30 };

// Health, in each ward: there again every go
export const AID = [0, 1].flatMap((s) => [[5, -48.2], [11.4, -61.5], [5.4, -75.6]].map(([x, z]) => ({ x: s ? WARD.x[1][1] - x : WARD.x[0][0] + x, y: UP, z })));

// Lay it out. k: level1.js's own ways of making a box, a floor and a pit
export function layLab({ box, ground, pit, steps }) {
  const solid = (x0, x1, y0, y1, z0, z1) => box('lab', x0, x1, y0, y1, z0, z1);
  pit(-400, 400, -400, 400, -14); // (the sea bed: nobody gets to it)
  const C = CAR;
  // the train: a floor, a roof, and the way out on the north side
  solid(C.x0, C.x1, -0.5, 0, C.z0, C.z1);
  solid(C.x0, C.x1, C.h, C.h + 0.3, C.z0, C.z1);
  solid(C.x0, C.x1, 0, C.h, C.z1 - 0.15, C.z1);
  solid(C.x0, C.x0 + 0.2, 0, C.h, C.z0, C.z1);
  solid(C.x1 - 0.2, C.x1, 0, C.h, C.z0, C.z1);
  solid(C.x0, C.door[0], 0, C.h, C.z0, C.z0 + 0.15);
  solid(C.door[1], C.x1, 0, C.h, C.z0, C.z0 + 0.15);
  solid(...C.door, C.doorH, C.h, C.z0, C.z0 + 0.15);
  for (const [x0, x1] of [[C.x0 + 0.3, -2.9], [2.9, C.x1 - 0.3]]) {
    solid(x0, x1, 0, 0.45, C.z1 - 0.75, C.z1 - 0.15);
    solid(x0, x1, 0, 0.45, C.z0 + 0.15, C.z0 + 0.7);
  }
  // the grating, and the stairs up
  for (const d of DECKS) {
    solid(d.x0, d.x1, -0.3, 0, d.z0, d.z1);
    ground('grating', d.x0, d.x1, d.z0, d.z1);
  }
  steps('lab', { axis: 'z', s: -1 }, STAIRS.z1, STAIRS.x0, STAIRS.x1, 0, UP / STAIRS.n, (STAIRS.z1 - STAIRS.z0) / STAIRS.n, STAIRS.n);
  for (const x of [STAIRS.x0, STAIRS.x1]) solid(x - 0.05, x + 0.05, 0, UP + 1.6, STAIRS.z0, STAIRS.z1);
  // (too high to hop: the drawn ones are 1.1 m)
  for (const [x0, z0, x1, z1, y] of RAILS) solid(x0 - 0.05, x1 + 0.05, y, y + 1.6, z0 - 0.05, z1 + 0.05);
  // the terrace, and the front of the lab with its two doorways
  const T = TERRACE;
  const TOP = LABS.tower.top;
  solid(T.x0, T.x1, UP - 0.5, UP, T.z0, T.z1);
  let x = LABS.x0;
  for (const c of DOORS) {
    solid(x, c - DOOR.w / 2, UP - 0.5, TOP, FRONT - DOOR.deep, FRONT);
    solid(c - DOOR.w / 2, c + DOOR.w / 2, UP + DOOR.h, TOP, FRONT - DOOR.deep, FRONT);
    solid(c - DOOR.w / 2, c + DOOR.w / 2, UP - 0.5, UP, FRONT - DOOR.deep, FRONT);
    x = c + DOOR.w / 2;
  }
  solid(x, LABS.x1, UP - 0.5, TOP, FRONT - DOOR.deep, FRONT);
  for (const [rx, rz, w, h, d] of RUBBLE) solid(rx - w / 2, rx + w / 2, UP, UP + h, rz - d / 2, rz + d / 2);

  // inside: a floor and a roof all through, and solid wherever there's no room
  const W = WARD;
  const back = FRONT - DOOR.deep;
  solid(LABS.x0, LABS.x1, UP - 0.5, UP, LABS.z0, back);
  ground('shopfloor', LABS.x0, LABS.x1, LABS.z0, back, UP);
  solid(LABS.x0, LABS.x1, W.top, TOP, LABS.z0, back);
  const wall = (x0, x1, z0, z1) => solid(x0, x1, UP, W.top, z0, z1);
  DOORS.forEach((c, s) => {
    // each door, and the passage behind it
    box('lab', c - DOOR.w / 2, c + DOOR.w / 2, UP, UP + DOOR.h, back - 0.16, back, { gate: WARD_GATES[s] });
    for (const e of [-1, 1]) wall(c + e * (DOOR.w / 2) - (e < 0 ? 0.4 : 0), c + e * (DOOR.w / 2) + (e < 0 ? 0 : 0.4), back - 0.16, back);
    solid(c - DOOR.w / 2, c + DOOR.w / 2, UP + DOOR.h, W.top, back - 0.16, back);
  });
  const half = PASSAGE.w / 2;
  wall(LABS.x0, DOORS[0] - half, W.z1, back);
  wall(DOORS[0] + half, DOORS[1] - half, W.z1, back);
  wall(DOORS[1] + half, LABS.x1, W.z1, back);
  // out of the airlocks, into the wards
  for (const c of DOORS) {
    box('lab', c - half, c + half, UP, UP + DOOR.h, W.z1, W.z1 + 0.16, { gate: 'lockIn' });
    solid(c - half, c + half, UP + DOOR.h, W.top, W.z1, W.z1 + 0.16);
    solid(c - half, c + half, UP + 3.1, W.top, W.z1 + 0.16, back); // (its ceiling)
  }
  // the wards: outside walls, the glass, and the wall at the end with a way out of each
  wall(LABS.x0, W.x[0][0], LABS.z0, W.z1);
  wall(W.x[1][1], LABS.x1, LABS.z0, W.z1);
  wall(W.x[0][1], W.x[1][0], W.z0, W.z1);
  let at = W.x[0][0];
  for (const c of DOORS) {
    wall(at, c - EXIT / 2, W.z0 - 0.3, W.z0);
    solid(c - EXIT / 2, c + EXIT / 2, UP + DOOR.h, W.top, W.z0 - 0.3, W.z0);
    box('lab', c - EXIT / 2, c + EXIT / 2, UP, UP + DOOR.h, W.z0 - 0.25, W.z0 - 0.05, { gate: 'labOut' });
    at = c + EXIT / 2;
  }
  wall(at, W.x[1][1], W.z0 - 0.3, W.z0);
  // where they meet again: as far as it goes, so far
  wall(W.x[0][0], MEET.x0, LABS.z0, W.z0 - 0.3);
  wall(MEET.x1, W.x[1][1], LABS.z0, W.z0 - 0.3);
  wall(MEET.x0, MEET.x1, LABS.z0, MEET.z0);
  // cages down the outside walls (their sides), and what's been thrown about
  for (const s of [0, 1]) {
    const out = W.x[s][s];
    const d = s ? -1 : 1;
    for (const z of CAGES) for (const e of [-1, 1]) wall(Math.min(out, out + d * CAGE.deep), Math.max(out, out + d * CAGE.deep), z + e * CAGE.half - 0.06, z + e * CAGE.half + 0.06);
    for (const [bx, bz, w, l] of BEDS) {
      const c = s ? W.x[1][1] - bx : W.x[0][0] + bx;
      solid(c - w / 2, c + w / 2, UP, UP + 0.95, bz - l / 2, bz + l / 2);
    }
  }
}
