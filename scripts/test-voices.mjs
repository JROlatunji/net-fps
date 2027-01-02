// What the dinotanks sound like (audio/dinotanks.bin, made by scripts/dinotanks.py; js/tank-voices.js reads it, js/tank-sound.js plays it), for somebody who can't hear:
// nothing too loud or broken, loops that don't click where they go round, roars that end in silence with a jaw that goes with them, and enough of it left on a phone.
// It can't say whether any of it sounds good. Only somebody listening can.
//   node scripts/test-voices.mjs                 the checks
//   node scripts/test-voices.mjs <url> <folder>  and, through the game's own player in a browser (the repo served at url), what each of the T. rex's takes
//                                                sounds like in use, as .mp3: its roars, its engines on a drive, its tracks and its gun in bursts
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { THROATS, gape, samples, useBank } from '../js/tank-voices.js';
import { THROATS as OLD, run, voice } from '../js/tank-synth.js';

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
// (the seven still waiting for theirs: the old sums, as they were)
for (let i = 1; i < 8; i++) if (!index['roar ' + i]) assert.ok(run(voice(i)).length > 1000, OLD[i].name);
console.log(`The pack: ${Object.keys(index).length} sounds, ${(file.length / 1024).toFixed(0)} KB; nothing clips, no loop clicks, every roar's jaw goes with it OK`);

// --- Listening, through the game's own player (an OfflineAudioContext: faster than it plays) ---
const [url, dir] = process.argv.slice(2);
if (url && dir) {
  mkdirSync(dir, { recursive: true });
  const { chromium } = createRequire(import.meta.url)('playwright');
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM });
  const page = await b.newPage();
  page.on('pageerror', (e) => console.log(e.stack));
  const render = async (rex, what) => {
    await page.goto(`${url}?rex=${rex}`);
    const data = await page.evaluate(async (what) => {
      const { TankSounds } = await import('/js/tank-sound.js'), { loadBank } = await import('/js/tank-voices.js');
      await loadBank();
      const R = 48000, long = { drive: 17, roar: 4.5, gun: 7, tracks: 12 }[what], ctx = new OfflineAudioContext(1, R * long, R), out = ctx.createGain();
      out.connect(ctx.destination);
      const S = new TankSounds(ctx, out, null), at = (t, f) => ctx.suspend(t).then(() => (f(), ctx.resume()));
      if (what === 'roar') at(0.2, () => S.roar(0, 1));
      // (a suspend a moment: each is a round, or a look at whether it's stopped)
      if (what === 'gun') {
        const rounds = [[0.3, 8], [1.6, 18], [3.6, 30]].flatMap(([a, n]) => Array.from({ length: n }, (_, i) => Math.round((a + i / 15) * 375) / 375));
        for (let q = 0.05 * 375; q < (long - 0.2) * 375; q += 5) { const t = Math.round(q) / 375, fire = rounds.some((r) => Math.abs(r - t) < 0.006); at(t, () => (fire && S.once('chain', 0.62, 1, 0, 0, 0, undefined, 0), S.step())); }
      }
      if (what === 'drive' || what === 'tracks') {
        // drive: ticking over; foot down, up through the gears; flat out; off it, coasting down. (As hog.js has it: 31 m/s flat out, 13 m/s² pulling away, 3.2 coasting)
        // tracks: the engine turned off, going between 2 and 14 m/s
        const m = S.engine(0), dt = 1 / 60;
        let v = 0;
        for (let t = 0.02; t < long - 0.5; t += dt) {
          const push = what === 'tracks' ? 0.6 : t < 2.5 ? 0 : t < 11 ? 1 : 0, top = 8 + 6 * Math.sin(t * 0.6);
          v = what === 'tracks' ? v + (top - v) * dt : push ? v + Math.max(0, 13 * (1 - v / 31) * dt) : Math.max(0, v - 3.2 * dt);
          const speed = v;
          at(t, () => m.set({ dt, speed, most: 31, push, air: false, drift: 0, brake: false, spin: 0, level: 1, hush: what === 'tracks' ? 'engine' : null }));
        }
      }
      const buf = await ctx.startRendering();
      return Array.from(buf.getChannelData(0), (v) => Math.round(Math.max(-1, Math.min(1, v)) * 32767));
    }, what);
    const pcm = Buffer.alloc(data.length * 2);
    data.forEach((v, i) => pcm.writeInt16LE(v, i * 2));
    return pcm;
  };
  const mp3 = (name, pcm) => execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 's16le', '-ar', '48000', '-ac', '1', '-i', '-', '-b:a', '160k', `${dir}/${name}.mp3`], { input: pcm });
  for (const [i, v] of ['a', 'b', 'c'].entries()) {
    const A = 'ABC'[i];
    mp3(`t-rex-roar-${A}`, await render(`${v}aaa`, 'roar'));
    mp3(`t-rex-engine-${A}`, await render(`a${v}aa`, 'drive'));
    mp3(`t-rex-tracks-${A}`, await render(`aa${v}a`, 'tracks'));
    mp3(`t-rex-chaingun-${A}`, await render(`aaa${v}`, 'gun'));
  }
  await b.close();
  console.log('Written to', dir);
}
