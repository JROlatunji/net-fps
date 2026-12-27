// Can the whole of it be done? node scripts/jumps/check.cjs
require('./model.cjs');
const { J } = globalThis;
if (process.argv[2] === 'arrays') J.keep('arrays'), console.log(`${J.PANELS.length} arrays, ${J.CAPS.filter((c) => c.on).length} round backs left`);
let bad = 0;
const ok = (yes, what) => yes || (bad++, bad < 60 && console.log('BAD', what));
const n1 = (p) => p.map((v) => v.toFixed(1)).join();
for (let way = 0; way < 12; way++) {
  const r = J.run({ way });
  for (const q of r.stuck) ok(false, 'stuck: ' + JSON.stringify(q));
  const press = (me, to, run, jump, t) => { const l = Math.hypot(to[0] - me.p[0], to[2] - me.p[2]), k = l < 0.12 ? 0 : 1; const what = J.step(me, { x: ((to[0] - me.p[0]) / (l || 1)) * k, z: ((to[2] - me.p[2]) / (l || 1)) * k, run, jump }, t, 1 / 60); return what === 'portal' ? null : what ?? (me.slip ? 'slipping' : null); };
  const mine = (s) => way === 3 || s.sec === 8;
  // every jump, with the buttons: the way you'd play it
  for (const j of r.jumps.filter(mine)) {
    const h = J.how(j.d, j.dy);
    if (!h) continue;
    const me = J.start(j.from), v = h.run ? J.P.air : J.P.walk;
    me.v = [((j.to[0] - j.from[0]) / j.d) * v, 0, ((j.to[2] - j.from[2]) / j.d) * v];
    let [t, down, used, hit] = [j.t, false, 0, null];
    for (let n = 0; n < 700 && !down; n++) {
      if (me.floating) used += 1 / 60;
      hit ??= press(me, j.to, h.run, n === 0 || (h.push && n >= 41 && (n < 44 || used < h.float + 0.1 || h.float > 2.9)), t), (t += 1 / 60);
      down = me.on;
    }
    ok(down && !hit && Math.abs(me.p[1] - j.to[1]) < 1, `played (${way}): ${j.name}: ended ${n1(me.p)}, for ${n1(j.to)}${hit ? ', ' + hit : ''}`);
  }
  // and every walk
  for (const w of r.segs.filter(mine)) if (w.kind === 'walk') {
    const [a, b] = [w.pos(0), w.to], me = J.start(a);
    let [t, hit] = [w.t0, null];
    for (; t < w.t1 + 1.5 && Math.hypot(b[0] - me.p[0], b[2] - me.p[2]) > 0.25; t += 1 / 60) hit ??= press(me, b, w.t1 - w.t0 < Math.hypot(b[0] - a[0], b[2] - a[2]) / 6, false, t);
    ok(!hit && Math.hypot(b[0] - me.p[0], b[2] - me.p[2]) < 0.3 && Math.abs(me.p[1] - b[1]) < 0.5, `walked, section ${w.sec}: from ${n1(a)} to ${n1(b)}, got to ${n1(me.p)}${hit ? ', ' + hit : ''}`);
  }
}
const r = J.run();
// whenever you turn up, there's a way through everything that moves
for (let delay = 0; delay < 24; delay += 0.75) for (const q of J.run({ delay }).stuck) ok(false, `setting off ${delay} s later, stuck: ${JSON.stringify(q)}`);
// and you can see where you're going: nothing between your eyes and where you land, from the edge you jump off
const inside = (b, p, e = 0) => p[0] > b.x0 - e && p[0] < b.x1 + e && p[1] > b.y0 - e && p[1] < b.y1 + e && p[2] > b.z0 - e && p[2] < b.z1 + e;
for (const j of r.jumps) {
  const d = [(j.to[0] - j.from[0]) / j.d, (j.to[2] - j.from[2]) / j.d], a = [j.from[0] + d[0] * 0.8, j.from[1] + 1.6, j.from[2] + d[1] * 0.8], b = [j.to[0], j.to[1] + 0.6, j.to[2]], hit = new Set();
  for (let k = 0; k < 1; k += 0.004) { const p = a.map((v, i) => v + (b[i] - v) * k); for (const o of J.B) if (o.m !== 'glass' && inside(o, p)) hit.add(`${o.m} ${[o.x0, o.x1, o.y0, o.y1, o.z0, o.z1].map((v) => v.toFixed(0))}`); }
  ok(!hit.size, `can't see where you're going: ${j.name}: ${[...hit].slice(0, 3).join(' | ')}`);
}
// and you're never in the middle of something
for (let t = 0, was = ''; t < r.long; t += 0.1) { const { p, s } = J.where(r, t), o = J.B.find((o) => inside(o, [p[0], p[1] + 1, p[2]])); const n = o ? `${s.sec} ${o.m}` : ''; if (o && n !== was) ok(false, `in the middle of something at ${n1(p)}, section ${n}`); was = n; }
// and the arrays are higher than you can get, from anywhere you ever stand (4.2 m's more than the best you can do straight up)
for (const j of r.segs.filter((s) => ['walk', 'wait'].includes(s.kind))) { const p = j.pos(0, j.t0); for (const b of J.PANELS) if (Math.hypot(Math.max(b.x0 - p[0], 0, p[0] - b.x1), Math.max(b.z0 - p[2], 0, p[2] - b.z1)) < 8 && b.y1 > p[1] - 3) ok(b.y1 > p[1] + 4.2, `you can get on top of the array at ${n1([b.x0, b.y1, b.z0])} from ${n1(p)}`); }
// what's meant to get you, does: stand still on it, and you're gone
const doomed = (name, p, secs = 14) => { const me = J.start(p); let gone = false; for (let t = 0; t < secs && !gone; t += 1 / 60) J.step(me, { x: 0, z: 0, jump: false }, t, 1 / 60), (gone = me.p[1] < p[1] - 5); ok(gone, `${name}: you can just stand there`); };
// nothing but a platform's any good to stand on: land anywhere on the outside of it, try to stay, try to jump, and you still go
{
  let n = 0;
  for (const b of J.B.filter((o) => !o.sill && ['hull', 'can', 'blocks', 'cap', 'inside', 'panel', 'net'].includes(o.m))) for (const [u, v] of [[0.5, 0.5], [0.5, 0.2], [0.15, 0.5], [0.85, 0.8]]) {
    const p = [b.x0 + (b.x1 - b.x0) * u, b.y1 + 0.05, b.z0 + (b.z1 - b.z0) * v];
    if (J.B.some((o) => o !== b && o.y1 > p[1] && inside(o, [p[0], p[1] + 0.9, p[2]], 0.5))) continue; // (there's something there)
    const me = J.start(p); (me.on = false), (me.pushed = true), (me.fuel = 0.3); // (you've jumped, and pushed, to get here)
    let best = p[1], t = 0;
    for (let gone = null; t < 7 && me.p[1] > p[1] - 3 && !me.on && !gone; t += 1 / 60) gone = J.step(me, { x: Math.sign(p[0] - me.p[0]), z: Math.sign(p[2] - me.p[2]), run: true, jump: Math.floor(t * 4) % 2 === 0 }, t, 1 / 60), (best = Math.max(best, me.p[1]));
    if ((t >= 7 && !me.on) || (!['panel', 'net'].includes(b.m) && best > p[1] + 1.2)) n++, n < 40 && console.log('  ', b.m, n1([b.x0, b.y1, b.z0]), n1([b.x1, b.y0, b.z1]), 'at', n1(p), 'ended', n1(me.p), 'got up', (best - p[1]).toFixed(1));
  }
  ok(!n, `${n} places on the outside of it that you can stay on`);
}
J.PUSH.forEach((o, i) => doomed(`block ${i}`, [o.c[0] + o.n[0] * 0.6, o.c[1], o.c[2] + o.n[1] * 0.6]));
J.BLAST.forEach((o, i) => doomed(`shaft ${i}`, [(o.x0 + o.x1) / 2, o.y, (o.z0 + o.z1) / 2]));
doomed('the slope you leap over', [(J.TILT[0].x0 + J.TILT[0].x1) / 2, J.TILT[0].y - 0.65, (J.TILT[0].z0 + J.TILT[0].z1) / 2]);
J.FLAP.forEach((o, i) => doomed(`machine floor ${i}`, [o.h[0] + o.n[0] * 1.5, o.y + 0.05, o.h[2] + o.n[1] * 1.5]));
for (let n = 1; n < 12; n++) if (n !== 4 && n !== 9) ok( /* (4: the one before it's at the very end of 3. 9: there's nowhere in it to fall) */ J.RAILS.some((q) => q[4] === n), `section ${n} has no handrail to start at`);
// and you can stand at every handrail
J.RAILS.forEach((q, i) => { const me = J.start(q.slice(0, 3)); for (let n = 0; n < 700; n++) J.step(me, { x: 0, z: 0, jump: false }, n / 60, 1 / 60); ok(me.on && Math.hypot(...me.p.map((v, k) => v - q[k])) < 0.2, `handrail ${i} (${q[4]}): ends up at ${n1(me.p)}, from ${n1(q.slice(0, 3))}`); });
console.log(`${r.long.toFixed(0)} s, sections from ${r.starts.map((v) => v.toFixed(0)).join(' ')}; as far as you can go on the flat: ${J.reach(0).toFixed(1)} m`);
console.log(r.jumps.map((j) => `${String(j.sec).padStart(2)} ${j.name.padEnd(44)} ${j.d.toFixed(1).padStart(5)} m  up ${j.dy.toFixed(1).padStart(5)}  ${j.T.toFixed(1)} s  ${Math.round((100 * j.d) / j.reach)}%${j.push ? ' push' : ''}${j.float ? ' float ' + j.float.toFixed(1) : ''}`).join('\n'));
console.log(bad ? bad + ' BAD' : 'all ok');
process.exit(bad ? 1 : 0);
