// Level 3's decks (decks.js, lords.js): node scripts/test-decks.mjs. What each of them wants of you, that nothing else does it, and that bots can get all the way through.
// (How hard they are on people: scripts/test-decks-people.mjs. What they look like: scripts/stills-decks.mjs)
import assert from 'node:assert/strict';
import { BotTeam } from '../js/bot.js';
import { ALTAR, DECKS, DECKS_CP, DECK_GATES, ROOM } from '../js/deckplan.js';
import { ACTS, D } from '../js/decks.js';
import { restartDirector } from '../js/director.js';
import { LINES } from '../js/grace.js';
import { BEARER, KINDS, KNEELER, damageHotdog } from '../js/horde.js';
import { LEAPS_CP, NEAR, NEAR_SAYS, STATION } from '../js/level3.js';
import { GATE_NAMES } from '../js/level1.js';
import { leaps } from '../js/leaps.js';
import { T, slotOf } from '../js/lords.js';
import { addPlayer, applyInput, createWorld, parseInput, stepPlayer, tickWorld, worldEntities } from '../js/sim.js';

const DT = 1 / 60;
const still = (o = {}) => parseInput({ f: 0, s: 0, yaw: 0, pitch: 0, dt: DT, ...o });
// (past the scene you start the first of them with: nearly.js)
const past = (w) => w.dir.stage === 'nearly' && ((w.dir.t = NEAR.end), tickWorld(w, DT));
const game = (cp, who = ['groom', 'maid', 'dj']) => {
  const w = createWorld({ seed: 4, map: STATION, startCp: cp });
  past(w);
  who.forEach((c, i) => addPlayer(w, 'p' + i, undefined, c));
  const events = [];
  let seq = 0;
  const run = (s, input = () => ({})) => {
    for (let n = 0; n < s * 30; n++) {
      for (let k = 0; k < 2; k++) for (const id of w.players.keys()) applyInput(w, id, still(input(id, n * 2 + k)));
      tickWorld(w, DT * 2);
      for (const e of w.log) if (e.seq > seq) (seq = e.seq), events.push(e);
    }
  };
  const P = (i) => w.players.get('p' + i);
  const put = (i, x, z, y = 0) => Object.assign(P(i).m, { x, y, z, vx: 0, vy: 0, vz: 0, g: y ? 0 : 1 });
  const V = () => w.dir.dk;
  const got = (what) => events.filter((e) => e.k === 'deck' && e.what === what);
  // (nobody but whoever it's about, and nobody hurt)
  const calm = () => { const h = w.horde; for (let i = 0; i < h.used; i++) if (h.on[i] && [KNEELER, BEARER].includes(h.kind[i])) (h.on[i] = 0), h.alive--; Object.assign(V(), { come: 0, late: 0, extra: 0, next: 1e9, cakeIn: 1e9, noKnife: -1e9 }); };
  const start = () => { run(0.3); [...w.players.keys()].forEach((_, i) => put(i, i * 1.5 - 1.5, DECKS[V().n].z1 - 3)); V().hit = true; run(0.2); for (const p of w.players.values()) p.c.invincible = true; calm(); };
  const lord = (what) => V().lords.find((L) => L.what === what);
  const at = (L) => { const i = slotOf(w.horde, L.id); return [w.horde.x[i], w.horde.z[i], w.horde.yaw[i], i]; };
  // hit it, for real: from there, looking at it
  const hit = (i, L, dir, far = 2, cause = 'heavy', y = 0) => { const [x, z, yaw, n] = at(L); put(i, x + Math.sin(yaw + dir) * -far, z - Math.cos(yaw + dir) * far, y); return damageHotdog(w.horde, n, 100, P(i).m.x, P(i).m.z, 0.5, 1, w.events, 'p' + i, cause, w.time); };
  return { w, events, run, P, put, V, got, calm, start, lord, at, hit };
};
const [FRONT, BACK, LEFT, RIGHT] = [0, Math.PI, Math.PI / 2, -Math.PI / 2];

const TESTS = {
  // every line there is comes together (they go by position), and nobody says “hotdog”; and the gates are all sent
  lines() {
    const ids = Object.keys(LINES).filter((id) => /^dk\d/.test(id));
    const from = Object.keys(LINES).indexOf(ids[0]);
    assert.deepEqual(Object.keys(LINES).slice(from, from + ids.length), ids);
    for (const [, id] of NEAR_SAYS) assert.ok(!/hotdog/i.test(LINES[id][1]), id);
    for (const id of ids) assert.ok(!/hotdog/i.test(LINES[id][1]), id);
    for (const g of DECK_GATES) assert.ok(GATE_NAMES.includes(g));
  },
  // on from the jumps
  after() {
    const { w, run, P, events } = game(LEAPS_CP);
    const J = leaps();
    (w.dir.lv.lock = false), (w.dir.lv.hatch = 0.01), (w.dir.lv.said = 99), (w.dir.lv.vow = 5), (w.dir.lv.calm = true);
    const there = (i) => ((P(i).lv.rail = J.RAILS.length - 1), Object.assign(P(i).m, { lp: 1, x: J.HUB.x + i, y: -88, z: J.HUB.z, vx: 0, vy: 0, vz: 0, g: 1 }));
    // (not till the last of you's in; and then it's the scene that says how far you've got)
    run(0.1), there(0), there(1), run(6);
    assert.equal(w.dir.stage, 'leaps');
    there(2);
    for (let n = 0; n < 60 && w.dir.stage === 'leaps'; n++) run(0.5);
    assert.equal(w.dir.stage, 'nearly');
    // (nobody can go anywhere, or be hurt, and everything's said, in order)
    const from = events.length;
    run(1);
    const was = P(1).m.z;
    run(NEAR.end - 2, () => ({ f: 1, atk: true }));
    assert.equal(w.dir.stage, 'nearly'), assert.ok(Math.abs(P(1).m.z - was) < 0.01, 'stood still');
    assert.deepEqual(events.slice(from).filter((e) => e.k === 'say').map((e) => e.id), NEAR_SAYS.map(([, id]) => id));
    run(2);
    assert.equal(w.dir.stage, 'decks'), assert.equal(w.checkpoint, DECKS_CP), assert.equal(w.dir.dk.act, 'in');
    for (const i of [0, 1, 2]) assert.ok(P(i).m.lp === 2 && P(i).m.g && P(i).m.z < ROOM.z1 && P(i).m.z > ROOM.z0 && Math.abs(P(i).m.x) < ROOM.x1, 'stood in the room before it');
    // (the way on goes; and you can walk out through it, and nowhere else)
    run(2), assert.equal(w.gates[ROOM.gate], 0);
    run(4, (id) => ({ f: 1, sprint: true, yaw: { p0: 0, p1: Math.PI, p2: Math.PI / 2 }[id] }));
    assert.ok(P(0).m.z < ROOM.z0 - 3, 'out'), assert.ok(P(1).m.z < ROOM.z1 && P(1).m.g, 'the back wall'), assert.ok(P(2).m.x > ROOM.x0 && P(2).m.g, 'the side');
  },
  // start a game at the first deck, and it's the scene first; everybody down after that, and it isn't
  scene() {
    const w = createWorld({ seed: 4, map: STATION, startCp: DECKS_CP });
    addPlayer(w, 'p0', undefined, 'groom');
    const on = (s) => { for (let n = 0; n < s * 30; n++) applyInput(w, 'p0', still()), applyInput(w, 'p0', still()), tickWorld(w, DT * 2); };
    on(1), assert.equal(w.dir.stage, 'nearly');
    on(NEAR.end), assert.ok(w.dir.stage === 'decks' && w.dir.dk.act === 'in' && w.checkpoint === DECKS_CP);
    restartDirector(w, w.checkpoint), assert.equal(w.dir.stage, 'decks');
  },
  // the suit: up as high as on the jumps, and your own machine makes the same of it as the host
  suit() {
    const { w, run, P, start, put } = game(DECKS_CP, ['groom']);
    start(), put(0, 0, -118);
    let mine = JSON.parse(JSON.stringify(worldEntities(w).p0));
    let [top, worst] = [0, 0];
    for (let n = 0; n < 400; n++) {
      const i = still({ f: n % 90 < 45 ? 1 : -1, sprint: true, jump: n % 200 < 10 || (n % 200 > 40 && n % 200 < 150) });
      (mine = stepPlayer(mine, i)), applyInput(w, 'p0', i);
      const { m } = P(0);
      (top = Math.max(top, m.y)), (worst = Math.max(worst, Math.hypot(mine.x - m.x, mine.y - m.y, mine.z - m.z)));
    }
    assert.ok(top > 2.6 && top < 4.5, 'how high: ' + top), assert.ok(worst < 1e-6, 'out of step: ' + worst);
    void run;
  },
  // over the edge, and back; 20 health; and them, for good
  edge() {
    const { w, run, P, start, put, V, got } = game(DECKS_CP);
    start(), (P(1).c.invincible = false);
    const { hp } = P(1).c;
    put(1, 16, -118), run(4);
    assert.ok(got('fell').length === 1 && got('back').length === 1), assert.ok(Math.abs(P(1).m.x) < 13 && P(1).m.g), assert.equal(P(1).c.hp, hp - D.fall);
    void V, void w;
  },
  // the door's shut behind you once it's begun, and in front till they're all dead; and whoever's hung back is fetched
  doors() {
    const { w, run, P, put, V, got } = game(DECKS_CP);
    run(0.3), put(0, 0, -110);
    run(D.gather + 1);
    assert.ok(ACTS.includes(V().act) && V().act === 'fight' && got('fetched').length === 2, 'fetched');
    assert.ok(w.gates.deckIn1 && w.gates.deckOut1);
    for (const p of w.players.values()) assert.ok(p.m.z < -106), (p.c.invincible = true);
  },
  // the knife's all that'll do it, at both shoulders, and then anything will
  carver() {
    const { w, run, start, lord, hit, V, got, P } = game(DECKS_CP);
    start();
    const L = lord('carver');
    assert.ok(!L.up), hit(0, L, BACK), assert.ok(L.up, 'hit it, and it gets up');
    run(1.6);
    const { hp } = L;
    for (const d of [FRONT, BACK, LEFT, RIGHT]) hit(0, L, d);
    assert.ok(!L.cuts && L.hp === hp && got('clang').length >= 0);
    V().knife = { by: 'p0', left: 20 };
    hit(1, L, LEFT), hit(0, L, LEFT, 2, 'dj'), hit(0, L, LEFT, 9), assert.equal(L.cuts, 0, 'only whoever has it, up close, with a swing');
    hit(0, L, LEFT), hit(0, L, LEFT);
    assert.ok(L.cuts === 1 || L.cuts === 2, 'one shoulder');
    hit(0, L, RIGHT), assert.equal(L.cuts, 3);
    hit(1, L, BACK), run(0.1), assert.ok(L.hp < hp, 'and now anybody can');
    void w, void P;
  },
  // it grabs somebody, and lets go if it's hit, or if they fight their way out of it
  grab() {
    for (const how of ['hit', 'mash']) {
      const { run, start, lord, hit, put, P, at, got } = game(DECKS_CP);
      start();
      const L = lord('carver');
      hit(0, L, FRONT), run(1.5), (L.grab = 0);
      const [x, z, yaw] = at(L);
      put(0, x - Math.sin(yaw) * 2, z - Math.cos(yaw) * 2), put(1, -11, -109), put(2, 11, -109);
      for (let k = 0; k < 40 && !L.held; k++) run(0.1); // (it might be halfway through something else)
      assert.ok(got('grab').length && P(0).c.held?.id === L.id, 'got them');
      if (how === 'hit') for (let k = 0; k < 4; k++) hit(1, L, BACK);
      else run(2.5, (id, n) => ({ use: id === 'p0' && n % 12 < 6 }));
      run(0.2), assert.ok(!P(0).c.held, how);
    }
  },
  // somebody with a knife: kill it, pick the knife up, and it melts. There's another along if you waste it
  bearer() {
    const { w, run, start, V, put, got, lord, hit } = game(DECKS_CP);
    start(), hit(0, lord('carver'), BACK), (lord('carver').t = 1e9);
    V().noKnife = 9, run(2.5);
    const h = w.horde;
    const i = [...h.kind].findIndex((k, n) => k === BEARER && h.on[n]);
    assert.ok(i >= 0 && got('bearer').length === 1);
    (h.x[i] = 3), (h.z[i] = -118), (h.y[i] = 0);
    damageHotdog(h, i, 1e6, 3, -116, 0, 0, w.events, 'p1', 'heavy', w.time), run(0.1);
    assert.ok(V().knife && V().knife.by === undefined);
    put(2, V().knife.x, V().knife.z), run(0.2), assert.equal(V().knife.by, 'p2');
    run(T.knife.lasts), assert.ok(!V().knife && got('melt').length === 1);
    V().noKnife = 0, run(T.knife.next + 0.5), assert.equal(got('bearer').length, 2);
  },
  // the Choir: in the order they lit up. Get it wrong and they're all back, and more of the rest come
  choir() {
    const { w, run, start, V, got, put, P } = game(DECKS_CP + 1);
    start(), run(4.5);
    const c = V().choir;
    assert.equal(c.row.length, 5), run(T.choir.first + 5 * T.choir.each + 0.5);
    assert.deepEqual(got('sing').map((e) => e.n), c.order, 'they light up in order');
    const blow = (k, cause = 'heavy') => { const o = c.row[k]; put(0, o.x, o.z + 1.5), damageHotdog(w.horde, slotOf(w.horde, o.id), 100, o.x, o.z + 1.5, 0, 0, w.events, 'p0', cause, w.time), run(T.choir.deaf + 0.1); };
    blow(c.order[1], 'dj'), assert.equal(got('wrong').length, 0, 'a special doesn’t count, either way');
    blow(c.order[0]), assert.equal(c.next, 1);
    const was = c.order.slice();
    blow(was[3]), assert.ok(got('wrong').length === 1 && c.next === 0 && c.row.every((o) => o.id) && V().extra > 0);
    run(6);
    for (let k = 0; k < 5; k++) blow(c.order[k]);
    assert.ok(c.done && got('hush').length === 1);
    run(3.6), assert.ok(V().lords[0].up, 'and then the Starer gets up');
    void P;
  },
  // on your own, or with only bots, there are three of them
  alone() {
    const { start, run, V } = game(DECKS_CP + 1, ['groom']);
    start(), run(4.5), assert.equal(V().choir.row.length, 3);
  },
  // the Starer: only its back; jump and hit it, and it looks at you instead; or it's got whoever it's looking at
  starer() {
    const { run, start, lord, hit, put, at, P, got } = game(DECKS_CP + 1);
    start();
    const L = lord('starer');
    hit(0, L, FRONT), run(1.6);
    const { hp } = L;
    hit(0, L, FRONT), run(0.1), assert.equal(L.hp, hp, 'not from in front');
    L.look = 'p0', (L.sw = 0), hit(1, L, BACK), run(0.05), assert.ok(L.hp < hp && L.look === 'p0', 'its back');
    (L.sw = 0), hit(1, L, BACK, 1.5, 'heavy', 1.2), assert.equal(L.look, 'p1', 'jump, and it’s looking at you');
    P(1).c.invincible = false;
    const back = () => { const [x, z] = at(L); put(1, x, Math.min(-145, z + 6)); };
    for (let k = 0; k < T.starer.stare * 2 + 2 && !P(1).c.down; k++) back(), run(0.5);
    assert.ok(P(1).c.down && got('got').length === 1, 'too long');
    run(0.2), assert.notEqual(L.look, 'p1');
  },
  // the three: none of them up till it's hit, and then the others' candles go. Start again, and the dead stay dead
  three() {
    const { w, run, start, lord, hit, V, got } = game(DECKS_CP + 2);
    start(), run(10), assert.ok(V().lords.every((L) => !L.up) && w.horde.alive === 3, 'nobody moves');
    hit(0, lord('carver'), BACK), run(0.2);
    assert.deepEqual(V().due.map((q) => Math.round(q.left / 10)), [7, 15]);
    const second = V().due[0].L;
    V().due[0].left = 0.1, run(0.3), assert.ok(second.up && V().due.length === 1);
    const L = lord('carver');
    L.cuts = 3, (w.horde.hp[slotOf(w.horde, L.id)] = 5), hit(1, L, BACK), run(0.1);
    assert.ok(L.dead && w.dir.slain.join() === 'carver');
    for (const p of w.players.values()) (p.c.invincible = false), (p.c.hp = 1), w.hurt(p, 50, 0, 0, true);
    run(6);
    assert.ok(w.dir.deck === 2 && w.checkpoint === DECKS_CP + 2 && V().lords.find((o) => o.what === 'carver').dead && V().lords.filter((o) => !o.dead && !o.up).length === 2, 'the same deck, and he’s still dead');
    void got;
  },
  // Ghrill: not while there's a Choir, and then for 12 s
  master() {
    const { w, run, start, lord, hit, V, got } = game(DECKS_CP + 2);
    start();
    const L = lord('master');
    hit(0, L, FRONT), run(3.6), assert.ok(V().choir);
    const { hp } = L;
    hit(0, L, BACK), run(0.05), assert.equal(L.hp, hp);
    for (let k = 0; k < V().choir?.order.length; ) { const c = V().choir; const o = c.row[c.order[c.next]]; const n = c.next; damageHotdog(w.horde, slotOf(w.horde, o.id), 100, o.x, o.z + 1, 0, 0, w.events, 'p0', 'heavy', w.time), run(0.1); if (!V().choir || V().choir !== c) break; assert.equal(c.next, n + 1); k = c.next; }
    assert.ok(L.open > 11 && got('open').length === 1);
    hit(0, L, FRONT), run(0.05), assert.ok(L.hp < hp);
    run(T.master.open), assert.ok(!L.open && got('shut').length === 1);
    run(T.master.wait + 0.5), assert.ok(V().choir, 'and there’s another Choir');
  },
  // the cake goes over, and nobody does anything but look; then the altar, and that's the end of it
  end() {
    const { w, run, start, lord, hit, V, put, P, got } = game(DECKS_CP + 2);
    start(), hit(0, lord('starer'), FRONT), run(2);
    const L = lord('starer');
    V().cakeIn = 0, run(D.look[0] + 0.5);
    const { gaze } = L;
    run(3), assert.ok(V().over && L.gaze === gaze, 'they’ve all stopped');
    run(8), assert.ok(!V().over && L.gaze !== gaze);
    for (const o of V().lords) (o.up = true), (o.cuts = 3), (o.open = 9);
    for (const o of V().lords) { const i = slotOf(w.horde, o.id); w.horde.hp[i] = 5; hit(1, o, BACK); }
    [...w.players.keys()].forEach((_, i) => put(i, 0, -190)), run(0.3);
    assert.equal(V().act, 'altar'), put(0, ALTAR.x, ALTAR.z + ALTAR.d + 1), run(0.2);
    assert.ok(V().act === 'on' && got('plug').length === 1);
    const hp = P(1).c.hp;
    run(D.end + 0.5), assert.equal(w.dir.stage, 'demo'), assert.equal(P(1).c.hp, hp);
  },
  // bots, on their own: all three decks
  bots() {
    const w = createWorld({ seed: 2, map: STATION, startCp: DECKS_CP });
    past(w);
    const roster = {};
    const team = new BotTeam({ myId: 'tv', observer: true, world: w, roster: () => roster });
    for (const c of ['groom', 'bestman', 'maid', 'dj', 'photo']) team.add(c);
    let t = 0;
    for (; t < 600 && w.dir.stage !== 'demo'; t += DT * 2) {
      team.step(DT), team.step(DT), tickWorld(w, DT * 2);
      const sent = JSON.stringify(worldEntities(w)['d:0'].dk ?? {});
      assert.ok(!/null|NaN/.test(sent), sent);
    }
    assert.equal(w.dir.stage, 'demo'), console.log(`   (${Math.round(t)} s)`);
  },
};
for (const k of KINDS) if (k?.own) assert.ok(k.boss);
const only = process.env.ONLY?.split(',') ?? Object.keys(TESTS);
let bad = 0;
for (const name of only) try { TESTS[name](), console.log('ok  ', name); } catch (e) { bad++, console.log('FAIL', name, e.stack.split('\n').slice(0, 6).join('\n')); }
process.exit(bad ? 1 : 0);
