#!/usr/bin/env node
// Pictures of level 3's jumps, from inside the game, each from where you'd be stood: node scripts/stills-leaps.mjs <folder> [places, by name]    BUILT=1: dist/ is already built. TALL=1: a phone held upright
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
// [where your eyes are, what you're looking at, the clock everything moves by, s since the bang]
const PLACES = {
  // (in the airlock, before: the camera's its own. The last one's how far into it: level3.js LOCK)
  lock1: [[0, 1.6, 2], [0, 1.4, 8], 1, -1, 0, 1],
  lock2: [[0, 1.6, 2], [0, 1.4, 8], 7, -1, 0, 7],
  lock4: [[0, 1.6, 2], [0, 1.4, 8], 13.6, -1, 0, 13.6],
  lock6: [[0, 1.6, 17.2], [0, 1.2, -6], 19.6, -1, 0, 19.6],
  lock7: [[0, 1.6, 17.2], [0, 1.2, -6], 21.2, -1, 0, 21.2],
  pit: [[-0.6, 1.6, 15.2], [0.2, -0.4, 4], 40, -1],
  out: [[0.4, 1.6, 2.4], [0, 1.4, -6], 40, -1],
  back: [[0.3, 1.5, -5.6], [0, 1.6, 0], 40, -1],
  tear2: [[-7.3, -7.4, -44.4], [-7.9, -7.9, -50], 40, -1],
  tear4: [[-7.4, -44.4, -196.6], [0, -44.9, -195.6], 40, -1],
  tear7: [[149.9, -51.6, 8], [149.5, -52.2, 14], 40, -1],
  tear11: [[338, -84, -99], [344, -86.8, -98.2], 40, -1],
  tear4b: [[-8.6, -43.6, -199.4], [-3.6, -45, -195.4], 40, -1],
  tear2b: [[-6, -7.4, -45.6], [-8, -7.9, -48], 40, -1],
  tear2out: [[-7.4, -7.4, -63.6], [-7.9, -7.9, -59], 40, -1],
  tear6: [[142.6, -32.8, -200.6], [147, -33.6, -200], 40, -1],
  tear8: [[149, -52.4, 30.4], [149.6, -52.4, 24], 40, -1],
  tear10: [[281.8, -35.6, -109.4], [277, -36.2, -111], 40, -1],
  rocket: [[3.7, 0.8, -24], [-3, 1, 3], 3, -1],
  hall: [[3.6, 0.8, -20], [-7.6, -8, -42], 3, -1],
  leap: [[6.1, -19.4, -113.1], [-2.2, -27.5, -130.5], 3, -1],
  machine: [[149.2, -32.8, -177.2], [149.6, -36.6, -160], 3.2, -1],
  checkpoint: [[3.5, 0.5, -16.6], [3.8, -0.3, -19], 3, -1, 1],
  narrow: [[23.6, -44.4, -195.6], [27.4, -45.4, -195.5], 3, -1, 3],
  start: [[0, 1.6, 2], [0, 1.4, -8], 3, -1],
  behind: [[0, 1.6, -1], [0, 1.2, 9], 3, -1],
  corridor: [[-7.8, -7.4, -43], [-7.8, -7.8, -60], 3, -1],
  blocks: [[-7.8, -7.4, -61.5], [-6, -8.4, -78], 3.4, -1],
  squeeze: [[-3, -44.4, -195.6], [20, -44.8, -196], 3.2, -1],
  lift: [[89.6, -45.4, -211.6], [104, -44, -200], 3, -1],
  shafts: [[149, -42, -85], [149.5, -40, -40], 3, -1],
  tiny: [[146, -41.2, -14.6], [149.6, -52, 12], 3, -1],
  portals: [[149.5, -53, 41], [149.5, -54, 62], 3, -1],
  garden: [[243, -30.4, -120], [262, -31, -114], 3, -1],
  faith: [[311.6, -35.4, -110], [344, -86, -98], 3, -1],
  staging: [[350, -86.4, -100], [368, -86.8, -98], 3, -1],
  den: [[230, -30.4, 60], [235, -31, 60], 3, -1],
  bang: [[6.1, -42.4, -167.6], [6.6, -43.2, -186], 3, 0.85],
};
const [dir = 'stills', names = Object.keys(PLACES).join()] = process.argv.slice(2);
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
{
  const page = await (await browser.newContext({ viewport: process.env.TALL ? { width: 390, height: 844 } : { width: 1280, height: 720 } })).newPage();
  page.on('response', (r) => r.status() === 404 && errors.push('missing: ' + new URL(r.url()).pathname));
  page.on('pageerror', (e) => errors.push(String(e.stack ?? e)));
  page.on('console', (m) => !/Clock/.test(m.text()) && (m.type() === 'error' || /shader|THREE/i.test(m.text())) && errors.push(m.text().slice(0, 1500)));
  await page.goto(`http://127.0.0.1:${server.address().port}/?level=3&cp=24`);
  await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
  await page.evaluate(() => {
    document.querySelector('[data-action="solo"]').click();
  });
  await page.evaluate(() => { const b = window.__game.bots; for (const c of ['maid', 'bestman', 'mother', 'dj', 'flower']) b?.add(c); });
  await page.waitForFunction(() => window.__game.net?.world?.dir.t > 0.5, null, { timeout: 20000 });
  await page.evaluate(() => window.__game.renderer.setAnimationLoop(null));
  for (const name of names.split(',')) {
    const [eye, to, T, bang, at = 0, lock] = PLACES[name];
    const [shot, calls] = await page.evaluate(([eye, to, T, bang, at, lock]) => {
      const g = window.__game;
      document.body.classList.remove('menu');
      const view = g.net.entities();
      const d = { ...view['d:0'], t: T, lp: { ...view['d:0'].lp, T, k: lock === undefined ? undefined : 1 } };
      if (lock === undefined) g.hud.setCinematic(false), document.body.classList.remove('filming');
      g.leaper = null;
      g.time = 5 + T;
      g.camera.position.set(...eye), g.camera.lookAt(...to), g.camera.updateMatrixWorld();
      const L = g.scenery.leaps;
      (L.T = undefined), (L.bangAt = bang);
      L.points.reach(at, true);
      for (let n = 0; n < 2; n++) g.scenery.update(d, 0, 5 + T);
      if (lock !== undefined) for (let n = 0; n < 2; n++) (g.camera.fov = 80), g.scenery.film(d), g.scenery.update(d, 0.02, 5 + T), g.scenery.film(d);
      else g.camera.fov = 80;
      g.camera.updateProjectionMatrix();
      g.updateAir(d, 9);
      g.renderer.info.autoReset = false;
      g.renderer.info.reset(), g.renderer.render(g.scene, g.camera);
      const calls = [g.renderer.info.render.calls, g.renderer.info.render.triangles];
      g.renderer.info.autoReset = true;
      g.render();
      return [g.renderer.domElement.toDataURL('image/png'), calls];
    }, [eye, to, T, bang, at, lock]);
    writeFileSync(join(dir, `${name}.png`), Buffer.from(shot.split(',')[1], 'base64'));
    console.log(name, calls.join(' draws, '), 'triangles');
  }
  await page.close();
}
for (const e of [...new Set(errors)].slice(0, 6)) console.log('ERR', e);
await browser.close();
server.close();
