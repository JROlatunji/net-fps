// Level 3's jumps, in grey (docs/level-3.md, "The jumps"): third go, the clip's own route, beat for beat (his: "more literal"). Where everything is, how it moves, how you jump, and somebody running the whole of it.
// Plain numbers, no three.js: page.js draws it and lets you play it, check.cjs checks that every jump can be done, with the same step() you play with.
// Metres. y is where your feet are.
(function (root) {
  // Jump; press again in the air for a push; and keep hold of it, and your suit's jets hold you up: a bit of a climb to begin with (lift),
  // less and less, till they're only letting you down slowly (sink), and then they've run out
  const P = { g: 9, jump: 6, push: 4.45, walk: 5.5, run: 8.5, air: 7, float: 5, lift: 0.8, sink: 1.5, fuel: 3.2, r: 0.35, tall: 1.75, step: 0.45 };
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const jets = (left) => lerp(-P.sink, P.lift, left / P.fuel); // how fast they'd have you going up, with that much left
  const mod = (a, n) => ((a % n) + n) % n;

  // --- The route, as it goes in the clip he sent (docs/level-3.md), in its order. Each stretch is laid out as you walk it: f, how far on; r, how far to the
  // right; u, how high. at(): where that stretch starts, and which way it faces (0: -Z, 1: +X, 2: +Z). What you do goes in ROUTE, next to what you do it on ---
  const [B, CYL, PUSH, RAILS, CULT, ROUTE, DOMES, TUBES, SPOT] = [[], [], [], [], [], [], [], [], []];
  const WAY = [[[0, -1], [1, 0]], [[1, 0], [0, 1]], [[0, 1], [-1, 0]]];
  let [O, H, SEC] = [[0, 0], 0, 1];
  const from = (x, z, h) => ((O = [x, z]), (H = h));
  const w = (f, r, u) => { const [a, b] = WAY[H]; return [O[0] + a[0] * f + b[0] * r, u, O[1] + a[1] * f + b[1] * r]; };
  const box = (f0, f1, r0, r1, u0, u1, m = 'wall') => { const [a, b] = [w(f0, r0, 0), w(f1, r1, 0)]; B.push({ x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]), y0: u0, y1: u1, z0: Math.min(a[2], b[2]), z1: Math.max(a[2], b[2]), m }); };
  // somewhere to stand. lit: the cult's light on it, and that's the way on
  const slab = (f0, f1, r0, r1, u, m = 'lit', th = 0.7) => box(f0, f1, r0, r1, u - th, u, m);
  // a passage: floor, walls and roof
  const tunnel = (f0, f1, r0, r1, u, h, m = 'inside') => { slab(f0, f1, r0, r1, u, 'floor', 0.4), box(f0, f1, r0 - 0.4, r0, u, u + h, m), box(f0, f1, r1, r1 + 0.4, u, u + h, m), box(f0, f1, r0 - 0.4, r1 + 0.4, u + h, u + h + 0.4, m); };
  // a wall across, with a hole in it
  const across = (f, r0, r1, u0, u1, h0, h1, v0, v1, m = 'wall', th = 1) => { box(f, f + th, r0, h0, u0, u1, m), box(f, f + th, h1, r1, u0, u1, m), box(f, f + th, h0, h1, u0, v0, m), box(f, f + th, h0, h1, v1, u1, m); };
  const rail = (f, r, u, turn = 0) => RAILS.push([...w(f, r, u), [0, -1.5708, 3.1416][H] - turn, SEC]);
  const pusher = (f, r, u, side, late, o = {}) => { const n = WAY[H][1].map((v) => v * -side); PUSH.push({ c: w(f, r, u), n, a: WAY[H][0], late, w: 2.4, h: 2.4, far: 3.6, every: 5, hold: 0.8, ...o }); };
  const op = (...a) => ROUTE.push([SEC, ...a]);
  const go = (f, r, u, v) => op('walk', w(f, r, u), v), hop = (f, r, u, name) => op('jump', w(f, r, u), name), look = (s, f, r, u) => op('stand', s, w(f, r, u)), drop = (f, r, u) => op('drop', w(f, r, u));
  const slip = (fn) => { const at = ROUTE.length; fn(); ROUTE.push([SEC, 'chain', ROUTE.splice(at)]); };
  const sign = (f, r, u) => SPOT.push(w(f, r, u));

  // 1. (0:00) Through the hole, left round a pillar, and out on to a black shelf. The first lit slab's on the right-hand wall; then a tunnel past the end of it
  from(0, 0, 0), sign(50, -6, 14);
  tunnel(-5, 4, -2.6, 2.6, 0, 3.4), box(-5.4, -5, -3, 3, 0, 3.8, 'inside'), box(4, 4.4, -3, -0.7, 0, 3.8, 'inside'), box(4, 4.4, 0.7, 3, 0, 3.8, 'inside'), box(4, 4.4, -0.7, 0.7, 1.9, 3.8, 'inside'), slab(4, 4.4, -0.7, 0.7, 0, 'floor', 0.4);
  slab(4.4, 16, -8, 1.6, 0, 'floor', 0.4), box(4.4, 16, 1.6, 2, 0, 7, 'inside'), box(16, 16.4, -4, 2, 0, 7, 'inside'), box(4.4, 12, -3, -1.6, 0, 7, 'inside'), box(4.4, 24, -8.4, -8, 0, 7, 'inside'), box(12, 12.4, -8, -3, 0, 7, 'inside'), box(4.4, 24, -8.4, 2, 7, 7.4, 'inside');
  slab(16, 24, -8, -4, 0, 'floor', 0.4), box(16.4, 24, -4, -3.6, 0, 7, 'inside'), slab(24, 44, -15, -1.5, 0, 'black', 2);
  box(24, 113, 3, 9, -40, 26), box(24, 25, -40, -8.4, -40, 26), box(24, 25, -3.6, 3, -40, 26), box(24, 25, -8.4, -3.6, 7.4, 26);
  slab(60, 72, -0.6, 3, -1), tunnel(79, 91, -1, 3, 0, 3.2, 'blocks'), slab(91, 105, -0.4, 3, 0, 'black'), slab(103, 105, 0, 3, 0.4, 'black'), slab(105, 107, -0.6, 3, 0.8, 'black'), slab(107, 115.4, -1.6, 3, 1.2);
  rail(-3, 0, 0), rail(41, -3, 0), rail(82, 0.2, 0);
  look(0.8, 4, 0, 1), go(3, 0, 0), go(6, 0, 0), go(14, 0, 0), go(14, -6, 0), go(22, -6, 0), go(34, -8, 0), look(1.2, 60, -20, 0), go(43.6, -3.4, 0), look(0.8, 62, 1, -1);
  hop(60.8, 0.8, -1, 'To the slab on the right-hand wall'), go(71.6, 1, -1), look(0.4, 80, 1, 1), hop(79.7, 1, 0, 'Into the tunnel past the end of it'), go(92, 1, 0), go(102.4, 1, 0), go(110, 1, 1.2);
  // 2. (0:39) Round the corner without seeing where to; and along that wall, two long ones
  from(3, -113, 1), (SEC = 2), sign(36, -6, 14);
  box(0, 100, 0.01, 7, -40, 26), slab(14.5, 24, -5, 0, 1.6), box(14.5, 15.5, -1.4, 0, 1.6, 4.4, 'black'), box(23, 24, -1, 0, 1.6, 6, 'black');
  slab(45.4, 60, -4, 0, 2.2), box(49, 51, -1.4, 0, 2.2, 3.4, 'black'), slab(55, 60, -2, 0, 2.6, 'black', 0.4), slab(80.6, 84.4, -8.5, 0, 2);
  slab(91, 109, -7.5, -1, 2.4), slab(104, 109, -6.5, -2, 2.8, 'black', 0.4), slab(106, 109, -6, -2.6, 3.2, 'black', 0.4);
  rail(17, -4, 1.6), rail(47, -3.4, 2.2), CULT.push(w(82.5, -1.2, 2), w(83.4, -2.6, 2));
  go(-2, -1.7, 1.2), look(0.8, 12, -8, 2), hop(15.4, -2.6, 1.6, 'Round the corner, blind'), go(23.6, -2.8, 1.6), look(0.9, 46, -2, 2.4), hop(46.2, -2.2, 2.2, 'To the long ledge'), go(53, -3, 2.2), go(59.6, -3, 2.2), look(0.8, 81, -4, 2);
  hop(81.4, -4.6, 2, 'To the one that sticks out'), go(84, -5, 2), look(0.4, 92, -5, 3), hop(91.8, -4.6, 2.4, 'On to the great block'), go(103, -4.4, 2.4), go(108.6, -4.4, 3.2);
  // 3. (1:07) Off the wall altogether: an island, and over to the corner of the next one
  (SEC = 3), sign(131, -5, 17);
  slab(127.6, 135, -7.5, -2.5, 3.2, 'lit', 5), slab(131, 135, -6.6, -3.2, 3.6, 'black', 0.4), slab(133, 135, -6, -3.6, 4, 'black', 0.4);
  box(152, 168, 2, 60, -40, 26), slab(154, 171.4, -1.6, 2, 4);
  rail(106.5, -4.4, 3.2), rail(157, 1.2, 4);
  look(1.2, 131, -5, 4), hop(128.4, -4.8, 3.2, 'To the island'), go(134.6, -4.8, 4), look(1, 155, 0, 5), hop(154.8, -0.2, 4, 'To the corner of the far wall'), go(169.8, 0, 4);
  // 4. (1:20) A thin black ledge, and what comes out of the wall
  from(171, -111, 2), (SEC = 4), sign(52, -4, 16);
  box(58, 86, 0, 6, -40, 26), slab(-3.6, 12, -2.4, 0, 4), slab(12, 26, -1.5, 0, 4, 'black'), slab(26, 32, -4, 0, 4, 'floor'), slab(32, 77, -1.5, 0, 4, 'black'), slab(77, 86, -6.4, 0, 4);
  for (const [f, late] of [[38, 0], [43.5, 1.9], [49, 3.7], [54.5, 0.8], [60, 2.6], [65.5, 4.4], [71, 1.3]]) pusher(f, 0, 4, 1, late);
  rail(29, -3.4, 4), rail(80, -5.8, 4);
  go(2, -1.2, 4), go(20, -0.8, 4), go(29, -1.4, 4), look(0.8, 38, -1, 5), go(34, -0.8, 4);
  for (const f of [40.8, 46.3, 51.8, 57.3, 62.8, 68.3, 74.5]) slip(() => go(f, -0.8, 4));
  go(80, -3, 4), go(85.6, -5.8, 4);
  // 5. (2:12) Over to the other wall, on your left now: under the round ones, over the top of one, and along
  (SEC = 5), sign(125, -10, 16);
  box(88, 166, -26, -18, -40, 26), box(170, 176, -26, -18, -40, 26), box(166, 170, -26, -18, -40, 4), box(166, 170, -26, -18, 7.4, 26);
  slab(97.6, 107, -18, -14.4, 4), box(110, 114.6, -18, -13.4, 1, 6.2, 'dome'), DOMES.push([...w(112.3, -16.4, 0), 6.3, 5.2]), slab(117, 129, -18, -16.2, 4, 'black'), slab(137.4, 141.4, -18, -14.2, 4.6, 'floor', 2.4), slab(151, 153.6, -18, -15.2, 4.4, 'floor', 1.6), slab(160, 172, -18, -15, 4.4);
  const ball = { w: 5.6, h: 7, far: 4.8, every: 7, hold: 1.2, ball: true };
  pusher(103.5, -18, 4, -1, 0, ball), pusher(123.5, -18, 4, -1, 3.2, ball), pusher(152.3, -18, 4.4, -1, 1.5, { w: 3, h: 3, far: 4, every: 7, hold: 1.4 });
  rail(98.8, -17.4, 4, 0), rail(139.4, -17.4, 4.6), rail(163, -17.4, 4.4);
  look(1.4, 100, -16, 5);
  slip(() => (hop(98.4, -15.4, 4, 'Across, to under the first round one'), go(106.6, -15.6, 4), hop(111.4, -15.8, 6.2, 'Up on top of the next'))), go(114.2, -16.4, 6.2);
  slip(() => (hop(118, -17, 4, 'Down the other side of it'), go(128.6, -17, 4))), look(0.4, 139, -16, 5), hop(138.2, -16, 4.6, 'To the square block'), go(141, -16.4, 4.6), look(1.6, 152, -17, 6);
  slip(() => (hop(151.8, -16.6, 4.4, 'To the little one, when the wall lets you'), go(153.2, -16.6, 4.4), hop(160.8, -16.4, 4.4, 'And off it'))), go(168, -16.4, 4.4);
  // 6. (2:48) A corridor; and a great square shaft, on its corner, with red coming in at the far end
  from(189, 57, 1), (SEC = 6), sign(50, 0, 24);
  tunnel(8, 22, -2, 2, 4.4, 3), slab(0, 8, -2, 2, 4.4, 'floor', 0.4), slab(39.6, 44.6, 4, 8, -2, 'black'), slab(53, 63.6, 1, 4.4, -4.4), slab(81, 90, -3, 3, -5, 'black'), TUBES.push({ p: w(55.5, 0, -1), h: H, long: 67, square: 17 });
  across(89, -30, 30, -34, 26, -3, 3, -5, -0.6, 'blocks'), across(21, -30, 30, -34, 26, -2, 2, 4.4, 7.4, 'blocks');
  rail(10, -1.4, 4.4), rail(41, 7.4, -2);
  go(6, 0, 4.4), go(21.6, 0, 4.4), look(1.2, 42, 5, -2), hop(40.6, 5.4, -2, 'Out into the shaft, and down'), go(44.2, 5, -2), look(1.2, 55, 3, -4), hop(53.8, 3, -4.4, 'To the lit strip'), go(63.2, 2.6, -4.4), look(0.8, 82, 0, -5), hop(81.8, 0.4, -5, 'All the way to the far end'), go(89, 0, -5);
  // 7. (3:14) Out of the hole, and pillar to pillar, with something shooting at you
  (SEC = 7), sign(140, 0, 14);
  slab(90, 99, -3, 3, -5), slab(97, 104, -2.4, 2.4, -4.6, 'lit', 1.4), slab(101, 104, -2, 2, -4.2, 'lit', 0.4);
  box(111, 124, -30, -10.6, -60, 30), slab(116, 119.8, -10.6, -8.2, -3.6), box(126, 140, 4.6, 30, -60, 30), slab(131, 135, 1.8, 4.6, -3.6), box(145, 161, -30, -5.6, -60, 30), slab(148, 160, -5.6, -2.6, -3), slab(147, 151, -2.6, -0.8, -3, 'black');
  box(171, 193, 4.6, 30, -60, 30), slab(177, 180, 2, 4.6, -6.6), slab(185.4, 191, 1.8, 4.6, -6.6), across(206, -30, 30, -60, 30, -4.4, -1.6, -6.6, -2.2), tunnel(207, 231, -4.4, -1.6, -6.6, 5);
  rail(92, -2.4, -5), rail(118.6, -10, -3.6), rail(149, -5, -3), rail(187, 4, -6.6), rail(209, -3.8, -6.6);
  CULT.push(w(116.6, -10, -3.6), w(136, 40, 8), w(203, 14, -6), w(203, 16, -6)), slab(200, 206, 12, 18, -6, 'black'), slab(134, 138, 36, 44, 8, 'black');
  go(96, 0, -5), go(103.6, -0.6, -4.2), look(1.2, 118, -9, -3), hop(116.8, -9, -3.6, 'To the little ledge on the left'), go(119.4, -9, -3.6), look(0.6, 132, 3, -3), hop(131.6, 2.8, -3.6, 'Across to the right'), go(134.6, 2.4, -3.6), look(0.6, 148, -3, -2), hop(148.8, -3.6, -3, 'And back across to the left'), go(159.6, -4, -3), look(1.2, 178, 3, -6), hop(177.8, 3.2, -6.6, 'Down to the small one'), go(179.6, 3.2, -6.6), hop(186.2, 3.2, -6.6, 'And the next'), go(190.6, 2.8, -6.6), look(0.8, 206, -3, -5), hop(207.2, -3, -6.6, 'Into the slot in the end wall'), go(229, -3, -6.6);
  // 8. (4:01) The hall of round holes. Only one of them goes anywhere
  (SEC = 8), sign(268, 4, 10);
  slab(231, 250, -5, 1.6, -6.6), slab(238, 241, -5, -3.4, -5.2, 'lit', 1.4), box(231, 232, -26, -4.8, -40, 30), box(231, 232, -1.2, 20, -40, 30), box(231, 232, -4.8, -1.2, -1.2, 30), box(231, 232, -4.8, -1.2, -40, -7.3);
  box(231, 318, -32, -26, -40, 30), box(318, 319, -26, 20, -40, 30), box(231, 302.6, 20, 26, -40, 30), box(305.4, 318, 20, 26, -40, 30), box(302.6, 305.4, 20, 26, -40, -2.6), box(302.6, 305.4, 20, 26, 0.4, 30);
  slab(254, 262.6, 16.2, 20, -6.6, 'black'), box(275.6, 280, 15.4, 20, -10, -6, 'dome'), DOMES.push([...w(277.8, 18.4, 0), -5.9, 5]), slab(290, 293, 16.6, 20, -5.4), slab(301.4, 306.6, 13.4, 20, -4.4);
  for (const [f, u, side] of [[240, 6, 1], [252, -1, 1], [264, 4, 1], [276, 1, 1], [290, 7, 1], [240, 0, -1], [254, 6, -1], [268, 0, -1], [282, 6, -1], [296, 1, -1], [310, 7, -1]]) TUBES.push({ p: w(f, side * (side > 0 ? 20 : 26), u), h: H, side, shut: true });
  TUBES.push({ p: w(304, 20, -1.1), h: H, side: 1 });
  rail(234, 1, -6.6), rail(258, 19.4, -6.6), rail(277.8, 19.2, -6), CULT.push(w(262, -22, -8)), slab(258, 266, -26, -20, -8, 'black');
  go(236, -1.4, -6.6), look(1.6, 270, 4, 0), go(249.4, 0.8, -6.6), look(1.4, 257, 18, -4), hop(255.4, 16.9, -6.6, 'Over to the right, under the holes'), go(262.2, 17.6, -6.6), look(0.8, 278, 17, -5), hop(276.6, 17.6, -6, 'On top of the round one'), go(279.6, 17.6, -6), look(1.2, 262, -22, -7), look(0.4, 292, 18, -4), hop(290.8, 18, -5.4, 'To the step'), go(292.6, 17.8, -5.4), hop(302.4, 17.4, -4.4, 'To under the one that’s open'), go(304, 14, -4.4), look(0.9, 304, 20, -1), hop(304, 20.8, -2.6, 'Up, and in');
  // 9. (4:38) A black pipe; a green room; down a crack in it, and through some white ones on your hands and knees
  from(493, 77, 2), (SEC = 9), sign(36, 0, 14);
  tunnel(6, 24, -1.4, 1.4, -2.6, 3), slab(0, 6, -1.4, 1.4, -2.6, 'floor', 0.1), slab(24, 36, -9, 9, -2.6, 'moss'), slab(36, 40, -9, -1.6, -2.6, 'moss'), slab(36, 40, 1.6, 9, -2.6, 'moss'), slab(40, 54, -9, 9, -2.2, 'moss'), slab(43, 54, -9, 9, -1, 'moss', 1.2), slab(46, 54, -9, 9, 0.4, 'moss', 1.4);
  box(24, 54, -9.4, -9, -2.6, 13, 'green'), box(24, 54, 9, 9.4, -2.6, 13, 'green'), box(54, 54.4, -9.4, 9.4, 0.4, 13, 'green'), box(23.6, 24, -9.4, -1.8, -2.6, 13, 'green'), box(23.6, 24, 1.8, 9.4, -2.6, 13, 'green'), box(23.6, 24, -1.8, 1.8, 0.4, 13, 'green');
  slab(35.6, 40, -1.6, 1.6, -7.6, 'floor'), box(35.2, 35.6, -2, 2, -7.6, -3.3, 'inside'), box(35.6, 40, -2, -1.6, -7.6, -3.3, 'inside'), box(35.6, 40, 1.6, 2, -7.6, -3.3, 'inside'), tunnel(40, 56, -1.6, 1.6, -7.6, 2.6);
  tunnel(56, 65, -4, 4, -7.6, 3.4, 'pale'), box(56, 56.4, -4, -1.6, -7.6, -4.2, 'pale'), box(56, 56.4, 1.6, 4, -7.6, -4.2, 'pale'), box(65, 73, -4, -1.1, -7.6, -4.2, 'pale'), box(65, 73, 1.1, 4, -7.6, -4.2, 'pale'), slab(65, 73, -1.1, 1.1, -6.6, 'pale', 1), box(65, 73, -1.1, 1.1, -4.6, -4.2, 'pale');
  tunnel(73, 83, -4, 4, -7.6, 3.4, 'pale'), box(83, 83.4, -4.4, -1.2, -7.6, -4.2, 'pale'), box(83, 83.4, 1.2, 4.4, -7.6, -4.2, 'pale');
  rail(27, 3, -2.6), rail(80, 3, -7.6);
  go(3, 0, -2.6), go(12, 0, -2.6, 8.5), go(30, 0, -2.6), look(2.4, 48, 3, 6), go(35.5, 0, -2.6), drop(37.6, 0, -7.6), go(58, 0, -7.6), go(63.8, 0, -7.6), hop(66, 0, -6.6, null), go(72.4, 0, -6.6), drop(74, 0, -7.6), go(82, 0, -7.6);
  // 10. (5:17) Out into bright mist, the wall on your left: round one great drum, under the next, and a leap at a slot with a light in it
  (SEC = 10), sign(112, 4, 6);
  across(83.4, -60, 8, -50, 30, -1.2, 1.2, -7.6, -5, 'cliff'), slab(83, 92, -2.4, 2.4, -7.6, 'floor'), CYL.push({ ...pt(w(111, -19, 0)), r: 17.5, y0: -50, y1: 30 }, { ...pt(w(141, -30, 0)), r: 16, y0: -50, y1: 30 });
  for (let a = 10; a <= 52; a += 7) { const q = (a * Math.PI) / 180, [f, r] = [111 + 18.6 * Math.sin(q), -19 + 18.6 * Math.cos(q)]; slab(f - 1.5, f + 1.5, r - 1.3, r + 1.3, -8.2); }
  slab(131, 136, -13.4, -8, -8.2, 'floor'), slab(136, 144, -12.4, -6.6, -7.8, 'floor', 2), slab(138, 141, -12, -10.4, -7, 'floor', 1), across(166, -60, 8, -50, 30, -10.2, -8.4, -8.8, -4.4, 'cliff');
  rail(86, 1.8, -7.6), rail(115.8, -0.6, -8.2), rail(143, -11.6, -7.8);
  const ring = (a, k = 18.9) => { const q = (a * Math.PI) / 180; return [111 + k * Math.sin(q), -19 + k * Math.cos(q), -8.2]; };
  go(88, 0.6, -7.6), look(1.4, 112, 4, -6), go(91.6, 1.2, -7.6), hop(...ring(8.6, 19.3), 'Round the belly of the drum'); for (let a = 14; a <= 50; a += 6) go(...ring(a)); look(0.5, 133, -10, -8), hop(131.8, -9.6, -8.2, 'Under the next one'), go(137, -9, -7.8), go(143.6, -8.8, -7.8), look(1.8, 166, -9.3, -7), hop(167.4, -9.3, -8.8, 'The leap at the slot');
  // 11. (5:42) Concrete: a crack, a room, and a tall narrow shaft you go down by whatever sticks out; then the way in to the fight
  (SEC = 11), sign(205, -9, 8);
  tunnel(167, 178, -10.2, -8.4, -8.8, 4.4, 'concrete'), tunnel(178, 187, -14, -4, -8.8, 4, 'concrete'), box(178, 178.4, -14, -10.2, -8.8, -4.8, 'concrete'), box(178, 178.4, -8.4, -4, -8.8, -4.8, 'concrete');
  box(187, 243, -15, -14, -40, 4, 'concrete'), box(187, 243, -4, -3, -40, 4, 'concrete'), box(187, 187.4, -14, -4, -4.8, 4, 'concrete'), box(187, 187.4, -14, -4, -40, -9.2, 'concrete'), slab(187.4, 194, -14, -4, -13, 'floor');
  slab(201, 213, -14, -12.9, -12.4, 'floor', 0.4), slab(218, 221.4, -7.4, -4, -15, 'floor', 2), box(221.4, 222.4, -7.4, -4, -40, 0, 'concrete'), slab(229, 232.4, -14, -10.6, -14.4, 'floor', 2), across(243, -15, -3, -40, 4, -10.4, -7.6, -16.4, -13.4, 'concrete'), slab(239, 243, -10.4, -7.6, -16.4), tunnel(244, 262, -10.4, -7.6, -16.4, 2.6, 'rock');
  rail(181, -13.4, -8.8), rail(190, -13.4, -13), rail(219.4, -4.6, -15);
  go(176, -9.3, -8.8), go(186.6, -9, -8.8), look(0.6, 192, -9, -13), drop(189.6, -9, -13), go(193.6, -11.4, -13), look(1.4, 204, -13.4, -12), hop(201.8, -13.4, -12.4, 'To the ledge along the left'), go(212.6, -13.4, -12.4, 3.5), look(0.8, 219, -6, -15), hop(218.8, -6.4, -15, 'Over to the block on the right'), go(220.2, -7.1, -15), look(2, 230, -12, -14), hop(229.8, -11.4, -14.4, 'And back to the left'), go(232, -10.9, -14.4), look(0.6, 242, -9, -16), hop(240, -9, -16.4, 'Down to the hole with the light in it'), go(259, -9, -16.4), look(1.5, 268, -9, -15);
  const GOAL = w(258, -9, -16.4);
  function pt([x, , z]) { return { x, z }; }
  const push = (i, t) => { const o = PUSH[i], p = mod(t - o.late, o.every), go = o.every - o.hold - 0.6; return { frost: p > go - 1 && p < go, out: p < go ? 0 : p < go + o.hold ? clamp((p - go) / 0.12) : 1 - clamp((p - go - o.hold) / 0.6) }; };
  // where you are, from the middle of the bit of wall it comes out of: along it, and out from it
  const off = (o, p) => { const [x, z] = [p[0] - o.c[0], p[2] - o.c[2]]; return [x * o.a[0] + z * o.a[1], x * o.n[0] + z * o.n[1]]; };

  // --- How you move: one step of it. s: { p, v, on, push, fuel, held }; i: { x, z: which way (1 at most), run, jump: held } ---
  const solids = () => B;
  const start = (p) => ({ p: p.slice(), v: [0, 0, 0], on: true, pushed: false, fuel: P.fuel, held: false, lit: 0, floating: false });
  function step(s, i, t, dt) {
    const { p, v } = s;
    const tap = i.jump && !s.held;
    s.held = i.jump;
    s.floating = false;
    if (tap && s.on) (v[1] = P.jump), (s.on = false);
    else if (tap && !s.pushed && !s.on) (v[1] = P.push), (s.pushed = true), (s.lit = 0.35);
    s.lit = Math.max(0, s.lit - dt);
    if (!s.on) {
      v[1] -= P.g * dt;
      if (s.pushed && i.jump && s.fuel > 0 && v[1] < jets(s.fuel)) (v[1] = Math.min(jets(s.fuel), v[1] + 26 * dt)), (s.fuel -= dt), (s.floating = true);
      v[1] = Math.max(v[1], -30);
    }
    const top = s.on ? (i.run ? P.run : P.walk) : s.pushed ? P.float : Math.max(P.walk, Math.min(P.air, Math.hypot(v[0], v[2])));
    const [wx, wz] = [i.x * top, i.z * top];
    const d = Math.hypot(wx - v[0], wz - v[2]);
    const k = Math.min(1, ((s.on ? 60 : 18) * dt) / (d || 1));
    (v[0] += (wx - v[0]) * k), (v[2] += (wz - v[2]) * k);
    const near = solids(t).filter((b) => b.x0 < p[0] + 2 && b.x1 > p[0] - 2 && b.z0 < p[2] + 2 && b.z1 > p[2] - 2 && b.y0 < p[1] + 4 && b.y1 > p[1] - 3);
    const hit = (b) => p[0] + P.r > b.x0 && p[0] - P.r < b.x1 && p[2] + P.r > b.z0 && p[2] - P.r < b.z1 && p[1] + P.tall > b.y0 && p[1] < b.y1 - 1e-4;
    for (const a of [0, 2]) {
      p[a] += v[a] * dt;
      for (const b of near) if (hit(b)) {
        if (b.y1 - p[1] <= P.step && v[1] <= 0.1) { p[1] = b.y1; continue; }
        const [lo, hi] = a ? [b.z0, b.z1] : [b.x0, b.x1];
        (p[a] = v[a] > 0 ? lo - P.r - 1e-4 : hi + P.r + 1e-4), (v[a] = 0);
      }
    }
    const was = s.on;
    s.on = false;
    p[1] += v[1] * dt - (was ? 0.05 : 0);
    for (const b of near) if (hit(b)) {
      if (v[1] > 0.1) (p[1] = b.y0 - P.tall - 1e-4), (v[1] = 0);
      else (p[1] = b.y1), (v[1] = 0), (s.on = true), (s.pushed = false), (s.fuel = P.fuel);
    }
    if (was && !s.on) p[1] += 0.05;
    // the drums are round
    for (const c of CYL) { const [x, z] = [p[0] - c.x, p[2] - c.z], q = Math.hypot(x, z); if (q < c.r + P.r) (p[0] = c.x + (x / q) * (c.r + P.r)), (p[2] = c.z + (z / q) * (c.r + P.r)); }
    let what = null;
    // shoved
    PUSH.forEach((o, n) => { const e = push(n, t).out, [a, d] = off(o, p); if (e > 0.02 && Math.abs(a) < o.w / 2 + 0.2 && p[1] < o.c[1] + o.h && p[1] > o.c[1] - 1 && d > -0.5 && d - P.r < o.far * e) { const k = o.far * e + P.r - d; (p[0] += o.n[0] * k), (p[2] += o.n[1] * k), (v[0] = o.n[0] * 13), (v[1] = Math.max(v[1], 2)), (v[2] = o.n[1] * 13), (s.on = false), (what = 'shoved'); } });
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

  // --- Somebody running it: start to finish, never falling, by the same clock ---
  function run() {
    let [segs, jumps] = [[], []];
    let [t, here] = [0, B0];
    const stuck = [];
    const add = (sec, dur, kind, pos, more = {}) => segs.push({ t0: t, t1: (t += dur), kind, pos, sec, ...more });
    const shoved = (p, q) => PUSH.some((o, i) => { const [a, d] = off(o, p); return push(i, q).out > 0.02 && Math.abs(a) < o.w / 2 + 0.6 && Math.abs(p[1] - o.c[1]) < o.h + 1 && d < o.far + 0.6 && d > -1; });
    const can = {
      walk(sec, to, v = P.walk) { const a = here; add(sec, Math.hypot(to[0] - a[0], to[2] - a[2]) / v, 'walk', (k) => [lerp(a[0], to[0], k), a[1], lerp(a[2], to[2], k)], { up: to[1] - a[1], to }), (here = to); },
      stand(sec, s, look) { const a = here; if (s > 0) add(sec, s, 'wait', () => a, { look }); },
      drop(sec, to) { const a = here; add(sec, Math.sqrt((2 * (a[1] - to[1])) / P.g), 'drop', (k) => [lerp(a[0], to[0], k), a[1] + (to[1] - a[1]) * k * k, lerp(a[2], to[2], k)]), (here = to); },
      jump(sec, b, name) {
        const a = here, d = Math.hypot(b[0] - a[0], b[2] - a[2]), dy = b[1] - a[1];
        let h = how(d, dy);
        if (!h) stuck.push([name, d, dy, reach(dy)]), (h = { pts: arcs(true, true, P.fuel), n: 200, x: 30, push: true, float: 3 });
        const T = h.n / 60;
        if (name) jumps.push({ sec, name, dy, d, reach: reach(dy), T, push: h.push, float: h.float, run: h.run, t, from: a, to: b });
        add(sec, T, 'jump', (k) => { const i = Math.min(h.n, k * h.n), j = Math.min(h.n - 1, Math.floor(i)), u = i - j, [p, q] = [h.pts[j], h.pts[j + 1]], x = lerp(p[0], q[0], u) / h.x; return [lerp(a[0], b[0], x), k > 0.999 ? b[1] : a[1] + lerp(p[1], q[1], u), lerp(a[2], b[2], x)]; }, { push: h.push, float: h.float });
        here = b;
      },
      // (try it from now, and a bit later, and a bit later, till nothing hits you on the way)
      chain(sec, list) {
        const keep = [segs, jumps, t, here];
        for (let s = 0; s < 40; s += 0.1) {
          (segs = [...keep[0]]), (jumps = [...keep[1]]), (t = keep[2]), (here = keep[3]);
          can.stand(sec, s);
          for (const o of list) can[o[1]](o[0], ...o.slice(2));
          let fine = true;
          for (let q = keep[2]; q < t && fine; q += 0.05) { const g = segs.find((o) => q < o.t1), p = g.pos((q - g.t0) / (g.t1 - g.t0), q); fine = !shoved(p, q) && !shoved(p, q + 0.2); }
          if (fine) return;
        }
        stuck.push([sec, 'no way through']);
      },
    };
    for (const [sec, what, ...a] of ROUTE) can[what](sec, ...a);
    // (steps: a walk's as high as whatever's under it)
    for (const s of segs) if (s.kind === 'walk') { const { pos } = s; s.pos = (k) => { const p = pos(k); let y = -99; for (const b of B) if (p[0] > b.x0 - 0.3 && p[0] < b.x1 + 0.3 && p[2] > b.z0 - 0.3 && p[2] < b.z1 + 0.3 && b.y1 > y && b.y1 < p[1] + (s.up > 0 ? s.up : 0) + 0.05 && b.y1 > p[1] + Math.min(0, s.up) - 0.05) y = b.y1; return [p[0], y === -99 ? lerp(p[1], s.to[1], k) : y, p[2]]; }; }
    return { segs, jumps, stuck, long: t, starts: Array.from({ length: 11 }, (_, n) => segs.find((s) => s.sec === n + 1)?.t0 ?? 0) };
  }
  const B0 = [0, 0, 1];
  const where = (r, t) => { const q = clamp(t, 0, r.long - 1e-4); let [a, b] = [0, r.segs.length - 1]; while (a < b) { const m = (a + b) >> 1; if (q < r.segs[m].t1) b = m; else a = m + 1; } const s = r.segs[a]; return { p: s.pos((q - s.t0) / (s.t1 - s.t0 || 1), q), s }; };
  root.J = { P, B, CYL, PUSH, push, RAILS, CULT, DOMES, TUBES, SPOT, WAY, GOAL, start, step, solids, how, reach, arc, run, where, lerp, clamp };
})(typeof window === 'undefined' ? globalThis : window);
