// Level 2 (the lab, docs/level-2.md) as plain numbers, with no three.js in it:
// its own map, nothing to do with New York. level1.js setMap(LAB) lays it out
// in place of the city, on every machine at once; js/lab.js draws it.
//
// So far the arrival and the first room, Quarantine (docs/level-2.md).
// North is -Z, as everywhere:
//
//   the train (z 0..4) on a viaduct over the sea → a landing and a walkway
//   of steel grating → stairs → the terrace, and the lab's front wall with two
//   doors → an airlock behind each → the rehearsal, with glass down the middle → an airlock → the office, with glass down the middle → an airlock both
//   teams share → the stores, a dark corridor each and a room at the end → another airlock,
//   and that's as far as it goes. The rocket's on its
//   own rock beyond, out of reach.
//
// Every number here is Claude's, from the Groom's concept picture. NOT approved.

import { START, MAZE, PER_SIDE, between } from './labmaze.js';
import { CHURCH, FENCE, PEW, PEWS as CHURCH_PEWS, PLANS, ROWS_MOST, STAND, halfOf } from './pewplan.js';

export const LAB = -2; // the map's number (level1.js MAP.seed; a random city's are above 0)
export const LAB_CP = 10; // its checkpoints (level1.js CHECKPOINTS): the train,
export const WARD_CP = 11; // and Quarantine
export const CHEM_CP = 19; // the chemistry lab
export const BRIDE_CP = 20; // and the reactor hall
export const REHEARSAL_CP = 21; // (the room before the office: it came later, so it's last here)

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
export const LABS = { x0: -3, x1: 30, z0: -236.3, roof: 11.4, tower: { x0: 10.5, x1: 26, z0: -52, top: 18.4 } };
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
// (room 1: in the airlock before it; 2: at the end of its corridor)
// (3: that; 0: in the airlock before the office)
export const wardSpot = (s, n, room = 3) => (room === 2 ? { x: inFrom(s, 2 + 1.2 * (n % 3)), y: UP, z: MAZE_AT.z0 + DZ - 2 - 1.2 * (Math.floor(n / 3) % 3), yaw: 0 } : room < 3 ? { x: byGlass(s, 1.3 + 1.25 * (n % 3)), y: UP, z: -80 - 1.1 * (Math.floor(n / 3) % 3) + (room ? OFFICE_Z : 0), yaw: 0 } : { x: DOORS[s] + [0, -0.85, 0.85][n % 3], y: UP, z: -44.6 + 1.15 * (Math.floor(n / 3) % 4), yaw: 0 });

// The second room: its end (the buttons, the airlock, and what's under that) is just like the first one's, DZ further north,
// and it's all written as if it were in the first one's place. In front of that there's a maze (labmaze.js), from z1 to z0
export const MAZE_AT = { z0: WARD.z1 - 21, z1: WARD.z1 - 21 + MAZE.rows * MAZE.d };
// The office is as it's written, but moved back by this: the rehearsal's in the place it was written for, between it and the front doors
export const OFFICE_Z = MEET.z0 - 0.3 - WARD.z1;
export const DZ = OFFICE_Z + MEET.z0 - 0.3 - MAZE_AT.z1;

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
export const BUTTONS = [0, 1].map((s) => COSTUMES.map((fit, k) => ({ fit, x: inFrom(s, 9.7 - k * 1.25), z: WARD.z0 + 0.25, nx: 0, nz: 1 }))); // (nx, nz: which way it faces)
export const DESKS = [[1.4, -52.6], [3.5, -59.4], [1.5, -64], [3.6, -68], [1.4, -73.2]]; // on the platform

// --- The second room: the stores, in the dark (the Groom, Dec 25: “separate claustrophobic corridors, encountering the
// costumed enemies one at a time… they have to discuss which they saw”, and then “larger and more like a maze… procedurally
// generated… ambushes need to be HORDES”). A maze of racks for each side under a low ceiling, and then a room with the
// buttons in it, behind a shutter in the corner by the outside wall.
export const cellAt = (k) => [MAZE.w * ((k % MAZE.cols) + 0.5), MAZE_AT.z1 - MAZE.d * (Math.floor(k / MAZE.cols) + 0.5)]; // the middle of cell k: [m in, z]
// which cell that is (-1: not in it yet; -2: out the other end)
export const cellOf = (u, z) => {
  const row = Math.floor((MAZE_AT.z1 - z) / MAZE.d);
  return row < 0 ? -1 : row >= MAZE.rows ? -2 : row * MAZE.cols + Math.max(0, Math.min(MAZE.cols - 1, Math.floor(u / MAZE.w)));
};
// every rack there could be: [m in from, to, z from, to]
export const RACKS = Array.from({ length: PER_SIDE }, (_, i) => {
  const [a, b] = between(i);
  const [[u, z], [v, y]] = [cellAt(a), cellAt(b)];
  const t = MAZE.thick / 2;
  return b - a === 1 ? [(u + v) / 2 - t, (u + v) / 2 + t, z - MAZE.d / 2 - t, z + MAZE.d / 2 + t] : [u - MAZE.w / 2 - t, u + MAZE.w / 2 + t, (z + y) / 2 - t, (z + y) / 2 + t];
});
export const SHUTTERS = ['endA', 'endB'];
// Who comes for you in there. at: how far through you've got when they do (1: the start, 0: the way out); who's with the
// costumed one, with n of you on that side. All at once, from both ends and down through the ceiling
export const MEETINGS = [
  { at: 0.88, plain: (n) => 6 + 2.7 * n, psycho: () => 0 },
  { at: 0.64, plain: (n) => 5 + 1.8 * n, psycho: () => 0 },
  { at: 0.4, plain: (n) => 4 + 1.8 * n, psycho: (n) => 1 + 2 * n },
  { at: 0.14, plain: (n) => 5 + 2.7 * n, psycho: (n) => 1 + 2 * n },
];
// hang about and you're found: s since anything happened, and how many come
export const BREATH = 0.5; // and when you've killed them all, you get back this much of the health you've lost
// --- The rehearsal (the Groom, Dec 25: “a tutorial phase… they clumsily walk around moaning… without being in danger”): the first room of
// three. Nobody's after you, two dressed up a side, and getting it wrong costs nothing. An open floor, with what he's teaching them with
// round the edge. plain: how many are learning to walk, a side; roam: m each wanders off; back: s till one of the dressed-up ones is
// there again, if you kill it; moan: s between groans
export const REHEARSAL = { plain: 5, roam: 3.6, back: 4, moan: [1.1, 2.6] };
export const RAILS_OF_CLOTHES = [[1.1, -54.5, 3.4], [1.1, -68.5, 3.4]]; // [m in, z, how long]
export const CHAIRS = [[1, -49.4], [1, -61.5], [1, -74.6], [2.2, -74.9]]; // stacks of them
const LESSON = [[5, -52.5], [9.4, -55], [5.6, -60], [10, -64], [5, -68], [9.2, -71.5], [7.4, -57.5], [6.8, -65], [11, -59], [4.4, -56.4]]; // where they start
export const COSTUMED = 2; // times an Intern's health one in costume has in here
export const LOST = { r: 3.5, after: 10 }; // one in costume that's been further than this from all of you for so long comes in again nearer
export const STRAYS = { after: 22, plain: (n) => 4 + 3 * n };
// In the room at the end before the other side (the Groom, Dec 25: “possible for me to just stand by the switches forever with nothing to do”): a few at a
// time, till they're there too. first, rest: s till the first lot, and after you've killed one; plain: how many, for n of you. Claude's, NOT approved
export const EARLY = { first: 5, rest: 5, plain: (n) => 3 + 2 * n };
export const AMBUSH = { slots: 2, every: 1.4 }; // (in a corridor there's nowhere to go)
const END = MAZE_AT.z0;

// Both rooms, as ward.js plays them. dz: how much further north; z1: where it starts; need: how many costumes are on both sides, and so how
// many buttons each side hits; own: how many more each side has that the other hasn't; crowd: how many of the plain
// ones there are, against the first room; gates: its ways out, its airlock's floor, and the wall down the middle of that
export const HALLS = [
  { dz: OFFICE_Z, z1: WARD.z1, need: 1, own: 2, crowd: 1, get waves() { return WAVES; }, get heat() { return HEAT; }, hit: 1, in: 'lockC', out: OUT_GATES, floor: 'floor', buttons: BUTTONS, ducts: DUCTS, vents: VENTS, seats: SEATS, floorAt },
  {
    dz: DZ, z1: MAZE_AT.z1, need: 2, own: 2, crowd: 0.8, get waves() { return WAVES_2; }, get heat() { return HEAT_2; }, hit: 1.1, in: 'lockB', out: ['outC', 'outD'], floor: 'floorB', buttons: BUTTONS, floorAt: () => 0,
    ducts: [[9, END - 2.6], [2.6, END - 3.2], [9, END - 7.4], [2.6, END - 8]],
    vents: [[0.8, END - 5], [6.2, END - 1.2], [5.6, END - 6]], seats: [],
  },
  // (and the one before them both, which came last: PRACTICE)
  {
    dz: 0, z1: WARD.z1, need: 1, own: 1, crowd: 0, get waves() { return WAVES; }, get heat() { return HEAT; }, hit: 0, in: 'lockIn', out: ['outE', 'outF'], floor: 'floorC', buttons: BUTTONS, floorAt: () => 0,
    ducts: [], vents: [[0.8, -58.6], [0.8, -72], [6.4, -75.9]], seats: LESSON,
  },
];
export const PRACTICE = 2;
// (r first: that's what it's called in what everyone's sent, ward.js packWard, where n is how many are in the airlock. Getting
// that wrong froze everybody's picture the moment the floor went, Dec 25)
export const hallOf = (q) => HALLS[q?.r ?? q?.n ?? 0];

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

// Where they can crawl that isn't the floor: how high the ceiling is, how far up a wall they go along it, and the walls
export const CLING = { top: (z) => (z < MEET.z0 + OFFICE_Z && z > MAZE_AT.z0 + DZ ? UP + MAZE.ceiling : WARD.top) - 0.04, low: UP + 1.75, x: (x) => (x < GLASS ? [WARD.x[0][0] + 0.03, WARD.x[0][1] - 0.03] : [WARD.x[1][0] + 0.03, WARD.x[1][1] - 0.03]) };

// All Claude's numbers, NOT approved.
// They come in waves (the Groom, Dec 25), the same three on both sides at once, with n of you on a side: plain, psycho: how
// many (times HALLS crowd, in the second room); most: how many of them at once; slots, every: how many may swing at one of you at once, and
// how often each can (s); cap: s till the next lot come anyway. The next come `rest` s after both sides have killed the
// last. The third never stops, and nobody's meant to last: by then you want to have picked
export const WAVES = [
  { plain: (n) => 8 + 5 * n, psycho: () => 0, most: (n) => 6 + 3 * n, slots: 3, every: 1.5, cap: 55 },
  { plain: (n) => 6 + 4 * n, psycho: (n) => 2 + 2 * n, most: (n) => 7 + 3 * n, slots: 3, every: 1.4, cap: 60 },
  { plain: () => Infinity, psycho: () => Infinity, most: (n) => 12 + 6 * n, slots: 6, every: 0.9, cap: Infinity },
];
// How hard all that is, against this party: it starts at 1 and goes up when they're barely touched and down when they keep
// dying, so it's a fight for good players and possible for the rest (ward.js heat). It goes for the numbers of them, how
// many swing at once and how often. least, most: as far as it goes; easy, fine: after a wave, if they each lost less than
// that much of their health, times `up`, or a bit; rough: more than that, or a whole side went down, times `down`; again: times
// that when it kills them, by which wave it was
export const HEAT = { least: 0.25, most: 1.45, easy: 0.18, fine: 0.35, up: 1.12, bit: 1.04, rough: 0.7, down: 0.88, again: [0.68, 0.8, 0.96] };
// The second room's own: as hard as it was when he found the first too hard for four (Dec 25), since he hadn't got to this one
// yet; then “just a little too hard, but really fun. Very softly reduce difficulty”, so about a tenth off. hit: how much harder they hit in there
export const WAVES_2 = [
  { plain: (n) => 7 + 5.5 * n, psycho: () => 0, most: (n) => 5 + 4 * n, slots: 3, every: 1.5, cap: 55 },
  { plain: (n) => 5 + 3.5 * n, psycho: (n) => 3 + 4 * n, most: (n) => 6 + 5 * n, slots: 4, every: 1.3, cap: 60 },
  { plain: () => Infinity, psycho: () => Infinity, most: (n) => 14 + 8 * n, slots: 8, every: 0.7, cap: Infinity },
];
export const HEAT_2 = { ...HEAT, most: 1.7, fine: 0.4, up: 1.2, bit: 1.07, rough: 0.85, down: 0.92 };
// (QUARANTINE.mash: s before hitting a lit button puts it out)
// Waiting in the airlock through the third wave (ward.js swamp). warn: s he tells you first. every, fastest: s between them, to
// start with and in the end; most: how many at a time, for n of you, t s in
export const SWAMP = { warn: 5, every: 0.8, fastest: 0.25, most: (n, t) => Math.min(24, 4 + 2 * n + t * 0.8) };
// alone: how much slower they swing at you if there's only one of you on a side. trickle: how many still come once both
// sides have picked, to start with (a side; fewer and fewer). aid: s till a health pack's back. apart: s between the
// costumed ones coming in, one of each a wave. think: s after the second button that they're both final. hush: s of nothing, once he's asked who you
// said, before you find out. drop: s from then till there's no floor; pitMost: how many can be after you down there; doom: s till it's over anyway
export const QUARANTINE = {
  start: (n) => Math.min(16, 4 + 3 * n), wake: 60, rest: 8, alone: 1.4, trickle: (n) => 1 + 2 * n, aid: 25, apart: 1.6,
  mash: 1, think: 0.5, hush: 1.1, late: 9, nag: 16, tell: 8,
  drop: 2.9, pitMost: 70, pitSlots: 7, pitEvery: 0.7, doom: 26,
};
// s: how long it's quiet about people still outside, then before they're brought in; about the sides
// being uneven, and between saying so; and before it stops asking and evens them up itself
// The chemistry lab (chem.js): straight on from the second room's airlock. The stand's at the near end and the
// way out at the far one, and four long benches across between them, with a way round each: the ends of one, the middle of the
// next. You can throw over them, but not climb them. All numbers Claude's, NOT approved, but fuse (his, docs/level-2.md)
export const CHEM = {
  x0: WARD.x[0][0], x1: WARD.x[1][1], z1: -184.7, z0: -229.3, top: WARD.top,
  stand: { x: GLASS, z: -189.5 }, reach: 1.9, door: GLASS,
  benches: [[3.6, 23.4, -194.7], [-0.6, 10.6, -202.9], [16.4, 27.6, -202.9], [3.6, 23.4, -211.1], [-0.6, 10.6, -219.3], [16.4, 27.6, -219.3]], // [x from, to, z]
  bench: { deep: 1.3, h: 1.42 },
  bands: [-190.8, -198.8, -207, -215.2, -224.3], // the ways between them
  bars: 20, melt: 2.8, // m off you'd be told you can't throw it at the door; s the last bar takes to go
  fuse: 8, take: 0.08, settle: 0.35, // s: till it goes off; to pick it up; before you can throw one you've just caught
  carry: 5.1, brisk: 5.7, throw: 14, toss: 10, speed: 15, aim: 0.8, // m/s with it in your hands (brisk: in here, with no rats on you: ratrun.js); m it'll go (toss: in here, so nobody gets it over two tables at once), and how fast; rad off you can be looking
  // a switch each, in a ring round the stand (his; and nothing to hold down, you've only to stand by it): m out, how near you stand; s of
  // all of you there to make one; and how long bots leave it for somebody real to pick up
  ring: 3.6, by: 1.15, fill: 3, dawdle: 25, shy: 9, shyer: 120,
  // the throw (the Groom, Dec 26: a short one, that goes whether or not anybody's there; and then it's got to be picked up off the floor, “perhaps 4
  // seconds”). lob: m it goes, looking level; at least, at most; and further for every rad you look up; floor: s it lasts there; grab: m from it that it's in your hands, by
  // itself (his); touch: and that it goes off, if you're the wrong one: you've to all but tread on it
  lob: [5.5, 3.2, 7.2, 4], floor: 4, grab: 1.5, touch: 0.8,
  blast: { r: 4.5, rats: 13, dmg: 95, near: 40 }, // (rats: m, for them: they were all over it, and you've to get back to the taps. near: to anybody but whoever's got it, or standing by them would be the worst thing you could do)
  // (and he's full of rats; and what comes out with them hangs about: the Groom, Dec 26. rats: how many, for n of you; gas: m across/2, s, and a second)
  burst: { rats: (n) => Math.min(12, 3 + n), out: 2.6, gas: { r: 3.2, t: 8, dps: 10, wait: 0.7 } },
  breaker: { r: 3.4, dmg: 50, first: 2.5, early: 7, every: (k) => (k < 3 ? 10 : 7), most: (n, k) => (k < 2 ? 0 : k < 3 ? (n < 4 ? 1 : 2) : n < 3 ? 1 : n < 7 ? 2 : 3) }, // the Breakthrough
  // Four runs of it (the Groom, Dec 25): the first's a practice, with nobody after you; then some; then more; and the last's the worst.
  // By how many you've poured: slots: how many rats go for one of you at once; every: s between one's swings. (How many come, and where: swarm.js)
  drunks: (n) => Math.min(16, 9 + n), // (and who's in there already, that first time: drunk.js. They're no trouble)
  need: 4, // (it hurts just as much in the practice: his)
// (“painfully easy, especially with more than 2 players”, the Groom, once he'd played it: so a lot more of them, that never stop coming
  // while you're at the taps later on)
  runs: [null, { slots: 3, every: 1.4 }, { slots: 4, every: 1.1 }, { slots: 5, every: 0.9 }],
  late: 0.25, // s over, for a throw that's still on its way from somebody else's machine
  horde: 170, aidEvery: 25, round: 75, // (round: health everybody gets back when a bar melts)
};
// The church (bride.js; docs/level-2.md 5 and 6): the last room, high enough for her. The great doors are at the south end, with the font in
// front of them and three buttons either side; then the pews, with the aisle up the middle; then the open floor in front of the altar,
// where she is; and behind that the wall she comes down through, and the rocket. All Claude's numbers, NOT approved
export const BRIDE = {
  cables: 4, // in her back, however many of you there are (his, Dec 25): four stages, and the first's a practice
  z1: -236.3, z0: -285.3, top: UP + 11, in: { x: GLASS, w: 2.6, h: 8.6 },
  stand: { x: GLASS, z: -241.3 },
  posts: [0, 1, 2, 3, 4].map((n) => -241.3 - 8.2 * n), // up both side walls
  rows: [-246.5, -249.5, -252.5, -255.5, -258.5], outer: [1.2, 5.6], inner: [6.2, 10.7], pew: { deep: 0.8, h: 1.15 }, // [m in from the outside wall]: she takes the inner halves with her
  bands: [-243.9, -248, -251, -254, -257],
  buttons: [0, 1].flatMap((s) => [0, 1, 2].map((k) => ({ fit: 1 << (s * 3 + k), x: inFrom(s, 3 + k * 2.6), z: -236.55, nx: 0, nz: -1 }))),
  home: { x: GLASS, z: -269.8 }, leash: 5.6, sees: 15, speed: 1.5, haul: 1.9, turn: 1.55, // her: where she stands, how far she'll go from it; m/s by herself, and hauled along by the ring; rad/s
  altar: -281.9,
  // The vortex (his, Dec 25): the magnet's on her finger, and everything goes to it. hand, mouth: where they are (her Feed clip, at the start of
  // it), and she's got you in the one for the last of the way to the other (caught: from how far along). blow: s till nobody can stay on their feet, by how hard it's got; how long till she's full: fluxpump.js FILL;
  // drag: m/s it has you by, before that
  vortex: { hand: [11.7, UP + 7.76, -268], mouth: [13.46, UP + 5.2, -269], caught: 0.8, blow: [5.5, 5, 4.5, 4], drag: [0.6, 3.2], grip: 0.95 },
  spit: -261.5, catch: 4, // where she spits you out to, if you've died in there; s you get to find a pew, once you've come out the other way
  // the quench: s it charges up, cold; s the heat takes to get out as far as reach, and that's everywhere. Claude's, NOT approved
  ray: { aim: 2.6, over: 1.5, reach: 40 },
  kinds: 3, inside: { most: [3, 5, 7, 9], every: [2.8, 2.1, 1.7, 1.3], }, // in her stomach: how many kinds; how many at once, s between them
  fuse: [8, 8, 7.5, 7], rest: (n) => (n > 8 ? 4 : 6), // s of it in your hands; s between one cord and the next ring, for n of you
  two: 1.25, // times as long, with only two of you outside and on your feet for a long way round and one throw. Claude's, NOT approved
  lone: { fuse: 1.6, turn: 0.35 }, // only one of you left outside: times as long before it goes off, and times as quick as she turns round
  reach: 10, // m you can throw it at her from
  sweep: { r: 4.8, dmg: 24 }, slam: { r: 2.2, dmg: 40 }, again: (hard) => [4.2, 2.25, 1.9, 1.5][hard], // s between one and the next
  // who gets up out of the pews: how many at a time for n of you, and how many of each there are to one another: Interns, rats, psychos, Peer Review, the Second Opinion; and the
  // Breakthrough, who comes in through the roof. (By how many cables are gone. The first's a practice: hardly anybody. After that they never let up)
  wave: [{ most: (n) => 1 + 0.5 * n, of: [10, 0, 0, 0, 0] }, { most: (n) => 4 + 2.4 * n, of: [6.5, 3, 0, 0, 0.5] }, { most: (n) => 6 + 3 * n, of: [4.5, 3, 2, 0, 0.8] }, { most: (n) => 7 + 3 * n, of: [2.5, 3, 3, 0, 1.3] }],
  slots: [1, 2, 3, 3], every: [2.2, 1.55, 1.4, 1.3], // how many of them may have a go at one of you at once, and s between one's goes: there's a lot else to look out for
  rise: [10, 6.4, 3.8, 3.2], // s between one pew getting up and the next, for one of you
  // His, Dec 25 (tried out first on pretend guests: scripts/try-bride.mjs). crowd: times as many guests as wave says; passing: and times that, while the punch is out (0: nobody new gets up)
  rules: { crowd: 0.35, passing: 0 }, sits: 42, sour: 20, // (sits: s it stays in the bowl before it goes off, or nobody in there with it would be the end of it; sour: and if it's gone wrong)
  shy: 38, // s the bots leave the pictures to you, if any of you's out there
  bad: 24, take: 2.2, hint: 20, aidEvery: 25, // dmg of a wrong one; and how near you've to be to pick the magnet up
  loot: [GLASS - 2.4, -260], // where the magnet ends up: it rolls away from her
  pry: { r: 4.2, z: -278.4 }, // how near the door you've to be to use it: m either side of the middle, and past here
  apse: 4.2, // m either side of the middle: the way out, behind the great round magnet
};
// Outside, behind it: over the rocks to the pad, and the rocket with its cargo bay open
export const PAD = { x: GLASS, z: -325.3, x0: 6.5, x1: 20.5, z1: -286.3, bay: { x0: GLASS - 2.6, x1: GLASS + 2.6, z0: -327.9, z1: -322.7, h: 3.2 }, wait: 25 };
// Her stomach, built round the flux pump (fluxpump.js): a long way off on its own, past the rocket, so nobody ever sees it from outside
export const BELLY = { x: GLASS, z: -353, w: 8, d: 8, h: 9.4, near: -342, in: [GLASS, -347.4], pump: [GLASS, -358], gullet: [GLASS, -355.4], lip: 6.35, out: [GLASS - 5.2, -358.2] }; // (w, d: from its middle to its walls; in: where you land; pump: the flux pump, fluxpump.js; gullet: what you all come down, and lip, how high up the end of it is; out: the way out, once it's open)
export const GULP = 6.8; // s down her throat, on the way in (belly.js)
export const inBelly = (m) => m.z < BELLY.near;
export const LOCK = { late: 9, bring: 30, odd: 3, again: 11, force: 60, clear: 30 };

// Health, in each ward: there again every go
export const AID = [0, 1].flatMap((s) => [{ x: byGlass(s, 1), y: UP, z: -62 + OFFICE_Z }, { x: inFrom(s, 1.4), y: UP + DECK.h, z: -55.4 + OFFICE_Z }, { x: inFrom(s, 1.2), y: UP, z: -76.4 + OFFICE_Z },
  // (and in the second room)
  ...[START, 13, 31, 47, 66, 74].map(cellAt).concat([[0.9, END - 2], [12.6, END - 2]]).map(([u, z]) => ({ x: inFrom(s, u), y: UP, z: z + DZ })),
  // (and in the airlock on the way to it: against the outside wall)
  { x: s ? MEET.x1 - 0.8 : MEET.x0 + 0.8, y: UP, z: WARD.z0 - 1.1 + OFFICE_Z },
  // (and in the chemistry lab)
  ...[[1.2, -191.3], [1.4, -207.3], [12.4, -225.8]].map(([u, z]) => ({ x: inFrom(s, u), y: UP, z })),
  // (and in the reactor hall)
  ...[[0.7, -243.3], [0.9, -262.3], [0.9, -279.3]].map(([u, z]) => ({ x: inFrom(s, u), y: UP, z }))]);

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
  // (the airlock at the end of each room: its floor opens, gate 'floor')
  solid(LABS.x0, LABS.x1, UP - 0.5, UP, W.z0 - 0.3, back);
  solid(LABS.x0, LABS.x1, UP - 0.5, UP, W.z0 - 0.3 + OFFICE_Z, MEET.z0);
  solid(LABS.x0, LABS.x1, UP - 0.5, UP, W.z0 - 0.3 + DZ, MEET.z0 + OFFICE_Z);
  solid(LABS.x0, LABS.x1, UP - 0.5, UP, LABS.z0, MEET.z0 + DZ); // (the chemistry lab's floor too)
  for (const { dz, floor } of HALLS) {
    solid(LABS.x0, MEET.x0, UP - 0.5, UP, MEET.z0 + dz, W.z0 - 0.3 + dz);
    solid(MEET.x1, LABS.x1, UP - 0.5, UP, MEET.z0 + dz, W.z0 - 0.3 + dz);
    box('lab', MEET.x0, MEET.x1, UP - 0.5, UP, MEET.z0 + dz, W.z0 - 0.3 + dz, { gate: floor });
  }
  // (what's in the rehearsal room, and then what's in the office, moved back)
  const loose = (s, a, b, y0, y1, z0, z1) => box('lab', Math.min(inFrom(s, a), inFrom(s, b)), Math.max(inFrom(s, a), inFrom(s, b)), y0, y1, z0, z1);
  for (const s of [0, 1]) {
    const D = DECK;
    for (const [u, z, long] of RAILS_OF_CLOTHES) loose(s, u - 0.35, u + 0.35, UP, UP + 1.9, z - long / 2, z + long / 2);
    for (const [u, z] of CHAIRS) loose(s, u - 0.35, u + 0.35, UP, UP + 1.5, z - 0.35, z + 0.35);
    const office = (a, b, y0, y1, z0, z1) => loose(s, a, b, y0, y1, z0 + OFFICE_Z, z1 + OFFICE_Z);
    office(0, D.w, UP, UP + D.h, D.z0, D.z1);
    for (const z of DECK_STEPS.zs) for (const k of [1, 2]) office(D.w, D.w + k * DECK_STEPS.deep, UP, UP + D.h - k * 0.3, z - DECK_STEPS.half, z + DECK_STEPS.half);
    for (const [a, b, z] of PEWS) office(a, b, UP, UP + 0.5, z - 0.22, z + 0.22);
    for (const [x, z] of COLUMNS) office(x - 0.35, x + 0.35, UP, W.top, z - 0.35, z + 0.35);
    for (const [a, b, z] of SCREENS) office(a, b, UP + D.h, UP + D.h + 1.75, z - 0.08, z + 0.08);
    // (a desk either side of each partition, to get round)
    for (const [x, z] of DESKS) office(x - 0.75, x + 0.75, UP + D.h, UP + D.h + 0.78, z - 0.4, z + 0.4);
  }
  // the maze: every rack there could be, a low ceiling, and the wall at the end with the shutter in it
  const M = MAZE_AT;
  for (const s of [0, 1]) {
    RACKS.forEach(([a, b, z0, z1], i) => (loose(s, Math.max(0, a), Math.min(13.95, b), UP, W.top, z0 + DZ, z1 + DZ).seg = s * PER_SIDE + i));
    loose(s, 0, 13.95, UP + MAZE.ceiling, W.top, M.z0 + DZ, M.z1 + DZ);
    loose(s, MAZE.w - 0.3, 13.95, UP, W.top, M.z0 + DZ, M.z0 + MAZE.thick + DZ);
    loose(s, 0, MAZE.w - 0.3, UP, W.top, M.z0 + DZ, M.z0 + MAZE.thick + DZ).gate = SHUTTERS[s];
  }
  // under each airlock: four walls, and his machines
  const U = PIT;
  for (const { dz } of HALLS.slice(0, PRACTICE)) {
    solid(U.x0 - 1, U.x1 + 1, U.y - 0.5, U.y, U.z0 - 1 + dz, U.z1 + 1 + dz);
    for (const [a, b] of [[U.x0 - 1, U.x0], [U.x1, U.x1 + 1]]) solid(a, b, U.y, UP - 0.5, U.z0 - 1 + dz, U.z1 + 1 + dz);
    for (const [a, b] of [[U.z0 - 1, U.z0], [U.z1, U.z1 + 1]]) solid(U.x0, U.x1, U.y, UP - 0.5, a + dz, b + dz);
    for (const [x, z] of MACHINES) solid(x - 0.6, x + 0.6, PIT.y, PIT.y + 2.5, z - 0.6 + dz, z + 0.6 + dz);
  }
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
  // the glass, and a wall with a way through it for each side: at the end of each room, and into the second one
  const across = (z0, z1, gates) => {
    let at = W.x[0][0];
    DOORS.forEach((c, s) => {
      wall(at, c - EXIT / 2, z0, z1);
      solid(c - EXIT / 2, c + EXIT / 2, UP + DOOR.h, W.top, z0, z1);
      box('lab', c - EXIT / 2, c + EXIT / 2, UP, UP + DOOR.h, z0 + 0.05, z1 - 0.05, { gate: gates[s] });
      at = c + EXIT / 2;
    });
    wall(at, W.x[1][1], z0, z1);
  };
  across(MEET.z0 - 0.3, MEET.z0, ['lockC', 'lockC']);
  across(MEET.z0 - 0.3 + OFFICE_Z, MEET.z0 + OFFICE_Z, ['lockB', 'lockB']);
  for (const [n, { dz, z1, out }] of HALLS.entries()) {
    box('lab', W.x[0][1], W.x[1][0], UP, W.top, W.z0 + dz, z1 + dz, { gate: 'glass' });
    across(W.z0 - 0.3 + dz, W.z0 + dz, out);
    // where they meet again
    wall(W.x[0][0], MEET.x0, MEET.z0 + dz, W.z0 - 0.3 + dz);
    wall(MEET.x1, W.x[1][1], MEET.z0 + dz, W.z0 - 0.3 + dz);
    // (nobody crosses over in there: nothing to see, but you can't. The last one's gone once you've got it right)
    box('lab', GLASS - 0.1, GLASS + 0.1, UP, W.top, MEET.z0 + dz, W.z0 - 0.3 + dz, n === 1 ? { gate: 'between' } : {});
  }
  // the chemistry lab
  const K = CHEM;
  across(MEET.z0 - 0.3 + DZ, MEET.z0 + DZ, ['chemIn', 'chemIn']);
  // (all but the bar come and go: tables.js TABLES)
  for (const [n, [a, b, z]] of K.benches.entries()) box('lab', a, b, UP, UP + K.bench.h, z - K.bench.deep / 2, z + K.bench.deep / 2, n ? { gate: ['', 'tableB', 'tableB', 'tableC', 'tableD', 'tableD'][n] } : {});
  solid(K.stand.x - 1.15, K.stand.x + 1.15, UP, UP + 0.95, K.stand.z - 0.45, K.stand.z + 0.45);
  wall(K.x0, K.door - 1.6, K.z0 - 0.4, K.z0);
  wall(K.door + 1.6, K.x1, K.z0 - 0.4, K.z0);
  solid(K.door - 1.6, K.door + 1.6, UP + 3.1, W.top, K.z0 - 0.4, K.z0);
  box('lab', K.door - 1.6, K.door + 1.6, UP, UP + 3.1, K.z0 - 0.3, K.z0 - 0.05, { gate: 'chemOut' });
  // a passage, and the church: its own floor, walls, and a roof a long way up
  const H = BRIDE;
  const [hx0, hx1] = [K.x0, K.x1];
  for (const [a, b] of [[hx0, K.door - 1.6], [K.door + 1.6, hx1]]) wall(a, b, LABS.z0, K.z0 - 0.4);
  solid(K.door - 1.6, K.door + 1.6, UP + 3.1, W.top, LABS.z0, K.z0 - 0.4);
  box('lab', K.door - 1.6, K.door + 1.6, UP, UP + 3.1, H.z1 + 0.1, H.z1 + 0.4, { gate: 'hallIn' });
  solid(hx0 - 1, hx1 + 1, UP - 0.5, UP, H.z0 - 1, H.z1);
  ground('shopfloor', hx0 - 1, hx1 + 1, H.z0 - 1, H.z1, UP);
  solid(hx0 - 1, hx1 + 1, H.top, H.top + 0.5, H.z0 - 1, H.z1);
  solid(hx0 - 1, hx0, UP, H.top, H.z0 - 1, H.z1);
  solid(hx1, hx1 + 1, UP, H.top, H.z0 - 1, H.z1);
  // the wall behind the altar, and the way out, in the middle of it
  for (const [a, b] of [[hx0, GLASS - H.apse], [GLASS + H.apse, hx1]]) solid(a, b, UP, H.top, H.z0 - 1, H.z0);
  solid(GLASS - H.apse, GLASS + H.apse, UP + 8, H.top, H.z0 - 1, H.z0);
  box('lab', GLASS - H.apse, GLASS + H.apse, UP, UP + 8, H.z0 - 1, H.z0, { gate: 'apse' });
  box('lab', GLASS - 1.6, GLASS + 1.6, UP, UP + 1.1, H.altar - 1.4, H.altar - 0.6, { gate: 'apse' });
  // the pews: wherever they are just now (pewplan.js)
  STAND.box = PLANS[0].map(([x, z, turn], pew) => {
    const [hx, hz] = halfOf(turn);
    return Object.assign(solid(x - hx, x + hx, UP, UP + PEW.h, z - hz, z + hz), { pew, span: CHURCH });
  });
  // (and the barricades, down)
  for (let n = 0; n < ROWS_MOST; n++) STAND.box.push(Object.assign(solid(CHURCH.x0, CHURCH.x1, UP, UP + FENCE.h, H.z1 - 9 - n, H.z1 - 8 - n), { pew: CHURCH_PEWS + n, span: CHURCH, people: true }));
  STAND.on.fill(1, 0, CHURCH_PEWS).fill(0, CHURCH_PEWS);
  solid(H.stand.x - 0.45, H.stand.x + 0.45, UP, UP + 0.95, H.stand.z - 0.45, H.stand.z + 0.45);
  // the rocks, the pad, and the cargo bay
  const P = PAD;
  const B = P.bay;
  solid(P.x0 - 1, P.x1 + 1, UP - 0.5, UP, P.z - 6, H.z0 - 1);
  ground('shopfloor', P.x0 - 1, P.x1 + 1, P.z - 6, H.z0 - 1, UP);
  for (const [a, b] of [[P.x0 - 1, P.x0], [P.x1, P.x1 + 1]]) solid(a, b, UP, UP + 5, P.z - 6, H.z0 - 1);
  solid(P.x0, B.x0 - 0.3, UP, UP + 5, B.z1 - 0.6, B.z1);
  solid(B.x1 + 0.3, P.x1, UP, UP + 5, B.z1 - 0.6, B.z1);
  solid(B.x0 - 0.3, B.x0, UP, UP + 5, B.z0, B.z1);
  solid(B.x1, B.x1 + 0.3, UP, UP + 5, B.z0, B.z1);
  solid(B.x0, B.x1, UP, UP + 5, B.z0 - 0.3, B.z0);
  solid(B.x0, B.x1, UP + B.h, UP + 5, B.z0, B.z1);
  // her stomach: four walls, a floor and a roof, the corners filled in, and the pump
  const Q = BELLY;
  solid(Q.x - Q.w - 1, Q.x + Q.w + 1, UP - 0.5, UP, Q.z - Q.d - 1, Q.z + Q.d + 1);
  ground('shopfloor', Q.x - Q.w - 1, Q.x + Q.w + 1, Q.z - Q.d - 1, Q.z + Q.d + 1, UP);
  solid(Q.x - Q.w - 1, Q.x + Q.w + 1, UP + Q.h, UP + Q.h + 1, Q.z - Q.d - 1, Q.z + Q.d + 1);
  for (const e of [-1, 1]) {
    solid(Q.x + e * (Q.w + 0.5) - 0.5, Q.x + e * (Q.w + 0.5) + 0.5, UP, UP + Q.h, Q.z - Q.d, Q.z + Q.d);
    solid(Q.x - Q.w, Q.x + Q.w, UP, UP + Q.h, Q.z + e * (Q.d + 0.5) - 0.5, Q.z + e * (Q.d + 0.5) + 0.5);
  }
  for (let k = 0; k < 4; k++) for (const e of [-1, 1]) for (const f of [-1, 1]) {
    const [a, b] = [Q.x + e * Q.w, Q.x + e * (Q.w - 3 + 0.75 * k)];
    const [c, d] = [Q.z + f * (Q.d - 0.75 * k), Q.z + f * (Q.d - 0.75 * (k + 1))];
    solid(Math.min(a, b), Math.max(a, b), UP, UP + Q.h, Math.min(c, d), Math.max(c, d));
  }
  solid(Q.pump[0] - 1.9, Q.pump[0] + 1.9, UP, UP + 4.4, Q.pump[1] - 1.1, Q.pump[1] + 0.9);
}
