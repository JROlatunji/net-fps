// Level 4's white room (js/hangar.js, js/berths.js): node scripts/test-hangar.mjs [a served build]. Without one, only the rules: who gets which tank. SHOTS=folder for pictures
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { berth, ride, spot, unberth } from '../js/berths.js';
{
  const room = { pilots: ['groom', 'dj', null, null, null, null, null, null], spots: Array(8).fill(null), occupied: 3, aboard: 0 };
  assert.equal(berth(room, 0, 5), 5); // a free one
  assert.deepEqual([room.pilots[0], room.pilots[5], room.occupied, room.aboard], [null, 'groom', 34, 32]);
  assert.equal(berth(room, 1, 5), 1); // somebody's in it
  assert.equal(berth(room, 5, 2), 5); // you're in one already
  unberth(room, 5);
  assert.equal(berth(room, 1, 5), 5); // kept for somebody who isn't in it: they swap
  assert.deepEqual([room.pilots[1], room.pilots[5], room.occupied], ['groom', 'dj', 34]);
  assert.equal(berth(room, 7, 0), 7); // nobody's seat
  assert.equal(berth(room, 1, 99), 1);
  assert.equal(spot([0, NaN, 0, 0, 0]), null);
  assert.deepEqual(spot([99999, 0, 0, 0, 0])[0], 4000);
  assert.equal(ride([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]), null); // (lying no way at all)
  assert.deepEqual(ride([1, 2, 3, 0, 0, 0, 2, 99, 0, 0, 0, 15]), [1, 2, 3, 0, 0, 0, 1, 60, 0, 0, 0, 7]);
  console.log('Who gets which tank OK');
}
const url = process.argv[2];
if (url) {
  const { chromium } = createRequire(import.meta.url)('playwright');
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--enable-unsafe-swiftshader', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--autoplay-policy=no-user-gesture-required'] });
  const errors = [];
  const shot = (p, n) => process.env.SHOTS && p.screenshot({ path: `${process.env.SHOTS}/hangar-${n}.png` });
  const open = async (touch, more = '') => {
    const p = await b.newPage({ viewport: { width: 844, height: 390 }, hasTouch: touch, isMobile: touch });
    p.setDefaultTimeout(80000);
    p.on('pageerror', (e) => errors.push(e.stack));
    await p.goto(url + '?level=4' + more);
    await p.waitForFunction(() => window.__game?.stats.frames > 1);
    return p;
  };
  const menu = (p, a) => p.evaluate((a) => document.querySelector(`#menus [data-action="${a}"]`).click(), a);
  const H = (p, f, a) => p.evaluate(`(${f})(__game.level4.hangar, ${JSON.stringify(a ?? null)})`);
  // stand them in front of that tank, then run at it as anybody would
  const front = (p, seat) => H(p, (h, seat) => { const w = h.walkers.get(h.room.pilots[h.room.mine]), t = h.tanks[seat], a = t.hog.heading, far = t.size.z / 2 + 2; (w.x = t.root.position.x + Math.sin(a) * far), (w.z = t.root.position.z + Math.cos(a) * far), (w.y = h.course.height(w.x, w.z)); }, seat);
  const solo = async () => {
    const p = await open(false);
    await menu(p, 'play'), await menu(p, 'solo');
    await p.waitForFunction(() => __game.level4?.hangar?.walkers.size === 8);
    await p.waitForTimeout(1500), await shot(p, 'start');
    const z = await H(p, (h) => h.walkers.get(h.room.pilots[0]).z);
    await p.keyboard.down('w');
    await p.waitForFunction((z) => { const h = __game.level4.hangar; return h.walkers.get(h.room.pilots[0]).z < z - 2; }, z);
    await front(p, 3), await p.waitForTimeout(150), await shot(p, 'near');
    assert.ok(await H(p, (h) => !h.walkers.get(h.room.pilots[h.room.mine]).f.root.visible)); // (through your own eyes)
    await p.waitForFunction(() => __game.level4.hangar.room.aboard & 8);
    // (everybody in the armour they had for level 3's last fight, with their gun)
    assert.ok(await H(p, (h) => [...h.walkers.values()].every((w) => w.kit?.under.visible && w.gun)));
    await p.waitForFunction(() => { const h = __game.level4.hangar; return h.walkers.get(h.room.pilots[3]).t > 0.45; }), await shot(p, 'hop');
    await p.keyboard.up('w');
    assert.equal(await H(p, (h) => h.room.mine), 3);
    for (const k of [0.3]) await p.waitForFunction((k) => __game.level4.hangar.tanks[3].k > k, k), await shot(p, 'change' + k);
    // round it goes: off, over to a target, a slide, and the guns
    const T = (seat, f) => p.waitForFunction(`(${f})(__game.level4.hangar.tanks[${seat}])`);
    await T(3, (t) => t.k === 1);
    await p.waitForTimeout(1200), await p.keyboard.down('w'), await T(3, (t) => t.hog.speed > 12), await shot(p, 'drive');
    // (the most it slides, watched from in there: it's over before anybody out here could look)
    await p.evaluate(() => { const h = __game.level4.hangar, { hog } = h.tanks[3]; hog.put(24, 10, 0), hog.v.set(0, 0, 18), (window.most = 0); const step = hog.step; hog.step = (...q) => { step.apply(hog, q), (window.most = Math.max(window.most, hog.drift)); }; });
    await p.keyboard.down(' '), await p.keyboard.down('d'), await p.waitForFunction(() => window.most > 4), await shot(p, 'slide');
    for (const k of ['w', ' ', 'd']) await p.keyboard.up(k);
    await H(p, (h) => { const t = h.tanks[3], o = h.guns.stands[0]; t.hog.put(o.at.x, o.at.z - 30, 0); }), await p.waitForTimeout(400);
    // (looking at it, as the mouse would)
    await H(p, (h) => h.aimAt(0, 0.02)), await p.waitForTimeout(500);
    await p.evaluate(() => (__game.level4.hangar.grip.mouse = true)), await p.waitForTimeout(250), await shot(p, 'fire');
    await p.waitForFunction(() => __game.level4.hangar.guns.stands[0].hp <= 0), await p.evaluate(() => (__game.level4.hangar.grip.mouse = false));
    // (its engine's going, up through the gears, and its roar's its own: js/tank-sound.js)
    assert.ok(await H(p, (h) => h.tanks[3].motor?.E.rev > 0 && h.sounds().ctx.state === 'running'));
    // (and the driving song's going: js/drive-music.js)
    await p.waitForFunction(() => __game.level4.hangar.song()?.playing);
    // (and you can hear it: it once played at nothing, and this was happy)
    await p.waitForFunction(() => {
      const { out } = __game.level4.hangar.song(), a = (window.ears ??= (() => { const a = out.context.createAnalyser(); return (a.fftSize = 8192), out.connect(a), a; })()), heard = new Float32Array(a.fftSize);
      a.getFloatTimeDomainData(heard);
      return Math.hypot(...heard) / Math.sqrt(heard.length) > 0.01;
    });
    await p.keyboard.press('q'), await T(3, (t) => t.roar > 0.2 && t.roar < 1), await shot(p, 'roar');
    assert.ok(await H(p, (h) => h.sounds().roaring.has(3)));
    // and what it looks like: rings of it, out of its own mouth, and then nothing left of them (js/roar-burst.js)
    await p.waitForFunction(() => { const { roars: { rings }, tanks } = __game.level4.hangar, mine = rings.filter((r) => r.seat === 3); return mine.length > 1 && mine.every((r) => r.at.distanceTo(tanks[3].root.position) < 60); });
    await T(3, (t) => t.roar > 6), await p.waitForFunction(() => !__game.level4.hangar.roars.rings.length);
    // out of that one, and into another
    await p.keyboard.press('e'), await p.waitForFunction(() => __game.level4.hangar.room.aboard === 0);
    await front(p, 7);
    for (let i = 0; i < 20 && !(await H(p, (h) => h.room.aboard)); i++) await p.waitForTimeout(600), await p.keyboard.press('e');
    await p.waitForFunction(() => __game.level4.hangar.room.aboard === 128 && __game.level4.hangar.tanks[7].k === 1 && __game.level4.hangar.tanks[3].k === 0);
    assert.ok(await H(p, (h) => !h.tanks[3].motor && h.tanks[7].motor));
    await front(p, 7);
    // (Esc for your pointer, and Play's still there to press)
    await p.evaluate(() => document.exitPointerLock()), await p.waitForSelector('#hangar .esc'), await shot(p, 'esc-room');
    // (and while that's up, not a sound out of any of them: js/tank-sound.js hush())
    await p.waitForTimeout(400), assert.ok(await H(p, (h) => h.sounds().bus.gain.value < 0.02 && !h.song().playing), 'the tanks and the song go quiet while it is paused');
    await p.click('[data-go]');
    await p.waitForFunction(() => __game.level4.hangar.tanks.filter((t) => t.k === 1).length >= 5), await shot(p, 'all');
    await p.waitForFunction(() => __game.level4.story && !__game.level4.hangar);
    const crew = await p.evaluate(() => __game.level4.show.people.crew.map((c) => c.char));
    assert.equal(new Set(crew).size, 8), assert.equal(await p.evaluate(() => __game.level4.seat), 7);
    await p.waitForTimeout(1200), await shot(p, 'combine');
    await p.waitForFunction(() => !__game.level4.story);
    await p.waitForSelector('.yog-status');
    assert.match(await p.locator('.limb-camera').innerText(), /left hip/i); // (the seat they chose)
    await p.click('[data-mode=menu]'), await p.waitForSelector('#start-at');
    assert.equal(await p.locator('#hangar').count(), 0);
    console.log('On your own: run, in, drive, slide, shoot, out, into another, all eight, combine, and the fight in your own seat OK');
    await p.close();
  };
  const together = async () => {
    const [h, g] = await Promise.all([open(false), open(true)]);
    for (const p of [h, g]) await menu(p, 'play'), await menu(p, 'coop');
    await menu(h, 'roomHost');
    await h.waitForSelector('#brawl[data-phase=lobby]');
    const code = await h.locator('#room').innerText();
    await g.fill('#menus [name=code]', code), await g.evaluate(() => document.querySelector('#menus [data-room-form] button[type=submit]').click());
    for (const p of [h, g]) await p.waitForFunction(() => __game.level4?.hangar?.walkers.size === 2);
    await g.tap('[data-leave]'), await g.waitForSelector('#hangar .esc'), await g.tap('[data-back]'), await g.waitForSelector('#hangar .esc', { state: 'hidden' });
    await g.waitForTimeout(800), await shot(g, 'phone');
    // the guest takes the seat that's being kept for the host (the right thigh): they swap
    await front(g, 6), await g.tap('[data-jump]');
    for (const p of [h, g]) await p.waitForFunction(() => __game.level4.hangar.room.aboard === 64 && __game.level4.hangar.tanks[6].k === 1);
    assert.equal(await H(g, (x) => x.room.mine), 6), assert.equal(await H(h, (x) => x.room.mine), 3);
    await shot(h, 'theirs');
    // it goes, and everybody sees it go, and where it's pointing
    await g.waitForTimeout(1300);
    const thumb = await g.context().newCDPSession(g), stick = (type, x, y) => thumb.send('Input.dispatchTouchEvent', { type, touchPoints: x ? [{ x, y }] : [] });
    await stick('touchStart', 120, 260), await stick('touchMove', 120, 200);
    for (const p of [g, h]) await p.waitForFunction(() => __game.level4.hangar.tanks[6].hog.p.z > 2 && __game.level4.hangar.tanks[6].hog.speed > 6);
    await shot(g, 'phone-drive'), await stick('touchEnd');
    await g.evaluate(() => (__game.level4.hangar.grip.fire = true)), await h.waitForFunction(() => __game.level4.hangar.tanks[6].gun.spin > 0.5), await g.evaluate(() => (__game.level4.hangar.grip.fire = false));
    const where = (p) => H(p, (x) => x.tanks[6].hog.p.toArray());
    await g.waitForFunction(() => Math.abs(__game.level4.hangar.tanks[6].hog.speed) < 0.3), await h.waitForTimeout(700);
    const [a, b] = [await where(g), await where(h)];
    assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 0.4, 'the same place on both: ' + a + ' | ' + b);
    // and out again, and the tank's nobody's
    await g.tap('[data-out]');
    for (const p of [h, g]) await p.waitForFunction(() => __game.level4.hangar.room.aboard === 0 && __game.level4.hangar.tanks[6].k === 0);
    await front(g, 2), await g.waitForTimeout(500), await g.tap('[data-jump]');
    await front(h, 0), await h.keyboard.press('Space');
    for (const p of [h, g]) await p.waitForFunction(() => __game.level4.hangar.room.aboard === 5);
    await h.evaluate(() => document.querySelector('#brawl [data-action=play]').click());
    for (const p of [h, g]) await p.waitForSelector('#brawl[data-phase=link]', { state: 'attached' });
    const crews = [];
    for (const p of [h, g]) await p.waitForFunction(() => !__game.level4.hangar), crews.push(await p.evaluate(() => __game.level4.show.people.crew.map((c) => c.char)));
    assert.deepEqual(crews[0], crews[1]);
    assert.equal(await g.evaluate(() => __game.level4.room.mine), 2);
    console.log('Two of you: swapped, driven, out again, in, and the same crew on both OK');
  };
  // From Wellington to Eastbourne (js/harbour-course.js; scripts/test-harbour.mjs drives all of it)
  const road = async () => {
    const [h, g] = await Promise.all([open(false, '&mode=harbour'), open(true)]);
    for (const a of ['play', 'solo']) await menu(h, a);
    await h.waitForFunction(() => __game.level4?.hangar?.walkers.size === 8);
    assert.equal(await h.locator('[data-go]').count(), 0);
    await front(h, 6), await h.keyboard.press('e');
    await h.waitForFunction(() => __game.level4.hangar.tanks[6].k === 1), await h.waitForTimeout(1200);
    await h.keyboard.down('w'), await h.waitForFunction(() => __game.level4.hangar.tanks[6].hog.speed > 6), await h.keyboard.up('w');
    await h.waitForFunction(() => __game.level4.hangar.room.aboard === 255); // (the rest of them, once you're off)
    // on: they come too; into the harbour, and out; and at the end of it, nothing
    const on = (d, side = 0) => H(h, (x, [d, side]) => { const [a, b, yaw] = x.course.at(d), { hog } = x.tanks[6]; hog.put(a - Math.cos(yaw) * side, b + Math.sin(yaw) * side, yaw), x.aimAt(yaw, 0.1); }, [d, side]);
    await on(420), await h.waitForFunction(() => __game.level4.hangar.tanks.every((t) => __game.level4.hangar.course.along(t.hog.p) > 200));
    await shot(h, 'road');
    await on(2270, 250), await h.waitForFunction(() => { const x = __game.level4.hangar, { hog } = x.tanks[6]; return x.course.along(hog.p) > 2200 && hog.p.y > 3; });
    await on(4225), await h.keyboard.down('w'), await h.waitForFunction(() => __game.level4.hangar.course.along(__game.level4.hangar.tanks[6].hog.p) > 4255), await h.waitForTimeout(5000);
    assert.ok(await h.evaluate(() => __game.level4.hangar.on && !__game.level4.story)), await h.keyboard.up('w'), await shot(h, 'eastbourne');
    // (Esc: it all stops, and whose map it was is in there, and nowhere else)
    await h.evaluate(() => document.exitPointerLock()), await h.waitForFunction(() => !document.pointerLockElement);
    if (await h.locator('#hangar .esc').isHidden()) await h.keyboard.press('Escape');
    await h.waitForSelector('#hangar .esc'), assert.match(await h.locator('#hangar .esc').innerText(), /OpenStreetMap/), assert.equal(await h.getByText('OpenStreetMap').count(), 1), await shot(h, 'esc');
    await h.click('[data-back]'), await h.waitForSelector('#hangar .esc', { state: 'hidden' });
    await h.evaluate(() => document.exitPointerLock()), await h.waitForSelector('#hangar .esc');
    const sounds = await h.evaluateHandle(() => __game.level4.hangar.sounds());
    await h.click('[data-quit]'), await h.waitForSelector('#start-at');
    await h.waitForTimeout(400), assert.ok(await sounds.evaluate((s) => !s || s.bus.gain.value < 0.02), 'and none once you have quit');
    assert.ok(await h.evaluate(() => !__game.ps1.fine));
    // and with somebody who hadn't picked it
    for (const p of [g, h]) await menu(p, 'play'), await menu(p, 'coop');
    await menu(h, 'roomHost'), await h.waitForSelector('#brawl[data-phase=lobby]');
    const code = await h.locator('#room').innerText();
    await g.fill('#menus [name=code]', code), await g.evaluate(() => document.querySelector('#menus [data-room-form] button[type=submit]').click());
    for (const p of [h, g]) await p.waitForFunction(() => __game.level4?.hangar?.course.name === 'harbour' && __game.level4.hangar.walkers.size === 2);
    assert.ok(await h.locator('#brawl [data-action=play]').isHidden());
    await front(g, 7), await g.tap('[data-jump]'), await g.waitForFunction(() => __game.level4.hangar.tanks[7].k === 1), await g.waitForTimeout(1200);
    await H(g, (x) => { const [a, b, yaw] = x.course.at(900); x.tanks[7].hog.put(a, b, yaw); });
    await h.waitForFunction(() => { const x = __game.level4.hangar; return Math.abs(x.course.along(x.tanks[7].hog.p) - 900) < 12; });
    console.log('Wellington to Eastbourne: the party follows, in and out of the harbour, nothing at the end, and the same road for both of you OK');
  };
  // (ONLY=solo, together or road: just that one)
  const all = { solo, together, road };
  try { for (const [k, f] of Object.entries(all)) if (!process.env.ONLY || process.env.ONLY === k) await f(); assert.deepEqual(errors, []); } catch (e) { console.log(errors); throw e; } finally { await b.close(); }
}
