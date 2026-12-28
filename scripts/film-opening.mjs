#!/usr/bin/env node
// Level 3's opening scene (js/opening.js), frame by frame in a browser: pictures, or a film of it to look at.
//   node scripts/film-opening.mjs <folder> [fps, or a list of seconds]    BUILT=1: dist/ is already built. BOTS=3: that many with you. TALL=1: a phone held upright.
//   AMBUSH=1: the one between the jumps and the last fight (js/ambushview.js)
//   NEAR=1: the one between the jumps and the fights instead (js/nearly.js)
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';
import { A } from '../js/ambush.js';
import { NEAR, OPEN } from '../js/level3.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const [dir = 'opening', how = '2'] = process.argv.slice(2);
mkdirSync(dir, { recursive: true });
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
const page = await (await browser.newContext({ viewport: process.env.TALL ? { width: 390, height: 844 } : { width: 1280, height: 720 } })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e.stack ?? e)));
page.on('console', (m) => (m.type() === 'error' || /shader|THREE/i.test(m.text())) && errors.push(m.text().slice(0, 600)));
await page.goto(`http://127.0.0.1:${server.address().port}/?level=3`);
await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
await page.evaluate((bots) => {
  const g = window.__game;
  g.startSolo({ map: -3, char: 'groom', name: 'Jamal' });
  const cast = ['maid', 'bestman', 'dj', 'mother', 'caterer', 'photo', 'manager'];
  for (let n = 0; n < bots; n++) g.bots.add(cast[n]);
  g.renderer.setAnimationLoop(null);
}, Number(process.env.BOTS ?? 3));
const fps = how.includes(',') ? 0 : Number(how);
const times = fps ? Array.from({ length: Math.floor((process.env.AMBUSH ? A.end : process.env.NEAR ? NEAR.end : OPEN.end) * fps) }, (_, n) => n / fps) : how.split(',').map(Number);
const only = (process.env.PART ?? '0/1').split('/').map(Number); // (PART=2/4: the third quarter of it, for doing several at once)
const from = Math.floor((times.length * only[0]) / only[1]);
const to = Math.floor((times.length * (only[0] + 1)) / only[1]);
for (let n = from - 1; n < to; n++) {
  const t = times[Math.max(n, from)];
  const shot = await page.evaluate(([t, dt, near]) => {
    const g = window.__game;
    const w = g.net.world;
    w.dir.t = t;
    document.body.classList.remove('menu');

    g.time = t;
    g.scenery.T = undefined;
    for (const o of [g.scenery.nearly, g.scenery.ambush]) if (o) o.T = undefined;
    const view = g.net.entities();
    const d = { ...view['d:0'], t, ...(near ? { st: near } : {}) };
    g.scenery.update(d, dt, t);
    g.updateAir(d, 0.001);
    g.scenery.film(d, dt);
    if (near === 'ambush') g.scenery.update(d, 0.0001, t), g.scenery.film(d, 0); // (what's drawn goes by where the camera is)
    g.render();
    return g.renderer.domElement.toDataURL('image/png');
  }, [t, fps ? 1 / fps : 0.05, process.env.AMBUSH ? 'ambush' : process.env.NEAR ? 'nearly' : '']);
  if (n < from) { await page.waitForTimeout(900); continue; } // (once, for whatever it still has to fetch)
  writeFileSync(join(dir, `${String(n).padStart(5, '0')}.png`), Buffer.from(shot.split(',')[1], 'base64'));
}
for (const e of [...new Set(errors)].slice(0, 8)) console.log('ERR', e);
console.log(`${to - from} pictures, ${errors.length} errors`);
await browser.close();
server.close();
