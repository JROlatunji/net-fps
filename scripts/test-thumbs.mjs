// Two thumbs on a phone, in the white room and the dinotanks (js/hangar.js), the same as in the rest of the game (js/touch.js): the left one goes, the right one looks (and steers, as a Halo 3 Warthog does), anywhere on its half of the
// screen, and neither does the other's job. node scripts/test-thumbs.mjs [served url]
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2] ?? 'http://127.0.0.1:8148/', b = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
const c = await b.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true }), p = await c.newPage(), errors = [];
p.setDefaultTimeout(80000), p.on('pageerror', (e) => errors.push(e.message));
await p.goto(url + '?level=4'), await p.waitForFunction(() => window.__game?.stats.frames > 1);
for (const a of ['play', 'solo']) await p.evaluate((a) => document.querySelector(`#menus [data-action="${a}"]`).click(), a);
await p.waitForFunction(() => __game.level4?.hangar?.walkers.size === 8);
const cdp = await c.newCDPSession(p), on = new Map();
const send = (type) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: [...on].map(([id, [x, y]]) => ({ id, x, y })) });
const down = async (id, x, y) => (on.set(id, [x, y]), await send('touchStart')), up = async (id) => (on.delete(id), await send('touchEnd'));
const drag = async (id, dx, dy = 0) => { for (let i = 0; i < 6; i++) { const q = on.get(id); (q[0] += dx / 6), (q[1] += dy / 6), await send('touchMove'); } };
const view = () => p.evaluate(() => { const d = __game.level4.hangar.scene.children.find((o) => o.isPerspectiveCamera).matrixWorld.elements; return Math.atan2(-d[8], -d[10]); });
const off = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
const settled = async () => { let was = await view(); for (;;) { await p.waitForTimeout(350); const now = await view(); if (off(now, was) < 0.004) return now; was = now; } };
const middle = (q) => p.evaluate((q) => { const r = document.querySelector(q).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, q);
// dragging 200 px anywhere on the right turns you as far as it does in the rest of the game
const looks = async (x, y, what) => { const was = await settled(); await down(1, x, y), await drag(1, x > 600 ? -200 : 200); const now = await settled(); await up(1); const want = (200 * Math.PI) / 844; assert.ok(Math.abs(off(now, was) - want) < 0.12, `${what}: ${off(now, was).toFixed(2)}, and not ${want.toFixed(2)}`); };
for (const [x, y] of [[480, 120], [640, 60], [820, 200]]) await looks(x, y, `on foot, from ${x}`);

// into a tank
await p.evaluate(() => __game.level4.hangar.room.claim(6)), await p.waitForFunction(() => __game.level4.hangar.tanks[6].k === 1), await p.waitForTimeout(2200);
const tank = () => p.evaluate(() => { const { hog } = __game.level4.hangar.tanks[6]; return { way: hog.heading, speed: hog.speed, x: hog.p.x, z: hog.p.z, press: __game.level4.hangar.tanks[6].press }; });
const sat = await tank();
for (const [x, y] of [[480, 120], [640, 60], [820, 200]]) await looks(x, y, `in a tank, from ${x}`);
assert.ok(off((await tank()).way, sat.way) < 0.05, 'looking round does not turn it, while it is stood still');
// as a Halo 3 Warthog: the left thumb's the throttle, and nothing else. Pushed sideways it does nothing, to your view or to the tank
const before = await settled();
await down(2, 150, 250), await drag(2, 56), await p.waitForTimeout(700);
assert.ok(off(await view(), before) < 0.03 && Math.abs((await tank()).speed) < 1, 'sideways does nothing');
// pushed up, it goes, and the other thumb steers it: round to wherever you're looking
await drag(2, -56, -56), await p.waitForFunction(() => __game.level4.hangar.tanks[6].hog.speed > 6);
assert.ok(off(await view(), before) < 0.03, 'the stick turned the view');
await down(4, 500, 100), await drag(4, 250), await up(4);
await p.waitForFunction((was) => { const a = __game.level4.hangar.tanks[6].hog.heading - was; return Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) > 0.6; }, before);
assert.ok(off((await tank()).way, await view()) < 0.6, 'it comes round to where you are looking');
// both at once, and firing at the same time: the finger that's looking still looks
await down(1, 700, 90);
const fire = await middle('[data-hold="fire"]'), one = await view();
await down(3, ...fire), await p.waitForFunction(() => __game.level4.hangar.tanks[6].press & 1);
await drag(1, 120), await p.waitForTimeout(500);
assert.ok(off(await view(), one) > 0.3, 'looking, with a finger on Fire');
await up(3), await p.waitForFunction(() => !(__game.level4.hangar.tanks[6].press & 1));
const two = await view(); await drag(1, -120), await p.waitForTimeout(500);
assert.ok(off(await view(), two) > 0.3, 'and after letting go of it');
// Fire turns you too, as Attack does
await up(1); const three = await view(); await down(3, ...fire), await drag(3, -120), await p.waitForTimeout(500);
assert.ok(off(await view(), three) > 0.3, 'dragging off Fire'), await up(3);
// right back: it reverses
await up(2), await p.waitForFunction(() => Math.abs(__game.level4.hangar.tanks[6].hog.speed) < 2), await down(2, 150, 150), await drag(2, 0, 60);
await p.waitForFunction(() => __game.level4.hangar.tanks[6].hog.speed < -3), await up(2);
// and the buttons are where they are everywhere else
const same = await p.evaluate(() => { document.body.classList.add('touch-playing'); const at = (q) => { const r = document.querySelector(q).getBoundingClientRect(); return [r.x, r.y, r.width].map(Math.round).join(); }, out = [['[data-hold="fire"]', '#touch .touch-attack'], ['[data-hold="brake"]', '#touch .touch-jump'], ['[data-roar]', '#touch .touch-use']].map(([a, b]) => [at('#hangar ' + a), at(b)]); document.body.classList.remove('touch-playing'); return out; });
for (const [a, b_] of same) assert.equal(a, b_);
if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/thumbs.png' });
assert.deepEqual(errors, []), await b.close();
console.log('Two thumbs: looking anywhere on the right, on foot and in a tank, firing or not; the stick is only the throttle, and you steer by looking OK');
