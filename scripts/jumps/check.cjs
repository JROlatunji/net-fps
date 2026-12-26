// Can the whole of it be done? node scripts/jumps/check.cjs
require('./model.js');
const { J } = globalThis;
let bad = 0;
const ok = (yes, what) => yes || (bad++, bad < 60 && console.log('BAD', what));
const n1 = (p) => p.map((v) => v.toFixed(1)).join();
const r = J.run();
for (const q of r.stuck) ok(false, 'stuck: ' + JSON.stringify(q));
let last = null;
const said = new Set();
const say = (w) => said.has(w) || (said.add(w), ok(false, w));
for (let t = 0; t < r.long; t += 1 / 60) {
  const { p, s } = J.where(r, t);
  if (last && Math.hypot(...p.map((v, i) => v - last[i])) > 0.7) say(`a leap in where they are at ${t.toFixed(1)} (${s.sec} ${s.kind}) ${n1(last)} to ${n1(p)}`);
  last = p;
  if (['walk', 'wait'].includes(s.kind) && !J.B.some((b) => p[0] > b.x0 - 0.3 && p[0] < b.x1 + 0.3 && p[2] > b.z0 - 0.3 && p[2] < b.z1 + 0.3 && Math.abs(p[1] - b.y1) < 0.1)) say(`nothing under them at ${n1(p)} (${s.sec})`);
}
const press = (me, to, run, jump, t) => { const l = Math.hypot(to[0] - me.p[0], to[2] - me.p[2]), k = l < 0.12 ? 0 : 1; return J.step(me, { x: ((to[0] - me.p[0]) / (l || 1)) * k, z: ((to[2] - me.p[2]) / (l || 1)) * k, run, jump }, t, 1 / 60); };
// and every jump again, with the buttons: the way you'd play it
for (const j of r.jumps) {
  const h = J.how(j.d, j.dy);
  if (!h) continue;
  const me = J.start(j.from), v = h.run ? J.P.air : J.P.walk;
  me.v = [((j.to[0] - j.from[0]) / j.d) * v, 0, ((j.to[2] - j.from[2]) / j.d) * v];
  let [t, down, used, hit] = [j.t, false, 0, null];
  for (let n = 0; n < 500 && !down; n++) {
    if (me.floating) used += 1 / 60;
    hit ??= press(me, j.to, h.run, n === 0 || (h.push && n >= 41 && (n < 44 || used < h.float + 0.1 || h.float > 2.9)), t), (t += 1 / 60);
    down = me.on;
  }
  ok(down && !hit && Math.abs(me.p[1] - j.to[1]) < 1, `played: ${j.name}: ended ${n1(me.p)}, for ${n1(j.to)}${hit ? ', ' + hit : ''}`);
}
// and every walk
for (const w of r.segs) if (w.kind === 'walk') {
  const [a, b] = [w.pos(0), w.to], me = J.start(a);
  let [t, hit] = [w.t0, null];
  for (; t < w.t1 + 1.5 && Math.hypot(b[0] - me.p[0], b[2] - me.p[2]) > 0.25; t += 1 / 60) hit ??= press(me, b, w.t1 - w.t0 < Math.hypot(b[0] - a[0], b[2] - a[2]) / 6, false, t);
  ok(!hit && Math.hypot(b[0] - me.p[0], b[2] - me.p[2]) < 0.3 && Math.abs(me.p[1] - b[1]) < 0.4, `walked, section ${w.sec}: from ${n1(a)} to ${n1(b)}, got to ${n1(me.p)}${hit ? ', ' + hit : ''}`);
}
// and you can stand at every handrail
J.RAILS.forEach((q, i) => { const me = J.start(q.slice(0, 3)); for (let n = 0; n < 60; n++) J.step(me, { x: 0, z: 0, jump: false }, 0.1, 1 / 60); ok(me.on && Math.abs(me.p[1] - q[1]) < 0.1, `handrail ${i} (${q[4]}): ends up at ${n1(me.p)}`); });
console.log(`${r.long.toFixed(0)} s, sections from ${r.starts.map((v) => v.toFixed(0)).join(' ')}; as far as you can go on the flat: ${J.reach(0).toFixed(1)} m`);
console.log(r.jumps.map((j) => `${String(j.sec).padStart(2)} ${j.name.padEnd(44)} ${j.d.toFixed(1).padStart(5)} m  up ${j.dy.toFixed(1).padStart(5)}  ${j.T.toFixed(1)} s  ${Math.round((100 * j.d) / j.reach)}%${j.push ? ' push' : ''}${j.float ? ' float ' + j.float.toFixed(1) : ''}`).join('\n'));
console.log(bad ? bad + ' BAD' : 'all ok');
process.exit(bad ? 1 : 0);
