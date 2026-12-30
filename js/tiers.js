// Where level 3's last fight is (the Groom, Dec 28): three tiers, like the cake, up to the experimental module. Made again, twice the floor of it, Dec 29 (his: “doubling the size of the level so that it can become less claustrophobic and
// give more space to make this level less linear, with more structures and cover”; his map of it: “Bigger level plan”). A wrecked chapel down the left of the bottom, the aisle, and the catering down the right, with a walkway either side of
// the aisle; a dance floor, the top table and a buffet on the next; and stairs at both ends of each, with a tunnel up the middle. The Gallery and the Boom have gone. Plain numbers, no three.js: deckplan.js lays it down, tiersview.js draws it.
// Everything's written as it is on the plan: z's m in from the way in, and `Z` turns that into where it is. The shape's his; every number is Claude's, NOT approved.
import { eachBox, groundUnder } from './geo.js';

export const DOOR = -182; // where the way in comes out
export const Z = (z) => DOOR - z;
export const TIERS = [ // [x0, x1, z0, z1, y]
  [-40, 40, 0, 34, 0],
  [-31, 31, 34, 62, 2],
  [-19, 19, 62, 82, 4],
];
const RISE = 5; // m a flight of steps takes to go up a tier, and how many steps
export const STEPS = 10;
export const FLIGHTS = [[-38.5, -33, 0], [33, 38.5, 0], [-18, -13, 1], [13, 18, 1]]; // [x0, x1, from which tier]: at both ends
export const LANDINGS = [[-38.5, -30.9, 34, 39.5, 2], [30.9, 38.5, 34, 39.5, 2]]; // (what the ones at the bottom come up on to, either side of the next tier)
// The tunnel, up the middle: down three steps, under the edge of the next tier, and up into the middle of it. [x0, x1], and z: where it starts down, it's down, the roof stops, and it's up
export const TUNNEL = { x0: -2.5, x1: 2.5, down: 31, flat: 33, open: 37, up: 41.6, y: -0.8 };
export const LOW = 1.3;
export const TALL = 2.6;
export const HIGH = 3; // what's got a top you can get up on to, with your jets
// To hide behind: low (you can see, shoot and jump over it) and tall. The first few go when Vurst goes through them: each has a gate of its own
export const CRATES = [
  [-6, -2.5, 16, 17.2], [2.5, 6, 16, 17.2], [-6, -2.5, 27, 28.2], [2.5, 6, 27, 28.2], [-9, -5.5, 4.6, 5.8], [5.5, 9, 4.6, 5.8],
  // (the chapel: rows of pews, close together, and an aisle up the middle of them. The catering: hardly anything, and you can see from one end to the other)
  [-34, -28.6, 11.6, 12.6], [-25.4, -20, 11.6, 12.6], [-34, -28.6, 15, 16], [-25.4, -20, 15, 16], [-34, -28.6, 18.4, 19.4], [-25.4, -20, 18.4, 19.4], [-34, -28.6, 26, 27], [-25.4, -20, 26, 27], [-31.5, -28.6, 29.2, 30.2], [-25.4, -20, 29.2, 30.2],
  [20, 24, 16.4, 17.6], [30, 34, 8.4, 9.6], [35, 38, 21.5, 22.7],
  [-23.5, -20, 46.6, 47.6], [-21, -16, 52.5, 53.7], [-28, -25, 48, 49.4], [13, 22, 40.6, 41.7], [22, 25.5, 53.2, 54.3], [-6, -3, 53, 54.2], [3, 6, 53, 54.2],
  [-13.5, -10, 68, 69.4], [10, 13.5, 68, 69.4], [-5.6, -2.6, 70.4, 71.6], [2.6, 5.6, 70.4, 71.6],
];
export const SMASHED = 6; // how many of those can be gone through
// (the wall; the chapel's confessionals; the catering; and then what's further up)
export const BLOCKS = [[-39.6, -38.6, 13, 25], [-19, -17, 15.5, 18.5], [-19, -17, 26, 29], [-37, -35.4, 20, 23], [16.6, 18.2, 4.4, 7.6], [32.4, 34.2, 14.2, 15.6], [-10.4, -8, 56, 58.4], [-28.5, -26, 39, 41.5], [26, 29, 55.4, 58.4], [-9.6, -7.6, 64.6, 66.8], [7.6, 9.6, 64.6, 66.8]];
// Down either side of the aisle, two and two, with an arch over the first of them: tall, and Vurst goes through them (Claude's, that the Groom asked for: “send Vurst up the aisle”)
export const COLUMNS = [9, 13, 21].flatMap((z) => [[-6.6, -5, z, z + 1.5], [5, 6.6, z, z + 1.5]]);
export const COLUMN_GATES = COLUMNS.map((_, i) => 'column' + i);
// With a top to it, to shoot from: [x0, x1, z0, z1]. The chapel's porch and the catering stacks, with steps up one end of them; the top table, that you only have to jump on to; and the organ, either side of the hill
export const ROOFS = [[-35, -19, 5, 8.6], [20.5, 32.5, 25.4, 29]]; // (the stacks are at the far end, looking down the length of the catering)
export const TABLE = [-5.4, 5.4, 45, 49.6];
export const ORGANS = [[-18.4, -15.6, 73.5, 80], [15.6, 18.4, 73.5, 80]];
// The walkways: you can get about underneath them, and there are steps up the far end. In three lengths each, and a length comes down if Vurst walks into it (he's taller than they are)
export const WALKS = [-15.2, 12].flatMap((x0) => [0, 1, 2].map((k) => [x0, x0 + 3.2, 11 + 6 * k, 17 + 6 * k]));
export const WALK_GATES = WALKS.map((_, i) => 'walk' + i);
export const COVER_GATES = CRATES.slice(0, SMASHED).map((_, i) => 'crate' + i);
// Wreckage, floating: where the Choristers sing from. [x0, x1, z0, z1, how high]
export const WRECKS = [[-58, -54, 30, 33, 4.4], [56, 60, 28, 31, 4.4], [-48, -44, 62, 66, 6.4], [45, 49, 64, 68, 6.4]];
export const MODULE = { x0: -9, x1: 9, z0: 81.4, z1: 83.4, high: 12 };
export const PLUG = { x: 0, y: 4, z: Z(80.7) }; // where the magnet goes
export const HILL = { x: 0, z: Z(75), rx: 8, rz: 5.5, y: 3 }; // the ring you've got to be in
export const inRing = (m) => m.y > HILL.y && ((m.x - HILL.x) / HILL.rx) ** 2 + ((m.z - HILL.z) / HILL.rz) ** 2 < 1;
// What's floating off either side, two to a tier (the Groom, Dec 28: “the sides of the platform off in space should also be jump packable to and serve a purpose, with enemies there as well as vantage points for shooting”).
// box: [x0, x1, z0, z1], y. A wall along the near side, so whoever's on it can't be got at from the deck, with a gap at each end; a step up against it, to shoot over it from; low things to hide behind; where a Chaperone stands: out on the near edge (front), or behind the wall of it (post); and where to jump from and to, there and back
const isle = (e, tier, x, z0, y, from) => { // e: -1 the left, 1 the right; x: its near edge; from: where on the deck you go from
  const [far, z1] = [x + e * 10, z0 + 10];
  const X = (m) => x + e * m; // (m in from the near edge)
  const span = (a, b, c, d) => [Math.min(X(a), X(b)), Math.max(X(a), X(b)), c, d];
  return { e, tier, y, box: [Math.min(x, far), Math.max(x, far), z0, z1], wall: span(1.6, 2, z0 + 2.4, z1 - 2.4), step: span(2, 4, z0 + 5.4, z0 + 7.6), low: [span(4.6, 5.8, z0 + 1, z0 + 3.4), span(5.4, 6.6, z1 - 3.2, z1 - 0.8)], front: [X(0.9), y, Z(z0 + 5)], post: [X(3), y, Z(z0 + 3.9)], yaw: (e * Math.PI) / 2,
    spots: [[X(7), y, Z(z0 + 2.2)], [X(7.6), y, Z(z1 - 2)], [X(3.4), y, Z(z0 + 1.3)], [X(8.4), y, Z(z0 + 5)]], land: [X(3.6), y, Z(z0 + 1.6)], over: [X(1), y, Z(z0 + 1.3)], from };
};
export const ISLES = [
  isle(-1, 0, -48, 9, 1, [-38.6, 0, Z(11.4)]), isle(1, 0, 48, 9, 1.5, [38.6, 0, Z(11.4)]),
  isle(-1, 1, -39, 43, 2.8, [-29.6, 2, Z(45.4)]), isle(1, 1, 39, 43, 2.8, [29.6, 2, Z(45.4)]),
  isle(-1, 2, -27, 69, 5.2, [-17.8, 4, Z(71)]), isle(1, 2, 27, 69, 5.2, [17.8, 4, Z(71)]),
];
export const isleAt = (x, y, z) => ISLES.findIndex((o) => x > o.box[0] - 0.4 && x < o.box[1] + 0.4 && z < Z(o.box[2]) + 0.4 && z > Z(o.box[3]) - 0.4 && Math.abs(y - o.y) < 1.8);
export const FIVE_BOUNDS = [-80, 80, Z(92), -70];
export const FIVE_NAV = { minX: -42, maxX: 42, minZ: Z(85), maxZ: -150 };
// Spots with something to hide behind, on each tier, for whoever wants one: a bit off each side of everything there
export const SPOTS = [...CRATES, ...BLOCKS, ...COLUMNS].flatMap(([x0, x1, z0, z1]) => {
  const y = TIERS.findLast((t) => z0 >= t[2])[4];
  const [x, z] = [(x0 + x1) / 2, (z0 + z1) / 2];
  return [[x, y, Z(z1 + 0.9)], [x, y, Z(z0 - 0.9)], [x0 - 0.9, y, Z(z)], [x1 + 0.9, y, Z(z)]];
});

// The way up's shut till you've won where you are (the Groom, Dec 28: “seal the tiers until each fight is won”): a veil along the edge of the next tier, right across, the tunnel and all; and one in front of the module, till Fûtlong's
// dead (his, Dec 29). It only stops people: they come through it, and so does whatever anybody shoots. [x0, x1, z0, z1] of each bit of it, and how high up it starts
export const VEILS = [
  { gate: 'veil0', y: 0, bits: [[-78, 78, 33.7, 34]] },
  { gate: 'veil1', y: 4, bits: [[-78, 78, 68.9, 69.2]] },
];
export const VEIL_GATES = VEILS.map((o) => o.gate);
export const sealed = (V) => ({ bottom: 0, vurst: 0, middle: 1, futlong: 1 })[V.leg] ?? -1; // which of them you're up against

export function layTiers({ box }) {
  for (const { gate, y, bits } of VEILS) for (const [x0, x1, z0, z1] of bits) box('deckwall', x0, x1, y - 12, y + 16, Z(z1), Z(z0), { gate, people: true });
  // (the bottom two with the tunnel cut out of them)
  const U = TUNNEL;
  const [A, B, C] = TIERS;
  const slab = (x0, x1, z0, z1, y, kind = 'deck', under = -1) => box(kind, x0, x1, under, y, Z(z1), Z(z0));
  slab(A[0], A[1], A[2], U.down, 0), slab(A[0], U.x0, U.down, A[3], 0), slab(U.x1, A[1], U.down, A[3], 0);
  slab(B[0], U.x0, B[2], U.up, 2), slab(U.x1, B[1], B[2], U.up, 2), slab(B[0], B[1], U.up, B[3], 2), slab(C[0], C[1], C[2], C[3], 4);
  slab(U.x0, U.x1, U.down, U.up, U.y, 'deck', U.y - 0.4), box('deck', U.x0, U.x1, 1.7, 2, Z(U.open), Z(B[2]));
  const steps = (x0, x1, z0, z1, y0, y1, n) => { for (let k = 0; k < n; k++) { const y = y0 + ((y1 - y0) * (k + (y1 > y0 ? 1 : 0))) / n; box('deckstep', x0, x1, Math.min(y0, y1), Math.max(y, Math.min(y0, y1) + 0.02), Z(z0 + ((z1 - z0) * (k + 1)) / n), Z(z0 + ((z1 - z0) * k) / n)); } };
  steps(U.x0, U.x1, U.down, U.flat, 0, U.y, 4), steps(U.x0, U.x1, U.open, U.up, U.y, 2, 11);
  for (const [x0, x1, n] of FLIGHTS) steps(x0, x1, TIERS[n][3] - RISE, TIERS[n][3], TIERS[n][4], TIERS[n][4] + 2, STEPS);
  for (const [x0, x1, z0, z1, y] of LANDINGS) slab(x0, x1, z0, z1, y);
  const on = (z) => TIERS.findLast((t) => z >= t[2])[4];
  CRATES.forEach(([x0, x1, z0, z1], i) => box('deckwall', x0, x1, on(z0), on(z0) + LOW, Z(z1), Z(z0), i < SMASHED ? { gate: COVER_GATES[i] } : {}));
  for (const [x0, x1, z0, z1] of BLOCKS) box('deckwall', x0, x1, on(z0), on(z0) + TALL, Z(z1), Z(z0));
  COLUMNS.forEach(([x0, x1, z0, z1], i) => box('deckwall', x0, x1, 0, 5.4, Z(z1), Z(z0), { gate: COLUMN_GATES[i] }));
  // what's got a top to it
  for (const [x0, x1, z0, z1] of [...ROOFS, ...ORGANS]) box('deckwall', x0, x1, on(z0), on(z0) + HIGH, Z(z1), Z(z0));
  box('deckwall', TABLE[0], TABLE[1], 2, 2 + LOW, Z(TABLE[3]), Z(TABLE[2]));
  // (up the end of the porch, and of the stacks)
  for (const [x0, x1, z0, z1] of ROOFS) for (let k = 0; k < STEPS; k++) { const [a, b] = [x0 - 4.4 + 0.44 * k, x0 - 4.4 + 0.44 * (k + 1)]; box('deckstep', a, b, 0, (HIGH * (k + 1)) / STEPS, Z(z1), Z(z0)); }
  // the walkways, on legs; and the steps up the far end of them
  WALKS.forEach(([x0, x1, z0, z1], i) => {
    const more = { gate: WALK_GATES[i] };
    box('deck', x0, x1, HIGH - 0.35, HIGH, Z(z1), Z(z0), more);
    for (const x of [x0, x1 - 0.4]) box('deckwall', x, x + 0.4, 0, HIGH - 0.35, Z(z0 + 3.2), Z(z0 + 2.8), more);
  });
  for (const x0 of [WALKS[0][0], WALKS[3][0]]) for (let k = 0; k < STEPS; k++) box('deckstep', x0, x0 + 3.2, 0, (HIGH * (STEPS - k)) / STEPS, Z(29 + 0.42 * (k + 1)), Z(29 + 0.42 * k));
  for (const { y, box: [x0, x1, z0, z1], wall, low, step } of ISLES) {
    box('deck', x0, x1, y - 1, y, Z(z1), Z(z0)), box('deckwall', wall[0], wall[1], y, y + TALL, Z(wall[3]), Z(wall[2]));
    for (const [a, b, c, d] of [...low, step]) box('deckwall', a, b, y, y + LOW, Z(d), Z(c));
  }
  for (const [x0, x1, z0, z1, y] of WRECKS) box('deck', x0, x1, y - 0.7, y, Z(z1), Z(z0));
  box('deckwall', MODULE.x0, MODULE.x1, 0, MODULE.high, Z(MODULE.z1), Z(MODULE.z0));
}

// How high the floor is there; and is there one, or is it a long way down?
export const floorAt = (x, z, y = 9) => groundUnder(x, z, y);
export const edge = (x, y, z) => groundUnder(x, z, y + 0.6, 0.1) < y - 2.7;
// Inside a tier, and not on the very edge of it: where somebody's left lying who went over
export function inside(x, y, z) {
  const [x0, x1, z0, z1, top] = TIERS.findLast((t) => Z(t[2]) >= z) ?? TIERS[0];
  const at = [Math.max(x0 + 1.2, Math.min(x1 - 1.2, x)), top, Math.max(Z(z1) + 1.2, Math.min(Z(z0) - 1.2, z))];
  return [at[0], Math.max(top, groundUnder(at[0], at[2], 9)), at[2]];
}
// One of them, moved: up a step, off a ledge, and round what's solid. (dx, dz: m.) Gives [did it go in x, did it go in z]. brave: it'll go right off the edge
// up: how high a thing it'll get up on to
export function shift(h, i, dx, dz, r, brave = false, up = 0.55) {
  const went = [true, true];
  for (const k of [0, 1]) {
    const [x, z] = k ? [h.x[i], h.z[i] + dz] : [h.x[i] + dx, h.z[i]];
    let hit = false;
    eachBox(x - r, z - r, x + r, z + r, (b) => (!b.people && b.max.y > h.y[i] + up && b.min.y < h.y[i] + 1.6 ? (hit = true) : false));
    if (hit || (!brave && edge(x + Math.sign(k ? 0 : dx) * r, h.y[i], z + Math.sign(k ? dz : 0) * r))) { went[k] = false; continue; }
    (h.x[i] = x), (h.z[i] = z);
    if (up > 0.55) { const y = groundUnder(x, z, h.y[i] + up, 0.1); if (y > h.y[i] + 0.55) (h.y[i] = y), (h.vy[i] = 0); }
  }
  return went;
}
// And down, if there's nothing under it
export function settle(h, i, dt, g = 20) {
  const floor = groundUnder(h.x[i], h.z[i], h.y[i] + 0.55, 0.15);
  if (h.y[i] <= floor + 0.01 && h.vy[i] <= 0) return void ((h.y[i] = floor), (h.vy[i] = 0));
  (h.vy[i] -= g * dt), (h.y[i] = Math.max(floor, h.y[i] + h.vy[i] * dt));
  if (h.y[i] === floor) h.vy[i] = 0;
}
