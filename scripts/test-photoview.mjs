#!/usr/bin/env node
// The drawings on the Photographer's camera (js/photoview.js): that every phase of every stage has one, and that every one's for something.
// With BROWSER=<folder>, also starts at places all through the game as the Photographer, and takes a screenshot of each. ONLY=bar,church: just those
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { extname, join, normalize } from 'node:path';
import { photoOf, PhotoView } from '../js/photoview.js';
import { COLS, PHOTOS, ROWS, SIZE } from '../js/photos.js';
import { STAGES } from '../js/level1.js';
import { MASS } from '../js/horde.js';
import { ACTS as WARD } from '../js/ward.js';
import { ACTS as BRIDE } from '../js/bride.js';

const root = join(import.meta.dirname, '..');
const png = readFileSync(join(root, 'images', 'photos', 'camera.png'));
assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [COLS * SIZE[0], ROWS * SIZE[1]], 'the picture is not the size js/photos.js says: run camera-photos.py');

// Every way each stage can be
const used = new Set();
const see = (d, me = {}, z = 0, y = 0) => {
  const name = photoOf({ t: 0, ...d }, me, { x: 0, y: 0, z }, { x: 0, y, z: 0 });
  assert(PHOTOS.includes(name), `no picture “${name}” for ${JSON.stringify(d)}`);
  used.add(name);
  return name;
};
for (const st of Object.keys(STAGES)) see({ st });
for (const cart of [[0, 0, 0, 0, 1000], [0, 0, 0, 0, 200]]) for (const op of [0, 'me']) see({ st: 'block', cart, op });
for (const ph of Object.values(MASS)) see({ st: 'franken', boss: [1, 1, 1, ph] });
see({ st: 'leave', go: 1 });
for (const z of [0, -60]) for (const lk of [[0, 0, 2], [1, 0, 2]]) see({ st: 'lab', lk }, {}, z);
for (const r of [0, 1, 2]) WARD.forEach((_, t) => [-1, 0, 1, 2, 5].forEach((w) => see({ st: 'ward', q: { r, t, w } })));
for (let p = 0; p < 4; p++) for (let a = 0; a < 5; a++) for (const f of [1, 8]) see({ st: 'chem', cm: { a, p, f, o: 0 } });
see({ st: 'chem', cm: { a: 0, p: 4, f: 0, o: 1 } });
BRIDE.forEach((_, a) => [{}, { st: 1 }].forEach((me) => [0, 1].forEach((bd) => [1, 8].forEach((f) => see({ st: 'bride', br: { a, bd }, cm: { f } }, me)))));
for (const t of [0, 60]) see({ st: 'space', t });
for (const [n, y] of [[0, 0], [0, -20], [1, 0]]) see({ st: 'leaps', lp: { n } }, {}, 0, y);
assert.deepEqual(PHOTOS.filter((n) => !used.has(n)), [], 'drawn, and never shown');

// A scene's photo is kept for a bit after it; anything else only has to settle
const view = Object.assign(Object.create(PhotoView.prototype), { shown: null, t: 0, map: { offset: { set() {} } } });
const run = (d, s) => { for (let k = 0; k < s * 60; k++) view.step({ t: 0, ...d }, {}, { z: 0 }, { y: 0 }, 1 / 60); return view.shown; };
assert.equal(run({ st: 'spill' }, 14), 'spill');
assert.equal(run({ st: 'block' }, 5), 'spill');
assert.equal(run({ st: 'block' }, 2), 'block');
assert.equal(run({ st: 'block', op: 'me' }, 0.3), 'block');
assert.equal(run({ st: 'block', op: 'me' }, 0.6), 'push');
console.log(`${PHOTOS.length} pictures, one for every phase`);

if (process.env.BROWSER) {
  const dir = process.env.BROWSER;
  mkdirSync(dir, { recursive: true });
  execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs')], { stdio: 'ignore' });
  const { chromium } = createRequire(import.meta.url)('playwright');
  const PLACES = {
    home: ['map=7', 'start'], street: ['map=7&cp=1', 'block'], boss: ['map=7&cp=9', 'emerge'], train: ['level=2&cp=10', 'lab'], rehearsal: ['level=2&cp=21', 'rehearsal'],
    office: ['level=2&cp=11', 'office'], stores: ['level=2&cp=15', 'maze'], bar: ['level=2&cp=19', 'mix1'], church: ['level=2&cp=20', 'wedding'],
  };
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm', '.png': 'image/png' };
  const out = join(root, 'dist');
  const server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const file = normalize(join(out, path.endsWith('/') ? `${path}index.html` : path));
    if (!file.startsWith(out) || !existsSync(file)) return res.writeHead(404).end();
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(readFileSync(file));
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const bad = [];
  const go = async ([name, [query, want]]) => {
    const context = await browser.newContext({ viewport: { width: 960, height: 540 } });
    const key = readFileSync(join(root, 'js', 'main.js'), 'utf8').match(/SETTINGS_KEY = '([^']+)'/)[1];
    await context.addInitScript((k) => localStorage.setItem(k, JSON.stringify({ character: 'photo', bots: [] })), key);
    const page = await context.newPage();
    page.on('pageerror', (e) => bad.push(name + ' ' + e.stack.slice(0, 300)));
    page.on('response', (r) => r.status() === 404 && bad.push(name + ' missing ' + r.url()));
    await page.goto(`http://127.0.0.1:${server.address().port}/?${query}`);
    await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
    await page.evaluate(() => document.querySelector('[data-action="solo"]').click());
    await page.waitForFunction(() => window.__game.photoScreen?.shown, null, { timeout: 60000 });
    await page.waitForTimeout(1500);
    const got = await page.evaluate(() => [window.__game.photoScreen.shown, window.__game.weapon.visible]);
    await page.screenshot({ path: join(dir, `${name}.png`) });
    console.log(name, ...got);
    if (got[0] !== want) bad.push(`${name}: ${got[0]}, not ${want}`);
    await context.close();
  };
  // (three at a time)
  const todo = Object.entries(PLACES).filter(([name]) => !process.env.ONLY || process.env.ONLY.split(',').includes(name));
  await Promise.all([0, 1, 2].map(async () => { while (todo.length) await go(todo.shift()); }));
  await browser.close();
  server.close();
  assert.deepEqual(bad, []);
}
