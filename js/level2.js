// Level 2 (the lab, docs/level-2.md) as plain numbers, with no three.js in it:
// its own map, nothing to do with New York. level1.js setMap(LAB) lays it out
// in place of the city, on every machine at once; js/lab.js draws it.
//
// So far the arrival and the first room, Quarantine (docs/level-2.md).
// North is -Z, as everywhere:
//
//   the train (z 0..4) on a viaduct over the sea → a landing and a walkway
//   of steel grating → stairs → the terrace, and the lab's front wall with two
//   doors → an airlock behind each → one big hall with glass down the middle
//   them, four rooms that go round it → a room at the far end where the two
//   teams meet. The rocket's on its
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
export const LABS = { x0: -3, x1: 30, z0: -86, roof: 11.4, tower: { x0: 10.5, x1: 26, z0: -52, top: 18.4 } };
export const HOLE = { x0: 0, x1: 7.6, top: 9.4 }; // where something came out through the wall
export const DOORS = [11.6, 15.4]; // (their middles)
export const DOOR = { w: 1.9, h: 2.5, deep: 1.3 };
export const WELCOME = { w: 1.42, h: 2.6, z: -35.7 }; // the sign stood between the two doors: how wide, how high, where
export const PHONE = { x: 17.6, y: UP + 1.6 }; // the speakerphone
export const WINDOW = { x0: 12.6, x1: 20.4, y0: 12, y1: 16.4 }; // Dr Quench's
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
export const WARD = { x: [[-0.6, 13.35], [13.65, 27.6]], z0: -78, z1: -46, top: UP + 7.4 };
// Each front door has an airlock behind it (the Groom, Dec 24): the front doors shut once you're all in
// and the two sides are even, and 'lockIn', into the wards, open once Dr Quench has had his say.
// 'labOut' are the ways out at the far end, and 'glass' is the glass itself, till it goes up.
export const WARD_GATES = ['labA', 'labB'];
export const PASSAGE = { w: 2.8 }; // the airlocks: from the front doors to WARD.z1
export const EXIT = 2.2;
export const MEET = { x0: 8.6, x1: 18.4, z0: -84 };
export const inFrom = (s, x) => (s ? WARD.x[1][1] - x : WARD.x[0][0] + x); // x m in from s's outside wall
export const byGlass = (s, m) => GLASS + (s ? m : -m); // m m from the glass, on side s
// in the airlock, or past it? (clear of its front door)
export const inWard = (m) => m.z < FRONT - DOOR.deep - 0.75;
// the nth of team s, in from the front door
export const wardSpot = (s, n) => ({ x: DOORS[s] + [0, -0.85, 0.85][n % 3], y: UP, z: -44.6 + 1.15 * (Math.floor(n / 3) % 4), yaw: 0 });

// --- The Carousel (docs/level-2.md): one big hall, glass down the middle, and four rooms that go round it like a
// merry-go-round. Each side has a wide way out of its outside wall, and whichever room's there is theirs.
export const HALL = { z: -62, open: 5.2, h: 4.6, deep: 2 }; // its middle; the openings: half their width, height, and how far in the floor goes
export const ROOMS = ['green', 'cold', 'kitchen', 'coats']; // what each does to the side it's facing: gas, darkness, fire, and costumes in two parts
export const roomOf = (ring, s) => ROOMS[(((ring + (s ? 2 : 0)) % 4) + 4) % 4];
export const HURTS = { green: 'gas', cold: 'dark', kitchen: 'fire' };
// Things in the floor that work while somebody's stood on them, the same on both sides of the glass, opposite each
// other. arrows: which way the rooms go round (-1, 1). cure: puts a stop to what's wrong on the OTHER side.
// med: sends the OTHER side some health
export const PLATE = 1.35; // m, half its side
export const PLATES = { back: [2.6, -56.6], on: [2.6, -67.4], cure: [6.6, -72.6], med: [6.6, -51.4] }; // [m from the glass, z]
export const plateAt = (s, k) => ({ x: byGlass(s, PLATES[k][0]), z: PLATES[k][1] });
export const onPlate = (s, k, m) => Math.abs(m.x - byGlass(s, PLATES[k][0])) < PLATE && Math.abs(m.z - PLATES[k][1]) < PLATE;
export const BUTTONS = [0, 1].map((s) => ({ x: byGlass(s, 0.75), z: -59.4 }));
export const HEART = { x: 1.3, z: -62.4 }; // where a couple wait for each other: [m from the glass, z]
export const TABLES = [[3.4, -51.2], [3.4, -72.8]]; // [m in, z]
export const TABLE = 0.85;
// where the guests are stood when you come in, and the first lot in costume: [m in, z]
export const SEATS = Array.from({ length: 30 }, (_, k) => [3.6 + (k % 5) * 1.5 + (Math.floor(k / 5) % 2) * 0.4, -57 - Math.floor(k / 5) * 1.9]);

// What they wear (1 top hat, 2 veil, 4 flowers, 8 party hat, 16 bow tie, 32 balloons). Only while there's a couple to
// find: the guests to start with are plain. ONE costume is on both sides of the glass, on one Intern each: they're the
// couple. The rest of each side have their own lot (ward.js deals them), and costumeOf says which of those.
export const COSTUMES = [1, 2, 4, 8, 16, 32];
export const DOUBLES = [1, 2, 4, 8].flatMap((a) => [a + 16, a + 32]); // (with the cloakroom round: a hat and something else)
export const costumeOf = (id, set) => (set?.length ? set[(id * 7 + 3) % set.length] : 0);

// All Claude's numbers, NOT approved.
// guests: how many there are to kill first, for n of you on a side; start: how many are already in there; wake: s
// before they turn on you whatever you do. The horde comes in waves: how many hunt n of you down, wherever you are;
// more come once there's only `low` of that left, or after `most` s; slots: how many may swing at one of you at once,
// and how often each can (s). lost: s with nobody killed before the last few come in again, in case they're stuck.
// It's a horde with few of them hitting you, NOT few of them. scripts/test-people.mjs checks it's neither deadly nor
// dull for clumsy people: balance on that, never on bots.
// couples: how many; crowd: how many of the rest a side has to kill for the kth; tough: the health of one of a couple
// (a plain Intern's is 50; told which it is people hardly ever kill it, not told they always do), all back once it's
// been left alone for `heal` s; mad: the health of one whose partner's been killed; again: s till there's another
// couple; together: s between the two buttons, at most; idle: s before a couple who are ready do it by themselves
// push: s stood on the same arrow; spin: s the rooms take to go round; grace, sting, every: s before gas or fire starts
// to hurt, how much, and how often; dose, restock: s stood on the health plate, and till it'll do it again; song: s of
// the first dance; last: how much of a horde there is for it (nobody's got a side to themselves by then)
export const QUARANTINE = {
  guests: (n) => 24 + 19 * n, start: (n) => Math.min(30, 12 + 6 * n), wake: 7,
  hunt: (n) => (n === 1 ? 5 : Math.round(3 + 4.5 * n)), low: 0.4, most: 10, lost: 12, slots: 2, every: 2.1,
  couples: 3, crowd: (n, k) => [8, 10, 13][k] + 7 * n, tough: (n) => 150 + 100 * n, heal: 3, mad: (n) => 250 + 200 * n, again: 4, together: 1.3, idle: 25,
  push: 1.2, spin: 5, lazy: 40, grace: 6, sting: 3, stingEvery: 2, dose: 1.2, restock: 12, song: 45, last: 0.65, nag: 22,
};
// s: how long it's quiet about people still outside, then before they're brought in; about the sides
// being uneven, and between saying so; and before it stops asking and evens them up itself
export const LOCK = { late: 9, bring: 30, odd: 3, again: 11, force: 60, clear: 30 };

// Health, in each ward: there again every go
export const AID = [0, 1].flatMap((s) => [
  { x: byGlass(s, 1.5), y: UP, z: -49.6 }, { x: inFrom(s, 1.6), y: UP, z: -76 },
  // (what the other side sends over: none there till they do. AID_SENT: where they start in this list, for side s)
  { x: byGlass(s, 1.4), y: UP, z: -50.8, fight: true }, { x: byGlass(s, 1.4), y: UP, z: -52, fight: true },
]);
export const AID_SENT = (s) => [s * 4 + 2, s * 4 + 3];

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

  const mid = (DOORS[0] + DOORS[1]) / 2;
  solid(mid - WELCOME.w / 2 - 0.12, mid + WELCOME.w / 2 + 0.12, UP, UP + WELCOME.h, WELCOME.z - 0.06, WELCOME.z + 0.06);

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
  for (const s of [0, 1]) {
    // (with the way out to whichever room's there: a bit of floor, and no further)
    const [a, b] = s ? [W.x[1][1], LABS.x1] : [LABS.x0, W.x[0][0]];
    wall(a, b, HALL.z + HALL.open, W.z1);
    wall(a, b, LABS.z0, HALL.z - HALL.open);
    solid(a, b, UP + HALL.h, W.top, HALL.z - HALL.open, HALL.z + HALL.open);
    wall(...(s ? [b, b + 1] : [a - 1, a]), HALL.z - HALL.open, HALL.z + HALL.open);
  }
  box('lab', W.x[0][1], W.x[1][0], UP, W.top, W.z0, W.z1, { gate: 'glass' });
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
  // a table in each corner to get behind
  for (const s of [0, 1]) for (const [x, z] of TABLES) solid(inFrom(s, x) - TABLE, inFrom(s, x) + TABLE, UP, UP + 0.85, z - TABLE, z + TABLE);
}
