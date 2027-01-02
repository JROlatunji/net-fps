// Two thumbs on a phone, in the white room and the dinotanks (js/hangar.js): you can look from anywhere on the right half of the screen, on foot and in a tank, driving and firing at the same time.
// node scripts/test-thumbs.mjs [served url]
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2] ?? 'http://127.0.0.1:8148/', b = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
const c = await b.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true }), p = await c.newPage(), errors = [];
p.setDefaultTimeout(40000), p.on('pageerror', (e) => errors.push(e.message));
await p.goto(url + '?level=4'), await p.waitForFunction(() => window.__game?.stats.frames > 1);
for (const a of ['play', 'solo']) await p.evaluate((a) => document.querySelector(`#menus [data-action="${a}"]`).click(), a);
await p.waitForFunction(() => __game.level4?.hangar?.walkers.size === 8);
const cdp = await c.newCDPSession(p), on = new Map();
const send = (type) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: [...on].map(([id, [x, y]]) => ({ id, x, y })) });
const down = async (id, x, y) => (on.set(id, [x, y]), await send('touchStart')), up = async (id) => { const [x, y] = on.get(id); on.delete(id), await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [{ id, x, y }] }); }; // (that's the ones let go of)
const drag = async (id, dx, dy = 0) => { for (let i = 0; i < 6; i++) { const q = on.get(id); (q[0] += dx / 6), (q[1] += dy / 6), await send('touchMove'); } await p.waitForTimeout(500); };
const view = () => p.evaluate(() => { const d = __game.level4.hangar.scene.children.find((o) => o.isPerspectiveCamera).matrixWorld.elements; return Math.atan2(-d[8], -d[10]); });
const off = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
// 200 px turns you as far as it does in the rest of the game
const WANT = (200 * Math.PI) / 844;
const looks = async (what, x, y) => { const was = await view(); await down(1, x, y), await drag(1, x > 600 ? -200 : 200); const now = await view(); await up(1); assert.ok(Math.abs(off(now, was) - WANT) < 0.15, `${what}, from ${x}: ${off(now, was).toFixed(2)}, and not ${WANT.toFixed(2)}`); };
const PLACES = [[480, 120], [640, 60], [820, 150]];
await p.waitForTimeout(800);
for (const [x, y] of PLACES) await looks('on foot', x, y);
await p.evaluate(() => __game.level4.hangar.room.claim(6)), await p.waitForFunction(() => __game.level4.hangar.tanks[6].k === 1), await p.waitForTimeout(3000);
for (const [x, y] of PLACES) await looks('in a tank', x, y);
// driving, looking and firing, all at once
await down(2, 150, 250), await drag(2, 0, -56), await p.waitForFunction(() => __game.level4.hangar.tanks[6].hog.speed > 4);
for (const [x, y] of PLACES) await looks('driving', x, y);
const fire = await p.evaluate(() => { const r = document.querySelector('[data-hold="fire"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
const firing = (yes) => p.waitForFunction((yes) => Boolean(__game.level4.hangar.tanks[6].press & 1) === yes, yes);
const turned = async (what, id, dx) => { const was = await view(); await drag(id, dx); const by = off(await view(), was); assert.ok(by > 0.3, `${what}: ${by.toFixed(2)}`); };
await down(1, 560, 90), await down(3, ...fire), await firing(true);
await turned('looking, with another finger on Fire', 1, 120);
await turned('dragging off Fire itself', 3, -120);
await up(3), await firing(false), await turned('and after letting go of Fire', 1, -120);
await up(1), await up(2);
if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/thumbs.png' });
assert.deepEqual(errors, []), await b.close();
console.log('Two thumbs: looking from anywhere on the right, on foot and in a tank, driving and firing at once OK');
