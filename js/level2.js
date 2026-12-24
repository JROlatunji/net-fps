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
export const WARD = { x: [[-0.6, 13.35], [13.65, 27.6]], z0: -78, z1: -46, top: UP + 3.6 }; // (a low ceiling, on purpose)
// Each front door has an airlock behind it (the Groom, Dec 24): the front doors shut once you're all in
// and the two sides are even, and 'lockIn', into the wards, open once Dr Quench has had his say.
// 'outA' and 'outB' are the ways out at the far end, into the airlock you share, and 'glass' is the glass itself, till it goes up.
export const WARD_GATES = ['labA', 'labB'];
export const OUT_GATES = ['outA', 'outB'];
export const PASSAGE = { w: 2.8 }; // the airlocks: from the front doors to WARD.z1
export const EXIT = 2.2;
export const MEET = { x0: 8.6, x1: 18.4, z0: -84 };
export const inFrom = (s, x) => (s ? WARD.x[1][1] - x : WARD.x[0][0] + x); // x m in from s's outside wall
export const byGlass = (s, m) => GLASS + (s ? m : -m); // m m from the glass, on side s
// in the airlock, or past it? (clear of its front door)
export const inWard = (m) => m.z < FRONT - DOOR.deep - 0.75;
// the nth of team s, in from the front door
export const wardSpot = (s, n) => ({ x: DOORS[s] + [0, -0.85, 0.85][n % 3], y: UP, z: -44.6 + 1.15 * (Math.floor(n / 3) % 4), yaw: 0 });

// --- The Interns' office (docs/level-2.md), turned into a chapel: glass down the middle, and the same room either side
// of it. Desks up on a platform along the outside wall, pews below them, and an aisle by the glass. Everything's
// measured [m in from the outside wall, z], so the two sides are each other's mirror image.
export const DECK = { w: 5.2, h: 0.9, z0: -74.4, z1: -48.2 };
export const DECK_STEPS = { zs: [-53.4, -61.9, -70.4], half: 1.25, deep: 0.45 }; // two steps down off it, in three places
export const PEWS = [-50.4, -56.8, -58.9, -65.1, -67.2].map((z) => [6.9, 10.8, z]); // [from, to, z]
export const COLUMNS = [[8.8, -53.6], [8.8, -62], [8.8, -70.4]];
export const SCREENS = [[0, 3.4, -57.6], [1.8, DECK.w, -66]]; // office partitions across the platform: [from, to, z]
// where the guests stand when you come in, their backs to you
export const SEATS = PEWS.flatMap(([a, , z]) => [0, 1, 2, 3].map((k) => [a + 0.5 + k, z + 0.75]));
// How they get in: down out of the ducts in the ceiling, or up out of the vents
export const DUCTS = [[9, -51.8], [9, -60.4], [9, -64], [9, -72.6], [2.6, -51.6], [2.6, -61.8], [2.6, -70.6]];
export const DUCT_Y = 3.05; // their undersides, over the floor
export const VENTS = [[0.8, -50.2], [0.8, -60.6], [0.8, -71.6], [6.4, -75.9], [9.2, -47.3], [5.9, -63.9]];
export const floorAt = (x, z) => (x < DECK.w && z > DECK.z0 && z < DECK.z1 ? DECK.h : 0);
// What the guests who matter have on (1 top hat, 2 veil, 4 flowers, 8 party hat, 16 bow tie, 32 balloons), and a
// button for each on the end wall, by the way out: the same order on both sides
export const COSTUMES = [1, 2, 4, 8, 16, 32];
export const BUTTONS = [0, 1].map((s) => COSTUMES.map((fit, k) => ({ fit, x: inFrom(s, 9.7 - k * 1.25), z: WARD.z0 + 0.25 })));
export const DESKS = [[1.4, -52.6], [3.5, -59.4], [1.5, -64], [3.6, -68], [1.4, -73.2]]; // on the platform
// Under the airlock (whose floor opens), and most of the building: where he makes them
export const PIT = { y: -6.9, x0: WARD.x[0][0], x1: WARD.x[1][1], z0: -85.6, z1: -54 };
export const DROP_AT = { x: GLASS, z: (MEET.z0 + WARD.z0 - 0.3) / 2 }; // where you land
// his machines, all round that, each with somebody young strapped to it: [x, z]
const NEAR = [[11.2, -74.7], [15.8, -84.75], [15.8, -74.7], [11.2, -84.75], [6.6, -81.2], [20.4, -81.2]]; // (right by you)
export const MACHINES = [...NEAR, ...[1.9, 5.8, 9.7, 13.5, 17.3, 21.2, 25.1].flatMap((x, k) => [-83.2, -78.6, -74, -69.4, -64.8, -60.2, -56].map((z) => [x, z + (k % 2 ? 0.8 : -0.4)]))
  .filter(([x, z], n) => n % 5 !== 3 && !(x > MEET.x0 - 1 && x < MEET.x1 + 1 && z < WARD.z0 + 1) && NEAR.every(([a, b]) => Math.hypot(a - x, b - z) > 2.6))];
// When number n of them starts to turn, and how long that takes: s after the button was wrong
export const TURN = { first: 3.6, spread: 5.5, long: 4 };
export const turnAt = (n) => QUARANTINE.drop + TURN.first + TURN.spread * ((n * 0.618) % 1);

// STRICTLY TEMPORARY, for the Groom's play testing ONLY (Dec 25): with one person and bots, Grace says what's on the
// other side. TAKE IT OUT before the party: this line, `HATS` in ward.js, and its reminders in CLAUDE.md and HANDOFF.md.
export const PLAYTEST_HATS = true;

// All Claude's numbers, NOT approved.
// hunt: how many plain ones are after n of you at a time, on each side, for as long as it takes; more: how many times
// that, a minute, it goes up by (to `cap`); low, most: more of them come once there's only `low` of that left, or after
// `most` s; slots, every: how many may swing at one of you at once, and how often each can (s), with n of you on the
// smaller side; aid: s till a health pack's back. first, apart: s before
// the first of the three dressed-up ones turns up, and between them; back: s after one's killed that another crawls in
// in the same thing. think: s after the second button that they're both final. hush: s of nothing, once he's asked who you said, before
// you find out. drop: s from then till there's no floor; pitMost: how many can be after you down there; doom: s till it's over anyway
export const QUARANTINE = {
  start: (n) => Math.min(20, 8 + 4 * n), wake: 60, hunt: (n) => (n === 1 ? 3 : Math.round(2 + 2.2 * n)), more: 0.15, cap: 1.5, low: 0.5, most: 8,
  slots: 1, every: (n) => (n === 1 ? 6 : 3.8), aid: 18, first: 5, apart: 6, back: 4, think: 0.5, hush: 1.1, late: 9, nag: 16, tell: 8,
  drop: 2.9, pitMost: 70, pitSlots: 7, pitEvery: 0.7, doom: 26,
};
// s: how long it's quiet about people still outside, then before they're brought in; about the sides
// being uneven, and between saying so; and before it stops asking and evens them up itself
export const LOCK = { late: 9, bring: 30, odd: 3, again: 11, force: 60, clear: 30 };

// Health, in each ward: there again every go
export const AID = [0, 1].flatMap((s) => [{ x: byGlass(s, 1), y: UP, z: -62 }, { x: inFrom(s, 1.4), y: UP + DECK.h, z: -55.4 }, { x: inFrom(s, 1.2), y: UP, z: -76.4 }]);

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
  // (the airlock at the end: its floor opens, gate 'floor')
  solid(LABS.x0, LABS.x1, UP - 0.5, UP, W.z0 - 0.3, back);
  solid(LABS.x0, MEET.x0, UP - 0.5, UP, LABS.z0, W.z0 - 0.3);
  solid(MEET.x1, LABS.x1, UP - 0.5, UP, LABS.z0, W.z0 - 0.3);
  solid(MEET.x0, MEET.x1, UP - 0.5, UP, LABS.z0, MEET.z0);
  box('lab', MEET.x0, MEET.x1, UP - 0.5, UP, MEET.z0, W.z0 - 0.3, { gate: 'floor' });
  const loose = (s, a, b, y0, y1, z0, z1) => box('lab', Math.min(inFrom(s, a), inFrom(s, b)), Math.max(inFrom(s, a), inFrom(s, b)), y0, y1, z0, z1);
  for (const s of [0, 1]) {
    const D = DECK;
    loose(s, 0, D.w, UP, UP + D.h, D.z0, D.z1);
    for (const z of DECK_STEPS.zs) for (const k of [1, 2]) loose(s, D.w, D.w + k * DECK_STEPS.deep, UP, UP + D.h - k * 0.3, z - DECK_STEPS.half, z + DECK_STEPS.half);
    for (const [a, b, z] of PEWS) loose(s, a, b, UP, UP + 0.5, z - 0.22, z + 0.22);
    for (const [x, z] of COLUMNS) loose(s, x - 0.35, x + 0.35, UP, W.top, z - 0.35, z + 0.35);
    for (const [a, b, z] of SCREENS) loose(s, a, b, UP + D.h, UP + D.h + 1.75, z - 0.08, z + 0.08);
    // (a desk either side of each partition, to get round)
    for (const [x, z] of DESKS) loose(s, x - 0.75, x + 0.75, UP + D.h, UP + D.h + 0.78, z - 0.4, z + 0.4);
  }
  // under it: four walls, and his machines
  const U = PIT;
  solid(U.x0 - 1, U.x1 + 1, U.y - 0.5, U.y, U.z0 - 1, U.z1 + 1);
  for (const [a, b] of [[U.x0 - 1, U.x0], [U.x1, U.x1 + 1]]) solid(a, b, U.y, UP - 0.5, U.z0 - 1, U.z1 + 1);
  for (const [a, b] of [[U.z0 - 1, U.z0], [U.z1, U.z1 + 1]]) solid(U.x0, U.x1, U.y, UP - 0.5, a, b);
  for (const [x, z] of MACHINES) solid(x - 0.6, x + 0.6, PIT.y, PIT.y + 2.5, z - 0.6, z + 0.6);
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
    const [a, b] = s ? [W.x[1][1], LABS.x1] : [LABS.x0, W.x[0][0]];
    wall(a, b, LABS.z0, W.z1);
  }
  box('lab', W.x[0][1], W.x[1][0], UP, W.top, W.z0, W.z1, { gate: 'glass' });
  let at = W.x[0][0];
  for (const c of DOORS) {
    wall(at, c - EXIT / 2, W.z0 - 0.3, W.z0);
    solid(c - EXIT / 2, c + EXIT / 2, UP + DOOR.h, W.top, W.z0 - 0.3, W.z0);
    box('lab', c - EXIT / 2, c + EXIT / 2, UP, UP + DOOR.h, W.z0 - 0.25, W.z0 - 0.05, { gate: OUT_GATES[DOORS.indexOf(c)] });
    at = c + EXIT / 2;
  }
  wall(at, W.x[1][1], W.z0 - 0.3, W.z0);
  // where they meet again: as far as it goes, so far
  wall(W.x[0][0], MEET.x0, LABS.z0, W.z0 - 0.3);
  wall(MEET.x1, W.x[1][1], LABS.z0, W.z0 - 0.3);
  wall(MEET.x0, MEET.x1, LABS.z0, MEET.z0);
  // (nobody crosses over in there: nothing to see, but you can't. Gone once it was the right one)
  box('lab', GLASS - 0.1, GLASS + 0.1, UP, W.top, MEET.z0, W.z0 - 0.3, { gate: 'between' });
}
