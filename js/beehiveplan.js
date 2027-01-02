// Level 4's start (beehive.js has the rules): the Beehive and the forecourt in front of it, as plain numbers, with nothing imported, so level1.js can lay it out. Every number's Claude's, NOT approved.
export const BEEHIVE = -4; // the map's number (level 2's is -2, level 3's -3)
export const DESCENT_CP = 28; // its checkpoints (level1.js CHECKPOINTS): the way down,
export const HIVE_CP = 29; // and inside the Beehive

// The way down, s in: after the rocket, with it behind you; it roars; and out they come; into the air, and they're all round you; over the city, as they come down on it; what comes out of them;
// the jets on, and one clips you; round and round; and in. (descent.js has every shot)
export const DOWN = { away: 0, roar: 4.2, spew: 7, entry: 11.5, dodge: 15.5, city: 21.5, spill: 27, jets: 32.5, clip: 35.6, spin: 36.4, crash: 40.2, end: 42.6 };

// ESCAPE ROUTE | Level 4 integration notes for the fictional arena (?level=4&cp=29)
// 1. Spawn at (x=0, z=2.5) facing -Z. The PĀREMATA doors are ahead and the
//    burning rocket is behind you (+Z). Turn back to see the breach.
// 2. Fight the hotdogs from either bank of green seats. Cross the fern carpet
//    to switch banks. Keep the centre aisle clear for the party to regroup.
//    All three waves can come from the roof, both sides of the rocket and
//    either side hall. The halls are spawn pockets with blocked ends.
// 3. After the final kill, stepHive in beehive.js releases HIVE_GATE. When
//    the door lights turn green, head down the aisle at x=0 through z=-19.
// 4. Continue toward the dinotanks. The host emits the hive 'out' event when
//    every standing player passes z < HIVE.tanks + 9 (-34). Use that event
//    for the next scene so the first player outside doesn't skip the others.

// Inside it: its ground floor, round, with the middle of it where you came down. m, floor at 0; the front doors are at -z (they face the harbour), and the rocket's through the back of it
export const HIVE = {
  r: 19, // to the inside of the wall
  thick: 1.2,
  high: 6.4, // to the ceiling
  door: 3.4, // half as wide as the front doors are
  side: 2.2, // and the corridors off to either side
  hall: 4.4, // how far they go, before they're blocked (inside Codex's round wall, at 24)
  pillars: 10, // in a ring,
  ring: 11.5, // this far out,
  pillar: 0.8, // this thick (half)
  wreck: { x0: -3.6, x1: 3.6, z0: 8.4, z1: 19, high: 4.2 }, // what's solid of the rocket, where it lies
  hole: { x: 0, z: 9, r: 5.5 }, // where it came through the ceiling
  // outside: the forecourt, down to where the tanks are, and no further
  yard: { x0: -13, x1: 24, z0: -64, z1: -19 }, // (between Codex's railway station and the offices)
  tanks: -43, // the line they're in
};
export const HIVE_BOUNDS = [HIVE.yard.x0 - 2, HIVE.yard.x1 + 2, HIVE.yard.z0 - 2, HIVE.r + HIVE.thick + 3];
// nav.js indexes one-metre cells by row. Fractional widths strand enemies behind furniture.
const navRadius = Math.ceil(HIVE.r + HIVE.hall + 2);
export const HIVE_NAV = { minX: -navRadius, maxX: navRadius, minZ: HIVE.yard.z0 - 2, maxZ: Math.ceil(HIVE.r + HIVE.thick + 2) };
export const HIVE_GATE = 'hiveDoor'; // (the front doors, shut till it's over: level1.js GATE_NAMES)

// Split banks leave a clear run down the carpet and cross aisles on both sides.
// [centre x, centre z, length along z]. The seats and writing shelf share a footprint.
export const DESKS = [[-5, -6, 4], [-5, 0, 3], [5, -8, 3], [5, -3, 3],
  [-9, -3, 4], [9, -4, 4]];
export const DESK_WIDTH = 1.65;
export const DESK_HEIGHT = 1.08;

// Everything solid: the wall round it, in blocks (the round one you see's beehiveview.js's); its pillars; the rocket; the corridors; the front doors; and round the forecourt
export function layBeehive({ box }) {
  const { r, thick, high, door, side, hall, wreck, yard } = HIVE;
  const N = 56;
  for (let k = 0; k < N; k++) {
    const a = ((k + 0.5) / N) * Math.PI * 2;
    const [x, z] = [Math.sin(a) * (r + thick / 2), -Math.cos(a) * (r + thick / 2)];
    if (z < 0 && Math.abs(x) < door + 0.6) continue; // (the doors)
    if (Math.abs(z) < side + 0.6 && Math.abs(x) > r - 2) continue; // (and the corridors)
    const w = ((r + thick) * Math.PI) / N + 0.35;
    box('hive', x - w / 2, x + w / 2, 0, high + 4, z - w / 2, z + w / 2);
  }
  for (let k = 0; k < HIVE.pillars; k++) {
    const a = (k / HIVE.pillars) * Math.PI * 2 + Math.PI / HIVE.pillars;
    const [x, z] = [Math.sin(a) * HIVE.ring, -Math.cos(a) * HIVE.ring];
    if (z > 3 && Math.abs(x) < 6) continue; // (the rocket took those out)
    box('hive', x - HIVE.pillar, x + HIVE.pillar, 0, high, z - HIVE.pillar, z + HIVE.pillar);
  }
  box('hive', wreck.x0, wreck.x1, 0, wreck.high, wreck.z0, wreck.z1);
  // the desks (one on its end), the benches, and the tanks outside
  box('hive', -7.2, -5.8, 0, 2.6, 1.8, 3.2);
  for (const [x, z, length] of DESKS)
    box('hive', x - DESK_WIDTH / 2, x + DESK_WIDTH / 2, 0, DESK_HEIGHT, z - length / 2, z + length / 2);
  for (const a of BENCHES) { const [x, z] = [Math.sin(a) * 16.6, -Math.cos(a) * 16.6]; box('hive', x - 1.2, x + 1.2, 0, 0.8, z - 1.2, z + 1.2); }
  for (const [x, z] of PARKED) box('yard', x - 1.4, x + 1.4, 0, 3, z - 2.4, z + 2.4);
  // the corridors, either side: walls, and what's come down at the end of each
  for (const s of [-1, 1]) {
    const [a, b] = s < 0 ? [-(r + hall), -(r - 1)] : [r - 1, r + hall];
    box('hive', a, b, 0, high, -side - 0.6, -side);
    box('hive', a, b, 0, high, side, side + 0.6);
    box('hive', s < 0 ? a - 0.6 : b, s < 0 ? a : b + 0.6, 0, high, -side - 0.6, side + 0.6);
  }
  box('hivedoor', -door, door, 0, high - 1, -r - thick - 0.2, -r + 0.1, { gate: HIVE_GATE });
  // the forecourt's edges: no further than the tanks, and round the sides
  box('yard', yard.x0 - 1, yard.x1 + 1, 0, 6, yard.z0 - 1, yard.z0);
  box('yard', yard.x0 - 1, yard.x0, 0, 6, yard.z0, yard.z1 + 4);
  box('yard', yard.x1, yard.x1 + 1, 0, 6, yard.z0, yard.z1 + 4);
  // (and the front of the building, either side of the doors, out to the forecourt's sides)
  for (const s of [-1, 1]) box('yard', s < 0 ? yard.x0 : door + 3.5, s < 0 ? -door - 3.5 : yard.x1, 0, 6, -r - 2.5, -r + 0.8);
}

// Where the tanks stand, for both sides: [x, z, facing]. Two rows of four, the back ones looking between the front ones, at the doors
export const PARKED = Array.from({ length: 8 }, (_, k) => [-8 + (k % 4) * 8 + (k > 3 ? 4 : 0), HIVE.tanks - (k > 3 ? 12 : 0), 0]);
// Benches round the walls: how far round from the front doors (none across the corridors, or the doors)
export const BENCHES = [-0.7, -0.24, 0.24, 0.7].map((a) => a * Math.PI);
