// Level 3's jumps, in grey (docs/level-3.md, "The jumps"): where everything is, how it moves, how you jump, and somebody running the whole of it.
// Plain numbers, no three.js: page.js draws it and lets you play it, check.cjs checks that every jump can be done, with the same step() you play with.
// Metres. y is where your feet are.
(function (root) {
  // Jump; press again in the air for a push; and keep hold of it, and your suit's jets hold you up: a bit of a climb to begin with (lift),
  // less and less, till they're only letting you down slowly (sink), and then they've run out
  const P = { g: 9, jump: 6, push: 4.45, walk: 5.5, run: 8.5, air: 7, float: 5, lift: 0.8, sink: 1.5, fuel: 3.2, r: 0.35, tall: 1.75, step: 0.45 };
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ease = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const jets = (left) => lerp(-P.sink, P.lift, left / P.fuel); // how fast they'd have you going up, with that much left
  const mod = (a, n) => ((a % n) + n) % n;

  // --- What stands still: { x0, x1, y0, y1, z0, z1, m } ---
  const B = [];
  const box = (x0, x1, y0, y1, z0, z1, m = 'wall') => B.push({ x0, x1, y0, y1, z0, z1, m });
  // somewhere to stand: the middle of it, and how big. glow: the cult's light round the edge of it, and that's the way on
  const at = (x, y, z, w, d, m = 'deck', th = 0.6) => box(x - w / 2, x + w / 2, y - th, y, z - d / 2, z + d / 2, m);

  // 1. The well: out through a vent, and round the inside of it
  at(0, 0, -3, 6, 10, 'floor'), box(-3.3, -3, 0, 3.2, -8, 2), box(3, 3.3, 0, 3.2, -8, 2), box(-3.3, 3.3, 0, 3.2, 2, 2.3), box(-3.3, -0.7, 0, 3.2, -8.3, -8), box(0.7, 3.3, 0, 3.2, -8.3, -8), box(-0.7, 0.7, 2.1, 3.2, -8.3, -8), box(-3.3, 3.3, 3.2, 3.5, -8.3, 2.3);
  at(0, 0, -11, 1.4, 6, 'floor'), box(-1, -0.7, 0, 2.1, -14, -8.3), box(0.7, 1, 0, 2.1, -14, -8.3), box(-1, 1, 2.1, 2.4, -14, -8.3);
  box(-20, -1, -30, 22, -14, -12), box(1, 20, -30, 22, -14, -12), box(-1, 1, 2.4, 22, -14, -12);
  box(-22, -20, -30, 22, -82, -12), box(-20, 20, -30, 22, -82, -80), box(20, 22, -30, 22, -44, -12), box(20, 22, -30, 22, -82, -56), box(20, 22, -30, 3.4, -56, -44), box(20, 22, 12, 22, -56, -44);
  at(0, 0, -16, 5, 4), at(-17.5, -1, -31, 5, 4), at(-17.5, 0.5, -52, 5, 4), at(-6, 2, -70, 5, 4), at(12, 3, -76, 5, 4), at(18.5, 4, -52, 8, 7);
  at(14, 0, -27, 5, 4, 'lure'), at(17, 0, -41, 5, 4, 'lure');
  // 2. The wreckage: what's left of something, going round and round. (Two of them drift: MOVE)
  at(62, 6.5, -62, 6, 6), at(104, 7, -66, 5, 4), at(125.5, 5, -58, 5, 6);
  // 3. The pushers
  box(128, 131, -30, 26, -186, -52), at(127.35, 5, -68.5, 1.3, 15), at(127.35, 5, -87.5, 1.3, 11), at(127.35, 5, -106.5, 1.3, 13);
  // 4. The drums
  at(126, 5, -116, 4, 6), at(126, 6.5, -135, 4, 5), at(126, 8, -154, 4, 5), at(126, 6, -174, 4, 5), at(126, 6, -190, 4, 8);
  // 5. A corridor; and the shaft
  box(128, 131, -30, 26, -204, -192), box(128, 131, 9.5, 26, -192, -186), box(128, 131, 6, 9.5, -188, -186), box(128, 131, -30, 5.4, -192, -186);
  at(142, 6, -190, 28, 4, 'floor'), box(131, 156, 6, 9.5, -192.3, -192), box(131, 156, 6, 9.5, -188, -187.7), box(131, 156, 9.5, 9.8, -192.3, -187.7);
  box(156, 210, -44, 16, -207, -205), box(156, 224, -44, 16, -175, -173);
  at(168, -3, -184, 1.4, 9), at(180, -11, -196, 9, 1.4), at(191, -19, -185, 1.4, 9), at(203, -27, -195, 9, 1.4), at(218, -30, -190, 8, 8);
  // 6. The masts: and something to stand behind on each
  const MASTS = [[218, -28, -211], [232, -26, -224], [216, -23.5, -238], [230, -21.5, -254], [218, -20, -270]];
  for (const [x, y, z] of MASTS) at(x, y, z, 3.4, 3.4), box(x - 1.1, x + 1.1, y - 60, y - 0.6, z - 1.1, z + 1.1, 'post'), box(x + 1, x + 1.6, y, y + 2, z - 0.9, z + 0.9, 'post');
  at(218, -20, -287.5, 20, 11);
  // 7. The hatches: eight holes in a wall, and only one goes through
  const HATCH = Array.from({ length: 8 }, (_, i) => ({ x: (i < 4 ? 204 : 208) + 8 * (i % 4), y: i < 4 ? -22 : -18, w: 2.4, h: 2.6 }));
  box(198, 238, -34, -22, -314, -312), box(198, 238, -15.4, -6, -314, -312), box(198, 238, -19.4, -18, -314, -312);
  for (const y of [-22, -18]) for (let i = 0; i < 5; i++) { const x = y < -20 ? 204 : 208; box(i ? x - 6.8 + 8 * i : 198, i < 4 ? x - 1.2 + 8 * i : 238, y, y + 2.6, -314, -312); }
  for (const h of HATCH) at(h.x, h.y, -311, 3, 2, 'lip', 0.3);
  // 8. The pipe room, black; and the garden
  at(218, -22, -322, 30, 16, 'floor'), box(202.7, 203, -22, -12, -330, -314), box(232.7, 233, -22, -12, -330, -314), box(203, 233, -12, -11.7, -330, -314);
  box(203, 216, -22, -12, -330.3, -330), box(220, 233, -22, -12, -330.3, -330), box(216, 220, -18, -12, -330.3, -330);
  at(218, -22, -346, 24, 32, 'grass'), box(205.7, 206, -22, -8, -362, -330.3, 'glass'), box(230, 230.3, -22, -8, -362, -330.3, 'glass'), box(206, 230, -8, -7.7, -362, -330.3, 'glass');
  for (const [x, z] of [[210, -337], [226, -339], [211, -347], [225, -350]]) box(x - 2, x + 2, -22, -21.2, z - 2.5, z + 2.5, 'bed');
  at(218, -20.9, -351, 6, 3, 'floor', 1.1), at(218, -19.8, -354, 6, 3, 'floor', 2.2), at(218, -18.7, -358.5, 6, 7, 'floor', 3.3);
  box(206, 216.5, -22, -8, -362.3, -362, 'glass'), box(219.5, 230, -22, -8, -362.3, -362, 'glass');
  at(218, -18.7, -365, 6, 6);
  // 9. The mist: round the outside of a tank, over the sails, and a long way off there's a door with a light in it
  const TANK = { x: 196, z: -365, r: 21.6, y0: -50, y1: 6 };
  const RING = [];
  for (let a = 4; a <= 88; a += 6) if (a < 26 || a > 50) { const t = (a * Math.PI) / 180; RING.push(a), at(196 + 23 * Math.cos(t), -18.7, -365 - 23 * Math.sin(t), 2.7, 2.7, 'ledge'); }
  at(195, -18.7, -389.5, 5, 4);
  at(98, -14, -390, 5, 3), box(93, 95.5, -40, 10, -410, -391.2), box(93, 95.5, -40, 10, -388.8, -370), box(93, 95.5, -40, -14, -391.2, -388.8), box(93, 95.5, -11.2, 10, -391.2, -388.8);
  // 10. The beams
  box(34, 93, -40, 10, -402, -400), box(34, 93, -40, 10, -382, -380);
  at(90.5, -14, -390, 5, 2.4), at(80, -12.5, -394, 5, 0.9), at(71, -11, -387, 0.9, 5), at(61, -9.5, -393.5, 5, 0.9), at(53, -8, -386, 0.9, 5), at(44, -7, -391, 5, 6), at(34, -12, -391, 14, 14, 'floor');

  // --- What moves, by the clock (so nothing has to be sent) ---
  // wreckage, drifting: you go with it
  const MOVE = [{ x: 41, y: 5, z: -54, w: 7, d: 6, every: 15, dx: 1.5, dy: 0.5, dz: 2 }, { x: 88, y: 5, z: -56, w: 5, d: 5, every: 13, dx: 2, dy: 0.6, dz: 2.5 }];
  const drift = (i, t) => { const m = MOVE[i], a = (t / m.every) * 6.2832; return [m.x + m.dx * Math.sin(a), m.y + m.dy * Math.sin(a * 2), m.z + m.dz * Math.cos(a)]; };
  // sails: flat for 6 s, and 3 to turn over
  const SAILS = [{ x: 172, y: -16.7, z: -393, w: 6, d: 9, late: 0 }, { x: 149, y: -15, z: -388, w: 6, d: 9, late: 4.4 }, { x: 126, y: -13, z: -394, w: 6, d: 9, late: 8.8 }];
  const sail = (i, t) => { const p = mod(t - SAILS[i].late, 9); return { p, flat: p < 6, a: p < 6 ? 0 : Math.PI * ease((p - 6) / 3) }; };
  // what comes out of the wall and shoves you off: a puff of frost first, for a second
  const pusher = (z, y, late) => ({ z, y, late, w: 2.4, h: 2.4, far: 4, every: 5, hold: 0.8 });
  const drum = (z, y, late) => ({ z, y, late, w: 5.4, h: 5, far: 4.4, every: 7, hold: 1.4, ball: true });
  const PUSH = [pusher(-65, 5, 0), pusher(-69.2, 5, 2.2), pusher(-73.4, 5, 4.1), pusher(-85.5, 5, 1), pusher(-89.8, 5, 3.4), pusher(-103, 5, 0.5), pusher(-107.2, 5, 2.6), pusher(-111, 5, 2.6), drum(-135, 6.5, 0), drum(-154, 8, 3.6), drum(-174, 6, 0.2)];
  const push = (i, t) => { const o = PUSH[i], p = mod(t - o.late, o.every), go = o.every - o.hold - 0.6; return { frost: p > go - 1 && p < go, out: p < go ? 0 : p < go + o.hold ? clamp((p - go) / 0.12) : 1 - clamp((p - go - o.hold) / 0.6) }; };
  // the Watcher: its light goes along the masts and back
  const watch = (t) => { const p = mod(t, 22) / 22, k = p < 0.5 ? p * 2 : 2 - p * 2; return { x: 256, y: -10, z: lerp(-204, -278, k), to: [224, -23, lerp(-204, -278, k)] }; };
  const seen = (p, t, wide = 2.2) => p[2] < -202 && p[2] > -281 && p[1] > -36 && Math.abs(watch(t).to[2] - p[2]) < wide && !MASTS.some(([x, y, z]) => p[1] < y + 1 && p[0] < x + 1.1 && p[0] > x - 1.8 && Math.abs(p[2] - z) < 1.1);

  // Handrails: where you come back to. [x, y, z, which way you're facing then, which section]
  const RAILS = [[0, 0, 0, 0, 1], [1.8, 0, -15, 0, 1], [-19, 0.5, -53, -0.7, 1], [18.5, 4, -54.5, -1.57, 2], [62, 6.5, -64, -1.57, 2], [124, 5, -56, 0.2, 3], [124.6, 5, -114.5, 0, 4], [124.8, 6, -188, 0, 5], [153, 6, -191, -1.57, 5], [218, -30, -187, 0, 6], [215, -23.5, -238, -0.7, 6], [212, -20, -284, 0, 7], [215, -22, -333, 0, 8], [216, -18.7, -363, 0, 9], [194, -18.7, -388.5, 1.57, 9], [97, -14, -389.3, 1.57, 10]];
  const SLICES = [[1, 12, 3, -77.3, 'On the last ledge but one'], [2, 62, 6.5, -59.6, 'Round the back of the big piece'], [5, 184, -11, -196, 'The far end of the second beam'], [8, 209, -22, -358, 'Behind the steps, in the garden'], [10, 45, -7, -388.6, 'In the corner, before the drop']];

  // --- How you move: one step of it. s: { p, v, on, push, fuel, held }; i: { x, z: which way (1 at most), run, jump: held } ---
  const solids = (t) => {
    const l = B.slice();
    MOVE.forEach((m, i) => { const [x, y, z] = drift(i, t); l.push({ x0: x - m.w / 2, x1: x + m.w / 2, y0: y - 0.8, y1: y, z0: z - m.d / 2, z1: z + m.d / 2, move: i }); });
    SAILS.forEach((q, i) => sail(i, t).flat && l.push({ x0: q.x - q.w / 2, x1: q.x + q.w / 2, y0: q.y - 0.3, y1: q.y, z0: q.z - q.d / 2, z1: q.z + q.d / 2 }));
    return l;
  };
  const start = (p) => ({ p: p.slice(), v: [0, 0, 0], on: true, ride: null, pushed: false, fuel: P.fuel, held: false, lit: 0, floating: false });
  function step(s, i, t, dt, hatch = -1) {
    const { p, v } = s;
    if (s.ride !== null) { const a = drift(s.ride, t - dt), b = drift(s.ride, t); for (let k = 0; k < 3; k++) p[k] += b[k] - a[k]; }
    const tap = i.jump && !s.held;
    s.held = i.jump;
    s.floating = false;
    if (tap && s.on) (v[1] = P.jump), (s.on = false), (s.ride = null);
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
    (s.on = false), (s.ride = null);
    p[1] += v[1] * dt - (was ? 0.05 : 0);
    for (const b of near) if (hit(b)) {
      if (v[1] > 0.1) (p[1] = b.y0 - P.tall - 1e-4), (v[1] = 0);
      else (p[1] = b.y1), (v[1] = 0), (s.on = true), (s.ride = b.move ?? null), (s.pushed = false), (s.fuel = P.fuel);
    }
    if (was && !s.on) p[1] += 0.05;
    // the tank's round
    if (p[1] > TANK.y0 && p[1] < TANK.y1) { const [x, z] = [p[0] - TANK.x, p[2] - TANK.z], q = Math.hypot(x, z); if (q < TANK.r + P.r) (p[0] = TANK.x + (x / q) * (TANK.r + P.r)), (p[2] = TANK.z + (z / q) * (TANK.r + P.r)); }
    let what = null;
    // shoved
    PUSH.forEach((o, n) => { const e = push(n, t).out, f = 128 - o.far * e; if (e > 0.02 && Math.abs(p[2] - o.z) < o.w / 2 + 0.2 && p[1] < o.y + o.h && p[1] > o.y - 1 && p[0] + P.r > f && p[0] < 128) (p[0] = f - P.r), (v[0] = -13), (v[1] = Math.max(v[1], 2)), (s.on = false), (what = 'shoved'); });
    HATCH.forEach((h, n) => { if (n !== hatch && Math.abs(p[0] - h.x) < 1.2 && Math.abs(p[1] - h.y) < 1.5 && p[2] < -311.8 && p[2] > -314) (v[2] = 22), (v[1] = 5), (p[2] = -311.7), (s.on = false), (what = 'blown'); });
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
  function run({ hatch = 6 } = {}) {
    let [segs, jumps] = [[], []];
    let [t, sec, on, here] = [0, 1, null, [0, 0, 0.5]]; // (on: which piece of wreckage; here: where on it)
    const real = (o, p, q) => (o === null ? p : drift(o, q).map((v, i) => v + p[i]));
    const add = (dur, kind, pos, more = {}) => segs.push({ t0: t, t1: (t += dur), kind, pos, sec, ...more });
    const walk = (x, y, z, v = P.walk) => { const [o, a, b] = [on, here, [x, y, z]]; add(Math.hypot(b[0] - a[0], b[2] - a[2]) / v, 'walk', (k, q) => real(o, a.map((n, i) => lerp(n, b[i], k)), q)), (here = b); };
    const stand = (s, look) => { const [o, a] = [on, here]; if (s > 0) add(s, 'wait', (k, q) => real(o, a, q), { look }); };
    const wait = (ok, look, least = 0) => { let q = t + least; const t0 = t; while (!ok(q) && q < t0 + 60) q += 0.05; if (!ok(q)) (segs.stuck ??= []).push([sec, here]); stand(q - t, look); };
    const jump = (to, name, gap, onto = null) => {
      const [o, a] = [on, real(on, here, t)];
      let [T, h, b] = [2, null, to];
      for (let n = 0; n < 6; n++) { b = real(onto, to, t + T); h = how(Math.hypot(b[0] - a[0], b[2] - a[2]), b[1] - a[1]); if (!h) break; T = h.n / 60; }
      if (!h) { (segs.stuck ??= []).push([name, Math.hypot(b[0] - a[0], b[2] - a[2]), b[1] - a[1], reach(b[1] - a[1])]); h = { pts: arcs(true, true, P.fuel), n: 200, x: 30, push: true, float: 3 }; T = h.n / 60; }
      const d = Math.hypot(b[0] - a[0], b[2] - a[2]);
      jumps.push({ sec, name, gap: gap ?? Math.max(0, d - 0.9), dy: b[1] - a[1], d, reach: reach(b[1] - a[1]), T, push: h.push, float: h.float, run: h.run, t, from: a, to: b, k: d / h.x });
      add(T, 'jump', (k) => { const i = Math.min(h.n, k * h.n), j = Math.min(h.n - 1, Math.floor(i)), u = i - j, [p, q] = [h.pts[j], h.pts[j + 1]]; const x = (lerp(p[0], q[0], u) * d) / h.x / (d || 1); return [lerp(a[0], b[0], x), k > 0.999 ? b[1] : a[1] + lerp(p[1], q[1], u), lerp(a[2], b[2], x)]; }, { push: h.push, float: h.float });
      (on = onto), (here = to);
    };
    const go = (n) => (sec = n);
    // (try it from now, and a bit later, and a bit later, till nothing hits you on the way)
    const chain = (fn, ok) => { const keep = [segs, jumps, t, on, here]; for (let w = 0; w < 40; w += 0.1) { segs = [...keep[0]], (segs.stuck = keep[0].stuck), (jumps = [...keep[1]]), ([, , t, on, here] = keep); stand(w); fn(); const from = keep[2]; let fine = true; for (let q = from; q < t && fine; q += 0.05) { const s = segs.find((o) => q < o.t1); fine = ok(s.pos((q - s.t0) / (s.t1 - s.t0), q), q); } if (fine) return; } (segs.stuck ??= []).push([sec, 'no way through']); };
    const shoved = (p, q) => PUSH.some((o, i) => push(i, q).out > 0.02 && Math.abs(p[2] - o.z) < o.w / 2 + 0.6 && Math.abs(p[1] - o.y) < 3.5 && p[0] > 128 - o.far - 0.6);

    // 1
    stand(1, [0, 1, -9]), walk(0, 0, -15), stand(1.8, [14, 0, -30]), stand(1, [-17, -1, -31]), walk(-1.8, 0, -17.7);
    jump([-15.6, -1, -29.6], 'Out along the left wall'), walk(-17.2, -1, -32.6), stand(0.5, [-17, 1, -50]), jump([-17.2, 0.5, -50.5], 'Further along it');
    walk(-15.4, 0.5, -53.6), stand(0.6, [-6, 3, -70]), jump([-7.8, 2, -68.6], 'Across the corner'), walk(-3.8, 2, -70.8), stand(0.5, [12, 4, -76]), jump([10, 3, -75.4], 'Along the end wall');
    walk(13.2, 3, -74.4), stand(0.7, [18, 5, -52]), jump([17, 4, -55], 'Back up to the hole in the wall');
    // 2
    go(2), walk(22, 4, -52), stand(1.6, [41, 6, -54]), jump([-2.6, 0, 0], 'Out on to the first bit of wreckage', null, 0), walk(3.1, 0, -1.2), stand(0.6, [62, 7, -62]), jump([59.6, 6.5, -61.6], 'To the big piece');
    walk(64.6, 6.5, -61), stand(0.8, [88, 6, -56]), jump([-1.6, 0, -0.4], 'The longest one', null, 1), walk(2.1, 0, -1.4), stand(0.5, [104, 8, -66]), jump([102, 7, -65.4], 'To a small one'), walk(106.1, 7, -65), stand(0.8, [125, 6, -58]), jump([123.5, 5, -58.8], 'In to the wall');
    // 3
    go(3), walk(126, 5, -60.4), walk(127, 5, -61.6);
    const ways = [-63, -67.1, -71.3, -75.5];
    for (let i = 1; i < 4; i++) chain(() => walk(127, 5, ways[i]), (p, q) => !shoved(p, q) && !shoved(p, q + 0.25));
    jump([127, 5, -82.4], 'Over the first gap in the ledge');
    chain(() => walk(127, 5, -87.65), (p, q) => !shoved(p, q)), chain(() => walk(127, 5, -92.6), (p, q) => !shoved(p, q)), jump([127, 5, -100.4], 'And the second');
    chain(() => walk(127, 5, -105.1), (p, q) => !shoved(p, q)), chain(() => walk(126.6, 5, -114.5), (p, q) => !shoved(p, q));
    // 4
    go(4), walk(125.5, 5, -118.7), stand(1, [126, 8, -135]);
    chain(() => { jump([125.4, 6.5, -133], 'Under the first drum'), walk(125.4, 6.5, -137.2, 7), jump([125.4, 8, -152], 'Under the second'), walk(125.4, 8, -156.2, 7), jump([125.4, 6, -172], 'Under the third'), walk(125.4, 6, -176.2, 7), jump([125.4, 6, -186.6], 'And clear of them'); }, (p, q) => !shoved(p, q));
    walk(126, 6, -190);
    // 5
    go(5), walk(155.7, 6, -190), stand(1.6, [170, -6, -186]);
    jump([168, -3, -186.4], 'Down to the first beam', 11.3), walk(168.3, -3, -187.9), stand(0.6, [180, -11, -196]), jump([177.4, -11, -196], 'To the second', 8), walk(184.1, -11, -196), stand(0.6, [191, -19, -186]), jump([191, -19, -187.4], 'To the third', 8), walk(191.3, -19, -189), stand(0.6, [202, -27, -195]), jump([200.4, -27, -195], 'To the fourth', 8.2), walk(207, -27, -195), stand(0.5, [217, -30, -190]), jump([215.6, -30, -191.6], 'To the bottom', 7);
    // 6
    go(6), walk(218, -30, -193.7), stand(0.8, [218, -27, -211]);
    { let from = null; for (const [i, [x, y, z]] of [...MASTS, [218, -20, -283.4]].entries()) {
      const last = i === 5, prev = MASTS[i - 1];
      chain(() => { const a = prev ?? [218, -30, -193.7]; const [dx, dz] = [x - a[0], z - a[2]], l = Math.hypot(dx, dz); if (prev) walk(a[0] + clamp((dx / l) * 1.9, -1.4, 0.7), a[1], a[2] - 1.4); jump(last ? [217.6, y, z] : [x - 0.4, y, z + 0.9], ['On to the first mast', 'To the second mast', 'To the third mast', 'To the fourth mast', 'To the last mast', 'Off them'][i]); if (!last) walk(x - 0.4, y, z); }, (p, q) => !seen(p, q));
    } }
    // 7
    go(7);
    { const h = HATCH[hatch]; walk(clamp(h.x, 209, 227), -20, -292.7), stand(2.2, [218, -19, -312]), stand(1, [h.x, h.y + 1, -312]), jump([h.x, h.y, -310.9], hatch < 4 ? 'Down to a hatch on the bottom row' : 'Up to a hatch on the top row', 17), walk(h.x, h.y, -314.2);
    // 8
      go(8); if (h.y > -22) { const a = here; add(Math.sqrt(8 / P.g), 'drop', (k) => [a[0], a[1] - 4 * k * k, lerp(a[2], -316.4, k)]), (here = [a[0], -22, -316.4]); } }
    stand(1, [218, -21, -330]), walk(218, -22, -329, 4), walk(218, -22, -345, 4), stand(2.4, [225, -21, -349]), walk(218, -22, -347.6);
    for (const [y, z] of [[-20.9, -350.6], [-19.8, -353.6], [-18.7, -356.6]]) jump([218, y, z], null), jumps.pop();
    walk(218, -18.7, -364);
    // 9
    go(9), stand(2, [205, -18, -384]);
    const ring = (a) => { const q = (a * Math.PI) / 180; return [196 + 23.3 * Math.cos(q), -18.7, -365 - 23.3 * Math.sin(q)]; };
    for (let a = 4; a <= 23; a += 3) walk(...ring(a), 4); walk(...ring(24.5)), stand(0.6, ring(54)), jump(ring(53.2), 'Round the tank, where the ledge is gone'); for (let a = 56; a <= 86; a += 3) walk(...ring(a), 4);
    walk(193, -18.7, -390), stand(0.4, [172, -16, -393]), wait((q) => { const e = sail(0, q); const l = sail(0, q + 3.4).p;
      return e && l > 0.1 && l < 0.7; }, [172, -16, -393]);
    SAILS.forEach((q, i) => { jump([q.x + 2.2, q.y, q.z], ['On to the first sail', 'To the second', 'To the third'][i]); walk(q.x - 2.6, q.y, q.z + (i === 1 ? -1.5 : 1.5)); });
    jump([99.8, -14, -390], 'The leap at the light');
    // 10
    go(10), walk(96, -14, -390), walk(88.3, -14, -390), stand(1.2, [80, -12, -394]);
    jump([81.8, -12.5, -394], 'To the first beam', 5), walk(77.8, -12.5, -394, 3.5), stand(0.5, [71, -11, -388]), jump([71, -11, -388.4], 'To the second beam', 7), walk(71, -11, -389.2, 3), stand(0.5, [62, -9, -393]), jump([63, -9.5, -393.5], 'To the third beam', 7), walk(58.8, -9.5, -393.5, 3.5), stand(0.5, [53, -8, -388]), jump([53, -8, -387.6], 'To the fourth beam', 6.6), walk(53, -8, -388.2, 3), stand(0.4, [44, -7, -391]), jump([45.8, -7, -390.4], 'On to the end', 6), walk(41.8, -7, -391), stand(1, [34, -12, -391]);
    { const a = here; add(Math.sqrt(10 / P.g), 'drop', (k) => [lerp(a[0], 39.6, k), a[1] - 5 * k * k, a[2]]), (here = [39.6, -12, -391]); }
    walk(36, -12, -391), stand(2, [28, -11, -391]);
    return { segs, jumps, long: t, starts: Array.from({ length: 10 }, (_, n) => segs.find((s) => s.sec === n + 1)?.t0 ?? 0) };
  }
  const where = (r, t) => { const q = clamp(t, 0, r.long - 1e-4); let [a, b] = [0, r.segs.length - 1]; while (a < b) { const m = (a + b) >> 1; if (q < r.segs[m].t1) b = m; else a = m + 1; } const s = r.segs[a]; return { p: s.pos((q - s.t0) / (s.t1 - s.t0 || 1), q), s }; };
  root.J = { P, B, MOVE, drift, SAILS, sail, PUSH, push, watch, seen, MASTS, HATCH, TANK, RAILS, SLICES, start, step, solids, how, reach, arc, run, where, lerp, clamp };
})(typeof window === 'undefined' ? globalThis : window);
