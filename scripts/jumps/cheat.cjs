// Somebody trying to get out of doing it properly: node scripts/jumps/cheat.cjs. It plays by the same step() you do, and looks for any way to
// miss something out: from every place you can stand to every other further on that's anywhere near, round corners in the air, over things, under them, letting yourself drop and
// pushing late; past every block without going in front of it; and handrails you can touch from the wrong side of something. Prints each, and fails if there are any.
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
require('./model.cjs');
const { J } = globalThis;
const which = isMainThread ? process.argv[2] ?? 'arrays' : workerData.which;
J.keep(which), (J.root.sift = true);
const r = J.run(), DT = 1 / 60, ALL = J.B.slice();
const hyp = Math.hypot, n1 = (p) => p.map((v) => v.toFixed(1)).join();
// --- everywhere you can stand: [name, box, when the proper way first and last stands on it] ---
const spots = [];
for (const b of ALL) if ((J.SAFE.has(b.m) || b.sill) && Math.min(b.x1 - b.x0, b.z1 - b.z0) > 0.3) spots.push({ box: b, y: b.y1, first: 1e9, last: -1 });
J.FLAP.forEach((o, i) => { const a = [o.h[0], o.h[2]], b = [a[0] + o.n[0] * o.long, a[1] + o.n[1] * o.long], w = o.wide / 2; spots.push({ flap: i, y: o.y, box: { x0: Math.min(a[0], b[0]) - (o.n[0] ? 0 : w), x1: Math.max(a[0], b[0]) + (o.n[0] ? 0 : w), z0: Math.min(a[1], b[1]) - (o.n[0] ? w : 0), z1: Math.max(a[1], b[1]) + (o.n[0] ? w : 0) }, first: 1e9, last: -1 }); });
for (const y of [J.LIFT.low, J.LIFT.high]) spots.push({ lift: true, y, box: J.LIFT, first: 1e9, last: -1 });
const on = (s, p, e = 0.36) => p[0] > s.box.x0 - e && p[0] < s.box.x1 + e && p[2] > s.box.z0 - e && p[2] < s.box.z1 + e && Math.abs(p[1] - s.y) < 0.35;
for (const g of r.segs) if (['walk', 'wait', 'ride'].includes(g.kind)) for (let k = 0; k <= 1.001; k += 0.1) { const p = g.pos(Math.min(k, 1), g.t0 + k * (g.t1 - g.t0)), t = g.t0 + k * (g.t1 - g.t0); for (const s of spots) if (on(s, p, 0.1)) (s.first = Math.min(s.first, t)), (s.last = Math.max(s.last, t)), (s.sec = g.sec); }
const near = (A, B) => hyp(Math.max(A.box.x0 - B.box.x1, B.box.x0 - A.box.x1, 0), Math.max(A.box.z0 - B.box.z1, B.box.z0 - A.box.z1, 0));
const jumped = (a, b) => r.jumps.filter((j) => j.t >= a - 0.05 && j.t < b - 0.05);
const low = []; for (const g of r.segs) low[g.sec] = Math.min(low[g.sec] ?? 99, g.pos(0, g.t0)[1], g.pos(1, g.t1)[1]);
// getting past a block that's out: from before it to past it, and it never touched you. (While it's in, you may as well walk)
function past(a, tr, end) {
  for (let k = 0; k < J.PUSH.length; k++) {
    const o = J.PUSH[k], u0 = J.off(o, a)[0], [u1, d1] = J.off(o, end); if (!(u0 < -o.w / 2 && u0 > -30 && u1 > o.w / 2) || Math.abs(d1) > 30 || Math.abs(a[1] - o.c[1]) > 16) continue;
    for (let i = 1; i < tr.length; i++) { const [p, q] = [J.off(o, tr[i - 1].p)[0], J.off(o, tr[i].p)[0]]; if (p < 0 && q >= 0 && J.push(k, tr[i].t).out > 0.85) return { k, at: tr[i].p, d: J.off(o, tr[i].p)[1] }; }
  }
  return null;
}
// --- one go at it. from a to b, by way of via (and via2), pushing when you're `late` s into it. Where you came down, or null ---
function fly(a, b, via, late, t, wait) {
  const me = J.start(a), W = [...via, b], fall = Math.min(a[1], b[1]) - 13;
  let k = 0, d0 = [W[0][0] - a[0], W[0][2] - a[2]], l = hyp(...d0) || 1;
  me.v = [(d0[0] / l) * J.P.air, 0, (d0[1] / l) * J.P.air];
  const trail = [], steps = [];
  for (let n = 0; n < 620; n++, t += DT) {
    const to = W[k], dx = to[0] - me.p[0], dz = to[2] - me.p[2], far = hyp(dx, dz);
    if (k < W.length - 1 && far < 1.6) { k++; continue; }
    const end = k === W.length - 1, near = end && far < 0.3, push = (n - 8) * DT >= late; // (it runs off the edge and jumps at the last moment it can: a metre further)
    // (hold on to the jets till you're over it; then drop)
    const what = J.step(me, { x: near ? 0 : dx / (far || 1), z: near ? 0 : dz / (far || 1), run: true, jump: n === 8 || (push && !(near && me.p[1] > b[1] + 0.4 && me.pushed)) }, t, DT, false);
    if (n % 4 === 0) trail.push(me.p.slice()), steps.push({ p: me.p.slice(), t });
    if (what === 'blown' || what === 'shoved' || what === 'stranded') return null;
    if (me.p[1] < fall) return null;
    if (me.on && n > 11) return { p: me.p, t, trail, steps };
  }
  return null;
}
// could it, with nothing in the way?
const memo = {};
function span(late, dy) { return (memo[late + ',' + Math.round(dy)] ??= (() => { let [x, y, v, f, t, pushed, up] = [0, 0, J.P.jump, J.P.fuel, 0, false, false]; for (; t < 11; t += DT) { if (!pushed && t >= late) (pushed = true), (v = J.P.push); v -= J.P.g * DT; const j = J.lerp(-J.P.sink, J.P.lift, f / J.P.fuel); if (pushed && f > 0 && v < j) (v = Math.min(j, v + 26 * DT)), (f -= DT); v = Math.max(v, -30); y += v * DT; x += (pushed ? J.P.float : J.P.air) * DT; if (y > dy) up = true; else if (up || (v < 0 && y < dy)) return up || dy <= 0 ? x : 0; } return x; })()); }
const LATE = [0.68, 1.1, 1.6, 2.2, 2.9, 3.6];
const edge = (s, q) => { const b = s.box, c = (v, lo, hi) => (hi - lo < 0.7 ? (lo + hi) / 2 : Math.max(lo + 0.05, Math.min(hi - 0.05, v))); return [c(q[0], b.x0, b.x1), s.y, c(q[2], b.z0, b.z1)]; };
const mids = (s) => { const b = s.box, m = [(b.x0 + b.x1) / 2, s.y, (b.z0 + b.z1) / 2], x = b.x1 - b.x0 > b.z1 - b.z0, long = Math.max(b.x1 - b.x0, b.z1 - b.z0); return long < 6 ? [m] : [0.12, 0.5, 0.88].map((k) => (x ? [J.lerp(b.x0, b.x1, k), s.y, m[2]] : [m[0], s.y, J.lerp(b.z0, b.z1, k)])); };
function local(a, b, pad) { const [x0, x1, z0, z1] = [Math.min(a[0], b[0]) - pad, Math.max(a[0], b[0]) + pad, Math.min(a[2], b[2]) - pad, Math.max(a[2], b[2]) + pad]; J.B.length = 0; for (const o of ALL) if (o.x0 < x1 && o.x1 > x0 && o.z0 < z1 && o.z1 > z0) J.B.push(o); }
const vias = (a, b) => { const d = [b[0] - a[0], b[2] - a[2]], l = hyp(...d) || 1, n = [-d[1] / l, d[0] / l], at = (k, o) => [a[0] + d[0] * k + n[0] * o, 0, a[2] + d[1] * k + n[1] * o]; return [[], ...[4, -4, 8, -8, 13, -13].map((o) => [at(0.5, o)]), ...[4, -4, 8, -8].map((o) => [at(0.15, o), at(0.85, o)]), [at(0.2, 5)], [at(0.2, -5)], [at(0.8, 5)], [at(0.8, -5)]]; };
const way = (a, V, b) => { let l = 0, q = a; for (const p of [...V, b]) (l += hyp(p[0] - q[0], p[2] - q[2])), (q = p); return l; };
const stuck = (p) => [...ALL, J.DOOR].some((b) => p[0] + J.P.r > b.x0 && p[0] - J.P.r < b.x1 && p[2] + J.P.r > b.z0 && p[2] - J.P.r < b.z1 && p[1] + J.P.tall > b.y0 && p[1] + 0.05 < b.y1);
// the gremlin: anything at all, at random, from anywhere to anywhere, `secs` of it. The same number always does the same things
function gremlin(seed, secs) {
  let q = seed * 7919 + 1; const rnd = () => ((q = (Math.imul(q, 1664525) + 1013904223) >>> 0) / 2 ** 32), pick = (a) => a[(rnd() * a.length) | 0];
  const end = Date.now() + secs * 1000, seen = {}, odd = {}, from = spots.filter((s) => s.last >= 0), rest = spots.filter((s) => s.last < 0 && !s.lift); let n = 0;
  while (Date.now() < end) {
    const A = rnd() < 0.2 && rest.length ? pick(rest) : pick(from), b = A.box, a = [J.lerp(b.x0 + 0.1, b.x1 - 0.1, rnd()), A.y, J.lerp(b.z0 + 0.1, b.z1 - 0.1, rnd())];
    const on2 = spots.filter((s) => s !== A && (s.last < 0 || s.first > A.last) && near(A, s) < 50 && s.y < A.y + 6); if (!on2.length) continue;
    const same = Math.max(b.x1 - b.x0, b.z1 - b.z0) > 12 && rnd() < 0.35, B = same ? A : pick(on2), c = same ? [J.lerp(b.x0 + 0.2, b.x1 - 0.2, rnd()), A.y, J.lerp(b.z0 + 0.2, b.z1 - 0.2, rnd())] : edge(B, a), l = hyp(c[0] - a[0], c[2] - a[2]) || 1, W = [];
    for (let i = (rnd() * 4) | 0; i > 0; i--) { const u = rnd(), o = (rnd() - 0.5) * 30; W.push([u, a[0] + (c[0] - a[0]) * u - ((c[2] - a[2]) / l) * o, a[2] + (c[2] - a[2]) * u + ((c[0] - a[0]) / l) * o]); }
    W.sort((x, y) => x[0] - y[0]); const P = [...W.map((w) => [w[1], 0, w[2]]), c];
    local(a, c, 32); if (stuck(a)) continue;
    n++;
    const me = J.start(a), late = 0.3 + rnd() * 4, pulse = rnd() < 0.3 ? 0.2 + rnd() : 0, run = rnd() < 0.9, wait = rnd() < 0.25 ? rnd() * 5 : 0, again = rnd() < 0.3; const tr = []; let t = 8 + rnd() * 24, w = 0, up = -1; const edgy = rnd() < 0.5 ? 1 + ((rnd() * 9) | 0) : 0;
    if (A.lift) continue;
    for (let i = 0; i < 900; i++, t += DT) {
      if (i * DT < wait) { J.step(me, { x: 0, z: 0, jump: false }, t, DT, false); if (!me.on && me.p[1] < A.y - 12) break; continue; }
      if (up < 0) up = i; const dt = (i - up) * DT, to = P[w], dx = to[0] - me.p[0], dz = to[2] - me.p[2], far = hyp(dx, dz) || 1; if (w < P.length - 1 && far < 2) w++;
      const over = w === P.length - 1 && far < 0.3, what = J.step(me, { x: over ? 0 : dx / far, z: over ? 0 : dz / far, run, jump: i === up + edgy || (dt > late + edgy * DT && (!pulse || (dt / pulse) % 1 < 0.6) && !(over && me.p[1] > c[1] + 0.4 && me.pushed)) || (again && me.lost && i % 20 < 10) }, t, DT, false);
      if (i % 3 === 0) tr.push({ p: me.p.slice(), t });
      if (what === 'stranded' || what === 'portal' || me.p[1] < Math.min(A.y, B.y) - 16) break;
      if (me.on && dt > 0.1 + edgy * DT) {
        const at = spots.filter((s) => on(s, me.p, 0.4)); let msg = null;
        if (!at.length) { if (!J.over(J.LIFT, me.p, 0.4) && !J.TILT.some((o) => J.over(o, me.p, 1)) && !J.RING.some((o) => hyp(me.p[0] - o.x, me.p[2] - o.z) < o.r1 + 1)) msg = `stood somewhere that's nowhere, at ${n1(me.p)}, from section ${A.sec}`; }
        else if (A.last < 0 || at.every((s) => s.last < 0)) for (const s of at) odd[`${spots.indexOf(A)},${spots.indexOf(s)}`] ??= 1; // (by way of somewhere you're not meant to be: added up at the end)
        else if (at.every((s) => s.last >= 0 && s.first > A.last)) { const B2 = at.sort((x, y) => x.first - y.first)[0], sk = jumped(A.last, B2.first); if (sk.length > 1) msg = `from “${r.jumps.filter((j) => j.t < A.last).at(-1)?.name ?? 'the start'}” (${A.sec}) to “${sk.at(-1).name}” (${B2.sec}), missing out ${sk.length - 1}`; }
        if (A.last >= 0 && at.some((s) => s.last >= 0)) { const g = past(a, tr, me.p); if (g) seen[`got past block ${g.k + 1} while it was out`] ??= `${n1(a)} by ${n1(g.at)} to ${n1(me.p)}, ${g.d.toFixed(1)} m out`; }
        if (msg) seen[msg] ??= `${n1(a)} to ${n1(me.p)}, push at ${late.toFixed(1)}, ${W.length} bends`;
        if (i > up + 6) break;
      }
    }
  }
  return { n, seen, odd: Object.keys(odd) };
}
function get(A, B) {
  const T = A.flap !== undefined ? [0.2, 1.6, 3].map((k) => J.FLAP[A.flap].late + k) : A.lift ? [A.y < -40 ? 0.5 : 6.5] : A.sec === 6 || B.sec === 6 || B.lift ? [0, 1, 2, 3, 4, 5, 6, 7] : B.sec === 7 || A.sec === 7 || A.sec === 2 || A.sec === 4 ? [0, 1.5, 3, 4.5] : [0];
  for (const c of mids(B)) for (const c2 of [edge(A, c), ...mids(A)]) {
    const to = B.flap !== undefined ? c : c2 === c ? c : edge(B, c2).map((v, i) => (i === 1 ? B.y : v * 0.5 + c[i] * 0.5));
    if (way(c2, [], to) > 62) continue;
    if (stuck(c2)) for (const a of [0, 2]) { const [lo, hi] = a ? [A.box.z0, A.box.z1] : [A.box.x0, A.box.x1]; c2[a] = hi - lo < 0.8 ? (lo + hi) / 2 : Math.max(lo + 0.4, Math.min(hi - 0.4, c2[a])); }
    if (stuck(c2)) continue; // (you can't start from inside a wall)
    local(c2, to, 16);
    for (const V of vias(c2, to)) { const l = way(c2, V, to); for (const late of LATE) if (span(late, to[1] - c2[1]) > l * 0.98 - 1.2) for (const t of T) { const e = fly(c2, to, V, late, t + 8, 0); if (e && on(B, e.p)) return { trail: e.trail, from: c2, to: e.p, late, bend: V.length, t, d: l }; } }
  }
  return null;
}
// letting something throw you, and making the most of it: a block, or one of the platforms that go off. Steer out past the end of the walls first, then for it; push late
function thrown(from, out, t, B, late) {
  const me = J.start(from); let hit = -1; const b = mids(B)[0], fall = Math.min(from[1], b[1]) - 13;
  for (let n = 0; n < 700; n++, t += DT) {
    const clear = hit >= 0 && ((me.p[0] - from[0]) * out[0] + (me.p[2] - from[2]) * out[1] > out[2]), to = clear ? b : [me.p[0] + out[0] * 5, 0, me.p[2] + out[1] * 5], dx = to[0] - me.p[0], dz = to[2] - me.p[2], far = hyp(dx, dz) || 1;
    const over = clear && far < 0.3, what = J.step(me, hit < 0 ? { x: 0, z: 0, jump: false } : { x: over ? 0 : dx / far, z: over ? 0 : dz / far, run: true, jump: (n - hit) * DT > late && !(over && me.p[1] > b[1] + 0.4 && me.pushed) }, t, DT, false);
    if (what === 'shoved' || what === 'blown') { if (hit < 0) hit = n; }
    if (hit < 0 && n > 330) return null;
    if (me.p[1] < fall || what === 'stranded') return null;
    if (hit >= 0 && me.on && n > hit + 40) return on(B, me.p) ? { from, to: me.p, late, bend: 0, d: hyp(me.p[0] - from[0], me.p[2] - from[2]) } : null;
  }
  return null;
}
if (!isMainThread) {
  parentPort.on('message', (m) => {
    if (m.gremlin) return parentPort.postMessage({ gremlin: gremlin(m.gremlin, m.secs) });
    if (m.pair) { const e = get(spots[m.pair[0]], spots[m.pair[1]]); parentPort.postMessage({ i: m.i, e }); }
    if (m.ride) { const { a, out, t, j } = m.ride; local(a, mids(spots[j])[0], 20); let e = null; for (const late of [0.3, 0.8, 1.4, 2.2]) for (const x of [out[2], out[2] * 0.4]) for (const s of [0, 0.4]) e ??= thrown(a.map((v, i) => v + (i === 1 ? 0 : out[i ? 1 : 0] * s)), [out[0], out[1], x], t, spots[j], late); parentPort.postMessage({ i: m.i, e }); }
    if (m.past) {
      // past a block, and never in front of it
      const { a, b, k } = m.past, o = J.PUSH[k]; let found = null;
      local(a, b, 22);
      const out = (q, d) => [q[0] + o.n[0] * d, 0, q[2] + o.n[1] * d];
      for (const d of [0, 2, 3, 5, 7, 9, 12, 14, 16]) for (const late of [0.1, 0.4, 0.68, 1.1, 1.6]) for (let t = 0; t < o.every && !found; t += 0.3) { const e = fly(a, b, d ? [out(a, d), out(b, d)] : [], late, t + 8, 0); if (!e || Math.abs(e.p[1] - b[1]) > 0.5 || !spots.some((s) => s.last >= 0 && on(s, e.p))) continue; const g = past(a, e.steps, e.p); if (g) found = { d, late, top: g.at[1] - a[1] }; }
      parentPort.postMessage({ i: m.i, e: found });
    }
  });
} else {
  const jobs = [];
  spots.forEach((A, i) => spots.forEach((B, j) => {
    if (i === j) return;
    const [a, b] = [A.last >= 0, B.last >= 0], dy = B.y - A.y, d = near(A, B);
    if (dy > 4.3 || d > Math.max(...LATE.map((l) => span(l, dy))) || (d < 0.5 && Math.abs(dy) < 0.5)) return;
    if (a && b) { if (B.first < A.last) return; const skip = jumped(A.last, B.first);
      // (or out of walking somewhere you'd have to)
      if (skip.length < 2) { const m = spots.filter((s) => s.box.m === 'floor' && s.last >= 0 && s.sec !== 11 && s.first >= A.last - 0.1 && s.last <= B.first + 0.1 && Math.max(s.box.x1 - s.box.x0, s.box.z1 - s.box.z0) > 7); if (m.length && B.first - A.last > 1.2) jobs.push({ pair: [i, j], floor: m[0].box, name: `from section ${A.sec} to section ${B.sec}, round the outside of the corridor at ${n1([m[0].box.x0, m[0].y, m[0].box.z0])}` }); return; } jobs.push({ pair: [i, j], skip: skip.length, name: `from “${r.jumps.filter((q) => q.t < A.last).at(-1)?.name ?? 'the start'}” (${A.sec}) to “${skip.at(-1).name}” (${B.sec}), missing out ${skip.length - 1}: ${skip.slice(0, -1).map((q) => q.name).join('; ')}` }); }
    else jobs.push({ pair: [i, j], odd: true });
  }));
  // the blocks: from just before each to just after it
  J.PUSH.forEach((o, k) => { const at = (u) => { const p = [o.c[0] + o.a[0] * u + o.n[0] * 0.9, o.c[1], o.c[2] + o.a[1] * u + o.n[1] * 0.9]; const s = spots.find((q) => on(q, p)); return s ? p : null; }; const w = o.w / 2 + 0.7, [p, q] = [at(-w), at(w)]; if (p && q) jobs.push({ past: { a: p, b: q, k }, name: `past block ${k + 1} while it's out, at ${n1(o.c)}` }); });
  // and thrown by each of them, at everything further on
  const rides = [...J.PUSH.map((o, i) => ({ a: [o.c[0] + o.n[0] * 0.7, o.c[1], o.c[2] + o.n[1] * 0.7], out: [...o.n, 16.5], t: o.late, name: `block ${i + 1}` })), ...J.BLAST.map((o, i) => ({ a: [(o.x0 + o.x1) / 2, o.y, (o.z0 + o.z1) / 2], out: [...o.n, 1], t: o.late + 1, name: `the bang on shaft ${i + 1}` }))];
  for (const o of rides) { const at = spots.find((s) => s.last >= 0 && on(s, o.a)); let t0 = 1e9; for (const g of r.segs) if (g.kind !== 'jump') for (let q = 0; q <= 1; q += 0.05) { const p = g.pos(q, g.t0 + q * (g.t1 - g.t0)); if (hyp(p[0] - o.a[0], p[2] - o.a[2]) < 1.6 && Math.abs(p[1] - o.a[1]) < 1) t0 = Math.min(t0, g.t0); } if (!at || t0 > 1e8) { console.log('(nobody stands in front of', o.name + ')'); continue; }
    spots.forEach((B, j) => { if (B.first <= t0 || B === at || B.last < 0 || near(at, B) > 60) return; const s = jumped(t0, B.first); if (s.length > 1 || (s.length && o.name.startsWith('block'))) jobs.push({ ride: { ...o, j }, name: `thrown by ${o.name}, to “${s.at(-1).name}” (${B.sec})` }); }); }
  const W = Array.from({ length: 4 }, () => new Worker(__filename, { workerData: { which } }));
  let [next, done] = [0, 0]; const got = [];
  const secs = +(process.argv[3] ?? 40); let [flights, back] = [0, 0]; const wild = {}, ways = [];
  const finish = () => {
    W.forEach((w) => w.terminate());
    const bad = [];
    // by way of somewhere nobody's meant to be: there, and on from there
    const E = got.filter((g) => g.job.pair).map((g) => [g.job.pair[0], g.job.pair[1]]);
    for (const w of new Set(ways)) E.push(w.split(',').map(Number));
    // (and from one of those to another)
    for (let i = 0, had = new Set(E.map(String)); i < E.length; i++) if (spots[E[i][1]].last < 0) for (const e of E.filter((q) => q[0] === E[i][1] && spots[q[1]].last < 0 && q[1] !== E[i][0])) { const q = [E[i][0], e[1]]; if (!had.has(String(q))) had.add(String(q)), E.push(q); }
    for (const [a, x] of E) if (spots[a].last >= 0 && spots[x].last < 0) for (const [y, b] of E) if (y === x && spots[b].last >= 0 && spots[b].first > spots[a].last) { const s = jumped(spots[a].last, spots[b].first); if (s.length > 1) bad.push(`by way of a ${spots[x].box.m ?? 'moving bit'} at ${n1([spots[x].box.x0, spots[x].y, spots[x].box.z0])}: from section ${spots[a].sec} to “${s.at(-1).name}”, missing out ${s.length - 1}`); }
    for (const g of got) if (!g.job.odd && !(g.job.floor && g.e.trail.some((p) => p[0] > g.job.floor.x0 && p[0] < g.job.floor.x1 && p[2] > g.job.floor.z0 && p[2] < g.job.floor.z1 && p[1] >= g.job.floor.y1 - 0.1 && p[1] < g.job.floor.y1 + 2.5))) bad.push(`${g.job.name}   [${g.job.past ? `${g.e.d} m out, ${g.e.top.toFixed(1)} up` : `${n1(g.e.from)} to ${n1(g.e.to)}, ${g.e.d.toFixed(0)} m, push at ${g.e.late}, ${g.e.bend} bends`}]`);
    // handrails, from the wrong side of something
    const need = J.RAILS.map((q) => { let b = 1e9; for (const g of r.segs) if (g.kind !== 'jump') for (let k = 0; k <= 1; k += 0.1) { const p = g.pos(k, g.t0 + k * (g.t1 - g.t0)); if (hyp(p[0] - q[0], p[2] - q[2]) < J.GRAB && Math.abs(p[1] - q[1]) < 1) b = Math.min(b, g.t0 + k * (g.t1 - g.t0)); } return b; });
    for (const s of spots) if (s.last >= 0) J.RAILS.forEach((q, i) => { if (need[i] > 1e8) return void bad.push(`handrail ${i} (${q[4]}) is nowhere near the way`); if (i && need[i] > s.last + 0.1 && jumped(s.last, need[i]).length && Math.abs(s.y - q[1]) < 1) { const p = edge(s, q); if (hyp(p[0] - q[0], p[2] - q[2]) < (J.GRAB ?? 4)) bad.push(`handrail ${i} (${q[4]}) from the wrong side: from ${n1(p)}`); } });
    for (const [m, how] of Object.entries(wild)) bad.push(`(gremlin) ${m}   [${how}]`);
    const u = [...new Set(bad)];
    console.log(u.map((b) => 'SHORTCUT ' + b).join('\n'));
    console.log(`${which}: ${jobs.length} things tried, and ${flights} at random, ${u.length ? u.length + ' shortcuts' : 'no way round it'}, ${process.uptime().toFixed(0)} s`);
    process.exit(u.length ? 1 : 0);
  };
  const give = (w) => { if (next < jobs.length) { const i = next++; w.postMessage({ i, pair: jobs[i].pair, past: jobs[i].past, ride: jobs[i].ride }); } else w.postMessage({ gremlin: W.indexOf(w) + 1 + +(process.argv[4] ?? 0), secs }); };
  W.forEach((w) => (w.on('message', ({ i, e, gremlin: z }) => { if (z) { (flights += z.n), Object.assign(wild, z.seen), ways.push(...z.odd); if (++back === W.length) finish(); return; } done++; if (e) got.push({ job: jobs[i], e }); give(w); }), w.on('error', (e) => { console.log(e); process.exit(2); }), give(w)));
}
