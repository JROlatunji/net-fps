// Can the whole of it be done? node scripts/jumps/check.cjs
require('./model.js');
const { J } = globalThis;
let bad = 0;
const ok = (yes, what) => yes || (bad++, console.log('BAD', what));
for (const under of [false, true]) for (let hatch = 0; hatch < 8; hatch++) {
  const r = J.run({ hatch, under });
  ok(!r.segs.stuck, `stuck: ${r.segs.stuck}`);
  for (const j of r.jumps) ok(j.needs < j.reach * 0.97 && j.gap <= 10, `${j.name}: ${j.needs.toFixed(1)} of ${j.reach.toFixed(1)} m`);
  const seen = new Set();
  let last = null;
  for (let t = 0; t < r.long; t += 0.02) {
    const { p, s } = J.where(r, t);
    if (last) ok(Math.hypot(...p.map((v, i) => v - last[i])) < 0.35, `a jump in where they are at ${t.toFixed(1)} (${s.sec} ${s.kind})`);
    last = p;
    // hit by a radiator
    J.RADS.forEach(([z, y], i) => { const o = J.radiator(i, t).out; if (o > 0.1 && Math.abs(p[2] - z) < 1.3 && Math.abs(p[1] - y) < 1.5 && s.sec === 2) seen.add(`radiator ${i + 1} at ${t.toFixed(0)}`); });
    if (s.sec === 5 && J.seenAt(p[0], p[2], t)) seen.add(`seen by a Watcher at ${t.toFixed(0)}`);
    // something under your feet
    if (['walk', 'wait'].includes(s.kind)) {
      const on = J.BOXES.some(([a, b, , y, c, d]) => p[0] > a - 0.1 && p[0] < b + 0.1 && p[2] > c - 0.1 && p[2] < d + 0.1 && Math.abs(p[1] - y) < 0.35)
        || (J.hand(t).z - 1.8 < p[2] && p[2] < J.hand(t).z + 1.8 && Math.abs(J.hand(t).y - p[1]) < 0.3)
        || J.SAILS.some((q, i) => J.sail(i, t).flat && Math.abs(p[0] - q.x) < 3 && Math.abs(p[1] - q.y) < 0.1)
        || (under && p[0] < -27.9 && p[0] > -99.1) || (p[2] < -70.5 && p[2] > -72.7);
      if (!on) seen.add(`nothing under them at ${p.map((v) => v.toFixed(1))} (${s.sec})`);
    }
  }
  for (const w of seen) ok(false, w);
  if (hatch === 6) console.log(under ? 'under' : 'over', r.long.toFixed(0) + ' s;', 'sections from', r.starts.map((v) => v.toFixed(0)).join(' ')), under || console.table(r.jumps.map((j) => ({ sec: j.sec, name: j.name, gap: j.gap, up: +j.dy.toFixed(1), puff: j.puff, needs: +j.needs.toFixed(1), reach: +j.reach.toFixed(1) })));
}
console.log(bad ? bad + ' BAD' : 'all ok');
process.exit(bad ? 1 : 0);
