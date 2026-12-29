#!/usr/bin/env node
// What's behind the main menu (js/attract.js, js/riot.js, js/orbit.js), in a browser: the hotdogs' street for level 1, the Interns for level 2,
// the station for level 3; swapping between them, starting a game from each, and coming back. NODE_PATH as for test-m1.mjs. SHOTS=<folder>: pictures.
import { HEAP } from '../js/names.js';
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';

const { chromium, devices } = createRequire(import.meta.url)('playwright');
const SHOTS = process.env.SHOTS;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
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
const base = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });

let bad = 0;
const check = (name, ok, detail = '') => {
  if (!ok) bad++;
  console.log(`${ok ? 'ok ' : 'BAD'} ${name}${detail ? `  (${detail})` : ''}`);
};
async function open(query, context = { viewport: { width: 1280, height: 720 } }) {
  const page = await (await browser.newContext(context)).newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(String(e)));
  page.on('console', (m) => /title.*(unavailable|stopped)/.test(m.text()) && page.errors.push(m.text()));
  await page.goto(base + query);
  await page.waitForFunction(() => window.__game?.stats.frames > 5, null, { timeout: 60000 });
  return page;
}
const frames = (page, n) => page.evaluate((n) => new Promise((done) => {
  const to = window.__game.stats.frames + n;
  (function look() { window.__game.stats.frames >= to ? done() : requestAnimationFrame(look); })();
}), n);
// which one's up, and is it the only one
const now = (page) => page.evaluate(() => {
  const g = window.__game;
  const kinds = new Set([...g.dogs.values()].map((d) => d.kind));
  return { orbit: Boolean(g.backdrop?.station?.visible && g.backdrop.cake.children.length && g.backdrop.devoted.root.visible), riot: Boolean(g.backdrop?.bar), street: g.block.scenery.root.visible, fly: g.flyby?.group.visible, interns: [...kinds].some((k) => k >= 14), dogs: [...kinds].some((k) => k < 14), n: g.dogs.size, children: g.scene.children.length };
});
const isLab = (o) => o.riot && !o.street && !o.fly && o.interns && !o.dogs;
const isSpace = (o) => o.orbit && !o.street && !o.fly && !o.n;
const isStreet = (o) => !o.orbit && !o.riot && o.street && o.fly && !o.interns && o.dogs;
const from = async (page, name) => {
  await page.evaluate((name) => {
    document.getElementById('start-at').click();
    const all = [...document.querySelectorAll('#starts button')].filter((b) => b.textContent === name);
    all[all.length - 1].click(); // (they've both got a beginning: level 2's is the last)
  }, name);
  await frames(page, 4);
};
const shot = (page, name) => SHOTS && page.screenshot({ path: join(SHOTS, `${name}.png`) });

async function laptop() {
  const page = await open('');
  const first = await now(page);
  check('level 1: the hotdogs in the street', isStreet(first), JSON.stringify(first));
  for (const part of await page.evaluate(() => [...[...document.querySelectorAll('#starts h3')].find((h) => h.textContent.startsWith('Level 2')).nextElementSibling.querySelectorAll('button')].map((b) => b.textContent))) {
    await from(page, part);
    check(`${part}: the Interns in the bar`, isLab(await now(page)));
  }
  // all the way round, and nothing goes wrong
  for (let s = 0; s < 46; s += 4) await page.evaluate((s) => (window.__game.backdrop.t = s), s), await frames(page, 3);
  check('a whole lap of it', isLab(await now(page)));
  await shot(page, 'laptop');
  for (const part of ['The opening scene', 'The jumps', 'The first deck', 'The second deck', 'The altar']) {
    await from(page, part);
    check(`${part}: the station`, isSpace(await now(page)));
  }
  check('level 3 menu heading', await page.locator('#eyebrow').textContent() === 'All Hail the Cake');
  await shot(page, 'orbit');
  const eye = () => page.evaluate(() => window.__game.camera.position.toArray().join());
  const start = await eye();
  for (let s = 0; s < 42; s += 5) {
    await page.evaluate((s) => (window.__game.backdrop.T = s), s);
    await frames(page, 2);
    await shot(page, 'orbit-' + s);
  }
  check('the camera moves around the station', start !== await eye() && isSpace(await now(page)));
  await from(page, HEAP);
  const back = await now(page);
  check('back to level 1: the street again, and nothing left behind', isStreet(back) && back.children <= first.children, JSON.stringify(back));
  await shot(page, 'street');
  check('no errors', !page.errors.length, page.errors.join('; '));
  await page.context().close();
}

async function playing(level) {
  const page = await open('?level=' + level, { viewport: { width: 640, height: 360 } });
  const matches = level === 3 ? isSpace : isLab;
  check(`?level=${level}: the right backdrop from the start`, matches(await now(page)));
  for (const n of [1, 2]) {
    await page.evaluate(() => document.querySelector('[data-action="solo"]').click());
    await page.waitForFunction(() => window.__game.mode === 'play', null, { timeout: 60000 });
    await page.evaluate(() => window.__game.setActive(true));
    await frames(page, 6);
    const o = await page.evaluate(() => { const g = window.__game; return { backdrop: Boolean(g.backdrop), level: g.scenery === g.block.scenery ? 1 : g.scenery.station ? 3 : 2, street: g.block.scenery.root.visible, worn: Boolean(g.wornBy) }; });
    check(`game ${n}: level ${level}, and the title's gone`, !o.backdrop && o.level === level && !o.street && !o.worn, JSON.stringify(o));
    await page.evaluate(() => document.querySelector('[data-action="quit"]').click());
    await frames(page, 6);
    check(`quit ${n}: back to level ${level}’s title`, matches(await now(page)));
  }
  // and level 1 from there
  await from(page, 'The cart run');
  check('then level 1', isStreet(await now(page)));
  await page.evaluate(() => document.querySelector('[data-action="solo"]').click());
  await page.waitForFunction(() => window.__game.mode === 'play', null, { timeout: 60000 });
  await page.evaluate(() => window.__game.setActive(true));
  await frames(page, 6);
  check('and its game’s got its street', await page.evaluate(() => window.__game.scenery.root.visible && window.__game.city.visible));
  check('no errors', !page.errors.length, page.errors.join('; '));
  await page.context().close();
}

async function phone() {
  const { defaultBrowserType, ...pixel } = devices['Pixel 7'];
  const page = await open('?level=2&cp=15', pixel);
  check('a phone: the Interns', isLab(await now(page)));
  await frames(page, 10);
  await shot(page, 'phone');
  await page.evaluate(() => window.__game.applySettings({ sensitivity: 1, fov: 80, volume: 0, motion: 0 }));
  await frames(page, 3);
  const eye = () => page.evaluate(() => window.__game.camera.position.toArray().join());
  const a = await eye();
  await frames(page, 10);
  check('Camera motion at 0: it stays still, and they don’t', a === (await eye()) && isLab(await now(page)));
  await shot(page, 'calm');
  await from(page, 'The jumps');
  const b = await eye();
  await frames(page, 8);
  check('level 3 with camera motion off', b === (await eye()) && isSpace(await now(page)));
  await shot(page, 'space-phone');
  await from(page, 'The bar');
  check('level 3 back to level 2', isLab(await now(page)));
  check('no errors', !page.errors.length, page.errors.join('; '));
  await page.context().close();
}

await Promise.all([laptop(), phone()]);
await Promise.all([playing(2), playing(3)]);
await browser.close();
server.close();
console.log(bad ? `${bad} BAD` : 'all ok');
process.exit(bad ? 1 : 0);
