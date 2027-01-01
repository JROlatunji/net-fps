// Level 3's jumps (docs/level-3.md, "The jumps"), worked out with the Groom on Dec 26, 2026: where everything is, how it moves, how you jump, and somebody running the
// whole of it. Plain numbers, no three.js. This is the only copy: the game plays by it (sim.js, leapsrun.js; leapsview.js draws it), and so do the page he tried it on and
// what checks it: scripts/jumps (check.cjs: every jump can be done. cheat.cjs: nothing can be missed out. Run both after any change). Metres. y is where your feet are.
// Laying it out takes a moment, so it's done the first time anybody asks: leaps().
let made = null;
export const leaps = () => (made ??= lay());
function lay() {

  const root = {}; // (sift: cheat.cjs takes boxes away to go faster)
  // Jump; press again in the air for a push; and keep hold of it, and your suit's jets hold you up: a bit of a climb to begin with (lift),
  // less and less, till they're only letting you down slowly (sink), and then they've run out
  const P = { g: 9, jump: 6, push: 4.45, walk: 5.5, run: 8.5, air: 7, float: 5, lift: 0.8, sink: 1.5, fuel: 3.2, r: 0.35, tall: 1.75, step: 0.45, grace: 0.15 };
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
  const jets = (left) => lerp(-P.sink, P.lift, left / P.fuel); // how fast they'd have you going up, with that much left
  const mod = (a, n) => ((a % n) + n) % n;

  // --- The route, in order. Each stretch is laid out as you walk it: f, how far on; r, how far to the right; u, how high. from(): where it starts, and which way
  // it faces (0: -Z, 1: +X, 2: +Z). What you do goes in ROUTE, next to what you do it on ---
  const [B, CYL, PUSH, RAILS, CULT, ROUTE, SPOT, TILT, GATE, BLAST, RING, PORTAL, SHAFT, GUN, PADS, FLAP, DRESS, FRAME, CAPS] = Array.from({ length: 19 }, () => []);
  const WAY = [[[0, -1], [1, 0]], [[1, 0], [0, 1]], [[0, 1], [-1, 0]]];
  let [O, H, SEC, UP] = [[0, 0], 0, 1, 0];
  const from = (x, z, h, up = 0) => ((O = [x, z]), (H = h), (UP = up)); // (up: everything after's that much higher)
  const w = (f, r, u) => { const [a, b] = WAY[H]; return [O[0] + a[0] * f + b[0] * r, u + UP, O[1] + a[1] * f + b[1] * r]; };
  const span = (f0, f1, r0, r1) => { const [a, b] = [w(f0, r0, 0), w(f1, r1, 0)]; return { x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]), z0: Math.min(a[2], b[2]), z1: Math.max(a[2], b[2]) }; };
  const box = (f0, f1, r0, r1, u0, u1, m = 'wall') => { const b = { ...span(f0, f1, r0, r1), y0: u0 + UP, y1: u1 + UP, m }; B.push(b); return b; };
  const slab = (f0, f1, r0, r1, u, m = 'lit', th = 0.7) => box(f0, f1, r0, r1, u - th, u, m); // (lit: the cult's light on it, and that's the way on)
  const tunnel = (f0, f1, r0, r1, u, h, m = 'inside') => { slab(f0, f1, r0, r1, u, 'floor', 0.4), box(f0, f1, r0 - 0.4, r0, u, u + h, m), box(f0, f1, r1, r1 + 0.4, u, u + h, m), box(f0, f1, r0 - 0.4, r1 + 0.4, u + h, u + h + 0.4, m); };
  // a wall across, with a hole in it
  const across = (f, r0, r1, u0, u1, h0, h1, v0, v1, m = 'wall', th = 1) => { box(f, f + th, r0, h0, u0, u1, m), box(f, f + th, h1, r1, u0, u1, m), (box(f, f + th, h0, h1, u0, v0, m).sill = true), box(f, f + th, h0, h1, v1, u1, m); };
  const rail = (f, r, u, turn = 0) => RAILS.push([...w(f, r, u), [0, -1.5708, 3.1416][H] - turn, SEC]);
  // out of the wall at r, pushing you to the left (side 1) or the right (-1). w: how long a piece of the ledge it sweeps; slow: s to come out
  const pusher = (f, r, u, side, late, o = {}) => { const n = WAY[H][1].map((v) => v * -side); PUSH.push({ c: w(f, r, u), n, a: WAY[H][0], late, w: 2.4, h: 2.4, far: 3.4, up: 6, down: 5, blow: 17, every: 4.6, hold: 0.8, slow: 0.12, ...o }); };
  // a floor that tips. n: which way's down (1: right, -1: left); a: how far; and if there's every, by the clock
  const tilt = (f0, f1, r0, r1, u, n, a, o = {}) => TILT.push({ ...span(f0, f1, r0, r1), y: u + UP, h: w(f0, n > 0 ? r0 : r1, 0), n: WAY[H][1].map((v) => v * n), wide: r1 - r0, a, ...o });
  const gate = (f, r0, r1, u, h, late, o = {}) => GATE.push({ ...span(f, f + (o.thick ?? 0.4), r0, r1), y0: u + UP, y1: u + h + UP, along: WAY[H][0][0] ? 0 : 2, late, every: 5, open: 2.6, ...o });
  // a piece of the sloping ground, that swings up on its top edge till it's level, and stays; and then it's ground again, and you're sliding. r: where its top edge is;
  // long: how far it sticks out when it's level; side: which way that is (-1: to the left)
  const flap = (f0, f1, r, u, side, late, o = {}) => FLAP.push({ ...span(f0, f1, Math.min(r, r + side * (o.long ?? 3.8)), Math.max(r, r + side * (o.long ?? 3.8))), h: w((f0 + f1) / 2, r, u), y: u + UP, n: WAY[H][1].map((v) => v * side), wide: f1 - f0, long: 3.8, late, every: 8, stay: 4.6, ...o });
  // the rest of the station, that you never touch: girders, cans, sails. [what, from, to, how big]
  const girder = (a, b, k = 1.6) => DRESS.push(['girder', w(...a), w(...b), k]), can = (a, b, k) => {
    const [p, q] = [w(...a), w(...b)], x = Math.abs(p[0] - q[0]) > 0.1, e = 0.4 * k;
    DRESS.push(['can', p, q, k]);
    for (let i = 0; i < 8; i++) { const [y0, y1] = [-k + (i * k) / 4, -k + ((i + 1) * k) / 4], h = Math.sqrt(k * k - Math.min(Math.abs(y0), Math.abs(y1)) ** 2) * 0.97, [u, v] = x ? [e, h] : [h, e]; B.push({ x0: Math.min(p[0], q[0]) - u, x1: Math.max(p[0], q[0]) + u, z0: Math.min(p[2], q[2]) - v, z1: Math.max(p[2], q[2]) + v, y0: p[1] + y0, y1: p[1] + y1, m: 'can' }); }
  }, sails = (a, b, k = 7) => DRESS.push(['sail', w(...a), w(...b), k]);
  // a light round a way in, so you can see it is one. [middle of the bottom of it, how wide, how high, which way it's facing]
  const door = (f, r0, r1, u, h) => FRAME.push([w(f, (r0 + r1) / 2, u), r1 - r0, h, H]);
  const op = (...a) => ROUTE.push([SEC, ...a]);
  const go = (f, r, u, v) => op('walk', w(f, r, u), v), hop = (f, r, u, name) => op('jump', w(f, r, u), name), look = (s, f, r, u) => op('stand', s, w(f, r, u)), drop = (f, r, u) => op('drop', w(f, r, u));
  const slip = (fn, stay = 0) => { const at = ROUTE.length; fn(); ROUTE.push([SEC, 'chain', ROUTE.splice(at), stay]); };
  const sign = (f, r, u) => SPOT.push(w(f, r, u));

  // 1. (0:00) Out through a hole in the hull. (0:06) Over the first gap, between two uprights: too far either way and you've hit one.
  // (0:21) And the first leap down, over to a shelf on the left
  from(0, 0, 0), sign(22, 0, 9);
  // The rocket's airlock (the Groom, Dec 26): and the first jump of all's in it, over a pit you can't come to any harm in. It's how you learn, so there's no way over but to jump and use
  // your jets (his, Dec 27): too far without them (12.3 m: 11 could just be done, at a run, jumping late), and nearly twice as deep as you can get up with them (3.4). The stairs are on the side you start from,
  // and only there (his): from the bottom, along under the edge you jump from, and up on to it
  const PIT = -6.2;
  slab(-20, -14, -3, 3, 0, 'floor', 0.4), slab(-14, -1.7, -3, 3, PIT, 'floor', 0.4), slab(-1.7, 3, -3, 3, 0, 'floor', 0.4), can([-40, 0, 1], [-25, 0, 1], 5);
  box(-20, -14, -3, 3, PIT - 0.4, -0.4, 'inside'), box(-1.7, 3, -3, 3, PIT - 0.4, -0.4, 'inside'), box(-20.4, -20, -3.4, 3.4, PIT - 0.4, 7, 'inside');
  for (let i = 0; i < 13; i++) box(-14, -12.9, -3 + 0.38 * i, -2.62 + 0.38 * i, PIT, (PIT * (i + 1)) / 14, 'floor'); // (and room at the foot of them to turn on to them)
  for (const e of [-3.4, 3]) { box(-20, 3, e, e + 0.4, PIT - 0.4, 0.9, 'inside'), box(-20, 3, e, e + 0.4, 3, 7, 'inside'), box(-20, 3, e + 0.15, e + 0.25, 0.9, 3, 'glass'); for (const f of [-20, -16.5, -12.7, -8.9, -5.1, -1.3, 2.4]) box(f, f + 0.6, e, e + 0.4, 0.9, 3, 'inside'); }
  box(-20, 3, -3, 3, 6.6, 7, 'inside'), box(-20.4, 3, -3.4, 3.4, 7, 7.3, 'hull');
  across(3, -5, 5, -3, 7.3, -1.5, 1.5, 0, 3.1, 'hull', 0.6), slab(3, 3.6, -1.5, 1.5, 0, 'floor', 0.4), door(3.65, -1.5, 1.5, 0, 3.1);
  slab(3.6, 6.4, -1.1, 1.1, 0, 'floor'), box(11, 12, 2.7, 7, -8, 10, 'hull'), box(11, 12, -4, 0.7, -8, 10, 'hull'), slab(17.6, 26.4, 2.9, 4.5, -0.8), box(16, 28, 4.5, 9, -6, 4, 'hull'), slab(40, 48, -9, -6.6, -9), box(38, 82, -15, -9, -15, -3, 'hull');
  girder([-6, 9, 9], [150, 26, 9]), girder([-30, -24, -18], [120, -24, -18]), sails([10, 26, 9], [10, 60, 16]), sails([60, 34, 9], [60, 70, 16]), sails([20, -26, -18], [20, -62, -10]), sails([80, -26, -18], [80, -62, -10]), can([36, -17, -9], [84, -17, -9], 5), girder([22, 9, 2], [22, 20, 8]);
  rail(-15, 0, 0); // (the Groom, Dec 27: 10 of them, out of 23)
  look(0.8, -3, 0, 1), go(-14.5, -0.3, 0), hop(-0.4, -0.4, 0, 'Over the pit, in the airlock: it can do you no harm'), look(0.6, 3, 0, 1), go(5.9, 0.2, 0), look(0.8, 18, 3.6, 0), hop(18.6, 3.7, -0.8, 'Over the first gap, between the uprights'), go(25.8, 3.5, -0.8), look(1.2, 42, -7.6, -8), hop(41, -7.6, -9, 'The first leap down, over to the left'), go(45, -7.8, -9);
  // 2. (0:27) A corridor there's barely room for one of you in. (0:33) The first blocks. (0:45) A massive leap down, right over to the other side, on to a shelf with
  // more of them; (0:50) and past those
  (SEC = 2), sign(88, 0, -2);
  door(47.95, -8.3, -7.3, -9, 2.1), tunnel(48, 60, -8.3, -7.3, -9, 2.1), box(48, 60, -6.9, 1, -17, -4, 'hull'), box(48, 60, -9, -6.9, -6.5, -4, 'hull'), slab(60, 78, -9, -7, -9), slab(94, 114, 5.6, 8.2, -21), box(92, 116, 8.2, 14, -28, -14, 'hull'), can([90, 17, -21], [118, 17, -21], 5), girder([104, 14, -16], [104, 25, 8]);
  const RAM = { h: 3, far: 2, slow: 0.3 };
  for (const [f, late] of [[65.5, 0], [72, 2.3]]) { pusher(f, -9, -9, -1, late, RAM); }
  for (const [f, late] of [[97.6, 1], [103.4, 3.2], [109, 0.4]]) { pusher(f, 8.2, -21, 1, late, { ...RAM, far: 2.6, up: 9 }); }
  rail(49.5, -7.8, -9);
  go(49, -7.8, -9), go(62.4, -7.8, -9);
  for (const f of [68.7, 75.4]) slip(() => go(f, -7.9, -9));
  go(77.5, -7.6, -9), look(1.6, 98, 6.8, -20), slip(() => hop(95, 6.6, -21, 'The massive leap, right across, down between the blocks'), 0.5);
  for (const f of [100.5, 106.2, 112]) slip(() => go(f, 6.8, -21));
  go(113.6, 6.2, -21);
  // 3. (0:53) Out, down, and back over to the left: a thing sticking out. (1:07) Way out to the right, way down, and hardly any of it. (1:14) And left again, to the corner
  (SEC = 3), sign(150, 0, -22);
  slab(129, 132.6, -8, -2, -30), slab(132.6, 141.4, -7.4, -5.6, -29.7, 'lit', 1), box(127, 143, -15, -8, -35, -24, 'hull'), slab(161, 168, 5.4, 6.5, -44, 'lit', 0.6), box(163.9, 164.9, 5.65, 6.25, -48, -44.6, 'post'), slab(184, 197, -8, -4, -46);
  // (what holds up the little ones, here and in 5, is a module right under them, and a neck up out of it. Not an arm out to the side: that looked like a way across. The Groom, Dec 27)
  can([158, 5.95, -50.5], [171, 5.95, -50.5], 3), can([124, -18, -29], [146, -18, -29], 5), girder([134, -15, -26], [134, -24, -18]), girder([164.3, 30, -44.7], [164.3, 30, 2]), girder([120, -24, -18], [184, -24, -40]), sails([161, 32, -44], [161, 66, -40]), sails([160, -26, -32], [160, -58, -28]);
  rail(139.6, -6.4, -29.7), rail(186, -5, -46);
  look(1.4, 130, -4, -29), hop(130.2, -3.4, -30, 'Out and down, back over to the left'), go(131.8, -6.4, -30), go(141, -6.3, -29.7), look(1.6, 163, 6, -43), hop(161.9, 5.95, -44, 'Way out and way down, to the thin one'), go(167.6, 5.95, -44), look(1, 186, -6, -45), hop(185.4, -5.7, -46, 'Left again, to the corner'), go(195.6, -5.8, -46);
  // 4. (1:32) Round the corner. (1:45) A ledge as wide as you are, and a roof on it, so there's no jumping. (1:53) And blocks nearly as long as the time you've got
  from(-4, -195, 1), (SEC = 4), sign(28, -6, -34);
  box(0, 60, 0, 9, -53, -38, 'hull'), slab(0, 57, -1.1, 0, -46, 'black'), box(0, 57, -1.5, 0, -43.95, -43.2, 'blocks'), box(0, 9, -1.5, -1.1, -46.7, -43.2, 'blocks'), slab(57, 60.5, -4.4, 0, -46);
  can([20, 17, -45], [62, 17, -45], 6.5), sails([40, 26, -45], [40, 70, -40]), door(-0.05, -1.1, 0, -46, 2.05);
  for (const [f, late] of [[12.4, 0], [17.4, 2.2]]) { pusher(f, 0, -46, 1, late, { h: 2, far: 1.1, slow: 0.3 }); }
  for (const [f, wide, late] of [[25.4, 9, 0], [37.4, 10, 1.4], [49.4, 9, 2.6]]) { pusher(f, 0, -46, 1, late, { w: wide, h: 2, far: 1.1, every: 4, hold: 1, slow: 0.55 }); }
  go(5, -0.55, -46), go(10.4, -0.55, -46);
  for (const f of [14.9, 19.8]) slip(() => go(f, -0.55, -46));
  for (const f of [31.2, 43.6, 55.4]) slip(() => go(f, -0.55, -46, 8.2));
  // 5. (2:14) Across, to the left. (2:20) Over something tall, that slopes: stand about on it and you're off. (2:27) A lift, over on the right: land on it, and up.
  // (2:39) Off that, left, on to next to nothing
  (SEC = 5), sign(92, -9, -28);
  box(73, 96, -25, -18, -54, -39, 'hull'), slab(75, 94, -18, -16, -47), box(104.4, 110.6, -3, 3, -54, -28, 'hull'), slab(121, 122.6, -15, -13.4, -34, 'lit', 0.5), box(121.45, 122.15, -14.55, -13.85, -38.5, -34.5, 'post'), slab(138, 145, -6.4, -3.4, -34.4);
  can([116, -14.2, -40.6], [127.6, -14.2, -40.6], 2.6), can([70, -29, -46], [96, -29, -46], 6), girder([60, -34, -36], [150, -34, -36]), girder([107.5, 3, -40], [107.5, 14, -45]), sails([84, -36, -36], [84, -76, -30]), sails([124, -36, -36], [124, -76, -30]);

  tilt(80.6, 84.6, -18, -15.6, -43.7, 1, 0.5);
  for (let i = 0; i < 6; i++) box(80.8, 84.4, -18 + 0.4 * i, -17.6 + 0.4 * i, -47, -44 - 0.546 * 0.4 * (i + 1), 'dome');
  const LIFT = { ...span(106, 109, -6, -3.1), low: -47.4, high: -34, every: 11, hold: 2.8, move: 2.7 };
  rail(76, -17.4, -47);
  go(60.1, -3.8, -46), look(1.3, 76, -16, -46), hop(75.9, -16.8, -47, 'Across, to the ledge on the left'), go(78.6, -17, -47), look(0.5, 82, -17, -44), hop(82.2, -17, -44.25, 'Up on to the slope'), hop(87, -17, -47, 'And off it, before it has you off'), go(93.6, -16.6, -47), look(1, 107, -5, -46);
  op('lift', w(106.9, -5.1, -47.4), 'Right, on to the lift, while it is down'), go(108.4, -5.5, -34), look(0.4, 122, -14, -34), hop(121.8, -14.2, -34, 'Left, on to next to nothing'), look(0.6, 139, -5, -34), hop(138.8, -5.3, -34.4, 'Right, to the corner');
  // 6. (2:49) Another corridor, (2:52) and it turns right. (2:56) The belly of a machine. It's a great square shaft, stood on its corner, and the walls of it are never still. There's
  // no floor: the bottom left of it's torn open, and that's the abyss. The bottom right's a slope, and it'll have you out of there. What you stand on comes up out of the
  // slope, and goes back in; and slabs slide down across the way. Then the bottom's shut again, and there's a set of jaws
  (SEC = 6);
  door(144.95, -5.5, -4.5, -34.4, 2.1), box(145, 145.6, -5.9, -5.5, -34.4, -32.3, 'inside'), box(145, 145.6, -4.5, -4.1, -34.4, -32.3, 'inside'), slab(145, 145.6, -5.5, -4.5, -34.4, 'floor', 0.4), slab(145, 153, -5.5, -4.5, -34.4, 'floor', 0.4), box(145.6, 153.4, -5.9, -5.5, -34.4, -32.3, 'inside'), box(145.6, 152, -4.5, -4.1, -34.4, -32.3, 'inside'), box(153, 153.4, -5.5, -4.5, -34.4, -32.3, 'inside'), box(145.6, 153.4, -5.9, -4.1, -32.3, -31.9, 'inside');
  go(147, -5, -34.4), go(152.5, -5, -34.4);
  const TURN = w(152.5, -4.5, 0);
  from(TURN[0], TURN[2], 2), sign(50, 0, -22);
  const MACH = { at: w(0, 0, -36), from: 10, to: 112, half: 9, open: [32, 101], shut: [97, 101], beams: [], jaws: 101 }; // (half: from the middle of it to a corner)
  tunnel(0, 10, -0.5, 0.5, -34.4, 2.1), across(9.4, -11, 11, -47, -25, -0.5, 0.5, -34.4, -32.3, 'hull', 0.6), slab(10, 11.6, -1, 1, -34.4, 'floor'), slab(97, 112, -1.5, 1.5, -43.6, 'floor'), slab(112, 119, -2.4, 2.4, -43.6);
  tilt(10, 97, 0, 9, -36, -1, Math.PI / 4, { slick: 19 }), tilt(101, 112, 0, 9, -36, -1, Math.PI / 4, { slick: 19 }), tilt(10, 32, -9, 0, -36, 1, Math.PI / 4, { slick: 19 }), tilt(101, 112, -9, 0, -36, 1, Math.PI / 4, { slick: 19 });
  // (all of it goes round every 8 s, slabs and all, one after another: so there's always a way on, if you keep going)
  // (the one on the left first; three on the right)
  flap(26, 30, -5.6, -39.4, 1, 0, { long: 3.4 }), flap(45.8, 49.8, 5.8, -39.2, -1, 4.3), flap(61, 65, 4.3, -40.7, -1, 0.7), flap(75.5, 79.5, 6.8, -38.2, -1, 5);
  for (const [f, late] of [[36, 2.3], [54, 6.7], [70.5, 3]]) gate(f, -7, 9, -45, 16, late, { beam: true, thick: 1.4, every: 8, open: 4.6 }), MACH.beams.push(f + 0.7);
  gate(101, -9.5, 9.5, -45, 19, 1, { jaws: true, thick: 1, open: 2.8 });
  rail(9, 0, -34.4);
  go(11.2, -0.4, -34.4), look(2.4, 40, -3, -38);
  slip(() => (hop(26.9, -3.9, -39.4, 'Out into it, to the one on the left as it comes level'), go(29.5, -3.3, -39.4)), 0.4), slip(() => hop(46.6, 3.9, -39.2, 'Past the slab, to the right'), 0.8);
  slip(() => (go(49.2, 3.5, -39.2), hop(61.8, 2.3, -40.7, 'To the next, further down the slope')), 0.8), slip(() => (go(64.5, 2.6, -40.7), hop(76.3, 5, -38.2, 'And up to the last')), 0.8), slip(() => (go(79, 4.4, -38.2), hop(98.2, 0.2, -43.6, 'Left, and down, where the bottom is shut again')));
  go(99.6, 0, -43.6), slip(() => go(104, 0, -43.6, 8)), go(110, 0, -43.6);
  from(TURN[0], TURN[2] + 70, 2, -9.2);
  // 7. (3:28) Slanted shafts, that line up as a V, with something small to stand on on each; and it goes off, softly, and so do you. (3:54) A tiny hole, up in the wall,
  // and somebody over it, shooting
  const FAR = [16, 12];
  (SEC = 7), sign(92, 0, -20);
  rail(44, 1.8, -34.4), girder([30, 26, -30], [150, 30, -30]), girder([30, -28, -46], [126, -28, -46]), sails([60, -30, -46], [60, -70, -40]), sails([100, 30, -30], [100, 70, -24]);
  for (const [f, r, u, late] of [[63.5, -7, -35, 0.6], [81, 4.6, -34.6, 4.4], [97, -6, -34.2, 2.2], [114, 3.4, -33.6, 0]]) { const s = Math.sign(r); slab(f - 1.5, f + 1.5, r - 1.4, r + 1.4, u), SHAFT.push([w(f, r + s * 2.6, u), WAY[H][1].map((v) => v * s)]), BLAST.push({ ...span(f - 1.7, f + 1.7, r - 1.6, r + 1.6), y: u + UP, c: w(f, r + s * 1.2, u + 0.8), n: WAY[H][1].map((v) => v * -s), late, every: 6 }); }
  go(48.4, -0.6, -34.4), look(1.8, 80, 0, -32);
  slip(() => hop(62.7, -6.6, -35, 'To the first shaft'), 2.6), slip(() => (go(64.6, -6.2, -35), hop(80.2, 4.2, -34.6, 'To the second')), 2.6), slip(() => (go(82.1, 3.8, -34.6), hop(96.2, -5.6, -34.2, 'To the third')), 2.6);
  slip(() => (go(98.1, -5.2, -34.2), hop(113.2, 3, -33.6, 'To the fourth')), 2.6), // (a long way off and a long way down: you get there on the last of your jets, or you don't. The Groom, Dec 26. Everything after's that much further on, and lower)
  slip(() => (go(115, 2.4, -33.6), from(TURN[0], TURN[2] + 70 + FAR[0], 2, -9.2 - FAR[1]), hop(125.45, -1.05, -32, 'At the tiny hole, a long way down, being shot at'))), go(128.5, -1.05, -32);
  across(126, -13, 11, -44, -9, -1.6, -0.5, -32, -29.9, 'hull'), can([132.5, -28, -31], [132.5, -16, -31], 6), can([132.5, 14, -31], [132.5, 26, -31], 6), door(125.95, -1.6, -0.5, -32, 2.1), door(139.05, -1.95, -0.15, -32.4, 2.9), slab(125, 126, -1.8, -0.3, -32, 'black', 0.4), box(122.8, 126, -6, 4, -16, -15.9, 'pale');
  for (const r of [-4, -1, 2]) GUN.push(w(123.7, r, -15.9)), CULT.push(w(123.7, r, -15.9));
  // 8. (3:56) In, and it's tight. (3:59) Over a chasm; (4:02) and look at that. (4:17) A dozen ways on, and only one of them's the way
  (SEC = 8), sign(160, 0, -17);
  tunnel(127, 139, -1.55, -0.55, -32, 2.1), box(138, 139, -13, -1.95, -44, -17, 'hull'), box(138, 139, -0.15, 11, -44, -17, 'hull'), box(138, 139, -1.95, -0.15, -44, -32.4, 'hull'), box(138, 139, -1.95, -0.15, -29.5, -17, 'hull'), slab(155, 164, -3, 3, -33, 'lit', 1.6);
  const MID = [159.5, 0];
  for (const [u, far, list] of [[-35, 18.5, [-58, -35, -12, 12, 35, 58]], [-31.4, 20.5, [-72, -48, -24, 24, 48, 72]]]) for (const d of list) { const q = (d * Math.PI) / 180, at = (k) => [MID[0] + k * Math.cos(q), MID[1] + k * Math.sin(q)], [f, r] = at(far); slab(f - 1.3, f + 1.3, r - 1.3, r + 1.3, u, 'lip', 0.5); const c = w(...at(far + 0.7), u), i = w(...at(far - 0.7), u), e = w(...at(2.6), -33); PORTAL.push({ c, i, e, n: [(i[0] - c[0]) / 1.4, (i[2] - c[2]) / 1.4], cult: PORTAL.length % 3 === 1 }); }
  rail(157, 1.6, -33);
  go(137, -1.05, -32), go(138.6, -1.05, -32), look(0.5, 154, 0, -33), hop(155.9, -0.6, -33, 'Over the chasm'), go(159.5, 0, -33), look(3.4, 190, 6, -20), op('portal');
  // 9. (4:45) A garden, that's no business being here. (5:01) Behind the hedge in the corner of it, a hole. (5:09) Down that, and it's tight again
  from(230, -120, 1), (SEC = 9), sign(24, 0, -14);
  tunnel(0, 12, -1.2, 1.2, -32, 2.8), box(-0.4, 0, -1.6, 1.6, -32, -29, 'inside');
  slab(12, 31, -12, 12, -32, 'moss'), slab(31, 32.4, -12, 8.4, -32, 'moss'), slab(31, 32.4, 9.8, 12, -32, 'moss'), slab(32.4, 36, -12, 12, -32, 'moss');
  box(11.6, 12, -12.4, -1.2, -32, -16, 'green'), box(11.6, 12, 1.2, 12.4, -32, -16, 'green'), box(11.6, 12, -1.2, 1.2, -29.2, -16, 'green'), box(12, 36, -12.4, -12, -32, -16, 'green'), box(12, 36, 12, 12.4, -32, -16, 'green'), box(36, 36.4, -12.4, 12.4, -32, -16, 'green');
  box(28.2, 29.4, 5.4, 10.9, -32, -29.4, 'hedge'), box(28.2, 36, 5, 5.8, -32, -29.4, 'hedge'), box(18, 22, -9, -5, -32, -31.5, 'bed'), box(17, 20, 4, 8, -32, -31.5, 'bed'), box(26, 32, -8, -3, -32, -31.4, 'bed');
  slab(31, 48, 8.55, 9.65, -37, 'floor', 0.4), box(30.6, 31, 8.1, 10.1, -37.4, -32.7, 'inside'), box(31, 48, 8.15, 8.55, -37, -34.95, 'inside'), box(31, 48, 9.65, 10.05, -37, -34.95, 'inside'), box(32.4, 48, 8.15, 10.05, -34.95, -34.5, 'inside'), box(31, 32.4, 8, 8.4, -34.95, -32, 'inside'), box(31, 32.4, 9.8, 10.2, -34.95, -32, 'inside'), box(32.4, 32.8, 8, 10.2, -34.95, -32.7, 'inside');
  go(11, 0, -32), go(19, 0, -32), look(2.6, 30, -4, -28), go(26, 9, -32), go(27, 11.45, -32), go(30.4, 11.45, -32), look(0.7, 31.7, 9.1, -33), go(30.55, 9.1, -32), drop(31.7, 9.1, -37), go(47, 9.1, -37);
  // 10. (5:15) Out over the abyss again. (5:17) Round a corner, on a ledge you can hardly get your feet on, (5:30) and on, and on. (5:35) And at the end of it: down there
  (SEC = 10), sign(80, 14, -28);
  across(48, -14, 24, -46, -27, 8.55, 9.65, -37, -34.95, 'hull'), door(49.05, 8.55, 9.65, -37, 2.05), slab(49, 51.2, 7.8, 10.4, -37, 'floor');
  const DRUM = w(64, -2, 0);
  CYL.push({ x: DRUM[0], z: DRUM[2], r: 16.7, y0: -52, y1: -20 }), RING.push({ x: DRUM[0], z: DRUM[2], r0: 16.7, r1: 17.35, y: -37 });
  const round = (d, k = 17.1) => { const q = (d * Math.PI) / 180; return [64 + k * Math.sin(q), -2 + k * Math.cos(q), -37]; };
  slab(76.4, 82, 8, 11.6, -37, 'black');
  girder([64, -2, -52], [121.2, 11.8, -62], 2.4), girder([50, -14, -40], [150, -40, -60]), sails([90, -30, -48], [90, -30, -8]), sails([110, -36, -52], [110, -36, -12]), girder([64, -2, -20], [64, -2, 20], 2.4), sails([64, 0, 18], [64, 40, 18]);
  rail(50.2, 9.9, -37, -0.4);
  go(50, 9.2, -37), look(1.2, 60, 14, -37);
  for (let d = -50; d <= 46; d += 4) go(...round(d), 4);
  go(78, 9.8, -37), go(81.6, 9.8, -37), look(3.2, 113, 21.8, -86), hop(114.5, 21.8, -88, 'The leap of faith');
  // 11. Through the door, and a room to wait for everybody in: with a window, so you can watch them jump. Then the door, a corridor, and the first fight
  from(228.8, -108, 1), (SEC = 11), sign(126, 9, -78);
  slab(114.8, 117.4, 8.7, 10.9, -88, 'black', 0.5), slab(117.4, 120.5, 8.3, 11.3, -88, 'floor', 0.5); // (somewhere to land, outside a round door like the one you left by: his, Dec 27. Easy to miss: his, Jan 1. It was 4.6 m by 5.2, and it's 2.2 by 2.2; the size is Claude's, NOT approved)
  // A tall round module, stood on its end (his drawing, Dec 27: about 2¾ times as high as it's wide; it had been a wall, and then far too big a one on its side). The ledge you leap from
  // is out in front of the top of it, and the door's near the bottom. Come in too high and you hit it, and drop on to the platform. It's a shell (step, below): hub.js draws it, and
  // everything else in here is inside it. gap: [z, half as wide, how high], where the door is
  const HUB = { x: 357.8, z: -98.2, r: 12, y0: -96, y1: -30, thick: 1.2, gap: [-98.2, 1.5, -88.6, -84.9] };
  const front = (r0, r1, u0, u1) => box(120.1, 120.5, r0, r1, u0, u1, 'pale');
  box(117.4, 120.5, 7.9, 8.3, -88, -84.9, 'inside'), box(117.4, 120.5, 11.3, 11.7, -88, -84.9, 'inside'), box(117.4, 120.5, 7.9, 11.7, -84.9, -84.5, 'inside');
  front(2, 8.3, -88, -82.6), front(8.3, 11.3, -84.9, -82.6), front(11.3, 13.7, -88, -82.6), front(13.7, 16.4, -88, -87.2), front(13.7, 16.4, -84.4, -82.6), front(16.4, 17.6, -88, -82.6), box(120.2, 120.3, 13.7, 16.4, -87.2, -84.4, 'glass');
  slab(120.5, 137.5, 2.4, 17.2, -88, 'floor'), box(120.5, 137.5, 2, 2.4, -88, -82.6, 'pale'), box(120.5, 137.5, 17.2, 17.6, -88, -82.6, 'pale'), box(120.1, 137.9, 2, 17.6, -82.6, -82.2, 'pale'), across(137.5, 2, 17.6, -88, -82.6, 7.9, 11.7, -88, -84.6, 'pale', 0.6);
  // (and a window either side of the door in it, to see the module through: his, Jan 1. So that wall's round the edges of them. ahead.js is what's out there)
  for (const [r0, r1, out, side] of [[3.2, 7.4, 2, 7.9], [12.2, 16.4, 17.6, 11.7]]) {
    const wall = B.findIndex((b) => b.m === 'pale' && Math.abs(b.y0 + 88) < 0.01 && Math.abs(b.y1 + 82.6) < 0.01 && Math.abs(b.x0 - w(137.5, 0)[0]) < 0.01 && Math.abs(b.z0 - w(0, Math.min(out, side))[2]) < 0.01);
    B.splice(wall, 1);
    const [a, b] = [Math.min(out, side), Math.max(out, side)];
    box(137.5, 138.1, a, r0, -88, -82.6, 'pale'), box(137.5, 138.1, r1, b, -88, -82.6, 'pale'), box(137.5, 138.1, r0, r1, -88, -87.2, 'pale'), box(137.5, 138.1, r0, r1, -83.4, -82.6, 'pale'), box(137.75, 137.85, r0, r1, -87.2, -83.4, 'glass');
  }
  slab(137.5, 157.5, 7.9, 11.7, -88, 'floor'), box(138.1, 157.5, 7.5, 7.9, -88, -84.6, 'inside'), box(138.1, 157.5, 11.7, 12.1, -88, -84.6, 'inside'), box(138.1, 157.5, 7.5, 12.1, -84.6, -84.2, 'inside');
  for (const r of [3.3, 16.3]) box(123, 135, r - 0.5, r + 0.5, -88, -87.5, 'bed');
  const DOOR = { ...span(137.6, 138, 7.9, 11.7), y0: -88, y1: -84.6 };
  for (let i = 0; i < 16; i++) PADS.push(w(124.2 + 3.2 * (i % 4), 5.3 + 3 * (i >> 2), -88));
  rail(123, 9.8, -88);
  go(119, 9.8, -88), go(125, 9.8, -88), look(2, 117, 14, -86), go(132, 9.8, -88), op('room', 7, w(139.5, 9.8, -86)), go(153.5, 9.8, -88), look(1.5, 170, 9.8, -87);
  const GOAL = w(152.5, 9.8, -88);
  // (where one of the wrong ones puts you)
  from(230, 60, 1), tunnel(-6, 6, -6, 6, -32, 4, 'rock'), box(-6.4, -6, -6.4, 6.4, -32, -28, 'rock'), box(6, 6.4, -6.4, 6.4, -32, -28, 'rock');
  const DEN = w(0, 0, -32), BEHIND = [230.8, -32, -120];

  // --- What moves, by the clock ---
  const push = (i, t) => { const o = PUSH[i], p = mod(t - o.late, o.every), go = o.every - o.hold - 0.6; return { frost: p > go - 1 && p < go, out: p < go ? 0 : p < go + o.hold ? clamp((p - go) / o.slow) : 1 - clamp((p - go - o.hold) / 0.6) }; };
  const tip = (o, t) => { if (!o.every) return o.a; const p = mod(t - o.late, o.every); return p < o.flat ? 0 : o.a * Math.min(ease((p - o.flat) / 0.6), 1 - ease((p - o.every + 0.6) / 0.6)); };
  const high = (o, a, p) => o.y - Math.tan(a) * clamp((p[0] - o.h[0]) * o.n[0] + (p[2] - o.h[2]) * o.n[1], 0, o.wide);
  const over = (o, p, e = 0.2) => p[0] > o.x0 - e && p[0] < o.x1 + e && p[2] > o.z0 - e && p[2] < o.z1 + e;
  const lifted = (o, t) => { const p = mod(t - o.late, o.every); return p < o.open ? 1 : p < o.open + 0.18 ? 1 - (p - o.open) / 0.18 : clamp((p - o.every + 0.4) / 0.4); }; // a gate: 1, right up
  const lift = (t) => { const { low, high, every, hold, move } = LIFT, p = mod(t, every); return lerp(low, high, p < hold ? 0 : p < hold + move ? ease((p - hold) / move) : p < hold * 2 + move ? 1 : 1 - ease((p - hold * 2 - move) / move)); };
  // how far round it is: 0, level; an eighth of a turn, and it's the ground
  const flapped = (o, t) => { const p = mod(t - o.late, o.every); return (Math.PI / 4) * (p < o.stay ? 0 : p < o.stay + 0.8 ? ease((p - o.stay) / 0.8) : 1 - ease((p - o.every + 0.9) / 0.9)); };
  const along = (o, p) => (p[0] - o.h[0]) * o.n[0] + (p[2] - o.h[2]) * o.n[1], across_ = (o, p) => Math.abs((p[0] - o.h[0]) * o.n[1] - (p[2] - o.h[2]) * o.n[0]);
  const onto = (o, a, p, e = 0) => across_(o, p) < o.wide / 2 + e && along(o, p) > -0.2 - e && along(o, p) < o.long * Math.cos(a) + 0.15 + e;
  const blast = (o, t) => { const p = mod(t - o.late, o.every); return { warn: clamp((p - o.every + 1.4) / 1.4), bang: p < 0.25 ? 1 - p / 0.25 : 0 }; };
  // where you are, from the middle of the bit of wall it comes out of: along it, and out from it
  const off = (o, p) => { const [x, z] = [p[0] - o.c[0], p[2] - o.c[2]]; return [x * o.a[0] + z * o.a[1], x * o.n[0] + z * o.n[1]]; };

  // Why you jump, and don't just walk on the station: the platforms are the only flat things on it. Everything else has a round back, and there's nothing to grip: land on it and
  // you slide off the side, and you can't jump from it. So you can see, before you try, what you can stand on. (The Groom, Dec 26: "why wouldn't they try to do that?")
  const SAFE = new Set(['lit', 'black', 'floor', 'lip', 'moss', 'bed', 'hedge', 'dome', undefined]);
  const TOPS = [], PANELS = []; // (what's on top of each bit of it, for either way of keeping you off)
  for (const b of B.slice()) {
    const [a, d] = [b.x1 - b.x0, b.z1 - b.z0], half = Math.min(a, d) / 2, [cx, cz] = [(b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2];
    if (!['hull', 'blocks', 'inside'].includes(b.m) || b.sill || half < 0.3 || B.some((o) => o !== b && o.m !== 'cap' && o.y1 > b.y1 + 0.02 && o.y0 < b.y1 + 0.3 && cx > o.x0 && cx < o.x1 && cz > o.z0 && cz < o.z1)) continue;
    const high = Math.min(half * 0.8, 3.5), long = a >= d;
    TOPS.push(b);
    CAPS.push({ x: cx, z: cz, y: b.y1, half, high, long: Math.max(a, d), along: long ? 0 : 2, m: b.m });
  }
  // (and the machine, that's a roof already)
  for (let i = 0; i < 10; i++) for (const e of [-1, 1]) B.push({ x0: MACH.at[0] + Math.min(e * i, e * (i + 1)), x1: MACH.at[0] + Math.max(e * i, e * (i + 1)), z0: MACH.at[2] + 10, z1: MACH.at[2] + 112, y0: MACH.at[1] + 10 - i, y1: MACH.at[1] + 11 - i, m: 'cap', slip: [e, 0] });
  const WIRES = DRESS.filter(([what]) => what !== 'can').map(([what, a, b, k]) => { const d = b.map((v, i) => v - a[i]), long = Math.hypot(...d), [x, y, z] = d.map((v) => v / long), n = Math.hypot(z, x, 1 + y) || 1, [qx, qz, qw] = [z / n, -x / n, (1 + y) / n]; return { a, d: [x, y, z], long, k: what === 'sail' ? k + 0.6 : k, side: what === 'sail' ? [1 - 2 * qz * qz, 2 * qz * qw, 2 * qx * qz] : null }; });
  // What keeps you off it: nowhere on it to land, only round backs, and everything too far apart to miss anything out. There were walls of solar panels, and netting, and none of it's
  // needed (the Groom, Dec 26: as few barriers as possible; cheat.cjs says so). arrays: with a few solar wings stood on the biggest modules, to look at
  const BARE = B.length;
  const rounded = (c) => Array.from({ length: 5 }, (_, i) => { const w = c.half * Math.sqrt(1 - (i / 5) ** 2), [u, v] = c.along ? [w, c.long / 2] : [c.long / 2, w]; return { x0: c.x - u, x1: c.x + u, z0: c.z - v, z1: c.z + v, y0: c.y + (i * c.high) / 5, y1: c.y + ((i + 1) * c.high) / 5, m: 'cap' }; });
  const STOOD = ROUTE.flatMap((o) => (o[1] === 'chain' ? o[2] : [o])).filter((o) => o[1] === 'walk' || o[1] === 'jump').map((o) => o[2]).concat(RAILS);
  const TALL = 34;
  // one pair, in the middle of the top of it
  function wing(b) {
    const x = b.x1 - b.x0 >= b.z1 - b.z0, [cx, cz] = [(b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2], [u, v] = x ? [5, 0.25] : [0.25, 5];
    return { x0: cx - u, x1: cx + u, z0: cz - v, z1: cz + v, y0: b.y1 + 0.5, y1: b.y1 + TALL, m: 'panel' };
  }
  let how_ = 'round';
  // (one that'd be in your way, or in the way of what you're looking at, isn't there: that bit has its round back instead)
  function keep(k) {
    (how_ = k), (B.length = BARE), (PANELS.length = 0), GRID.clear();
    const line = [];
    if (k === 'arrays') { B.push(...CAPS.flatMap(rounded)); const r = run(); (B.length = BARE); for (let t = 0; t < r.long; t += 0.05) line.push(where(r, t).p); for (const j of r.jumps) for (let i = 1; i < 60; i++) line.push([lerp(j.from[0], j.to[0], i / 60), lerp(j.from[1] + 1.6, j.to[1] + 0.6, i / 60) - 0.9, lerp(j.from[2], j.to[2], i / 60)]); }
    CAPS.forEach((c) => (c.on = true));
    const clear = (o, e) => !line.some((p) => p[0] > o.x0 - e && p[0] < o.x1 + e && p[2] > o.z0 - e && p[2] < o.z1 + e && p[1] + 1.9 > o.y0 && p[1] < o.y1);
    if (k === 'arrays') TOPS.filter((b) => b.m === 'hull' && Math.max(b.x1 - b.x0, b.z1 - b.z0) >= 14 && Math.min(b.x1 - b.x0, b.z1 - b.z0) > 3).forEach((b) => { const o = wing(b); if (clear(o, 0.6)) PANELS.push(o); });
    B.push(...CAPS.filter((c) => c.on).flatMap(rounded), ...PANELS);
  }
  // (girders and sails: nothing to stand on there either. You bounce off)
  // (a block comes out as far as the edge and no further; what blows out of the wall with it goes a long way: so there's no going round one that's out, or over it, or under)
  const inBlast = (o, e, a, d, y, m = 0) => e > 0.02 && Math.abs(a) < o.w / 2 + 0.2 + m && d > -0.5 && ((d - P.r < o.far * e + m && y < o.c[1] + o.h && y > o.c[1] - 1) || (d - P.r < o.blow * e + m && y < o.c[1] + o.up + m && y > o.c[1] - o.down - m && (d > o.far || y > o.c[1] + o.h)));
  function wire(p) {
    for (const o of WIRES) {
      const e = [p[0] - o.a[0], p[1] + 0.9 - o.a[1], p[2] - o.a[2]], u = e[0] * o.d[0] + e[1] * o.d[1] + e[2] * o.d[2];
      if (u < (o.side ? 6 : 0) || u > o.long) continue;
      const f = e.map((v, i) => v - u * o.d[i]), l = Math.hypot(...f) || 1;
      if (!o.side) { if (l < o.k + 0.3) return f.map((v) => v / l); continue; }
      const v = f[0] * o.side[0] + f[1] * o.side[1] + f[2] * o.side[2], g = f.map((q, i) => q - v * o.side[i]), n = Math.hypot(...g) || 1;
      if (Math.abs(v) < o.k && n < 0.7) return g.map((q) => q / n);
    }
    return null;
  }

  // --- How you move: one step of it. s: { p, v, on, pushed, fuel, held }; i: { x, z: which way (1 at most), run, jump: held }; open: the last door ---
  // (what stands still, by where it is: asked for by everybody, sixty times a second)
  const CELL = 8, GRID = new Map(), key = (i, k) => i * 10007 + k;
  // (the garden, that's somewhere else every go: garden.js. B's left as it is: what's worked out from it once, and kept, mustn't change. less, more: what's not there, and what is instead)
  let dug = null;
  const dig = (less, more) => { const gone = new Set(less); (dug = [...B.filter((b) => !gone.has(b)), ...more]), GRID.clear(); };
  function around(p) {
    const k = key(Math.floor(p[0] / CELL), Math.floor(p[2] / CELL)); let list = GRID.get(k);
    if (!list) { const [x, z] = [Math.floor(p[0] / CELL) * CELL, Math.floor(p[2] / CELL) * CELL]; GRID.set(k, (list = (dug ?? B).filter((b) => b.x0 < x + CELL + 2 && b.x1 > x - 2 && b.z0 < z + CELL + 2 && b.z1 > z - 2))); }
    return list;
  }
  // (the round door out of the airlock: solid till somebody's hit the switch by it. The Groom, Dec 27)
  const HATCH = { x0: -1.5, x1: 1.5, y0: 0, y1: 3.1, z0: -3.6, z1: -3, m: 'hull' }, SWITCH = [2.3, 1.35, -2.8];
  const solids = (t, open, from = B, hatch = true) => [...(hatch ? [] : [HATCH]), ...from, { ...LIFT, y0: lift(t) - 0.8, y1: lift(t), lift: 1 }, ...GATE.flatMap((o) => { const k = lifted(o, t); return k > (o.beam ? 0.6 : 0.95) ? [] : [{ ...o, y0: o.y0 + (o.jaws || o.beam ? 0 : k * (o.y1 - o.y0)) }]; }), ...(open ? [] : [DOOR])];
  const start = (p) => ({ p: p.slice(), v: [0, 0, 0], on: true, ride: 0, pushed: false, fuel: P.fuel, held: false, lit: 0, floating: false, slip: null, lost: false, adrift: 0 });
  function step(s, i, t, dt, open = true, hatch = true) {
    const { p, v } = s;
    if (s.ride) p[1] += lift(t) - lift(t - dt);
    const tap = i.jump && !s.held, left = s.on || s.grace > 0;
    (s.held = i.jump), (s.floating = false);
    // (just off the edge, and you'd meant to jump: you have. Or it's your push that goes, and you don't get there: that's what kept happening to the Groom, Dec 26)
    s.grace = s.on ? P.grace : s.lost ? 0 : Math.max(0, (s.grace ?? 0) - dt);
    if (tap && (s.on || s.grace > 0)) (v[1] = P.jump), (s.on = false), (s.grace = 0);
    else if (tap && !s.pushed && !s.on) (v[1] = P.push), (s.pushed = true), (s.lit = 0.35);
    s.lit = Math.max(0, s.lit - dt);
    if (!s.on) {
      v[1] -= P.g * dt;
      if (s.pushed && i.jump && s.fuel > 0 && v[1] < jets(s.fuel)) (v[1] = Math.min(jets(s.fuel), v[1] + 26 * dt)), (s.floating = s.burn = true);
      if (s.burn) s.fuel = Math.max(0, s.fuel - dt); // (lit, they burn whether you're holding on or not: or tapping it got you a third further than holding it, Dec 26)
      v[1] = Math.max(v[1], -30);
    }
    // (whoever's quicker on their feet is only quicker on their feet: off the ground everybody's the same, and leaves it no faster. i.k; the Groom, Dec 27)
    if (!s.on && i.k > 1 && left && !s.lost) { const q = Math.hypot(v[0], v[2]); if (q > P.run) (v[0] *= P.run / q), (v[2] *= P.run / q); }
    const top = s.on ? (i.run ? P.run : P.walk) * Math.max(1, i.k ?? 1) : s.pushed ? P.float : Math.max(P.walk, Math.min(P.air, Math.hypot(v[0], v[2])));
    const [wx, wz] = [i.x * top, i.z * top];
    const k = s.slip ? 0 : Math.min(1, ((s.on ? 60 : s.lost ? 2.5 : 18) * dt) / (Math.hypot(wx - v[0], wz - v[2]) || 1));
    if (s.slip) (v[0] += s.slip[0] * 11 * dt), (v[2] += s.slip[1] * 11 * dt), (s.pushed = true), (s.fuel = 0), (s.lost = true); // (nothing to push off, and you're tumbling)
    else if (s.on) s.lost = false;
    if (s.slick) { const q = v[0] * s.slip[0] + v[2] * s.slip[1]; (v[0] = s.slip[0] * q), (v[2] = s.slip[1] * q); } // (no skating along the slope: down it's the only way it goes)
    s.slip = s.slick = null;
    (v[0] += (wx - v[0]) * k), (v[2] += (wz - v[2]) * k);
    const near = solids(t, open, root.sift ? B : around(p), hatch).filter((b) => b.x0 < p[0] + 2 && b.x1 > p[0] - 2 && b.z0 < p[2] + 2 && b.z1 > p[2] - 2 && b.y0 < p[1] + 4 && b.y1 > p[1] - 3);
    const hit = (b) => p[0] + P.r > b.x0 && p[0] - P.r < b.x1 && p[2] + P.r > b.z0 && p[2] - P.r < b.z1 && p[1] + P.tall > b.y0 && p[1] < b.y1 - 1e-4;
    // (a gate that's come down on you: out, whichever side's nearer)
    for (const b of near) if (b.along !== undefined && hit(b)) { const [lo, hi] = b.along ? [b.z0, b.z1] : [b.x0, b.x1], a = b.along; p[a] = p[a] < (lo + hi) / 2 ? lo - P.r - 1e-3 : hi + P.r + 1e-3; }
    for (const a of [0, 2]) {
      p[a] += v[a] * dt;
      for (const b of near) if (hit(b)) {
        if (b.y1 - p[1] <= P.step && v[1] <= 0.1 && (SAFE.has(b.m) || b.sill) && !(b.sheer && !s.on)) { p[1] = b.y1; continue; } // (sheer: round the hole in the garden. You're over it, you're in it: at a walk you used to be up the far side before you'd dropped as far as your knees)
        const [lo, hi] = a ? [b.z0, b.z1] : [b.x0, b.x1];
        // (only if you've just walked into it. If it's your head that's in it, or your feet, that's not a way of being put out of the far end of it: 43 m, Dec 26)
        if ((v[a] > 0 ? p[a] + P.r - lo : hi - p[a] + P.r) > Math.abs(v[a] * dt) + 0.3) continue;
        (p[a] = v[a] > 0 ? lo - P.r - 1e-4 : hi + P.r + 1e-4), (v[a] = 0);
      }
    }
    const was = s.on;
    const land = (y, ride = 0) => ((p[1] = y), (v[1] = 0), (s.on = true), (s.ride = ride), (s.pushed = s.burn = false), (s.fuel = P.fuel));
    (s.on = false), (s.ride = 0);
    p[1] += v[1] * dt - (was ? 0.05 : 0);
    let marked = null;
    // (one of the machine's slabs, shut on you in the air: you're put out of it, next time round. It used to stand you on top of it, out through the ceiling)
    for (const b of near) if (hit(b) && (v[1] > 0.1 || (SAFE.has(b.m) && b.along === undefined) || b.y1 - p[1] < 0.9)) { if (v[1] <= 0.1) marked = SAFE.has(b.m) || b.sill ? false : (marked ?? b); if (v[1] > 0.1) (p[1] = b.y0 - P.tall - 1e-4), (v[1] = 0); else land(b.y1, b.lift ?? 0); }
    // on something that slopes: you slide
    for (const o of TILT) if (over(o, p, o.every ? 0 : 0.45)) { const a = tip(o, t), y = high(o, a, p); if (v[1] <= 0.1 && p[1] <= y + 0.02 && p[1] > y - (was ? 1.2 : 0.7) - (o.slick ? 0.6 : 0)) { if (o.slick) (p[1] = y), (v[1] = 0), (s.on = false), (s.slip = o.n), (s.lost = s.slick = s.pushed = true), (s.fuel = 0); else land(y); const k = (o.slick ? 12 : 14) * Math.sin(a) ** 2 * dt; (p[0] += o.n[0] * k), (p[2] += o.n[1] * k); } } // (slick: you can't jump off it, or you'd hop all the way along)
    // and the bits of it that swing up level
    for (const o of FLAP) { const a = flapped(o, t); if (!onto(o, a, p)) continue; const y = o.y - Math.tan(a) * clamp(along(o, p), 0, o.long); if (v[1] <= 0.1 && p[1] <= y + 0.02 && p[1] > y - (was ? 1.2 : 0.7)) { if (a > 0.4) (p[1] = y), (v[1] = 0), (s.on = false), (s.slip = o.n), (s.lost = s.slick = s.pushed = true), (s.fuel = 0); else land(y); const k = 19 * Math.sin(a) ** 2 * dt; (p[0] += o.n[0] * k), (p[2] += o.n[1] * k); } }
    // the machine's ceiling: the two slopes of it you can see. You hit your head and stay under it; steer on, and you slide along it. (The Groom, Dec 27: you could jet up through it. The
    // blocks over it, above, are only its roof from outside, up to 2 m higher)
    { const x = p[0] - MACH.at[0], f = p[2] - MACH.at[2], q = x < 0 ? -1 : 1, up = Math.abs(x) + P.r + p[1] + P.tall - MACH.at[1] - MACH.half; if (up > 0 && up < 3 && Math.abs(x) < MACH.half && f > MACH.from && f < MACH.to) (p[0] -= (q * up) / 2), (p[1] -= up / 2), (v[1] = Math.min(v[1], 0)), v[0] * q > 0 && (v[0] = 0); }
    // the drum, and the bit of a ledge round it
    for (const o of RING) { const q = Math.hypot(p[0] - o.x, p[2] - o.z); if (v[1] <= 0.1 && q < o.r1 + 0.2 && p[1] <= o.y && p[1] > o.y - 0.5) land(o.y); }
    for (const c of CYL) { const [x, z] = [p[0] - c.x, p[2] - c.z], q = Math.hypot(x, z); if (q < c.r + P.r) (p[0] = c.x + (x / q) * (c.r + P.r)), (p[2] = c.z + (z / q) * (c.r + P.r)); }
    // the tall round module at the bottom of the leap: round on the outside, and nothing to it on the inside (what's in there has walls of its own)
    { const { x: hx, z: hz, r, y0, y1, thick, gap } = HUB, [x, z] = [p[0] - hx, p[2] - hz], q = Math.hypot(x, z); if (q < r + P.r && q > r - thick && p[1] < y1 && p[1] + P.tall > y0 && !(x < 0 && Math.abs(p[2] - gap[0]) < gap[1] && p[1] > gap[2] && p[1] + P.tall < gap[3] + 0.05)) (p[0] = hx + (x / q) * (r + P.r)), (p[2] = hz + (z / q) * (r + P.r)); }
    if (was && !s.on) p[1] += 0.05;
    let what = null;
    if (s.on && marked) {
      const b = marked, e = [p[0] - b.x0, b.x1 - p[0], p[2] - b.z0, b.z1 - p[2]], n = e.indexOf(Math.min(...e));
      (s.on = false), (s.pushed = s.lost = true), (s.fuel = 0), (s.slip = b.slip ?? [[-1, 0], [1, 0], [0, -1], [0, 1]][n]);
    }
    // (down between two of them, and nowhere to slide to: you're reeled in)
    s.adrift = s.on ? 0 : s.adrift + (s.lost ? dt : 0);
    if (s.adrift > 3) (s.adrift = 0), (what = 'stranded');
    const n = wire(p);
    if (n) { const l = Math.hypot(n[0], n[2]), [x, z] = l > 0.3 ? [n[0] / l, n[2] / l] : [0.7, 0.7], k = v[0] * x + v[2] * z; if (k < 3) (v[0] += (3 - k) * x), (v[2] += (3 - k) * z); (v[1] = Math.min(v[1], 0)), (s.fuel = 0), (s.pushed = s.lost = true); } // (sideways, never up)
    PUSH.forEach((o, n) => { const e = push(n, t).out, [a, d] = off(o, p); if (inBlast(o, e, a, d, p[1])) { const k = Math.max(0, d < o.far + P.r && p[1] < o.c[1] + o.h ? o.far * e + P.r - d : 0); (p[0] += o.n[0] * k), (p[2] += o.n[1] * k), (v[0] = o.n[0] * 11), (v[1] = Math.max(v[1], 1)), (v[2] = o.n[1] * 11), (s.on = false), (s.pushed = s.lost = true), (s.fuel = 0), (s.grace = 0), (what = 'shoved'); } });
    for (const o of BLAST) if (blast(o, t).bang > 0 && over(o, p) && Math.abs(p[1] - o.y) < 2) (v[0] = o.n[0] * 24), (v[1] = 4), (v[2] = o.n[1] * 24), (s.on = false), (s.pushed = s.lost = true), (s.fuel = 0), (s.grace = 0), (what = 'blown'); // (and that's you gone, as with what comes out of the walls: no push left, and no jets. The Groom, Dec 27)
    PORTAL.forEach((o, n) => { if (Math.hypot(p[0] - o.c[0], p[2] - o.c[2]) < 0.75 && Math.abs(p[1] - o.c[1]) < 1.6) (what = 'portal'), (s.portal = n); });
    return what;
  }

  // --- The furthest you can get, and how you'd do a jump: the same sums as step() ---
  // how: { run, push, float: s }. Gives back where you are, along and up, every 60th of a second
  function arc(run, pushes, float) {
    const pts = [[0, 0]];
    let [y, vy, x, f, t] = [0, P.jump, 0, float, 0];
    const v0 = run ? P.air : P.walk;
    const dt = 1 / 60;
    let [done, v] = [false, v0];
    while (y > -60 && t < 12) {
      if (pushes && !done && vy <= 0) (vy = P.push), (done = true);
      vy -= P.g * dt;
      const has = P.fuel - (float - f);
      if (done && f > 0 && vy < jets(has)) (vy = Math.min(jets(has), vy + 26 * dt)), (f -= dt);
      if (done) v = Math.max(P.float, v - 18 * dt);
      (y += vy * dt), (x += v * dt), (t += dt);
      pts.push([x, y]);
    }
    return pts;
  }
  const memo = {};
  const arcs = (r, p, f) => (memo[[r, p, f]] ??= arc(r, p, f));
  // when it comes down to dy, and how far you've got
  const lands = (pts, dy) => { let up = false; for (let i = 1; i < pts.length; i++) { if (pts[i][1] >= dy) up = true; else if (up) return { i, x: pts[i][0] }; } return null; };
  const reach = (dy) => lands(arcs(true, true, P.fuel), dy)?.x ?? 0;
  function how(d, dy) {
    for (const [r, p, f] of [[false, false, 0], [true, false, 0], [false, true, 0], [true, true, 0], ...Array.from({ length: 16 }, (_, k) => [true, true, 0.2 * (k + 1)])]) {
      const e = lands(arcs(r, p, f), dy);
      if (e && e.x * 0.96 >= d) return { run: r, push: p, float: f, n: e.i, x: e.x, pts: arcs(r, p, f) };
    }
    return null;
  }

  // --- Somebody running it: start to finish, never falling, by the same clock. way: which of the portals it is ---
  function run({ way = 3, delay = 0, route = ROUTE } = {}) { // (route: garden.js has its own)
    let [segs, jumps] = [[], []];
    let [t, here] = [delay, [0, 0, 16]]; // (delay: setting off later. Only for checking)
    const stuck = [];
    const add = (sec, dur, kind, pos, more = {}) => segs.push({ t0: t, t1: (t += dur), kind, pos, sec, ...more });
    const hurt = (p, q) => PUSH.some((o, i) => { const [a, d] = off(o, p), e = push(i, q).out; return e > 0.02 && (inBlast(o, e, a, d, p[1], 0.3) || (Math.abs(a) < o.w / 2 + 0.45 && Math.abs(p[1] - o.c[1]) < o.h + 0.6 && d < o.far + 0.5 && d > -1)); })
      || BLAST.some((o) => blast(o, q).bang > 0 && over(o, p, 0.4) && Math.abs(p[1] - o.y) < 2.4) || TILT.some((o) => o.every && over(o, p, 0.3) && Math.abs(p[1] - o.y) < 3 && tip(o, q) > 0.01)
      || FLAP.some((o) => onto(o, 0, p, 0.2) && Math.abs(p[1] - o.y) < 1 && flapped(o, q) > 0.03) || GATE.some((o) => lifted(o, q) < 0.96 && over(o, p, 0.55) && p[1] > o.y0 - 2 && p[1] < o.y1);
    const can = {
      walk(sec, to, v = P.walk) { const a = here, d = Math.hypot(to[0] - a[0], to[2] - a[2]); if (d > 0.01) add(sec, d / v, 'walk', (k) => [lerp(a[0], to[0], k), a[1], lerp(a[2], to[2], k)], { up: to[1] - a[1], to }); here = to; },
      stand(sec, s, look) { const a = here; if (s > 0) add(sec, s, 'wait', () => a, { look }); },
      room(sec, s, look) { can.stand(sec, s, look); },
      drop(sec, to) { const a = here; add(sec, Math.sqrt((2 * (a[1] - to[1])) / P.g), 'drop', (k) => [lerp(a[0], to[0], k), a[1] + (to[1] - a[1]) * k * k, lerp(a[2], to[2], k)]), (here = to); },
      jump(sec, b, name) {
        const a = here, d = Math.hypot(b[0] - a[0], b[2] - a[2]), dy = b[1] - a[1];
        let h = how(d, dy);
        if (!h) stuck.push([name, d, dy, reach(dy)]), (h = { pts: arcs(true, true, P.fuel), n: 200, x: 30, push: true, float: 3 });
        const T = h.n / 60;
        jumps.push({ sec, name, dy, d, reach: reach(dy), T, push: h.push, float: h.float, run: h.run, t, from: a, to: b });
        add(sec, T, 'jump', (k) => { const i = Math.min(h.n, k * h.n), j = Math.min(h.n - 1, Math.floor(i)), u = i - j, [p, q] = [h.pts[j], h.pts[j + 1]], x = lerp(p[0], q[0], u) / h.x; return [lerp(a[0], b[0], x), k > 0.999 ? b[1] : a[1] + lerp(p[1], q[1], u), lerp(a[2], b[2], x)]; }, { push: h.push, float: h.float });
        here = b;
      },
      // (on to it while it's down, up with it)
      lift(sec, b, name) {
        const T = how(Math.hypot(b[0] - here[0], b[2] - here[2]), b[1] - here[1]).n / 60;
        let s = 0;
        while (mod(t + s + T, LIFT.every) > LIFT.hold - 0.8) s += 0.05;
        can.stand(sec, s, b), can.jump(sec, b, name);
        add(sec, LIFT.hold + LIFT.move - mod(t, LIFT.every) + 0.1, 'ride', (k, q) => [b[0], lift(q), b[2]]), (here = [b[0], LIFT.high, b[2]]);
      },
      portal(sec) { const o = PORTAL[way]; can.walk(sec, o.e), can.stand(sec, 0.7, [o.c[0], o.c[1] + 1, o.c[2]]), can.jump(sec, o.i, 'At one of the portals'), can.walk(sec, [lerp(o.i[0], o.c[0], 0.6), o.c[1], lerp(o.i[2], o.c[2], 0.6)]), (here = BEHIND); },
      // (try it from now, and a bit later, and a bit later, till nothing gets you on the way, or for a bit after: stay)
      chain(sec, list, stay) {
        const keep = [segs, jumps, t, here], n = stuck.length;
        for (let s = 0; s < 40; s += 0.1) {
          (segs = [...keep[0]]), (jumps = [...keep[1]]), (t = keep[2]), (here = keep[3]), (stuck.length = n);
          can.stand(sec, s, s ? list.at(-1)[2] : undefined);
          for (const o of list) can[o[1]](o[0], ...o.slice(2));
          let fine = true;
          for (let q = keep[2]; q < t && fine; q += 0.05) { const g = segs.find((o) => q < o.t1), p = g.pos((q - g.t0) / (g.t1 - g.t0), q); fine = !hurt(p, q) && !hurt(p, q + 0.1); }
          for (let q = t; q < t + stay && fine; q += 0.05) fine = !hurt(here, q);
          if (fine) return;
        }
        stuck.push([sec, 'no way through', here]);
      },
    };
    for (const [sec, what, ...a] of route) can[what](sec, ...a);
    return { segs, jumps, stuck, long: t, starts: Array.from({ length: 11 }, (_, n) => segs.find((s) => s.sec === n + 1)?.t0 ?? 0) };
  }
  const where = (r, t) => { const q = clamp(t, 0, r.long - 1e-4); let [a, b] = [0, r.segs.length - 1]; while (a < b) { const m = (a + b) >> 1; if (q < r.segs[m].t1) b = m; else a = m + 1; } const s = r.segs[a]; return { p: s.pos((q - s.t0) / (s.t1 - s.t0 || 1), q), s }; };
  keep('arrays');
  const GRAB = 2.8; // how near a handrail you've to be, m
  return { root, ROUTE, dig, get all() { return dug ?? B; }, off, GRAB, over, keep, get kept() { return how_; }, PANELS, P, B, CYL, PUSH, push, RAILS, CULT, SPOT, WAY, GOAL, TILT, tip, GATE, lifted, LIFT, lift, BLAST, blast, RING, PORTAL, SHAFT, GUN, PADS, HUB, FLAP, flapped, DRESS, FRAME, CAPS, SAFE, MACH, DOOR, HATCH, SWITCH, DEN, BEHIND, start, step, solids, how, reach, arc, run, where, lerp, clamp };
}
