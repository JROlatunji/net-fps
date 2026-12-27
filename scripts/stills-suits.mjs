#!/usr/bin/env node
// Everybody in their own space suit (docs/level-3-suits.md), from inside the game: node scripts/stills-suits.mjs <folder> [who, by id]    BUILT=1: dist/ is already built.
// <who>-front, <who>-back and <who>-side.png, with their jets on; and far.png, all of them, from as far off as you'd be, in the station's own light
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const ids = readFileSync(join(root, 'js/cast.js'), 'utf8').match(/PLAYER_IDS = \[(.*?)\]/)[1].match(/\w+/g);
const [dir = 'stills', names = ids.join()] = process.argv.slice(2);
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
const page = await browser.newPage({ viewport: { width: 640, height: 720 } });
page.on('response', (r) => r.status() === 404 && errors.push('missing: ' + new URL(r.url()).pathname));
page.on('pageerror', (e) => errors.push(String(e.stack ?? e)));
page.on('console', (m) => !/Clock/.test(m.text()) && (m.type() === 'error' || /shader|THREE/i.test(m.text())) && errors.push(m.text().slice(0, 800)));
await page.goto(`http://127.0.0.1:${server.address().port}/?level=3&cp=24`);
await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
await page.evaluate(() => document.querySelector('[data-action="solo"]').click());
await page.waitForFunction(() => window.__game.net?.world?.dir.t > 0.5, null, { timeout: 20000 });
await page.evaluate(() => window.__game.renderer.setAnimationLoop(null));
// Whoever's asked for, floating; seen from over there
const shoot = (who, eye, to, name, fov = 40) => page.evaluate(async ([who, eye, to, fov]) => {
  const g = window.__game;
  const T = 40;
  const L = g.scenery.leaps;
  document.body.classList.remove('menu', 'filming'), g.hud.setCinematic(false);
  g.leaper = null;
  g.camera.position.set(...eye), g.camera.lookAt(...to), (g.camera.fov = fov), g.camera.updateProjectionMatrix(), g.camera.updateMatrixWorld();
  const view = g.net.entities();
  const d = { ...view['d:0'], t: T, lp: { ...view['d:0'].lp, T, r: L.rends.list.map(() => T - 99), k: undefined } };
  for (const [id, o] of [...g.remote]) g.removeAvatar(o), g.remote.delete(id);
  who.forEach(([char, x, y, z, yaw, air], i) => {
    const o = g.createAvatar(char);
    o.figure.root.traverse((m) => m.name === 'Rage' && (m.visible = false)); // (she's calm: game.js does this)
    o.group.position.set(x, y, z), (o.group.rotation.y = yaw), g.remote.set('pal' + i, o), ((g.lastView ??= {})['pal' + i] = { lp: 1, g: air ? 0 : 1, x, y, z, ju: air, fl: air, bu: 0 });
  });
  for (let n = 0; n < 2; n++) g.scenery.update(d, 0, 5 + T);
  await new Promise((r) => setTimeout(r, 400)); // (their pictures, on their way)
  for (let n = 40; n >= 0; n--) {
    who.forEach(([, x, y, z, yaw, air], i) => {
      const o = g.remote.get('pal' + i);
      const ago = air * n * 0.03;
      o.group.position.set(x + Math.sin(yaw) * ago * 2, y - ago * 1.5, z + Math.cos(yaw) * ago * 2);
      o.flyer.update(g.lastView['pal' + i], 0.03, 5 + T - n * 0.03, 0.8, g.camera.position), o.figure.update(0.03), o.group.updateMatrixWorld(true);
    });
    L.stream.update(0.03);
  }
  g.updateAir(d, 9);
  g.render();
  return g.renderer.domElement.toDataURL('image/png');
}, [who, eye, to, fov]).then((shot) => writeFileSync(join(dir, `${name}.png`), Buffer.from(shot.split(',')[1], 'base64')));
for (const id of names.split(',')) {
  for (const [view, yaw] of [['front', Math.PI - 0.35], ['back', 0.3], ['side', 1.3]]) await shoot([[id, 0, 0.35, -41, yaw, 1]], [0, 1.5, -37.4], [0, 1.15, -41], `${id}-${view}`);
  console.log(id);
}
await page.setViewportSize({ width: 1280, height: 720 });
await shoot(ids.map((id, i) => [id, (i - 6) * 1.35, i % 2 ? 0.2 : 1.9, -45 - (i % 3), 0, 1]), [0, 2.2, -33], [0, 1.9, -45], 'far', 55);
for (const e of [...new Set(errors)].slice(0, 6)) console.log('ERR', e);
await browser.close();
server.close();
