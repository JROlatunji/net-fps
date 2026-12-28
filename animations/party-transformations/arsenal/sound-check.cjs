// Replay the preview input timelines in Chromium. Draws are skipped, but the real
// gameplay events, timing, volume controls and final stereo mix run unmodified.
// Pass an output directory to save interleaved 48 kHz float32 stereo for muxing.
const { chromium } = require('playwright');
const fs = require('node:fs'),
  path = require('node:path');
const out = process.argv[2] && path.resolve(process.argv[2]);
process.chdir(__dirname);
const demos = {
  Combat: [[0, 152]],
  Reload: [
    [0, 70],
    [7, 80],
    [10, 74],
  ],
  Eye: [[0, 90]],
  Weapons: Array.from({ length: 14 }, (_, i) => [i, 36]),
};
async function run() {
  const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
  try {
    const code = require('esbuild').buildSync({
      stdin: {
        contents: fs.readFileSync('lab.js', 'utf8').replace('R.render(scene, cam);', ''),
        resolveDir: process.cwd(),
      },
      bundle: true,
      loader: { '.bin': 'binary' },
      write: false,
    }).outputFiles[0].text;
    for (const [name, parts] of Object.entries(demos)) {
      const p = await browser.newPage({ viewport: { width: 800, height: 601 } });
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      await p.setContent(fs.readFileSync('layout.html', 'utf8'));
      await p.evaluate((parts) => {
        window.requestAnimationFrame = (cb) => (window.tick = cb);
        const frames = parts.reduce((s, [, n]) => s + n, 0);
        window.off = new OfflineAudioContext(2, frames * 2000, 48000);
        window.clock = 0;
        // Schedule every event on the exact video frame, independently of GPU speed.
        window.AudioContext = function () {
          return new Proxy(off, {
            get(target, key) {
              if (key === 'currentTime') return window.clock;
              if (key === 'state') return 'running'; // Offline rendering starts after scheduling.
              const v = target[key];
              return typeof v === 'function' ? v.bind(target) : v;
            },
          });
        };
      }, parts);
      await p.addScriptTag({ content: 'const portraits=Array(14).fill("");' + code });
      const results = await p.evaluate(
        async ({ name, parts }) => {
          const key = (code, down) =>
            window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }));
          const q = (s) => document.querySelector(s),
            start = performance.now();
          let count = 0;
          for (const [i, num] of parts)
            for (let j = 0; j < num; j++) {
              window.clock = count++ / 24;
              if (!j) {
                q(name === 'Weapons' ? '#inspect' : '#range').click();
                document.querySelectorAll('nav button')[i].click();
              }
              if (name === 'Combat') {
                if (j === 4) key('KeyD', true);
                if (j === 12 || j === 114) key('Space', true);
                if (j === 22) key('KeyD', false);
                if (j === 26) key('KeyE', true);
                if (j === 36 || j === 139) key('Space', false);
                if (j === 37) key('KeyE', false);
                if (j === 38) key('KeyA', true);
                if (j === 53) key('KeyA', false);
                if ([44, 66, 88].includes(j)) {
                  key('KeyF', true);
                  key('KeyF', false);
                }
                if (j === 106) key('KeyW', true);
                if (j === 118) key('KeyW', false);
                if (j === 129) {
                  key('KeyQ', true);
                  key('KeyQ', false);
                }
              } else if (name === 'Reload') {
                if (j === 4 || j === num - 7) {
                  key('Space', true);
                  key('Space', false);
                }
                if (j === 11) q('#reload').click();
              } else if (name === 'Eye') {
                if (j === 3) key('KeyE', true);
                if (j === 16 || j === 21) {
                  key('Space', true);
                  key('Space', false);
                }
                if (j === 67) key('KeyE', false);
              } else {
                if (j === 4) key('Space', true);
                if (j === 22) key('Space', false);
              }
              tick(start + clock * 1000);
            }
          const audio = await off.startRendering();
          const l = audio.getChannelData(0),
            r = audio.getChannelData(1);
          let square = 0,
            peak = 0,
            width = 0;
          const samples = (window.samples = new Float32Array(l.length * 2));
          for (let j = 0; j < l.length; j++) {
            samples[j * 2] = l[j];
            samples[j * 2 + 1] = r[j];
            peak = Math.max(peak, Math.abs(l[j]), Math.abs(r[j]));
            square += l[j] ** 2 + r[j] ** 2;
            width += Math.abs(l[j] - r[j]);
          }
          if (name === 'Weapons')
            for (let i = 0; i < 14; i++) {
              const section = l.subarray(i * 72000 + 8000, i * 72000 + 44000);
              if (!section.some((x) => Math.abs(x) > 0.04)) throw Error('Silent weapon ' + i);
            }
          if (!(peak < 0.99 && peak > 0.05 && width > 1))
            throw Error('Invalid peak or stereo output ' + peak + ' ' + width);
          return {
            peak: peak.toFixed(3),
            rmsDB: (10 * Math.log10(square / samples.length)).toFixed(1),
            bytes: samples.byteLength,
          };
        },
        { name, parts },
      );
      if (errors.length) throw Error(errors.join('\n'));
      console.log(name, results);
      if (out) {
        fs.mkdirSync(out, { recursive: true });
        const chunks = [];
        for (let j = 0; j < results.bytes; j += 262144) {
          const base64 = await p.evaluate((j) => {
            const b = new Uint8Array(samples.buffer).subarray(j, j + 262144);
            let str = '';
            for (let k = 0; k < b.length; k += 16384) str += String.fromCharCode(...b.subarray(k, k + 16384));
            return btoa(str);
          }, j);
          chunks.push(Buffer.from(base64, 'base64'));
        }
        fs.writeFileSync(path.join(out, name + '.raw'), Buffer.concat(chunks));
      }
      await p.close();
    }
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
