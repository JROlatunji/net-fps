// Level 2 (the lab, docs/level-2.md) as plain numbers, with no three.js in it:
// its own map, nothing to do with New York. level1.js setMap(LAB) lays it out
// in place of the city, on every machine at once; js/lab.js draws it.
//
// So far the arrival and the first room, Quarantine (docs/level-2.md).
// North is -Z, as everywhere:
//
//   the train (z 0..4) on a viaduct over the sea → a landing and a walkway
//   of steel grating → stairs → the terrace, and the lab's front wall with two
//   doors → an airlock behind each → two halves side by side, glass between
//   them all the way: the ceremony, the reception, and the steriliser → a room
//   at the far end where the two teams meet. The rocket's on its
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
export const LABS = { x0: -3, x1: 28.6, z0: -136, roof: 11.4, tower: { x0: 10.5, x1: 26, z0: -52, top: 18.4 } };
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
export const WARD = { x: [[-0.6, 13.35], [13.65, 27.6]], z0: -129, z1: -46, top: UP + 5.4 };
// Each front door has an airlock behind it (the Groom, Dec 24): the front doors shut once you're all in
// and the two sides are even, and 'lockIn', into the wards, open once Dr Quench has had his say.
// 'labOut' are the ways out at the far end.
export const WARD_GATES = ['labA', 'labB'];
export const PASSAGE = { w: 2.8 }; // the airlocks: from the front doors to WARD.z1
export const EXIT = 2.2;
export const MEET = { x0: 8.6, x1: 18.4, z0: -135 };
// Each half is three rooms, one after the other, with a door between (its gate's off once you've earned it):
// 0 the ceremony, 1 the reception, 2 the steriliser
export const HALLS = [{ z1: WARD.z1, z0: -70 }, { z1: -70, z0: -96, gate: 'hallA' }, { z1: -96, z0: WARD.z0, gate: 'hallB' }];
export const HALL_DOOR = { w: 3.4, x: [6.4, 20.6] };
export const hallOf = (z) => (z > HALLS[0].z0 ? 0 : z > HALLS[1].z0 ? 1 : 2);
export const HALL_CAGES = [[-53, -65], [-75, -92], [-102, -112.5, -123]]; // (their middles, z) down each outside wall
export const CAGES = HALL_CAGES.flat();
export const inFrom = (s, x) => (s ? WARD.x[1][1] - x : WARD.x[0][0] + x); // x m in from s's outside wall
// the ceremony's pews, and where the guests stand at them: [m in, m in, z]
export const PEWS = [-52.6, -55.4, -58.2, -61, -63.8].flatMap((z) => [[3.7, 6.9, z], [8.5, 11.5, z]]);
export const SEATS = [0, 1, 2].flatMap((k) => PEWS.map(([a, b, z]) => [a + 0.5 + (k * (b - a - 1)) / 2, z + 0.9])).sort((a, b) => a[1] - b[1]);
// the reception's tables, and its dance floor (half its width and length)
export const TABLES = [[4.7, -73.6], [10.9, -74.2], [4.5, -89.2], [10.9, -91.6]];
export const TABLE = 0.85;
export const FLOOR = { x: 6.97, z: -82, w: 3.6, l: 4 };
export const DANCERS = Array.from({ length: 30 }, (_, k) => [FLOOR.x + ((k % 5) - 2) * 1.45 + (k % 2) * 0.3, FLOOR.z + ((Math.floor(k / 5) % 6) - 2.5) * 1.4]);
// (thick: how thick their side walls are. Any thinner than about a metre and one stands behind it swinging at
// you through it, where you can't get at it, and the room never ends)
export const CAGE = { deep: 2.3, half: 1.7, thick: 1.1 };
export const BEDS = [[4.6, -106.8, 1.1, 2.2], [6.4, -118.6, 2.2, 1.1]]; // [m in from the outside wall, z, w, l] (team 1's the other way up, clear of their grid)
export const bedZ = (s, z) => (s ? -224 - z : z);
export const SCREENS = { w: 4.4, h: 1.65, y: UP + 3.3 }; // over each grid: how many are saved
// in the airlock, or past it? (clear of its front door)
export const inWard = (m) => m.z < FRONT - DOOR.deep - 0.75;
// the nth of team s, in from the front door; or by the way into a later room
export const wardSpot = (s, n, room = 0) => room
  ? { x: HALL_DOOR.x[s] + [0, -1, 1][n % 3], y: UP, z: HALLS[room].z1 + 1.2 + 1.15 * (Math.floor(n / 3) % 4), yaw: 0 }
  : { x: DOORS[s] + [0, -0.85, 0.85][n % 3], y: UP, z: -44.6 + 1.15 * (Math.floor(n / 3) % 4), yaw: 0 };
// where they stand in the last room, while it's explained: [m in from the outside wall, z]
export const CROWD = Array.from({ length: 20 }, (_, k) => [4.2 + (k % 5) * 1.55 + (Math.floor(k / 5) % 2) * 0.4, -109.6 - Math.floor(k / 5) * 1.9]);

// The steriliser (the Groom's hats were "impossible", and then dull, so it was built round what the game's
// good at: docs/level-2.md). A grid in the floor by the glass in each ward, and right across from it, on the
// OTHER side, the button that fires it.
export const GRID = 2.7; // m, half its side
export const GRIDS = [{ x: 10.2, z: -107 }, { x: 16.8, z: -117 }];
export const BUTTONS = [{ x: 12.75, z: -117 }, { x: 14.25, z: -107 }]; // BUTTONS[s] is team s's, and fires GRIDS[1 - s]
export const onGrid = (s, x, z, r = 0) => Math.abs(x - GRIDS[s].x) < GRID + r && Math.abs(z - GRIDS[s].z) < GRID + r;
// what the Interns wear in the last room, one thing each (1 top hat, 2 veil, 4 flowers, 8 party hat, 16 bow
// tie, 32 balloons). Everywhere else they're plain (the Groom). The one to save on each side is the only one
// there in its costume; costumeOf: what any of the rest has on, by its number, the same for everyone
export const COSTUMES = [1, 2, 4, 8, 16, 32];
export const costumeOf = (id, saved) => COSTUMES.filter((c) => c !== saved)[(id * 7 + 3) % (saved ? 5 : 6)];
// All Claude's numbers, NOT approved.
// The first two rooms are a fight and nothing else (the Groom: "fight through hordes of these creatures for a
// few minutes before getting into the heavily mechanic cooperative stuff"). halls: [the ceremony, the
// reception]: how many there are to kill, both sides between them, for n of you on a side; start: how many are
// already in there; wake: s before they turn on you whatever you do.
// The horde comes in waves: how many hunt n of you down, wherever you are; more come once there's only `low` of
// that left, or after `most` s; how many may swing at one of you at once, and how often each can (s).
// lost: s with nobody killed before the last few come out of the cages again, in case they're stuck somewhere.
// It's a horde with few of them hitting you, NOT few of them. scripts/test-people.mjs checks it's neither
// deadly nor dull for clumsy people: balance on that, never on bots.
// The steriliser. rounds: how many each side has to save, one a round; crowd: how many of the rest a side has
// to kill in round k, for n of you on it; more: how many more turn up if they lose the one they're saving;
// again: s till there's another to save; tough: its health (a plain Intern's is 50. Measured: told which it
// is, people hardly ever kill it; not told, 5 to 14 times a game. Much more and the shouting's for nothing),
// all back once it's been left alone for `heal` s; charge: s before the grid can fire again; hum: s
// from the button to the bang; bring: s before anyone still in another room is fetched; idle: s it's stood
// there on its own before the grid goes off by itself; nag: s between Grace saying which one it is
export const QUARANTINE = {
  halls: [(n) => 34 + 13 * n, (n) => 38 + 15 * n], start: (n) => Math.min(30, 12 + 6 * n), wake: 7,
  hunt: (n) => (n === 1 ? 6 : Math.round(3 + 4.5 * n)), low: 0.4, most: 10, lost: 12, slots: 2, every: 1.9,
  rounds: 3, crowd: (n, k) => [8, 11, 14][k] + 8 * n, more: (n) => 3 + 2 * n, again: 4, tough: (n) => 150 + 100 * n, heal: 3,
  charge: 4, hum: 0.35, bring: 15, idle: 20, nag: 22,
};
// s: how long it's quiet about people still outside, then before they're brought in; about the sides
// being uneven, and between saying so; and before it stops asking and evens them up itself
export const LOCK = { late: 9, bring: 30, odd: 3, again: 11, force: 60, clear: 30 };

// Health, in each ward: there again every go
export const AID = [0, 1].flatMap((s) => [[12.7, -67.6], [1.2, -71], [12.8, -83], [3.4, -94.8], [1.2, -83.5], [12.7, -58.4], [5, -98.2], [12.6, -99], [1.2, -117.6], [11.4, -111.5], [5.4, -125.6]].map(([x, z]) => ({ x: s ? WARD.x[1][1] - x : WARD.x[0][0] + x, y: UP, z })));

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
  // the walls between the rooms, and the door in each
  for (const { z1: z, gate } of HALLS.slice(1)) for (const s of [0, 1]) {
    const [c, half2] = [HALL_DOOR.x[s], HALL_DOOR.w / 2];
    wall(W.x[s][0], c - half2, z - 0.15, z + 0.15);
    wall(c + half2, W.x[s][1], z - 0.15, z + 0.15);
    solid(c - half2, c + half2, UP + DOOR.h, W.top, z - 0.15, z + 0.15);
    box('lab', c - half2, c + half2, UP, UP + DOOR.h, z - 0.1, z + 0.1, { gate });
  }
  // cages down the outside walls (their sides), and what's been thrown about
  for (const s of [0, 1]) {
    const out = W.x[s][s];
    const d = s ? -1 : 1;
    for (const [a, b, z] of PEWS) solid(Math.min(inFrom(s, a), inFrom(s, b)), Math.max(inFrom(s, a), inFrom(s, b)), UP, UP + 0.5, z - 0.22, z + 0.22);
    for (const [x, z] of TABLES) solid(inFrom(s, x) - TABLE, inFrom(s, x) + TABLE, UP, UP + 0.85, z - TABLE, z + TABLE);
    for (const z of CAGES) for (const e of [-1, 1]) wall(Math.min(out, out + d * CAGE.deep), Math.max(out, out + d * CAGE.deep), z + e * CAGE.half - (e < 0 ? CAGE.thick : 0), z + e * CAGE.half + (e > 0 ? CAGE.thick : 0));
    for (const [bx, bz, w, l] of BEDS) {
      const c = s ? W.x[1][1] - bx : W.x[0][0] + bx;
      solid(c - w / 2, c + w / 2, UP, UP + 0.95, bedZ(s, bz) - l / 2, bedZ(s, bz) + l / 2);
    }
  }
}
