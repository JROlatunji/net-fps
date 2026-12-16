// Level 1 (Hotdog Apocalypse) as plain data, with no three.js in it, so the
// shared sim (sim.js), the host and every client read the same layout.
//
// Milestone 1: a test street, an 80 m Manhattan block running north (-Z),
// with one alley on each side, two manholes and a cork crate. Milestone 2
// replaces it with the real route (walk-up, block and bodega, Canal St, ...).
//
// Boxes are [x, z, width, height, depth], centred on x/z, standing on y = 0:
// the same format net-fps's arena used. Everything in SOLID blocks players
// and hotdogs; the renderer (game.js) draws them by their `kind`.

export const STREET = {
  halfWidth: 6, // building faces at x = ±6
  road: 4, // asphalt x = -4..4, sidewalks 4..6
  north: -41, // end barricades
  south: 41,
};

// Players start at the south end, facing north (yaw 0 looks down -Z)
export const PLAYER_START = { x: 0, z: 34, yaw: 0 };
export const CHECKPOINTS = [PLAYER_START];

// The alleys: gaps in the building rows, closed by a wall at the far end
export const ALLEYS = [
  { side: 1, z0: 8, z1: 12, depth: 22 }, // east, x 6..22
  { side: -1, z0: -14, z1: -10, depth: 22 }, // west, x -6..-22
];

const BUILDING_DEPTH = 16; // x from the face 6 out to 22
// Façade heights cycle through this list so the skyline varies
const HEIGHTS = [14, 19, 11, 23, 16, 12, 20, 15, 26, 13];

// One side's row of buildings, split into 8–11 m wide fronts, skipping its alley
function row(side) {
  const out = [];
  const x = side * (STREET.halfWidth + BUILDING_DEPTH / 2);
  const gaps = ALLEYS.filter((a) => a.side === side);
  let z = STREET.north;
  let i = side > 0 ? 0 : 5;
  while (z < STREET.south) {
    const gap = gaps.find((g) => z >= g.z0 - 0.01 && z < g.z1);
    if (gap) {
      z = gap.z1;
      continue;
    }
    const nextGap = gaps.find((g) => g.z0 > z);
    let end = Math.min(z + 8 + (i % 4), STREET.south);
    if (nextGap && end > nextGap.z0) end = nextGap.z0;
    out.push({ kind: 'building', box: [x, (z + end) / 2, BUILDING_DEPTH, HEIGHTS[i % HEIGHTS.length], end - z], style: i % 3 });
    z = end;
    i++;
  }
  return out;
}

const END_WALL = 4; // barricade height: too high to jump
export const BLOCKS = [
  ...row(1),
  ...row(-1),
  // alley end walls
  ...ALLEYS.map((a) => ({ kind: 'wall', box: [a.side * (STREET.halfWidth + a.depth - 0.5), (a.z0 + a.z1) / 2, 1, 7, a.z1 - a.z0] })),
  // the street's ends: police barricades of sawhorses and a wall of boards
  { kind: 'barricade', box: [0, STREET.north - 0.5, STREET.halfWidth * 2, END_WALL, 1] },
  { kind: 'barricade', box: [0, STREET.south + 0.5, STREET.halfWidth * 2, END_WALL, 1] },
  // parked cars along the kerb, a taxi among them
  { kind: 'car', box: [-3.1, 24, 1.9, 1.45, 4.4], style: 0 },
  { kind: 'car', box: [-3.1, -2, 1.9, 1.45, 4.4], style: 1 },
  { kind: 'car', box: [3.1, 3, 1.9, 1.45, 4.4], style: 1 },
  { kind: 'car', box: [3.1, -26, 1.9, 1.45, 4.4], style: 0 },
  { kind: 'car', box: [-3.1, -31, 1.9, 1.45, 4.4], style: 1 },
  // the regular guy's hot dog cart
  { kind: 'cart', box: [4.7, 18, 1.1, 1.15, 2.1] },
  // street furniture
  { kind: 'newsbox', box: [-5.3, 12, 0.6, 1.1, 0.6] },
  { kind: 'hydrant', box: [5.3, -8, 0.4, 0.8, 0.4] },
  { kind: 'trash', box: [-5.2, -18, 0.9, 0.7, 1.6] },
  { kind: 'trash', box: [12, 11.2, 1.4, 0.8, 1.2] },
  { kind: 'dumpster', box: [-16, -13, 2, 1.5, 1.6] },
];

// Axis-aligned boxes players and hotdogs collide with (the same boxes the map draws)
export const SOLID = BLOCKS.map(({ box: [x, z, w, h, d] }) => ({
  min: { x: x - w / 2, y: 0, z: z - d / 2 },
  max: { x: x + w / 2, y: h, z: z + d / 2 },
}));

// Walkable bounds, for anything that should never leave the street
export const BOUNDS = { minX: -22, maxX: 22, minZ: STREET.north, maxZ: STREET.south };

// Manholes: flat on the road; hotdogs climb out of them
export const MANHOLES = [
  { x: 0.5, z: -5 },
  { x: -1.5, z: 15 },
];

// Where hotdogs come from. kind 'manhole' climbs up out of the ground;
// 'alley' and 'end' walk in from the dark.
export const SPAWNS = [
  ...MANHOLES.map((m) => ({ kind: 'manhole', x: m.x, z: m.z, spread: 0.3 })),
  ...ALLEYS.map((a) => ({ kind: 'alley', x: a.side * (STREET.halfWidth + a.depth - 2.5), z: (a.z0 + a.z1) / 2, spread: 1.4 })),
  { kind: 'end', x: 0, z: STREET.north + 2, spread: 4 },
  { kind: 'end', x: 0, z: STREET.south - 2, spread: 4 },
];

// The cork crate, in the east alley: E refills the cork gun, once per checkpoint
export const CRATES = [{ x: 17, z: 9, reach: 1.8 }];
