#!/usr/bin/env node
// A team wipe: the screen switches off like an old TV, and on again at the checkpoint (js/switchoff.js): for real, in a browser. On a laptop, a
// phone and the TV with a guest, on Calm, with a pause in the middle, and leaving in the middle. NODE_PATH as for test-m1.mjs.
// SHOTS=<folder>: pictures of it too.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';
import { ACTS as BRIDE_ACTS } from '../js/bride.js';
import { STAGES } from '../js/level1.js';
import { ACTS as WARD_ACTS } from '../js/ward.js';
import { CARDS, cardOf, wiped } from '../js/wiped.js';
import { lasts } from '../js/doomed.js';

const { chromium, devices } = createRequire(import.meta.url)('playwright');
const SHOTS = process.env.SHOTS;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs')], { stdio: 'ignore' });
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
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', '--disable-features=WebRtcHideLocalIpsWithMdns', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'],
  ...(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: '127.0.0.1' } } : {}) });

let bad = 0;
const check = (name, ok, detail = '') => {
  if (!ok) bad++;
  console.log(`${ok ? 'ok ' : 'BAD'} ${name}${detail ? `  (${detail})` : ''}`);
};

async function open(query, context = { viewport: { width: 1280, height: 720 } }) {
  const page = await (await browser.newContext(context)).newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(String(e)));
  await page.goto(base + query);
  await page.waitForFunction(() => window.__game?.stats.frames > 5, null, { timeout: 60000 });
  return page;
}

// Everybody down, and what the screen does from then till it's gone. Wipes can be slow here: it's all by the page's own clock
const down = (page) => page.evaluate(() => {
  const g = window.__game;
  g.bot = null;
  const log = (window.__log = []);
  const t0 = performance.now();
  const last = [];
  (function look() {
    const phase = g.switchOff.phase ?? 'none';
    if (last[0] !== phase) log.push({ phase, t: (performance.now() - t0) / 1000, on: document.body.classList.contains('switched-off'), wiped: g.net?.world?.wipeT > 0 });
    last[0] = phase;
    if (!window.__stop) requestAnimationFrame(look);
  })();
  for (const p of g.net.world.players.values()) p.c.hp = 0, (p.c.down = 0.01);
});
const until = (page, phase) => page.waitForFunction((p) => window.__log.some((e) => e.phase === p), phase, { timeout: 90000, polling: 20 });
const shoot = async (page, name) => SHOTS && page.screenshot({ path: join(SHOTS, name + '.png') });
const over = (page) => page.waitForFunction(() => window.__log.length > 2 && !window.__game.switchOff.phase, null, { timeout: 90000 });
// (held at a moment, to be looked at: a picture takes longer than the whole thing does)
const hold = (page, phase, t) => page.evaluate(([phase, t]) => {
  const s = window.__game.switchOff;
  s.phase = null;
  document.body.classList.toggle('switched-off', phase !== 'fall');
  s[phase](t);
}, [phase, t]);

async function play(name, page) {
  await page.waitForTimeout(1500);
  await down(page);
  await until(page, 'fall');
  await until(page, 'off');
  await page.waitForFunction(() => window.__game.switchOff.phase !== 'off' || !document.getElementById('wiped').classList.contains('hidden'), null, { polling: 20 });
  const said = await page.evaluate(() => document.getElementById('wiped').innerText.trim());
  check(`${name}: and it says so`, said === CARDS[CARD[name]], said);
  await shoot(page, `${name}-black`);
  check(`${name}: black till they're back`, await page.evaluate(() => window.__game.switchOff.phase !== 'off' || document.getElementById('game').style.opacity === '0'));
  await over(page);
  const log = await page.evaluate(() => window.__log);
  const order = log.map((e) => e.phase).filter((p, i) => i || p !== 'none').join(' ');
  check(`${name}: down, off, on again, and done`, order === 'fall off on none', order + ' ' + log.map((e) => e.t.toFixed(1)).join(' '));
  const left = () => page.evaluate(() => {
    const { style } = document.getElementById('game');
    return document.body.matches('.switched-off, .wiped') || !document.getElementById('wiped').classList.contains('hidden') || Boolean(style.transform || style.filter || style.opacity);
  });
  check(`${name}: the picture's as it was`, !(await left()));
  if (SHOTS) {
    for (const [n, [phase, t]] of [['fall', 0.4], ['fall', 2.2], ['off', 0.09], ['off', 0.17], ['off', 0.24], ['on', 0.14], ['on', 0.3]].entries()) {
      await hold(page, phase, t);
      await page.screenshot({ path: join(SHOTS, `${name}-${n}-${phase}.png`) });
    }
    await page.evaluate(() => window.__game.switchOff.stop());
  }
  check(`${name}: no page errors`, !page.errors.length, page.errors.join(' | '));
}

// Every part of the game has a card, no two the same; and the magnet says why
const CARD = { laptop: 'franken', phone: 'franken', calm: 'franken', TV: 'block', bar: 'chem', church: 'bride' };
function cards() {
  const none = Object.keys(STAGES).filter((st) => !['leave', 'demo', 'done', 'ward', 'leaps', 'ambush', 'nearly'].includes(st) && !CARDS[cardOf({ st })]); // (nothing there can hurt you; the ward's are next)
  check('a card for every stage', !none.length, none.join());
  const at = (r, act) => cardOf({ st: 'ward', q: { r, t: WARD_ACTS.indexOf(act) } });
  const ward = [at(2, 'hunt'), at(0, 'hunt'), at(0, 'pit'), at(1, 'walk'), at(1, 'hunt'), at(1, 'pit')].join(' ');
  check('and for each of the lab\'s rooms, and the wrong costume', ward === 'rehearsal office pit maze stores pit', ward);
  const br = (act, more) => wiped({ st: 'bride', br: { a: BRIDE_ACTS.indexOf(act), ...more } }, true).join(' | ');
  check('the bride, and the three ways her magnet quenches', br('hurt') === CARDS.bride + ' | ' && new Set([br('ray'), br('ray', { al: 1 }), br('ray', { tw: 'a' })]).size === 3 && br('ray').startsWith(CARDS.quench), br('ray', { al: 1 }));
  check('no two the same', new Set(Object.values(CARDS)).size === Object.keys(CARDS).length);
}
cards();

async function laptop() {
  const page = await open('?bot=1&cp=9');
  await play('laptop', page);
  // straight into another one, and paused on your own: it waits, however long
  await page.evaluate(() => (window.__stop = true));
  await page.waitForTimeout(200);
  await page.evaluate(() => (window.__stop = false));
  await down(page);
  await until(page, 'off');
  await page.evaluate(() => (window.__game.active = false));
  await page.waitForTimeout(5000);
  check('paused in the middle: it waits with the game', (await page.evaluate(() => window.__game.switchOff.phase)) === 'off');
  await page.evaluate(() => (window.__game.active = true));
  await over(page);
  check('and goes on after', (await page.evaluate(() => window.__log.map((e) => e.phase).join(' '))).endsWith('off on none'));
  // back to the menu in the middle
  await page.evaluate(() => (window.__log.length = 0));
  await down(page);
  await until(page, 'off');
  await page.evaluate(() => window.__game.toMenu());
  await page.waitForTimeout(300);
  check('left in the middle: it goes too', await page.evaluate(() => !window.__game.switchOff.phase && !document.getElementById('game').style.transform));
  check('no page errors after all that', !page.errors.length, page.errors.join(' | '));
  await page.context().close();
}

async function one(name, query, context, calm) {
  const page = await open(query, context);
  if (calm) await page.evaluate(() => (window.__game.motion = 0));
  await play(name, page);
  await page.context().close();
}

// The TV hosting, and somebody on their own screen (as scripts/release/smoke.cjs does): the same on both
async function room() {
  const tv = await open('');
  await tv.evaluate(() => document.querySelector('[data-action="roomWatch"]').click());
  await tv.waitForFunction(() => window.__game.net?.code, null, { timeout: 30000 });
  const code = await tv.evaluate(() => window.__game.net.code);
  const guest = await open('', { viewport: { width: 480, height: 270 } });
  await guest.evaluate((c) => {
    document.querySelector('[data-room-form] [name=code]').value = c;
    document.querySelector('[data-room-form]').requestSubmit();
  }, code);
  await guest.waitForFunction(() => window.__game.net?.entities()['d:0'], null, { timeout: 30000 });
  await guest.waitForTimeout(1500);
  const seen = () => {
    const log = (window.__log = []);
    (function look() {
      const phase = window.__game.switchOff.phase ?? 'none';
      if (log.at(-1)?.phase !== phase) log.push({ phase });
      requestAnimationFrame(look);
    })();
  };
  await guest.evaluate(seen);
  await tv.evaluate(() => (window.__game.net.world.checkpoint = 1));
  await play('TV', tv);
  await over(guest);
  const order = await guest.evaluate(() => window.__log.map((e) => e.phase).join(' '));
  check('guest: the same', order === 'none fall off on none', order);
  check('guest: no page errors', !guest.errors.length, guest.errors.join(' | '));
}

// Level 3's clock's run out: New York, and then the screen goes off, as it is, and nothing said; and on again at the start. The second time it's only it hitting New York (gunfight.js)
async function lost() {
  const page = await open('?level=3&cp=25', { viewport: { width: 640, height: 360 } });
  await page.evaluate(() => document.querySelector('[data-action="solo"]').click());
  await page.waitForFunction(() => { const d = window.__game.net?.world?.dir; if (['ambush', 'nearly'].includes(d?.stage)) d.t = 99; return d?.dk?.t > 0.2; }, null, { timeout: 60000 });
  const lose = (n) => page.evaluate(async ([n, long]) => {
    const g = window.__game, W = g.net.world, log = [];
    (W.dir.late = n - 1), Object.assign(W.dir.dk, { act: 'fight', clock: 0.05 });
    const t0 = W.time; let last, seen = false, skip = n > 1;
    // (the whole of it's 36 s: to the last three)
    const on = () => { const V = W.dir.dk; if (!skip && V?.act === 'late' && V.t > 0.3) (skip = true), (V.t = long - 3), (V.said = 9); };
    return new Promise((done) => (function look() {
      on();
      const phase = g.switchOff.phase ?? 'none', T = W.time - t0;
      if (phase !== last) log.push({ phase, T, act: W.dir.dk?.act, tilt: /rotate/.test(g.switchOff.el.style.transform), said: !g.switchOff.said.classList.contains('hidden') && g.switchOff.said.textContent });
      (last = phase), (seen ||= phase !== 'none');
      if ((seen && phase === 'none') || T > 60) return done({ log, act: W.dir.dk?.act, left: g.switchOff.el.style.transform + g.switchOff.el.style.opacity });
      requestAnimationFrame(look);
    })());
  }, [n, lasts(1)]);
  for (const n of [2, 1]) {
    const o = await lose(n), off = o.log.find((e) => e.phase === 'off');
    check(`the clock's run out, time ${n}: the screen goes off, and on`, o.log.map((e) => e.phase).join() === 'none,off,on,none' && off.act === 'late' && !off.tilt && !off.said && o.act !== 'late' && !o.left, JSON.stringify(o.log.map((e) => [e.phase, +e.T.toFixed(1)])));
    if (n > 1) check("and it's only New York", Math.abs(off.T - lasts(n)) < 1.2, `${off.T.toFixed(1)} s`);
  }
  check('nothing went wrong', !page.errors.length, page.errors.join());
}

// (ONLY=laptop,room: just those)
const all = {
  laptop,
  room,
  phone: () => one('phone', '?bot=1&cp=9', { ...devices['iPhone 13 landscape'] }),
  calm: () => one('calm', '?bot=1&cp=9', undefined, true),
  bar: () => one('bar', '?bot=1&level=2&cp=19'),
  lost,
  church: () => one('church', '?bot=1&level=2&cp=20'),
};
const only = process.env.ONLY?.split(',') ?? Object.keys(all);
// (two at a time: with more, a slow machine's too slow to say anything)
const turn = async () => {
  for (let n; (n = only.shift()); ) await all[n]().catch((e) => check(n, false, e.message));
};
await Promise.all([turn(), turn()]);
await browser.close();
server.close();
console.log(bad ? `${bad} bad` : 'all ok');
process.exit(bad ? 1 : 0);
