#!/usr/bin/env node
// From level 3's opening into the airlock, and from there into your own eyes (js/homeward.js), as it really runs: no black, no cut, and either side of the glass is the same place.
//   node scripts/test-homeward.mjs     BUILT=1: dist/ is already built
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';
import { LOCK, OPEN } from '../js/level3.js';

let bad = 0;
const check = (name, ok, detail = '') => {
  if (!ok) bad++;
  console.log(`${ok ? 'ok ' : 'BAD'} ${name}${detail ? `  (${detail})` : ''}`);
};
const { chromium, devices } = createRequire(import.meta.url)('playwright');
if (!process.env.BUILT) execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs')], { stdio: 'ignore' });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm' };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = normalize(join(out, path.endsWith('/') ? `${path}index.html` : path));
  if (!file.startsWith(out) || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
await Promise.all([['a laptop', { viewport: { width: 640, height: 360 } }], ['a phone, upright', devices['iPhone 13']]].map(async ([name, context]) => {
  const page = await (await browser.newContext({ ...context, deviceScaleFactor: 1 })).newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(`http://127.0.0.1:${server.address().port}/?level=3`);
  await page.waitForFunction(() => window.__game?.stats.frames > 5, null, { timeout: 60000 });
  await page.evaluate(() => window.__game.startSolo({ map: -3, char: 'dj' }));
  // every frame of it, from one time to another: where the camera was, and what was over it
  const watch = (stage, from, till) => page.evaluate(([stage, from, till]) => new Promise((done) => {
    const g = window.__game;
    const frames = [];
    const by = performance.now() + 25000;
    if (g.net.world.dir.stage === stage) g.net.world.dir.t = from;
    (function look() {
      g.active = true;
      const { cover } = g.scenery;
      const d = g.net.world.dir;
      const q = g.camera.quaternion;
      frames.push({ st: g.director?.st, t: d.t, film: g.scenery.leaps.lockT ?? g.scenery.T, p: g.camera.position.toArray(), q: [q.x, q.y, q.z, q.w], fov: g.camera.fov, on: cover.visible ? cover.material.opacity : 0, c: cover.material.color.getHex() });
      (d.stage === 'leaps' && d.t > till) || performance.now() > by ? done(frames.slice(2)) : requestAnimationFrame(look);
    })();
  }), [stage, from, till]);
  const a = await watch('space', OPEN.home + 0.6, 1.2);
  const [n] = [a.findIndex((f) => f.st === 'leaps')];
  check(`${name}: it goes straight on into the airlock`, n > 5 && a.length > n + 3, `${n} frames, and ${a.length - n}`);
  check(`${name}: with nothing black in between`, a.every((f) => f.on < 0.05 || f.c !== 0));
  // (the glass, from one side and from the other. The opening's at half the size: homeward.js)
  const [x, y, z] = a[n - 1].p;
  const glass = [3.4 + (x - 3.4) * 2, 1.95 + (y - 4000 + 3.2) * 2, 20 + (z - 13.5) * 2];
  const far = Math.hypot(...glass.map((v, i) => v - a[n].p[i]));
  const turn = (f, h) => (2 * Math.acos(Math.min(1, Math.abs(f.q.reduce((s, v, i) => s + v * h.q[i], 0)))) * 180) / Math.PI;
  check(`${name}: in at the window you came to, looking the same way`, far < 1.6 && turn(a[n - 1], a[n]) < 9 && Math.abs(a[n - 1].fov - a[n].fov) < 1, `${far.toFixed(2)} m, ${turn(a[n - 1], a[n]).toFixed(1)} degrees`);
  const b = await watch('leaps', LOCK.hall - 1.4, LOCK.hall + 0.9);
  check(`${name}: and into your own eyes, with nothing over them`, b.every((f) => f.on < 0.02));
  const jump = b.slice(1).reduce((m, f, i) => { const s = Math.max(1 / 30, f.t - b[i].t); return f.t < b[i].t ? m : [Math.max(m[0], Math.hypot(...f.p.map((v, k) => v - b[i].p[k])) / s), Math.max(m[1], turn(f, b[i]) / s)]; }, [0, 0]);
  check(`${name}: in one move`, jump[0] < 6 && jump[1] < 120, `${jump[0].toFixed(1)} m/s, ${jump[1].toFixed(0)} degrees/s at most, ${b.length} frames`);
  check(`${name}: no errors`, !errors.length, errors.slice(0, 2).join(' | '));
}));
await browser.close();
server.close();
console.log(bad ? `${bad} BAD` : 'all ok');
process.exit(bad ? 1 : 0);
