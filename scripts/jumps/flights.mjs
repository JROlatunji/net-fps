// Where the bits of the station fly past, and what they fly into, on level 3's jumps (js/flybys.js): as near you as they can get, with nobody ever able to get to them or whoever's on them
// (outofreach.js), and with nothing solid in the way. Too slow to work out on a phone, so it's done here, and kept: node scripts/jumps/flights.mjs. Run it again whenever leaps.js changes.
import { writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { leaps } from '../../js/leaps.js';
import { outOfReach } from '../../js/outofreach.js';

const J = leaps();
const { safe, parts, line } = outOfReach();
let seed = 20261227;
const rnd = () => ((seed = (seed * 48271) % 2147483647), seed / 2147483647);
const FAR = 125; // m off it starts
const FAT = 4; // m: the most there is of it either side of the middle
const add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const any = () => { const u = rnd() * 2 - 1; const a = rnd() * 6.283; const q = Math.sqrt(1 - u * u); return [q * Math.cos(a), u, q * Math.sin(a)]; };
const solids = [...J.B.filter((b) => b.m !== 'cap').map((b) => [b.x0, b.x1, b.y0, b.y1, b.z0, b.z1]), ...parts, [-12, -4.5, -30, 26, 12, 20], [J.HUB.x - J.HUB.r, J.HUB.x + J.HUB.r, J.HUB.y0 - 6, J.HUB.y1 + 4, J.HUB.z - J.HUB.r, J.HUB.z + J.HUB.r], ...J.CYL.map((c) => [c.x - c.r, c.x + c.r, c.y0, c.y1, c.z - c.r, c.z + c.r]), [J.MACH.at[0] - 11, J.MACH.at[0] + 11, J.MACH.at[1] - 11, J.MACH.at[1] + 11, J.MACH.at[2] + 8, J.MACH.at[2] + 114]];
const hits = (p, r) => solids.some((b) => p[0] > b[0] - r && p[0] < b[1] + r && p[1] > b[2] - r && p[1] < b[3] + r && p[2] > b[4] - r && p[2] < b[5] + r);
// (all of it, and whoever's hanging off it)
const clear = (p) => [[0, 0, 0], [FAT, 0, 0], [-FAT, 0, 0], [0, 0, FAT], [0, 0, -FAT], [0, -FAT, 0]].every((o) => safe(p[0] + o[0], p[1] + o[1], p[2] + o[2]));

// how much of the way from your eyes to there's got something in it
const block = (a, b) => solids.some(([x0, x1, y0, y1, z0, z1]) => {
  let [t0, t1] = [0, 1];
  for (const [i, lo, hi] of [[0, x0, x1], [1, y0, y1], [2, z0, z1]]) {
    const d = b[i] - a[i];
    if (Math.abs(d) < 1e-6) { if (a[i] < lo || a[i] > hi) return false; continue; }
    const [u, v] = [(lo - a[i]) / d, (hi - a[i]) / d];
    (t0 = Math.max(t0, Math.min(u, v))), (t1 = Math.min(t1, Math.max(u, v)));
  }
  return t1 - t0 > 0.004;
});
// (and how far it is from where you'd be looking: along the way you're going, and not over your head. In m, to go with how near it is)
const aside = (eye, p, go) => { const d = unit(add(p, eye, -1)); return 22 * Math.max(0, 0.75 - (d[0] * go[0] + d[2] * go[1]) / (Math.hypot(d[0], d[2]) || 1)) + 30 * Math.max(0, Math.abs(d[1]) - 0.42); };

// what there is to fly into
const faces = [];
for (const b of [...J.B.filter((q) => q.m === 'hull' && q.x1 - q.x0 + q.z1 - q.z0 > 9).map((q) => [q.x0, q.x1, q.y0, q.y1, q.z0, q.z1]), ...parts]) {
  const [x0, x1, y0, y1, z0, z1] = b;
  faces.push([[x0, y0, z1], [x1 - x0, 0, 0], [0, y1 - y0, 0], [0, 0, 1]], [[x0, y0, z0], [x1 - x0, 0, 0], [0, y1 - y0, 0], [0, 0, -1]], [[x1, y0, z0], [0, 0, z1 - z0], [0, y1 - y0, 0], [1, 0, 0]], [[x0, y0, z0], [0, 0, z1 - z0], [0, y1 - y0, 0], [-1, 0, 0]], [[x0, y1 + 2, z0], [x1 - x0, 0, 0], [0, 0, z1 - z0], [0, 1, 0]]);
}
const out = [];
// (each place on its own, several at once: node flights.mjs 2/8 does every eighth, from the second)
const [part, of] = (process.argv[2] ?? '').split('/').map(Number);
const spots = [];
const round = (v) => Math.round(v * 10) / 10;
for (let i = 20, last = null; i < line.length; i++) {
  const at = line[i];
  if (last && dist(at, last) < 27) continue;
  last = at;
  spots.push(i);
}
for (const [k, i] of (of ? [...spots.entries()] : []).filter(([k]) => k % of === part)) {
  const at = line[i];
  seed = 7919 * (k + 1);
  const ahead = line[Math.min(line.length - 1, i + 24)];
  const go = (() => { const [x, z] = [ahead[0] - at[0], ahead[2] - at[2]]; const l = Math.hypot(x, z) || 1; return l > 60 ? [0, 0] : [x / l, z / l]; })();
  const eye = [at[0], at[1] + 1.6, at[2]];
  const found = [];
  // (seen from here, or from a bit before or after it. If there's nowhere you'd see it from, it's better than nothing: you'd hear it)
  const eyes = [0, -8, 8, 18].map((o) => line[Math.max(0, Math.min(line.length - 1, i + o))]).filter((p) => dist(p, at) < 30).map((p) => [p[0], p[1] + 1.6, p[2]]);
  const seen = (p) => { const n = eyes.filter((e) => !block(e, p)).length; return n ? 6 * (eyes.length - n) : 60; };
  const near = faces.filter(([o, u, v]) => dist(add(add(o, u, 0.5), v, 0.5), eye) < 75);
  for (let n = 0; n < 9000 && near.length; n++) {
    const [o, u, v, w] = near[Math.floor(rnd() * near.length)];
    const p = add(add(add(o, u, 0.12 + 0.76 * rnd()), v, 0.12 + 0.76 * rnd()), w, 1.6);
    const d = dist(p, eye);
    if (d > 46 || d < 7 || (seen(p) > 50 && rnd() > 0.12) || !clear(p)) continue;
    const from = unit(add(w, any(), 0.9));
    if (dot(from, w) < 0.35) continue;
    let ok = true;
    let pass = 1e9;
    for (let s = 4; s < FAR && ok; s += 2) { const q = add(p, from, s); ok = !hits(q, 3.4) && clear(q); pass = Math.min(pass, dist(q, eye)); }
    if (ok) found.push({ s: d * 0.9 + pass * 0.6 + aside(eye, p, go) + seen(p), f: [...p, ...from, ...w, 1] });
  }
  // and only past you: over your head, or by your side
  for (let n = 0; n < 3500; n++) {
    const p = add(eye, any(), 9 + 22 * rnd());
    if ((seen(p) > 50 && rnd() > 0.12) || !clear(p) || hits(p, 3.4)) continue;
    const from = unit([rnd() - 0.5, (rnd() - 0.5) * 0.35, rnd() - 0.5]);
    let ok = true;
    for (let s = -106; s < 118 && ok; s += 2) { const q = add(p, from, s); ok = !hits(q, 3.4) && clear(q); }
    if (ok) found.push({ s: dist(p, eye) * 1.4 + aside(eye, p, go) + seen(p), f: [...p, ...from, 0, 1, 0, 0] });
  }
  // the nearest of each, and not all from the same side
  const take = [];
  for (const kind of [1, 0]) {
    const mine = found.filter((o) => o.f[9] === kind).sort((a, b) => a.s - b.s);
    for (const o of mine) if (take.filter((q) => q.f[9] === kind).length < (kind ? 4 : 2) && take.every((q) => dist(q.f, o.f) > 6)) take.push(o);
  }
  if (take.length) out.push({ k, at: at.map(round), fly: take.map((o) => o.f.map((v, k) => (k < 3 ? round(v) : Math.round(v * 1000) / 1000))) });
  console.error(k, at.map((v) => v.toFixed(0)).join(), 'into something:', take.filter((o) => o.f[9]).map((o) => dist(o.f, eye).toFixed(0)).join(' ') || '-', '| past:', take.filter((o) => !o.f[9]).map((o) => dist(o.f, eye).toFixed(0)).join(' ') || '-');
}
if (of) process.stdout.write(JSON.stringify(out));
else {
  const n = Math.max(2, availableParallelism());
  const all = (await Promise.all(Array.from({ length: n }, (_, p) => new Promise((done, bad) => { let s = ''; const c = spawn(process.execPath, [fileURLToPath(import.meta.url), `${p}/${n}`], { stdio: ['ignore', 'pipe', 'inherit'] }); c.stdout.on('data', (d) => (s += d)); c.on('close', (e) => (e ? bad(new Error('one of them went wrong')) : done(JSON.parse(s)))); })))).flat().sort((a, b) => a.k - b.k).map(({ at, fly }) => ({ at, fly }));
  writeFileSync(new URL('../../js/flights.js', import.meta.url), `// Made by scripts/jumps/flights.mjs: don't edit it. at: whereabouts on the way round; fly: [where it hits (or comes nearest), which way it comes from, which way out of the wall, 1 if it hits]\nexport const FLIGHTS = ${JSON.stringify(all)};\n`);
  console.log(all.length, 'places');
}
