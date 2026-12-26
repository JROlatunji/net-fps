// Can the whole of it be done? node scripts/jumps/check.cjs
require('./model.js');
const { J } = globalThis;
let bad = 0;
const ok = (yes, what) => yes || (bad++, bad < 60 && console.log('BAD', what));
const n1 = (p) => p.map((v) => v.toFixed(1)).join();
for (let way = 0; way < 12; way++) {
  const r = J.run({ way });
  for (const q of r.stuck) ok(false, 'stuck: ' + JSON.stringify(q));
  const press = (me, to, run, jump, t) => { const l = Math.hypot(to[0] - me.p[0], to[2] - me.p[2]), k = l < 0.12 ? 0 : 1; const what = J.step(me, { x: ((to[0] - me.p[0]) / (l || 1)) * k, z: ((to[2] - me.p[2]) / (l || 1)) * k, run, jump }, t, 1 / 60); return what === 'portal' ? null : what; };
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
// what's meant to get you, does: stand still on it, and you're gone
const doomed = (name, p, secs = 14) => { const me = J.start(p); let gone = false; for (let t = 0; t < secs && !gone; t += 1 / 60) J.step(me, { x: 0, z: 0, jump: false }, t, 1 / 60), (gone = me.p[1] < p[1] - 5); ok(gone, `${name}: you can just stand there`); };
J.PUSH.forEach((o, i) => doomed(`block ${i}`, [o.c[0] + o.n[0] * 0.6, o.c[1], o.c[2] + o.n[1] * 0.6]));
J.BLAST.forEach((o, i) => doomed(`shaft ${i}`, [(o.x0 + o.x1) / 2, o.y, (o.z0 + o.z1) / 2]));
doomed('the slope you leap over', [(J.TILT[0].x0 + J.TILT[0].x1) / 2, J.TILT[0].y - 0.65, (J.TILT[0].z0 + J.TILT[0].z1) / 2]);
J.RISE.forEach((o, i) => doomed(`machine block ${i}`, [(o.x0 + o.x1) / 2, o.high + 0.05, (o.z0 + o.z1) / 2]));
for (let n = 1; n < 12; n++) ok(J.RAILS.some((q) => q[4] === n), `section ${n} has no handrail to start at`);
// and you can stand at every handrail
J.RAILS.forEach((q, i) => { const me = J.start(q.slice(0, 3)); for (let n = 0; n < 700; n++) J.step(me, { x: 0, z: 0, jump: false }, n / 60, 1 / 60); ok(me.on && Math.hypot(...me.p.map((v, k) => v - q[k])) < 0.2, `handrail ${i} (${q[4]}): ends up at ${n1(me.p)}, from ${n1(q.slice(0, 3))}`); });
console.log(`${r.long.toFixed(0)} s, sections from ${r.starts.map((v) => v.toFixed(0)).join(' ')}; as far as you can go on the flat: ${J.reach(0).toFixed(1)} m`);
console.log(r.jumps.map((j) => `${String(j.sec).padStart(2)} ${j.name.padEnd(44)} ${j.d.toFixed(1).padStart(5)} m  up ${j.dy.toFixed(1).padStart(5)}  ${j.T.toFixed(1)} s  ${Math.round((100 * j.d) / j.reach)}%${j.push ? ' push' : ''}${j.float ? ' float ' + j.float.toFixed(1) : ''}`).join('\n'));
console.log(bad ? bad + ' BAD' : 'all ok');
process.exit(bad ? 1 : 0);
