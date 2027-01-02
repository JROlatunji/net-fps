// Level 1 (Hotdog Apocalypse) as plain data, with no three.js in it, so the
// shared sim (sim.js), the host and every client read the same layout.
//
// The route, in order (north is -Z, as in net-fps):
//   1. The walk-up: the Groom's building (x -8..8, z 44..64), four floors and
//      a roof. Start on the ground floor (his apartment, moving day, a safe
//      room), straight out the front door to the regular cart guy: no stairs
//      before the intro (the Groom, Dec 17). The stairs are for the roof route.
//   2. The block: the street north from the walk-up (x -7..7), an alley loop
//      behind each side, Shub-Dogoth's arena (x 7..39, z -44..-3), shut shops down both sides.
//
// Safe rooms (ROOMS): every section starts in one and ends in the next, each
// with a red door that hotdogs can't get through. The section starts when
// you step out; it ends when everyone standing is inside and the door shuts.
// The rides (the train, the ferry) end their sections instead.
//   3. Canal Street: west along z -60..-44: stalls, dead-end alleys, a covered
//      market with a roof (sniper perches), the cart's road to the subway.
//   4. Canal St subway: stairs down to a platform at y -6 over the track at
//      -7, and the train (a gate: solid only once it has arrived).
//   5. The Staten Island Ferry: its own place around x 400, z 0.
//   6. Liberty Island: its own place around x 400, z 300.
//
// Boxes are given by their extents (x0..x1, y0..y1, z0..z1). Everything in
// BOXES is solid for players and hotdogs; the renderer (game.js) draws each by
// its `kind`. DECOR is drawn only. PITS lower the ground (geo.js). GROUNDS
// are the floors the renderer draws. The stages are run by director.js.

import { HEAP } from './names.js';
import { setGeometry } from './geo.js';
import { AID, LAB, layLab } from './level2.js';
import { layWalls } from './walls.js';
import { STATION, layStation } from './level3.js';
import { BEEHIVE, HIVE_BOUNDS, HIVE_GATE, HIVE_NAV, layBeehive } from './beehiveplan.js';
import { DECK_BOUNDS, DECK_GATES, DECK_NAV, FIVE, STORY } from './deckplan.js';

export const BOXES = [];
export const DECOR = [];
export const PITS = [];
export const GROUNDS = []; // { mat, x0, x1, z0, z1, y }

// Which map this is: 0, the one laid out below; else the number a random city
// grew from (setMap, at the end). n goes up each time it changes.
export const MAP = { seed: 0, n: 0 };
// Looks only: the random city's lamps, arrow boards, shop fronts and streets (scenery.js, nyc.js)
export const CITY = { lamps: [], arrows: [], fronts: [], streets: [], ambush: [], subway: [], at: { x: 0, z: 0 }, bounds: [-24, 46, -60, 72] };
export const LANES = []; // where cabs drive: { ax ('x' | 'z'), at (across it), from, to, dir, seg (the street of the route it's for) }

const box = (kind, x0, x1, y0, y1, z0, z1, extra = {}) => {
  const b = { kind, min: { x: x0, y: y0, z: z0 }, max: { x: x1, y: y1, z: z1 }, ...extra };
  BOXES.push(b);
  return b;
};
const decor = (kind, x0, x1, y0, y1, z0, z1, extra = {}) => DECOR.push({ kind, min: { x: x0, y: y0, z: z0 }, max: { x: x1, y: y1, z: z1 }, ...extra });
const ground = (mat, x0, x1, z0, z1, y = 0) => GROUNDS.push({ mat, x0, x1, z0, z1, y });
const pit = (x0, x1, z0, z1, y) => PITS.push({ x0, x1, z0, z1, y });

// A wall running along x (a z band z0..z1) from x0 to x1, y0..y1, with
// openings [gx0, gx1, gy0, gy1]: the wall is split around each
function wallX(kind, x0, x1, z0, z1, y0, y1, gaps = [], extra = {}) {
  let x = x0;
  for (const [gx0, gx1, gy0 = y0, gy1 = y1] of [...gaps].sort((a, b) => a[0] - b[0])) {
    if (gx0 > x) box(kind, x, gx0, y0, y1, z0, z1, extra);
    if (gy0 > y0) box(kind, gx0, gx1, y0, gy0, z0, z1, extra);
    if (gy1 < y1) box(kind, gx0, gx1, gy1, y1, z0, z1, extra);
    x = gx1;
  }
  if (x < x1) box(kind, x, x1, y0, y1, z0, z1, extra);
}
// The same running along z (an x band x0..x1), openings [gz0, gz1, gy0, gy1]
function wallZ(kind, x0, x1, z0, z1, y0, y1, gaps = [], extra = {}) {
  let z = z0;
  for (const [gz0, gz1, gy0 = y0, gy1 = y1] of [...gaps].sort((a, b) => a[0] - b[0])) {
    if (gz0 > z) box(kind, x0, x1, y0, y1, z, gz0, extra);
    if (gy0 > y0) box(kind, x0, x1, y0, gy0, gz0, gz1, extra);
    if (gy1 < y1) box(kind, x0, x1, gy1, y1, gz0, gz1, extra);
    z = gz1;
  }
  if (z < z1) box(kind, x0, x1, y0, y1, z, z1, extra);
}

// A row of building fronts filling a rectangle, split along x or z into
// 8–11 m wide fronts of varying height (net-fps's arena style)
const HEIGHTS = [14, 19, 11, 23, 16, 12, 20, 15, 26, 13];
let rowSeed = 0;
function row(x0, x1, z0, z1, along, dry = false) {
  const [a0, a1] = along === 'z' ? [z0, z1] : [x0, x1];
  let a = a0;
  while (a < a1 - 0.01) {
    const i = rowSeed++;
    let end = Math.min(a + 8 + (i % 4), a1);
    if (a1 - end < 5) end = a1; // (no slivers)
    const h = HEIGHTS[i % HEIGHTS.length];
    if (dry) {
      a = end;
      continue;
    }
    if (along === 'z') box('building', x0, x1, 0, h, a, end, { style: i % 3 });
    else box('building', a, end, 0, h, z0, z1, { style: i % 3 });
    a = end;
  }
}

// A straight flight of n steps along an axis from `start` (dir.s: +1 or -1),
// across w0..w1 on the other axis; step k's top is y0 + rise·k; each is solid
// from `base` (or 0.4 below its top: floating iron steps) up to its top
function steps(kind, dir, start, w0, w1, y0, rise, depth, n, base) {
  const out = [];
  for (let k = 1; k <= n; k++) {
    const a = start + dir.s * depth * (k - 1);
    const b = start + dir.s * depth * k;
    const [p0, p1] = a < b ? [a, b] : [b, a];
    const top = y0 + rise * k;
    const bottom = base ?? top - 0.4;
    out.push(dir.axis === 'x' ? box(kind, p0, p1, bottom, top, w0, w1) : box(kind, w0, w1, bottom, top, p0, p1));
  }
  return out;
}
const EAST = { axis: 'x', s: 1 };
const WEST = { axis: 'x', s: -1 };
const SOUTH = { axis: 'z', s: 1 };
const NORTH = { axis: 'z', s: -1 };

// =============================================================================
// 1. The walk-up: x -8..8, z 44..64. Floors at 0, 3.2, 6.4, 9.6; roof 12.8.
// A switchback stair per floor in x 4.1..7.7, the apartments west of it.
// =============================================================================
export const FLOOR_H = 3.2;
export const ROOF_Y = 12.8;
const PARAPET = 14.1;

// outer walls
wallX('brick', -7.7, 7.7, 44, 44.3, 0, PARAPET, [
  [-1.2, 1.2, 0, 2.4], // the apartment's front door (safe rooms 0 and 1)
  [5.2, 7, ROOF_Y, PARAPET], // the fire escape's way off the roof
]);
box('door', -1.2, 1.2, 0, 2.4, 44.05, 44.25, { gate: 'door1' });
// (no back door: the flat's back wall is solid, so the start is one room with
// one way out, the front door; the Groom, Dec 17)
wallX('brick', -7.7, 7.7, 63.7, 64, 0, PARAPET, [
  [-6, -4, 9.6, 11.8], // floor 3's window onto the rear fire escape
  [1, 3, ROOF_Y, PARAPET], // the rear fire escape onto the roof
]);
wallZ('brick', -8, -7.7, 44, 64, 0, PARAPET, [[46, 48.5, ROOF_Y, PARAPET]]); // (the gap: the roof route, west)
box('brick', 7.7, 8, 0, 15.6, 44, 64);

// floor slabs and the roof, with the stair hole x 4.1..7.7, z 52..58
for (const y of [3.2, 6.4, 9.6, ROOF_Y]) {
  const kind = y === ROOF_Y ? 'roof' : 'floorboards';
  box(kind, -7.7, 4.1, y - 0.2, y, 44.3, 63.7);
  box(kind, 4.1, 7.7, y - 0.2, y, 44.3, 52);
  box(kind, 4.1, 7.7, y - 0.2, y, 58, 63.7);
}

// per floor: the wall between stairwell and flat (its door at z 59..61), and the stairs
for (let f = 0; f < 4; f++) {
  const Y = f * FLOOR_H;
  wallZ('plaster', 3.8, 4.1, 44.3, 63.7, Y, Y + 3.0, [[59, 61, Y, Y + 2.4]]);
  // the apartment's door to the stairwell: shut until the intro is over, so
  // the start has no stairs; open from the block on, for the roof route
  if (f === 0) box('door', 3.85, 4.05, Y, Y + 2.4, 59, 61, { gate: 'stairwell' });
  // flight A: lane x 6..7.7, north from the landing (z 58) to the half landing
  for (let k = 1; k <= 3; k++) box('stair', 6, 7.7, Y + 0.4 * k - 0.4, Y + 0.4 * k, 58 - k, 59 - k);
  box('stair', 4.1, 7.7, Y + 1.2, Y + 1.6, 52, 55); // the half landing
  // flight B: lane x 4.1..6, south up to the next floor's landing
  for (let k = 1; k <= 3; k++) box('stair', 4.1, 6, Y + 1.6 + 0.4 * k - 0.4, Y + 1.6 + 0.4 * k, 54 + k, 55 + k);
}
// the stair-house on the roof, its door on the west side
wallZ('plaster', 3.8, 4.1, 51.7, 63.7, ROOF_Y, 15.6, [[59, 61, ROOF_Y, 15.0]]);
box('brick', 4.1, 7.7, ROOF_Y, 15.6, 51.7, 52);
box('brick', 4.1, 7.7, PARAPET, 15.6, 63.7, 64);
box('roof', 3.8, 8, 15.6, 15.8, 51.7, 64);

// the front fire escape: a landing at the roof gap, 24 steps west, a
// platform at 3.2, then a drop to the sidewalk
box('iron', 5, 7, ROOF_Y - 0.2, ROOF_Y, 42.4, 44);
for (const s of steps('iron', WEST, 5, 42.4, 44, ROOF_Y, -0.4, 0.46, 24)) {
  box('rail', s.min.x, s.max.x, s.max.y, s.max.y + 1.0, 42.3, 42.4);
}
box('iron', -7, -6.04, 3.0, 3.2, 42.4, 44);
box('rail', 5, 7, ROOF_Y, ROOF_Y + 1.0, 42.3, 42.4);
export const STREET_LANDING = { x: -6.5, y: 3.2, z: 43.2 }; // (drop from here)

// the rear fire escape (a side route): floor 3's window,
// a platform, 8 steps east, the roof
box('iron', -7.7, -3, 9.4, 9.6, 64, 65.6);
for (const s of steps('iron', EAST, -3, 64, 65.6, 9.6, 0.4, 0.5, 8)) box('rail', s.min.x, s.max.x, s.max.y, s.max.y + 1.0, 65.6, 65.7);
box('iron', 1, 3, ROOF_Y - 0.2, ROOF_Y, 64, 65.6);
box('rail', -7.7, -3, 9.6, 10.6, 65.6, 65.7);
box('rail', 1, 3, ROOF_Y, ROOF_Y + 1, 65.6, 65.7);
box('rail', 3, 3.1, ROOF_Y, ROOF_Y + 1, 64, 65.7);

// the yard behind (fenced; seen only from the rear fire escape), and the
// buildings either side of the walk-up
box('wall', -8, 8, 0, 4, 71.7, 72);
box('building', 8, 24, 0, 18, 44, 72, { style: 1 });
// (the west neighbour is low enough to step down onto: the roof route)
box('building', -24, -8, 0, 11.8, 44, 72, { style: 2 });
box('roof', -24, -8, 11.8, 12, 44, 72);
ground('concrete', -8, 8, 64, 71.7);
ground('floorboards', -7.7, 7.7, 44.3, 63.7);

// furniture: the Groom's flat (the ground floor, x -7.7..3.8) on moving day;
// the floors above lived in
const Y1 = 0;
box('mbox', -7.5, -6.3, Y1, Y1 + 0.9, 45, 46.2, { style: 0 });
box('mbox', -7.5, -6.5, Y1 + 0.9, Y1 + 1.6, 45.1, 46.1, { style: 1 });
box('mbox', 1.8, 3.6, Y1, Y1 + 0.8, 62, 63.5, { style: 2 });
box('mbox', -7.4, -5.8, Y1, Y1 + 0.7, 61.8, 63.4, { style: 0 });
box('table', -2.5, -0.5, Y1, Y1 + 0.75, 59.5, 61);
box('couch', -7.6, -6.6, 6.4, 7.2, 50, 53); // floor 2
box('table', -4, -2, 6.4, 7.15, 56, 57.5);
box('shelf', -1, 3.6, 6.4, 8.2, 63.2, 63.6);
box('couch', -3, 0, 9.6, 10.4, 45, 46); // floor 3
box('bed', -7.6, -5, 9.6, 10.2, 54, 57);
box('shelf', -7.6, -7.2, 9.6, 11.4, 46, 50);
box('shelf', -7.6, -7.2, 0, 1.6, 50, 56); // the building's mailboxes, in the flat's hall
box('vent', -6, -4, ROOF_Y, ROOF_Y + 1.2, 47, 49); // the roof
box('vent', -2, 0, ROOF_Y, ROOF_Y + 1.2, 54, 55.5);
box('tank', -6.5, -3.5, ROOF_Y, ROOF_Y + 3, 58, 61);
// the NZ flag in the front window
export const FLAG = { x: -4.5, y: Y1 + 1.6, z: 44.32 };

const WALKUP = [BOXES.length, DECOR.length, GROUNDS.length]; // (what's the walk-up's, for the random city: setMap)

// =============================================================================
// 2. The block: the street x -7..7 from the walk-up (z 44) north to Canal St (z -44)
// =============================================================================
export const STREET = { halfWidth: 7, road: 4.5, north: -44, south: 44 };
ground('asphalt', -4.5, 4.5, -44, 44);
ground('sidewalk', -7, -4.5, -44, 44);
ground('sidewalk', 4.5, 7, -44, 44);
// police barriers across the street (gate 'barriers': they're knocked flat
// when somebody takes the cart), and the gate onto Canal St: Shub-Dogoth's tentacles,
// up out of the ground from when it comes till it's dead (the Groom, Dec 22:
// "Instead of a gate … hotdog tentacles rise from the ground blocking the way";
// drawn by scenery.js). Till then the street's open.
// The barriers are 1.4 m: under eye height (1.6), so from the cart you see up the street.
box('barricade', -7, 7, 0, 1.4, 39.5, 40, { gate: 'barriers' });
box('tentacles', -7, 7, 0, 5, -42, -41, { gate: 'canalGate' });

// The sauce stands: the cart run's safe houses (Jamal, Dec 21: "add safehouse
// to move between and be sauced. They're the checkpoints"). Ten slots, one
// every 7 m along the cart's 70 m up the block; a party uses as many as it has
// sauce checkpoints (director.js), the rest stay down. Each is a canopy over
// the road: the cart rolls in under it and malfunctions, its sauce blowing
// over whoever's pushing (Jamal, Dec 22), and a wipe restarts there.
// The run ends 13 m short of Canal Street, and Shub-Dogoth comes up right
// under it (the Groom, Dec 22: "make him appear over the cake cart, throw the
// cart into the air and eat the cake"). Nobody gets past till it's dead (Jamal,
// Dec 21: "The frankenmass has to be an imposition to progress").
export const CART_RUN = { x0: -3.2, z0: 41.8, x1: -0.4, z1: -28 };
CART_RUN.len = Math.hypot(CART_RUN.x1 - CART_RUN.x0, CART_RUN.z1 - CART_RUN.z0);
export const STANDS = Array.from({ length: 10 }, (_, k) => {
  const s = (CART_RUN.len * (k + 1)) / 10;
  const f = s / CART_RUN.len;
  return { k, s, x: CART_RUN.x0 + (CART_RUN.x1 - CART_RUN.x0) * f, z: CART_RUN.z0 + (CART_RUN.z1 - CART_RUN.z0) * f };
});
for (const { k, z } of STANDS) {
  const gate = 'stand' + k;
  for (const x of [-6.6, 6.3]) for (const dz of [-1.6, 1.3]) box('standpost', x, x + 0.3, 0, 3, z + dz, z + dz + 0.3, { gate });
  box('standroof', -6.9, 6.9, 3, 3.25, z - 1.8, z + 1.8, { gate });
}
export const STAND_GATES = STANDS.map(({ k }) => 'stand' + k);
// where Shub-Dogoth comes up: under the cart
export const FRANKEN_START = { x: CART_RUN.x1, y: 0, z: CART_RUN.z1 };

// east: an alley loop (in at z 14..18, a lane x 15..19, out at z -22..-18)
row(7, 23, 18, 44, 'z');
row(7, 15, -18, 14, 'z', true); // (dry: the arena stands here now; the other rows keep their heights)
box('building', 7, 15, 0, 14, 5, 14, { style: 1 });
box('building', 7, 15, 0, 11, -3, 5, { style: 2 });
box('building', 19, 45, 0, 17, -3, 18, { style: 0 });
row(7, 23, -44, -22, 'z', true);
ground('asphalt', 7, 19, 14, 18);
ground('asphalt', 15, 19, -3, 14);
box('dumpster', 17, 18.8, 0, 1.5, 6, 7.6);

// Shub-Dogoth's arena (Dec 22): four corners round one block, east of
// Broadway, with a yard in the middle that cuts across. From any corner there
// are three ways out, so with the Sauced holding one there are always two to
// choose between. Corner names are what the team shouts. Boarded off (gate
// 'plaza') until the fight. (Rough version for the Groom's playtest, NOT approved.)
export const CORNERS = [
  { name: 'laundromat', x: 0, z: -37 },
  { name: 'tattoo', x: 0, z: -8 },
  { name: 'karaoke', x: 34, z: -8 },
  { name: 'pizza', x: 34, z: -38 },
];
// where the mustard bottles stand, once there's acid to throw them in
// (between the corners, so a flooded one never covers them all)
export const BOTTLES = [
  { x: -5, z: -22 },
  { x: 5.6, z: -27 },
  { x: 13, z: -19 },
  { x: 23, z: -28 },
  { x: 37, z: -23 },
  { x: 18, z: -42 },
  { x: 21.5, z: -4.5 },
];
const ARENA0 = BOXES.length;
ground('asphalt', 7, 39, -44, -3);
box('building', 23, 45, 0, 15, -52, -44, { style: 1 }); // north
for (const [z0, z1, sign] of [[-44, -24, 'pizza'], [-24, -3, 'karaoke']]) {
  box('shopfront', 39, 45, 0, 3.4, z0, z1);
  box('building', 39, 45, 3.4, 15, z0, z1, { style: 2, sign });
}
// the block in the middle: four small buildings, the yard between them
box('building', 7, 11, 0, 9, -25, -21, { style: 0 });
box('building', 25, 29, 0, 10, -25, -21, { style: 2 });
box('building', 15.5, 20.5, 0, 11, -33, -28.5, { style: 1 });
box('building', 15.5, 20.5, 0, 9, -17.5, -13, { style: 0 });
// the boards round it
for (const [z0, z1] of [[-44, -38.5], [-38.5, -33], [-33, -29], [-29, -25], [-21, -17], [-17, -13]]) box('barricade', 7, 7.4, 0, 4, z0, z1, { gate: 'plaza' });
for (const [x0, x1] of [[7.4, 11.5], [11.5, 15.5]]) box('barricade', x0, x1, 0, 4, -13.4, -13, { gate: 'plaza' });
for (const [z0, z1] of [[-13, -8], [-8, -3]]) box('barricade', 20.5, 20.9, 0, 4, z0, z1, { gate: 'plaza' });
// parked cars, the dry way over a flooded corner: a jump gets a player onto
// one (1.45 m), and hotdogs can't climb it (1.3 m)
for (const [x0, x1, z0, z1, style] of [
  [3, 4.9, -40.4, -36, 0], [9.5, 13.9, -39, -37.1, 0], // the laundromat
  [3, 4.9, -14, -9.6, 0], [9.5, 13.9, -8.8, -6.9, 0], // tattoo
  [30.4, 32.3, -12.4, -8, 0], [35.6, 37.5, -9.4, -5, 0], [23, 27.4, -8.6, -6.7, 0], // karaoke
  [30.4, 32.3, -39.4, -35, 0], [35.6, 37.5, -42, -37.6, 0], [23.6, 28, -39.6, -37.7, 0], // pizza
  [16, 20.4, -24, -22.1, 0], // the yard
]) box('car', x0, x1, 0, 1.45, z0, z1, { style });
const ARENA1 = BOXES.length;

// west: an alley loop (in at z 20..24, a lane x -23..-19, out at z -16..-12),
// with the tattoo place (x -19..-7, z -8..2) between it and the street
// (the two rows that stood here are replaced by the roof route's buildings,
// below; dry runs keep every other row's heights as they were)
row(-23, -7, 24, 44, 'z', true);
row(-19, -7, 2, 20, 'z', true);
box('building', -19, -7, 0, 12, -12, -8, { style: 2 });
row(-23, -7, -36, -16, 'z');
box('building', -35, -23, 0, 18, -16, 24, { style: 1 });
// safe room 2, at the block's north end: a shut laundromat, its door on the street
const LAUNDRY0 = BOXES.length;
box('building', -23, -15, 0, 16, -44, -36, { style: 0 });
box('shopfront', -15, -14.7, 0, 3.4, -44, -36);
box('shopfront', -14.7, -7, 0, 3.4, -44, -43.7);
box('shopfront', -14.7, -7, 0, 3.4, -36.3, -36);
wallZ('shopfront', -7.3, -7, -43.7, -36.3, 0, 3.4, [[-39.5, -37.5, 0, 2.4]]);
box('door', -7.25, -7.05, 0, 2.4, -39.5, -37.5, { gate: 'door2' });
box('building', -15, -7, 3.4, 13, -44, -36, { style: 1, sign: 'laundromat' });
const LAUNDRY1 = BOXES.length;
ground('shopfloor', -14.7, -7.3, -43.7, -36.3, 0.001);
ground('asphalt', -23, -7, 20, 24);
ground('asphalt', -23, -19, -12, 20);
ground('asphalt', -23, -7, -16, -12);
box('dumpster', -22.8, -21, 0, 1.5, 12, 13.6);
box('trash', -22.4, -21.2, 0, 0.8, -9, -7.8);

// the tattoo place: shut, one of Shub-Dogoth's corners goes by its sign
// (a bodega with a basement stood here until the Groom took it out, Dec 22)
box('shopfront', -19, -7, 0, 3.6, -8, 2);
box('building', -19, -7, 3.6, 13, -8, 2, { style: 0, sign: 'tattoo' });

// street furniture, parked cars, Bryce's couch on the sidewalk
// Rubbish and wrecks along one sidewalk and then the other, never both and
// never in the road, so the cart has to be pushed across the street, through
// the cabs, to the clear side each time (the Groom, Dec 22: "block the
// sidewalks not the road"). Each is long enough that going round it in the
// road gets you hit. None stands in Shub-Dogoth's arena. NOT approved.
// (side: -1 west, 1 east; z0 its north end, z1 its south)
export const DEBRIS = [
  { side: -1, z0: 30.5, z1: 38.5 },
  { side: 1, z0: 19, z1: 27 },
  { side: -1, z0: 7.5, z1: 15.5 },
  { side: 1, z0: -4, z1: 4 },
];
const heap = (side, kind, z0, z1, h, extra) => box(kind, side < 0 ? -6.15 : 4.25, side < 0 ? -4.25 : 6.15, 0, h, z0, z1, extra);
heap(-1, 'car', 34.1, 38.5, 1.45, { look: 'car' }); // a car up on the sidewalk
heap(-1, 'trash', 32.6, 34, 0.8);
heap(-1, 'dumpster', 30.5, 32.5, 1.3);
heap(1, 'couch', 26, 27, 0.85, { style: 1 }); // somebody's moving day
heap(1, 'mbox', 24.9, 25.9, 1);
heap(1, 'bed', 22.6, 24.8, 0.7);
heap(1, 'crates', 21.1, 22.5, 1.2);
heap(1, 'trash', 19, 21, 0.9);
heap(-1, 'crates', 14.1, 15.5, 1.1);
heap(-1, 'car', 9.6, 14, 1.45, { look: 'van' });
heap(-1, 'trash', 7.5, 9.5, 0.9);
heap(1, 'dumpster', 2, 4, 1.3);
heap(1, 'trash', 0.5, 1.9, 0.8);
heap(1, 'car', -4, 0.4, 1.45, { look: 'sedan' });
box('couch', 4.8, 6.8, 0, 0.85, 41, 43, { style: 1, sign: 'couch' });
// the regular cart guy's cart, out front (lengthwise along x; scenery.js
// draws it, and him). Everyone gets to it and the intro plays out here.
export const BLOCK_CART = { x: -3.2, y: 0, z: 41.8, near: 4.5 };
box('blockcart', BLOCK_CART.x - 1.1, BLOCK_CART.x + 1.1, 0, 1.3, BLOCK_CART.z - 0.7, BLOCK_CART.z + 0.7, { gate: 'barriers' });
box('hydrant', 5.6, 6, 0, 0.8, -8, -7.6);
box('trash', -7, -6.25, 0, 0.7, -20, -18.4);
box('newsbox', 6, 6.6, 0, 1.1, 30, 30.6);
// the crosswalk and its signal: crossing the road anywhere else is jaywalking
export const CROSSWALK = { z0: -1, z1: 2.5, cycle: 10 };
export const MANHOLES = [
  { x: 1, z: 12 },
  { x: -1.5, z: -20 },
  { x: 2, z: 30 },
  { x: -24, z: -52 },
  { x: -80, z: -50 },
  { x: -131, z: -54 },
  { x: 18, z: -19.6 }, // the arena: the yard, and its two far corners
  { x: 34, z: -4.6 },
  { x: 33.4, z: -42 },
];
// taxis drive the block (north in the east lane, south in the west), gaps
// between the parked cars; they honk and knock everything aside
// Two lanes of cabs down Broadway, both southbound (it's one way), so they
// always come at you from in front. Between them they cover the road: only the
// sidewalks are clear of them.
export const TAXI_LANES = [1.8, -1.8];
export const TAXI = { z0: -40, z1: 37, speed: 11, every: 4, halfW: 0.95, halfL: 2.2 }; // (every: s between cabs, the lanes in turn, at the very least: director.js clearRun. NOT approved)


// =============================================================================
// The roof route (the weapon-and-route test, Dec 17 2026): the block's second
// way up the block. Back into the apartment, through its stairwell door, up the walk-up's four
// floors, out the gap in its west parapet onto the neighbour's roof, north
// over three low roofs (each a step down), a plank over the west alley, then
// a fire escape down into the lane. Roofs are 'roof'
// boxes on top of the buildings, so hotdogs can walk them (nav.js skips
// building tops). The street is the other way: out the front and up the block.
// =============================================================================
export const ROOF = { w1: 11.2, w2: 10.4, w3: 10.4 };
const S0 = (kind, x, y, z) => ({ kind, x, y, z, spread: 0.4 });
const roofTop = (x0, x1, z0, z1, y, style) => {
  box('building', x0, x1, 0, y - 0.2, z0, z1, { style });
  box('roof', x0, x1, y - 0.2, y, z0, z1);
};
roofTop(-23, -7, 33, 44, ROOF.w1, 0); // W1, next to the walk-up's neighbour
roofTop(-23, -7, 24, 33, ROOF.w2, 1); // W2, at the west alley
roofTop(-19, -7, 11, 20, ROOF.w3, 2); // W3, over the alley
roofTop(-19, -7, 2, 11, ROOF.w3, 0); // W4, next to the tattoo place
// rooftop clutter (water tanks, AC units, a skylight) that leaves one lane
// about 4 m wide down each roof, so what comes at you up here comes in a line
box('tank', -23, -16, ROOF.w1, ROOF.w1 + 2.6, 35, 42.5); // W1
box('vent', -12, -7.3, ROOF.w1, ROOF.w1 + 1.7, 34.5, 43.5);
box('tank', -23, -16, ROOF.w2, ROOF.w2 + 2.6, 25.5, 31.5); // W2
box('vent', -12, -7.3, ROOF.w2, ROOF.w2 + 1.7, 24.8, 32.2);
box('vent', -12, -7.3, ROOF.w3, ROOF.w3 + 1.7, 11.5, 19.5); // W3 and W4
box('tank', -16, -12, ROOF.w3, ROOF.w3 + 2.6, 3, 9);
box('vent', -19, -16.5, ROOF.w3, ROOF.w3 + 1.7, 3, 14.5);
box('vent', -18, -15, 12, 13.7, 61, 70); // the neighbour's roof
// the plank over the west alley (W2 to W3)
box('floorboards', -14, -12.8, ROOF.w2 - 0.15, ROOF.w2, 19.8, 24.2);
// low parapets on the street side, so the street-side edge reads as an edge
box('rail', -7.3, -7, ROOF.w1, ROOF.w1 + 0.7, 33, 44);
box('rail', -7.3, -7, ROOF.w2, ROOF.w2 + 0.7, 24, 33);
box('rail', -7.3, -7, ROOF.w3, ROOF.w3 + 0.7, 2, 20);
// the fire escape down W3 and W4's west side into the lane: a landing level
// with the roof, then 25 steps north to the lane
const FE = { x0: -20.6, x1: -19 };
box('iron', FE.x0, FE.x1, ROOF.w3 - 0.2, ROOF.w3, 17, 19);
for (const s of steps('iron', NORTH, 17, FE.x0, FE.x1, ROOF.w3, -0.4, 0.5, 25)) {
  box('rail', FE.x0 - 0.1, FE.x0, s.max.y, s.max.y + 1.0, s.min.z, s.max.z);
}
box('rail', FE.x0 - 0.1, FE.x0, ROOF.w3, ROOF.w3 + 1, 17, 19);
// green neon along the way (drawn only): the walk-up's stairs, the roof door,
// the gap, the plank, the fire escape's top and foot (GAME.md: "signal")
for (const [x, y, z, w, d] of [
  [7.62, 1.0, 58, 0.06, 2], // the stairs, by the apartment's stairwell door
  [3.72, ROOF_Y + 2.2, 60, 0.06, 2], // over the roof door
  [-7.62, ROOF_Y + 0.6, 49.2, 0.06, 1.2], // by the gap in the parapet
  [-13.4, ROOF.w2 + 0.02, 25, 1.2, 1.6], // the plank's end (on the roof)
  [-18.6, ROOF.w3 + 0.02, 18, 0.6, 1.6], // the fire escape's top (on the roof)
  [-19.03, 2.4, 3.8, 0.06, 1.6], // and its foot
]) decor('neon', x - w / 2, x + w / 2, y, y + 0.12, z - d / 2, z + d / 2);
// Up on the roofs, hotdogs come at you in two waves, each once per try at
// the block: when you reach the neighbour's roof, a line climbs up from the
// street ahead and comes over the plank at you; when you reach the plank,
// another comes up the fire escape from the lane. (n is for 4 players and
// scales with the party like the rest of the horde: 6 solo.)
export const ROOF_WAVES = [
  { when: { x0: -24, x1: -8, z0: 44, z1: 72, y: 11 }, from: [S0('hole', -7.6, ROOF.w3, 18), S0('hole', -7.6, ROOF.w3, 13)], n: 12 },
  { when: { x0: -16, x1: -11, z0: 19, z1: 27, y: 10 }, from: [S0('walk', -21.5, 0, -1)], n: 12 },
];
// The two routes, as waypoints (the test bot's ?route=roofs; also the order the neon reads)
export const ROUTES = {
  street: [],
  roofs: [
    { x: 0, y: 0, z: 46.5 }, // in the front door
    { x: -2, y: ROOF_Y, z: 50 }, // up the stairs to the roof
    { x: -12, y: 12, z: 47 }, // the neighbour's roof
    { x: -15, y: ROOF.w1, z: 38 },
    { x: -13.4, y: ROOF.w2, z: 26 },
    { x: -13.4, y: ROOF.w3, z: 18.5 }, // over the plank
    { x: -19.8, y: ROOF.w3, z: 18 }, // the fire escape
    { x: -19.8, y: 0, z: 3.4 }, // the lane
  ],
};

// =============================================================================
// 3. Canal Street: west from x 7, z -60..-44
// =============================================================================
ground('asphalt', -200, 7, -57, -47);
ground('sidewalk', -200, 7, -60, -57);
ground('sidewalk', -200, 7, -47, -44);
box('building', 7, 23, 0, 16, -60, -44, { style: 2 });
box('wall', -200.3, -200, 0, 6, -60, -44);
// north side: a row of fronts, two dead-end alleys, the subway stairs at x -166..-161
row(-36, 7, -76, -60, 'x');
row(-122, -40, -76, -60, 'x');
row(-161, -126, -76, -60, 'x');
row(-216, -166, -76, -60, 'x');
box('building', -216, 7, 0, 12, -94, -76, { style: 0, back: true });
ground('asphalt', -40, -36, -76, -60);
ground('asphalt', -126, -122, -76, -60);
box('wall', -40, -36, 0, 6, -76.3, -76);
box('wall', -126, -122, 0, 6, -76.3, -76);
box('building', -166, -161, -2.0, 12, -76, -70, { style: 1 }); // (over the stairs' foot)
// south side: fronts, the covered market (x -110..-66, roof at 5), an alley
row(-66, -23, -44, -28, 'x');
const MKT = { x0: -110, x1: -66, roof: 5 };
wallX('shopfront', MKT.x0, MKT.x1, -44, -43.7, 0, MKT.roof, [[-108, -105, 0, 3], [-92, -84, 0, 3], [-71, -68, 0, 3]]);
box('plaster', MKT.x0, MKT.x1, 0, MKT.roof, -30.3, -30);
box('plaster', MKT.x0, MKT.x0 + 0.3, 0, MKT.roof, -43.7, -30.3);
box('plaster', MKT.x1 - 0.3, MKT.x1, 0, MKT.roof, -43.7, -30.3);
// the roof, with a hole over the top of its stair at the back
box('roof', MKT.x0, MKT.x1, MKT.roof - 0.2, MKT.roof, -44, -32.3);
box('roof', MKT.x0, -86, MKT.roof - 0.2, MKT.roof, -32.3, -30);
box('roof', -80, MKT.x1, MKT.roof - 0.2, MKT.roof, -32.3, -30);
steps('stair', EAST, -90, -32.2, -30.3, 0, 5 / 12, 10 / 12, 12, 0);
// a low parapet round the roof (the sniper's cover; you can see over it)
box('rail', MKT.x0, MKT.x1, MKT.roof, MKT.roof + 0.9, -44, -43.8);
box('rail', MKT.x0, MKT.x0 + 0.2, MKT.roof, MKT.roof + 0.9, -43.8, -30);
box('rail', MKT.x1 - 0.2, MKT.x1, MKT.roof, MKT.roof + 0.9, -43.8, -30);
box('rail', -86, -80, MKT.roof, MKT.roof + 1, -32.5, -32.3);
for (const x of [-104, -96, -78, -72]) box('stall', x - 2, x + 2, 0, 1.0, -40, -38.6, { style: 1 });
for (const x of [-104, -76]) box('stall', x - 2, x + 2, 0, 1.0, -35.5, -34.2, { style: 0 });
ground('floorboards', MKT.x0, MKT.x1, -43.7, -30.3, 0.001);
box('building', -110, -66, 0, 18, -30, -16, { style: 1 });
row(-136, -110, -44, -28, 'x');
ground('asphalt', -140, -136, -44, -28);
box('wall', -140, -136, 0, 6, -28, -27.7);
row(-200, -168, -44, -28, 'x');
row(-160, -140, -44, -28, 'x');
// safe room 3, across Canal St from the subway stairs: a dim sum place, shut
box('building', -168, -160, 0, 12, -36, -28, { style: 2 });
box('shopfront', -168, -167.7, 0, 3.4, -43.7, -36.3);
box('shopfront', -160.3, -160, 0, 3.4, -43.7, -36.3);
box('shopfront', -168, -160, 0, 3.4, -36.3, -36);
wallX('shopfront', -168, -160, -44, -43.7, 0, 3.4, [[-165, -163, 0, 2.4]]);
box('door', -165, -163, 0, 2.4, -43.95, -43.75, { gate: 'door3' });
box('building', -168, -160, 3.4, 12, -44, -36.3, { style: 0 });
ground('shopfloor', -167.7, -160.3, -43.7, -36.3, 0.001);
box('building', -140, -136, 0, 12, -27.7, -16, { style: 0 });
// stalls on the sidewalks: knock-off bags (north side), fake watches (south)
for (const x of [-18, -52, -96, -140]) box('stall', x - 1.4, x + 1.4, 0, 1.2, -59.8, -58.4, { style: 0 });
for (const x of [-28, -60, -122, -150]) box('stall', x - 1.4, x + 1.4, 0, 1.2, -45.6, -44.2, { style: 1 });
// parked cars along the kerbs (the cart keeps to the middle of the road)
box('car', -45, -40.6, 0, 1.45, -56.8, -54.9, { style: 1, along: 'x' });
box('car', -115, -110.6, 0, 1.45, -49.1, -47.2, { style: 0, along: 'x' });
box('car', -70, -65.6, 0, 1.45, -49.1, -47.2, { style: 0, along: 'x' });
box('newsbox', -33, -32.4, 0, 1.1, -59.6, -59);
box('hydrant', -88, -87.6, 0, 0.8, -59.6, -59.2);
// the subway entrance, gated until the cart's at the elevator; the elevator
box('barricade', -166, -161, 0, 2.4, -60.4, -60, { gate: 'subwayGate' });
box('elevator', -158, -155, 0, 3, -61.5, -60);
// the regular guy's cart: its route along the road to the elevator
export const CART_PATH = [
  { x: 2, z: -52 },
  { x: -60, z: -52 },
  { x: -120, z: -52.5 },
  { x: -152, z: -52 },
  { x: -156.5, z: -58.6 },
];
export const CART = { hp: 1000, speed: 1.4, near: 6, radius: 0.9 };
// The way the cart goes: up the middle of each street in turn, corner to
// corner. (Here it's one street; the random city has corners: setMap.)
// Each: from (x, z), the way it runs (dx, dz), how long, and how far along the run it starts
export const ROUTE = [];
export const LINE = []; // the random city's: a clear way through its rubbish, for bots (points)
export const ROAD = 5.3; // m either side of the middle of a street the cart can be pushed (inside the stands' posts)
export const CART_SPEED = 1.4;
function setRoute(points) {
  ROUTE.length = 0;
  let s = 0;
  for (let n = 1; n < points.length; n++) {
    const [a, b] = [points[n - 1], points[n]];
    const len = Math.abs(b.x - a.x) + Math.abs(b.z - a.z);
    ROUTE.push({ x: a.x, z: a.z, dx: Math.sign(b.x - a.x), dz: Math.sign(b.z - a.z), len, s });
    s += len;
  }
  return s;
}
// (x, z) in a street's own terms: u along it, v across it (right of the way it runs is +)
const inSeg = (g, x, z) => ({ u: (x - g.x) * g.dx + (z - g.z) * g.dz, v: -(x - g.x) * g.dz + (z - g.z) * g.dx });
const outSeg = (g, u, v) => ({ x: g.x + g.dx * u - g.dz * v, z: g.z + g.dz * u + g.dx * v });
const headOf = (g) => Math.atan2(-g.dx, -g.dz); // (its yaw)
const ends = (n) => [n ? -ROAD : -1, ROUTE[n].len + (n < ROUTE.length - 1 ? ROAD : 0)];
// Which street of the route (x, z) is in, the furthest on if it's a corner (-1: none)
function segAt(x, z) {
  for (let n = ROUTE.length - 1; n >= 0; n--) {
    const { u, v } = inSeg(ROUTE[n], x, z);
    const [lo, hi] = ends(n);
    if (u >= lo - 1e-6 && u <= hi + 1e-6 && Math.abs(v) <= ROAD + 1e-6) return n;
  }
  return -1;
}
// How far along the run (x, z) is: { at (m), seg, head (the way the street runs, a yaw) }
export function alongRoute(x, z) {
  const n = Math.max(0, segAt(x, z));
  const g = ROUTE[n];
  return { seg: n, at: g.s + Math.max(0, Math.min(g.len, inSeg(g, x, z).u)), head: headOf(g) };
}
// The spot `at` m along it, `v` m right of the middle
export function routeAt(at, v = 0) {
  let n = 0;
  while (n < ROUTE.length - 1 && at >= ROUTE[n + 1].s) n++;
  return { ...outSeg(ROUTE[n], at - ROUTE[n].s, v), seg: n, head: headOf(ROUTE[n]) };
}
// (x, z), or the nearest to it the cart can go (from a street it's in)
export function onRoute(x, z, from) {
  if (segAt(x, z) >= 0) return { x, z };
  const g = ROUTE[from];
  const { u, v } = inSeg(g, x, z);
  const [lo, hi] = ends(from);
  return outSeg(g, Math.max(lo, Math.min(hi, u)), Math.max(-ROAD, Math.min(ROAD, v)));
}

// How to steer a cart at (x, z) up the block when nobody's hands are on it, or
// a bot's are: along the clear sidewalk, and over the road to the other one
// when there's a gap in the cabs ([{ x, z }]; stopped: they're held at the
// crosswalk). { x, z }: which way to go, -1 to 1
export function cartSteer(x, z, cabs = [], stopped = false) {
  if (MAP.seed) return citySteer(x, z, cabs);
  const next = DEBRIS.find((b) => z + 1.95 > b.z0) ?? DEBRIS[DEBRIS.length - 1];
  const to = -next.side;
  const line = Math.max(-1, Math.min(1, to * 5 - x));
  if (x * to > 3.7) return { x: line, z: -1 };
  if (x * to > -3.6) return { x: to, z: 0 }; // (in the road: straight over)
  // over there yet? (its rubbish passed, the pusher's end included)
  if (DEBRIS.some((b) => b.side === to && z + 1.95 > b.z0 && z - 0.95 < b.z1)) return { x: Math.max(-1, Math.min(1, -to * 5 - x)), z: -1 };
  for (const c of cabs) {
    const hit = TAXI.halfW + CART.radius + 0.15;
    const [a, b] = [-1, 1].map((k) => ((c.x - x) * to + k * hit) / CART.speed);
    const long = TAXI.halfL + CART.radius + 0.4;
    const late = stopped && c.z < CROSSWALK.z0 && z > CROSSWALK.z0 ? CROSSWALK.cycle / 2 : 0;
    if (b > 0 && (z - long - c.z) / TAXI.speed < b && (z + long - c.z) / TAXI.speed + late > a) return { x: 0, z: 0 };
  }
  return { x: to, z: 0 };
}

// =============================================================================
// 4. Canal St subway: the track bed at -7, the platform (a box) at -6
// =============================================================================
export const SUBWAY_Y = -6;
const TRACK_Y = -7;
pit(-166, -161, -70, -60, TRACK_Y); // the stairway
pit(-215, -133, -86, -70, TRACK_Y); // the hall: platform, track, tunnels
box('tile', -166, -165.7, TRACK_Y, 0, -70, -60);
box('tile', -161.3, -161, TRACK_Y, 0, -70, -60);
steps('stair', NORTH, -60, -165.7, -161.3, 0, -0.4, 10 / 15, 15, TRACK_Y); // 15 steps down to -6
box('tile', -215, -133, TRACK_Y, 0, -86.3, -86);
box('tile', -215.3, -215, TRACK_Y, 0, -86, -70);
box('tile', -133, -132.7, TRACK_Y, 0, -86, -70);
wallX('tile', -198, -150, -70.3, -70, TRACK_Y, 0, [[-165.7, -161.3, TRACK_Y, 0]]);
box('tile', -215, -198, TRACK_Y, 0, -78, -70); // past the platform's ends: walls
box('tile', -150, -133, TRACK_Y, 0, -78, -70);
box('platform', -198, -150, TRACK_Y, SUBWAY_Y, -78, -70);
box('ceiling', -215, -133, -2.2, -2.0, -86, -70);
for (const x of [-190, -180, -170, -159]) box('pillar', x - 0.4, x + 0.4, SUBWAY_Y, -2.2, -74.6, -73.8);
box('bench', -186, -183, SUBWAY_Y, SUBWAY_Y + 0.5, -70.9, -70.3);
box('bench', -176, -173, SUBWAY_Y, SUBWAY_Y + 0.5, -70.9, -70.3);
box('elevator', -158, -155, SUBWAY_Y, -3, -70.9, -70.3);
ground('tile', -198, -150, -78, -70, SUBWAY_Y);
ground('track', -215, -133, -86, -78, TRACK_Y);
export const PLATFORM = { x0: -198, x1: -150, z0: -78, z1: -70, y: SUBWAY_Y };
export const CART_PLATFORM = { x: -156.5, y: SUBWAY_Y, z: -72.4 };

// the train (gate 'train'): three cars, floor flush with the platform, the
// doors open on the last car only, the cab at the far (west) end
export const TRAIN = { x0: -194, x1: -152, z0: -81.4, z1: -78 };
const T = { gate: 'train' };
const tb = (kind, x0, x1, y0, y1, z0, z1) => box(kind, x0, x1, y0, y1, z0, z1, T);
tb('trainfloor', TRAIN.x0, TRAIN.x1, TRACK_Y, SUBWAY_Y, TRAIN.z0, TRAIN.z1);
tb('train', TRAIN.x0, TRAIN.x1, SUBWAY_Y, -3.4, TRAIN.z0, TRAIN.z0 + 0.2);
wallX('train', TRAIN.x0, TRAIN.x1, TRAIN.z1 - 0.2, TRAIN.z1, SUBWAY_Y, -3.4, [[-163, -161.4], [-157, -155.4]], T);
tb('train', TRAIN.x0, TRAIN.x1, -3.4, -3.2, TRAIN.z0, TRAIN.z1);
tb('train', TRAIN.x0, TRAIN.x0 + 0.2, SUBWAY_Y, -3.4, TRAIN.z0, TRAIN.z1);
tb('train', TRAIN.x1 - 0.2, TRAIN.x1, SUBWAY_Y, -3.4, TRAIN.z0, TRAIN.z1);
for (const x of [-180, -166, -191.8]) wallZ('train', x - 0.1, x + 0.1, TRAIN.z0 + 0.2, TRAIN.z1 - 0.2, SUBWAY_Y, -3.4, [[-80.3, -79.1, SUBWAY_Y, -4.0]], T);
tb('console', -193.8, -193.2, SUBWAY_Y, SUBWAY_Y + 1.0, -81.1, -80.1);
for (const [x0, x1] of [[-189, -183], [-176, -169], [-163.5, -158]]) tb('seat', x0, x1, SUBWAY_Y, SUBWAY_Y + 0.45, TRAIN.z0 + 0.2, TRAIN.z0 + 0.7);
export const CAB = { x: -192.7, y: SUBWAY_Y, z: -79.7, reach: 1.6, hold: 3 };

// =============================================================================
// 5. The Staten Island Ferry (x 368..432, z -10..10), on water at -4
// =============================================================================
pit(330, 470, -60, 60, -4); // the water
pit(368, 432, -10, 10, 0); // the deck
// An open stairwell west of the cabin leads down into the engine room.
pit(370,384,-4,4,-3.2);
for(const [x,X,z,Z] of [[368,370,-10,10],[384,432,-10,10],[370,384,-10,-4],[370,384,4,10]]) {
  box('hull',x,X,-4,0,z,Z);
  ground('deck',x,X,z,Z,.001);
}
for(const [x,X,z,Z] of [[370,376,-4,4],[376,384,-4,-1.5],[376,384,1.5,4]]) box('deck',x,X,-.2,0,z,Z);
steps('iron',WEST,384,-1.5,1.5,0,-.4,1,8,-3.3);
ground('deck',370,384,-4,4,-3.2);
box('iron',370.3,372,-3.2,-1.6,-2,2);
for(const z of [-3.3,2.3]) box('crates',373,375,-3.2,-2,z,z+1);
for(const [x,X,z,Z] of [[330,368,-60,60],[432,470,-60,60],[368,432,-60,-10],[368,432,10,60]]) ground('water',x,X,z,Z,-.8);
const RAIL = 1.3;
box('rail', 368, 432, 0, RAIL, -10, -9.9);
box('rail', 368, 432, 0, RAIL, 9.9, 10);
box('rail', 368, 368.1, 0, RAIL, -9.9, 9.9);
box('rail', 431.9, 432, 0, RAIL, -9.9, 9.9);
// the cabin (doors at both ends and on each side); its roof is the upper deck at 3.6
const UP = 3.6;
wallZ('cabin', 384, 384.3, -6, 6, 0, 3.4, [[-1.2, 1.2, 0, 2.4]]);
wallZ('cabin', 415.7, 416, -6, 6, 0, 3.4, [[-1.2, 1.2, 0, 2.4]]);
wallX('cabin', 384.3, 415.7, -6, -5.7, 0, 3.4, [[391, 393, 0, 2.4], [407, 409, 0, 2.4]]);
wallX('cabin', 384.3, 415.7, 5.7, 6, 0, 3.4, [[391, 393, 0, 2.4], [407, 409, 0, 2.4]]);
box('deck', 383.7, 416.3, 3.4, UP, -6.3, 6.3);
// the cabin is safe room 4: all six doorways shut while it's safe
for (const z of [-1.2]) {
  box('door', 384.05, 384.25, 0, 2.4, z, z + 2.4, { gate: 'door4' });
  box('door', 415.75, 415.95, 0, 2.4, z, z + 2.4, { gate: 'door4' });
}
for (const x of [391, 407]) {
  box('door', x, x + 2, 0, 2.4, -5.95, -5.75, { gate: 'door4' });
  box('door', x, x + 2, 0, 2.4, 5.75, 5.95, { gate: 'door4' });
}
for (const x of [388, 400, 412]) {
  box('bench', x - 1.5, x + 1.5, 0, 0.5, -5.6, -5.0);
  box('bench', x - 1.5, x + 1.5, 0, 0.5, 5.0, 5.6);
}
// stairs up: starboard (z 7..9.6) rising east from x 386, port (z -9.6..-7) rising west from 414
for (const s of steps('iron', EAST, 386, 7, 9.6, 0, 0.4, 1, 9, 0)) box('rail', s.min.x, s.max.x, s.max.y, s.max.y + 1, 9.6, 9.7);
box('iron', 395, 398, UP - 0.2, UP, 6.3, 9.6);
for (const s of steps('iron', WEST, 414, -9.6, -7, 0, 0.4, 1, 9, 0)) box('rail', s.min.x, s.max.x, s.max.y, s.max.y + 1, -9.7, -9.6);
box('iron', 402, 405, UP - 0.2, UP, -9.6, -6.3);
wallX('rail', 383.7, 416.3, 6.2, 6.3, UP, UP + 1.1, [[395, 398]]);
wallX('rail', 383.7, 416.3, -6.3, -6.2, UP, UP + 1.1, [[402, 405]]);
box('rail', 383.7, 383.8, UP, UP + 1.1, -6.2, 6.2);
box('rail', 416.2, 416.3, UP, UP + 1.1, -6.2, 6.2);
wallZ('wheelhouse', 397, 397.2, -2.5, 2.5, UP, UP + 2.6, [[-1, 1, UP, UP + 2.3]]);
wallZ('wheelhouse', 402.8, 403, -2.5, 2.5, UP, UP + 2.6, [[-1, 1, UP, UP + 2.3]]);
for (const z of [-2.5, 2.3]) box('wheelhouse', 397, 403, UP, UP + 2.6, z, z + 0.2);
box('deck', 397, 403, UP + 2.6, UP + 2.8, -2.5, 2.5);
box('console', 399, 401, UP, UP + 1, -1.9, -0.9);
box('rail', 395, 398, UP, UP + 1, 9.6, 9.7);
box('rail', 402, 405, UP, UP + 1, -9.7, -9.6);
box('crates', 420, 421.4, 0, 1.2, 6.5, 8);
box('crates', 374, 375.4, 0, 1.2, -8, -6.6);
export const FERRY = { x0: 368, x1: 432, z0: -10, z1: 10, up: UP };
export const FERRY_CART = { x: 425, y: 0, z: 0 };
export const COOK = 120; // s the cure takes

// =============================================================================
// 6. Liberty Island (x 350..450, z 250..362): the plaza, the fort, the pedestal
// =============================================================================
pit(320, 480, 220, 400, -4);
pit(350, 450, 250, 362, 0);
pit(394, 406, 362, 374, 0); // the dock
ground('water', 320, 480, 220, 400, -0.8);
ground('stone', 350, 450, 250, 362, 0.001);
ground('deck', 394, 406, 362, 374, 0.001);
box('seawall', 350, 450, -1, 1.3, 249.7, 250);
box('seawall', 349.7, 350, -1, 1.3, 250, 362);
box('seawall', 450, 450.3, -1, 1.3, 250, 362);
wallX('seawall', 350, 450, 362, 362.3, -1, 1.3, [[394, 406]]);
box('rail', 393.9, 394, 0, 1.3, 362.3, 374);
box('rail', 406, 406.1, 0, 1.3, 362.3, 374);
box('rail', 394, 406, 0, 1.3, 374, 374.1);
// safe room 5: the ticket booth on the dock, its door facing the island
wallX('booth', 396, 404, 366, 366.3, 0, 3, [[399, 401, 0, 2.4]]);
box('door', 399, 401, 0, 2.4, 366.05, 366.25, { gate: 'door5' });
box('booth', 396, 404, 0, 3, 371.7, 372);
box('booth', 396, 396.3, 0, 3, 366.3, 371.7);
box('booth', 403.7, 404, 0, 3, 366.3, 371.7);
box('roof', 395.8, 404.2, 3, 3.2, 365.8, 372.2);
// the fort (its top at 4 is the balcony) with stairs north and south, the
// pedestal above it, and the statue (out of reach, drawn only)
const BAL = 4;
box('stone', 384, 416, 0, BAL, 274, 306);
steps('stone', NORTH, 316, 396, 404, 0, 0.4, 1, 10, 0);
steps('stone', SOUTH, 264, 396, 404, 0, 0.4, 1, 10, 0);
wallX('parapet', 384, 416, 305.7, 306, BAL, BAL + 1, [[396, 404]]);
wallX('parapet', 384, 416, 274, 274.3, BAL, BAL + 1, [[396, 404]]);
box('parapet', 384, 384.3, BAL, BAL + 1, 274.3, 305.7);
box('parapet', 415.7, 416, BAL, BAL + 1, 274.3, 305.7);
box('pedestal', 391, 409, BAL, 16, 281, 299);
decor('statue', 395, 405, 16, 31, 286, 294);
decor('statue', 397.5, 402.5, 31, 35, 287.5, 292.5);
decor('torcharm', 404, 406, 28, 40, 289, 291);
export const TORCH = { x: 394.48, y: 41, z: 290 };
for (const [x, z] of [[370, 330], [430, 330], [366, 290], [434, 290], [372, 262], [428, 262]]) box('planter', x - 1.5, x + 1.5, 0, 1.0, z - 1.5, z + 1.5);
for (const [x, z] of [[385, 340], [415, 340]]) box('bench', x - 1.5, x + 1.5, 0, 0.5, z - 0.3, z + 0.3);
export const ISLAND = { x0: 350, x1: 450, z0: 250, z1: 362 };
export const ARENA_ENTER = 345; // walking north past this z wakes the boss
export const BOSS_START = { x: 400, y: 0, z: 322 };

// Manhattan across the water, from the ferry and the island (drawn only)
for (let i = 0; i < 9; i++) decor('building', 290 + i * 14, 302 + i * 14, -4, 30 + ((i * 37) % 40), -130, -110, { style: i % 3 });
for (let i = 0; i < 7; i++) decor('building', 300 + i * 16, 312 + i * 16, -4, 25 + ((i * 29) % 45), 160, 180, { style: i % 3 });

// =============================================================================
// Stages, checkpoints, spawns, pickups
// =============================================================================

// Checkpoints: where you start again after a wipe or a failed objective,
// each with the stage it restarts (director.js). They're the safe rooms,
// and one before the boss.
export const CHECKPOINTS = [
  { x: 1.2, y: Y1, z: 55, yaw: 0, stage: 'start' }, // 0: the apartment (safe room), facing the front door
  { x: -1.5, y: 0, z: 48, yaw: 0, stage: 'block' }, // 1: the apartment again, after a wipe on the block
  { x: -2.5, y: 0, z: -34, yaw: 0, stage: 'breaker' }, // 2: by Canal Street, on the way to the laundromat
  { x: -10.5, y: 0, z: -40, yaw: -Math.PI / 2, stage: 'canal' }, // 3: the laundromat (safe room)
  { x: -164, y: 0, z: -39.5, yaw: 0, stage: 'subway' }, // 4: the dim sum place (safe room)
  { x: -163.5, y: SUBWAY_Y, z: -72.5, yaw: Math.PI / 2, stage: 'hold' }, // 5: the platform, before the hold
  { x: 408, y: 0, z: 0, yaw: -Math.PI / 2, stage: 'ferry' }, // 6: the ferry's cabin (safe room)
  { x: 400, y: 0, z: 369.5, yaw: 0, stage: 'island' }, // 7: the ticket booth (safe room)
  { x: 400, y: 0, z: 343, yaw: 0, stage: 'boss' }, // 8: before the boss
  { x: -0.7, y: 0, z: -19, yaw: 0, stage: 'franken' }, // 9: Shub-Dogoth ahead, where the cart was
  { x: 0, y: 0, z: 2.75, yaw: 0, row: -1.2, stage: 'lab' }, // 10: level 2, on the train (level2.js LAB_CP)
  { x: 11.6, y: 3.2, z: -81, yaw: 0, row: -1.2, stage: 'ward' }, // 11: the Interns' office (level2.js wardSpot puts each of you on your own side)
  { x: 11.6, y: 3.2, z: -81, yaw: 0, row: -1.2, stage: 'ward', room: 1 }, // 12: straight into the fight,
  { x: 11.6, y: 3.2, z: -81, yaw: 0, row: -1.2, stage: 'ward', room: 2 }, // 13: the way out open,
  { x: 11.6, y: 3.2, z: -81, yaw: 0, row: -1.2, stage: 'ward', room: 3 }, // 14: in the airlock with the wrong answer (only by &cp=)
  { x: 11.6, y: 3.2, z: -119.3, yaw: 0, row: -1.2, stage: 'ward', room: 4 }, // 15: the second room, in the dark
  { x: 11.6, y: 3.2, z: -119.3, yaw: 0, row: -1.2, stage: 'ward', room: 5 }, // 16: and in the fight
  { x: 11.6, y: 3.2, z: -119.3, yaw: 0, row: -1.2, stage: 'ward', room: 6 }, // 17: the way out open
  { x: 11.6, y: 3.2, z: -119.3, yaw: 0, row: -1.2, stage: 'ward', room: 7 }, // 18: and in its airlock with the wrong answer
  { x: 13.5, y: 3.2, z: -186.7, yaw: 0, row: -1.2, stage: 'chem' }, // 19: the chemistry lab (chem.js)
  { x: 13.5, y: 3.2, z: -238.7, yaw: 0, row: -1.2, stage: 'bride' }, // 20: the church (bride.js)
  { x: 11.6, y: 3.2, z: -44.6, yaw: 0, row: -1.2, stage: 'ward', room: 8 }, // 21: the rehearsal, before the office
  { x: 13.5, y: 3.2, z: -254, yaw: 0, row: -1.2, stage: 'bride', finale: true }, // 22: the church, with her last cable just gone: her end, the way out, and the launch
  { x: 0, y: 0, z: 1.5, yaw: 0, row: 1.2, stage: 'space' }, // 23: level 3, its opening scene (level3.js STATION_CP)
  { x: 0, y: 0, z: 17.2, yaw: 0, row: 1.2, stage: 'leaps' }, // 24: and the jumps (level3.js LEAPS_CP)
  { x: 0, y: 0, z: -157.5, yaw: 0, row: 1.2, stage: 'decks', room: 0, first: FIVE ? 'ambush' : 'nearly' }, // 25: the altar
  { x: 0, y: 2, z: -210.6, yaw: 0, row: 1.2, stage: 'decks', room: 0, tier: 1 }, // 26: its last fight, from the middle tier: Fûtlong's (gunfight.js)
  { x: 0, y: 4, z: -232.4, yaw: 0, row: 1.2, stage: 'decks', room: 0, tier: 2 }, // 27: and from the top: the hill
  { x: 0, y: 0, z: 2.5, yaw: 0, row: 1.2, stage: 'descent' }, // 28: level 4, the way down to Wellington (beehive.js DESCENT_CP)
  { x: 0, y: 0, z: 2.5, yaw: 0, row: 1.2, stage: 'beehive' }, // 29: and inside the Beehive (beehive.js HIVE_CP)
];
export const PLAYER_START = CHECKPOINTS[0];
// (the 250-hotdog frame-rate test stands here, out on the block)
export const TEST_SPOT = { x: -1.5, y: 0, z: 30, yaw: 0 };

// The safe rooms. box: inside (y0..y1 too); doors: where each doorway is (you
// open them by walking up to one from inside); in/out: just inside and just
// outside the main door (the test bot's way out); cp: its checkpoint.
const P = (x, y, z) => ({ x, y, z });
export const ROOMS = [
  // 0 and 1 are the same room, the apartment on the ground floor: 0 at the
  // start, 1 after a wipe on the block. They share the front door's gate.
  // (Its stairwell door, for the roofs, is the 'stairwell' gate: director.js.)
  { gate: 'door1', cp: 0, name: 'the apartment', box: { x0: -7.7, x1: 3.8, y0: -0.5, y1: 3, z0: 44.3, z1: 63.7 }, doors: [P(0, 0, 44.15)], in: P(0, 0, 45.5), out: P(0, 0, 42.8) },
  { gate: 'door1', cp: 1, name: 'the apartment', box: { x0: -7.7, x1: 3.8, y0: -0.5, y1: 3, z0: 44.3, z1: 63.7 }, doors: [P(0, 0, 44.15)], in: P(0, 0, 45.5), out: P(0, 0, 42.8) },
  { gate: 'door2', cp: 3, name: 'the laundromat', box: { x0: -14.7, x1: -7.3, y0: -0.5, y1: 3.4, z0: -43.7, z1: -36.3 }, doors: [P(-7.15, 0, -38.5)], in: P(-8.5, 0, -38.5), out: P(-5.5, 0, -38.5) },
  { gate: 'door3', cp: 4, name: 'the dim sum place', box: { x0: -167.7, x1: -160.3, y0: -0.5, y1: 3.4, z0: -43.7, z1: -36.3 }, doors: [P(-164, 0, -43.85)], in: P(-164, 0, -42.5), out: P(-164, 0, -45.5) },
  {
    gate: 'door4', cp: 6, name: 'the ferry\'s cabin', box: { x0: 384.3, x1: 415.7, y0: -0.5, y1: 3.4, z0: -5.7, z1: 5.7 },
    doors: [P(415.85, 0, 0), P(384.15, 0, 0), P(392, 0, -5.85), P(408, 0, -5.85), P(392, 0, 5.85), P(408, 0, 5.85)],
    in: P(414.5, 0, 0), out: P(417.5, 0, 0),
  },
  { gate: 'door5', cp: 7, name: 'the ticket booth', box: { x0: 396.3, x1: 403.7, y0: -0.5, y1: 3.2, z0: 366.3, z1: 371.7 }, doors: [P(400, 0, 366.15)], in: P(400, 0, 367.5), out: P(400, 0, 364.6) },
];
// Every gate, in the order the snapshot sends them (sim.js)
export const GATE_NAMES = [...new Set(['barriers', 'canalGate', 'subwayGate', 'train', 'stairwell', 'metro', 'metroDoors', 'labA', 'labB', 'lockIn', 'outA', 'outB', 'outC', 'outD', 'lockB', 'lockC', 'outE', 'outF', 'floorC', 'endA', 'endB', 'glass', 'floor', 'floorB', 'between', 'chemIn', 'chemOut', 'hallIn', 'pews', 'apse', ...ROOMS.map((r) => r.gate), ...STAND_GATES, 'plaza', 'leafA', 'leafB', 'leafC', 'leafD', 'tableB', 'tableC', 'tableD', ...DECK_GATES, HIVE_GATE])];

// Where hotdogs come from, by stage. A 'hole' spawn climbs up out of the
// ground or over a ledge (manholes, windows, the hull, the sea wall);
// 'walk' ones come out of the dark.
const S = (kind, x, y, z, spread = 1) => ({ kind, x, y, z, spread });
const MAN = MANHOLES.map((m) => S('hole', m.x, 0, m.z, 0.3));
export const NORTH_END = S('walk', 0, 0, -38, 3); // the block's far end
export const SPAWNS = {
  block: [
    ...MAN.slice(0, 3),
    S('walk', 17, 0, -6, 1.2), // the east alley, both ends
    S('walk', 17, 0, 16, 1.2),
    S('walk', -21, 0, 22, 1.2), // the west alley, both ends
    S('walk', -21, 0, -14, 1.2),
    NORTH_END,
    // the roof route: over the roofs' edges (nothing comes up inside
    // the walk-up, where you start: the Groom, Dec 22)
    { ...S('hole', -7.6, ROOF.w1, 40, 0.5), roof: 1 },
    { ...S('hole', -22.4, ROOF.w2, 28, 0.5), roof: 1 },
    { ...S('hole', -7.6, ROOF.w3, 15, 0.5), roof: 1 },
    { ...S('hole', -7.6, ROOF.w3, 6, 0.5), roof: 1 },
    { ...S('hole', -23.4, 12, 60, 0.5), roof: 1 },
  ],
  // Shub-Dogoth fight (director.js feed picks the ones that suit where
  // the boss and the Sauced are)
  franken: [
    S('walk', 0, 0, 36, 3), // the south end, by the cart guy's corner
    S('hole', 2, 0, 30, 0.3), // the manholes down the block
    S('hole', 1, 0, 12, 0.3),
    S('walk', 17, 0, 6, 1), // the alley
    S('hole', -1.5, 0, -20, 0.3), // and the arena's own manholes
    ...MAN.slice(6),
  ],
  canal: [
    ...MAN.slice(3, 6),
    S('walk', -38, 0, -74, 1), // the north alleys
    S('walk', -124, 0, -74, 1),
    S('walk', -138, 0, -30, 1), // the south alley
    S('walk', -196, 0, -52, 3), // the far end
    S('walk', -88, 0, -36, 3), // inside the market
    S('walk', 0, 0, -38, 2), // behind you, from the block
  ],
  subway: [
    S('walk', -212, TRACK_Y, -82, 1.5), // the tunnels
    S('walk', -136, TRACK_Y, -82, 1.5),
    S('walk', -163.5, 0, -57, 1.5), // down the stairs after you
    S('walk', -180, 0, -52, 3),
  ],
  ferry: [
    ...[372, 380, 390, 400, 410, 420, 428].flatMap((x) => [S('hole', x, 0, 9.4, 0.2), S('hole', x, 0, -9.4, 0.2)]),
    S('hole', 431.4, 0, 4, 0.2),
    S('hole', 431.4, 0, -4, 0.2),
  ],
  island: [
    ...[360, 380, 420, 440].map((x) => S('hole', x, 0, 250.6, 0.2)),
    ...[262, 290, 320, 345].flatMap((z) => [S('hole', 350.6, 0, z, 0.2), S('hole', 449.4, 0, z, 0.2)]),
  ],
};
SPAWNS.breaker = SPAWNS.block;
SPAWNS.hold = SPAWNS.subway;
SPAWNS.train = SPAWNS.subway;
SPAWNS.boss = SPAWNS.island;

// Health packs (+50, walk over one when hurt),
// on side routes and where you hold out
export const PICKUPS = [
  { x: -11, y: 0, z: -42.5 }, // the safe rooms
  { x: -164, y: 0, z: -37.5 },
  { x: 400, y: 0, z: 371 },
  { x: -21.6, y: 0, z: 6 }, // clear of the west alley fire escape
  { x: -96, y: 0, z: -36.8 }, // the market
  { x: -124, y: 0, z: -72 }, // a north alley
  { x: -192, y: SUBWAY_Y, z: -72 }, // the platform's far end
  { x: 400, y: 0, z: 2 }, // the ferry's cabin
  { x: 392, y: UP, z: 4.5 }, // the ferry's upper deck
  { x: 366, y: 0, z: 300 }, // the plaza
  { x: 434, y: 0, z: 300 },
  { x: 387, y: BAL, z: 300 }, // the balcony
  // Shub-Dogoth's arena (fight: only out during it, and out again each time it's sick)
  { x: -5, y: 0, z: -11, fight: 1 },
  { x: 5.5, y: 0, z: -19, fight: 1 },
  { x: 22, y: 0, z: -36, fight: 1 },
  { x: 25, y: 0, z: -17, fight: 1 },
  { x: 30, y: 0, z: -5, fight: 1 },
  { x: 37, y: 0, z: -30, fight: 1 },
];
// The training dummies (stacks of moving boxes), in the apartment
export const DUMMIES = [
  { x: -5, y: Y1, z: 48.6, label: 'JANDALS' },
  { x: -2.8, y: Y1, z: 48.2, label: 'MARMITE' },
  { x: -1.4, y: Y1, z: 48.6, label: 'DO NOT OPEN (GRACE)' },
  // (Dec 20: five more. They break at ten Franks' worth and come back: horde.js.
  // The way from the start spot (1.2, 55) to the front door (0, 44.15) stays clear.)
  { x: -5.2, y: Y1, z: 51.6, label: 'WEDDING SHOES' },
  { x: -3.4, y: Y1, z: 51.8, label: 'KITCHEN' },
  { x: -1.6, y: Y1, z: 51.6, label: 'BOOKS (HEAVY)' },
  { x: 2.7, y: Y1, z: 48.4, label: 'GUMBOOTS' },
  { x: 2.7, y: Y1, z: 50.8, label: 'VINYL' },
];
// Pathfinding regions (nav.js): the city, the ferry, the island
export const NAV_REGIONS = [
  { id: 'city', minX: -216, maxX: 46, minZ: -95, maxZ: 73 },
  { id: 'ferry', minX: 366, maxX: 434, minZ: -12, maxZ: 12 },
  { id: 'island', minX: 348, maxX: 452, minZ: 248, maxZ: 376 },
];

// The stages, in order: the HUD's objective, the section, and where
// hotdogs are kept (one outside these is dropped)
export const STAGES = {
  start: { objective: 'Meet the vendor for your wedding cake', bounds: [-8, 8, 44, 72], section: 0 },
  walkup: { objective: 'Everyone to the hotdog cart out front', bounds: [-36, 32, -44, 73], section: 0 },
  intro: { objective: 'The usual', bounds: [-36, 32, -44, 73], section: 0 },
  // (nothing's wrong yet; and then it is: spill.js)
  stroll: { objective: 'Push the cake up the block', bounds: [-36, 32, -44, 73], section: 0 },
  spill: { objective: '', bounds: [-36, 32, -44, 73], section: 1 },
  block: { objective: 'Push the cake up the block', bounds: [-36, 32, -44, 73], section: 1 },
  franken: { objective: `Beat ${HEAP}`, bounds: [-36, 46, -64, 73], section: 1 },
  // (the Groom, Dec 22: "For now, end the game after" the fight. The stages after this one are
  // still here, and ?cp=3 and up still start them; nothing leads on to them)
  // Shub-Dogoth's dead and the cake's in orbit: down to the train to the launch pad (the Groom, Dec 23)
  leave: { objective: 'Take the subway to the launch pad', bounds: [-36, 46, -64, 73], section: 1 },
  demo: { objective: '', bounds: [-36, 46, -64, 73], section: 1 },
  breaker: { objective: 'Get to the laundromat: the red door', bounds: [-36, 46, -44, 73], section: 1 },
  canal: { objective: 'Escort the cake along Canal Street', bounds: [-216, 24, -95, 0], section: 2 },
  subway: { objective: 'Get down to the platform', bounds: [-216, -120, -95, -40], section: 3 },
  hold: { objective: 'Hold the platform until the train comes', bounds: [-216, -120, -95, -40], section: 3 },
  train: { objective: 'Fight through the train to the cab. Hold E in the cab', bounds: [-216, -120, -95, -40], section: 3 },
  ferry: { objective: 'Defend the cake on deck', bounds: [360, 440, -14, 14], section: 4 },
  island: { objective: 'Push the cake to the fort', bounds: [346, 454, 246, 378], section: 5 },
  boss: { objective: 'Beat the Dog Father', bounds: [346, 454, 246, 378], section: 5 },
  done: { objective: 'Cake delivered to Grace', bounds: [346, 454, 246, 378], section: 5 },
  // after an objective: to the next safe room (its section and hotdogs are the last stage's)
  regroup: { objective: 'Get to the safe room: the red door', bounds: [-216, 32, -95, 46], section: 1 },
};
// level 2 (level2.js): its own map
STAGES.lab = { objective: 'Get the magnet', bounds: [-12, 30, -41, 8], section: 6 };
STAGES.ward = { objective: 'Get the magnet', bounds: [-12, 34, -190.3, 0], section: 6 };
STAGES.chem = { objective: 'Get the magnet', bounds: [-12, 34, -237.3, -178.3], section: 6 };
STAGES.bride = { objective: 'Get the magnet', bounds: [-12, 34, -362, -228.3], section: 6 };
STAGES.space = { objective: '', bounds: [-4, 4, -4, 4], section: 7 }; // level 3 (level3.js)
STAGES.leaps = { objective: 'Get to the far side of the station', bounds: [-4, 4, -4, 4], section: 7 }; // (leapsrun.js)
STAGES.ambush = { objective: '', bounds: DECK_BOUNDS, section: 7 }; // (ambush.js)
STAGES.nearly = { objective: '', bounds: DECK_BOUNDS, section: 7 }; // (between the two: level3.js NEAR)
STAGES.decks = { objective: STORY ? 'Bring the cake home' : '', bounds: DECK_BOUNDS, section: 7 }; // (decks.js)
STAGES.descent = { objective: '', bounds: HIVE_BOUNDS, section: 7 }; // level 4 (beehive.js): the way down,
STAGES.beehive = { objective: 'Get out of the Beehive', bounds: HIVE_BOUNDS, section: 7 }; // and the fight in there
export const STAGE_ORDER = ['start', 'walkup', 'intro', 'block', 'franken', 'leave', 'demo', 'breaker', 'regroup', 'canal', 'subway', 'hold', 'train', 'ferry', 'island', 'boss', 'done', 'stroll', 'spill'];
export const SECTION_NAMES = ['Moving day', 'The block', 'Canal Street', 'Canal St subway', 'Staten Island Ferry', 'Liberty Island', '', '']; // (the lab's: nothing to say that the objective doesn't)

// Everything solid
export const SOLID = BOXES;
setGeometry(BOXES, PITS);


// =============================================================================
// The random city (Jamal, Dec 23: "a branch of this level where the map is
// procedurally generated"). setMap(0) is the block above; setMap(n) builds
// city number n in its place, the same on every machine: three avenues and two
// or three cross streets, with alleys, yards, lots and covered passages
// through the blocks between them. The cake goes up one avenue and round at
// least one corner to Shub-Dogoth's arena, which keeps its shape but is
// anywhere, and either way round. The walk-up it all starts from is the same.
// Nothing past the fight is built. (Every number here is Claude's, NOT approved.)
// =============================================================================
CART.speed = CART_SPEED;
setRoute([{ x: 0, z: CART_RUN.z0 }, { x: 0, z: CART_RUN.z1 }]);
CART_RUN.len = ROUTE[0].len;
for (const at of TAXI_LANES) LANES.push({ ax: 'z', at, from: TAXI.z0, to: TAXI.z1, dir: 1, seg: 0 });

const LISTS = { BOXES, DECOR, PITS, GROUNDS, STANDS, CORNERS, BOTTLES, DEBRIS, MANHOLES, LANES, ROOF_WAVES, PICKUPS, block: SPAWNS.block, franken: SPAWNS.franken, lamps: CITY.lamps, arrows: CITY.arrows, fronts: CITY.fronts, streets: CITY.streets, ambush: CITY.ambush, subway: CITY.subway, LINE };
const THINGS = { CART_RUN, FRANKEN_START, NORTH_END, CART, at: CITY.at, cp2: CHECKPOINTS[2], cp9: CHECKPOINTS[9], region: NAV_REGIONS[0] };
const BLOCK_STAGES = ['start', 'walkup', 'intro', 'stroll', 'spill', 'block', 'franken', 'leave', 'demo', 'breaker'];
const FIXED = {
  lists: Object.fromEntries(Object.entries(LISTS).map(([k, l]) => [k, [...l]])),
  things: Object.fromEntries(Object.entries(THINGS).map(([k, o]) => [k, { ...o }])),
  bounds: Object.fromEntries(BLOCK_STAGES.map((k) => [k, STAGES[k].bounds])),
  room: { box: ROOMS[2].box, doors: ROOMS[2].doors, in: ROOMS[2].in, out: ROOMS[2].out },
  city: CITY.bounds,
};
const refill = (list, from) => {
  list.length = 0;
  for (const v of from) list.push(v);
};

export function setMap(seed = 0) {
  if (seed === MAP.seed) return;
  MAP.seed = seed;
  MAP.n++;
  for (const k in LISTS) refill(LISTS[k], FIXED.lists[k]);
  for (const k in THINGS) Object.assign(THINGS[k], FIXED.things[k]);
  for (const k of BLOCK_STAGES) STAGES[k].bounds = FIXED.bounds[k];
  Object.assign(ROOMS[2], FIXED.room);
  CITY.bounds = FIXED.city;
  setRoute([{ x: 0, z: CART_RUN.z0 }, { x: 0, z: CART_RUN.z1 }]);
  if (seed === LAB) growLab();
  else if (seed === STATION) growStation();
  else if (seed === BEEHIVE) growHive();
  else if (seed) growCity(seed);
  setGeometry(BOXES, PITS);
}

// Level 2: everything that's New York goes, and the lab's laid out in its place
function growLab() {
  for (const k in LISTS) LISTS[k].length = 0;
  Object.assign(NAV_REGIONS[0], { minX: -12, maxX: 31, minZ: -361, maxZ: 8 });
  layLab({ box, ground, pit, steps });
  layWalls(box);
  PICKUPS.push(...AID);
}

// Level 4's start: the Beehive, and the forecourt in front of it (beehive.js)
function growHive() {
  for (const k in LISTS) LISTS[k].length = 0;
  Object.assign(NAV_REGIONS[0], HIVE_NAV);
  layBeehive({ box });
}

// Level 3: the same again, and there's hardly any of it yet
function growStation() {
  for (const k in LISTS) LISTS[k].length = 0;
  Object.assign(NAV_REGIONS[0], DECK_NAV);
  layStation({ box, pit });
}

const HALF = 7; // m from the middle of a street to the buildings
const KERB = 4.5;
// Eight metres of rubbish on a sidewalk, end to end: [kind, m long, high, how it looks]
const RUBBISH = [
  [['car', 4.4, 1.45, { look: 'car' }], ['trash', 1.4, 0.8], ['dumpster', 2, 1.3]],
  [['couch', 1, 0.85, { style: 1 }], ['mbox', 1, 1], ['bed', 2.2, 0.7], ['crates', 1.4, 1.2], ['trash', 2, 0.9]],
  [['crates', 1.4, 1.1], ['car', 4.4, 1.45, { look: 'van' }], ['trash', 2, 0.9]],
  [['dumpster', 2, 1.3], ['trash', 1.4, 0.8], ['car', 4.4, 1.45, { look: 'sedan' }]],
];

// The Canal Street station, under the end of the arena's street, behind the
// tentacles: stairs down off the sidewalk, one platform, and the train waiting
// at it (gates 'metro' and, shut, 'metroDoors'). In the arena's own terms, like
// everything there: x 0 the middle of the street, and it may be the other way round.
export const METRO = {
  stairs: { x0: 3.7, x1: 6.9, z0: -58, z1: -48 }, // down from z1 to z0
  y: SUBWAY_Y,
  hall: { x0: -40, x1: 40, z0: -74, z1: -58 },
  platform: { x0: -20, x1: 20, z0: -66 },
  train: { x0: -18, x1: 18, z0: -69.4, z1: -66 },
  doors: [-13, -6.5, 0, 6.5, 13], // (their middles)
  door: 1.9, // m wide
  board: 20, // s it waits for the rest, from the first of you aboard
  pull: 1.5, // m/s² it pulls out at
  gone: 5.6, // s after the doors shut: it's out of the station, and dark
};
// (x, z) in the arena's own terms, in this city
export const metroSpot = (x, z) => {
  const { ax, az, m } = CITY.subway[0];
  return { x: ax + m * x, z: az + z };
};
export const aboard = (p) => {
  const c = CITY.subway[0];
  if (!c) return false;
  const [x, z] = [(p.x - c.ax) * c.m, p.z - c.az];
  const T = METRO.train;
  return p.y < -4 && x > T.x0 && x < T.x1 && z > T.z0 && z < T.z1 - 0.15;
};
function metro(abox, aground, apit) {
  const { stairs: G, hall: H, platform: P, train: R, doors, door, y } = METRO;
  // the stairs: 15 of them, walls either side, and a railing round the hole
  apit(G.x0, G.x1, G.z0, G.z1, TRACK_Y);
  apit(H.x0, H.x1, H.z0, H.z1, TRACK_Y);
  for (let k = 1; k <= 15; k++) abox('stair', G.x0, G.x1, TRACK_Y, -0.4 * k, G.z1 - (10 * k) / 15, G.z1 - (10 * (k - 1)) / 15);
  for (const x of [G.x0 - 0.2, G.x1]) abox('tile', x, x + 0.2, TRACK_Y, 0, G.z0, G.z1, { under: true });
  for (const x of [G.x0 - 0.12, G.x1]) abox('metrorail', x, x + 0.12, 0, 1.1, G.z0, G.z1);
  abox('metrorail', G.x0 - 0.12, G.x1 + 0.12, 0, 1.1, G.z0 - 0.12, G.z0);
  // the hall: its roof's what the street stands on (`under`: there's a floor drawn on top of it, so it's
  // drawn short of that, or the two flicker through each other: scenery.js)
  abox('ceiling', H.x0, H.x1, -2.2, 0, H.z0, H.z1, { under: true });
  abox('tile', H.x0, G.x0, TRACK_Y, -2.2, H.z1, H.z1 + 0.3);
  abox('tile', G.x1, H.x1, TRACK_Y, -2.2, H.z1, H.z1 + 0.3);
  abox('tile', H.x0, H.x1, TRACK_Y, -2.2, H.z0 - 0.3, H.z0);
  for (const [x0, x1] of [[H.x0 - 0.3, H.x0], [H.x1, H.x1 + 0.3]]) abox('mouth', x0, x1, TRACK_Y, -2.2, H.z0, H.z1);
  for (const [x0, x1] of [[H.x0, P.x0], [P.x1, H.x1]]) abox('tile', x0, x1, TRACK_Y, -2.2, P.z0, H.z1);
  abox('platform', P.x0, P.x1, TRACK_Y, y, P.z0, H.z1, { under: true });
  for (const x of [-16.2, -9.7, -3.2, 3.2, 9.7, 16.2]) abox('pillar', x - 0.2, x + 0.2, y, -2.2, P.z0 + 1.5, P.z0 + 1.9);
  for (const [x0, x1] of [[P.x0, R.x0], [R.x1, P.x1]]) abox('metrorail', x0, x1, y, y + 1.1, P.z0, P.z0 + 0.12); // (nobody falls on the tracks past its ends)
  for (const x of [-12, -4]) abox('bench', x - 1.5, x + 1.5, y, y + 0.5, H.z1 - 0.8, H.z1 - 0.2);
  aground('tile', P.x0, P.x1, P.z0, H.z1, y);
  aground('track', H.x0, H.x1, H.z0, P.z0, TRACK_Y);
  // the train: a floor level with the platform, a door every 6.5 m, and windows
  // between them you can see (and be seen) through
  const T = { gate: 'metro' };
  const top = y + 2.6;
  abox('trainfloor', R.x0, R.x1, TRACK_Y + 0.25, y, R.z0, R.z1, T);
  abox('metrocar', R.x0, R.x1, top, top + 0.25, R.z0, R.z1, T);
  for (const [x0, x1] of [[R.x0, R.x0 + 0.2], [R.x1 - 0.2, R.x1]]) abox('metrocar', x0, x1, y, top, R.z0, R.z1, T);
  const side = (z0, z1, gaps) => {
    let x = R.x0 + 0.2;
    for (const c of [...gaps, null]) {
      const to = c === null ? R.x1 - 0.2 : c - door / 2;
      abox('metrocar', x, to, y, y + 1.05, z0, z1, T);
      abox('metrocar', x, to, y + 2.05, top, z0, z1, T);
      for (let p = x; p < to - 0.1; p += (to - x - 0.15) / 2) abox('metrocar', p, p + 0.15, y + 1.05, y + 2.05, z0, z1, T);
      if (c === null) break;
      abox('metrocar', c - door / 2, c + door / 2, y + 2.15, top, z0, z1, T);
      x = c + door / 2;
    }
  };
  side(R.z1 - 0.15, R.z1, doors);
  side(R.z0, R.z0 + 0.15, []);
  for (const c of doors) abox('traindoor', c - door / 2, c + door / 2, y, y + 2.15, R.z1 - 0.12, R.z1 - 0.04, { gate: 'metroDoors' });
  for (let n = 0; n < doors.length - 1; n++) abox('seat', doors[n] + 1.3, doors[n + 1] - 1.3, y, y + 0.45, R.z0 + 0.15, R.z0 + 0.65, T);
  abox('trainlight', R.x0 + 0.5, R.x1 - 0.5, top - 0.04, top, -68.2, -67.4, T);
}

function growCity(seed) {
  // (a small seeded random, the same everywhere: whole numbers, so no two machines round it differently)
  let a = Math.imul(seed, 0x9e3779b1) >>> 0;
  const rnd = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (lo, hi) => lo + Math.floor(rnd() * (hi - lo + 1));
  const pick = (list) => list[Math.floor(rnd() * list.length)];

  // --- the plan: avenues (x), cross streets (z), and the cake's way through ---
  let xs;
  let zs;
  let turns; // the avenue it's on after each cross street
  let start;
  let az; // the arena's own z 0
  let points;
  for (;;) {
    start = int(0, 2);
    const [g1, g2] = [int(32, 38), int(32, 38)];
    xs = [0, g1, g1 + g2].map((x) => x - [0, g1, g1 + g2][start]);
    zs = [BLOCK_CART.z - int(22, 25)];
    zs = [Math.round(zs[0])];
    for (let n = int(1, 2); n > 0; n--) zs.push(zs[zs.length - 1] - int(28, 33));
    turns = [];
    let at = start;
    for (let n = 0; n < zs.length; n++) {
      at = Math.max(0, Math.min(2, at + pick([-1, 0, 1])));
      turns.push(at);
    }
    az = zs[zs.length - 1] - 4 - int(8, 14);
    points = [{ x: 0, z: CART_RUN.z0 }];
    let on = start;
    turns.forEach((to, n) => {
      if (to === on) return;
      points.push({ x: xs[on], z: zs[n] }, { x: xs[to], z: zs[n] });
      on = to;
    });
    points.push({ x: xs[on], z: az - 28 });
    // (corner to corner, no doubling on the spot, and neither a stroll nor an odyssey)
    const len = points.slice(1).reduce((s, p, n) => s + Math.abs(p.x - points[n].x) + Math.abs(p.z - points[n].z), 0);
    if (points.length > 2 && len >= 115 && len <= 165) break;
  }
  const last = turns[turns.length - 1];
  const ax = xs[last];
  const m = rnd() < 0.5 ? -1 : 1; // which way round the arena is
  const len = setRoute(points);
  Object.assign(CART_RUN, { x1: ax, z1: az - 28, len });
  Object.assign(FRANKEN_START, { x: ax, z: az - 28 });
  Object.assign(CITY.at, { x: ax, z: az });
  CART.speed = 1.9;

  // Keep the walk-up and what's out front, and start the rest again
  refill(BOXES, [...BOXES.slice(0, WALKUP[0]), ...FIXED.lists.BOXES.filter((b) => b.gate === 'barriers')]);
  refill(GROUNDS, GROUNDS.slice(0, WALKUP[2]));
  for (const l of [DECOR, PITS, DEBRIS, ROOF_WAVES, MANHOLES, LANES, SPAWNS.block, SPAWNS.franken, STANDS]) l.length = 0;

  const stub = [int(9, 12), int(9, 12)]; // how far the cross streets run on past the outer avenues
  const X0 = xs[0] - HALF - stub[0];
  const X1 = xs[2] + HALF + stub[1];
  const S = 44; // the south side, the walk-up's front
  const N = az - 3; // where the arena starts
  const zN = zs[zs.length - 1];

  // Some streets the cake doesn't use are built over between two corners, so
  // it's not all one tidy grid (never so that it's further round to any corner)
  const used = { x: new Set(ROUTE.filter((g) => !g.dx).map((g) => xs.indexOf(g.x))), z: new Set(ROUTE.filter((g) => g.dx).map((g) => zs.indexOf(g.z))) };
  const links = [];
  zs.forEach((z, j) => {
    for (let i = 0; i < 2; i++) links.push({ a: `${i},${j}`, b: `${i + 1},${j}`, open: true, can: !used.z.has(j), r: [xs[i] + HALF, xs[i + 1] - HALF, z - HALF, z + HALF] });
  });
  xs.forEach((x, i) => {
    for (let j = 1; j < zs.length; j++) links.push({ a: `${i},${j - 1}`, b: `${i},${j}`, open: true, can: !used.x.has(i), r: [x - HALF, x + HALF, zs[j] + HALF, zs[j - 1] - HALF] });
  });
  // (how many streets each corner is from one the cake goes through)
  const passed = new Set();
  let on = start;
  turns.forEach((to, j) => {
    for (let i = Math.min(on, to); i <= Math.max(on, to); i++) passed.add(`${i},${j}`);
    on = to;
  });
  const away = () => {
    const far = new Map([...passed].map((k) => [k, 0]));
    for (let n = 1; n < 6; n++) for (const l of links) for (const [p, q] of [[l.a, l.b], [l.b, l.a]]) if (l.open && far.get(p) === n - 1 && !far.has(q)) far.set(q, n);
    return [...far.values()].reduce((a, b) => a + b, 99 * (3 * zs.length - far.size));
  };
  const was = away();
  for (const l of links) {
    if (!l.can || rnd() > 0.7) continue;
    l.open = false;
    if (away() > was) l.open = true;
  }
  const shut = links.filter((l) => !l.open).map((l) => l.r);

  // --- streets ---
  const inX = (x, half) => xs.some((c) => Math.abs(x - c) < half);
  const inZ = (z, half) => zs.some((c) => Math.abs(z - c) < half);
  const cutsX = [X0, ...xs.flatMap((c) => [c - HALF, c - KERB, c + KERB, c + HALF]), X1];
  const cutsZ = [N, ...[...zs].reverse().flatMap((c) => [c - HALF, c - KERB, c + KERB, c + HALF]), S];
  for (let i = 1; i < cutsX.length; i++) {
    for (let j = 1; j < cutsZ.length; j++) {
      const [x0, x1, z0, z1] = [cutsX[i - 1], cutsX[i], cutsZ[j - 1], cutsZ[j]];
      const [x, z] = [(x0 + x1) / 2, (z0 + z1) / 2];
      const walk = !inX(x, KERB) && !inZ(z, KERB) && (inX(x, HALF) || inZ(z, HALF));
      if (shut.some((q) => x > q[0] && x < q[1] && z > q[2] && z < q[3])) continue;
      ground(walk ? 'sidewalk' : 'asphalt', x0, x1, z0, z1);
    }
  }
  const inStreet = (x, z) => {
    if (Math.abs(x - ax) < HALF && z <= N && z > az - 60) return true;
    if (shut.some((q) => x > q[0] && x < q[1] && z > q[2] && z < q[3])) return false;
    return x > X0 && x < X1 && ((z < S && z > N && inX(x, HALF)) || inZ(z, HALF));
  };
  // where a street stops: the black mouth of an underpass, which cabs and hotdogs come out of
  const mouths = [];
  const mouth = (axis, c, at, out) => {
    // (axis: the way the street runs; c: its middle; at: where it stops; out: +1 or -1 along it)
    const [p0, p1] = out > 0 ? [at, at + 1.5] : [at - 1.5, at];
    const put = (kind, w0, w1, y0, y1, d = 0, extra = {}) => (axis === 'x' ? box(kind, p0 + (out > 0 ? d : 0), p1 - (out < 0 ? d : 0), y0, y1, c + w0, c + w1, extra) : box(kind, c + w0, c + w1, y0, y1, p0 + (out > 0 ? d : 0), p1 - (out < 0 ? d : 0), extra));
    put('stone', -HALF, -KERB, 0, 4.2);
    put('stone', KERB, HALF, 0, 4.2);
    put('mouth', -KERB, KERB, 0, 4.2, 0.6);
    put('building', -HALF, HALF, 4.2, 13 + rnd() * 6, 0, { style: int(0, 2) });
    const q = axis === 'x' ? { x: at - out * 1.2, z: c } : { x: c, z: at - out * 1.2 };
    mouths.push(q);
    CITY.lamps.push([axis === 'x' ? at - out * 0.4 : c + 5.6, 4.4, axis === 'x' ? c + 5.6 : at - out * 0.4, 1]);
  };
  for (const z of zs) {
    mouth('x', z, X0, -1);
    mouth('x', z, X1, 1);
  }
  xs.forEach((x, n) => {
    if (n !== start) mouth('z', x, S, 1);
    if (n !== last) mouth('z', x, N + 3, -1);
  });

  // --- blocks ---
  const lots = (x0, x1, z0, z1, extra = {}) => {
    // fronts 6 to 11 m wide, side by side along the longer way
    const wide = x1 - x0 >= z1 - z0;
    let [p, end] = wide ? [x0, x1] : [z0, z1];
    while (p < end - 0.01) {
      let q = Math.min(end, p + int(6, 11));
      if (end - q < 5) q = end;
      const h = pick([10, 12, 14, 17, 20, 24]) + int(0, 2);
      box('building', wide ? p : x0, wide ? q : x1, extra.y0 ?? 0, h, wide ? z0 : p, wide ? z1 : q, { style: int(0, 2) });
      p = q;
    }
  };
  const nooks = []; // quiet places off the street: hotdogs come out of them, champagne waits in them
  const corner = (x, z) => MANHOLES.push({ x, z });
  const block = (x0, x1, z0, z1) => {
    const [w, d] = [x1 - x0, z1 - z0];
    const [cx, cz] = [(x0 + x1) / 2, (z0 + z1) / 2];
    // (an alley needs a street at one end of it at least)
    const [north, south, west0, east] = [inStreet(cx, z0 - 1), inStreet(cx, z1 + 1), inStreet(x0 - 1, cz), inStreet(x1 + 1, cz)];
    const kind = pick(north && west0 && east ? ['alley', 'alley', 'passage', 'yard', 'lot', 'cross', 'solid', 'square', 'market'] : ['alley', 'passage', 'lot', 'solid', 'square', 'market']);
    const bin = (x, z) => (rnd() < 0.5 ? box('dumpster', x - 0.8, x + 0.8, 0, 1.3, z - 1, z + 1) : box('trash', x - 0.7, x + 0.7, 0, 0.8, z - 0.9, z + 0.9));
    if (kind === 'solid') return lots(x0, x1, z0, z1);
    if (kind === 'alley' || kind === 'passage') {
      // straight through, one way or the other; a passage has rooms over it
      const upright = north || south ? !(west0 || east) || w >= d || rnd() < 0.6 : false;
      if (!upright && !(west0 || east)) return lots(x0, x1, z0, z1);
      if (upright) {
        const p = Math.round(cx + (rnd() - 0.5) * (w - 14));
        lots(x0, p - 2, z0, z1);
        lots(p + 2, x1, z0, z1);
        if (kind === 'passage') box('building', p - 2, p + 2, 3.3, 11, z0 + 1, z1 - 1, { style: int(0, 2) });
        bin(p - 1.1, cz + (rnd() - 0.5) * 4);
        nooks.push({ x: p + 0.8, z: cz });
      } else {
        const p = Math.round(cz + (rnd() - 0.5) * (d - 14));
        lots(x0, x1, z0, p - 2);
        lots(x0, x1, p + 2, z1);
        if (kind === 'passage') box('building', x0 + 1, x1 - 1, 3.3, 11, p - 2, p + 2, { style: int(0, 2) });
        nooks.push({ x: cx, z: p });
      }
      return;
    }
    if (kind === 'cross') {
      // two alleys that meet in the middle
      const [p, q] = [Math.round(cx), Math.round(cz)];
      for (const [a0, a1] of [[x0, p - 2], [p + 2, x1]]) for (const [b0, b1] of [[z0, q - 2], [q + 2, z1]]) lots(a0, a1, b0, b1);
      corner(p, q);
      nooks.push({ x: p, z: q + 1 });
      return;
    }
    if (kind === 'square' || kind === 'market') {
      // open all round: a square with planters and benches, or rows of stalls
      if (kind === 'square') {
        for (const [p, q] of [[x0 + 4, z0 + 3.5], [x1 - 4, z0 + 3.5], [x0 + 4, z1 - 3.5], [x1 - 4, z1 - 3.5]]) box('planter', p - 1.5, p + 1.5, 0, 1, q - 1.5, q + 1.5);
        for (const q of [z0 + 3.5, z1 - 3.5]) box('bench', cx - 1.5, cx + 1.5, 0, 0.5, q - 0.3, q + 0.3);
        corner(cx, cz);
      } else {
        for (let q = z0 + 2.5; q < z1 - 1.5; q += 4) for (let p = x0 + 3; p < x1 - 2; p += 4.6) if (rnd() < 0.75) box('stall', p - 1.6, p + 1.6, 0, 1.2, q - 0.7, q + 0.7, { style: int(0, 1) });
      }
      ground('concrete', x0, x1, z0, z1, 0.002);
      CITY.lamps.push([cx, 5.1, kind === 'square' ? cz + 1.4 : z0 + 4.5, rnd() < 0.3 ? 2 : 1]);
      nooks.push({ x: cx + 2.6, z: kind === 'square' ? cz : z0 + 4.5 });
      return;
    }
    if (kind === 'yard') {
      // a yard inside, with a way in on two sides
      const [p0, p1, q0, q1] = [x0 + 5, x1 - 5, z0 + 5, z1 - 5];
      const [p, q] = [Math.round(cx) - 2, Math.round(cz) - 2];
      lots(x0, p, z0, q0);
      lots(p + 4, x1, z0, q0);
      lots(x0, p0, q0, q1);
      const west = rnd() < 0.5;
      if (west) lots(x0, x1, q1, z1);
      else {
        lots(x0, p, q1, z1);
        lots(p + 4, x1, q1, z1);
      }
      if (west && q1 - q0 > 5) {
        box('building', p1, x1, 0, 13, q0, q, { style: 1 });
        box('building', p1, x1, 0, 13, q + 4, q1, { style: 1 });
      } else lots(p1, x1, q0, q1);
      bin(p0 + 1.2, q0 + 1.3);
      nooks.push({ x: (p0 + p1) / 2 + 1, z: (q0 + q1) / 2 });
      return;
    }
    // a parking lot: open to the street on three sides, a building at its back
    const back = rnd() < 0.5;
    const at = Math.round(d * 0.4);
    if (back) lots(x0, x1, z0, z0 + at);
    else lots(x0, x1, z1 - at, z1);
    const [q0, q1] = back ? [z0 + at, z1] : [z0, z1 - at];
    for (let x = x0 + 2.4; x < x1 - 3; x += 4.6) {
      if (rnd() < 0.3) continue;
      const z = back ? q0 + 0.6 : q1 - 5;
      box('car', x - 0.95, x + 0.95, 0, 1.45, z, z + 4.4, { style: 0, look: pick(['car', 'van', 'sedan', 'taxi']) });
      CITY.ambush.push({ x, y: 1.45, z: z + 2.2 });
    }
    corner(cx, back ? q1 - 1.5 : q0 + 1.5);
    nooks.push({ x: x1 - 1.2, z: (q0 + q1) / 2 });
  };
  const bandsX = [[X0, xs[0] - HALF], [xs[0] + HALF, xs[1] - HALF], [xs[1] + HALF, xs[2] - HALF], [xs[2] + HALF, X1]];
  const rows = [[zs[0] + HALF, S]];
  for (let n = 1; n < zs.length; n++) rows.push([zs[n] + HALF, zs[n - 1] - HALF]);
  bandsX.forEach(([x0, x1], i) => {
    for (const [z0, z1] of rows) i === 0 || i === 3 ? lots(x0, x1, z0, z1) : block(x0, x1, z0, z1);
    // (the strip south of the arena: just buildings)
    lots(x0, x1, N, zN - HALF);
  });
  for (const [x0, x1, z0, z1] of shut) lots(x0, x1, z0, z1);
  // behind it all: buildings either side of the walk-up's, and past the ends of the streets
  if (X0 < -24) lots(X0 - 8, -24, S + 1.5, S + 12);
  if (X1 > 24) lots(24, X1 + 8, S + 1.5, S + 12);
  for (const [x0, x1] of [[X0 - 9, X0 - 1.5], [X1 + 1.5, X1 + 9]]) lots(x0, x1, N, S + 1.5);

  // --- the arena, moved here and maybe turned round ---
  const flip = (b) => {
    const [p, q] = [ax + m * b.min.x, ax + m * b.max.x];
    const out = { ...b, min: { ...b.min, x: Math.min(p, q), z: b.min.z + az }, max: { ...b.max, x: Math.max(p, q), z: b.max.z + az } };
    if (b.sign) out.face = (Math.abs(b.max.x) < Math.abs(b.min.x) ? 1 : -1) * m;
    BOXES.push(out);
  };
  const L = FIXED.lists;
  const abox = (kind, x0, x1, y0, y1, z0, z1, extra = {}) => flip({ kind, min: { x: x0, y: y0, z: z0 }, max: { x: x1, y: y1, z: z1 }, ...extra });
  const aground = (mat, x0, x1, z0, z1, y = 0) => ground(mat, Math.min(ax + m * x0, ax + m * x1), Math.max(ax + m * x0, ax + m * x1), z0 + az, z1 + az, y);
  for (const b of L.BOXES.slice(ARENA0, ARENA1)) flip(b);
  for (const b of L.BOXES.slice(LAUNDRY0, LAUNDRY1)) flip(b);
  for (const b of L.BOXES.filter((b) => b.gate === 'canalGate')) flip(b);
  // (round the subway's stairs)
  const G = METRO.stairs;
  aground('asphalt', -4.5, G.x0, -60, -3);
  aground('asphalt', G.x0, 4.5, -60, G.z0);
  aground('asphalt', G.x0, 4.5, G.z1, -3);
  aground('sidewalk', -7, -4.5, -60, -3);
  aground('sidewalk', G.x1, 7, -60, -3);
  aground('sidewalk', 4.5, G.x1, -60, G.z0);
  aground('sidewalk', 4.5, G.x1, G.z1, -3);
  aground('asphalt', 7, 39, -44, -3);
  aground('shopfloor', -14.7, -7.3, -43.7, -36.3, 0.001);
  abox('shopfront', -19, -7, 0, 3.6, -12, -3);
  abox('building', -19, -7, 3.6, 13, -12, -3, { style: 0, sign: 'tattoo' });
  abox('building', -23, -7, 0, 17, -21, -12, { style: 0 });
  abox('building', -23, -7, 0, 12, -29, -21, { style: 1 });
  abox('building', -23, -7, 0, 20, -36, -29, { style: 2 });
  abox('building', -23, -7, 0, 15, -60, -44, { style: 1 });
  abox('building', 7, 23, 0, 16, -60, -44, { style: 2 });
  abox('building', -23, 23, 0, 11, -68, -60, { style: 0 });
  abox('mouth', -4.5, 4.5, 0, 4.2, -60, -59.8);
  metro(abox, aground, (x0, x1, z0, z1, y) => pit(Math.min(ax + m * x0, ax + m * x1), Math.max(ax + m * x0, ax + m * x1), z0 + az, z1 + az, y));
  const move = (o) => ({ ...o, x: ax + m * o.x, z: az + o.z });
  refill(CORNERS, L.CORNERS.map(move));
  refill(BOTTLES, L.BOTTLES.map(move));
  Object.assign(ROOMS[2], {
    box: { ...FIXED.room.box, x0: Math.min(ax + m * -14.7, ax + m * -7.3), x1: Math.max(ax + m * -14.7, ax + m * -7.3), z0: az - 43.7, z1: az - 36.3 },
    doors: FIXED.room.doors.map(move), in: move(FIXED.room.in), out: move(FIXED.room.out),
  });
  Object.assign(CHECKPOINTS[2], move(FIXED.things.cp2));
  Object.assign(CHECKPOINTS[9], { x: ax - 0.7 * m, z: az - 19 });

  // --- rubbish along the cake's way: one sidewalk, then the other ---
  const heapAt = (g, side, u0, u1, h, kind, extra) => {
    const [p, q] = [outSeg(g, u0, side * 4.25), outSeg(g, u1, side * 6.15)];
    return box(kind, Math.min(p.x, q.x), Math.max(p.x, q.x), 0, h, Math.min(p.z, q.z), Math.max(p.z, q.z), extra);
  };
  let side = rnd() < 0.5 ? -1 : 1;
  const way = ROUTE.map((g, n) => {
    const heaps = [];
    const end = n === ROUTE.length - 1 ? g.len - 25 : g.len - 9;
    for (let u = n ? 9 : 3.5; u + 8 <= end; u += 11 + rnd() * 2) {
      heaps.push({ side, u0: u, u1: u + 8 });
      let p = u;
      for (const [kind, long, h, extra] of pick(RUBBISH)) {
        heapAt(g, side, p, p + long, h, kind, extra);
        if (kind === 'car' || kind === 'dumpster') CITY.ambush.push({ ...outSeg(g, p + long / 2, side * 5.2), y: h });
        p += long;
      }
      const [q0, q1] = [outSeg(g, u, side * 5), outSeg(g, u + 8, side * 5)];
      DEBRIS.push({ x0: Math.min(q0.x, q1.x), x1: Math.max(q0.x, q1.x), z0: Math.min(q0.z, q1.z), z1: Math.max(q0.z, q1.z) });
      side = -side;
    }
    // (the arena's own parked cars are along one side of its avenue)
    if (n === ROUTE.length - 1) heaps.push({ side: m, u0: g.len - 19, u1: g.len - 13 });
    return heaps;
  });
  // the clear way through it, for bots: along the free sidewalk, over the road between
  LINE.push({ x: BLOCK_CART.x, z: CART_RUN.z0 - 0.5 });
  let v = -3.2;
  ROUTE.forEach((g, n) => {
    const go = (u, w) => LINE.push(outSeg(g, u, w));
    let u = inSeg(g, LINE[LINE.length - 1].x, LINE[LINE.length - 1].z).u;
    way[n].forEach((h, k) => {
      const to = -5 * h.side;
      if (v !== to) {
        // (over the road in the gap before it, its pusher clear of the last)
        const from = k ? way[n][k - 1].u1 + 2.05 : u;
        u = Math.max(from, u);
        go(u, v);
        go(u, to);
        v = to;
      }
    });
    if (n === ROUTE.length - 1) return go(g.len, v);
    // round the corner: on till it's on the sidewalk it wants in the next street
    const next = ROUTE[n + 1];
    const right = g.dx * next.dz - g.dz * next.dx > 0 ? 1 : -1;
    const first = way[n + 1][0];
    const want = first ? -5 * first.side : 5 * right;
    go(g.len - right * want, v);
    v = want;
  });

  // --- the sauce stands ---
  for (let k = 0; k < 10; k++) {
    let at = (len * (k + 1)) / 10;
    // (clear of the corners)
    for (const g of ROUTE) if (g.s && Math.abs(at - g.s) < 9) at = at < g.s ? g.s - 9 : g.s + 9;
    if (k && at < STANDS[k - 1].s + 3.8) at = STANDS[k - 1].s + 3.8;
    const p = k === 9 ? { ...routeAt(len), at: len } : routeAt(at);
    STANDS.push({ k, s: k === 9 ? len : at, x: p.x, z: p.z });
    const g = ROUTE[p.seg];
    const u = (k === 9 ? len : at) - g.s;
    const put = (kind, u0, u1, v0, v1, y0, y1) => {
      const [p0, p1] = [outSeg(g, u0, v0), outSeg(g, u1, v1)];
      box(kind, Math.min(p0.x, p1.x), Math.max(p0.x, p1.x), y0, y1, Math.min(p0.z, p1.z), Math.max(p0.z, p1.z), { gate: 'stand' + k });
    };
    for (const w of [-6.6, 6.3]) for (const d of [-1.6, 1.3]) put('standpost', u + d, u + d + 0.3, w, w + 0.3, 0, 3);
    put('standroof', u - 1.8, u + 1.8, -6.9, 6.9, 3, 3.25);
  }

  // --- cabs: down each street of the cake's way, out of the dark at its end ---
  ROUTE.forEach((g, n) => {
    const vert = !g.dx;
    const c = vert ? g.x : g.z;
    const dir = vert ? 1 : pick([-1, 1]);
    const south = c === 0 ? 37 : S + 26;
    const [lo, hi] = vert ? [n === ROUTE.length - 1 ? az - 86 : N - 24, south] : [X0 - 28, X1 + 28];
    for (const off of TAXI_LANES) LANES.push({ ax: vert ? 'z' : 'x', at: c + off, from: dir > 0 ? lo : hi, to: dir > 0 ? hi : lo, dir, seg: n });
  });

  // --- where hotdogs come from ---
  const S1 = (kind, x, z, spread) => ({ kind, x, y: 0, z, spread });
  refill(MANHOLES, [{ x: 2, z: 30 }, { x: -1.5, z: zs[0] + 3 }, { x: 1, z: zs[0] - 4 }, ...MANHOLES, ...L.MANHOLES.slice(6).map(move), move({ x: -1.5, z: -20 })]);
  for (let at = 34; at < len - 30; at += 15 + rnd() * 6) {
    const p = routeAt(at, (rnd() - 0.5) * 5);
    if (MANHOLES.every((q) => Math.hypot(q.x - p.x, q.z - p.z) > 8)) MANHOLES.push({ x: p.x, z: p.z });
  }
  // (no hole under a wreck)
  refill(MANHOLES, MANHOLES.filter((q) => !BOXES.some((b) => !b.gate && b.min.y < 1 && b.max.y > 0 && q.x > b.min.x - 0.7 && q.x < b.max.x + 0.7 && q.z > b.min.z - 0.7 && q.z < b.max.z + 0.7)));
  const inside = (q) => (q.x - ax) * m > 7 && q.z < az - 3; // (the arena's boarded up till the fight)
  for (const q of MANHOLES) if (!inside(q)) SPAWNS.block.push(S1('hole', q.x, q.z, 0.3));
  for (const q of MANHOLES.slice(1)) if (!inside(q) && q.z > az - 12 && segAt(q.x, q.z) >= 0) CITY.ambush.push({ x: q.x, y: 0, z: q.z });
  for (const q of mouths) SPAWNS.block.push(S1('walk', q.x, q.z, 1));
  for (const q of nooks) SPAWNS.block.push(S1('walk', q.x, q.z, 0.8));
  const far = [...mouths, ...nooks].map((q) => ({ q, d: Math.abs(Math.hypot(q.x, q.z - 40) - 45) })).sort((p, q) => p.d - q.d)[0].q;
  Object.assign(NORTH_END, S1('walk', far.x, far.z, 1));
  // the fight's: the manholes in and round the arena, and the avenue behind the team
  for (const q of MANHOLES) if (Math.hypot(q.x - ax - m * 16, q.z - az + 20) < 34) SPAWNS.franken.push(S1('hole', q.x, q.z, 0.3));
  SPAWNS.franken.push(S1('walk', ax, zN, 3));

  // --- champagne ---
  const kept = L.PICKUPS.slice(0, 1).map((p) => ({ ...p, ...move(p) }));
  refill(PICKUPS, [...kept, ...L.PICKUPS.filter((p) => p.fight).map(move)]);
  for (const q of nooks) if (rnd() < 0.6) PICKUPS.push({ x: q.x, y: 0, z: q.z });

  // --- lamps (some of them have had it), and arrow boards at the corners ---
  for (let at = 6; at < len; at += 13) {
    const w = Math.round(at / 13) % 2 ? 6.35 : -6.35;
    const p = routeAt(at, w);
    if (ROUTE.some((g) => g.s && Math.abs(g.s - at) < 7)) continue;
    CITY.lamps.push([p.x, 5.1, p.z, rnd() < 0.22 ? 2 : rnd() < 0.18 ? 0 : 1]); // (1 lit, 2 failing, 0 dead)
  }
  for (const q of nooks) if (rnd() < 0.45) CITY.lamps.push([q.x, 3.2, q.z, rnd() < 0.5 ? 2 : 1]);
  for (const [x, y, z] of [[6.2, 5.1, -42.6], [6.2, 5.1, -4], [37.8, 5.1, -30], [37.8, 5.1, -14], [23, 5.1, -19], [23, 5.1, -43]]) CITY.lamps.push([ax + m * x, y, az + z, 1]);
  ROUTE.forEach((g, n) => {
    if (!n) return;
    const was = ROUTE[n - 1];
    const p = outSeg(was, was.len + 6.2, 0);
    CITY.arrows.push({ x: p.x, z: p.z, yaw: headOf(was) + Math.PI, right: was.dx * g.dz - was.dz * g.dx > 0 ? 1 : -1 });
  });

  // --- shop fronts: each side of a building that's on a street ---
  for (const b of BOXES) {
    if (b.kind !== 'building' || b.max.z > S + 12 || BOXES.indexOf(b) < WALKUP[0]) continue;
    const [cx, cz] = [(b.min.x + b.max.x) / 2, (b.min.z + b.max.z) / 2];
    for (const [axis, at, out, c0, c1] of [['x', b.max.x, 1, b.min.z, b.max.z], ['x', b.min.x, -1, b.min.z, b.max.z], ['z', b.max.z, 1, b.min.x, b.max.x], ['z', b.min.z, -1, b.min.x, b.max.x]]) {
      const [x, z] = axis === 'x' ? [at + out * 0.6, cz] : [cx, at + out * 0.6];
      if (c1 - c0 > 3.5 && inStreet(x, z)) CITY.fronts.push({ axis, at, out, c0, c1, y0: b.min.y, top: b.max.y, sign: b.sign });
    }
  }
  xs.forEach((x, n) => CITY.streets.push({ axis: 'z', c: x, a: n === last ? az - 60 : N + 3, b: S, cross: zs, shut: shut.filter((q) => q[0] < x && q[1] > x).map((q) => [q[2], q[3]]) }));
  for (const z of zs) CITY.streets.push({ axis: 'x', c: z, a: X0, b: X1, cross: xs, shut: shut.filter((q) => q[2] < z && q[3] > z).map((q) => [q[0], q[1]]) });

  CITY.subway.push({ ax, az, m });
  for (const x of [-15, -5, 5, 15]) CITY.lamps.push([ax + m * x, -2.6, az - 61.5, 1, 0.3]);
  CITY.lamps.push([ax + m * -9, -3.7, az - 67.7, 1, 0.16], [ax + m * 9, -3.7, az - 67.7, 1, 0.16]);

  // --- how big it is ---
  const [bx0, bx1] = [Math.min(X0 - 2, ax - 24, ax + m * 46), Math.max(X1 + 2, ax + 24, ax + m * 46)].map(Math.round);
  const bz0 = az - 76; // (down to the far side of the subway's tracks)
  CITY.bounds = [bx0, bx1, bz0, 73];
  for (const k of BLOCK_STAGES) if (k !== 'start') STAGES[k].bounds = [bx0, bx1, bz0, 73];
  Object.assign(NAV_REGIONS[0], { minX: bx0, maxX: bx1, minZ: bz0, maxZ: 73 });
}

// Steering a cart through the random city with nobody's hands on it, or a bot's:
// along LINE, over the road only when no cab's going to be there
function citySteer(x, z, cabs) {
  let best = Infinity;
  let n = 0;
  let t = 0;
  for (let k = 1; k < LINE.length; k++) {
    const [p, q] = [LINE[k - 1], LINE[k]];
    const long = Math.hypot(q.x - p.x, q.z - p.z);
    if (long < 0.01) continue;
    const f = Math.max(0, Math.min(1, ((x - p.x) * (q.x - p.x) + (z - p.z) * (q.z - p.z)) / long ** 2));
    const d = Math.hypot(p.x + (q.x - p.x) * f - x, p.z + (q.z - p.z) * f - z);
    if (d > best - 0.05 && !(d < best + 0.4 && f < 0.02 + 0.5 / long)) continue; // (at a bend, on to the next leg)
    best = Math.min(best, d);
    [n, t] = [k, f * long];
  }
  const step = (n, t, by) => {
    // the point `by` m further along LINE
    let k = n;
    let at = t + by;
    for (;;) {
      const [p, q] = [LINE[k - 1], LINE[k]];
      const long = Math.hypot(q.x - p.x, q.z - p.z);
      if (at <= long || k === LINE.length - 1) return { x: p.x + ((q.x - p.x) * Math.min(at, long)) / (long || 1), z: p.z + ((q.z - p.z) * Math.min(at, long)) / (long || 1) };
      at -= long;
      k++;
    }
  };
  const to = step(n, t, 0.35);
  const d = Math.hypot(to.x - x, to.z - z) || 1;
  const go = { x: (to.x - x) / d, z: (to.z - z) / d };
  // off a sidewalk only if it'll be over the road before anything gets there
  const [hw, hl] = [TAXI.halfW + CART.radius + 0.2, TAXI.halfL + CART.radius + 0.5];
  const lane = (p, c) => Math.abs((c.ax === 'x' ? p.z - c.z : p.x - c.x)) < hw;
  if (cabs.some((c) => lane({ x, z }, c))) return go; // (in it already: keep moving)
  for (const c of cabs) {
    let was = false;
    for (let s = 0.1; s < 6; s += 0.1) {
      const p = step(n, t, s * CART.speed);
      const inIt = lane(p, c);
      if (was && !inIt) break;
      was = inIt;
      if (inIt && Math.abs((c.ax === 'x' ? p.x - c.x : p.z - c.z) - c.dir * TAXI.speed * s) < hl) return { x: 0, z: 0 };
    }
  }
  return go;
}
