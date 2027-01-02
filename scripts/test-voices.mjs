// What the dinotanks sound like (audio/dinotanks.bin, made by scripts/dinotanks.py; js/tank-voices.js reads it, js/tank-sound.js plays it), for somebody who can't hear:
// nothing too loud or broken, loops that don't click where they go round, roars that end in silence with a jaw that goes with them, and enough of it left on a phone.
// It can't say whether any of it sounds good. Only somebody listening can.
//   node scripts/test-voices.mjs                 the checks
//   node scripts/test-voices.mjs <url> <folder>  and, through the game's own player in a browser (the repo served at url), what it all sounds like in use,
//                                                as .mp3, in both takes (A and B) where there are two: every roar, all eight one after another, each engine on a drive,
//                                                the gauss cannon and the rockets firing, and the landings and hits
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { NAMES, THROATS, gape, info, samples, useBank } from '../js/tank-voices.js';

const file = readFileSync(new URL('../audio/dinotanks.bin', import.meta.url));
const index = useBank(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
const rms = (p) => Math.sqrt(p.reduce((a, v) => a + v * v, 0) / p.length);
// (over 300 Hz: what a phone's speaker plays)
const phone = (p, r) => { const k = 1 - Math.exp((-2 * Math.PI * 300) / r); let a = 0, b = 0, e = 0; for (const v of p) (a += (v - a) * k), (b += (a - b) * k), (e += (v - b) ** 2); return Math.sqrt(e / p.length); };
for (const [name, e] of Object.entries(index)) {
  e.t.forEach((_, k) => {
    const s = samples(name, k), p = s.pcm.map((v) => v * s.gain);
    let top = 0;
    for (const v of p) assert.ok(Number.isFinite(v), `${name} ${k} has a hole in it`), (top = Math.max(top, Math.abs(v)));
    assert.ok(top < 0.99 && top > 0.08, `${name} ${k}: ${top.toFixed(2)} at its loudest`);
    assert.ok(phone(p, s.rate) > 0.25 * rms(p), `${name} ${k}: too little of it out of a phone`);
    if (s.loop) {
      // (where it goes round: no bigger a step than it takes anywhere else, and the same loudness either side)
      const steps = p.slice(1).map((v, i) => Math.abs(v - p[i])).sort((a, b) => a - b), most = steps[Math.floor(steps.length * 0.999)];
      assert.ok(Math.abs(p[0] - p.at(-1)) <= most, `${name} ${k} clicks when it goes round`);
      const w = Math.floor(s.rate * 0.1), a = rms(p.slice(-w)), b = rms(p.slice(0, w));
      assert.ok(a / b < 2 && b / a < 2, `${name} ${k} jumps in loudness when it goes round: ${(a / b).toFixed(2)}`);
    } else assert.ok(Math.abs(p.at(-1)) < 0.01 && Math.abs(p[0]) < 0.05, `${name} ${k} starts or ends with a click`);
  });
}
// the roars: each one's jaw opens all the way, and it's shut once it's over
for (const [seat, v] of THROATS.entries()) if (index['roar ' + seat]) {
  const m = Array.from({ length: Math.ceil(v.long * 60) }, (_, i) => gape(seat, i / 60));
  assert.ok(Math.max(...m) > 0.95 && gape(seat, v.long + 0.1) === 0 && m[0] < 0.5, `${v.name}'s jaw`);
}
// and no two of the eight alike: how much there is in each of 20 bands as it goes, 0.15 s at a time, as far apart as can be heard
function bands(p, R) {
  const N = 1024, edges = Array.from({ length: 21 }, (_, i) => 40 * (9000 / 40) ** (i / 20)), out = [];
  for (let part = 0; part < 16; part++) {
    const sum = new Float64Array(20), a = Math.floor(part * 0.15 * R), b = Math.min(p.length, a + Math.floor(0.15 * R) + 1);
    for (let s = a; s + N < b; s += N) for (let k = 0; k < 20; k++) { const hz = (edges[k] + edges[k + 1]) / 2, w = (2 * Math.PI * hz) / R, c = 2 * Math.cos(w); let q1 = 0, q2 = 0; for (let i = 0; i < N; i++) { const q = c * q1 - q2 + p[s + i]; (q2 = q1), (q1 = q); } sum[k] += q1 * q1 + q2 * q2 - c * q1 * q2; }
    for (const v of sum) out.push(Math.log10(v + 1e-3));
  }
  const m = out.reduce((a, b) => a + b, 0) / out.length, d = Math.sqrt(out.reduce((a, b) => a + (b - m) ** 2, 0));
  return out.map((v) => (v - m) / d);
}
for (const k of [0, 1]) {
  const shapes = NAMES.map((_, seat) => { const e = info('roar ' + seat), s = samples('roar ' + seat, Math.min(k, e.t.length - 1)); return bands(s.pcm, s.rate); });
  let close = [9];
  for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) { const d = Math.sqrt(shapes[a].reduce((s, v, i) => s + (v - shapes[b][i]) ** 2, 0)); if (d < close[0]) close = [d, NAMES[a], NAMES[b]]; }
  console.log(`take ${k}: the most alike are ${close[1]} and ${close[2]}, ${close[0].toFixed(2)} apart`);
  assert.ok(close[0] > 0.5, `too alike: ${close}`);
}
console.log(`The pack: ${Object.keys(index).length} sounds, ${(file.length / 1024).toFixed(0)} KB; nothing clips, no loop clicks, every roar's jaw goes with it OK`);

// --- Listening, through the game's own player (an OfflineAudioContext: faster than it plays) ---
const [url, dir] = process.argv.slice(2);
if (url && dir) {
  mkdirSync(dir, { recursive: true });
  const { chromium } = createRequire(import.meta.url)('playwright');
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM });
  const page = await b.newPage();
  page.on('pageerror', (e) => console.log(e.stack));
  const render = async (v, what, seat = 0) => {
    await page.goto(`${url}?v=${v}`);
    const data = await page.evaluate(async ([what, seat]) => {
      const { TankSounds } = await import('/js/tank-sound.js'), { loadBank } = await import('/js/tank-voices.js');
      await loadBank();
      const R = 48000, long = { drive: 17, roar: 4.5, gun: 8, hits: 9 }[what], ctx = new OfflineAudioContext(1, R * long, R), out = ctx.createGain();
      out.connect(ctx.destination);
      const S = new TankSounds(ctx, out, null), at = (t, f) => ctx.suspend(t).then(() => (f(), ctx.resume()));
      if (what === 'roar') at(0.05, () => S.roar(seat, 1));
      // (a suspend a moment: each is a round, or a look at whether it's stopped)
      if (what === 'gun') {
        const rounds = [[0.3, 8], [1.6, 18], [3.6, 30]].flatMap(([a, n]) => Array.from({ length: n }, (_, i) => Math.round((a + i / 15) * 375) / 375));
        const kind = ['chain', 'gauss', 'rocket', 'chain', 'rocket', 'gauss', 'chain', 'rocket'][seat];
        // chaingun: three bursts; gauss: three shots, each with its charge back up and the hit; rockets: six, a quarter of a second apart, and where they land, twice
        const plan = kind === 'chain' ? rounds.map((t) => [t, 'chain']) : kind === 'gauss' ? [0.3, 2.8, 5.3].flatMap((t) => [[t, 'gauss'], [t + 0.25, 'boom'], [t + 1.6, 'charge']]) : [0.3, 4].flatMap((t) => Array.from({ length: 6 }, (_, i) => [[t + i * 0.24, 'rocket'], [t + 0.9 + i * 0.24, 'boom']]).flat());
        for (let q = 0.05 * 375; q < (long - 0.2) * 375; q += 5) { const t = Math.round(q) / 375, now = plan.filter(([p]) => Math.abs(p - t) < 0.0068); at(t, () => { for (const [, n] of now) S.once(n, n === 'boom' ? (kind === 'gauss' ? 0.45 : 0.9) : n === 'charge' ? 0.55 : { chain: 0.62, gauss: 1, rocket: 0.85 }[kind], n === 'boom' && kind === 'gauss' ? 1.7 : 1, 0, 0, 0, undefined, seat); S.step(); }); }
      }
      // hits: three hard landings, getting harder; rounds hitting a target; the target breaking
      if (what === 'hits') for (const [t, n, l, r] of [[0.2, 'land', 0.5, 1.15], [2.0, 'land', 0.8, 1.05], [3.8, 'land', 1.1, 0.9], [5.6, 'ping', 0.55, 1], [5.9, 'ping', 0.55, 1], [6.2, 'ping', 0.55, 1], [6.6, 'smash', 0.9, 1]]) at(t, () => S.once(n, l, r, 0, 0));
      if (what === 'drive') {
        // drive: ticking over; foot down, up through the gears; flat out; off it, coasting down. (As hog.js has it: 31 m/s flat out, 13 m/s² pulling away, 3.2 coasting)
        const m = S.engine(seat), dt = 1 / 60;
        let v = 0;
        for (let t = 0.02; t < long - 0.5; t += dt) {
          const push = t < 2.5 ? 0 : t < 11 ? 1 : 0;
          v = push ? v + Math.max(0, 13 * (1 - v / 31) * dt) : Math.max(0, v - 3.2 * dt);
          const speed = v;
          at(t, () => m.set({ dt, speed, most: 31, push, air: false, drift: 0, brake: false, spin: 0, level: 1 }));
        }
      }
      const buf = await ctx.startRendering();
      return Array.from(buf.getChannelData(0), (v) => Math.round(Math.max(-1, Math.min(1, v)) * 32767));
    }, [what, seat]);
    const pcm = Buffer.alloc(data.length * 2);
    data.forEach((v, i) => pcm.writeInt16LE(v, i * 2));
    return pcm;
  };
  const mp3 = (name, pcm) => execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 's16le', '-ar', '48000', '-ac', '1', '-i', '-', '-b:a', '160k', `${dir}/${name}.mp3`], { input: pcm });
  const silence = (s) => Buffer.alloc(Math.round(48000 * s) * 2);
  for (const v of ['a', 'b']) {
    const all = [];
    for (let seat = 0; seat < 8; seat++) {
      const r = await render(v, 'roar', seat);
      if (seat) mp3(`${seat}-${NAMES[seat]}-roar-${v.toUpperCase()}`, r);
      all.push(r, silence(0.5));
    }
    mp3(`all-eight-roars-${v.toUpperCase()}`, Buffer.concat(all));
    for (const [what, seat, name] of [['gun', 1, 'gauss-cannon'], ['gun', 2, 'rockets'], ['hits', 0, 'landings-and-hits']]) mp3(`${name}-${v.toUpperCase()}`, await render(v, what, seat));
  }
  for (let seat = 1; seat < 8; seat++) mp3(`${seat}-${NAMES[seat]}-engine`, await render('a', 'drive', seat));
  await b.close();
  console.log('Written to', dir);
}
