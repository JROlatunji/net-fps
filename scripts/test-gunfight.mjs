// The rules of level 3's last fight as a gunfight (docs/level-3-gunfight.md; js/gunfight.js, foes.js, bosses.js): node scripts/test-gunfight.mjs    ONLY=lid,dome: just those
// (Whether people could get through it: scripts/test-gunfight-people.mjs)
import assert from 'node:assert/strict';
import { BotTeam } from '../js/bot.js';
import { DECKS_CP } from '../js/deckplan.js';
import { STATION } from '../js/level3.js';
import { BELLRINGER, CANDLE, CHAPERONE, GLUTTON, KNEELER, PALLBEARER, SINGER, SPACER, USHER, damageHotdog } from '../js/horde.js';
import { P, add, addPair, addSinger, doing, dropDome, lightOf, shield, slot } from '../js/foes.js';
import { T } from '../js/gunfight.js';
import { wakeBoss } from '../js/bosses.js';
import { chaperone } from '../js/rites.js';
import { flight } from '../js/fivebot.js';
import { addWall, postOf } from '../js/lidwall.js';
import { target } from '../js/fivebot.js';
import { clearLine, rayWall, solidAt } from '../js/geo.js';
import { CRATES, HILL, ISLES, PLUG, POSTS, TIERS, isleAt, VEIL_GATES, Z } from '../js/tiers.js';
import { addPlayer, applyInput, createWorld, parseInput, tickWorld, worldEntities } from '../js/sim.js';

const DT = 1 / 60;
const game = (who = ['groom'], leg = null) => {
  const w = createWorld({ seed: 4, map: STATION, startCp: DECKS_CP });
  who.forEach((c, i) => addPlayer(w, 'p' + i, undefined, c));
  while (['ambush', 'nearly'].includes(w.dir.stage)) (w.dir.t = 99), tickWorld(w, 1 / 60);
  const seen = [];
  let from = 0;
  const input = {};
  const run = (s) => { for (let n = 0; n < Math.round(s * 60); n++) { for (const id of w.players.keys()) applyInput(w, id, parseInput({ f: 0, s: 0, yaw: 0, pitch: 0, dt: DT, ...(input[id] ?? {}) })); tickWorld(w, DT); for (const e of w.log) if (e.seq > from) (from = e.seq), seen.push(e); } };
  const at = (i, x, y, z) => Object.assign(w.players.get('p' + i).m, { x, y, z: Z(z), vx: 0, vy: 0, vz: 0, g: 1 });
  run(0.3), at(0, 0, 0, 3), (w.dir.dk.hit = true), run(0.1);
  const V = w.dir.dk;
  assert.equal(V.act, 'fight');
  // (nothing coming but what a test asks for)
  const quiet = () => { for (let i = 0; i < w.horde.used; i++) if (w.horde.on[i]) (w.horde.on[i] = 0), w.horde.alive--; V.f.all.clear(); };
  if (leg !== null) quiet(), Object.assign(V, { leg, started: true, queue: [[1e9, -1, () => {}]], more: 1e9, legT: 0 });
  const put = (kind, x, y, z, more) => { const f = add(w, V, kind, x, y, Z(z), more); return f; };
  const what = (k) => seen.filter((e) => e.what === k);
  // from [x, y, z], at a spot: aimed, and one shot
  const shoot = (i, to, secs = 0.12) => { const { m } = w.players.get('p' + i); const [x, y, z] = to; input['p' + i] = { yaw: Math.atan2(-(x - m.x), -(z - m.z)), pitch: Math.atan2(y - m.y - 1.6, Math.hypot(x - m.x, z - m.z)), atk: true }; run(secs); input['p' + i] = { ...input['p' + i], atk: false }; };
  const light = (f) => lightOf(V, w.horde, slot(w.horde, f.id));
  return { w, V, run, at, put, input, seen, what, shoot, light, quiet, h: w.horde, i: (f) => slot(w.horde, f.id), P: (n) => w.players.get('p' + n) };
};
const near = (a, b, by, why) => assert.ok(Math.abs(a - b) <= by, `${why}: ${a}, not ${b}`);
const hold = (g, f) => { doing(f, 'reel', 99); }; // (stood still)

const TESTS = {
  // five minutes; and when it's gone, so's that go: and it's all five minutes again, from the way in
  clock() {
    const g = game(['groom'], 'bottom');
    near(g.V.clock, T.clock, 0.5, 'five minutes');
    g.run(2), near(g.V.clock, T.clock - 2.1, 0.3, 'and it goes');
    g.V.clock = 0.05, g.run(0.2);
    assert.equal(g.V.act, 'late'), assert.equal(g.what('late').length, 1);
    g.run(T.late + 1);
    assert.equal(g.w.dir.dk.leg, 'bottom'), near(g.w.dir.dk.clock, T.clock, 1.5, 'and it starts again');
    // (as far up as you like, and everybody down: the same. No checkpoints)
    Object.assign(g.w.dir.dk, { leg: 'hill', clock: 40 }), g.at(0, 0, 4, 50), Object.assign(g.w, { fail: 0.05 }), g.run(1);
    assert.equal(g.w.dir.dk.leg, 'bottom'), near(g.w.dir.dk.clock, T.clock, 1.5, 'the whole five minutes');
    near(g.P(0).m.y, 0, 0.1, 'from the way in'), assert.ok(g.w.dir.dk.ease < 0.7, 'and fewer of them each time');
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
    assert.ok(f.aside > 0 && g.h.hp[g.i(f)] < was, 'the gauntlet'), assert.equal(ray([0, 1.6, Z(3)], [x, y, z]), null);
  },
  // nothing gets into a dome; you do, and it costs you; and with its Watcher dead it's gone, and they're all reeling
  dome() {
    const g = game(['groom', 'maid'], 'bottom');
    const f = dropDome(g.w, g.V, [0, 0, Z(12)]);
    const u = g.put(USHER, 1.2, 0, 12.5);
    g.at(0, 0, 0, 3), g.at(1, 24, 0, 3), g.run(1.3), assert.equal(f.dome, 1);
    const l = g.light(f);
    g.shoot(0, l.slice(0, 3), 0.6);
    assert.equal(g.h.hp[g.i(f)], 160, 'from outside');
    g.P(0).c.hp = g.P(0).c.maxHp, g.at(0, 0, 0, 10.4), g.run(1);
    const { hp, maxHp } = g.P(0).c;
    assert.ok(hp < maxHp * 0.85 && hp > maxHp * 0.3, `it costs you: ${hp}`);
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
    g.at(0, 0, 0, 5);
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
    g.P(0).c.invincible = true;
    const L = wakeBoss(g.w, g.V, 'vurst', 1);
    g.run(1.7);
    const hit = (n) => { const was = L.hp; damageHotdog(g.h, slot(g.h, L.id), n, 0, 0, 0, 0, g.w.events, 'p0', 'gun', 0); return was - L.hp; };
    assert.ok(hit(20) < 5, 'not on his feet');
    // (you, up against the front of the next tier)
    let t = 0;
    while (L.do !== 'jam' && t < 20) g.at(0, -7, 0, 23.3), g.run(0.05), (t += 0.05);
    assert.equal(L.do, 'jam'), near(hit(20), 20, 0.1, 'stuck');
    hit(9999), assert.equal(L.stage, 1), near(L.hp, L.part * 2, 0.1, 'a third at a time');
    // and one of the crates
    const [x0, x1, z0] = CRATES[0];
    Object.assign(L, { do: 'charge', t: 3, hits: new Set() }), (g.h.x[slot(g.h, L.id)] = (x0 + x1) / 2), (g.h.z[slot(g.h, L.id)] = Z(z0 + 6)), (g.h.yaw[slot(g.h, L.id)] = Math.PI);
    g.run(0.8), assert.equal(g.w.gates.crate0, 0, 'straight through it');
  },
  // the hill: it charges while there's somebody in the ring, and waits if there isn't; a Frank on the plug takes it back down, but never past a quarter it's had; each quarter pulls something; and at the end of it, that's it
  hill() {
    const g = game(['groom', 'maid'], 'plug');
    for (const p of g.w.players.values()) p.c.invincible = true;
    g.at(1, 20, 0, 5), g.at(0, 0, 4, 50), g.run(1), assert.equal(g.V.leg, 'plug');
    g.at(0, PLUG.x, 4, 57), g.run(0.1), assert.equal(g.V.leg, 'hill');
    const { V } = g;
    const still = () => { V.more = 1e9, (V.singers = 0), (V.started = true); };
    still(), g.at(0, HILL.x, 4, 54), g.run(3), still();
    const was = V.charge;
    g.run(4), near(V.charge - was, 4, 0.2, 'a second a second');
    g.at(0, 13, 4, 46), g.run(2), near(V.charge, was + 4, 0.2, 'nobody there');
    const lid = g.put(PALLBEARER, 12, 4, 47);
    const f = g.put(SPACER, 0, 4, 55, { plug: true });
    g.at(0, HILL.x, 4, 54), (V.charge = T.hill.long * 0.25 - 0.1), g.run(0.3);
    assert.equal(V.pulled, 1), assert.equal(f.hat, 0, 'their hats');
    doing(f, 'tug', 99), (V.charge = T.hill.long * 0.25 + 1), g.run(3);
    near(V.charge, T.hill.long * 0.25, 0.05, 'and no further back than that');
    doing(f, 'reel', 99), (V.charge = T.hill.long * 0.5 - 0.1), g.run(0.3), assert.equal(lid.lid, 0, 'their lids'), assert.equal(V.boss?.what, 'ghrill');
    V.boss = null, (V.charge = T.hill.long * 0.75 - 0.1), g.run(0.4), assert.equal(f.do, 'stuck', 'and them');
    V.charge = T.hill.long - 0.1, g.run(0.4), assert.equal(V.act, 'clear'), assert.equal(g.h.alive, 0);
    g.run(T.won + 0.5), assert.notEqual(g.w.dir.stage, 'decks');
  },
  // over the edge's still death; and somebody can get to you
  edge() {
    const g = game(['groom', 'maid'], 'middle');
    g.at(0, 26, 6, 40), (g.w.players.get('p0').edge = null), g.at(1, 0, 2, 30), g.run(0.1), g.at(0, 21, 2, 40), g.run(0.3), g.at(0, 24.5, 2, 40), g.run(2.5);
    const { c, m } = g.P(0);
    assert.ok(c.down), near(m.y, 2, 0.2, 'on the tier you went off');
  },
  // a wall of lids: nothing you do from in front of it counts; from the side it does; and it comes at you in step
  wall() {
    const g = game(['groom', 'maid'], 'bottom');
    g.at(0, 0, 0, 5), g.at(1, 2, 0, 5);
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
  // the wedding's fireworks: he lets one off, it hurts, and he's on his back; and one who's lit goes off by you, or where you shoot him
  fireworks() {
    const g = game(['groom'], 'bottom');
    g.at(0, 0, 0, 8);
    const f = g.put(SPACER, 0, 0, 18, { gun: 1 }); f.cd = 0, g.run(2.2);
    assert.ok(g.what('bolt').some((e) => e.n === 6), 'off it goes'), assert.ok(['trip', 'go', 'aim'].includes(f.do));
    g.quiet(), (g.V.f.shots.length = 0), (g.P(0).c.hp = g.P(0).c.maxHp);
    g.put(SPACER, 0, 0, 18, { lit: 1 }), g.run(2.5);
    assert.equal(g.what('pop').length, 1), assert.ok(g.P(0).c.hp < g.P(0).c.maxHp - 15, 'and you know about it');
  },
  // he said it: “you just point and shoot and nothing does much damage to you ever”. Stood still, shooting whatever's nearest, nobody lasts
  stood() {
    for (const n of [1, 2, 4]) {
      const w = createWorld({ map: STATION, seed: 2, startCp: DECKS_CP });
      const who = Array.from({ length: n }, (_, i) => addPlayer(w, 'p' + i, undefined, ['groom', 'maid', 'caterer', 'bestman'][i]));
      while (['ambush', 'nearly'].includes(w.dir.stage)) (w.dir.t = 99), tickWorld(w, 1 / 60);
      let t = 0;
      for (; t < 60 && who.some((p) => !p.c.down); t += 1 / 30) {
        if (w.dir.dk?.act === 'fight') for (const p of who) { const a = !p.c.down && target(w, w.dir.dk, p, 'nearest'); const { m } = p; if (a) applyInput(w, p.id, parseInput({ f: 0, s: 0, yaw: Math.atan2(-(a.at[0] - m.x), -(a.at[2] - m.z)), pitch: Math.atan2(a.at[1] - m.y - 1.6, Math.hypot(a.at[0] - m.x, a.at[2] - m.z)), atk: true, dt: 1 / 30 })); }
        tickWorld(w, 1 / 30);
      }
      assert.ok(t < 40, `${n} of them, stood still: ${t.toFixed(0)} s`);
    }
  },
  // the way up's shut till you've won where you are; every way up; and only to you
  veils() {
    const g = game(['groom', 'maid'], 'bottom');
    const V = g.V;
    // (running, and jumping, straight at it, from x, z)
    const rush = (x, y, z, yaw = 0, s = 3) => { g.at(0, x, y, z), g.at(1, 0, y, y ? 26 : 3); let t = 0; for (; t < s; t += 0.1) (g.input.p0 = { f: 1, yaw, sprint: true, jump: Math.round(t * 10) % 5 === 0 }), g.P(0).c.hp = 100, g.run(0.1); g.input.p0 = {}; const m = g.P(0).m; return { z: -182 - m.z, y: m.y, x: m.x }; };
    for (const x of [0, 11, -20, 24, -24, 31]) { const m = rush(x, 0, x === -24 ? 21.9 : 12); assert.ok(m.z < 24.1 && !(m.z > 19.8 && m.x > 28.3), `not up there yet, from ${x}: ${JSON.stringify(m)}`); }
    // they can, and so can what you shoot
    const f = g.put(SPACER, 0, 2, 27); g.at(0, 0, 0, 12), g.at(1, 3, 0, 12), g.run(4);
    assert.ok(-182 - g.h.z[g.i(f)] < 20, 'they come down through it'), g.quiet();
    const u = g.put(USHER, 0, 2, 26); hold(g, u), g.at(0, 0, 0, 14);
    const hp = g.h.hp[g.i(u)]; g.shoot(0, g.light(u), 0.4), assert.ok(g.i(u) < 0 || g.h.hp[g.i(u)] < hp, 'and you can shoot up through it'), g.quiet();
    // Vurst's dead: up you go; and no further
    Object.assign(V, { leg: 'vurst', started: true, boss: { what: 'vurst', dead: true, id: -1 } }), g.run(0.2);
    assert.deepEqual(VEIL_GATES.map((n) => g.w.gates[n]), [0, 1]), assert.equal(g.what('unseal').length, 1), assert.equal(V.leg, 'middle');
    Object.assign(V, { rest: 0, started: true, queue: [[1e9, -1, () => {}]], legT: 0 });
    assert.ok(rush(0, 0, 14).z > 25, 'up you go');
    for (const x of [0, -12, 18, 31]) { const m = rush(x, 2, x === 31 ? 30 : 36); assert.ok(m.z < 44.1 && !(m.z > 34.8 && m.x > 22.3), `but no further, from ${x}: ${JSON.stringify(m)}`); }
    // (there's no waiting it out: somebody's still about, and it stays shut. Then nobody is)
    for (let n = 0; n < 5; n++) hold(g, g.put(USHER, n, 2, 30));
    V.queue = [], V.legT = 200, g.run(0.2), assert.equal(V.leg, 'middle'), assert.equal(g.w.gates[VEIL_GATES[1]], 1);
    g.quiet(), g.run(0.2), assert.equal(V.leg, 'futlong'), assert.deepEqual(VEIL_GATES.map((n) => g.w.gates[n]), [0, 0]);
    g.quiet(), (V.boss = null), assert.ok(rush(0, 2, 36).z > 45, 'all the way');
    // and another go shuts them again
    Object.assign(g.w, { fail: 0.05 }), g.run(1), assert.deepEqual(VEIL_GATES.map((n) => g.w.gates[n]), [1, 1]);
  },
  // the Chaperones: while there's one looking after it, nobody can hurt the wall; and you can't get at one from the middle, down the side or out there
  chaperones() {
    game();
    const all = [...POSTS.map((o, n) => [o.stand, o.spot, n < 2 ? 0 : 1]), ...ISLES.slice(0, 4).map((o) => [o.post, o.spots[3], o.tier])];
    for (const [[x, y, z], spot, tier] of all) {
      assert.ok(!solidAt(x, y + 1, z) && !solidAt(spot[0], y + 1, spot[2]), 'room to stand'), assert.ok(clearLine(spot[0], y + 1.6, spot[2], x, y + 2.4, z), `you can get at it, ${x}`);
      const [, , z0, z1, floor] = TIERS[tier];
      for (let a = -9; a <= 9; a += 3) for (let b = z0 + 1; b < z1 - 5; b += 2) { const v = [x - a, y + 2.4 - floor - 1.6, z - Z(b)]; const d = Math.hypot(...v); assert.ok(rayWall(a, floor + 1.6, Z(b), ...v.map((q) => q / d), d) < d - 0.45, `but not from the Aisle: ${x}, from ${a}, ${b}`); }
    }
    const g = game(['groom', 'maid'], 'bottom');
    g.at(0, 0, 0, 3), g.at(1, 2, 0, 3);
    const w = addWall(g.w, g.V, [0, 0, Z(17)], 3, 1);
    const [a, b] = [0, 1].map((n) => chaperone(g.w, g.V, POSTS[n].stand, POSTS[n].yaw, { wall: w.n, post: n + 1 }));
    g.run(1);
    const lid = [...g.V.f.all.values()].find((f) => f.kind === PALLBEARER);
    const hurt = () => { const was = g.h.hp[g.i(lid)]; damageHotdog(g.h, g.i(lid), 60, g.h.x[g.i(lid)], g.h.z[g.i(lid)] - 1, 0, 0, g.w.events, 'p0', 'gun', g.w.time); return was - (g.h.hp[g.i(lid)] || 0); };
    const kill = (f) => { damageHotdog(g.h, g.i(f), 1e5, g.h.x[g.i(f)], g.h.z[g.i(f)] + 1, 0, 0, g.w.events, 'p0', 'gun', g.w.time), g.run(0.1); };
    assert.equal(hurt(), 0, 'not a mark'), assert.ok(JSON.stringify(worldEntities(g.w)).includes('"wd":'), 'and everybody can see why');
    kill(a), assert.equal(hurt(), 0, 'nor with one of them gone'), kill(b), assert.ok(hurt() > 0, 'and with neither');
    assert.equal(lid.do, 'reel');
  },
  // the Candlelighter: the deck burns, for a bit; and so do you, if you stop there
  candle() {
    const g = game(['groom'], 'bottom');
    g.at(0, 0, 0, 6);
    const f = g.put(CANDLE, 0, 0, 17); f.cd = 0;
    const [x, z] = [g.h.x[g.i(f)], g.h.z[g.i(f)]];
    g.run(2.4), assert.ok(g.V.f.fires.length >= 2, `alight: ${g.V.f.fires.length}`), assert.ok(Math.hypot(g.h.x[g.i(f)] - x, g.h.z[g.i(f)] - z) > 2, 'and never still');
    g.quiet(), (g.V.f.shots.length = 0);
    const o = g.V.f.fires[0]; Object.assign(g.P(0).m, { x: o.x, z: o.z, y: 0 }), (g.P(0).c.hp = 150);
    g.run(1), assert.ok(g.P(0).c.hp < 137, `burnt: ${g.P(0).c.hp}`), g.run(7), assert.equal(g.V.f.fires.length, 0, 'and it goes out');
  },
  // the Bellringer: a ring along the deck, that throws you, if you're stood on it; and jumped, it doesn't
  bell() {
    for (const up of [false, true]) {
      const g = game(['groom'], 'bottom');
      g.at(0, 0, 0, 6);
      const f = g.put(BELLRINGER, 0, 0, 10); f.cd = 0, (g.P(0).c.hp = 150);
      let most = 0;
      for (let t = 0; t < 2.6; t += 0.05) { if (up) { const w = g.V.f.waves?.[0]; g.input.p0 = { jump: Boolean(w) && w.r < 3 }; } g.run(0.05), (most = Math.max(most, Math.hypot(g.P(0).m.vx, g.P(0).m.vz))); }
      assert.equal(g.what('toll').length, 1), assert.equal(g.what('thrown').length, up ? 0 : 1, up ? 'over it' : 'over you go'), up || assert.ok(most > 6);
    }
    // (hard, but for just after)
    const g = game(['groom'], 'bottom'); g.at(0, 0, 0, 3);
    const f = g.put(BELLRINGER, 0, 0, 15); const hit = () => { const was = g.h.hp[g.i(f)]; damageHotdog(g.h, g.i(f), 100, 0, 0, 0, 0, g.w.events, 'p0', 'gun', g.w.time); return was - g.h.hp[g.i(f)]; };
    const shut = hit(); doing(f, 'open', 2); assert.ok(hit() > 3 * shut, 'he is open once it is down');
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
    for (const [k, o] of [[0, ISLES[0]], [0, ISLES[1]], [1, ISLES[2]], [1, ISLES[3]]]) {
      VEIL_GATES.forEach((v, q) => { g.w.gates[v] = q === k ? 1 : 0; });
      let { m } = g.P(0); Object.assign(m, { x: (o.box[0] + o.box[1]) / 2, y: o.y, z: Z(o.box[3] - 1), vx: 0, vy: 0, vz: 0, g: 1, ju: 0, jh: 0 });
      let far = 0;
      for (let t = 0; t < 4; t += 1 / 60) { g.P(0).c.hp = 150, g.P(0).c.down = 0; if (m.y > -4) far = Math.max(far, -182 - m.z); g.input.p0 = { f: 1, yaw: 0, sprint: true, jump: Math.floor(t * 4) !== 1 }; g.run(1 / 60), ({ m } = g.P(0)); if (m.y < -4) break; }
      assert.ok(far < (o.e < 0 ? [24, 44] : [19.8, 34.8])[k], `not past the veil: ${far.toFixed(1)}`);
    }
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
    for (; t < 1100 && w.dir.stage !== 'demo'; t += 1 / 30) {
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
