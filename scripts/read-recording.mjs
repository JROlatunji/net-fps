// What happened in a recording of the wedding's bar (js/record.js; the pause menu's “Save bar recording”)? Every go at every bar: how it ended, who had it and
// for how long, and what the bots were doing about it. node scripts/read-recording.mjs <file> [seconds to show before each one goes off]
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';

const raw = readFileSync(process.argv[2]);
const rec = JSON.parse(raw[0] === 0x1f ? gunzipSync(raw) : raw);
const show = Number(process.argv[3]) || 0;
if (!rec.bar) throw new Error('that’s not one of ours');
const { looks, events } = rec;
const who = (l, id) => {
  const p = l.p.find((o) => o[0] === id);
  return p ? `${p[1]}${p[2] ? '' : ' (you)'}` : '-';
};
const gap = (a, b) => Math.hypot(a[3] - b[3], a[4] - b[4]) / 100;

// a go: from one lot of taps to the next
const goes = [];
let go = null;
for (const l of looks) {
  const [act, poured] = l.c;
  if (!go || go.g !== l.g || go.poured !== poured || (act === 'mix' && go.seen)) goes.push((go = { g: l.g, poured, looks: [], seen: false }));
  if (act !== 'mix') go.seen = true;
  go.looks.push(l);
}
for (const [n, o] of goes.entries()) {
  const [a, b] = [o.looks[0], o.looks.at(-1)];
  const mine = events.filter((e) => e.g === o.g && e.t >= a.t && e.t <= b.t + 0.6);
  const count = (k) => mine.filter((e) => e.k === k).length;
  const boom = mine.find((e) => e.k === 'chemboom');
  const next = goes[n + 1];
  const end = next && next.g === o.g && next.poured > o.poured ? 'GOT THERE' : count('wipe') ? 'team wipe' : boom ? `went off: ${boom.why}` : n === goes.length - 1 ? 'the recording stops' : 'started again';
  const secs = (f) => (o.looks.filter(f).length * 0.2).toFixed(0);
  console.log(`\nGame ${o.g}, bar ${o.poured + 1}, ${a.p.length} of you (${a.p.filter((p) => !p[2]).length} real), at ${a.t} s, for ${(b.t - a.t).toFixed(0)} s: ${end}`);
  console.log(`  taps ${secs((l) => l.c[0] === 'mix')} s, on the stand ${secs((l) => l.c[0] === 'ready')} s, carried ${secs((l) => l.c[0] === 'held')} s, on the floor ${secs((l) => l.c[0] === 'floor')} s; ${count('chemthrow')} thrown, ${count('down')} went down; up to ${Math.max(...o.looks.map((l) => l.n))} enemies`);
  // whose hands it was in
  let had = null;
  const hands = [];
  for (const l of o.looks) {
    if (l.c[0] !== 'held') {
      had = null;
      continue;
    }
    if (had?.id !== l.c[2]) hands.push((had = { id: l.c[2], from: l, looks: [] }));
    had.looks.push(l);
  }
  for (const h of hands) {
    const last = h.looks.at(-1);
    const me = (l) => l.p.find((p) => p[0] === h.id);
    const near = h.looks.map((l) => Math.min(99, ...l.p.filter((p) => p[0] !== h.id && !(p[9] & 1)).map((p) => gap(p, me(l)))));
    const went = (me(h.from)[4] - me(last)[4]) / 100;
    console.log(`  ${who(last, h.id)}: ${(last.t - h.from.t).toFixed(1)} s, ${went.toFixed(0)} m on, ${last.c[4]} s left; up to ${Math.max(...h.looks.map((l) => me(l)[10]))} rats on them, buried ${(h.looks.filter((l) => me(l)[9] & 4).length * 0.2).toFixed(1)} s; nearest friend ${(near.reduce((x, y) => x + y, 0) / near.length).toFixed(1)} m off; rows ${last.rows?.map((r) => r[1]).join(', ')}`);
  }
  if (show && boom) for (const l of o.looks.filter((q) => q.t > boom.t - show && q.t <= boom.t + 0.2 && Math.round(q.t * 10) % 10 < 2)) {
    console.log(`    ${l.t} ${l.c[0]} ${l.c[4]}: ${l.p.map((p) => `${p[1]}${p[2] ? '' : '*'} ${p[3] / 100 | 0},${p[4] / 100 | 0} ${p[8]}hp${p[9] & 1 ? ' DOWN' : ''}${p[9] & 2 ? ' green' : ''}${p[9] & 4 ? ' BURIED' : ''}${p[10] ? ` ${p[10]}rats` : ''}${p[11] ? ` [${p[11]}]` : ''}`).join(' | ')}`);
  }
}
