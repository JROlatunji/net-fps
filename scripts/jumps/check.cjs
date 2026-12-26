// Can the whole of it be done? node scripts/jumps/check.cjs
require('./model.js');
const { J } = globalThis;
let bad = 0;
const ok = (yes, what) => yes || (bad++, bad < 40 && console.log('BAD', what));
for (let hatch = 0; hatch < 8; hatch++) {
  const r = J.run({ hatch });
  for (const q of r.segs.stuck ?? []) ok(false, 'stuck: ' + JSON.stringify(q));
  let last = null;
  const said = new Set();
  const say = (w) => said.has(w) || (said.add(w), ok(false, `hatch ${hatch}: ` + w));
  for (let t = 0; t < r.long; t += 1 / 60) {
    const { p, s } = J.where(r, t);
    if (last && Math.hypot(...p.map((v, i) => v - last[i])) > 0.6) say(`a leap in where they are at ${t.toFixed(1)} (${s.sec} ${s.kind})`);
    last = p;
    if (['walk', 'wait'].includes(s.kind) && !J.solids(t).some((b) => p[0] > b.x0 - 0.3 && p[0] < b.x1 + 0.3 && p[2] > b.z0 - 0.3 && p[2] < b.z1 + 0.3 && Math.abs(p[1] - b.y1) < 0.1)) say(`nothing under them at ${p.map((v) => v.toFixed(1))} (${s.sec})`);
    if (s.sec === 6 && J.seen(p, t, 1.8)) say(`seen, ${t.toFixed(0)} s`);
    // into something solid, in the air
    if (s.kind === 'jump' && t - s.t0 > 0.1 && s.t1 - t > 0.1 && J.B.some((b) => p[0] + 0.3 > b.x0 && p[0] - 0.3 < b.x1 && p[2] + 0.3 > b.z0 && p[2] - 0.3 < b.z1 && p[1] + 1.7 > b.y0 && p[1] < b.y1 - 0.05)) say(`into something, jumping, at ${p.map((v) => v.toFixed(1))} (${s.sec})`);
  }
  // and every jump again, with the buttons: the way you'd play it
  for (const j of r.jumps) {
    const h = J.how(j.d, j.dy);
    if (!h) continue;
    const me = J.start(j.from), dir = [(j.to[0] - j.from[0]) / j.d, (j.to[2] - j.from[2]) / j.d];
    me.v = [dir[0] * (h.run ? J.P.air : J.P.walk), 0, dir[1] * (h.run ? J.P.air : J.P.walk)];
    let [t, down] = [j.t, false], used = 0;
    for (let n = 0; n < 500 && !down; n++) {
      const left = Math.hypot(j.to[0] - me.p[0], j.to[2] - me.p[2]), ahead = (j.to[0] - me.p[0]) * dir[0] + (j.to[2] - me.p[2]) * dir[1];
      const press = n === 0 || (h.push && (n >= 41) && (n < 44 || used < h.float + 0.1 || h.float > 2.9));
      if (me.floating) used += 1 / 60;
      const k = ahead < 0.25 ? 0 : 1;
      J.step(me, { x: ((j.to[0] - me.p[0]) / (left || 1)) * k, z: ((j.to[2] - me.p[2]) / (left || 1)) * k, run: h.run, jump: press }, t, 1 / 60, hatch), (t += 1 / 60);
      down = me.on;
    }
    if (hatch % 4 === 2 || j.sec === 7) ok(down && Math.abs(me.p[1] - j.to[1]) < 1, `played: ${j.name}: missed it by ${Math.hypot(me.p[0] - j.to[0], me.p[2] - j.to[2]).toFixed(1)}, ${(me.p[1] - j.to[1]).toFixed(1)} up`);
  }
  // and every walk, with the buttons
  for (const w of r.segs) {
    if (w.kind !== 'walk' || w.sec === 2 || w.sec === 3 || w.sec === 4) continue;
    const [a, b] = [w.pos(0, w.t0), w.pos(1, w.t1)], me = J.start(a);
    let t = w.t0;
    for (; t < w.t1 * 1 + 1.5 && Math.hypot(b[0] - me.p[0], b[2] - me.p[2]) > 0.25; t += 1 / 60) { const l = Math.hypot(b[0] - me.p[0], b[2] - me.p[2]); J.step(me, { x: (b[0] - me.p[0]) / l, z: (b[2] - me.p[2]) / l, run: false, jump: false }, t, 1 / 60, hatch); }
    ok(Math.hypot(b[0] - me.p[0], b[2] - me.p[2]) < 0.3 && Math.abs(me.p[1] - b[1]) < 0.4, `walked, hatch ${hatch}, section ${w.sec}: from ${a.map((v) => v.toFixed(1))} to ${b.map((v) => v.toFixed(1))}, got to ${me.p.map((v) => v.toFixed(1))}`);
  }
  if (hatch === 6) {
    console.log(`${r.long.toFixed(0)} s, sections from ${r.starts.map((v) => v.toFixed(0)).join(' ')}; as far as you can go on the flat: ${J.reach(0).toFixed(1)} m`);
    console.log(r.jumps.map((j) => `${j.sec} ${(j.name ?? '').padEnd(40)} gap ${j.gap.toFixed(1).padStart(5)}  up ${j.dy.toFixed(1).padStart(5)}  ${j.T.toFixed(1)} s  ${Math.round((100 * j.d) / j.reach)}%${j.push ? ' push' : ''}${j.float ? ' float ' + j.float.toFixed(1) : ''}`).join('\n'));
  }
}
console.log(bad ? bad + ' BAD' : 'all ok');
process.exit(bad ? 1 : 0);
