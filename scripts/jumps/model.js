// Level 3's six jumps, in grey (docs/level-3.md, "The jumps"): where everything is, how it moves, and somebody running the whole of it.
// Plain numbers, no three.js: page.js draws it, check.cjs checks that every jump can be done. Metres; the way on is mostly -Z, then -X. y is where your feet are.
(function (root) {
  const P = { g: 9, jump: 6, puff: 4.45, walk: 5.5 }; // the plan's: 2 m high, 3.1 m with the puff; 1.3 s in the air, or 2 s
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ease = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const mod = (a, n) => ((a % n) + n) % n;

  // --- What moves, by the clock (so nothing has to be sent: the plan's way) ---
  // [z, how high, how far out it reaches (x), when in its 6 s]. The last two go together
  const RADS = [[-11, -6.4, -12.4, 0], [-15.5, -6.4, -12.4, 1.6], [-20, -6.4, -12.4, 3.2], [-27, -6.4, -12.4, 1], [-32, -9.6, -15.6, 2], [-36, -9.6, -15.6, 2]];
  const RAD = { every: 6, frost: 3.6, out: 4.6, back: 5.4 };
  function radiator(i, t) {
    const p = mod(t + RADS[i][3], RAD.every);
    return { frost: p > RAD.frost && p < RAD.out, out: p < RAD.out ? 0 : p < RAD.back ? clamp((p - RAD.out) / 0.12) : 1 - clamp((p - RAD.back) / 0.6) };
  }
  // The arm: down for 2 s, up in 4, there for 2, back in 4
  const ARM = { x: -13, y: -2.4, z: -60, long: 17, low: -25, high: 75, every: 12 };
  function hand(t) {
    const p = mod(t, ARM.every);
    const k = p < 2 ? 0 : p < 6 ? ease((p - 2) / 4) : p < 8 ? 1 : 1 - ease((p - 8) / 4);
    const a = (lerp(ARM.low, ARM.high, k) * Math.PI) / 180;
    return { a, k, p, x: ARM.x, y: ARM.y + Math.sin(a) * ARM.long, z: ARM.z + Math.cos(a) * ARM.long };
  }
  // The sails: flat for 6 s, and 3 to turn over. Each a bit later than the one before
  const SAILS = Array.from({ length: 5 }, (_, i) => ({ x: -37 - 13 * i, y: 15.2 + 2.2 * i, z: -114, w: 6, d: 10, late: 2.6 * i }));
  function sail(i, t) {
    const p = mod(t - SAILS[i].late, 9);
    return { p, flat: p < 6, a: p < 6 ? 0 : Math.PI * ease((p - 6) / 3) };
  }
  // The Watchers: one up and down the side, one along the back
  const WATCH = [{ from: [14, 16.5, -79], to: [14, 16.5, -118], every: 22, late: 0 }, { from: [10, 16.5, -122], to: [-14, 16.5, -122], every: 16, late: 5 }];
  function watcher(i, t) {
    const w = WATCH[i];
    const p = mod(t + w.late, w.every) / w.every;
    const k = p < 0.5 ? p * 2 : 2 - p * 2;
    return { x: lerp(w.from[0], w.to[0], k), y: w.from[1], z: lerp(w.from[2], w.to[2], k), to: i ? [0, 0, 1] : [-1, 0, 0] };
  }
  const COVER = [[5.9, -88.5], [5.9, -100], [5.9, -113.9], [-8.6, -114.4]];
  const seenAt = (x, z, t, wide = 1.6) => {
    if (COVER.some(([a, b]) => Math.hypot(a - x, b - z) < 2)) return false;
    const [a, b] = [watcher(0, t), watcher(1, t)];
    return (x > 3.5 && z < -82.5 && Math.abs(a.z - z) < wide) || (z < -111.5 && x < 8 && x > -13 && Math.abs(b.x - x) < wide);
  };

  // --- What stands still: [x0, x1, y0, y1, z0, z1, what of] ---
  const slab = (x0, x1, top, z0, z1, m = 'deck', thick = 0.4) => [x0, x1, top - thick, top, z0, z1, m];
  const BOXES = [
    // 1. the airlock (its walls: glass, so you can see in), the hole in it, and the wrong way
    slab(-3.5, 3.5, 5, 7, 12), slab(-3.5, 3.5, 3.6, 3, 7, 'low'), slab(-3.5, 3.5, 5, -0.6, 3), slab(-3.5, -1.1, 5, -2.8, -0.6), slab(1.1, 3.5, 5, -2.8, -0.6), slab(-3.5, 3.5, 5, -4, -2.8),
    [-3.7, -3.5, 5, 8.4, -4, 12, 'glass'], [3.5, 3.7, 5, 8.4, -4, 12, 'glass'], [-3.7, 3.7, 5, 8.4, 12, 12.2, 'glass'], [-3.7, 3.7, 5, 8.4, -4.2, -4, 'glass'],
    slab(-3, 3, 0, -8, 8), ...[7, 14, 21, 28].map((x) => slab(x - 1.5, x + 1.5, 0, -6, -3, 'lure', 1)),
    slab(-11.4, -8.4, -6.4, -7, -2.5),
    // 2. the ledge you're on, and the end of it; and the one underneath
    slab(-9.8, -8.4, -6.4, -30, -7), [-9.9, -8.2, -6.4, -3.6, -30.4, -30, 'shut'], slab(-13.7, -12.2, -9.6, -42.8, -23),
    // 3. where you get off; and the beam, halfway
    slab(-20, -15.6, 4.7, -45.3, -43.9),
    // 4. the deck, the wall, and in behind it
    slab(-10.4, 8.5, 14, -66, -50), slab(-11, 8.5, 14.3, -80, -72.4),
    // 5. round the outside of it
    [-16, 4, 5, 25, -112, -82, 'dark'], slab(4, 7, 14, -115, -80, 'dim'), slab(-2, 4, 14, -115, -112, 'dim'), slab(-12, -7, 14, -115, -112, 'dim'),
    ...COVER.map(([x, z]) => [x - 0.5 + (z < -110 ? 0 : 0.6), x + 0.5 + (z < -110 ? 0 : 0.6), 14, 15.9, z - 0.8 - (z < -110 ? 0.3 : 0), z + 0.8 - (z < -110 ? 0.3 : 0), 'crate']),
    // 6. the two ways, and the door
    slab(-27, -21.5, 13, -118.5, -110), slab(-28, -20, 10, -127, -118.5, 'low'), slab(-106, -99, 26.2, -128, -110),
    [-106.4, -106, 26.2, 31.5, -128, -120.6, 'deck'], [-106.4, -106, 26.2, 31.5, -117.4, -110, 'deck'], [-106.4, -106, 29.8, 31.5, -120.6, -117.4, 'deck'], slab(-109, -106, 31.5, -122, -116),
  ];
  const RAILS = [[0.9, 5, 9.5], [-1.8, 0, -1.6], [-10.6, -6.4, -5.8], [-13.5, -9.6, -26], [-13.5, -9.6, -39.5], [-7, 14, -51], [5.6, 14.3, -78.6], [4.3, 14, -99], [-10.8, 14, -112.3], [-22.4, 13, -111], [-100, 26.2, -119]];
  const SLICES = [[2, -9.1, -9.5, -28.5, 'Under the ledge, below the dead end'], [3, -18.8, 4.7, -44.6, 'On the beam: get off the arm halfway'], [4, 7.3, 14, -51.2, 'The far end of the deck, behind you'], [5, 6.2, 14, -81.6, 'Straight behind you as you come out'], [6, -107.6, 31.5, -119, 'Up over the door']];

  const HATCH = Array.from({ length: 8 }, (_, i) => ({ x: [-8, -3.5, 1, 5.5][i % 4], lip: i < 4 ? 14.3 : 16.5, r: 0.85 }));

  // How long you're in the air, to land dy higher (or lower): and with the puff
  const airtime = (dy, puff) => {
    if (!puff) return dy > 1.9 ? NaN : (P.jump + Math.sqrt(P.jump ** 2 - 2 * P.g * dy)) / P.g;
    const top = P.jump ** 2 / (2 * P.g);
    return P.jump / P.g + (P.puff + Math.sqrt(P.puff ** 2 - 2 * P.g * (dy - top))) / P.g;
  };

  // --- Somebody running it: the main way, start to finish, by the same clock ---
  function run({ hatch = 6, under = false } = {}) {
    const segs = [];
    const jumps = [];
    let [t, sec, at] = [0, 1, [0, 5, 11]];
    const push = (dur, kind, pos, more = {}) => segs.push({ t0: t, t1: (t += dur), kind, pos, sec, ...more });
    const walk = (...to) => {
      const from = at;
      const d = Math.hypot(to[0] - from[0], to[2] - from[2]);
      push(d / P.walk, 'walk', (k) => from.map((v, i) => lerp(v, to[i], k)));
      at = to;
    };
    const wait = (ok, look, least = 0) => {
      const [from, t0] = [at, t];
      let q = t + least;
      while (!ok(q) && q < t0 + 60) q += 0.05;
      if (q > t0) push(q - t0, 'wait', () => from, { look });
      if (!ok(q)) segs.stuck = [sec, from];
    };
    const look = (s, p) => wait(() => true, p, s);
    // (as close to the edge as anybody'd dare: 0.3 m in, and landing 0.5 m on)
    const jump = (to, name, gap) => {
      const from = at;
      const d = Math.hypot(to[0] - from[0], to[2] - from[2]);
      const dy = to[1] - from[1];
      const plain = airtime(dy, false);
      const puff = !(plain * P.walk >= d * 1.05);
      const T = airtime(dy, puff);
      jumps.push({ sec, name, gap, dy, puff, needs: d, reach: T * P.walk, t });
      const up = P.jump / P.g;
      push(T, 'jump', (k) => {
        const s = k * T;
        const y = puff && s > up ? P.jump ** 2 / (2 * P.g) + P.puff * (s - up) - 0.5 * P.g * (s - up) ** 2 : P.jump * s - 0.5 * P.g * s * s;
        return [lerp(from[0], to[0], k), from[1] + y, lerp(from[2], to[2], k)];
      }, { puff });
      at = to;
    };
    const go = (n) => (sec = n);

    // 1. the way out
    look(1, [0, 5, 0]);
    walk(0, 5, 7.3), jump([0, 5, 2.5], 'The practice gap, with a floor under it', 4);
    walk(0, 5, -0.3), look(0.8, [0, 0, -1.7]);
    { const from = at; push(Math.sqrt((2 * 5) / P.g), 'drop', (k) => [0, 5 - 5 * k * k, lerp(from[2], -1.7, k)]), (at = [0, 0, -1.7]); }
    look(1.6, [28, 0, -4.5]);
    walk(0, 0, -4.5), look(0.6, [-12, 0, -4.5]);
    walk(-2.7, 0, -4.5), jump([-9.9, -6.4, -4.5], 'Left, round the hull', 5.4);
    // 2. the radiators
    go(2);
    const clear = (i) => (q) => { const p = mod(q + RADS[i][3], RAD.every); return p < RAD.frost - 0.8 && p > 0.1; };
    walk(-9.5, -6.4, -7);
    walk(-9.5, -6.4, -9.2), wait(clear(0), [-9.5, -6.4, -20]), walk(-9.5, -6.4, -13.6), wait(clear(1), [-9.5, -6.4, -25]), walk(-9.5, -6.4, -18), wait(clear(2), [-9.5, -6.4, -28]), walk(-9.5, -6.4, -23);
    look(0.9, [-9.5, -5, -30]), look(1.1, [-13, -9.6, -27]);
    jump([-12.9, -9.6, -24.5], 'Down and to the left, to the ledge underneath', 2.4);
    walk(-12.9, -9.6, -30), wait(clear(4), [-12.9, -9.6, -40]), walk(-12.9, -9.6, -34), wait(clear(5), [-12.9, -9.6, -42]), walk(-12.9, -9.6, -41.6);
    // 3. the arm
    go(3);
    wait((q) => mod(q, 12) < 0.8, [-13, -4, -50]);
    walk(-13, -9.58, -44.6);
    { const t0 = t; push(12 * Math.floor(t0 / 12) + 6.2 - t0, 'ride', (k, q) => { const h = hand(q); return [h.x, h.y, h.z]; }), (at = [-13, hand(t).y, hand(t).z]); }
    look(0.4, [-8, 14, -52]);
    walk(-9.6, 14, -54.5);
    // 4. the hatches
    go(4);
    const H = HATCH[hatch];
    walk(-2, 14, -58), look(1.6, [-1, 16, -72]);
    walk(H.x, 14, -65.7), look(1, [H.x, H.lip + 1, -72]);
    jump([H.x, H.lip, -71.1], hatch < 4 ? 'To the bottom row of hatches' : 'Up to the top row of hatches', 4.6);
    walk(H.x, H.lip, -72.6);
    if (H.lip > 14.3) { const from = at; push(Math.sqrt((2 * 2.2) / P.g), 'drop', (k) => [from[0], lerp(from[1], 14.3, k * k), lerp(-72.6, -74.2, k)]), (at = [from[0], 14.3, -74.2]); }
    walk(5.4, 14.3, -77), walk(5.4, 14, -80.5);
    // 5. the dark side: from one thing to hide behind to the next
    go(5);
    const slip = (to, then = 0) => {
      const from = at;
      const d = Math.hypot(to[0] - from[0], to[2] - from[2]);
      wait((q) => { for (let s = 0; s <= d / P.walk + then; s += 0.05) { const k = clamp((s * P.walk) / d); if (seenAt(lerp(from[0], to[0], k), lerp(from[2], to[2], k), q + s, 2.4)) return false; } return true; }, to);
      walk(...to);
    };
    slip([4.8, 14, -88.5]), slip([4.8, 14, -100]), slip([4.8, 14, -113.2]);
    {
      // (across the back: a run, a jump and a bit)
      const T = airtime(0, false);
      wait((q) => { for (let s = 0; s < 6.5 / P.walk; s += 0.05) if (seenAt(4.8 - s * P.walk, -113.5, q + s, 2.4)) return false; for (let s = 0; s <= T; s += 0.05) if (seenAt(lerp(-1.7, -7.5, s / T), -113.5, q + 1.2 + s, 2.4)) return false; return true; }, [-7, 14, -113.5]);
      walk(-1.7, 14, -113.5), jump([-7.5, 14, -113.5], 'Over the gap at the back', 5);
    }
    walk(-9, 14, -113.2);
    slip([-11.7, 14, -113.5], 2.2);
    jump([-22, 13, -113.5], 'The long one, to the light', 9.5);
    // 6. the solar arrays
    go(6);
    if (under) {
      walk(-24, 13, -118.2);
      { const from = at; push(Math.sqrt((2 * 3) / P.g), 'drop', (k) => [-24, 13 - 3 * k * k, lerp(from[2], -120.5, k)]), (at = [-24, 10, -120.5]); }
      walk(-28, 10, -124), walk(-99, 26.2, -124), walk(-104, 26.2, -119);
    } else {
      walk(-26.7, 13, -114), wait((q) => { const p = sail(0, q).p; return p < 0.6; }, [-50, 17, -114]);
      SAILS.forEach((s, i) => {
        jump([s.x + 2.5, s.y, s.z], `Sail ${i + 1}`, 7);
        walk(s.x - 2.7, s.y, s.z);
      });
      jump([-99.5, 26.2, -114], 'To the door', 7);
      walk(-104, 26.2, -119);
    }
    look(2, [-120, 27, -119]);
    return { segs, jumps, long: t, starts: [1, 2, 3, 4, 5, 6].map((n) => segs.find((s) => s.sec === n).t0) };
  }
  const where = (r, t) => {
    const q = clamp(t, 0, r.long - 1e-4);
    const s = r.segs.find((o) => q < o.t1) ?? r.segs.at(-1);
    return { p: s.pos((q - s.t0) / (s.t1 - s.t0 || 1), q), s };
  };
  root.J = { P, RADS, radiator, ARM, hand, SAILS, sail, WATCH, watcher, seenAt, BOXES, RAILS, SLICES, HATCH, COVER, run, where, airtime, lerp, clamp };
})(typeof window === 'undefined' ? globalThis : window);
