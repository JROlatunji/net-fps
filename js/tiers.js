// Where level 3's last fight is (the Groom, Dec 28): three tiers, like the cake, up to the experimental module. Made again, twice the floor of it, Dec 29 (his: “doubling the size of the level so that it can become less claustrophobic and
// give more space to make this level less linear, with more structures and cover”; his map of it: “Bigger level plan”). A wrecked chapel down the left of the bottom, the aisle, and the catering down the right, with a walkway either side of
// the aisle; a dance floor, the top table and a buffet on the next; and stairs at both ends of each, with a tunnel up the middle. The Gallery and the Boom have gone. “Way too big” (his, Dec 30): so it's that map at four fifths, a fifth more floor than it had to begin with. Plain numbers, no three.js: deckplan.js lays it down, tiersview.js draws it.
// Everything's written as it is on the plan: z's m in from the way in, and `Z` turns that into where it is. The shape's his; every number is Claude's, NOT approved.
import { eachBox, groundUnder } from './geo.js';

export const DOOR = -182; // where the way in comes out
export const Z = (z) => DOOR - z;
export const TIERS = [ // [x0, x1, z0, z1, y]
  [-31, 31, 0, 27, 0],
  [-24, 24, 27, 49, 2],
  [-16, 16, 49, 66, 4],
];
const RISE = 5; // m a flight of steps takes to go up a tier, and how many steps
export const STEPS = 10;
export const FLIGHTS = [[-30, -26, 0], [26, 30, 0], [-15, -11, 1], [11, 15, 1]]; // [x0, x1, from which tier]: at both ends
export const LANDINGS = [[-30, -23.9, 27, 31.5, 2], [23.9, 30, 27, 31.5, 2]]; // (what the ones at the bottom come up on to, either side of the next tier)
// The tunnel, up the middle: down three steps, under the edge of the next tier, and up into the middle of it. [x0, x1], and z: where it starts down, it's down, the roof stops, and it's up
export const TUNNEL = { x0: -2.2, x1: 2.2, down: 24, flat: 26, open: 29.8, up: 34.2, y: -0.8 };
// Nobody can crouch (the Groom, Dec 30: “I don't have (and don't want) a crouch button”). So anything there is to hide behind hides you stood up: your eyes are at 1.6. You shoot round the end of it, and so do they
export const LOW = 2.1;
export const STEP = 1.3; // (what's for standing on)
export const TALL = 2.6;
export const HIGH = 3; // what's got a top you can get up on to, with your jets
// To hide behind. The first few go when Vurst goes through them: each has a gate of its own
export const CRATES = [
  // (the bottom's: all of it goes when Vurst comes down. The Groom's plan, Dec 31, “Vurst eats the bubbles”: two either side of where you start and one behind you, with nothing between you and all of them that are coming; and the rest round the edge, so the middle's his)
  [-8, -4.8, 11.8, 12.8], [4.8, 8, 11.8, 12.8], [-21, -17, 10.4, 11.4], [17, 21, 10.4, 11.4], [-7.4, -4, 4.2, 5.2], [-26.4, -23, 18.6, 19.6], [23, 26.4, 18.6, 19.6], [-27.6, -24, 5.6, 6.6], [24, 27.6, 5.6, 6.6],
  [-12.4, -9, 1.6, 2.8], [9, 12.4, 1.6, 2.8], [-30.4, -29.2, 17.6, 20.6], [29.2, 30.4, 17.6, 20.6],
  [-18.4, -15.6, 35.6, 36.6], [-13.6, -10, 41.2, 42.4], [-22, -19.6, 38.4, 39.6], [9, 13, 33.4, 34.5], [20.6, 23.4, 42.8, 43.9], [-15, -12.2, 29.6, 30.8], [12.2, 15, 29.6, 30.8],
  [-11.4, -8.6, 54.4, 55.6], [8.6, 11.4, 54.4, 55.6], [-4.8, -2.2, 56, 57.2], [2.2, 4.8, 56, 57.2],
];
export const SMASHED = 13; // how many of those can be gone through
export const BLOCKS = [[-8.6, -6.6, 44.4, 46.6], [-22.4, -20.4, 30, 32], [20.8, 23, 44.4, 46.6], [-8, -6.3, 51.4, 53.2], [6.3, 8, 51.4, 53.2]];
// What there is left on the bottom once he's down: four pillars, and each of them's good for one charge of his (his plan, Dec 31). None of them's between where you come in and where he eats: you've got to see it
export const COLUMNS = [[-10.6, 6], [10.6, 6], [-10.4, 13.4], [10.4, 13.4]].map(([x, z]) => [x - 1.2, x + 1.2, z - 1.2, z + 1.2]);
export const COLUMN_GATES = COLUMNS.map((_, i) => 'column' + i);
// With a top to it, to shoot from: [x0, x1, z0, z1]. The chapel's porch and the catering stacks, with steps up one end of them; the top table; and the organ, either side of the hill
export const ROOFS = []; // (there was the chapel's porch and the catering's stacks: they went on Dec 31, so there's nothing in the way of seeing Vurst)
export const TABLE = [-4.4, 4.4, 45, 47.8]; // (it was right in front of you as you came up: now you can see who's there, and him)
// What there is to hide behind on the middle tier, and it's good for one of Fûtlong's: gaze.js
export const BURNS = CRATES.slice(SMASHED).filter((c) => c[2] < 49);
export const BURN_GATES = BURNS.map((_, i) => 'burn' + i);
export const ORGANS = [[-15.4, -12.8, 58.6, 64.4], [12.8, 15.4, 58.6, 64.4]];
// The walkways: you can get about underneath them, and there are steps up the far end. In three lengths each, and a length comes down if Vurst walks into it (he's taller than they are)
export const WALKS = []; // (nor walkways)
export const WALK_END = 22.5; // (where the steps up to them come down from)
export const WALK_GATES = WALKS.map((_, i) => 'walk' + i);
export const COVER_GATES = CRATES.slice(0, SMASHED).map((_, i) => 'crate' + i);
// Wreckage, floating: where the Choristers sing from. [x0, x1, z0, z1, how high]
export const WRECKS = [[-47, -43, 24, 27, 4.4], [45, 49, 22, 25, 4.4], [-40, -36, 49, 53, 6.4], [37, 41, 51, 55, 6.4]];
export const MODULE = { x0: -9, x1: 9, z0: 65.6, z1: 67.6, high: 12 };
export const PLUG = { x: 0, y: 4, z: Z(64.9) }; // where the magnet goes
export const HILL = { x: 0, z: Z(60.5), rx: 7, rz: 5, y: 3 }; // the ring you've got to be in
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
// (two to a tier: but not at the bottom. Out there, there's nothing Vurst could do about you)
  isle(-1, 1, -32, 33, 2.8, [-22.6, 2, Z(35.4)]), isle(1, 1, 32, 33, 2.8, [22.6, 2, Z(35.4)]),
  isle(-1, 2, -24, 55, 5.2, [-14.8, 4, Z(57)]), isle(1, 2, 24, 55, 5.2, [14.8, 4, Z(57)]),
];
export const isleAt = (x, y, z) => ISLES.findIndex((o) => x > o.box[0] - 0.4 && x < o.box[1] + 0.4 && z < Z(o.box[2]) + 0.4 && z > Z(o.box[3]) - 0.4 && Math.abs(y - o.y) < 1.8);
export const FIVE_BOUNDS = [-80, 80, Z(76), -70];
export const FIVE_NAV = { minX: -33, maxX: 33, minZ: Z(69), maxZ: -150 };
// Spots with something to hide behind, on each tier, for whoever wants one: a bit off each side of everything there
export const SPOTS = [...CRATES, ...BLOCKS, ...COLUMNS].flatMap(([x0, x1, z0, z1]) => {
  const y = TIERS.findLast((t) => z0 >= t[2])[4];
  const [x, z] = [(x0 + x1) / 2, (z0 + z1) / 2];
  return [[x, y, Z(z1 + 0.9)], [x, y, Z(z0 - 0.9)], [x0 - 0.9, y, Z(z)], [x1 + 0.9, y, Z(z)]];
});

// The way up's shut till you've won where you are (the Groom, Dec 28: “seal the tiers until each fight is won”): a veil along the edge of the next tier, right across, the tunnel and all; and one in front of the module, till Fûtlong's
// dead (his, Dec 29). It only stops people: they come through it, and so does whatever anybody shoots. [x0, x1, z0, z1] of each bit of it, and how high up it starts
export const VEILS = [
  { gate: 'veil0', y: 0, bits: [[-78, 78, 26.7, 27]] },
  { gate: 'veil1', y: 4, bits: [[-78, 78, 55.1, 55.4]] },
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
  CRATES.forEach(([x0, x1, z0, z1], i) => box('deckwall', x0, x1, on(z0), on(z0) + LOW, Z(z1), Z(z0), i < SMASHED ? { gate: COVER_GATES[i] } : BURN_GATES[i - SMASHED] ? { gate: BURN_GATES[i - SMASHED] } : {}));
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
    for (const x of [x0, x1 - 0.4]) box('deckwall', x, x + 0.4, 0, HIGH - 0.35, Z(z0 + 2.45), Z(z0 + 2.05), more);
  });
  for (const x0 of WALKS.length ? [WALKS[0][0], WALKS[3][0]] : []) for (let k = 0; k < STEPS; k++) box('deckstep', x0, x0 + 3, 0, (HIGH * (STEPS - k)) / STEPS, Z(WALK_END + 0.42 * (k + 1)), Z(WALK_END + 0.42 * k));
  for (const { y, box: [x0, x1, z0, z1], wall, low, step } of ISLES) {
    box('deck', x0, x1, y - 1, y, Z(z1), Z(z0)), box('deckwall', wall[0], wall[1], y, y + TALL, Z(wall[3]), Z(wall[2]));
    for (const [a, b, c, d] of low) box('deckwall', a, b, y, y + LOW, Z(d), Z(c));
    box('deckwall', step[0], step[1], y, y + STEP, Z(step[3]), Z(step[2]));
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
    // (shoved up against something by the rest of them, closer than it's wide: it can get along it, or away from it, but no further in)
    const off = (b, px, pz) => Math.max(b.min.x - px, px - b.max.x, b.min.z - pz, pz - b.max.z);
    eachBox(x - r, z - r, x + r, z + r, (b) => (!b.people && b.max.y > h.y[i] + up && b.min.y < h.y[i] + 1.6 && !(off(b, h.x[i], h.z[i]) < r && off(b, x, z) >= off(b, h.x[i], h.z[i]) - 1e-6) ? (hit = true) : false));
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
