#!/usr/bin/env node
// Pictures of level 3's jumps, from inside the game, each from where you'd be stood: node scripts/stills-leaps.mjs <folder> [looks, 1,2,3] [places, by name]    BUILT=1: dist/ is already built. TALL=1: a phone held upright
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
// [where your eyes are, what you're looking at, the clock everything moves by, s since the bang]
const PLACES = {
  leap: [[6.1, -19.4, -113.1], [-2.2, -27.5, -130.5], 3, -1],
  machine: [[149.2, -32.8, -177.2], [149.6, -36.6, -160], 3.2, -1],
  bang: [[6.1, -42.4, -167.6], [6.6, -43.2, -186], 3, 0.85],
};
const [dir = 'stills', looks = '1,2,3', names = Object.keys(PLACES).join()] = process.argv.slice(2);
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
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const errors = [];
for (const look of looks.split(',')) {
  const page = await (await browser.newContext({ viewport: process.env.TALL ? { width: 390, height: 844 } : { width: 1280, height: 720 } })).newPage();
  page.on('pageerror', (e) => errors.push(String(e.stack ?? e)));
  page.on('console', (m) => (m.type() === 'error' || /shader|THREE/i.test(m.text())) && errors.push(m.text().slice(0, 1500)));
  await page.goto(`http://127.0.0.1:${server.address().port}/?level=3&cp=24&look=${look}`);
  await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
  await page.evaluate(() => {
    const g = window.__game;
    g.startSolo({ map: -3, startCp: 24, char: 'groom', name: 'Jamal' });
    g.renderer.setAnimationLoop(null);
  });
  for (const name of names.split(',')) {
    const [eye, to, T, bang] = PLACES[name];
    const [shot, calls] = await page.evaluate(([eye, to, T, bang]) => {
      const g = window.__game;
      document.body.classList.remove('menu');
      const view = g.net.entities();
      const d = { ...view['d:0'], t: T, lp: { ...view['d:0'].lp, T } };
      g.leaper = null;
      g.time = 5 + T;
      g.camera.position.set(...eye), g.camera.lookAt(...to), g.camera.updateMatrixWorld();
      const L = g.scenery.leaps;
      (L.T = undefined), (L.bangAt = bang);
      for (let n = 0; n < 2; n++) g.scenery.update(d, 0, 5 + T);
      g.updateAir(d, 9);
      g.explore = true; // (nothing in your hands)
      g.render();
      g.explore = false;
      g.renderer.info.autoReset = false;
      g.renderer.info.reset(), g.renderer.render(g.scene, g.camera);
      const calls = [g.renderer.info.render.calls, g.renderer.info.render.triangles];
      g.explore = true, g.render(), (g.explore = false);
      return [g.renderer.domElement.toDataURL('image/png'), calls];
    }, [eye, to, T, bang]);
    writeFileSync(join(dir, `${look}-${name}.png`), Buffer.from(shot.split(',')[1], 'base64'));
    console.log(look, name, calls.join(' draws, '), 'triangles');
  }
  await page.close();
}
for (const e of [...new Set(errors)].slice(0, 6)) console.log('ERR', e);
await browser.close();
server.close();
