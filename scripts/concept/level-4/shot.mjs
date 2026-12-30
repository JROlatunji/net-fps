#!/usr/bin/env node
// The concept pictures (main.js, here): node scripts/concept/level-4/shot.mjs <folder> [names]    It builds into dist/ over the game: npm run build afterwards
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { build } from 'esbuild';
import { root, out } from '../../build.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [dir = 'concepts', names = 'regalia,party,pile,heart,fight', over = '{}'] = process.argv.slice(2);
mkdirSync(dir, { recursive: true });
if (!process.env.BUILT) execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs')], { stdio: 'ignore' });
await build({ absWorkingDir: root, entryPoints: { 'js/main': 'scripts/concept/level-4/main.js' }, outdir: out, chunkNames: 'js/[name]-[hash]', bundle: true, splitting: true, format: 'esm', target: 'es2022', external: ['https://*'], logLevel: 'error' });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm' };
const server = createServer((req, res) => { const path = decodeURIComponent(new URL(req.url, 'http://x').pathname), file = normalize(join(out, path.endsWith('/') ? `${path}index.html` : path)); if (!file.startsWith(out) || !existsSync(file)) return res.writeHead(404).end(); res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file)); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
await Promise.all(names.split(',').map(async (name) => {
  const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
  page.on('pageerror', (e) => console.log(name, 'ERROR', String(e.stack ?? e).slice(0, 600)));
  page.on('console', (m) => /shader|THREE.*rror/i.test(m.text()) && console.log(name, m.text().slice(0, 900)));
  await page.goto(`http://127.0.0.1:${server.address().port}/?level=3&cp=25`);
  await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 90000 });
  await page.evaluate(() => document.querySelector('[data-action="solo"]').click());
  await page.waitForFunction(() => { const d = window.__game.net?.world?.dir; if (['ambush', 'nearly'].includes(d?.stage)) d.t = 99; return d?.dk?.t > 0.2; }, null, { timeout: 90000 });
  const url = await page.evaluate(([n, o]) => window.concept(n, o), [name, JSON.parse(over)]);
  writeFileSync(join(dir, `${name}.png`), Buffer.from(url.split(',')[1], 'base64')), await page.close();
}));
await browser.close(), server.close();
