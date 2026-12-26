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

// Her end: it's out (0); the ring dies; she turns round, and back up to the altar; and through the wall
// Her end (herend.js): the magnet plays up, and there's time to be told to get back (the Groom, Dec 25); it quenches, comes off her finger and lands; she turns, and gets to the altar; Dr Quench comes running (from out to him), and there he is; he looks round at
// her; and down she goes, on to him, and through the wall
export const END = { field: 3.3, ring: 4.6, down: 5.4, turn: 6.8, walk: 7.2, there: 9.4, out: 10.5, him: 11.3, up: 12.4, look: 15.2, fall: 15.5, crush: 16.7, wall: 16.75, end: 19.9 };
// [when, which line]
export const END_SAYS = [[0.3, 'gone1'], [1.9, 'gone2'], [11.8, 'hug1'], [15.1, 'hug2']];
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
  fall: (b) => [
    [0, [b[0] - 3.4, UP + 2.2, b[1] + 8], [b[0] - 0.4, UP + 5.4, b[1]], 60, true],
    [END.field - 0.1, [b[0] - 3, UP + 2, b[1] + 7.4], [b[0] - 1, UP + 6.4, b[1]], 54],
    [END.ring - 0.1, [b[0] - 3.4, UP + 2, b[1] + 8.4], [b[0] - 0.8, UP + 5.8, b[1]], 60],
    [END.down - 0.15, [GLASS + 5.4, UP + 1.2, K.loot[1] + 6.2], [GLASS + 1.6, UP + 1.6, K.loot[1] + 2], 56, true],
    [END.down + 1, [GLASS + 5, UP + 1.1, K.loot[1] + 4.6], [K.loot[0] - 0.3, UP + 0.9, K.loot[1]], 46],
    [END.turn + 0.3, [GLASS + 5, UP + 1.2, K.loot[1] + 4.6], [K.loot[0] - 0.8, UP + 1.3, K.loot[1]], 50],
    // from the side of her: and who's this?
    [END.walk + 0.7, [GLASS + 5, UP + 1.7, A(3.2)], [GLASS - 1.6, UP + 3.6, A(4.6)], 66, true],
    [END.out - 0.1, [GLASS + 4, UP + 1.7, A(1.6)], [GLASS - 2.8, UP + 3.9, A(1)], 62],
    [END.him, [GLASS + 2.2, UP + 1.5, A(1.4)], [GLASS - 2.6, UP + 1.3, A(-0.7)], 54],
    [END.up, [GLASS + 0.8, UP + 1.5, A(0.9)], [GLASS - 2.7, UP + 1.3, A(-0.7)], 46],
    [END.look - 0.4, [GLASS + 1, UP + 1.5, A(0.8)], [GLASS - 2.7, UP + 1.5, A(-0.6)], 46],
    [END.look + 0.4, [GLASS + 3.6, UP + 1.5, A(1.4)], [GLASS - 2.7, UP + 2.6, A(0.2)], 62],
    // down she goes; and there's what's behind the wall
    [END.crush + 0.1, [GLASS + 2.8, UP + 1.5, A(1.7)], [GLASS - 2.2, UP + 1.1, A(-0.6)], 60],
    [END.wall + 1.1, [GLASS + 2.4, UP + 1.6, A(3.4)], [GLASS - 1, UP + 1.6, A(-3)], 66],
    [END.end, [GLASS + 0.6, UP + 2.4, A(8.4)], [GLASS, UP + 8, PAD.z], 60],
  ],
};
