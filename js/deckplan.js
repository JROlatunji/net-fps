// Level 3's three decks (docs/level-3.md, “The fights”) as plain numbers, with no three.js in them and nothing imported: after the jumps, and laid out on the ordinary map, so
// everything that works anywhere else (the horde, finding the way, bots, specials) works here. You go from +Z to -Z. Each is flat, with an edge all the way round it that you can be
// knocked off, and a short way through a module between one and the next. Sizes are Claude's, NOT approved. decks.js is what happens, decksview.js what you see.
export const DECKS_CP = 25; // their checkpoints (level1.js CHECKPOINTS): this one, and the two after it
export const VOID = -60; // m: there's no ground out here. You're long gone by then
export const LOST = -7; // m down that the magnet's got you
// x0..x1, z0..z1: where you can stand; rail: where the magnet's plugged in, and you come back to; lords: where they're knelt (which way: at the far end, their backs to you)
export const DECKS = [
  { x0: -13, x1: 13, z0: -132, z1: -106, rail: [4.5, 0, -108.6], lords: [['carver', 0, -126.5, 1]] },
  { x0: -15, x1: 15, z0: -172, z1: -142, rail: [5, 0, -144.6], lords: [['starer', 0, -166, 1]], choir: [-7, 7, -160] },
  { x0: -20, x1: 20, z0: -220, z1: -182, rail: [5.5, 0, -184.8], lords: [['carver', -13, -201, 0], ['starer', 0, -206, 0], ['master', 13, -202, 0]], choir: [6.5, 18.5, -196] },
];
export const ALTAR = { x: 0, z: -215.5, w: 3.2, d: 1.5, h: 1 }; // (half as wide, half as deep, how high)
const WAY = 2.2; // half the width of the ways between
export const WAYS = [[-106, -94], [-142, -132], [-182, -172]]; // [z0, z1] of the way in to each
const TALL = 3.4;
// Which gates are where: in to each (shut behind you, once it's started), and out of it (shut till it's all dead)
export const IN = ['deckIn1', 'deckIn2', 'deckIn3'];
export const OUT = ['deckOut1', 'deckOut2'];
export const DECK_GATES = [...IN, ...OUT, 'deckRoom'];
// The room you're all in before the first of them (the Groom, Dec 27): just like the one at the bottom of the leap of faith (leaps.js, section 11), but none of the jumps are here. The way on's
// blown open a moment after you've come to in it. Drawn by anteroom.js. rail: the magnet's holder, as it was in there
export const ROOM = { x0: -7.4, x1: 7.4, z0: -93.4, z1: -76.4, high: 5.4, door: 1.9, gate: 'deckRoom', opens: 1.6, rail: [0, 0, -78.9] };
// The last deck's one big fight (the Groom, Dec 27: “a straight up tactical fun fight”, no puzzles; finale.js): what's been dragged out on to it to hide behind, low (you can see and
// jump over) and tall; two nooks along the sides, with a way in too narrow for the three; and two ledges at the back the Choir sing from, that the suit gets you up on to.
// [x0, x1, z0, z1, how high]. Where they are and how big is Claude's, NOT approved
export const COVER = [
  [-9, -6.6, -190.4, -189.2, 1.3], [6.6, 9, -190.8, -189.6, 1.3], [-2.6, 2.6, -196.8, -195.8, 1.3],
  [-11.6, -9.6, -208, -205.6, 2.4], [9.6, 11.6, -208.6, -206.2, 2.4], [-6.4, -4.4, -212, -210.8, 1.3], [4.4, 6.4, -212.4, -211.2, 1.3],
];
export const NOOKS = [-1, 1].map((e) => ({ e, x0: e < 0 ? -20 : 15.5, x1: e < 0 ? -15.5 : 20, z0: -199, z1: -193, gap: [-196.7, -195.3], high: 2.2 })); // (the gap: where you get in)
export const PERCHES = [-1, 1].map((e) => ({ x0: e < 0 ? -19.5 : 16.5, x1: e < 0 ? -16.5 : 19.5, z0: -209, z1: -206, top: 2.2 }));
// (all of that, as boxes: the walls of the nooks, either side of the way in, and at the back, so the ledges can't see in)
export const STANDS = [
  ...COVER,
  ...NOOKS.flatMap(({ e, x0, x1, z0, z1, gap, high }) => { const x = e < 0 ? [-15.9, -15.5] : [15.5, 15.9]; return [[...x, z0, gap[0], high], [...x, gap[1], z1, high], [x0, x1, z0 - 0.4, z0, high]]; }),
  ...PERCHES.map(({ x0, x1, z0, z1, top }) => [x0, x1, z0, z1, top]),
];
export const DECK_BOUNDS = [-32, 32, -232, -70];
export const DECK_AID = [[-10.5, -119], [10.5, -119], [-12.5, -157], [12.5, -150], [-17.5, -190], [17.5, -188], [-17.5, -213], [17.5, -213]].map(([x, z]) => ({ x, y: 0, z }));

export function layDecks({ box, pit }) {
  pit(-90, 90, -290, -60, VOID);
  for (const { x0, x1, z0, z1 } of DECKS) box('deck', x0, x1, -1, 0, z0, z1);
  WAYS.forEach(([z0, z1], i) => {
    box('deckway', -WAY, WAY, -1, 0, z0, z1);
    for (const e of [-1, 1]) box('deckwall', e < 0 ? -WAY - 0.4 : WAY, e < 0 ? -WAY : WAY + 0.4, -1, TALL, z0, z1);
    box('deckwall', -WAY - 0.4, WAY + 0.4, TALL, TALL + 0.4, z0, z1);
    box('deckgate', -WAY, WAY, 0, TALL, z0, z0 + 0.4, { gate: IN[i] });
    if (i) box('deckgate', -WAY, WAY, 0, TALL, z1 - 0.4, z1, { gate: OUT[i - 1] });
  });
  // the room: its floor, its walls, the way out, and a long bench down each side
  const { x0, x1, z0, z1, high, door, gate } = ROOM;
  const front = z0 - 0.6;
  box('deck', x0 - 0.4, x1 + 0.4, -1, 0, front, z1 + 0.4);
  for (const e of [-1, 1]) {
    const side = (a, b) => (e < 0 ? [-b, -a] : [a, b]);
    box('deckwall', ...side(x1, x1 + 0.4), 0, high, front, z1 + 0.4);
    box('deckwall', ...side(door, x1), 0, high, front, z0);
    box('deckbench', ...side(6, 7), 0, 0.5, -90.9, -78.9);
  }
  box('deckwall', -door, door, TALL, high, front, z0);
  box('deckwall', x0, x1, 0, high, z1, z1 + 0.4);
  box('deckwall', x0 - 0.4, x1 + 0.4, high, high + 0.4, front, z1 + 0.4);
  box('deckgate', -door, door, 0, TALL, front + 0.1, z0 - 0.1, { gate });
  box('altar', ALTAR.x - ALTAR.w, ALTAR.x + ALTAR.w, 0, ALTAR.h, ALTAR.z - ALTAR.d, ALTAR.z + ALTAR.d);
  for (const [x0, x1, z0, z1, h] of STANDS) box('deckwall', x0, x1, 0, h, z0, z1);
}

export const onDeck = (n, x, z, e = 0) => { const o = DECKS[n]; return x > o.x0 + e && x < o.x1 - e && z > o.z0 + e && z < o.z1 - e; };

// Your suit, on a deck: the same jump, push and jets as on the jumps (leaps.js step: P is its numbers), but on the ordinary map (sim.js stepPlayer). Before and after you're moved
export function suitUpwards(s, input, dt, P, still) {
  const tap = Boolean(input.jump) && !s.jh && !still;
  const left = s.g || (s.gr ?? 0) > 0;
  (s.jh = input.jump && !still ? 1 : 0), (s.fl = 0), (s.fu ??= P.fuel);
  s.gr = s.g ? P.grace : Math.max(0, (s.gr ?? 0) - dt);
  if (tap && left) (s.vy = P.jump), (s.g = 0), (s.gr = 0);
  else if (tap && !s.ju) (s.vy = P.push), (s.ju = 1);
  s.vy -= P.g * dt;
  const jets = -P.sink + ((P.lift + P.sink) * s.fu) / P.fuel;
  if (!s.g && s.ju && s.jh && s.fu > 0 && s.vy < jets) (s.vy = Math.min(jets, s.vy + 26 * dt)), (s.fl = s.bu = 1);
  if (s.bu) s.fu = Math.max(0, s.fu - dt);
  s.vy = Math.max(s.vy, -30);
}
export function suitLanded(s, P) {
  if (s.g) (s.ju = s.bu = 0), (s.fu = P.fuel);
}
