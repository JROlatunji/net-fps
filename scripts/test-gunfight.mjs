// The rules of level 3's last fight as a gunfight (docs/level-3-gunfight.md; js/gunfight.js, foes.js, bosses.js): node scripts/test-gunfight.mjs    ONLY=lid,dome: just those
// (Whether people could get through it: scripts/test-gunfight-people.mjs)
import assert from 'node:assert/strict';
import { BotTeam } from '../js/bot.js';
import { DECKS_CP } from '../js/deckplan.js';
import { STATION } from '../js/level3.js';
import { WATCHER, WISHER, CANDLE, CHAPERONE, GLUTTON, KNEELER, PALLBEARER, SINGER, SPACER, USHER, damageHotdog, spawnHotdog } from '../js/horde.js';
import { P, burst, add, addPair, addSinger, doing, dropDome, lightOf, shield, slot } from '../js/foes.js';
import { T, layFive, packFive } from '../js/gunfight.js';
import { BOOM, D, DARK, SAYS, SHORT, lasts } from '../js/doomed.js';
import { W, going } from '../js/homeward.js';
import { LINES, lineTime } from '../js/grace.js';
import { NOPE } from '../js/guns.js';
import { once } from '../js/overheard.js';
import { LENGTHS } from '../js/voice-lengths.js';
import { bossGone, wakeBoss } from '../js/bosses.js';
import { chaperone, warded } from '../js/rites.js';
import { CLEAN, aimAt, cleanly, looks, need, tied } from '../js/gaze.js';
import { flight } from '../js/fivebot.js';
import { addWall, postOf } from '../js/lidwall.js';
import { target } from '../js/fivebot.js';
import { clearLine, groundUnder, rayWall, solidAt } from '../js/geo.js';
import { BURNS, BURN_GATES, COLUMNS, COLUMN_GATES, COVER_GATES, CRATES, HILL, inRing, LOW, ISLES, PLUG, TIERS, isleAt, VEIL_GATES, Z } from '../js/tiers.js';
import { PLAN, SPOT, keysFor, muster, sorts, waves } from '../js/ranks.js';
import { U } from '../js/vurst.js';
import { BALANCE, EASE, easeOf } from '../js/cakebalance.js';
import { C, stalls } from '../js/concert.js';
import { addPlayer, applyInput, createWorld, parseInput, tickWorld, worldEntities } from '../js/sim.js';

const DT = 1 / 60;
const game = (who = ['groom'], leg = null) => {
  const w = createWorld({ seed: 4, map: STATION, startCp: DECKS_CP });
  who.forEach((c, i) => addPlayer(w, 'p' + i, undefined, c));
  while (['ambush', 'nearly'].includes(w.dir.stage)) (w.dir.t = 99), tickWorld(w, 1 / 60);
  const seen = [];
  let from = 0;
  const input = {};
  const run = (s, rate = 60) => { for (let n = 0; n < Math.round(s * rate); n++) { for (const id of w.players.keys()) applyInput(w, id, parseInput({ f: 0, s: 0, yaw: 0, pitch: 0, dt: DT, ...(input[id] ?? {}) })); tickWorld(w, 1 / rate); for (const e of w.log) if (e.seq > from) (from = e.seq), seen.push(e); } };
  const at = (i, x, y, z) => Object.assign(w.players.get('p' + i).m, { x, y, z: Z(z), vx: 0, vy: 0, vz: 0, g: 1 });
  run(0.3), at(0, 0, 0, 3), (w.dir.dk.hit = true), run(0.1);
  const V = w.dir.dk;
  assert.equal(V.act, 'fight');
  // (nothing coming but what a test asks for)
  const quiet = () => { for (let i = 0; i < w.horde.used; i++) if (w.horde.on[i]) (w.horde.on[i] = 0), w.horde.alive--; V.f.all.clear(), (V.orbs = []), (V.loose = []); };
  // (nobody left would bring the next of them on: gunfight.js T.early)
  if (leg !== null) quiet(), Object.assign(V, { leg, started: true, legT: 0, calm: -1e9, spent: -1e9 });
  const put = (kind, x, y, z, more) => { const f = add(w, V, kind, x, y, Z(z), more); return f; };
  const what = (k) => seen.filter((e) => e.what === k);
  // from [x, y, z], at a spot: aimed, and one shot
  const shoot = (i, to, secs = 0.12) => { const { m } = w.players.get('p' + i); const [x, y, z] = to; input['p' + i] = { yaw: Math.atan2(-(x - m.x), -(z - m.z)), pitch: Math.atan2(y - m.y - 1.6, Math.hypot(x - m.x, z - m.z)), atk: true }; run(secs); input['p' + i] = { ...input['p' + i], atk: false }; };
  const light = (f) => lightOf(V, w.horde, slot(w.horde, f.id));
  // (as it is once he's landed: nothing in the way)
  const bare = () => { for (const q of [...COVER_GATES, ...COLUMN_GATES]) w.gates[q] = 0; };
  return { bare, w, V, run, at, put, input, seen, what, shoot, light, quiet, h: w.horde, i: (f) => slot(w.horde, f.id), P: (n) => w.players.get('p' + n) };
};
const near = (a, b, by, why) => assert.ok(Math.abs(a - b) <= by, `${why}: ${a}, not ${b}`);
const hold = (g, f) => { doing(f, 'reel', 99); }; // (stood still)

const TESTS = {
  // the ship, on its way home: no part of it's ever in the station again (his, Dec 29: it went through it)
  leaving() {
    const [BERTH, SHIP, END] = [18.6, 0.62, 15.4]; // rescue.js; and the end of the station you dock at (opening.js PORT)
    for (let s = 0; s < W.aboard - W.leave; s += 0.02) {
      const { z, tip, on, burn } = going(s), a = 2 * tip;
      const [up, out] = [Math.cos(a), Math.sin(a)]; // (the way it's pointing)
      let near = Infinity;
      // (up it, and round it: its body, 4.3 m, and its fins, 6.4 at the bottom; what's coming out of the end of it; and the ring it docks by)
      for (let h = -20; h <= 20; h += 1) for (const r of h < -14 ? [-6.4, 6.4] : [-4.3, 4.3]) near = Math.min(near, BERTH + z + on * out + SHIP * (h * out + r * up));
      if (burn > 0) near = Math.min(near, BERTH + z + on * out + SHIP * -46 * out);
      if (s > 0.8) assert.ok(near > (s < 1.6 ? END - 0.9 : END + 0.2), `${s.toFixed(2)} s: ${near.toFixed(1)}`);
    }
  },
  // Grace tells you to get the magnet up there the first time; and then not every time you wipe, only every fourth (his, Jan 1)
  again() {
    const g = game(['groom'], null);
    const said = () => g.seen.filter((e) => e.k === 'say' && e.id === 'five1').length;
    const got = [];
    for (let go = 0; go < 9; go++) {
      const was = said();
      g.run(2, 30);
      assert.equal(g.w.dir.total, go, 'that many wipes');
      got.push(said() - was + (go ? 0 : was));
      g.w.dir.dk.clock = 0.05, g.run(0.3, 30);
      for (let n = 0; n < 60 && g.w.dir.dk.act !== 'fight' || g.w.dir.total === go; n++) { g.run(1, 30); if (n > 58) break; }
    }
    assert.deepEqual(got, [1, 0, 0, 0, 1, 0, 0, 0, 1]);
  },
  // five minutes; and when it's gone, so's that go: and it's all five minutes again, from the way in
  clock() {
    const g = game(['groom'], 'bottom');
    near(g.V.clock, T.clock, 0.5, 'five minutes');
    g.run(2), near(g.V.clock, T.clock - 2.1, 0.3, 'and it goes');
    g.V.clock = 0.05, g.run(0.2);
    assert.equal(g.V.act, 'late'), assert.equal(g.what('late').length, 1);
    g.run(lasts(1) - 0.5), assert.equal(g.what('blank').length, 0), g.run(0.7), assert.equal(g.what('blank').length, 1, 'the screen goes off'), assert.equal(g.w.dir.dk.act, 'late', 'and it waits for that'), g.run(DARK + 0.5);
    // (what's said over it, the first time: and not on top of each other)
    assert.deepEqual(g.seen.filter((e) => /^doom/.test(e.id)).map((e) => e.id), SAYS.map(([, id]) => id)), SAYS.forEach(([t, id], i) => assert.ok(LINES[id] && t + lineTime(id) < (SAYS[i + 1]?.[0] ?? D.liberty) + 0.6, `${id} fits`));
    { const o = game(['groom'], 'bottom'); o.V.clock = 0.05, o.run(16, 30), assert.equal(o.seen.filter((e) => /^doom/.test(e.id)).length, SAYS.length, 'at the rate it really goes, too'); }
    assert.equal(g.w.dir.dk.leg, 'bottom'), near(g.w.dir.dk.clock, T.clock, 1.5, 'and it starts again');
    // (and every time after that, it's only New York, and off; and she says nothing over it)
    { const o = game(['groom'], 'bottom'), V = () => o.w.dir.dk; (o.w.dir.late = 1), (V().clock = 0.05), o.run(0.2), assert.equal(V().act, 'late'), assert.ok(lasts(2) < 5 && SHORT + lasts(2) > D.cave && BOOM < D.wave);
      o.run(lasts(2) + DARK + 0.5), assert.equal(V().act, 'fight'), assert.equal(o.what('blank').length, 1), assert.equal(o.seen.filter((e) => /^doom/.test(e.id)).length, 0); }
    // (as far up as you like, and everybody down: the same. No checkpoints)
    Object.assign(g.w.dir.dk, { leg: 'hill', clock: 40 }), g.at(0, 0, 4, 60.5), Object.assign(g.w, { fail: 0.05 }), g.run(1);
    assert.equal(g.w.dir.dk.leg, 'bottom'), near(g.w.dir.dk.clock, T.clock, 1.5, 'you never got off the bottom');
    near(g.P(0).m.y, 0, 0.1, 'from the way in'), assert.equal(g.w.dir.dk.ease, easeOf(2), 'and fewer of them each time');
  },
  // what's in front of a lid stops at it; from the side it doesn't, nor through the slot while it's open; and the gauntlet knocks it out of the way
  lid() {
    const g = game(['groom'], 'bottom');
    g.at(0, 0, 0, 3);
    const f = g.put(PALLBEARER, 0, 0, 11, { cd: 99 });
    g.h.yaw[g.i(f)] = Math.PI, doing(f, 'open', 0), g.run(0.02), doing(f, 'reel', 99);
    const [x, y, z] = g.light(f);
    const ray = (o, to) => { const v = to.map((q, k) => q - o[k]); const l = Math.hypot(...v); return shield(g.V, g.h, o, v.map((q) => q / l), l); };
    assert.equal(ray([0, 1.6, Z(3)], [x, y, z])?.what, 'lid', 'from the front');
    assert.equal(ray([7, 1.6, z], [x, y, z]), null, 'from the side');
    assert.equal(ray([0, 1.6, Z(20)], [x, y, z]), null, 'from behind');
    f.do = 'open', assert.equal(ray([0, 1.6, Z(3)], [x, y, z]), null, 'through the slot'), assert.ok(ray([0, 1.6, Z(3)], [x, 0.8, z]), 'and only the slot'), (f.do = 'reel');
    const was = g.h.hp[g.i(f)];
    g.shoot(0, [x, 1, z], 0.5);
    assert.equal(g.h.hp[g.i(f)], was, 'it does nothing to it'), assert.ok(g.seen.some((e) => e.what === 'shot' && e.to.some((q) => q[3] === 3)));
    g.at(0, 0, 0, 8.6), (g.input.p0 = { ml: 1 }), g.run(0.4);
    assert.ok(!(f.aside > 0) && g.h.hp[g.i(f)] === was, 'nor does the gauntlet, from in front'), assert.ok(g.seen.some((e) => e.what === 'blast' && e.to.some((q) => q[3] === 3)));
    for (const z of [9.4, 10.2]) g.at(0, 0, 0, z), g.run(1.8), (g.input.p0 = { ml: (g.input.p0.ml ?? 0) + 1 }), g.run(0.4), assert.equal(g.h.hp[g.i(f)], was, `nor from ${11 - z} m`);
    g.at(0, 0, 0, 12.8), (g.P(0).m.yaw = Math.PI), g.run(1.8), (g.input.p0 = { ml: g.input.p0.ml + 1, yaw: Math.PI }), g.run(0.4);
    assert.ok(g.h.hp[g.i(f)] < was, 'from behind it does');
  },
  // nothing gets into a dome; you do, and it costs you; and with its Watcher dead it's gone, and they're all reeling
  dome() {
    const g = game(['groom', 'maid'], 'bottom');
    const f = dropDome(g.w, g.V, [0, 0, Z(12)]);
    const u = g.put(USHER, 1.2, 0, 12.5); hold(g, u);
    g.at(0, 0, 0, 3), g.at(1, 24, 0, 3), g.run(1.3), assert.equal(f.dome, 1);
    const full = g.h.hp[g.i(f)];
    const l = g.light(f);
    g.shoot(0, l.slice(0, 3), 0.6);
    assert.equal(g.h.hp[g.i(f)], full, 'from outside');
    // (whatever it is, for as long as you like, and whoever's in there with it)
    for (const cause of ['gun', 'cast', 'boom', 'soak']) damageHotdog(g.h, g.i(f), 99999, 0, 0, 0, 0, g.w.events, [...g.w.players.keys()][1], cause, g.w.time), damageHotdog(g.h, g.i(f), 99999, 0, 0, 0, 0, g.w.events, null, 'boom', g.w.time);
    damageHotdog(g.h, g.i(u), 99999, 0, 0, 0, 0, g.w.events, [...g.w.players.keys()][1], 'gun', g.w.time);
    assert.ok(g.i(f) >= 0 && g.i(u) >= 0 && f.dome === 1, 'nothing gets in');
    g.P(0).c.hp = g.P(0).c.maxHp, g.at(0, 0, 0, 10.4), g.run(1);
    assert.equal(g.P(0).c.hp, g.P(0).c.maxHp, 'being in there costs you nothing');
    const out = g.put(USHER, 12, 0, 12); hold(g, out); const was = g.h.hp[g.i(out)];
    g.shoot(0, g.light(out).slice(0, 3), 0.4), assert.equal(g.h.hp[g.i(out)], was, 'and nothing gets out of it');
    g.shoot(0, g.light(f).slice(0, 3), 0.9);
    assert.equal(g.i(f), -1, 'from inside'), assert.equal(g.what('glass').length, 1);
    assert.ok(g.i(u) < 0 || u.do === 'reel' || g.what('shell'), 'and they reel');
  },
  // an icing shell: any gun breaks it, nothing gets to who's in it till then, and then they reel
  shell() {
    const g = game(['groom'], 'bottom');
    const f = g.put(USHER, 0, 0, 10, { shell: 100, led: 1 });
    hold(g, f);
    const i = g.i(f);
    const was = g.h.hp[i];
    damageHotdog(g.h, i, 60, 0, 0, 0, 0, g.w.events, 'p0', 'gun', 0), assert.equal(g.h.hp[i], was), assert.equal(f.shell, 40);
    damageHotdog(g.h, i, 60, 0, 0, 0, 0, g.w.events, 'p0', 'gun', 0), assert.equal(f.shell, 0), assert.equal(f.do, 'reel'), assert.equal(g.h.hp[i], was);
    damageHotdog(g.h, i, 60, 0, 0, 0, 0, g.w.events, 'p0', 'gun', 0), assert.equal(g.h.hp[i], was - 60);
  },
  // Franks: his lamp shot, his helmet's off; the Usher dead, he panics; and the magnet has all of their hats
  franks() {
    const g = game(['groom'], 'bottom');
    g.at(0, 0, 0, 3);
    const u = g.put(USHER, 8, 0, 14, { led: 1 });
    const f = g.put(SPACER, 0, 0, 9, { boss: u.id });
    hold(g, f), g.run(0.05);
    g.V.f.last = { by: 'p0', crit: true }, damageHotdog(g.h, g.i(f), 34, 0, 0, 0, 0, g.w.events, 'p0', 'gun', 0);
    assert.equal(f.hat, 0), assert.equal(f.do, 'grope'), assert.ok(g.i(f) >= 0, 'and he is still with us');
    g.run(5), assert.equal(f.hat, 2, 'back on, the wrong way round');
    g.at(0, 0, 0, 3), doing(f, 'go'), (u.shell = 0);
    damageHotdog(g.h, g.i(u), 9999, 0, 0, 0, 0, g.w.events, 'p0', 'gun', 0), g.run(0.05);
    assert.equal(f.do, 'panic');
  },
  // it goes off when it's shot, and has its friends; not you, if you're far enough off
  glutton() {
    const g = game(['groom'], 'bottom');
    g.at(0, 0, 0, 3);
    const f = g.put(GLUTTON, 0, 0, 14);
    const all = [-1, 1].map((x) => g.put(SPACER, x, 0, 15));
    all.forEach((q) => hold(g, q));
    const { hp } = g.P(0).c;
    damageHotdog(g.h, g.i(f), 999, 0, 0, 0, 0, g.w.events, 'p0', 'gun', 0), g.run(0.4);
    assert.ok(all.every((q) => g.i(q) < 0)), assert.equal(g.P(0).c.hp, hp);
  },
  // a Chorister: 2 s, and it's got you. Behind something it hasn't; and shoot its light and it's lost it
  sniper() {
    const g = game(['groom'], 'bottom');
    g.bare(), g.at(0, 0, 0, 5);
    g.V.wrecks = [1]; // (the one that can see you from there: the other one can't)
    const f = addSinger(g.w, g.V);
    g.run(1.5), (f.cd = 0);
    let t = 0;
    while (f.do !== 'sing' && t < 5) g.run(0.05), (t += 0.05);
    assert.equal(f.do, 'sing');
    const { hp } = g.P(0).c;
    g.run(P.sing.rise - 0.3), assert.equal(g.P(0).c.hp, hp, 'not yet'), g.run(0.6), assert.ok(g.P(0).c.hp < hp - 20, 'now');
    g.P(0).c.hp = hp, (f.cd = 0), (t = 0);
    while (f.do !== 'sing' && t < 6) g.run(0.05), (t += 0.05);
    g.V.f.last = { by: 'p0', crit: true }, damageHotdog(g.h, g.i(f), 20, 0, 0, 0, 0, g.w.events, 'p0', 'gun', 0);
    assert.equal(f.do, 'reel'), g.run(2.2), assert.equal(g.P(0).c.hp, hp);
  },
  // mustard, and it's yours; the concoction, and whoever's stood in it melts; pink champagne, and it takes its friends with it. None of them does anything to you
  elements() {
    for (const [who, check] of [['caterer', (g, f) => (assert.ok(f.ally > 0 && g.i(f) >= 0), g.run(P.mustard + 0.5), assert.equal(g.i(f), -1))], ['bartender', (g, f, o) => (assert.equal(g.V.f.goo.length, 1), g.run(1.5), assert.equal(g.i(o), -1))], ['bestman', (g, f, o) => assert.equal(g.i(o), -1)]]) {
      const g = game([who], 'bottom');
      g.at(0, 0, 0, 3);
      const f = g.put(SPACER, 0, 0, 10, { hat: 0 });
      const o = g.put(SPACER, 1, 0, 10.6, { hat: 0 });
      hold(g, f), hold(g, o), (g.h.hp[g.i(f)] = 5), g.run(0.05);
      const { hp } = g.P(0).c;
      const l = g.light(f);
      g.shoot(0, l.slice(0, 3), 0.1);
      assert.ok(g.what(who === 'caterer' ? 'mustard' : who === 'bartender' ? 'goo' : 'cork').length, who);
      check(g, f, o), assert.equal(g.P(0).c.hp, hp, who + ': not you');
    }
  },
  // kill one of the Couple, and the other's lost it
  couple() {
    const g = game(['groom'], 'bottom');
    g.bare();
    const [a, b] = addPair(g.w, g.V, [0, 0, Z(14)]);
    g.P(0).c.invincible = true, g.run(3);
    const [i, j] = [g.i(a), g.i(b)];
    assert.ok(Math.hypot(g.h.x[i] - g.h.x[j], g.h.z[i] - g.h.z[j]) < 5, 'hand in hand');
    for (let n = 0; n < 3; n++) damageHotdog(g.h, i, 400, 0, 0, 0, 0, g.w.events, 'p0', 'gun', 0);
    g.run(0.1), assert.equal(b.mad, 1), assert.equal(b.shell, 0), assert.equal(g.what('widow').length, 1);
  },
  // Vurst goes through what's low; and a wall, and he's stuck, and that's when he's hurt
  vurst() {
    const g = game(['groom'], 'vurst');
    g.at(0, 20, 0, 3), g.run(0.1);
    const L = g.V.boss ?? wakeBoss(g.w, g.V, 'vurst', 1);
    const i = () => slot(g.h, L.id);
    const hit = (n) => { const was = [L.shield, L.hp]; damageHotdog(g.h, i(), n, 0, 0, 0, 0, g.w.events, 'p0', 'gun', 0); return [was[0] - L.shield, was[1] - L.hp]; };
    // he comes from a long way back, through the veil, and down; and there's no touching him till he has
    assert.equal(L.do, 'emerge'), assert.ok(-182 - g.h.z[i()] > 34 && g.h.y[i()] >= 2, 'behind it'), assert.deepEqual(hit(50), [0, 0]);
    for (const [s, what] of [[2.6, 'grip'], [0.8, 'rip'], [1, 'slam']]) g.run(s), assert.equal(g.what(what).length, 1, what);
    g.run(1.4), assert.ok(-182 - g.h.z[i()] < 23 && g.h.y[i()] < 0.2, 'and down with you');
    const c = g.P(0).c;
    const make = (what, stage = 0) => { (L.do = 'go'), (L.cd = 0), (L.stage = stage), (g.V.f.waves = []); for (let n = 0; n < 900 && L.do !== what; n++) { (L.do = 'go'), (L.cd = 0), (L.last = ''), (g.h.x[i()] = 0), (g.h.z[i()] = Z(12)), (g.h.yaw[i()] = Math.PI), (c.hp = 150), (c.down = 0), g.run(1 / 60); } assert.equal(L.do, what); (g.h.x[i()] = 0), (g.h.z[i()] = Z(12)); };
    // everything he does, he shows you first; and it hurts, if you're there; and it doesn't, if you're not
    for (const [what, at, off, long] of [['wind', [0, 3], [9, 11], 2.6], ['raise', [0, 6], [22, 3], 1.4], ['sweep', [0, 7.5], [0, 1.5], 1], ['rend', [0, 3], [24, 12], 1.6]]) for (const there of [true, false]) {
      g.at(0, ...[at[0], 0, at[1]]), make(what), assert.ok(g.what('warn').at(-1).w === what && g.what('warn').at(-1).long > 0.5 && g.what('warn').at(-1).long < 2, 'a warning');
      if (what === 'wind') g.run(0.8);
      if (!there) g.at(0, off[0], 0, off[1]);
      c.hp = 150; const at0 = c.hp;
      for (let t = 0; t < long; t += 0.05) { if (there && what !== 'raise') g.at(0, at[0], 0, at[1]); g.run(0.05); if (c.hp < at0 || c.down) break; }
      assert.ok(there ? at0 - c.hp > 12 : c.hp === at0, `${what}: ${there ? 'there' : 'not there'}, ${at0 - c.hp}`);
    }
    // what comes up out of the deck stays up: it hurts whoever's stood in it, for as long as it's there, and nobody between them, or over them, or once it's gone
    {
      (c.invincible = false), (g.V.f.teeth = []), g.at(0, 0, 0, 3), make('rend'), g.at(0, 24, 0, 12), (L.lanes = [Math.PI]), g.run(1.25), assert.equal(g.V.f.teeth.length, 1), (L.cd = 99);
      const hurt = (x, y, z, s) => { (c.hp = 150), (c.down = 0); for (let t = 0; t < s; t += 0.05) g.at(0, x, y, z), g.run(0.05), (L.do = 'go'), (L.cd = 99); return 150 - c.hp; };
      assert.equal(hurt(2.5, 0, 3, 0.6), 0, 'beside it'), assert.equal(hurt(0, 1.6, 3, 0.1), 0, 'over it');
      const one = hurt(0, 0, 3, 1);
      assert.ok(one >= 15 && one <= 25, 'in it, for a second: ' + one);
      hurt(24, 0, 12, 1.2), assert.ok(hurt(0, 0, 3, 0.5) > 5, 'and still'), hurt(24, 0, 12, 1);
      assert.equal(g.V.f.teeth.length, 0), assert.equal(hurt(0, 0, 3, 0.5), 0, 'and then it has gone');
      g.at(0, 0, 0, 3), make('rend'), g.at(0, 24, 0, 12), g.run(1.25), assert.equal(g.V.f.teeth.length, 1), (L.do = 'dying'), (L.t = 1), g.run(0.05), assert.equal(g.V.f.teeth.length, 0, 'with him');
      (L.do = 'go'), (L.cd = 9), (L.hp = L.max);
    }
    // his skin first; and then he's down, and it's him; and a third of the wall goes with each third of him
    g.at(0, 22, 0, 2), (c.invincible = true), Object.assign(L, { do: 'go', cd: 9, stage: 0, hp: L.max, shield: 100 }), (g.V.orbs = []);
    assert.equal(hit(20)[1], 0, 'not through that'), hit(1e4), assert.equal(L.do, 'stun'), g.run(0.05), assert.equal(g.what('bare').length, 1);
    assert.ok(hit(20)[1] > 10, 'now you can'), hit(L.part * 1.3), assert.equal(L.stage, 1), assert.equal(L.do, 'stun');
    g.run(U.stun + 1.7), assert.equal(L.shield, 0, 'and up again, with nothing on: he has had nothing to eat'), assert.ok(hit(20)[1] > 5);
    // a pillar: it stops him, and down it comes; and if he's no shield, so does he
    const [x0, x1, , z1] = COLUMNS[1];
    for (const [k, shield] of [[1, 50], [0, 0]]) {
      g.w.gates.column1 = 1; Object.assign(L, { do: 'charge', t: 3, hits: new Set(), shield, meal: null }), (g.h.x[i()] = (x0 + x1) / 2), (g.h.z[i()] = Z(z1 + 5)), (g.h.yaw[i()] = Math.PI);
      g.run(0.6), assert.equal(g.w.gates.column1, 0, 'down it comes'), assert.equal(L.do, k ? 'after' : 'stun');
    }
    // and when he goes, so does the veil: not before
    Object.assign(L, { do: 'stun', t: 3, stage: 2, shield: 0, hp: 5 }), hit(1e4), assert.equal(L.do, 'dying'), assert.equal(g.w.gates.veil0, 1), g.run(3.9), assert.equal(g.w.gates.veil0, 0), assert.equal(g.V.leg, 'middle');
  },
  // the hill: it charges while there's somebody in the ring, and waits if there isn't; a Kneeler at the plug takes it back a bit, but never past a quarter it's had; and at the end of it, that's it, whoever's left
  hill() {
    const g = game(['groom', 'maid'], 'plug');
    for (const p of g.w.players.values()) p.c.invincible = true;
    g.at(1, 20, 0, 5), g.at(0, 0, 4, 55), g.run(1), assert.equal(g.V.leg, 'plug');
    g.at(0, PLUG.x, 4, 63.4), g.run(0.1), assert.equal(g.V.leg, 'hill');
    const { V } = g;
    assert.equal(V.boss?.what, 'ghrill'), assert.equal(g.what('overture').length, 1), assert.equal(g.what('overture')[0].long, C.intro), assert.equal(g.what('muster').at(-1).n, 2, 'and there they all are, behind you');
    const clear = () => { for (const f of [...V.f.all.values()]) if (f.kind !== WATCHER) V.f.all.delete(f.id); for (let i = 0; i < g.h.used; i++) if (g.h.on[i] && g.h.id[i] !== V.boss?.id) (g.h.on[i] = 0), g.h.alive--; V.con.over = true, (V.orbs = []); };
    clear(), g.at(0, HILL.x, 4, 60.5), g.run(1);
    const was = V.charge;
    g.run(4), near(V.charge - was, 4, 0.2, 'a second a second, with her there or not');
    g.at(0, 12, 4, 51), g.run(2), near(V.charge, was + 4, 0.2, 'nobody there');
    // one of them, after the plug
    const i = spawnHotdog(g.h, KNEELER, { kind: 'walk', x: 1, y: 4, z: Z(57), yaw: 0, spread: 0 }, true, g.w.rand); (g.h.y[i] = 4), (g.h.tgt[i] = 1), (V.charge = 20), (V.pulled = 1), (V.boss.stage = 1);
    g.at(0, 12, 4, 51), g.run(6), assert.ok(g.what('tug').length >= 2, 'it gets to it'), assert.ok(V.charge < 19 && V.charge >= T.hill.long * T.hill.pulls[0] - 0.01, `and it goes back: ${V.charge}`);
    for (let k = 0; k < 40; k++) g.run(0.5), g.at(0, 12, 4, 51); near(V.charge, T.hill.long * T.hill.pulls[0], 0.05, 'and no further back than that');
    clear(), g.at(0, HILL.x, 4, 60.5), (V.charge = T.hill.long - 0.1), g.run(0.4), assert.equal(V.act, 'fight', 'not with her still there'), bossGone(g.w, V), g.at(0, HILL.x, 4, 60.5), (V.charge = T.hill.long - 0.1), g.run(0.4), assert.equal(V.act, 'clear'), assert.equal(g.h.alive, 0);
    g.run(T.won + 0.5), assert.notEqual(g.w.dir.stage, 'decks');
  },
  // everybody on a tier's there at once: as many as it says, none of them a Frank, no Gluttons in a bubble; and nobody stood in anything, or on top of you
  ranks() {
    for (const n of [1, 2, 4, 8]) {
      const g = game(['groom', 'maid', 'caterer', 'bestman', 'dj', 'crasher', 'photo', 'ring'].slice(0, n), 'bottom');
      for (const tier of [1, 2]) {
        g.quiet(), (g.V.orbs = undefined);
        const [open, hid] = BALANCE[n].foes[tier];
        const orbs = muster(g.w, g.V, tier, [open, hid], n);
        const all = [...g.V.f.all.values()].filter((f) => f.kind !== WATCHER);
        const kneel = Array.from({ length: g.h.used }, (_, i) => i).filter((i) => g.h.on[i] && g.h.kind[i] === KNEELER);
        assert.equal(all.length + kneel.length, open + hid, `${n}, ${tier}: all of them`), assert.equal(orbs.length, keysFor(tier, hid, n).length);
        assert.ok(!all.some((f) => f.kind === SPACER)), assert.ok(all.every((f) => f.kind !== GLUTTON || !f.hid), 'no Gluttons in there');
        const in_ = (i) => orbs.some((o) => Math.hypot(g.h.x[i] - o.at[0], g.h.z[i] - o.at[2]) < o.R);
        assert.equal(all.filter((f) => f.hid).length + kneel.filter(in_).length, hid, 'so many in bubbles');
        for (const i of [...all.map(g.i), ...kneel]) assert.ok(!solidAt(g.h.x[i], g.h.y[i] + 0.8, g.h.z[i]) && Math.abs(groundUnder(g.h.x[i], g.h.z[i], g.h.y[i] + 0.6) - g.h.y[i]) < 0.1, 'stood on something, and not in it');
        assert.ok(g.h.alive <= 245, `${n}, ${tier}: ${g.h.alive}`);
      }
    }
    assert.equal(Object.values(sorts(1, 83)).reduce((a, b) => a + b), 83);
    assert.equal(easeOf(0), 1), assert.equal(easeOf(EASE.by), EASE.least), assert.equal(easeOf(50), EASE.least), near(easeOf(1) - easeOf(2), easeOf(3) - easeOf(4), 1e-9, 'a bit at a time');
  },
  // in a bubble they wait, whoever's about; till there's one of you in there with them. Kill its heart and they reel; leave it, and its time comes, and they're out
  waiting() {
    // (the Groom, Dec 31: “Enemies in a bubble should hide inside the bubble when it is up, not attacking the players until it pops or until a player enters their bubble”)
    const g = game(['groom', 'maid'], 'bottom');
    for (const p of g.w.players.values()) p.c.invincible = true;
    const o = muster(g.w, g.V, 0, [1, PLAN(2)[1]], 2, true).find((q) => q.key === 'E');
    const [x, z] = [o.at[0], -182 - o.at[2]];
    const there = () => { let n = 0; for (let i = 0; i < g.h.used; i++) if (g.h.on[i] && g.h.id[i] !== o.id && Math.hypot(g.h.x[i] - o.at[0], g.h.z[i] - o.at[2]) < o.R) n++; return n; };
    const hid = there();
    assert.ok(hid >= 3), g.at(0, x - o.R - 2, 0, z), g.at(1, 0, 0, 3), g.run(6), assert.equal(there(), hid, 'they hide'), assert.equal(o.awake, false), assert.equal(['bolt', 'windup', 'maul'].reduce((n, k) => n + g.what(k).length, 0), 0, 'and leave you be');
    // in there: they're on to you at once
    const hp = () => g.P(0).c.hp; g.P(0).c.invincible = false;
    let t = 0; for (; t < 5 && hp() >= g.P(0).c.maxHp; t += 0.05) g.at(0, x + 1.4, 0, z), g.run(0.05);
    assert.ok(t < 2.5, `they defend it: ${t.toFixed(1)} s`), (g.P(0).c.invincible = true);
    // out again, and so do they stop
    g.at(0, 0, 0, 3), g.run(2), assert.equal(o.awake, false), (g.seen.length = 0), g.run(3), assert.equal(g.what('windup').length, 0), assert.ok(there() >= hid - 1, 'back to hiding');
    // and once it's popped, whoever pops it, they come
    o.due = 0.1, g.run(0.4), assert.equal(g.what('glass').length, 1), g.run(6), assert.ok(there() < hid / 2, 'out they come');
  },
  // the bottom's bubbles: three sizes, each a problem of its own, and the wall's holding the two big ones up. Vurst comes down on one, and eats it; shoot his shield off and he runs for the next; get there first and he goes without (his plan, Dec 31)
  bubbles() {
    for (const n of [1, 2, 3, 4, 6, 8]) {
      const g = game(['groom', 'maid', 'caterer', 'bestman', 'dj', 'crasher', 'photo', 'ring'].slice(0, n), 'bottom');
      const orbs = muster(g.w, g.V, 0, PLAN(n), n, true);
      assert.deepEqual(orbs.map((o) => o.key).sort().join(''), n < 2 ? 'ACE' : 'ABCDEF');
      for (const [k, a] of orbs.entries()) { assert.ok(Math.abs(a.at[0]) - a.R > 9, 'the middle of it is clear'); for (const b of orbs.slice(k + 1)) assert.ok(Math.hypot(a.at[0] - b.at[0], a.at[2] - b.at[2]) >= a.R + b.R); }
      for (const f of g.V.f.all.values()) if (f.kind !== WATCHER) { const i = g.i(f); assert.ok(f.hid, 'everybody is in one'), assert.ok(!solidAt(g.h.x[i], g.h.y[i] + 0.8, g.h.z[i])); }
      const lids = [...g.V.f.all.values()].filter((f) => f.kind === PALLBEARER).length; assert.ok(lids <= Math.max(1, n), `${lids} lids for ${n}`);
      let loose = 0; for (const [, who] of waves(n, PLAN(n)[0])) loose += who.length; assert.ok(loose >= 12 && loose >= 6 * n, 'a mob of them');
      const [[at, first]] = waves(n, PLAN(n)[0]); assert.ok(at === 0 && first.length >= loose * 0.35 && first.filter((k) => k === 'kneeler').length > first.length * 0.6, 'and it starts at once, with the ones who run at you');
    }
    // the Chaperone in D: nothing touches the rest of them while she's there, in it or out of it
    const c = game(['groom', 'maid', 'caterer', 'bestman'], 'bottom');
    const D = muster(c.w, c.V, 0, PLAN(4), 4, true).find((o) => o.key === 'D');
    const hers = [...c.V.f.all.values()].filter((f) => f.hid === D.id), chap = hers.find((f) => f.kind === CHAPERONE), u = hers.find((f) => f.kind === USHER);
    const hurt = (f, by) => { const was = c.h.hp[c.i(f)]; damageHotdog(c.h, c.i(f), 40, 0, 0, 0, 0, c.w.events, 'p0', 'gun', 0); return by ? was - c.h.hp[c.i(f)] : 0; };
    c.w.players.forEach((p) => (p.c.invincible = true)), c.run(0.1), c.at(0, D.at[0] + 1.5, 0, -182 - D.at[2]), c.run(0.1), assert.equal(hurt(u, 1), 0);
    damageHotdog(c.h, c.i(chap), 1e5, 0, 0, 0, 0, c.w.events, 'p0', 'gun', 0), c.run(0.1), assert.ok(hurt(u, 1) > 20, 'till she is gone');
    // and there's a line from her to every one of them, and to nobody else; and it goes as far as it goes
    const l = game(['groom'], 'bottom'), E = muster(l.w, l.V, 0, PLAN(4), 4, true).find((o) => o.key === 'D');
    l.w.players.forEach((p) => (p.c.invincible = true)), l.at(0, 0, 0, 3), l.run(0.1);
    const mine = () => [...l.V.f.all.values()].filter((f) => f.flock === E.id && f.kind !== CHAPERONE), lit = () => l.V.rites().wd[0].slice(4).sort();
    assert.ok(mine().length > 3), assert.deepEqual(lit(), mine().map((f) => f.id).sort());
    burst(l.w, E), l.run(0.1); const one = mine().find((f) => f.kind === USHER); l.h.x[l.i(one)] = 0, l.run(0.05), assert.ok(!lit().includes(one.id) && lit().length > 2, 'too far off');
    const hp = l.h.hp[l.i(one)]; damageHotdog(l.h, l.i(one), 30, 0, 0, 0, 0, l.w.events, 'p0', 'gun', 0), assert.ok(l.h.hp[l.i(one)] < hp, 'so you can hurt it');

    const v = game(['groom', 'maid', 'bestman', 'caterer'], 'vurst');
    v.w.players.forEach((p) => (p.c.invincible = true)), v.quiet();
    const all = muster(v.w, v.V, 0, PLAN(4), 4, true);
    wakeBoss(v.w, v.V, 'vurst', 4), (v.V.started = true);
    const L = v.V.boss, up = () => all.filter((f) => f.dome > 0).map((f) => f.key).sort().join('');
    const shoot = (n) => damageHotdog(v.h, slot(v.h, L.id), n, 0, 0, 0, 0, v.w.events, 'p0', 'gun', v.w.time);
    const until = (ok, secs, each) => { let t = 0; for (; t < secs && !ok(); t += 0.05) v.at(0, 0, 0, 3), each?.(), v.run(0.05); return t; };
    const inC = [...v.V.f.all.values()].filter((f) => f.hid === all.find((o) => o.key === 'C').id);
    until(() => L.do !== 'emerge', 8), assert.equal(L.do, 'eat', 'straight at it'), assert.equal(v.what('eating').length, 1), assert.equal(L.shield, 0, 'and it is not his till it is down'), until(() => L.shield > 0, 4), assert.equal(up(), 'ABDEF', 'that was the one'), assert.equal(v.what('eaten').length, 1), assert.equal(L.shield, L.full, 'a big one: all of it');
    assert.ok(inC.length && inC.every((f) => !f.hid), 'he eats the bubble, and not them');
    assert.ok(COVER_GATES.every((q) => !v.w.gates[q]) && COLUMN_GATES.every((q) => v.w.gates[q]), 'four pillars, and nothing else');
    // his shield; then his knees, and he's looking at the farthest one; and then he's off to it, and it's him you're hurting, and he won't stop
    shoot(1e4), assert.equal(L.do, 'stun'), assert.equal(L.shield, 0), assert.equal(L.hp, L.max);
    const i = () => slot(v.h, L.id), far = [...all].filter((o) => o.dome > 0).sort((a, b) => Math.hypot(b.at[0] - v.h.x[i()], b.at[2] - v.h.z[i()]) - Math.hypot(a.at[0] - v.h.x[i()], a.at[2] - v.h.z[i()]))[0];
    v.run(0.05), assert.equal(L.meal, far), assert.ok(v.what('marked').some((e) => e.id === far.id), 'and you can see which');
    until(() => L.do === 'charge', 4), shoot(30), assert.equal(L.do, 'charge', 'no stopping him'), assert.ok(L.hp < L.max, 'but it hurts');
    until(() => L.do !== 'charge', 9), until(() => L.shield > 0, 4), assert.equal(v.what('eaten').length, 2), near(L.shield, L.full * U.share(far.R), 1, 'as much as it was big'), assert.ok(!(far.dome > 0));
    // and if you're there first, he's nothing, and he's down again
    shoot(1e4), v.run(0.05); const next = L.meal; until(() => L.do === 'charge', 4), burst(v.w, next), v.run(0.1);
    assert.equal(L.do, 'stun', 'down again'), assert.equal(L.shield, 0), assert.equal(v.what('eaten').length, 2), assert.notEqual(L.meal, next);
    // when there are none left, that's it: up he gets with nothing on
    for (const o of all) if (o.dome > 0) burst(v.w, o);
    until(() => L.do === 'go', 14), assert.equal(up(), ''), assert.equal(L.shield, 0), assert.equal(L.meal, null);
    // and he takes his time dying
    assert.ok(Object.entries(U).every(([k, q]) => q !== undefined) && U.rise > 0 && U.dying > 0);
    L.stage = 2, L.hp = 1, shoot(50), assert.equal(L.do, 'dying'), v.run(2.5), assert.ok(v.V.leg === 'vurst' && L.do === 'dying' && !L.dead, 'not all at once'), v.run(2), assert.equal(v.V.leg, 'middle');
    // you can have any of them open, right from the start; whatever's left when he's down, he's off to it, before anything else; and if nothing is, he never gets a shield
    for (const gone of [['C'], ['C', 'D', 'A', 'B', 'F'], ['A', 'B', 'C', 'D', 'E', 'F']]) {
      const g = game(['groom', 'maid', 'bestman', 'caterer'], 'bottom'); g.w.players.forEach((p) => (p.c.invincible = true)), g.quiet(); const o = muster(g.w, g.V, 0, PLAN(4), 4, true);
      for (const key of gone) { const f = o.find((q) => q.key === key); g.at(0, f.at[0] + 1, 0, -182 - f.at[2]), g.run(0.05), damageHotdog(g.h, g.i(f), 1e5, 0, 0, 0, 0, g.w.events, 'p0', 'gun', 0), g.run(0.05), assert.ok(!(f.dome > 0), `${key} opens`); }
      Object.assign(g.V, { leg: 'vurst', started: true }), wakeBoss(g.w, g.V, 'vurst', 4); const B = g.V.boss; let first = '';
      for (let t = 0; t < 14 && !(B.shield > 0); t += 0.05) { for (let k = 0; k < 4; k++) g.at(k, k, 0, 2); g.run(0.05); if (!first && !['emerge'].includes(B.do)) first = B.do; }
      assert.equal(first, gone.length === 6 ? 'go' : 'charge', gone.join('')), assert.equal(B.shield > 0, gone.length < 6), assert.equal(g.what('eaten').length, gone.length < 6 ? 1 : 0);
    }
    // nobody can crouch: whatever there is to hide behind, you're behind it stood up (his, Dec 30)
    for (const [x0, x1, z0, z1] of CRATES) { const y = TIERS.findLast((t) => z0 >= t[2])[4]; const x = (x0 + x1) / 2; assert.ok(LOW >= 2 && groundUnder(x, Z((z0 + z1) / 2), y + 3) >= y + (z0 > 26 ? LOW - 0.1 : -1)); }
  },
  // it's a mob to begin with, all in front of you; the rest hide, and after that they come out a few at a time, but never all of them. And there's still time to take a bubble off him when he's got his hands in it (his, Dec 31)
  trickles() {
    for (const n of [1, 4, 8]) {
      const g = game(['groom', 'maid', 'caterer', 'bestman', 'dj', 'crasher', 'photo', 'ring'].slice(0, n), null);
      g.w.players.forEach((p) => (p.c.invincible = true)), g.V.leg = 'bottom', g.V.started = false, g.V.legT = g.V.spent = 0;
      const stand = () => { for (let k = 0; k < n; k++) g.at(k, k - n / 2, 0, 3); };
      const hid = () => { const all = new Map(g.V.orbs.map((o) => [o.id, 0])); for (let i = 0; i < g.h.used; i++) { const o = g.h.on[i] && g.V.orbs.find((q) => q.id !== g.h.id[i] && q.dome > 0 && Math.hypot(g.h.x[i] - q.at[0], g.h.z[i] - q.at[2]) < q.R); if (o) all.set(o.id, all.get(o.id) + 1); } return all; };
      stand(), g.run(0.1);
      const was = hid(), first = []; for (let i = 0; i < g.h.used; i++) if (g.h.on[i] && !g.V.orbs.some((q) => Math.hypot(g.h.x[i] - q.at[0], g.h.z[i] - q.at[2]) < q.R + 0.3)) first.push(-182 - g.h.z[i]);
      assert.ok(first.length >= 5 + 1.5 * n && Math.min(...first) > 17, `${first.length} there already, in front`);
      for (let t = 0; t < 18; t += 0.5) stand(), g.run(0.5); { const q = hid(); assert.equal(g.what('slip').length, 0), assert.ok([...was].every(([id, k]) => q.get(id) >= k), 'nobody is out of a bubble yet'); }
      for (let t = 0; t < 26; t += 0.5) stand(), g.run(0.5); const now = hid(), sum = (m) => [...m.values()].reduce((a, b) => a + b, 0);
      assert.ok(sum(was) - sum(now) >= 3, `${sum(was) - sum(now)} came out`), assert.ok(g.what('slip').length >= 3);
      for (const [id, k] of was) assert.ok(now.get(id) >= Math.max(1, Math.floor(k * 0.4)), 'and there is always something left in there');
      assert.ok([...g.V.f.all.values()].filter((f) => f.kind !== CHAPERONE && !f.hid && f.kind !== WATCHER).every((f) => !f.flock), 'and nobody out here has a Chaperone in there looking after them');
    }
    const g = game(['groom'], 'vurst');
    g.P(0).c.invincible = true, g.quiet(); const o = muster(g.w, g.V, 0, PLAN(1), 1, true);
    wakeBoss(g.w, g.V, 'vurst', 1), (g.V.started = true);
    for (let t = 0; t < 8 && g.V.boss.do !== 'eat'; t += 0.05) g.at(0, 0, 0, 3), g.run(0.05);
    g.run(0.8); const c = o.find((q) => q.key === 'C'); assert.ok(c.dome > 0), burst(g.w, c), g.run(0.1), assert.equal(g.V.boss.do, 'stun', 'out of his mouth'), assert.equal(g.V.boss.shield, 0);
  },
  // if somebody's shielded, there's a line to whoever's doing it: always, all the way through, and never one without the other (the Groom, Jan 1)
  links() {
    let seen = 0, bosses = 0;
    for (const n of [2, 8]) {
      const g = game(['groom', 'maid', 'caterer', 'bestman', 'dj', 'crasher', 'photo', 'ring'].slice(0, n), null);
      g.w.players.forEach((p) => (p.c.invincible = true));
      for (const leg of ['bottom', 'middle', 'futlong']) {
        Object.assign(g.V, { leg, started: false, legT: 0, spent: { bottom: 0, middle: 70, futlong: 125 }[leg] }), leg === 'futlong' && bossGone(g.w, g.V);
        for (let t = 0; t < 40; t += 0.25) {
          for (let k = 0; k < n; k++) g.at(k, k * 2 - n, leg === 'bottom' ? 0 : 2, leg === 'bottom' ? 3 : 32); g.run(0.25);
          if (leg === 'bottom' && Math.abs(t - 25) < 0.1) for (const o of [...g.V.orbs]) burst(g.w, o);
          const wd = g.V.rites().wd ?? [], lit = new Set(wd.flatMap((q) => q.slice(4)));
          for (const f of g.V.f.all.values()) {
            assert.equal(lit.has(f.id), warded(g.V, f), 'a line, and only then'), assert.ok(!(f.shell > 0), 'and nobody has one of their own');
            if (lit.has(f.id)) { seen++; const was = g.h.hp[g.i(f)], it = f.hid; if (!it) damageHotdog(g.h, g.i(f), 5, 0, 0, 0, 0, g.w.events, 'p0', 'gun', 0), assert.equal(g.h.hp[g.i(f)], was); }
          }
          const L = g.V.boss; if (L?.what === 'futlong' && !['come', 'dying'].includes(L.do)) { const was = L.hp; const line = wd.some((q) => q.length === 4); damageHotdog(g.h, slot(g.h, L.id), 5, 0, 0, 0, 0, g.w.events, 'p0', 'gun', 0); if (line) bosses++, assert.equal(L.hp, was, 'him too'); }
        }
      }
    }
    assert.ok(seen > 50 && bosses > 5, `${seen}, ${bosses}`);
  },
  // shoot somebody who's shielded, and it says so, and not how much it would have been; and once the shield's gone, it's how much (his, Jan 1)
  nope() {
    const on = (g, id) => { const l = g.seen.filter((e) => e.what === 'shot').flatMap((e) => e.to).filter((q) => q[4] === id); assert.ok(l.length, 'some of them get there'); return l.map((q) => q[5]); };
    const g = game(['groom', 'maid'], 'middle'); g.w.players.forEach((p) => (p.c.invincible = true)), g.quiet(), g.at(0, 0, 2, 40), g.at(1, 9, 2, 30);
    Object.assign(g.V, { leg: 'futlong', started: false, legT: 0, spent: 125 }), g.run(6, 30);
    const L = g.V.boss, i = () => slot(g.h, L.id), at = () => [g.h.x[i()], g.h.y[i()] + 3, g.h.z[i()]];
    g.at(0, 0, 2, 44), g.run(0.05), g.at(0, 0, 4, 50), g.shoot(0, at(), 0.1); assert.ok(on(g, L.id).every((n) => n === NOPE), 'Fûtlong, with a Chaperone');
    const she = [...g.V.f.all.values()].find((f) => tied(g.V, f)), k = g.i(she); g.at(0, g.h.x[k], 2, -182 - g.h.z[k] - 3), g.run(0.4), g.at(0, g.h.x[k], 2, -182 - g.h.z[k] - 3), g.shoot(0, [g.h.x[k], g.h.y[k] + 1.4, g.h.z[k]], 0.1); assert.ok(on(g, she.id).every((n) => n === NOPE), 'and her');
    g.at(0, g.h.x[k], 2, -182 - g.h.z[k] - 1.6), (g.input.p0 = { ml: 1 }), g.run(0.5), assert.ok(g.seen.filter((e) => e.what === 'blast').at(-1).to.some((q) => q[4] === she.id && q[5] === NOPE), 'nor the gauntlet');
    damageHotdog(g.h, k, 1e6, 0, 0, 0, 0, g.w.events, null, 'gaze', 0), g.shoot(0, at(), 0.1), g.run(2), g.seen.length = 0, g.at(0, 0, 4, 50), g.shoot(0, at(), 0.1); assert.ok(on(g, L.id).every((n) => n > 0), 'and with nobody, it hurts');
  },
  // one for each tier: get to it, and if it goes wrong it's there you start, with its own time on the clock, every time; and you can go straight to any of them (his, Jan 2)
  checkpoints() {
    const now = (w) => w.dir.dk, legs = ['bottom', 'middle', 'plug'];
    for (const k of [0, 1, 2]) {
      const w = createWorld({ seed: 4, map: STATION, startCp: DECKS_CP + k }); for (const id of ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p']) addPlayer(w, id, undefined, 'groom');
      while (w.dir.stage !== 'decks') (w.dir.t = 99), tickWorld(w, DT); for (let n = 0; n < 30; n++) tickWorld(w, DT);
      assert.equal(now(w).leg, legs[k]), near(now(w).clock, T.clocks[k], 1, 'its own time'), assert.equal(w.checkpoint, DECKS_CP + k);
      for (const g of VEIL_GATES) assert.equal(w.gates[g], VEIL_GATES.indexOf(g) < k ? 0 : 1, 'what you have won is open');
      for (let n = 0; n < 240; n++) { for (const p of w.players.values()) p.c.invincible = true; for (const id of w.players.keys()) applyInput(w, id, parseInput({ f: 0, s: 0, yaw: 0, pitch: 0, dt: DT })); tickWorld(w, DT); }
      for (const p of w.players.values()) assert.ok(Math.abs(p.m.y - TIERS[k][4]) < 0.3 && !solidAt(p.m.x, p.m.y + 0.9, p.m.z), `${k}: stood on it: ${p.m.x} ${p.m.y} ${-182 - p.m.z}`);
    }
    // (win your way up, with next to nothing left; and die there, and then again)
    const g = game(['groom'], 'vurst'); g.P(0).c.invincible = true;
    Object.assign(g.V, { clock: 20, boss: { what: 'vurst', dead: true, id: -1 } }), g.run(0.2), assert.equal(g.w.dir.tier, 1), assert.ok(g.V.clock > T.clocks[1] - 1, 'no worse off than if you had died'), assert.ok(g.seen.some((e) => e.k === 'checkpoint'));
    for (const q of [0, 1]) { void q; g.run(3), (g.w.fail = 0.05), g.run(0.5); const V = now(g.w); assert.equal(V.leg, 'middle'), near(V.clock, T.clocks[1], 1.5, 'and it starts again'), assert.equal(g.w.gates[VEIL_GATES[0]], 0); }
    Object.assign(now(g.w), { leg: 'futlong', started: true, rest: 0, clock: 170, boss: { what: 'futlong', dead: true, id: -1 } }), g.run(0.2), assert.equal(g.w.dir.tier, 2), near(now(g.w).clock, 170, 0.5, 'what you had left is yours');
    (g.w.fail = 0.05), g.run(0.5), assert.equal(now(g.w).leg, 'plug'), near(now(g.w).clock, T.clocks[2], 1.5, 'and from there');
  },
  // she doesn't talk over herself: the next waits for it, and if there's something newer by then it's that; twice a game, and no more
  turns() {
    const g = game(['groom'], 'bottom'); g.quiet(), (g.P(0).c.invincible = true); const said = () => g.seen.filter((e) => e.k === 'say' && /^(gulp|look|breath)/.test(e.id)).map((e) => e.id);
    once(g.w, g.V, 'gulp2'), g.run(0.1), once(g.w, g.V, 'gulp3'), g.run(0.1), once(g.w, g.V, 'gulp6'), g.run(1), assert.deepEqual(said(), ['gulp2']);
    g.run(LENGTHS.gulp2), assert.deepEqual(said(), ['gulp2', 'gulp6']), g.run(12), once(g.w, g.V, 'gulp6'), g.run(12), assert.equal(once(g.w, g.V, 'gulp6'), false), g.run(0.2), assert.deepEqual(said(), ['gulp2', 'gulp6', 'gulp6']);
  },
  // leave off being hurt and it comes back; and she says so, once when you're nearly done for and once as it does (his, Jan 2)
  breathing() {
    const g = game(['groom'], 'bottom'), said = (id) => g.seen.filter((e) => e.k === 'say' && e.id === id).length; g.quiet(), (g.V.legT = 5);
    const { c } = g.P(0); g.at(0, 0, 0, 3), g.run(0.2), (c.hp = c.maxHp * 0.3), g.run(0.3), assert.equal(said('breath1'), 1), assert.equal(said('breath2'), 0);
    g.run(3), assert.ok(c.hp < c.maxHp * 0.4, 'not yet'), g.run(4.5), assert.equal(c.hp, c.maxHp), assert.equal(said('breath2'), 1);
    (c.hp = c.maxHp * 0.3), g.run(9), assert.equal(said('breath1') + said('breath2'), 2, 'once is enough');
  },
  // dying on one tier makes that one easier, and not the others
  easier() {
    const g = game(['groom'], null);
    assert.deepEqual(g.V.eases, [1, 1, 1]);
    for (const [leg, want] of [['bottom', [1, 0, 0]], ['vurst', [2, 0, 0]], ['middle', [2, 1, 0]], ['hill', [2, 1, 1]]]) {
      const d = g.w.dir; (d.on = { bottom: 0, vurst: 0, middle: 1, hill: 2 }[leg]), (d.goes = 1);
      const V = {}; layFive(g.w, V, d); assert.deepEqual(d.by, want), assert.deepEqual(V.eases, want.map(easeOf));
    }
  },
  // the bosses come when they come, whatever's left; or a bit after there's nobody
  clockwork() {
    const g = game(['groom'], null);
    g.P(0).c.invincible = true;
    for (let t = 0; t < T.vurst + 2 && g.V.leg === 'bottom'; t += 0.5) g.at(0, 0, 0, 1.5), g.run(0.5, 30);
    assert.equal(g.V.leg, 'vurst'), near(g.V.spent, T.vurst, 0.8, 'on time'), assert.ok(g.h.alive > 8, 'and there they all still are');
    const m = game(['groom'], 'middle');
    m.P(0).c.invincible = true, m.at(0, 8, 2, 38), hold(m, m.put(USHER, 7, 2, 58)), Object.assign(m.V, { spent: T.futlong - 1, legT: 9 }), m.run(0.5), assert.equal(m.V.leg, 'middle'), m.run(0.8), assert.equal(m.V.leg, 'futlong');
    // and there's no hurting him till his Chaperones are gone
    m.run(5.4), assert.ok([...m.V.f.all.values()].filter((f) => f.kind === CHAPERONE).every((f) => !solidAt(m.h.x[m.i(f)], m.h.y[m.i(f)] + 0.8, m.h.z[m.i(f)])), 'and they are not inside anything');
    // (and however many of you there are, you can get at every one of them from the tier you're on)
    for (let n = 1; n <= 8; n++) {
      const q = game(Array.from({ length: n }, () => 'groom'), 'middle');
      q.w.players.forEach((p) => (p.c.invincible = true)), Object.assign(q.V, { spent: T.futlong - 0.1, legT: 9 }), q.run(0.5);
      const all = [...q.V.f.all.values()].filter((f) => f.kind === CHAPERONE && f.ward);
      assert.equal(all.length, T.chaps[n]);
      for (const f of all) {
        const [x, y, z] = [q.h.x[q.i(f)], q.h.y[q.i(f)], q.h.z[q.i(f)]];
        assert.ok(!solidAt(x, y + 0.8, z), `${n}: one's inside something`);
        assert.ok([-1, 0, 1, 2, 3, 4].some((k) => clearLine(x * 1.1 + Math.sign(x) * k, 3.6, Z(44), x, y + 1.2, z)), `${n}: one of them can't be hit`);
      }
    }
    const L = m.V.boss, hit = () => { const was = L.hp; (L.do = 'stare'), (L.t = 2), (L.beams = []), (L.lit = new Set()), (L.sore = {}), damageHotdog(m.h, slot(m.h, L.id), 20, 0, 0, 0, 0, m.w.events, 'p0', 'gun', m.w.time); return was - L.hp; };
    assert.equal(hit(), 0), assert.ok(packFive(m.V).wd?.length, 'and you can see why');
    for (const f of [...m.V.f.all.values()]) if (f.kind === CHAPERONE) damageHotdog(m.h, m.i(f), 1e5, 0, 0, 0, 0, m.w.events, 'p0', 'gun', m.w.time), assert.ok(m.i(f) >= 0, 'and nothing you have gets through to her'), damageHotdog(m.h, m.i(f), 1e5, 0, 0, 0, 0, m.w.events, null, 'gaze', m.w.time);
    m.run(0.1), assert.ok(hit() > 5, 'and then there is');
  },
  // Fûtlong looks at everybody at once, and it does nothing but follow them; it stops, and the deck's marked; and then it burns. Half of everybody in one place, and it's one beam: and that's what breaks a Chaperone, and a bubble, and
  // whatever you're behind. Less than that, and it only hurts (the Groom, Jan 1)
  gaze() {
    assert.deepEqual([1, 2, 3, 4, 5, 8, 16].map((n) => need(n)), [1, 2, 2, 2, 3, 4, 8], 'half of you, and more than one'), assert.equal(need(8, 2), 2, 'or all there are');
    const at = (n, x = 0) => Array.from({ length: n }, (_, k) => ({ id: k, x: x + 0.5 * k, z: 0 }));
    assert.equal(looks(at(4)).length, 1), assert.equal(looks([...at(2), { id: 8, x: 20, z: 0 }, { id: 9, x: -20, z: 0 }]).length, 3), assert.equal(looks([0, 1, 2, 3].map((k) => ({ id: k, x: k * 9, z: 0 }))).filter((o) => o.thick).length, 0);
    const start = (n) => {
      const g = game(['groom', 'maid', 'caterer', 'bestman', 'dj', 'crasher', 'photo', 'ring'].slice(0, n), 'middle');
      g.w.players.forEach((p) => (p.c.invincible = true)), g.quiet(), Object.assign(g.V, { leg: 'futlong', started: false, legT: 0, spent: 125 }), g.run(6, 30);
      const L = g.V.boss, hers = () => [...g.V.f.all.values()].filter((f) => f.kind === CHAPERONE);
      const until = (what, stand) => { for (let t = 0; t < 14 && L.do !== what; t += 0.05) stand(), g.run(0.05, 30); assert.equal(L.do, what); };
      return { g, L, hers, until };
    };
    // (following you, it hurts nobody; and it's marked before it does)
    { const { g, L, until } = start(1); g.P(0).c.invincible = false; const hp = () => g.P(0).c.hp, stand = () => g.at(0, 0, 2, 39);
      until('wind', stand); const was = hp(); for (let t = 0; t < 1.9; t += 0.05) g.at(0, 2 * Math.sin(t * 3), 2, 39), g.run(0.05, 30); assert.equal(hp(), was, 'only looking');
      until('lock', stand), assert.equal(g.what('gaze').length, 1); g.run(0.3, 30), assert.equal(hp(), was, 'not yet'); const a = L.beams[0].a; g.at(0, 8, 2, 39), until('stare', () => g.at(0, 8, 2, 39)), g.run(0.5, 30), assert.equal(L.beams[0].a, a, 'it stays where it stopped'), assert.equal(hp(), was, 'so you can be out of it');
      until('lock', stand), until('stare', stand), g.run(0.6, 30), assert.ok(hp() < was - 25, 'or not'); }
    // (four of you: one's not enough, and two are; and nothing else does it)
    { const { g, L, hers, until } = start(4); const she = hers()[0], n = hers().length; assert.ok(n === 2 && hers().every((f) => tied(g.V, f)));
      const [x, y, z] = aimAt(g.w, g.V, L, she), away = (k) => g.at(k, 14 + k, 2, 46);
      const one = () => { g.at(0, x, y, -182 - z), [1, 2, 3].forEach(away); }, two = () => { g.at(0, x, y, -182 - z), g.at(1, x + 0.8, y, -182 - z), [2, 3].forEach(away); };
      for (const k of [1, 2, 3]) g.V.orbs.length = 0;
      const aside = () => [0, 1, 2, 3].forEach((k) => g.at(k, -14 - k, 2, 47.5)); // (out of the way of it, once it's stopped)
      until('lock', one), until('rest', aside), assert.equal(hers().length, n, 'one of you: nothing'), assert.equal(g.what('singed').length, 1, 'but you can see it did something');
      damageHotdog(g.h, g.i(she), 1e5, 0, 0, 0, 0, g.w.events, 'p0', 'gun', 0), assert.ok(g.i(she) >= 0, 'nor a gun');
      until('lock', two), until('rest', aside), assert.equal(hers().length, n - 1, 'two: that is her gone'), assert.equal(g.what('undone').length, 1); }
    // (it goes through nothing: it's the first of you it gets to, and whoever's behind's all right; and she's as good as a wall. And she says so, if there weren't enough of you)
    { const { g, L, hers, until } = start(4); g.V.orbs.length = 0; const she = hers()[0]; for (const f of hers().slice(1)) g.h.on[g.i(f)] = 0, g.V.f.all.delete(f.id);
      (g.h.x[g.i(she)] = 0), (g.h.z[g.i(she)] = Z(34)); const P = [0, 1, 2, 3].map((k) => g.P(k).c); P.forEach((c) => (c.invincible = false));
      const line = () => { g.at(0, 0, 2, 40.5), g.at(1, 0, 2, 36.9), g.at(2, 15, 2, 46), g.at(3, -15, 2, 46); }; until('lock', line); const was = P.map((c) => c.hp); until('rest', line);
      const on = g.what('facehit'); assert.ok(on.some((e) => e.on === 'you')), assert.ok(P[0].hp < was[0] && P[1].hp === was[1], 'whoever is in front'), assert.ok(hers().length === 1 && !g.what('singed').length, 'and it never got to her');
      P.forEach((c) => (c.hp = c.maxHp)); g.seen.length = 0; const after = () => { g.at(0, 0, 2, 29), g.at(1, 15, 2, 46), g.at(2, -15, 2, 46), g.at(3, 12, 2, 47); }; until('lock', after), until('rest', after);
      assert.ok(g.what('facehit').some((e) => e.on === 'her')), assert.equal(P[0].hp, P[0].maxHp, 'stood behind her'), assert.equal(g.what('singed').length, 1), assert.equal(hers().length, 1), assert.ok(g.seen.some((e) => e.k === 'say' && e.id === 'look4'), 'not enough of you'); }
    // (a bubble in the way of it, and what you were behind)
    { const { g, until } = start(2); const o = dropDome(g.w, g.V, [SPOT.J[0], 2, Z(SPOT.J[1])], SPOT.J[2], 1.7); (o.key = 'J'), (o.due = 99), g.put(USHER, SPOT.J[0], 2, SPOT.J[1] + 2.6, { hid: o.id });
      const apart = () => { g.at(0, 12.4, 2, 44), g.at(1, -20, 2, 34); }, both = () => { g.at(0, 12.4, 2, 44), g.at(1, 12.8, 2, 44.4); };
      g.run(1.3, 30), until('lock', apart), until('rest', apart), assert.ok(o.dome > 0, 'a thin one opens nothing'), until('lock', both), until('rest', () => { g.at(0, -14, 2, 47.5), g.at(1, -15, 2, 47.5); }), assert.ok(!(o.dome > 0), 'and that one does'), g.run(9, 30), assert.ok(g.seen.some((e) => e.k === 'say' && e.id === 'look7'), 'and she says so'); 
      const [x0, x1, , z1] = BURNS[3], hide = () => { g.at(0, (x0 + x1) / 2, 2, z1 - 2.2), g.at(1, (x0 + x1) / 2 + 0.6, 2, z1 - 2.2); };
      assert.equal(g.w.gates[BURN_GATES[3]], 1), until('lock', hide), until('rest', hide), assert.equal(g.w.gates[BURN_GATES[3]], 0, 'good for one'); }
    // (and every third of him, he has more of them out)
    { const { g, L, hers } = start(4); for (const f of hers()) damageHotdog(g.h, g.i(f), 1e5, 0, 0, 0, 0, g.w.events, null, 'gaze', 0); g.run(0.1), assert.equal(hers().length, 0);
      L.do = 'wind', L.t = 2, damageHotdog(g.h, slot(g.h, L.id), 1e6, 0, 0, 0, 0, g.w.events, 'p0', 'gun', 0), assert.equal(L.stage, 1), g.run(0.1), assert.equal(hers().length, 1); }
    // (she's tucked in by a bubble: look straight at her and that's open too; and there's a way past it, but it's narrow. And with the bubble seen to, there's nothing to it)
    let tucked = 0, all = 0;
    for (const n of [1, 2, 4, 8]) for (let k = 0; k < 4; k++) {
      const g = game(['groom', 'maid', 'caterer', 'bestman', 'dj', 'crasher', 'photo', 'ring'].slice(0, n), 'middle'); for (let q = 0; q < k * 7; q++) g.w.rand();
      g.w.players.forEach((p) => (p.c.invincible = true)), g.quiet(), muster(g.w, g.V, 1, [1, 12], n, true), Object.assign(g.V, { leg: 'futlong', started: false, legT: 0, spent: 125 }), g.run(0.1, 30);
      const i = slot(g.h, g.V.boss.id);
      for (const f of g.V.f.all.values()) if (tied(g.V, f)) { const [x, z] = [g.h.x[g.i(f)], g.h.z[g.i(f)]], c = () => cleanly(g.V, g.h.x[i], g.h.z[i], x, z).part; all++; if (c() >= CLEAN[0] && c() <= CLEAN[1]) tucked++; assert.ok(c() > 0.2, 'never impossible'); const was = g.V.orbs; g.V.orbs = [], assert.equal(c(), 1), (g.V.orbs = was); }
    }
    assert.ok(tucked >= all * 0.8, `${tucked} of ${all}`);
    // (somewhere to stand for every one of them, however many there are, that's on the deck and not in a bubble)
    for (const n of [1, 2, 4, 8]) { const { g, L, hers } = start(n); muster(g.w, g.V, 1, [1, 8], n, true); assert.ok(hers().length >= 1); for (const f of hers()) assert.ok(aimAt(g.w, g.V, L, f) && !solidAt(g.h.x[g.i(f)], g.h.y[g.i(f)] + 0.8, g.h.z[g.i(f)]), `${n}`); }
  },
  // her choir: six of them, on the beat, told a bar ahead, every other one of them at a time; you can only hurt whoever's singing, and nothing touches her till there are none; then a third of her, and the cake comes on, and there are
  // six more; and three of those is the end of it. And the magnet doesn't get past where she's got hold of it, however long you stand there (his, Jan 2)
  concert() {
    const g = game(['groom', 'maid'], 'plug');
    for (const p of g.w.players.values()) p.c.invincible = true;
    g.at(0, 0, 4, 63.4), g.at(1, 3, 4, 60.5), g.run(0.1);
    const { V } = g;
    for (const f of [...V.f.all.values()]) if (f.kind !== SINGER) V.f.all.delete(f.id), (g.h.on[g.i(f)] = 0);
    for (let i = 0; i < g.h.used; i++) if (g.h.on[i] && g.h.kind[i] === KNEELER) (g.h.on[i] = 0), g.h.alive--;
    V.orbs = []; const K = V.con, L = V.boss;
    const choir = () => [...V.f.all.values()].filter((f) => f.kind === SINGER), stand = () => { g.at(0, 0, 4, 60.5), g.at(1, 3, 4, 60.5); }, go = (s) => { for (let t = 0; t < s; t += 0.1) stand(), g.run(0.1); };
    assert.equal(choir().length, 6), assert.equal(stalls().length, 6);
    const at = []; let turns = 0;
    for (let t = 0; t < 14; t += 1 / 60) {
      const was = V.f.shots.length ? Math.max(...V.f.shots.map((b) => b.id)) : 0; stand(), g.run(1 / 60); for (const b of V.f.shots) if (b.k === 8 && b.id > was) at.push(g.w.time - K.t0);
      const open = choir().filter((f) => !f.still); assert.ok(open.length === 0 || (open.length === 3 && new Set(open.map((f) => f.stall % 2)).size === 1), 'every other one'); if (open.length) turns |= 1 + (open[0].stall % 2);
    }
    assert.equal(turns, 3, 'and then the rest'), assert.ok(at.length >= 12, `${at.length} of them`), assert.ok(at.every((t) => t > -0.02 && Math.abs(t / 0.25 - Math.round(t / 0.25)) < 0.09), 'all on the beat');
    const told = g.what('phrase'); assert.ok(told.length >= 5 && told[0].b === 0 && told.every((e, i) => e.b === i), 'a bar ahead');
    const her = () => { const was = L.hp; damageHotdog(g.h, slot(g.h, L.id), 40, 0, 0, 0, 0, g.w.events, 'p0', 'gun', g.w.time); return was - L.hp; };
    const lines = () => (V.rites().wd ?? []).filter((q) => q.length === 4).map((q) => q[0]).sort();
    for (const round of [0, 1, 2]) {
      assert.equal(her(), 0, 'not a mark on her'), assert.deepEqual(lines(), choir().map((f) => f.id).sort(), 'a line from every one of them');
      const shy = choir().find((f) => f.still), hp = g.h.hp[g.i(shy)]; damageHotdog(g.h, g.i(shy), 30, 0, 0, 0, 0, g.w.events, 'p0', 'gun', g.w.time), assert.equal(g.h.hp[g.i(shy)], hp, 'nor on them, when it is not their turn');
      go(40); near(V.charge, V.long * T.hill.stops[round], 0.1, 'stood there all day, and it will not come'), (V.clock = 80);
      for (let t = 0; t < 12 && choir().length; t += 0.1) { for (const f of choir()) if (!f.still) damageHotdog(g.h, g.i(f), 1e5, 0, 0, 0, 0, g.w.events, 'p0', 'gun', g.w.time); stand(), g.run(0.1); }
      assert.equal(choir().length, 0), g.run(0.1), assert.equal(L.do, 'stun'), assert.equal(lines().length, 0), assert.ok(her() > 5, 'she is open');
      const was = V.charge; damageHotdog(g.h, slot(g.h, L.id), 1e6, 0, 0, 0, 0, g.w.events, 'p0', 'gun', g.w.time), assert.equal(L.stage, round + 1, 'a third of her, and no more');
      if (round < 2) { go(0.3), assert.ok(V.charge > was + 2, 'and the cake comes on'), assert.equal(g.what('lurch').length, round + 1), go(6), assert.equal(choir().length, 6, 'and there are six more'), assert.equal(L.do, 'sing'); }
    }
    assert.equal(L.do, 'dying'), go(0.3), assert.equal(V.act, 'fight'), assert.equal(choir().length, 0), assert.ok(V.charge >= V.long * T.hill.last), go(6), assert.equal(V.act, 'clear', 'and then it is only a moment');
    // (take too long over her, and they're back; but what you've done is done)
    const q = game(['groom'], 'plug'); q.P(0).c.invincible = true, q.at(0, 0, 4, 63.4), q.run(5); const M = q.V.boss, all = () => [...q.V.f.all.values()].filter((f) => f.stall !== undefined);
    for (const f of all()) q.V.f.all.delete(f.id), (q.h.on[q.i(f)] = 0); q.run(0.1), damageHotdog(q.h, slot(q.h, M.id), 20, 0, 0, 0, 0, q.w.events, 'p0', 'gun', q.w.time); const hp = M.hp; assert.ok(hp < M.max), q.at(0, 0, 4, 63.4), q.run(C.open[0] + 3), assert.equal(all().length, 6), assert.equal(M.hp, hp), assert.equal(M.stage, 0);
    // (she explains it: who's doing what; and when you're wasting your time on one that isn't singing)
    { const e = game(['groom', 'maid'], 'plug'); for (const p of e.w.players.values()) p.c.invincible = true; const said = (id) => e.seen.some((q) => q.k === 'say' && q.id === id), wait = (t) => { for (let k = 0; k < t; k += 0.1) e.at(0, 0, 4, 63.4), e.at(1, 3, 4, 60.5), e.run(0.1); };
      wait(7.2), assert.ok(said('choir1') && !said('choir2')); for (let k = 0; k < 8; k++) { const f = [...e.V.f.all.values()].find((q) => q.stall !== undefined && q.still); damageHotdog(e.h, e.i(f), 5, 0, 0, 0, 0, e.w.events, 'p0', 'gun', e.w.time); }
      wait(LENGTHS.choir1 + 1), assert.ok(said('choir2')), (e.V.charge = e.V.long / 3), wait(LENGTHS.choir2 + 1), assert.ok(said('choir4'), 'and that the magnet is stuck'); }
    // (and there's nowhere you can stand by the magnet and see all of them)
    for (let x = -7; x <= 7; x += 1) for (let z = 55.5; z <= 65; z += 1) if (inRing({ x, y: 4, z: Z(z) })) assert.ok(stalls().filter((o) => clearLine(x, 5.6, Z(z), o[0], o[1] + 1.62, o[2])).length < 6);
  },
  // over the edge's still death; and somebody can get to you
  edge() {
    const g = game(['groom', 'maid'], 'middle');
    g.at(0, 20, 2, 37), (g.w.players.get('p0').edge = null), g.at(1, 0, 2, 45), g.run(0.3), g.at(0, 26, 2, 37), g.run(2.5);
    const { c, m } = g.P(0);
    assert.ok(c.down), near(m.y, 2, 0.2, 'on the tier you went off');
  },
  // a wall of lids: nothing you do from in front of it counts; from the side it does; and it comes at you in step
  wall() {
    const g = game(['groom', 'maid'], 'bottom');
    g.bare(), g.at(0, 0, 0, 5), g.at(1, 2, 0, 5);
    const o = addWall(g.w, g.V, [0, 0, Z(17)], 4, 2);
    g.run(3);
    const lids = () => [...g.V.f.all.values()].filter((f) => f.kind === PALLBEARER);
    assert.equal(lids().length, 4), assert.ok(lids().every((f) => { const q = postOf(g.V, f); return Math.hypot(q[0] - g.h.x[g.i(f)], q[2] - g.h.z[g.i(f)]) < 0.35; }), 'in step'), assert.ok(-182 - o.z < 15, 'and nearer');
    const all = [...g.V.f.all.values()].filter((f) => f.do !== 'open');
    // (every one of them, from anywhere in the Aisle)
    for (const x of [-2, 0, 2]) for (const f of all) { if (f.do === 'open') continue; const a = [x, 1.6, Z(5)]; const L = g.light(f); const v = L.slice(0, 3).map((q, k) => q - a[k]); const d = Math.hypot(...v); assert.ok(shield(g.V, g.h, a, v.map((q) => q / d), d), `nothing to hit from ${x}`); }
    const f = lids()[0]; const L = g.light(f); const a = [L[0] + (L[0] > 0 ? 9 : -9), 1.6, L[2] - 2];
    const v = L.slice(0, 3).map((q, k) => q - a[k]); const d = Math.hypot(...v);
    assert.ok(!shield(g.V, g.h, a, v.map((q) => q / d), d), 'but from round the side there is');
  },
  // the Well-wisher: three of them, one after another, and they wander, and burst. And no Frank's got anything but his hands
  wishes() {
    const g = game(['groom'], 'bottom'); g.bare();
    g.at(0, 19.7, 0, 3);
    const f = g.put(WISHER, 19.7, 0, 17); f.cd = 0;
    for (let t = 0; t < 4.5; t += 0.05) g.at(0, 19.7, 0, 3), g.run(0.05);
    const sent = g.what('bolt').filter((e) => e.n === 6);
    assert.equal(sent.length, 3), assert.equal(g.what('wishes').length, 1, 'and you can hear it coming'), assert.ok(g.P(0).c.hp < g.P(0).c.maxHp - 15, 'and you know about it');
    g.quiet(), (g.V.f.shots.length = 0), (g.seen.length = 0);
    for (let n = 0; n < 6; n++) g.put(SPACER, n - 3, 0, 20);
    g.run(3), assert.equal(g.what('bolt').length, 0);
  },
  // he said it: “you just point and shoot and nothing does much damage to you ever”. Stood still, shooting whatever's nearest, nobody lasts
  stood() {
    for (const n of [1, 2, 4]) {
      // (they're let off lightly till Vurst's there, now: his, Dec 30. Then it's him. One go at it's not much like another, so a few of them, on average)
      const all = [2, 3, 5, 6].map((seed) => {
      const w = createWorld({ map: STATION, seed, startCp: DECKS_CP });
      const who = Array.from({ length: n }, (_, i) => addPlayer(w, 'p' + i, undefined, ['groom', 'maid', 'caterer', 'bestman'][i]));
      while (['ambush', 'nearly'].includes(w.dir.stage)) (w.dir.t = 99), tickWorld(w, 1 / 60);
      let t = 0;
      for (; t < 300 && who.some((p) => !p.c.down); t += 1 / 30) {
        if (w.dir.dk?.act === 'fight') for (const p of who) { const a = !p.c.down && target(w, w.dir.dk, p, 'nearest'); const { m } = p; if (a) applyInput(w, p.id, parseInput({ f: 0, s: 0, yaw: Math.atan2(-(a.at[0] - m.x), -(a.at[2] - m.z)), pitch: Math.atan2(a.at[1] - m.y - 1.6, Math.hypot(a.at[0] - m.x, a.at[2] - m.z)), atk: true, dt: 1 / 30 })); }
        tickWorld(w, 1 / 30);
      }
      return t; });
      const t = all.reduce((a, q) => a + q, 0) / all.length;
      console.log(`   (${n}: ${t.toFixed(0)} s)`), assert.ok(t > 7 && t < T.vurst + (n > 1 ? 45 : 90), `${n} of them, stood still: ${t.toFixed(0)} s`);
    }
  },
  // the way up's shut till you've won where you are; every way up; and only to you
  veils() {
    const g = game(['groom', 'maid'], 'bottom');
    const V = g.V; g.bare();
    // (running, and jumping, straight at it, from x, z)
    const rush = (x, y, z, yaw = 0, s = 3) => { g.at(0, x, y, z), g.at(1, 0, y ? 2 : 0, y ? 42 : 3); let t = 0; for (; t < s; t += 0.1) (g.input.p0 = { f: 1, yaw, sprint: true, jump: Math.round(t * 10) % 5 === 0 }), g.P(0).c.hp = 100, g.run(0.1); g.input.p0 = {}; const m = g.P(0).m; return { z: -182 - m.z, y: m.y, x: m.x }; };
    for (const x of [0, 20, -8, 28, -28]) { const m = rush(x, 0, x === 20 ? 23.4 : x ? 21 : 23); assert.ok(m.z < 27.1, `not up there yet, from ${x}: ${JSON.stringify(m)}`); }
    // they can, and so can what you shoot
    const f = g.put(SPACER, 7, 2, 30); g.at(0, 7, 0, 18), g.at(1, 8, 0, 18), g.run(7);
    assert.ok(-182 - g.h.z[g.i(f)] < 25.5, 'they come down through it'), g.quiet();
    const u = g.put(USHER, 7, 2, 29); hold(g, u), g.at(0, 7, 0, 15);
    const hp = g.h.hp[g.i(u)]; g.shoot(0, g.light(u), 0.4), assert.ok(g.i(u) < 0 || g.h.hp[g.i(u)] < hp, 'and you can shoot up through it'), g.quiet();
    // Vurst's dead: up you go; and as far as the module, but not to it
    Object.assign(V, { leg: 'vurst', started: true, boss: { what: 'vurst', dead: true, id: -1 } }), g.run(0.1);
    assert.deepEqual(VEIL_GATES.map((n) => g.w.gates[n]), [0, 1]), assert.equal(g.what('unseal').length, 1), assert.equal(V.leg, 'middle');
    g.run(0.1), g.quiet(), (V.orbs = []), Object.assign(V, { started: true, legT: 0, calm: -1e9, spent: -1e9 });
    for (const x of [0, 28, -28]) assert.ok(rush(x, 0, 21).z > 28, `up you go, from ${x}`);
    for (const x of [-13, 13]) assert.ok(rush(x, 2, 43).z > 49.5, 'and up again');
    for (const x of [0, -5, 13]) { const m = rush(x, 4, 50); assert.ok(m.z < 55.5, `but not to that, from ${x}: ${JSON.stringify(m)}`); }
    // Fûtlong's dead, and there's nothing in the way
    Object.assign(V, { leg: 'futlong', started: true, boss: { what: 'futlong', dead: true, id: -1 } }), g.run(0.1);
    assert.equal(V.leg, 'plug'), assert.deepEqual(VEIL_GATES.map((n) => g.w.gates[n]), [0, 0]), assert.ok(rush(0, 4, 50, 0, 2).z > 57, 'all the way');
    // and another go shuts them again
    Object.assign(g.w, { fail: 0.05 }), g.run(1), assert.deepEqual(VEIL_GATES.map((n) => g.w.gates[n]), [0, 0], 'you had got to the top: so it is all still open');
  },
  // the Chaperones: while there's one looking after it, nobody can hurt the wall; and you can't get at one from the middle, down the side or out there
  // it keeps up with whoever it's looking after, off to one side; and there's never any of its light further than it can reach
  chaperones() {
    const g = game(['groom', 'maid'], 'bottom');
    for (const n of [0, 1]) g.P(n).c.invincible = true;
    g.run(0.1), g.V.wall_([0, 0, Z(29.4)], 3, 0, ['l', 'r'], 22);
    const all = () => [...g.V.f.all.values()];
    const at = (f) => [g.h.x[g.i(f)], g.h.z[g.i(f)]];
    let far = 0;
    for (let t = 0; t < 26; t += 0.25) {
      g.at(0, 14 * Math.sin(t / 4), 0, 6), g.at(1, 14 * Math.sin(t / 4) + 2, 0, 5), g.run(0.25);
      for (const [id, x, , z] of worldEntities(g.w).find?.((e) => e?.dk)?.dk?.wd ?? packFive(g.V).wd ?? []) { const [a, b] = at(all().find((f) => f.id === id)); far = Math.max(far, Math.hypot(a - x, b - z)); }
    }
    assert.ok(far > 3 && far <= 14.5, `never over the whole map: ${far.toFixed(1)}`);
    const [a, b] = all().filter((f) => f.kind === CHAPERONE).sort((p, q) => p.near - q.near);
    const lid = all().find((f) => f.kind === PALLBEARER);
    const hurt = () => { const was = g.h.hp[g.i(lid)]; damageHotdog(g.h, g.i(lid), 60, g.h.x[g.i(lid)], g.h.z[g.i(lid)] - 1, 0, 0, g.w.events, 'p0', 'gun', g.w.time); return was - (g.h.hp[g.i(lid)] || 0); };
    const kill = (f) => { damageHotdog(g.h, g.i(f), 1e5, g.h.x[g.i(f)], g.h.z[g.i(f)] + 1, 0, 0, g.w.events, 'p0', 'gun', g.w.time), g.run(0.1); };
    assert.equal(hurt(), 0, 'not a mark'), kill(a), assert.equal(hurt(), 0, 'nor with one of them gone');
    b.near = false, assert.ok(hurt() > 0, 'too far off to do them any good'), (b.near = true);
    kill(b), assert.ok(hurt() > 0, 'and with neither'), assert.equal(lid.do, 'reel');
  },
  // a row of Pallbearers never just stands there: it's on its way to you, or it's got to you. Wherever you are, and whatever's in the way
  marching() {
    for (const [px, pz, seed] of [[0, 3], [-10, 12], [10, 9], [-9, 20], [8, 24]]) {
      const g = game(['groom'], 'bottom');
      g.P(0).c.invincible = true, g.at(0, px, 0, pz), g.run(0.1), g.V.wall_([0, 0, Z(30)], 4, 0, [], 24);
      let idle = 0, worst = 0, was = null, got = 0;
      for (let t = 0; t < 45 && !got; t += 0.5) {
        g.at(0, px, 0, pz), g.run(0.5);
        const all = [...g.V.f.all.values()].filter((f) => f.kind === PALLBEARER);
        if (!all.length) break;
        const c = [0, 1].map((k) => all.reduce((n, f) => n + (k ? g.h.z : g.h.x)[g.i(f)], 0) / all.length);
        const d = Math.hypot(c[0] - g.P(0).m.x, c[1] - g.P(0).m.z);
        got = d < 3.6;
        idle = was && t > 2 && !got && Math.hypot(c[0] - was[0], c[1] - was[1]) < 0.25 ? idle + 0.5 : 0, (worst = Math.max(worst, idle)), (was = c);
      }
      assert.ok(got && worst < 3, `${px}, ${pz}: ${got ? 'got there' : 'never got there'}, ${worst} s stood about`);
    }
  },
  // he knocks you off it
  smack() {
    let off = 0;
    const all = [];
    for (const x of [-30, -29.7, -2.6, 2.6, 24, 28]) for (const what of ['sweep', 'charge', 'slam']) {
      const g = game(['groom'], 'vurst');
      g.at(0, x, 0, 4), wakeBoss(g.w, g.V, 'vurst', 1), (g.P(0).c.invincible = true), g.run(5.8), (g.P(0).c.invincible = false);
      const L = g.V.boss ?? wakeBoss(g.w, g.V, 'vurst', 1), i = slot(g.h, L.id);
      g.at(0, x, 0, 9.5), (g.P(0).c.hp = g.P(0).c.maxHp = 400), (g.h.x[i] = x), (g.h.z[i] = Z(12.9)), (g.h.y[i] = 0), (g.h.yaw[i] = Math.PI), (g.V.more = 99);
      Object.assign(L, { do: what === 'slam' ? 'raise' : what, t: what === 'charge' ? 3 : 0.05, hits: new Set() });
      let low = 9, wide = 0;
      for (let t = 0; t < 4; t += 1 / 30) { g.run(1 / 30); const { m, c } = g.P(0); low = Math.min(low, m.y), (wide = Math.max(wide, Math.abs(m.x - x))); if (c.down || m.y < -3) break; }
      const gone = low < -2 || g.what('fell').length; if (gone) off++;
      all.push(`${what} ${x}: ${wide.toFixed(0)} m${gone ? ' off' : ''}`), assert.ok(gone || wide > 7, all.at(-1));
    }
    console.log('  ', all.join(', ')), assert.ok(off >= 6, `${off} of ${all.length} over the side`);
    // (but you've a jetpack: get on it straight away, and you can get back to it, more often than not)
    let back = 0;
    for (const x of [-30, -29.7, 24, 28]) for (const what of ['sweep', 'slam']) {
      const g = game(['groom'], 'vurst');
      g.at(0, x, 0, 4), wakeBoss(g.w, g.V, 'vurst', 1), (g.P(0).c.invincible = true), g.run(5.8), (g.P(0).c.invincible = false);
      const L = g.V.boss, i = slot(g.h, L.id);
      g.at(0, x, 0, 9.5), (g.P(0).c.hp = g.P(0).c.maxHp = 400), (g.h.x[i] = x), (g.h.z[i] = Z(12.9)), (g.h.y[i] = 0), (g.h.yaw[i] = Math.PI), (g.V.more = 99);
      Object.assign(L, { do: what === 'slam' ? 'raise' : what, t: 0.05, hits: new Set() }), g.run(0.1), Object.assign(L, { do: 'stun', t: 9 });
      for (let t = 0; t < 5; t += 1 / 30) { const { m } = g.P(0); g.input.p0 = { yaw: (Math.sign(m.x) * Math.PI) / 2, f: 1, s: 0, sprint: true, jump: t > 0.75 && Math.floor(t * 30) % 60 !== 23 }; g.run(1 / 30); }
      if (!g.P(0).c.down && !g.what('fell').length) back++;
    }
    console.log(`   back on it with the jets: ${back} of 8`), assert.ok(back >= 4);
  },
  // the Candlelighter: the deck burns, for a bit; and so do you, if you stop there
  candle() {
    const g = game(['groom'], 'bottom');
    g.at(0, 0, 0, 6);
    const f = g.put(CANDLE, 0, 0, 17); f.cd = 0;
    const [x, z] = [g.h.x[g.i(f)], g.h.z[g.i(f)]];
    let far = 0; for (let t = 0; t < 2.4; t += 0.1) g.run(0.1), (far = Math.max(far, Math.hypot(g.h.x[g.i(f)] - x, g.h.z[g.i(f)] - z)));
    assert.ok(g.V.f.fires.length >= 2, `alight: ${g.V.f.fires.length}`), assert.ok(far > 2, 'and never still');
    g.quiet(), (g.V.f.shots.length = 0);
    const o = g.V.f.fires[0]; Object.assign(g.P(0).m, { x: o.x, z: o.z, y: 0 }), (g.P(0).c.hp = 150);
    g.run(1), assert.ok(g.P(0).c.hp < 137, `burnt: ${g.P(0).c.hp}`), g.run(7), assert.equal(g.V.f.fires.length, 0, 'and it goes out');
  },
  // out to what's floating off the sides, and back; and there's no getting round a veil that way
  isles() {
    const g = game(['groom'], 'bottom');
    for (const [n, o] of ISLES.entries()) for (const way of ['out', 'back']) {
      VEIL_GATES.forEach((v, k) => { g.w.gates[v] = o.tier > k ? 0 : 1; });
      let { m } = g.P(0);
      Object.assign(m, { vx: 0, vy: 0, vz: 0, g: 1, ju: 0, jh: 0 }), ([m.x, m.y, m.z] = way === 'out' ? o.from : o.over);
      let ok = false;
      for (let t = 0, up = false; t < 8 && !ok; t += 1 / 60) { ({ m } = g.P(0)), (g.P(0).c.hp = 150); const a = flight(g.P(0), [n, way]); const d = a.dir ?? [a.at[0] - m.x, a.at[2] - m.z]; g.input.p0 = { f: -d[1], s: d[0], sprint: a.sprint, jump: Boolean(a.jump) }; g.run(1 / 60); ({ m } = g.P(0)); up ||= !m.g; ok = up && m.g && (isleAt(m.x, m.y, m.z) === n) === (way === 'out'); }
      assert.ok(ok && !g.P(0).c.down, `${way}, ${n}`);
    }
    for (const [k, o] of [[1, ISLES[0]], [1, ISLES[1]]]) {
      VEIL_GATES.forEach((v, q) => { g.w.gates[v] = q === k ? 1 : 0; });
      let { m } = g.P(0); Object.assign(m, { x: (o.box[0] + o.box[1]) / 2, y: o.y, z: Z(o.box[3] - 1), vx: 0, vy: 0, vz: 0, g: 1, ju: 0, jh: 0 });
      let far = 0;
      for (let t = 0; t < 4; t += 1 / 60) { g.P(0).c.hp = 150, g.P(0).c.down = 0; if (m.y > -4) far = Math.max(far, -182 - m.z); g.input.p0 = { f: 1, yaw: 0, sprint: true, jump: Math.floor(t * 4) !== 1 }; g.run(1 / 60), ({ m } = g.P(0)); if (m.y < -4) break; }
      assert.ok(far < [27.1, 55.5][k], `not past the veil: ${far.toFixed(1)}`);
    }
  },
  // nobody's shut in the room before it: whoever joins (or comes back) once it's begun is with the rest of you, wherever you've got to; and so's whoever gets up after 15 s, whoever's first in the list
  joins() {
    const { w, V, run, at } = game(['groom', 'dj'], 'middle');
    const ps = (id) => w.players.get(id);
    const onIt = (p) => p.m.z < Z(0) && p.m.y > -0.5;
    for (const g of VEIL_GATES) w.gates[g] = 0;
    at(0, 0, 2, 34), at(1, 3, 2, 34), run(0.2);
    w.players.delete('p0'), addPlayer(w, 'p0', undefined, 'groom');
    assert.ok(!onIt(ps('p0')), 'they start in the room');
    run(0.1);
    assert.ok(onIt(ps('p0')) && Math.hypot(ps('p0').m.x - 3, ps('p0').m.z - Z(34)) < 1 && ps('p0').m.y > 1.9, 'and are with you: ' + JSON.stringify(ps('p0').m));
    const last = ps('p1');
    w.players.delete('p1'), w.players.set('p1', last);
    w.hurt(last, 1e5, last.m.x, last.m.z, true), run(0.1), assert.ok(last.c.down);
    run(16);
    assert.ok(!last.c.down && onIt(last), 'up again, and out here');
    // (nobody up to be with: where you all start)
    w.hurt(last, 1e5, last.m.x, last.m.z, true), w.players.delete('p0'), addPlayer(w, 'p0', undefined, 'groom'), run(0.1);
    assert.ok(onIt(ps('p0')) && ps('p0').m.z > Z(15), 'at the start');
    assert.ok(V === w.dir.dk && V.act === 'fight');
  },
  // and bots get all the way through it, with nothing in what's sent that shouldn't be
  bots() {
    const w = createWorld({ seed: 3, map: STATION, startCp: DECKS_CP });
    while (['ambush', 'nearly'].includes(w.dir.stage)) (w.dir.t = 99), tickWorld(w, 1 / 60);
    const team = new BotTeam({ myId: 'tv', observer: true, world: w, roster: () => ({}) });
    for (const c of ['groom', 'bestman', 'caterer', 'bartender', 'dj']) team.add(c);
    let t = 0;
    let goes = 1;
    let seq = 0;
    for (; t < 2400 && w.dir.stage !== 'demo'; t += 1 / 30) {
      team.step(1 / 60), team.step(1 / 60), tickWorld(w, 1 / 30);
      for (const e of w.log) if (e.seq > seq) { seq = e.seq; if (e.k === 'restart') goes++; }
      if (Math.round(t * 30) % 20 === 0) { const sent = JSON.stringify(worldEntities(w)['d:0'].dk ?? {}); assert.ok(!/null|NaN/.test(sent), sent.slice(0, 400)); }
    }
    console.log(`   (${Math.round(t)} s, ${goes} goes, got to ${w.dir.dk?.leg})`), assert.equal(w.dir.stage, 'demo');
  },
};
const only = process.env.ONLY?.split(',') ?? Object.keys(TESTS);
let bad = 0;
for (const name of only) try { TESTS[name](), console.log('ok  ', name); } catch (e) { bad++, console.log('FAIL', name, e.stack.split('\n').slice(0, 5).join('\n')); }
process.exit(bad ? 1 : 0);
void KNEELER, SINGER;
