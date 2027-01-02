// What the dinotanks sound like (js/tank-voices.js), for somebody who can't hear: nothing too loud or broken, loops with no click in them, and eight roars nobody could mix up.
// node scripts/test-voices.mjs [folder: every sound as a .wav]
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { RATE, SHOTS, THROATS, belts, gape, motor, run, skid, voice, whirr } from '../js/tank-voices.js';
const dir = process.argv[2];
if (dir) mkdirSync(dir, { recursive: true });
const wav = (name, pcm) => { if (!dir) return; const b = Buffer.alloc(44 + pcm.length * 2); b.write('RIFF', 0), b.writeUInt32LE(36 + pcm.length * 2, 4), b.write('WAVEfmt ', 8), b.writeUInt32LE(16, 16), b.writeUInt16LE(1, 20), b.writeUInt16LE(1, 22), b.writeUInt32LE(RATE, 24), b.writeUInt32LE(RATE * 2, 28), b.writeUInt16LE(2, 32), b.writeUInt16LE(16, 34), b.write('data', 36), b.writeUInt32LE(pcm.length * 2, 40); pcm.forEach((v, i) => b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32767), 44 + i * 2)); writeFileSync(`${dir}/${name}.wav`, b); };
const rms = (p) => Math.sqrt(p.reduce((a, v) => a + v * v, 0) / p.length);
// how much there is in each of 20 bands, ear-wise, as it goes, 0.15 s at a time
function shape(p) {
  const N = 1024, edges = Array.from({ length: 21 }, (_, i) => 40 * (9000 / 40) ** (i / 20)), out = [];
  for (let part = 0; part < 20; part++) {
    const sum = new Float64Array(20), a = Math.floor(part * 0.15 * RATE), b = Math.min(p.length, a + Math.floor(0.15 * RATE) + 1);
    for (let s = a; s + N < b; s += N) for (let k = 0; k < 20; k++) for (const f of [0.25, 0.75]) { const hz = edges[k] + (edges[k + 1] - edges[k]) * f, w = (2 * Math.PI * hz) / RATE, c = 2 * Math.cos(w); let q1 = 0, q2 = 0; for (let i = 0; i < N; i++) { const q = c * q1 - q2 + p[s + i] * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / N)); (q2 = q1), (q1 = q); } sum[k] += q1 * q1 + q2 * q2 - c * q1 * q2; }
    for (const v of sum) out.push(Math.log10(v + 1e-3));
  }
  const m = out.reduce((a, b) => a + b, 0) / out.length, d = Math.sqrt(out.reduce((a, b) => a + (b - m) ** 2, 0));
  return out.map((v) => (v - m) / d);
}
const check = (name, p) => { let top = 0; for (const v of p) assert.ok(Number.isFinite(v), name + ' has a hole in it'), (top = Math.max(top, Math.abs(v))); assert.ok(top <= 1 && top > 0.15, `${name}: ${top.toFixed(2)} at its loudest`); wav(name, p); return p; };
// (what a phone would play of it: what's over about 250 Hz)
const small = (p) => { let a = 0, b = 0, e = 0; const k = 1 - Math.exp((-2 * Math.PI * 250) / RATE); for (const v of p) (a += (v - a) * k), (b += (v - a - b) * k), (e += (v - a - b) ** 2); return Math.sqrt(e / p.length); };
const t0 = performance.now();
const roars = THROATS.map((v, i) => check(`roar-${i}-${v.name}`, run(voice(i))));
const took = (performance.now() - t0) / 8;
roars.forEach((p, i) => { const loud = rms(p.slice(0, Math.floor(THROATS[i].long * RATE))); assert.ok(loud > 0.1 && loud < 0.27, `${THROATS[i].name} as loud as the rest: ${loud.toFixed(2)}`), assert.ok(small(p) > 0.055, `${THROATS[i].name}, out of a phone: ${small(p).toFixed(3)}`); assert.ok(Math.abs(p.at(-1)) < 0.01 && gape(i, THROATS[i].long) === 0 && Math.max(...Array.from({ length: 60 }, (_, k) => gape(i, k / 20))) > 0.95); });
const shapes = roars.map(shape);
let close = [1e9];
for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) { const d = Math.sqrt(shapes[a].reduce((s, v, i) => s + (v - shapes[b][i]) ** 2, 0)); if (d < close[0]) close = [d, THROATS[a].name, THROATS[b].name]; }
assert.ok(close[0] > 0.5, `too alike: ${close}`);
const loop = (name, p) => { check(name, p); let most = 0; for (let i = 1; i < p.length; i++) most = Math.max(most, Math.abs(p[i] - p[i - 1])); assert.ok(Math.abs(p[0] - p.at(-1)) <= most * 1.01, name + ' clicks when it goes round'); };
for (let i = 0; i < 8; i++) for (const k of [0, 1]) { const q = small(run(motor(i, k)).pcm); assert.ok(q > 0.06, `engine ${i} ${k}, out of a phone: ${q.toFixed(3)}`); }
for (let i = 0; i < 8; i++) loop(`engine-${i}-idle`, run(motor(i, 0)).pcm), loop(`engine-${i}-high`, run(motor(i, 1)).pcm);
loop('belts', run(belts())), loop('skid', run(skid())), loop('whirr', run(whirr()));
for (const [n, make] of Object.entries(SHOTS)) check('shot-' + n, make());
console.log(`Eight roars, ${took.toFixed(0)} ms each to make; the most alike are ${close[1]} and ${close[2]}, ${close[0].toFixed(2)} apart. Engines, belts, skids and guns OK`);
