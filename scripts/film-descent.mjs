#!/usr/bin/env node
// Level 4's way down (js/descent.js), and the Beehive after it (js/beehiveview.js), out of the real game: node scripts/film-descent.mjs <folder> [fps, or a list of seconds]
// BUILT=1: dist/ is already built. W, H. HIVE=1: stills in the Beehive instead, s into the fight (and OPEN=1: with the doors open)
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';
import { DOWN } from '../js/beehiveplan.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const [dir = 'film', how = '2'] = process.argv.slice(2);
const { W = 960, H = 540, HIVE = '', OPEN = '' } = process.env;
mkdirSync(dir, { recursive: true });
if (!process.env.BUILT) execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs')], { stdio: 'ignore' });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm' };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = normalize(join(out, path.endsWith('/') ? `${path}index.html` : path));
  if (!file.startsWith(out) || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const errors = new Set();
const list = how.includes(',') || Number(how) < 1 ? how.split(',').map(Number) : null;
const times = list ?? Array.from({ length: Math.floor(DOWN.end * Number(how)) }, (_, i) => i / Number(how));
const page = await (await browser.newContext({ viewport: { width: Number(W), height: Number(H) } })).newPage();
page.on('pageerror', (e) => errors.add(String(e.stack ?? e)));
page.on('console', (m) => (m.type() === 'error' || /shader|THREE/i.test(m.text())) && !/404/.test(m.text()) && errors.add(m.text().slice(0, 1500)));
await page.goto(`http://127.0.0.1:${server.address().port}/?level=4&cp=${HIVE ? 29 : 28}`);
await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 90000 });
await page.evaluate(() => document.querySelector('[data-action="solo"]').click());
await page.waitForFunction((hive) => window.__game.net?.world?.dir?.stage === (hive ? 'beehive' : 'descent'), Boolean(HIVE), { timeout: 90000 });
await page.evaluate(() => {
  const g = window.__game;
  g.renderer.setAnimationLoop(null);
  g.net.world.players.get(g.net.myId).c.invincible = true;
  document.head.append(Object.assign(document.createElement('style'), { textContent: '.playtest-skip,#touch,[id*=skip]{display:none!important}' }));
  for (let i = 0; i < 3; i++) (g.time += 1 / 60), g.updatePlay(1 / 60);
});
for (const [i, T] of times.entries()) {
  await page.evaluate(([T, hive, open]) => {
    const g = window.__game, w = g.net.world, d = w.dir;
    if (hive) {
      if (open && d.bh && !d.bh.open) (d.bh.open = 0.1), (w.gates.hiveDoor = 0);
      const me = w.players.get(g.net.myId);
      // (round the room, and out of the doors)
      const a = T * 0.6;
      if (T < 90) Object.assign(me.m, { x: Math.sin(a) * 6, z: open ? -12 : Math.cos(a) * 6 - 2 });
      g.yaw = open ? 0 : a + Math.PI; g.pitch = 0.05;
      for (let k = 0; k < 40; k++) (g.time += 1 / 60), g.updatePlay(1 / 60);
    } else {
      d.t = T, (g.scenery.descent.T = undefined); // (its own clock lags the host's a bit: not here)
      for (let k = 0; k < 2; k++) (g.time += 1 / 60), g.updatePlay(1 / 60), (d.t = T + (k + 1) / 60);
    }
    g.render();
  }, [T, Boolean(HIVE), Boolean(OPEN)]);
  writeFileSync(join(dir, `${HIVE ? 'hive' : 'down'}-${String(i).padStart(4, '0')}.png`), await page.screenshot());
}
await browser.close();
server.close();
for (const e of errors) console.log('ERROR', e);
process.exit(errors.size ? 1 : 0);
