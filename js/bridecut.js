// The wedding, minute by minute (docs/level-2.md 5), and her end, and the launch: numbers only, no three.js. bride.js runs the clock on the
// host, says the lines and makes the noises; church.js puts everybody where they are; game.js cutCamera films it.
import { BRIDE as K, GLASS, PAD, UP } from './level2.js';

export const SHOW = {
  in: 0.4, // through the doors
  turn: 2.2, // every head in the place
  him: 5, ring: 10.6, up: 19, // he's got something to show you; and everybody stand
  doors: 22.3, face: 23.1, back: 29.1, // the doors go again; her face; and out from it
  roar: 32.3, run: 34.8, grab: 38.7, // she's off; and she's got to him
  held: 39.12, lift: 40.95, lips: 41.5, gone: 43.35, // he's in her hand; up to her mouth; at it, head first; and that's all of him
  float: 40.3, hand: 44.7, tip: 45.85, on: 46.65, cords: 47.52, point: 48.4, end: 50.2, // the ring: loose; her hand's out for it; at the end of her finger; and home
};
// How far his feet are from her lips, straight out: [s into it, m] (her model's BITE, build.py, is her hand pushing him in, as far as his hips)
export const BITE = [[SHOW.lips, 1.98], [SHOW.lips + 0.65, 1.36], [SHOW.lips + 1.3, 1.32], [SHOW.lips + 1.45, 0.72], [SHOW.lips + 1.62, 0.7], [SHOW.gone, -0.55]];
// [when, which line]
export const SAYS = [[5.2, 'wed1'], [10.6, 'wed2'], [16.1, 'wed3'], [18, 'wed4'], [24.9, 'wed5'], [35.4, 'wed6'], [39.6, 'wed7']];
// [when, what to hear]
export const NOISES = [[0.1, 'doors'], [0.8, 'organ'], [SHOW.turn, 'heads'], [SHOW.doors, 'doors'], [SHOW.face, 'chimes'], [SHOW.back + 0.5, 'sour'], [SHOW.roar + 0.4, 'roar'], [SHOW.run + 0.5, 'smash'], [SHOW.run + 1.2, 'smash'], [SHOW.run + 1.9, 'smash'], [SHOW.run + 2.6, 'smash'],
  [SHOW.held, 'grab'], [SHOW.held + 0.3, 'scream'], [SHOW.held + 1.5, 'scream'], [SHOW.lips + 1.35, 'gulp'], [SHOW.gone, 'gulp'], [SHOW.on, 'ring'], [SHOW.cords, 'cords'], [SHOW.point, 'roar']];

const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => v * v * (3 - 2 * v);
// Where she is in it, T s in: [z, what she's doing, s into that]
const [DOOR, STOP] = [K.z1 - 1.6, K.altar + 3.2];
export function herIn(T) {
  const S = SHOW;
  if (T < S.back) return [DOOR, 'Idle', T];
  if (T < S.roar) return [DOOR, 'Idle', T];
  if (T < S.run) return [DOOR, 'Roar', T - S.roar];
  if (T < S.grab) return [DOOR + (STOP - DOOR) * clamp((T - S.run) / (S.grab - S.run)) ** 1.15, 'Run', T - S.run];
  if (T < S.hand) return [STOP, 'Snatch', T - S.grab];
  return [STOP, 'Ring', T - S.hand];
}
// When she gets to z on her way up the aisle: what flies, and when
export const passes = (z) => SHOW.run + (SHOW.grab - SHOW.run) * clamp((z + 1.4 - DOOR) / (STOP - DOOR)) ** (1 / 1.15);

// The last cable's gone: she thrashes about for a bit, so whoever's inside can get out (the Groom, Dec 26). s: at least that long, and at most (then they're out anyway)
export const THROES = { least: 3.6, most: 14 };
// Her end (herend.js; his scene, Dec 26): she roars; up goes the ring, and it charges up just as it does when she's pulling you all in, purple lines and all (vortex.js), all the way (full); and it peters out, and it's
// dead; and instead there's bangs all the way down her arm and into her (POPS); what's in her has got to go somewhere, and it's Dr Quench who gets it, nobody else (his); that's all of it; over she goes, flat on her back; the magnet's off her finger, and roll s till it's stopped;
// Dr Quench sets off to her, he's there, and up he gets on top of her; and she puts her arm round him. (near: he'd got to where he can see)
export const END = { near: 2.4, raise: 2.4, full: 6, dead: 7.4, spray: 9.6, face: 10.4, empty: 13.3, fall: 13.5, ring: 15.6, roll: 5.2, walk: 19.4, lie: 22.5, back: 24.3, end: 35.9 };
// The magnet, rolling away: out off the end of her finger, round, and down the church past the pews. [x, z, how far it's come (m)], s after it's off
const ROAD = (() => {
  const P = [[K.home.x - 4.6, K.home.z - 5.9], [K.home.x - 6.4, K.home.z - 3], [K.home.x - 4, K.home.z + 5], K.loot];
  const at = (u) => [0, 1].map((n) => (1 - u) ** 3 * P[0][n] + 3 * (1 - u) ** 2 * u * P[1][n] + 3 * (1 - u) * u * u * P[2][n] + u ** 3 * P[3][n]);
  let m = 0;
  return Array.from({ length: 65 }, (_, n) => {
    const [a, b] = [at(Math.max(0, n - 1) / 64), at(n / 64)];
    return [...b, (m += Math.hypot(b[0] - a[0], b[1] - a[1]))];
  });
})();
export function rollAt(s) {
  // (it gets going, and it slows down; and the last second of it's falling over)
  const k = clamp(s / (END.roll - 0.8));
  const far = ((k < 0.2 ? k * k * 2.5 : 0.1 + (k - 0.2) - 0.5 * (k - 0.2) ** 2) / 0.58) * ROAD.at(-1)[2];
  const n = Math.max(1, ROAD.findIndex((p) => p[2] >= far - 1e-6));
  const [a, b] = [ROAD[n - 1], ROAD[n]];
  const u = clamp((far - a[2]) / (b[2] - a[2]));
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, far];
}
// How charged up it is, 0 to 1
export function chargeAt(T) {
  if (T < END.raise || T > END.dead) return 0;
  if (T < END.full) return (T - END.raise) / (END.full - END.raise);
  const k = (T - END.full) / (END.dead - END.full);
  // (it coughs, and nearly gets there again, and then it doesn't)
  return Math.max(0, (1 - k) ** 0.8 * (0.62 + 0.38 * Math.cos(k * k * 34)) - 0.06 * k);
}
// [when, which line]
export const END_SAYS = [[2.8, 'spent1'], [6.6, 'gone2'], [10.8, 'spent2'], [23.5, 'hug1'], [27.1, 'hug2'], [31.3, 'hug3']];
// What it does instead of going off (his): little explosions, down her arm from the ring and into her chest, quicker and quicker. [when, how far down (pops.js LINE), how big]
export const POPS = [
  [6.3, 0, 0.7], [6.65, 0.4, 0.6], [6.95, 0.9, 0.75], [7.2, 1.3, 0.65], [7.42, 1.7, 0.8], [7.62, 2, 0.7], [7.8, 2.35, 0.8], [7.96, 2.7, 0.75], [8.1, 3, 0.9], [8.24, 3.3, 0.8],
  [8.4, 3.6, 0.9], [8.54, 3.85, 1], [8.68, 4, 0.9], [8.8, 3.75, 1], [8.92, 4, 1.1], [9.25, 4, 2],
];
// [when, what to hear]
export const END_NOISES = [[0.1, 'roar'], [END.raise, 'pull'], [END.raise + 1.6, 'pull'], [6.1, 'fizz'], ...POPS.slice(0, -1).map(([t]) => [t, 'pop']), [END.dead - 0.1, 'ringdead'], [POPS.at(-1)[0], 'bigpop'], [END.spray, 'gurgle'], [END.spray, 'fluxed'], [END.spray + 1.5, 'fluxed'], [END.spray + 3, 'fluxed'], [END.fall + 1.15, 'flop'], [END.fall + 1.2, 'wall2'], [END.ring, 'ringoff']];
// The way out (the Groom, Dec 26: “to unjam a door for example”): the rocket's behind the wall, where there used to be a door, and there's a great round magnet in it. Whoever's got her
// magnet pulls it out, and the wall comes with it. s till it drops out of the wall; till it's rolling; till you can get past; and till it's stopped
export const PRY = { drop: 2.5, roll: 3.1, clear: 4.3, end: 5.4 };
// How hard it's pulling, 0 to 1, s into that
export const waits = (s) => (s === undefined || s > PRY.end ? 0 : Math.min(1, s / 1.2) * (s < PRY.clear ? 1 : Math.max(0, 1 - (s - PRY.clear))));
// The launch, shot by shot (liftoff.js films it): the bay shuts; you're all inside, and it counts down; they light it; from the ground, and up; past the top of the
// tower; from out at sea; inside again, holding on; out of the top of the storm; the boosters come off; the engine stops, and nobody weighs anything; and there's the cake
export const LAUNCH = { shut: 0.6, in: 2.1, light: 6.4, low: 8, up: 8.7, tower: 10.8, far: 13.2, hold: 16.2, cloud: 18.3, off: 21.8, space: 25.2, cake: 30.2, end: 37 };
export const LAUNCH_SAYS = [[2.3, 'fly1'], [26, 'fly2'], [31.4, 'fly3']];
export const COUNT = [3.4, 4.4, 5.4]; // a bell and a red lamp, three times, and then they light it
export const LAUNCH_NOISES = [...COUNT.map((t) => [t, 'count']), [LAUNCH.light, 'light'], [LAUNCH.low + 0.2, 'arms'], [LAUNCH.up, 'liftoff'], [LAUNCH.cloud + 1, 'through'], [LAUNCH.off + 0.9, 'boosters'], [LAUNCH.space, 'cutoff']];
export const rise = (T) => {
  const t = Math.max(0, T - LAUNCH.up);
  return t * t * 1.9 + t ** 3 * 0.28;
};
const A = (z) => K.altar + z;
// The shots: [when, camera, looking at, field of view]; a true at the end cuts to it, or else it glides there from the last
// Eaten twice (the Groom, Dec 25: they see it from outside: in they go, and then her blasting everybody, and back to the checkpoint). The shots of her once
// they're in: her face; and then from close behind one of the others, so you see it get them. Where they are: [x, z]
export const TWICE = ([x, z] = [GLASS, -252]) => {
  const [dx, dz] = [x - GLASS, z + 269.8];
  const l = Math.hypot(dx, dz) || 1;
  const from = (back, up, side) => [Math.max(1, Math.min(26, x + (dx / l) * back + (dz / l) * side)), UP + up, Math.min(K.z1 - 1, z + (dz / l) * back - (dx / l) * side)];
  const at = [x + (GLASS - x) * 0.3, UP + 0.7, z + (-269.8 - z) * 0.3];
  return [
    [0, [GLASS + 2.5, UP + 5.7, -264.9], [GLASS - 0.1, UP + 5.3, -269], 54, true],
    [K.ray.aim - 0.55, [GLASS + 3.4, UP + 5, -262.4], [GLASS - 0.8, UP + 6.1, -269], 56],
    [K.ray.aim - 0.5, from(3.6, 2.5, 1.5), at, 72, true],
    [8, from(3, 2.3, 1.1), at, 66],
  ];
};
export const SHOTS = {
  show: [
    [0, [GLASS, UP + 2.1, K.z1 + 4.5], [GLASS, UP + 3, -268.3], 70, true],
    [SHOW.turn - 0.1, [GLASS, UP + 2.4, K.z1 - 3.5], [GLASS, UP + 2.8, -268.3], 70],
    // (every one of them turns round to look at you)
    [SHOW.turn, [GLASS - 3, UP + 2.7, -243.7], [GLASS - 6.6, UP + 0.8, -247.9], 58, true],
    [SHOW.turn + 1.4, [GLASS - 3.2, UP + 2.6, -244.1], [GLASS - 6.4, UP + 0.8, -248.1], 52],
    [SHOW.turn + 1.45, [GLASS, UP + 2, -252.3], [GLASS, UP + 2.4, A(0)], 62, true],
    [SHOW.him - 0.2, [GLASS + 0.3, UP + 1.9, -260.3], [GLASS, UP + 2.2, A(0)], 58],
    [SHOW.him - 0.1, [GLASS + 0.55, UP + 1.62, A(3)], [GLASS, UP + 1.42, A(0)], 40, true],
    [SHOW.ring - 0.1, [GLASS + 0.3, UP + 1.6, A(2)], [GLASS, UP + 1.5, A(0)], 36],
    [SHOW.ring, [GLASS + 0.16, UP + 1.82, A(2.4)], [GLASS - 0.05, UP + 1.36, A(0.2)], 36, true],
    [SHOW.up - 1.1, [GLASS + 0.12, UP + 1.8, A(2.1)], [GLASS - 0.05, UP + 1.38, A(0.2)], 34],
    [SHOW.up - 0.5, [GLASS + 5, UP + 4.6, A(6)], [GLASS, UP + 1.6, -252.3], 62, true],
    [SHOW.doors, [GLASS + 3.6, UP + 4, A(8)], [GLASS, UP + 3, K.z1], 52],
    // her face, and only her face
    [SHOW.doors + 0.8, [GLASS + 0.12, UP + 5.2, DOOR - 4.3], [GLASS, UP + 5.13, DOOR - 0.9], 32, true],
    [SHOW.back, [GLASS - 0.12, UP + 5.2, DOOR - 3.9], [GLASS, UP + 5.15, DOOR - 0.9], 31],
    // and out
    [SHOW.roar - 0.3, [GLASS - 0.6, UP + 3.6, DOOR - 12.5], [GLASS, UP + 3.7, DOOR], 48],
    [SHOW.roar + 0.4, [GLASS - 0.6, UP + 3.4, DOOR - 12], [GLASS, UP + 4, DOOR], 46],
    [SHOW.run, [GLASS - 0.4, UP + 2.6, DOOR - 9], [GLASS, UP + 4.6, DOOR], 50],
    // (she's right behind us, all the way up)
    [SHOW.run + 0.05, [GLASS + 1.7, UP + 1.3, -252.3], [GLASS, UP + 3.4, DOOR], 66, true],
    [SHOW.run + 2, [GLASS + 1.9, UP + 1.5, -271.3], [GLASS, UP + 3.4, -252.3], 70],
    [SHOW.grab - 1.1, [GLASS + 2.4, UP + 1.6, A(3)], [GLASS, UP + 3, -266.3], 66],
    [SHOW.grab - 1.05, [GLASS - 0.5, UP + 1.55, A(3)], [GLASS + 0.12, UP + 1.3, A(0)], 46, true],
    [SHOW.grab - 0.1, [GLASS - 0.4, UP + 1.55, A(2.6)], [GLASS + 0.12, UP + 1.3, A(0)], 44],
    [SHOW.grab, [GLASS - 7.4, UP + 2.6, A(3)], [GLASS, UP + 3, A(1.4)], 62, true],
    [SHOW.lift, [GLASS - 4.6, UP + 4.4, A(-1.4)], [GLASS + 0.4, UP + 4.8, A(1.6)], 50],
    // in he goes: from the side of her, so you see all of it
    [SHOW.lips, [GLASS - 4, UP + 5.8, A(-1.3)], [GLASS, UP + 5.75, A(0.8)], 38],
    [SHOW.gone, [GLASS - 3.6, UP + 5.9, A(-1.2)], [GLASS, UP + 5.75, A(1.1)], 34],
    [SHOW.hand, [GLASS - 4.4, UP + 4.8, A(-0.8)], [GLASS + 0.2, UP + 4.9, A(1.9)], 52],
    // it comes down on to her finger, from the end of it; and there's her face, behind it
    [SHOW.hand + 0.75, [GLASS - 4, UP + 5.1, A(8.6)], [GLASS - 0.9, UP + 4.55, A(6.9)], 46, true],
    [SHOW.cords - 0.05, [GLASS - 3.5, UP + 5, A(8.4)], [GLASS - 0.9, UP + 4.5, A(6.8)], 40],
    [SHOW.cords, [GLASS + 6, UP + 1.6, -269.3], [GLASS, UP + 6, A(3)], 66, true],
    [SHOW.point - 0.2, [GLASS + 4, UP + 1.6, -269.3], [GLASS, UP + 5, A(3)], 62],
    [SHOW.point, [GLASS + 0.9, UP + 1.7, A(11)], [GLASS - 0.3, UP + 4.3, A(3)], 58, true],
    [SHOW.end, [GLASS + 0.5, UP + 1.7, A(12.4)], [GLASS - 0.3, UP + 4.3, A(3)], 60],
  ],
  fall: () => {
    const [x, z] = [K.home.x, K.home.z];
    const face = z - 4;
    return [
      // her, from down by your feet: roaring
      [0, [x - 2.4, UP + 1.1, z + 8.6], [x, UP + 4.9, z], 58, true],
      [END.raise - 0.1, [x - 2, UP + 1.2, z + 7], [x - 0.2, UP + 5.2, z], 54],
      // the ring, up in the air, and all of it building up; and it won't
      [END.raise, [x + 3.4, UP + 2.2, z + 12.4], [x - 0.6, UP + 4.6, z], 60, true],
      [END.full, [x + 1.4, UP + 2.8, z + 9.6], [x - 0.9, UP + 6, z + 1], 56],
      // down her arm it goes, and into her
      [7.3, [x + 0.6, UP + 3.6, z + 8.2], [x - 1, UP + 6.2, z + 0.8], 50],
      [8.4, [x + 0.2, UP + 3.6, z + 7.8], [x - 0.5, UP + 5.2, z + 0.4], 48],
      [END.spray - 0.05, [x + 0.2, UP + 3.4, z + 7.4], [x, UP + 4.5, z], 50],
      // all of it, at one man
      [END.spray, [x + 8.4, UP + 4, z + 12.5], [x - 0.6, UP + 2.2, z + 3], 62, true],
      [END.face - 0.05, [x + 7.6, UP + 3.6, z + 11.6], [x - 0.4, UP + 2.2, z + 3], 60],
      // and him
      [END.face, [x + 1.35, UP + 1.75, z + 5.7], [x + 0.4, UP + 1.66, z + 7.4], 42, true],
      [END.empty, [x + 1.15, UP + 1.75, z + 6.05], [x + 0.4, UP + 1.7, z + 7.4], 34],
      // over she goes
      [END.empty + 0.05, [x - 8.4, UP + 2.4, z + 3.4], [x, UP + 2.8, z - 1], 62, true],
      [END.ring - 0.5, [x - 7.8, UP + 2, z + 2.6], [x, UP + 1.6, z - 2], 60],
      // from right over her: flat out, and the ring's off
      [END.ring - 0.45, [x - 1.5, UP + 7.6, face + 1.8], [x - 1.5, UP, face + 0.1], 54, true],
      [END.ring + 1.2, [x - 1.7, UP + 6.8, face + 2], [x - 1.8, UP, face + 0.4], 54],
      // and along with it, till it's stopped
      ...[1.45, 2, 2.6, 3.2, 3.8, 4.4, END.roll - 0.1].map((s, n) => {
        const [a, b] = rollAt(s);
        return [END.ring + s, [x - 1.2 + 0.16 * n, UP + 1.5, z + 1.6 + 0.85 * n], [a, UP + 0.5, b], 50 - n, n === 0];
      }),
      // the two of them: he goes round, and up
      [END.ring + END.roll - 0.05, [x + 5.4, UP + 2.8, z + 2.6], [x + 0.8, UP + 1.1, z - 2.6], 54, true],
      [END.lie + 1.1, [x + 4.8, UP + 2.6, z + 0.6], [x + 0.4, UP + 1.5, z - 2.8], 48],
      // face to face, from the side
      [END.lie + 1.15, [x - 2.9, UP + 2.9, z - 2], [x, UP + 1.75, z - 3.1], 46, true],
      [END.back + 6.6, [x - 2.5, UP + 2.7, z - 2.1], [x, UP + 1.8, z - 3.2], 40],
      // and up, and away
      [END.back + 6.65, [x + 0.6, UP + 5.6, z - 1.8], [x + 0.1, UP + 1, z - 2.8], 48, true],
      [END.end, [x + 0.4, UP + 10, z + 0.4], [x, UP, z - 2.6], 54],
    ];
  },
};
