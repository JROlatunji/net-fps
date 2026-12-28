// Where level 3's last fight is, now it's a gunfight (docs/level-3-gunfight.md, “The arena”; the Groom, Dec 28): three tiers, like the cake, up to the experimental module, with three ways up:
// the Gallery (close and dark), the Aisle (long and open) and the Boom (a broken beam outside, with nothing under the gaps). Plain numbers, no three.js: deckplan.js lays it down, tiersview.js draws it.
// Everything's written as it is on the plan: z's m in from the way in, and `Z` turns that into where it is. All of the numbers are Claude's, NOT approved.
import { eachBox, groundUnder } from './geo.js';

export const DOOR = -182; // where the way in comes out
export const Z = (z) => DOOR - z;
export const TIERS = [ // [x0, x1, z0, z1, y]
  [-28, 28, 0, 24, 0],
  [-22, 22, 24, 44, 2],
  [-15, 15, 44, 60, 4],
];
const RISE = 5; // m a flight of steps takes to go up a tier, and how many steps
export const STEPS = 10;
export const FLIGHTS = [[-3, 3, 0], [9, 13, 0], [-3, 3, 1], [-14, -10, 1]]; // [x0, x1, from which tier]
export const LOW = 1.3;
export const TALL = 2.6;
// To hide behind: low (you can see, shoot and jump over it) and tall. The low ones at the bottom go when Vurst goes through them: each has a gate of its own
export const CRATES = [
  [-10, -6, 6, 7.4], [6, 10, 6, 7.4], [-14, -10, 14, 15.4], [2, 6, 12.6, 14], [17, 21, 12, 13.4],
  [-9, -5, 29, 30.4], [6, 10, 31, 32.4], [-2, 2, 34.4, 35.8], [-12, -9, 49, 50.4], [9, 12, 49, 50.4],
];
export const SMASHED = 5; // how many of those can be gone through
export const BLOCKS = [[-5.4, -3.4, 16, 18], [13, 15, 15, 17], [-18, -15.5, 26.5, 29], [14, 16.5, 36, 38.5], [-7, -5, 45.4, 47], [5, 7, 45.4, 47]];
export const COVER_GATES = CRATES.slice(0, SMASHED).map((_, i) => 'crate' + i);
// The Gallery: what's round it, and how it's got into. Its floor goes up with the tiers
export const GALLERY = { x0: -28, x1: -21.4, z0: 12, z1: 38, high: 5.3, w: 0.4, front: [-26.6, -22.8], doors: [[16.6, 20.2, 0], [30, 33.4, 2]] };
export const BOOM = { x0: 29.5, x1: 33, bits: [[7, 19, 0], [22.2, 34, 2], [37.2, 50, 4]], ways: [[27.5, 29.5, 8.5, 12, 0], [21.5, 29.5, 28, 30.8, 2], [14.5, 29.5, 46.4, 49.2, 4]] };
// Wreckage, floating: where the Choristers sing from. [x0, x1, z0, z1, how high]
export const WRECKS = [[-36, -32, 26, 29, 4.4], [37, 41, 24, 27, 4.4], [-34, -30, 50, 54, 6.4], [37, 41, 52, 56, 6.4]];
export const MODULE = { x0: -9, x1: 9, z0: 59.4, z1: 61.4, high: 12 };
export const PLUG = { x: 0, y: 4, z: Z(58.7) }; // where the magnet goes
export const HILL = { x: 0, z: Z(54), rx: 7, rz: 5, y: 3 }; // the ring you've got to be in
export const inRing = (m) => m.y > HILL.y && ((m.x - HILL.x) / HILL.rx) ** 2 + ((m.z - HILL.z) / HILL.rz) ** 2 < 1;
export const RIFTS = [[-19, 2, Z(41.5)], [19, 2, Z(41.5)], [-13, 4, Z(55.5)], [13, 4, Z(55.5)]]; // [x, y, z]: where the ones who shoot come out
// Where a Chaperone stands (rites.js): down the Gallery, and out on the Boom, on the bottom tier, and then the middle one. Which way it's looking, to begin with; and somewhere to shoot it from. (The Gallery's are round the corner from
// its doors, and the Boom's are behind what's left of its side: you've got to be in there.)
export const POSTS = [
  { stand: [-22.5, 0, Z(14.3)], yaw: Math.PI / 2, spot: [-25.9, 0, Z(16.4)] },
  { stand: [31.2, 0, Z(17)], yaw: Math.PI, spot: [31, 0, Z(10.4)] },
  { stand: [-22.5, 2, Z(35.8)], yaw: Math.PI / 2, spot: [-25.9, 2, Z(33.4)] },
  { stand: [31.2, 2, Z(24.2)], yaw: 0, spot: [31, 2, Z(29.4)] },
];
// What's floating off either side, two to a tier (the Groom, Dec 28: “the sides of the platform off in space should also be jump packable to and serve a purpose, with enemies there as well as vantage points for shooting”).
// box: [x0, x1, z0, z1], y. A wall along the near side, so whoever's on it can't be got at from the deck, with a gap at each end; a step up against it, to shoot over it from; low things to hide behind; a post for a Chaperone; and where to jump from and to, there and back
const isle = (e, tier, x, z0, y, from) => { // e: -1 the left, 1 the right; x: its near edge; from: where on the deck you go from
  const [far, z1] = [x + e * 10, z0 + 10];
  const X = (m) => x + e * m; // (m in from the near edge)
  const span = (a, b, c, d) => [Math.min(X(a), X(b)), Math.max(X(a), X(b)), c, d];
  return { e, tier, y, box: [Math.min(x, far), Math.max(x, far), z0, z1], wall: span(1.6, 2, z0 + 2.4, z1 - 2.4), step: span(2, 4, z0 + 5.4, z0 + 7.6), low: [span(4.6, 5.8, z0 + 1, z0 + 3.4), span(5.4, 6.6, z1 - 3.2, z1 - 0.8)], post: [X(3), y, Z(z0 + 3.9)], yaw: (e * Math.PI) / 2,
    spots: [[X(7), y, Z(z0 + 2.2)], [X(7.6), y, Z(z1 - 2)], [X(3.4), y, Z(z0 + 1.3)], [X(8.4), y, Z(z0 + 5)]], land: [X(3.6), y, Z(z0 + 1.6)], over: [X(1), y, Z(z0 + 1.3)], from };
};
export const ISLES = [
  isle(-1, 0, -38, 2, 1, [-26.8, 0, Z(5)]), isle(1, 0, 43, 5, 1.5, [32, 0, Z(9.6)]),
  isle(-1, 1, -32.5, 33.2, 2.8, [-20.8, 2, Z(41)]), isle(1, 1, 43.5, 22.5, 2.8, [32, 2, Z(28.4)]),
  isle(-1, 2, -26, 54.5, 5.2, [-13.8, 4, Z(55.5)]), isle(1, 2, 26, 54.5, 5.2, [13.8, 4, Z(55.5)]),
];
export const isleAt = (x, y, z) => ISLES.findIndex((o) => x > o.box[0] - 0.4 && x < o.box[1] + 0.4 && z < Z(o.box[2]) + 0.4 && z > Z(o.box[3]) - 0.4 && Math.abs(y - o.y) < 1.8);
export const SCREENS = [[29.5, 29.8, 12.4, 19, 0], [29.5, 29.8, 22.2, 27.6, 2]]; // up the near side of the Boom, so he can't be got at from the deck: [x0, x1, z0, z1, y]
// Rails, now that there's a reason to be out there: along the outside of the Boom, and both sides of the ways on to it. (Not where it's snapped: you can still jump those.) [x0, x1, z0, z1, y]
export const RAILS = [
  ...BOOM.bits.map(([z0, z1, y]) => [BOOM.x1 - 0.15, BOOM.x1, z0, z1, y]),
  ...BOOM.ways.flatMap(([x0, x1, z0, z1, y]) => [[Math.max(x0, y === 0 ? 28 : y === 2 ? 22 : 15), x1, z0, z0 + 0.15, y], [Math.max(x0, y === 0 ? 28 : y === 2 ? 22 : 15), x1, z1 - 0.15, z1, y]]),
  // (and the near side of it, where there's neither a way nor a screen)
  [29.5, 29.65, 7, 8.5, 0], [29.5, 29.65, 12, 12.4, 0], [29.5, 29.65, 27.6, 28, 2], [29.5, 29.65, 30.8, 34, 2], [29.5, 29.65, 37.2, 46.4, 4], [29.5, 29.65, 49.2, 50, 4],
];
export const DOMES = [[0, 2, Z(28)], [-6.5, 4, Z(51.5)], [6.5, 4, Z(51.5)]]; // where a Watcher's dome comes down: the Aisle, and either side of the hill
export const FIVE_BOUNDS = [-80, 80, Z(70), -70];
export const FIVE_NAV = { minX: -37, maxX: 42, minZ: Z(63), maxZ: -150 };
// Spots with something to hide behind, on each tier, for whoever wants one: a bit off each side of everything there
export const SPOTS = [...CRATES, ...BLOCKS].flatMap(([x0, x1, z0, z1]) => {
  const y = TIERS.findLast((t) => z0 >= t[2])[4];
  const [x, z] = [(x0 + x1) / 2, (z0 + z1) / 2];
  return [[x, y, Z(z1 + 0.9)], [x, y, Z(z0 - 0.9)], [x0 - 0.9, y, Z(z)], [x1 + 0.9, y, Z(z)]];
});

// The way up's shut till you've won where you are (the Groom, Dec 28: “seal the tiers until each fight is won”): a veil along the edge of the next tier, right across, the Gallery and the Boom and all. It only stops
// people: they come through it, and so does whatever anybody shoots. [x0, x1, z0, z1] of each bit of it, and how high up it starts
export const VEILS = [
  { gate: 'veil0', y: 0, bits: [[-78, 28.2, 23.7, 24], [28, 28.2, 19.4, 24], [28, 78, 19.4, 19.7]] },
  { gate: 'veil1', y: 2, bits: [[-78, 22.2, 43.7, 44], [22, 22.2, 34.4, 44], [22, 78, 34.4, 34.7]] },
];
export const VEIL_GATES = VEILS.map((o) => o.gate);
export const sealed = (V) => ({ bottom: 0, vurst: 0, middle: 1 })[V.leg] ?? -1; // which of them you're up against

export function layTiers({ box }) {
  for (const { gate, y, bits } of VEILS) for (const [x0, x1, z0, z1] of bits) box('deckwall', x0, x1, y - 12, y + 16, Z(z1), Z(z0), { gate, people: true });
  for (const [x0, x1, z0, z1, y] of TIERS) box('deck', x0, x1, -1, y, Z(z1), Z(z0));
  const flight = (x0, x1, z0, y) => { for (let k = 0; k < STEPS; k++) box('deckstep', x0, x1, y, y + (2 * (k + 1)) / STEPS, Z(z0 + (RISE * (k + 1)) / STEPS), Z(z0 + (RISE * k) / STEPS)); };
  for (const [x0, x1, n] of FLIGHTS) flight(x0, x1, TIERS[n][3] - RISE, TIERS[n][4]);
  CRATES.forEach(([x0, x1, z0, z1], i) => { const y = TIERS.findLast((t) => z0 >= t[2])[4]; box('deckwall', x0, x1, y, y + LOW, Z(z1), Z(z0), i < SMASHED ? { gate: COVER_GATES[i] } : {}); });
  for (const [x0, x1, z0, z1] of BLOCKS) { const y = TIERS.findLast((t) => z0 >= t[2])[4]; box('deckwall', x0, x1, y, y + TALL, Z(z1), Z(z0)); }
  // the Gallery
  const G = GALLERY;
  const wall = (x0, x1, z0, z1, y0 = 0, y1 = G.high) => box('deckwall', x0, x1, y0, y1, Z(z1), Z(z0));
  wall(G.x0 - G.w, G.x0, G.z0, G.z1, -1), wall(G.x0 - G.w, G.x1 + G.w, G.z1, G.z1 + G.w, -1);
  wall(G.x0 - G.w, G.front[0], G.z0, G.z0 + G.w), wall(G.front[1], G.x1 + G.w, G.z0, G.z0 + G.w), wall(G.front[0], G.front[1], G.z0, G.z0 + G.w, 2.8);
  let from = G.z0;
  for (const [a, b, y] of G.doors) wall(G.x1, G.x1 + G.w, from, a), wall(G.x1, G.x1 + G.w, a, b, y + 2.7), (from = b);
  wall(G.x1, G.x1 + G.w, from, G.z1);
  box('deckwall', G.x0 - G.w, G.x1 + G.w, G.high, G.high + 0.4, Z(G.z1 + G.w), Z(G.z0));
  flight(G.x0, G.x1, 24, 0), box('deck', G.x0, -22, -1, 2, Z(G.z1), Z(24 + RISE)), box('deck', G.x0, -22, -1, 0, Z(24 + RISE), Z(24));
  box('deckwall', G.x0, G.x0 + 2.4, 0, LOW, Z(22), Z(20.8));
  // the Boom, and the ways off it
  for (const [z0, z1, y] of BOOM.bits) box('deck', BOOM.x0, BOOM.x1, y - 1, y, Z(z1), Z(z0));
  for (const [x0, x1, z0, z1, y] of BOOM.ways) box('deck', x0, x1, y - 0.5, y, Z(z1), Z(z0));
  for (const [x0, x1, z0, z1, y] of SCREENS) box('deckwall', x0, x1, y, y + TALL, Z(z1), Z(z0));
  for (const [x0, x1, z0, z1, y] of RAILS) box('deckwall', x0, x1, y, y + LOW, Z(z1), Z(z0));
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
