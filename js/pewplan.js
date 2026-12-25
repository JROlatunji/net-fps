// The pews in the church, and where they stand: the seating plan (docs/level-2.md 5). The bride's magnet changes it every time she loses a
// cable, so it's never the same room twice. Only numbers, and which of them are solid just now: no three.js and nothing of the map's in
// here, so geo.js, nav.js and level2.js can all ask. js/pews.js has the rules, js/congregation.js draws them.
//
// Pews 0 to 4 are the west side's and 5 to 9 the east side's (those are the ones she sweeps across the room), 10 to 19 the middle's.

export const PEWS = 20;
export const PEW = { long: 4.4, deep: 0.8, h: 1.15, seats: [-1.5, 0, 1.5] }; // m; and where along it they sit
export const FLOOR = 3.2; // (level2.js UP)
export const CHURCH = { x0: -0.6, x1: 27.6, z0: -285.3, z1: -236.3 }; // (level2.js WARD, BRIDE)

// [x, z, which way it faces: quarter turns to the left of facing her]. (0 at the altar, 1 west, 2 at the doors, 3 east)
const flip = ([x, z, t]) => [27 - x, z, t % 2 ? 4 - t : t];
// (the same on both sides: the west's five by the wall, and its five in the middle)
const both = (west) => [...west.slice(0, 5), ...west.slice(0, 5).map(flip), ...west.slice(5), ...west.slice(5).map(flip)];
const ROWS = [-246.5, -249.5, -252.5, -255.5, -258.5];
export const NAMES = ['The ceremony', 'The aisle', 'Round tables', 'Top table', 'Musical chairs'];
export const PLANS = [
  // The wedding: rows, and she comes through the middle of them
  both([...ROWS.map((z) => [2.8, z, 0]), ...ROWS.map((z) => [7.85, z, 0])]),
  // Two sides that face each other over the aisle, and it's a long way down it
  both([
    [2.8, -245, 0], [2.8, -248.6, 0], [2.8, -252.2, 0], [2.8, -255.9, 0], [2.8, -259.6, 0],
    [9.2, -247.2, 3], [9.2, -252.6, 3], [9.2, -258, 3], [4.8, -265.4, 0], [5.4, -278, 3],
  ]),
  // Four tables, with everybody sat round them
  both([
    [6.9, -244.1, 0], [3.6, -247.4, 3], [6.9, -250.7, 2], [6.9, -254.7, 0], [3.6, -258, 3],
    [10.2, -247.4, 1], [6.9, -261.3, 2], [10.2, -258, 1], [3.2, -266.4, 0], [4.6, -278.8, 3],
  ]),
  // Long ones right across, with a way round at one end and then the other: the benches in the lab, over again. And a top table behind her
  [
    [1.7, -245.6, 0], [6.15, -245.6, 0], [7.5, -251.8, 0], [1.7, -258, 0], [6.15, -258, 0],
    [19.5, -245.6, 0], [20.85, -251.8, 0], [25.3, -251.8, 0], [19.5, -258, 0], [24, -265.2, 0],
    [10.6, -245.6, 0], [11.95, -251.8, 0], [10.6, -258, 0], [3.2, -280, 2], [7.65, -280, 2],
    [15.05, -245.6, 0], [16.4, -251.8, 0], [15.05, -258, 0], [19.35, -280, 2], [23.8, -280, 2],
  ],
  // All over the place
  [
    [3.6, -244.8, 0], [8.6, -248.6, 1], [3.4, -252.6, 3], [8.4, -256.8, 0], [3.6, -260.6, 0],
    [23.4, -244.8, 0], [18.4, -248.6, 3], [23.6, -252.6, 1], [18.6, -256.8, 2], [23.4, -260.6, 0],
    [13.5, -253.2, 0], [5.6, -266.2, 1], [4.2, -273.4, 3], [7.2, -280.4, 2], [13.5, -246.8, 2],
    [13.5, -259.6, 2], [21.4, -266.2, 3], [22.8, -273.4, 1], [19.8, -280.4, 2], [23.4, -277.7, 0],
  ],
];
// And the barricades (the Groom, Dec 25), when there's punch to get to her: a row of pews right across the church, and nobody gets over it or round it. They throw it over,
// so there has to be somebody in every section already. (The pews are only pews: it's what's solid that's too high to jump, and you can't see that. His)
export const FORT = 64; // lay, from here on: 64 + 2 for each stage, and + 1 if there's two of them across
export const FENCE = { h: 3.8, deep: 0.9 }; // m: what you'd have to get over
const FENCES = [[[-253.2], [-249.4, -258.2]], [[-250.4], [-249.2, -258.4]], [[-256], [-247.8, -256.6]], [[-252], [-250.8, -260]]]; // [stage][how many]: z of each
const row = (z) => Array.from({ length: 7 }, (_, k) => [1.6 + 3.967 * k, z, 0]);
const BACK = [[3.2, -279.6, 2], [7.6, -279.6, 2], [19.4, -279.6, 2], [23.8, -279.6, 2], [4.2, -272, 3], [22.8, -272, 1]];
const FORTS = FENCES.flat().map((zs) => (zs.length > 1
  ? [...row(zs[0]), ...row(zs[1]), ...BACK]
  : [...row(zs[0]), ...[[3.4, 6, 1], [23.6, 6, 3], [8.4, 4.4, 0], [18.6, 4.4, 0], [4, -7, 1], [23, -7, 3], [13.5, -4.6, 0]].map(([x, z, t]) => [x, zs[0] + z, t]), ...BACK]));
// The last cable's are different (the Groom's drawing, Dec 25): four rows from the punch to her, each with a way round one end of it, first the right, then the left. So
// anybody can run round to be there for it; but it's too far to run with the punch, and that has to be thrown. [z, which side the way round's on, how many pews, how far apart]
const WINDING = [[-246.6, 1, 5, 4.4], [-251, 0, 5, 4.1], [-255.4, 1, 5, 3.967], [-259.8, 0, 4, 3.967]];
const ZIGZAG = [...WINDING.flatMap(([z, right, many, apart]) => Array.from({ length: many }, (_, k) => [right ? 1.6 + apart * k : 25.4 - apart * k, z, 0])), [3.2, -279.6, 2]];
const LAST = FORT + 6; // (and 7: however many of you there are)
export const ROWS_MOST = 4;
export const winds = (lay) => lay >= LAST;
export const fortOf = (stage, many) => FORT + stage * 2 + (many > 1 ? 1 : 0);
// Where they go across, the one nearest the doors first; none, if it's only a seating plan
export const fencesOf = (lay) => (winds(lay) ? WINDING.map(([z]) => z) : lay >= FORT ? FENCES.flat()[lay - FORT] : []);
// And how far each of them goes: [z, x0, x1]. (A winding one stops where its last pew does)
export const wallsOf = (lay) => (winds(lay) ? WINDING.map(([z, right, many, apart]) => {
  const long = 1.6 + apart * (many - 1) + PEW.long / 2;
  return right ? [z, CHURCH.x0, long] : [z, 27 - long, CHURCH.x1];
}) : fencesOf(lay).map((z) => [z, CHURCH.x0, CHURCH.x1]));
// Which section z is in: 0 at the doors, and one more for every barricade past
export const sectionOf = (lay, z) => fencesOf(lay).filter((f) => z < f).length;
// The nth time they've been laid out: 0 is the wedding, and then round and round the rest
const turnOf = (lay) => (lay ? 1 + ((lay - 1) % (PLANS.length - 1)) : 0);
export const planOf = (lay) => (winds(lay) ? ZIGZAG : lay >= FORT ? FORTS[lay - FORT] : PLANS[turnOf(lay)]);
export const nameOf = (lay) => (lay >= FORT ? 'The barricades' : NAMES[turnOf(lay)]);
export const halfOf = (turn) => (turn % 2 ? [PEW.deep / 2, PEW.long / 2] : [PEW.long / 2, PEW.deep / 2]);

// What's solid just now: geo.js asks on, and the boxes (level2.js makes them) are wherever stand() last put them
// (the last four are the barricades)
export const STAND = { on: new Uint8Array(PEWS + ROWS_MOST).fill(1, 0, PEWS), box: [] };
export function stand(k, on, [x, z, turn]) {
  STAND.on[k] = on ? 1 : 0;
  const b = STAND.box[k];
  if (!b) return;
  const [hx, hz] = halfOf(turn);
  [b.min.x, b.max.x, b.min.z, b.max.z] = [x - hx, x + hx, z - hz, z + hz];
}
// Barricade n up, across at z from x0 to x1; or down
export function fence(n, on, [z, x0, x1] = [0, CHURCH.x0, CHURCH.x1]) {
  STAND.on[PEWS + n] = on ? 1 : 0;
  const b = STAND.box[PEWS + n];
  if (b && on) [b.min.x, b.max.x, b.min.z, b.max.z] = [x0, x1, z - FENCE.deep / 2, z + FENCE.deep / 2];
}
// The pew under (x, z), if there's one standing there, or -1
export function pewUnder(x, z, r = 0.15) {
  for (let k = 0; k < PEWS; k++) {
    const b = STAND.on[k] && STAND.box[k];
    if (b && x > b.min.x - r && x < b.max.x + r && z > b.min.z - r && z < b.max.z + r) return k;
  }
  return -1;
}
