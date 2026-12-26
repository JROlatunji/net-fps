// Level 3's jumps, in grey (docs/level-3.md, "The jumps"): fourth go, from the Groom's own 48 notes on the clip (Dec 26). Where everything is, how it moves, how you
// jump, and somebody running the whole of it. Plain numbers, no three.js: page.js draws it and lets you play it, check.cjs checks that every jump can be done,
// with the same step() you play with. Metres. y is where your feet are.
(function (root) {
  // Jump; press again in the air for a push; and keep hold of it, and your suit's jets hold you up: a bit of a climb to begin with (lift),
  // less and less, till they're only letting you down slowly (sink), and then they've run out
  const P = { g: 9, jump: 6, push: 4.45, walk: 5.5, run: 8.5, air: 7, float: 5, lift: 0.8, sink: 1.5, fuel: 3.2, r: 0.35, tall: 1.75, step: 0.45 };
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
  const jets = (left) => lerp(-P.sink, P.lift, left / P.fuel); // how fast they'd have you going up, with that much left
  const mod = (a, n) => ((a % n) + n) % n;

  // --- The route, in order. Each stretch is laid out as you walk it: f, how far on; r, how far to the right; u, how high. from(): where it starts, and which way
  // it faces (0: -Z, 1: +X, 2: +Z). What you do goes in ROUTE, next to what you do it on ---
  const [B, CYL, PUSH, RAILS, CULT, ROUTE, SPOT, TILT, GATE, BLAST, RING, PORTAL, SHAFT, GUN, PADS] = Array.from({ length: 15 }, () => []);
  const WAY = [[[0, -1], [1, 0]], [[1, 0], [0, 1]], [[0, 1], [-1, 0]]];
  let [O, H, SEC] = [[0, 0], 0, 1];
  const from = (x, z, h) => ((O = [x, z]), (H = h));
  const w = (f, r, u) => { const [a, b] = WAY[H]; return [O[0] + a[0] * f + b[0] * r, u, O[1] + a[1] * f + b[1] * r]; };
  const span = (f0, f1, r0, r1) => { const [a, b] = [w(f0, r0, 0), w(f1, r1, 0)]; return { x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]), z0: Math.min(a[2], b[2]), z1: Math.max(a[2], b[2]) }; };
  const box = (f0, f1, r0, r1, u0, u1, m = 'wall') => { const b = { ...span(f0, f1, r0, r1), y0: u0, y1: u1, m }; B.push(b); return b; };
  const slab = (f0, f1, r0, r1, u, m = 'lit', th = 0.7) => box(f0, f1, r0, r1, u - th, u, m); // (lit: the cult's light on it, and that's the way on)
  const tunnel = (f0, f1, r0, r1, u, h, m = 'inside') => { slab(f0, f1, r0, r1, u, 'floor', 0.4), box(f0, f1, r0 - 0.4, r0, u, u + h, m), box(f0, f1, r1, r1 + 0.4, u, u + h, m), box(f0, f1, r0 - 0.4, r1 + 0.4, u + h, u + h + 0.4, m); };
  // a wall across, with a hole in it
  const across = (f, r0, r1, u0, u1, h0, h1, v0, v1, m = 'wall', th = 1) => { box(f, f + th, r0, h0, u0, u1, m), box(f, f + th, h1, r1, u0, u1, m), box(f, f + th, h0, h1, u0, v0, m), box(f, f + th, h0, h1, v1, u1, m); };
  const rail = (f, r, u, turn = 0) => RAILS.push([...w(f, r, u), [0, -1.5708, 3.1416][H] - turn, SEC]);
  // out of the wall at r, pushing you to the left (side 1) or the right (-1). w: how long a piece of the ledge it sweeps; slow: s to come out
  const pusher = (f, r, u, side, late, o = {}) => { const n = WAY[H][1].map((v) => v * -side); PUSH.push({ c: w(f, r, u), n, a: WAY[H][0], late, w: 2.4, h: 2.4, far: 3.4, every: 4.6, hold: 0.8, slow: 0.12, ...o }); };
  // a floor that tips. n: which way's down (1: right, -1: left); a: how far; and if there's every, by the clock
  const tilt = (f0, f1, r0, r1, u, n, a, o = {}) => TILT.push({ ...span(f0, f1, r0, r1), y: u, h: w(f0, n > 0 ? r0 : r1, 0), n: WAY[H][1].map((v) => v * n), wide: r1 - r0, a, ...o });
  const gate = (f, r0, r1, u, h, late, o = {}) => GATE.push({ ...span(f, f + 0.4, r0, r1), y0: u, y1: u + h, along: WAY[H][0][0] ? 0 : 2, late, every: 5, open: 2.6, ...o });
  const op = (...a) => ROUTE.push([SEC, ...a]);
  const go = (f, r, u, v) => op('walk', w(f, r, u), v), hop = (f, r, u, name) => op('jump', w(f, r, u), name), look = (s, f, r, u) => op('stand', s, w(f, r, u)), drop = (f, r, u) => op('drop', w(f, r, u));
  const slip = (fn, stay = 0) => { const at = ROUTE.length; fn(); ROUTE.push([SEC, 'chain', ROUTE.splice(at), stay]); };
  const sign = (f, r, u) => SPOT.push(w(f, r, u));

  // 1. (0:00) Out through a hole in the station, away from the cult. (0:06) Over the first gap, between two uprights: too far either way and you've hit one.
  // (0:21) And the first leap down, to a shelf
  from(0, 0, 0), sign(24, -5, 9);
  tunnel(-9, 3, -3, 3, 0, 3.6), box(-9.4, -9, -3.4, 3.4, 0, 4, 'inside'), across(3, -9, 9, -7, 9, -0.6, 0.6, 0, 2.1, 'inside', 0.6), slab(3, 3.6, -0.6, 0.6, 0, 'floor', 0.4);
  CULT.push(w(-7.8, -1.6, 0), w(-8.2, 0.4, 0), w(-7.6, 1.9, 0));
  slab(3.6, 6.4, -1.1, 1.1, 0, 'floor'), box(11, 12, 1, 7, -60, 24), box(11, 12, -7, -1, -60, 24), slab(17.6, 28, -0.75, 0.75, -0.8);
  box(40, 190, 3.6, 14, -110, 30), slab(45, 55, 1.3, 3.6, -9);
  rail(-3, 0, 0), rail(19, 0, -0.8, 0);
  look(0.8, 3, 0, 1), go(5.9, 0, 0), look(0.8, 18, 0, 0), hop(18.4, 0, -0.8, 'Over the first gap, between the uprights'), go(27.6, 0, -0.8), look(1.2, 47, 2.4, -8), hop(45.9, 2.4, -9, 'The first leap down'), go(52, 2.4, -9);
  // 2. (0:27) A corridor there's barely room for one of you in. (0:33) The first blocks. (0:45) A massive leap down, on to a shelf with more of them; (0:50) and past those
  (SEC = 2), sign(96, -5, 6);
  tunnel(55, 68, 1.9, 2.9, -9, 2.1), box(55, 56, 0.4, 1.5, -10, -6, 'inside'), slab(68, 89, 1.6, 3.6, -9), slab(106, 128, 0.9, 3.6, -21);
  pusher(74, 3.6, -9, 1, 0), pusher(80.5, 3.6, -9, 1, 2.3), pusher(109.6, 3.6, -21, 1, 1), pusher(115.4, 3.6, -21, 1, 3.2), pusher(121, 3.6, -21, 1, 0.4);
  rail(56.5, 2.4, -9), rail(86.5, 2.6, -9), rail(126.4, 2.6, -21);
  go(56, 2.4, -9), go(70.6, 2.4, -9);
  for (const f of [77.2, 84.4]) slip(() => go(f, 2.4, -9));
  go(88.6, 2.4, -9), look(1.6, 110, 2, -20), slip(() => hop(107, 2.2, -21, 'The massive leap, down between the blocks'), 0.5);
  for (const f of [112.6, 118.2, 125]) slip(() => go(f, 2.2, -21));
  go(127.6, 1.6, -21);
  // 3. (0:53) Out, and down: a thing sticking out of the wall. (1:07) Further out, further down, and hardly any of it. (1:14) And back in to the corner
  (SEC = 3), sign(176, -8, -14);
  slab(145.6, 148.4, -3.4, 3.6, -30), slab(148.4, 157, -1.9, -0.1, -29.7, 'lit', 1.4), slab(179, 186, -5.6, -4.5, -44, 'lit', 1), slab(203, 214, -1.4, 1.6, -46);
  box(181, 184, -5.4, -4.7, -120, -45, 'post');
  rail(155.4, -1, -29.7), rail(204, 1, -46);
  look(1.4, 147, 0, -29), hop(146.5, 0.2, -30, 'Out and down, to the first one sticking out'), go(147.6, -1, -30), go(156.6, -1, -29.7), look(1.6, 181, -5, -43), hop(179.8, -5.05, -44, 'Way out and way down, to the thin one'), go(185.6, -5.05, -44), look(1, 204, 0, -45), hop(203.8, -0.2, -46, 'Back in, to the corner'), go(213.3, 0, -46);
  // 4. (1:32) Round the corner. (1:45) A ledge as wide as you are, and a roof on it, so there's no jumping. (1:53) And blocks nearly as long as the time you've got
  from(1.6, -212, 1), (SEC = 4), sign(28, -6, -34);
  box(0, 62, 0, 10, -110, 10), slab(0, 57, -1.1, 0, -46, 'black'), box(0, 57, -1.5, 0, -43.95, -43.2, 'blocks'), box(0, 9, -1.5, -1.1, -46.7, -43.2, 'blocks'), slab(57, 63, -4.4, 0, -46);
  pusher(12.4, 0, -46, 1, 0, { h: 2, far: 2.2 }), pusher(17.4, 0, -46, 1, 2.2, { h: 2, far: 2.2 });
  for (const [f, wide, late] of [[25.4, 9, 0], [37.4, 10, 1.4], [49.4, 9, 2.6]]) pusher(f, 0, -46, 1, late, { w: wide, h: 2, far: 2.2, every: 4, hold: 1, slow: 0.55 });
  rail(3, -0.5, -46), rail(31.2, -0.5, -46), rail(60, -0.8, -46);
  go(5, -0.55, -46), go(10.4, -0.55, -46);
  for (const f of [14.9, 20]) slip(() => go(f, -0.55, -46));
  for (const f of [31.2, 43.6, 55.4]) slip(() => go(f, -0.55, -46, 8.2));
  // 5. (2:14) Across, to the other wall. (2:20) Over something tall, that slopes: stand about on it and you're off. (2:27) A lift: land on it, and up.
  // (2:39) Off that, on to next to nothing
  (SEC = 5), sign(96, -9, -28);
  box(66, 130, -30, -18, -110, 10), slab(75, 91, -18, -16, -47), slab(114.4, 116, -18, -16.7, -34), slab(124, 131, -18, -14.6, -34.4);
  tilt(80.6, 84.6, -18, -15.6, -43.7, 1, 0.5);
  for (let i = 0; i < 6; i++) box(80.8, 84.4, -18 + 0.4 * i, -17.6 + 0.4 * i, -47, -44 - 0.546 * 0.4 * (i + 1), 'dome');
  const LIFT = { ...span(100, 103, -18, -15.2), low: -47.4, high: -34, every: 11, hold: 2.8, move: 2.7 };
  rail(76, -17.4, -47), rail(89, -17.4, -47), rail(125.4, -17.4, -34.4);
  go(62.4, -3.8, -46), look(1.3, 76, -16, -46), hop(75.9, -16.8, -47, 'Across, to the ledge on the other wall'), go(78.6, -17, -47), look(0.5, 82, -17, -44), hop(82.2, -17, -44.25, 'Up on to the slope'), hop(87, -17, -47, 'And off it, before it has you off'), go(90.6, -17, -47), look(1, 101, -17, -46);
  op('lift', w(101.2, -16.7, -47.4), 'On to the lift, while it is down'), go(102.6, -17, -34), look(0.4, 115, -17, -34), hop(115.2, -17.3, -34, 'On to next to nothing'), look(0.6, 125, -17, -34), hop(124.7, -16.8, -34.4, 'To the corner');
  // 6. (2:49) Another corridor, (2:52) and it turns right. (2:56) The belly of a machine: gates that drop, and a floor that tips you out to the left
  (SEC = 6);
  across(131, -30, 6, -110, 10, -17.3, -16.3, -34.4, -32.3, 'blocks', 0.6), slab(131, 139, -17.3, -16.3, -34.4, 'floor', 0.4), box(131.6, 139.4, -17.7, -17.3, -34.4, -32.3, 'inside'), box(131.6, 138, -16.3, -15.9, -34.4, -32.3, 'inside'), box(139, 139.4, -17.3, -16.3, -34.4, -32.3, 'inside'), box(131.6, 139.4, -17.7, -15.9, -32.3, -31.9, 'inside');
  go(133, -16.8, -34.4), go(138.5, -16.8, -34.4);
  from(1.6 + 138.5, -212 - 16.3, 2), sign(26, -6, -24);
  tunnel(0, 10, -0.5, 0.5, -34.4, 2.1), slab(10, 13.4, -1.8, 1.8, -34.4, 'floor'), slab(20.4, 23, -1.8, 1.8, -34.4, 'floor'), slab(31, 41, -1.4, 1.8, -34.4, 'floor'), slab(41, 49, -2.4, 2.4, -34.4);
  box(10, 41.4, 1.8, 6, -44, -24, 'blocks'), box(10, 41.4, -2.2, 1.8, -31.4, -27, 'blocks'), box(9.6, 10, -4, -0.5, -40, -27, 'blocks'), box(9.6, 10, 0.5, 6, -40, -27, 'blocks'), box(9.6, 10, -0.5, 0.5, -32.3, -27, 'blocks');
  gate(13, -2.2, 1.8, -34.4, 3, 0), gate(22.6, -2.2, 1.8, -34.4, 3, 2.4, { jaws: true }), gate(40.6, -2.2, 1.8, -34.4, 3, 1, { jaws: true });
  tilt(13.4, 20.4, -1.8, 1.8, -34.4, -1, 0.95, { every: 6.4, flat: 3, late: 0 }), tilt(23, 31, -1.8, 1.8, -34.4, -1, 0.95, { every: 6.4, flat: 3, late: 3 });
  pusher(35.6, 1.8, -34.4, 1, 1.5, { w: 3, h: 2.6, far: 3.8 });
  rail(11, 1.2, -34.4);
  go(9, 0, -34.4), go(12, 0.6, -34.4), look(1.6, 20, 0, -34);
  slip(() => go(21.5, 0.8, -34.4, 8), 1), slip(() => go(32.4, 0.8, -34.4, 8), 1), slip(() => go(38.6, 0.4, -34.4)), slip(() => go(43, 0, -34.4, 8));
  // 7. (3:28) Slanted shafts, that line up as a V, with something small to stand on on each; and it goes off, softly, and so do you. (3:54) A tiny hole, up in the wall,
  // and somebody over it, shooting
  (SEC = 7), sign(92, 0, -20);
  rail(44, 1.8, -34.4);
  for (const [f, r, u, late] of [[63.5, -7, -35, 0.6], [79.5, 4.6, -34.6, 4.4], [95.5, -6, -34.2, 2.2], [111, 3.4, -33.6, 0]]) { const s = Math.sign(r); slab(f - 1.5, f + 1.5, r - 1.4, r + 1.4, u), SHAFT.push([w(f, r + s * 2.6, u), WAY[H][1].map((v) => v * s)]), BLAST.push({ ...span(f - 1.7, f + 1.7, r - 1.6, r + 1.6), y: u, c: w(f, r + s * 1.2, u + 0.8), n: WAY[H][1].map((v) => v * -s), late, every: 6 }); }
  across(126, -34, 34, -110, 16, -1.6, -0.5, -32, -29.9), slab(124.4, 126, -1.8, -0.3, -32, 'black', 0.4), slab(122.4, 126, -6, 4, -23.6, 'black');
  for (const r of [-4, -1, 2]) GUN.push(w(123.4, r, -23.6)), CULT.push(w(123.4, r, -23.6));
  go(48.4, -0.6, -34.4), look(1.8, 80, 0, -32);
  slip(() => hop(62.7, -6.6, -35, 'To the first shaft'), 2.6), slip(() => (go(64.6, -6.2, -35), hop(78.7, 4.2, -34.6, 'To the second')), 2.6), slip(() => (go(80.6, 3.8, -34.6), hop(94.7, -5.6, -34.2, 'To the third')), 2.6);
  slip(() => (go(96.6, -5.2, -34.2), hop(110.2, 3, -33.6, 'To the fourth')), 2.6), slip(() => (go(112, 2.4, -33.6), hop(125.1, -1.05, -32, 'At the tiny hole, being shot at'))), go(128.5, -1.05, -32);
  // 8. (3:56) In, and it's tight. (3:59) Over a chasm; (4:02) and look at that. (4:17) A dozen ways on, and only one of them's the way
  (SEC = 8), sign(160, 0, -17);
  tunnel(127, 139, -1.55, -0.55, -32, 2.1), box(138, 139, -34, -1.95, -110, 16), box(138, 139, -0.15, 34, -110, 16), box(138, 139, -1.95, -0.15, -110, -32.4), box(138, 139, -1.95, -0.15, -29.5, 16), slab(153, 162, -3, 3, -33, 'lit', 1.6);
  const MID = [157.5, 0];
  for (const [u, far, list] of [[-35, 18.5, [-78, -47, -16, 16, 47, 78]], [-31.4, 20.5, [-94, -62, -32, 32, 62, 94]]]) for (const d of list) { const q = (d * Math.PI) / 180, at = (k) => [MID[0] + k * Math.cos(q), MID[1] + k * Math.sin(q)], [f, r] = at(far); slab(f - 1.3, f + 1.3, r - 1.3, r + 1.3, u, 'lip', 0.5); const c = w(...at(far + 0.7), u), i = w(...at(far - 0.7), u), e = w(...at(2.6), -33); PORTAL.push({ c, i, e, n: [(i[0] - c[0]) / 1.4, (i[2] - c[2]) / 1.4], cult: PORTAL.length % 3 === 1 }); }
  rail(129, -1.05, -32), rail(155, 2.2, -33);
  go(137, -1.05, -32), go(138.6, -1.05, -32), look(0.5, 154, 0, -33), hop(153.9, -0.6, -33, 'Over the chasm'), go(157.5, 0, -33), look(3.4, 190, 6, -20), op('portal');
  // 9. (4:45) A garden, that's no business being here. (5:01) Behind the hedge in the corner of it, a hole. (5:09) Down that, and it's tight again
  from(230, -120, 1), (SEC = 9), sign(24, 0, -14);
  tunnel(0, 12, -1.2, 1.2, -32, 2.8), box(-0.4, 0, -1.6, 1.6, -32, -29, 'inside');
  slab(12, 31, -12, 12, -32, 'moss'), slab(31, 32.4, -12, 8.4, -32, 'moss'), slab(31, 32.4, 9.8, 12, -32, 'moss'), slab(32.4, 36, -12, 12, -32, 'moss');
  box(11.6, 12, -12.4, -1.2, -32, -16, 'green'), box(11.6, 12, 1.2, 12.4, -32, -16, 'green'), box(11.6, 12, -1.2, 1.2, -29.2, -16, 'green'), box(12, 36, -12.4, -12, -32, -16, 'green'), box(12, 36, 12, 12.4, -32, -16, 'green'), box(36, 36.4, -12.4, 12.4, -32, -16, 'green');
  box(28.2, 29.4, 5.4, 10.9, -32, -29.4, 'hedge'), box(28.2, 36, 5, 5.8, -32, -29.4, 'hedge'), box(18, 22, -9, -5, -32, -31.5, 'bed'), box(17, 20, 4, 8, -32, -31.5, 'bed'), box(26, 32, -8, -3, -32, -31.4, 'bed');
  slab(31, 48, 8.55, 9.65, -37, 'floor', 0.4), box(30.6, 31, 8.1, 10.1, -37.4, -32.7, 'inside'), box(31, 48, 8.15, 8.55, -37, -34.95, 'inside'), box(31, 48, 9.65, 10.05, -37, -34.95, 'inside'), box(32.4, 48, 8.15, 10.05, -34.95, -34.5, 'inside'), box(31, 32.4, 8, 8.4, -34.95, -32, 'inside'), box(31, 32.4, 9.8, 10.2, -34.95, -32, 'inside'), box(32.4, 32.8, 8, 10.2, -34.95, -32.7, 'inside');
  rail(14, 2, -32), rail(34.4, 9.1, -37);
  go(11, 0, -32), go(19, 0, -32), look(2.6, 30, -4, -28), go(26, 9, -32), go(27, 11.45, -32), go(30.4, 11.45, -32), look(0.7, 31.7, 9.1, -33), go(30.55, 9.1, -32), drop(31.7, 9.1, -37), go(47, 9.1, -37);
  // 10. (5:15) Out over the abyss again. (5:17) Round a corner, on a ledge you can hardly get your feet on, (5:30) and on, and on. (5:35) And at the end of it: down there
  (SEC = 10), sign(80, 14, -28);
  across(48, -60, 70, -170, 24, 8.55, 9.65, -37, -34.95, 'cliff'), slab(49, 51.2, 7.8, 10.4, -37, 'floor');
  const DRUM = w(64, -2, 0);
  CYL.push({ x: DRUM[0], z: DRUM[2], r: 16.7, y0: -170, y1: 24 }), RING.push({ x: DRUM[0], z: DRUM[2], r0: 16.7, r1: 17.35, y: -37 });
  const round = (d, k = 17.1) => { const q = (d * Math.PI) / 180; return [64 + k * Math.sin(q), -2 + k * Math.cos(q), -37]; };
  slab(76.4, 82, 8, 11.6, -37, 'black');
  rail(50.2, 9.9, -37, -0.4), rail(78.6, 11, -37);
  go(50, 9.2, -37), look(1.2, 60, 14, -37);
  for (let d = -50; d <= 46; d += 4) go(...round(d), 4);
  go(78, 9.8, -37), go(81.6, 9.8, -37), look(3.2, 117, 9.8, -86), hop(116.2, 9.8, -88, 'The leap of faith');
  // 11. Through the door, and a room to wait for everybody in: with a window, so you can watch them jump. Then the door, a corridor, and the first fight
  (SEC = 11), sign(126, 9, -80);
  slab(115.2, 118, 8.6, 11, -88, 'black', 0.5);
  box(117, 118, -60, 8.9, -170, -84.4, 'cliff'), box(117, 118, 10.7, 12, -170, -84.4, 'cliff'), box(117, 118, 16.4, 70, -170, -84.4, 'cliff'), box(117, 118, 8.9, 10.7, -170, -88.5, 'cliff'), box(117, 118, 8.9, 10.7, -85.4, -84.4, 'cliff'), box(117, 118, 12, 16.4, -170, -87.2, 'cliff'), box(117, 118, -60, 70, -84.4, 24, 'cliff'), box(117.4, 117.6, 12, 16.4, -87.2, -84.4, 'glass');
  slab(118, 138, 0, 19, -88, 'floor'), box(118, 138, -0.4, 0, -88, -82.6, 'pale'), box(118, 138, 19, 19.4, -88, -82.6, 'pale'), box(118, 138.4, -0.4, 19.4, -82.6, -82.2, 'pale'), box(118, 118.1, 0, 19, -84.4, -82.6, 'pale'), across(138, -0.4, 19.4, -88, -82.6, 7.6, 11.4, -88, -84.6, 'pale', 0.6);
  slab(138, 158, 7.6, 11.4, -88, 'floor'), box(138.6, 158, 7.2, 7.6, -88, -84.6, 'inside'), box(138.6, 158, 11.4, 11.8, -88, -84.6, 'inside'), box(138.6, 158, 7.2, 11.8, -84.6, -84.2, 'inside');
  for (const r of [1.4, 17.6]) box(121, 135, r - 0.5, r + 0.5, -88, -87.5, 'post');
  const DOOR = { ...span(138.1, 138.5, 7.6, 11.4), y0: -88, y1: -84.6 };
  for (let i = 0; i < 16; i++) PADS.push(w(123 + 3.2 * (i % 4), 3.8 + 3.8 * (i >> 2), -88));
  rail(119.4, 12.6, -88);
  go(124, 9.8, -88), look(2, 117, 14, -86), go(132, 9.5, -88), op('room', 7, w(140, 9.5, -86)), go(154, 9.5, -88), look(1.5, 170, 9.5, -87);
  const GOAL = w(153, 9.5, -88);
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
  const blast = (o, t) => { const p = mod(t - o.late, o.every); return { warn: clamp((p - o.every + 1.4) / 1.4), bang: p < 0.25 ? 1 - p / 0.25 : 0 }; };
  // where you are, from the middle of the bit of wall it comes out of: along it, and out from it
  const off = (o, p) => { const [x, z] = [p[0] - o.c[0], p[2] - o.c[2]]; return [x * o.a[0] + z * o.a[1], x * o.n[0] + z * o.n[1]]; };

  // --- How you move: one step of it. s: { p, v, on, pushed, fuel, held }; i: { x, z: which way (1 at most), run, jump: held }; open: the last door ---
  const solids = (t, open) => [...B, { ...LIFT, y0: lift(t) - 0.8, y1: lift(t), lift: true }, ...GATE.flatMap((o) => { const k = lifted(o, t); return k > 0.95 ? [] : [{ ...o, y0: o.y0 + (o.jaws ? 0 : k * (o.y1 - o.y0)) }]; }), ...(open ? [] : [DOOR])];
  const start = (p) => ({ p: p.slice(), v: [0, 0, 0], on: true, ride: false, pushed: false, fuel: P.fuel, held: false, lit: 0, floating: false });
  function step(s, i, t, dt, open = true) {
    const { p, v } = s;
    if (s.ride) p[1] += lift(t) - lift(t - dt);
    const tap = i.jump && !s.held;
    (s.held = i.jump), (s.floating = false);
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
    const k = Math.min(1, ((s.on ? 60 : 18) * dt) / (Math.hypot(wx - v[0], wz - v[2]) || 1));
    (v[0] += (wx - v[0]) * k), (v[2] += (wz - v[2]) * k);
    const near = solids(t, open).filter((b) => b.x0 < p[0] + 2 && b.x1 > p[0] - 2 && b.z0 < p[2] + 2 && b.z1 > p[2] - 2 && b.y0 < p[1] + 4 && b.y1 > p[1] - 3);
    const hit = (b) => p[0] + P.r > b.x0 && p[0] - P.r < b.x1 && p[2] + P.r > b.z0 && p[2] - P.r < b.z1 && p[1] + P.tall > b.y0 && p[1] < b.y1 - 1e-4;
    // (a gate that's come down on you: out, whichever side's nearer)
    for (const b of near) if (b.along !== undefined && hit(b)) { const [lo, hi] = b.along ? [b.z0, b.z1] : [b.x0, b.x1], a = b.along; p[a] = p[a] < (lo + hi) / 2 ? lo - P.r - 1e-3 : hi + P.r + 1e-3; }
    for (const a of [0, 2]) {
      p[a] += v[a] * dt;
      for (const b of near) if (hit(b)) {
        if (b.y1 - p[1] <= P.step && v[1] <= 0.1) { p[1] = b.y1; continue; }
        const [lo, hi] = a ? [b.z0, b.z1] : [b.x0, b.x1];
        (p[a] = v[a] > 0 ? lo - P.r - 1e-4 : hi + P.r + 1e-4), (v[a] = 0);
      }
    }
    const was = s.on;
    const land = (y, ride = false) => ((p[1] = y), (v[1] = 0), (s.on = true), (s.ride = ride), (s.pushed = false), (s.fuel = P.fuel));
    (s.on = false), (s.ride = false);
    p[1] += v[1] * dt - (was ? 0.05 : 0);
    for (const b of near) if (hit(b)) { if (v[1] > 0.1) (p[1] = b.y0 - P.tall - 1e-4), (v[1] = 0); else land(b.y1, Boolean(b.lift)); }
    // on something that slopes: you slide
    for (const o of TILT) if (over(o, p, o.every ? 0 : 0.45)) { const a = tip(o, t), y = high(o, a, p); if (v[1] <= 0.1 && p[1] <= y + 0.02 && p[1] > y - (was ? 1.2 : 0.7)) { land(y); const k = 14 * Math.sin(a) ** 2 * dt; (p[0] += o.n[0] * k), (p[2] += o.n[1] * k); } }
    // the drum, and the bit of a ledge round it
    for (const o of RING) { const q = Math.hypot(p[0] - o.x, p[2] - o.z); if (v[1] <= 0.1 && q < o.r1 + 0.2 && p[1] <= o.y && p[1] > o.y - 0.5) land(o.y); }
    for (const c of CYL) { const [x, z] = [p[0] - c.x, p[2] - c.z], q = Math.hypot(x, z); if (q < c.r + P.r) (p[0] = c.x + (x / q) * (c.r + P.r)), (p[2] = c.z + (z / q) * (c.r + P.r)); }
    if (was && !s.on) p[1] += 0.05;
    let what = null;
    PUSH.forEach((o, n) => { const e = push(n, t).out, [a, d] = off(o, p); if (e > 0.02 && Math.abs(a) < o.w / 2 + 0.2 && p[1] < o.c[1] + o.h && p[1] > o.c[1] - 1 && d > -0.5 && d - P.r < o.far * e) { const k = o.far * e + P.r - d; (p[0] += o.n[0] * k), (p[2] += o.n[1] * k), (v[0] = o.n[0] * 11), (v[1] = Math.max(v[1], 1)), (v[2] = o.n[1] * 11), (s.on = false), (what = 'shoved'); } });
    for (const o of BLAST) if (blast(o, t).bang > 0 && over(o, p) && Math.abs(p[1] - o.y) < 2) (v[0] = o.n[0] * 13), (v[1] = 4), (v[2] = o.n[1] * 13), (s.on = false), (what = 'blown');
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
  function run({ way = 3 } = {}) {
    let [segs, jumps] = [[], []];
    let [t, here] = [0, [0, 0, 1]];
    const stuck = [];
    const add = (sec, dur, kind, pos, more = {}) => segs.push({ t0: t, t1: (t += dur), kind, pos, sec, ...more });
    const hurt = (p, q) => PUSH.some((o, i) => { const [a, d] = off(o, p); return push(i, q).out > 0.02 && Math.abs(a) < o.w / 2 + 0.45 && Math.abs(p[1] - o.c[1]) < o.h + 0.6 && d < o.far + 0.5 && d > -1; })
      || BLAST.some((o) => blast(o, q).bang > 0 && over(o, p, 0.4) && Math.abs(p[1] - o.y) < 2.4) || TILT.some((o) => o.every && over(o, p, 0.3) && Math.abs(p[1] - o.y) < 3 && tip(o, q) > 0.01)
      || GATE.some((o) => lifted(o, q) < 0.96 && over(o, p, 0.55) && Math.abs(p[1] - o.y0) < 3);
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
    for (const [sec, what, ...a] of ROUTE) can[what](sec, ...a);
    return { segs, jumps, stuck, long: t, starts: Array.from({ length: 11 }, (_, n) => segs.find((s) => s.sec === n + 1)?.t0 ?? 0) };
  }
  const where = (r, t) => { const q = clamp(t, 0, r.long - 1e-4); let [a, b] = [0, r.segs.length - 1]; while (a < b) { const m = (a + b) >> 1; if (q < r.segs[m].t1) b = m; else a = m + 1; } const s = r.segs[a]; return { p: s.pos((q - s.t0) / (s.t1 - s.t0 || 1), q), s }; };
  root.J = { P, B, CYL, PUSH, push, RAILS, CULT, SPOT, WAY, GOAL, TILT, tip, GATE, lifted, LIFT, lift, BLAST, blast, RING, PORTAL, SHAFT, GUN, PADS, DOOR, DEN, BEHIND, start, step, solids, how, reach, arc, run, where, lerp, clamp };
})(typeof window === 'undefined' ? globalThis : window);
