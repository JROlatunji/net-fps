#!/usr/bin/env node
// A film of what happens when the clock runs out (js/doom.js), out of the real game: node scripts/film-doom.mjs <folder> [fps, or a list of seconds]    BUILT=1: dist/ is already built. PARTS=3: that many browsers at once. W, H. CREW=groom,dj,maid: who's playing. WON=1: when you've won, instead (js/rescue.js). DUEL=1: level 4's two giants (js/duel.js)
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';
import { D } from '../js/doomed.js';
import { L4 } from '../js/duel-times.js';
import { W as HOME } from '../js/homeward.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const [dir = 'film', how = '15'] = process.argv.slice(2);
const { W = 1280, H = 720, CREW = '', PARTS = 3, WON = '', DUEL = '', FROM = WON ? HOME.circle + 0.02 : 0, TO = DUEL ? L4.end - 0.01 : WON ? HOME.end : D.end } = process.env;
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
const list = how.includes(',') || Number(how) < 5 ? how.split(',').map(Number) : null;
const fps = Number(how);
const times = list ?? Array.from({ length: Math.floor((TO - FROM) * fps) }, (_, i) => Number(FROM) + i / fps);
const parts = Math.min(Number(PARTS), times.length);
await Promise.all(Array.from({ length: parts }, async (_, k) => {
  const page = await (await browser.newContext({ viewport: { width: Number(W), height: Number(H) } })).newPage();
  page.on('pageerror', (e) => errors.add(String(e.stack ?? e)));
  page.on('console', (m) => !/Clock/.test(m.text()) && (m.type() === 'error' || /shader|THREE/i.test(m.text())) && !/404/.test(m.text()) && errors.add(m.text().slice(0, 1500)));
  await page.goto(`http://127.0.0.1:${server.address().port}/?level=3&cp=25${DUEL ? '&duel=1' : ''}`);
  await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
  await page.evaluate(() => { document.querySelector('[data-action="solo"]').click(); });
  await page.waitForFunction(() => { const d = window.__game.net?.world?.dir; if (['ambush', 'nearly'].includes(d?.stage)) d.t = 99; return d?.dk?.t > 0.2; }, null, { timeout: 60000 });
  await page.evaluate(([crew, act]) => {
    const g = window.__game;
    if (crew) g.net.roster = () => Object.fromEntries(crew.split(',').map((char, n) => [`p${n}`, { char }]));
    g.renderer.setAnimationLoop(null);
    const V = g.net.world.dir.dk;
    Object.assign(V, { act, t: 0, clock: 0, late: 1 }), (g.net.world.dir.late = 1);
    g.net.world.players.get(g.net.myId).c.invincible = true;
    document.head.append(Object.assign(document.createElement('style'), { textContent: '.playtest-skip,#touch,[id*=skip]{display:none!important}' }));
    for (let i = 0; i < 3; i++) (g.time += 1 / 60), g.updatePlay(1 / 60);
  }, [CREW, WON || DUEL ? 'clear' : 'late']);
  for (let i = Math.floor((k * times.length) / parts); i < Math.floor(((k + 1) * times.length) / parts); i++) {
    await page.evaluate(([T, dt, act]) => { const g = window.__game; const V = g.net.world.dir.dk; (V.act = act), (V.t = T); g.scenery.decks.tiers.since = T - dt, (g.scenery.decks.tiers.look = T - dt); (g.time += dt), g.updatePlay(dt), g.render(); }, [times[i], list ? 1 / 60 : 1 / fps, WON || DUEL ? 'clear' : 'late']);
    writeFileSync(join(dir, `doom-${String(i).padStart(4, '0')}.png`), await page.screenshot());
  }
}));
await browser.close();
server.close();
for (const e of errors) console.log('ERROR', e);
process.exit(errors.size ? 1 : 0);
