// Jamal's rifle, (js/guns.js): node scripts/test-guns.mjs. Who has one, what it does, what's in the way of it, and that with ?guns=0 there's nothing of it.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const OFF = process.argv[2] === 'off';
globalThis.location = { search: OFF ? '?guns=0' : '?fight=0' }; // (as it was on one deck. The gunfight's own rules: test-gunfight.mjs)
const { DECKS, DECKS_CP } = await import('../js/deckplan.js');
const { PLAYER_IDS } = await import('../js/cast.js');
const { ARMS, DRESSING, G, M, gunOf } = await import('../js/guns.js');
const { KNEELER, spawnHotdog } = await import('../js/horde.js');
const { NEAR, STATION } = await import('../js/level3.js');
const { addPlayer, applyInput, createWorld, parseInput, tickWorld, worldEntities } = await import('../js/sim.js');

const DT = 1 / 60;
const make = (who) => {
  const w = createWorld({ seed: 4, map: STATION, startCp: DECKS_CP });
  who.forEach((c, i) => addPlayer(w, 'p' + i, undefined, c));
  const run = (s, input = () => ({})) => { for (let n = 0; n < s * 60; n++) { for (const id of w.players.keys()) applyInput(w, id, parseInput({ f: 0, s: 0, yaw: 0, pitch: 0, dt: DT, ...input(id) })); tickWorld(w, DT); } };
  const scene = () => { let t = 0; if (w.dir.stage === 'ambush') (w.dir.t = 99), run(DT); while (w.dir.stage === 'nearly' && t < 60) run(0.1), (t += 0.1); return t; };
  // in the fight, with nobody else there, facing down it
  const fight = () => {
    scene(), run(0.3);
    [...w.players.values()].forEach((p, i) => (Object.assign(p.m, { x: i * 3, y: 0, z: DECKS[0].z1 - 3, vx: 0, vy: 0, vz: 0, g: 1 }), (p.c.invincible = true)));
    w.dir.dk.hit = true, run(0.1), clear();
  };
  const clear = () => { const h = w.horde; for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === KNEELER) (h.on[i] = 0), h.alive--; Object.assign(w.dir.dk, { next: 1e9, cakeIn: 1e9, bossIn: 1e9, singIn: 1e9, watchIn: 1e9 }), (w.dir.dk.act = 'fight'); };
  const one = (x, z) => { const i = spawnHotdog(w.horde, KNEELER, { kind: 'walk', x, y: 0, z, yaw: Math.PI, spread: 0 }, false, w.rand); return i; };
  return { w, run, scene, fight, one, P: (i) => w.players.get('p' + i) };
};
const near = (a, b, by, what) => assert.ok(Math.abs(a - b) <= by, `${what}: ${a}, not ${b}`);

if (OFF) {
  const g = make(['groom', 'maid']);
  near(g.scene(), NEAR.end, 0.3, 'the scene is as long as it was');
  g.run(0.5, () => ({ atk: true }));
  assert.ok(!g.P(0).c.gun && !worldEntities(g.w)['c:p0'].gun, 'nobody has one');
  assert.ok(!g.w.log.some((e) => e.what === 'shot'));
  assert.ok(g.w.horde.alive < G.crowd.pray, 'and the crowd is as it was');
  process.exit(0);
}
// the story's missing for now (deckplan.js STORY): nobody says a thing, no cake, no magnet; and it's over when the three are dead
{
  const { slotOf } = await import('../js/lords.js');
  const { damageHotdog } = await import('../js/horde.js');
  const { STAGES } = await import('../js/level1.js');
  const g = make(['groom', 'maid']);
  g.scene();
  const seen = [];
  let from = g.w.seq;
  const go = (s) => { for (let n = 0; n < s * 10; n++) { g.run(0.1); for (const e of g.w.log) if (e.seq > from) (from = e.seq), seen.push(e); } };
  go(1), g.fight();
  Object.assign(g.w.dir.dk, { cakeIn: 0.5 }), go(20);
  assert.equal(g.w.dir.dk.act, 'fight');
  g.P(1).c.invincible = false, Object.assign(g.P(1).c, { hp: 0, down: 1, bleed: 60 }), g.w.events.push({ k: 'down', p: 'p1' }), go(3);
  const V = g.w.dir.dk;
  for (const o of V.lords) o.up = true;
  for (const o of V.lords) { const i = slotOf(g.w.horde, o.id); g.w.horde.hp[i] = 5; damageHotdog(g.w.horde, i, 100, 0, 0, 0, 0, g.w.events, 'p0', 'gun', g.w.time); }
  go(0.5), assert.equal(V.act, 'clear'), assert.equal(g.w.horde.alive, 0), assert.ok(!g.P(1).c.down);
  go(5), assert.notEqual(g.w.dir.stage, 'decks');
  const on = seen.filter((e) => e.k === 'say' || ['cake', 'plug', 'altar', 'charged', 'turned'].includes(e.what)).filter((e) => e.k !== 'deck' || e.what !== 'altar');
  assert.deepEqual(on, [], 'nobody says a word');
  assert.equal(STAGES.decks.objective, '');
}
// its music (levelsong.js fightSong): from the top as you transform, and then round the breakdown; and it isn't started twice
{
  const { BREAKDOWN, fightSong } = await import('../js/levelsong.js');
  const { MUSIC_4 } = await import('../js/audio.js');
  const starts = [];
  const node = () => ({ gain: { setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect: (o) => o, start: (t, from) => starts.push(from), stop() {} });
  const make = () => ({ ctx: { state: 'running', currentTime: 10, createBufferSource: node, createGain: node }, fullOn() {}, song: MUSIC_4, musicOut: {}, musicLevel: 1, track: { getChannelData() {} } });
  const s = make();
  fightSong(s, 0.02), fightSong(s, 0.04), fightSong(s);
  assert.deepEqual(starts, [0]), assert.deepEqual([s.music.loop, s.music.loopStart, s.music.loopEnd], [true, BREAKDOWN.at, BREAKDOWN.at + 32]), assert.ok(s.always);
  fightSong(make()), assert.equal(starts[1], BREAKDOWN.at, 'in the middle: the breakdown');
}
// everybody has one, and their own; and it's the transformation, and not the scene there was
{
  const all = PLAYER_IDS;
  const g = make(all);
  near(g.scene(), DRESSING, 0.3, 'the transformation, and nothing else');
  assert.ok(!g.w.log.some((e) => /^near/.test(e.id ?? '')), 'and nobody says what they did in the old one');
  g.run(0.2);
  all.forEach((c, i) => assert.equal(ARMS[g.P(i).c.gun - 1].who, c));
  assert.equal(new Set(all.map((_, i) => g.P(i).c.gun)).size, all.length);
}
// each of them: it goes off as often as it should, in bursts if it does; it runs out, and loads itself; it kills; and it isn't what they had before
for (const who of PLAYER_IDS) {
  const g = make([who]);
  g.fight();
  const a = ARMS[gunOf(who) - 1];
  const i = g.one(0, DECKS[0].z1 - 12);
  const id = g.w.horde.id[i];
  const seen = [];
  let from = g.w.seq;
  const look = () => { for (const e of g.w.log) if (e.seq > from) (from = e.seq), seen.push(e); };
  const every = a.burst > 1 ? ((a.burst - 1) / a.rate + G.gap) / a.burst : 1 / a.rate;
  const long = every * a.holds + a.reload * 0.5;
  for (let n = 0; n < long * 10; n++) g.run(0.1, () => ({ atk: true, pitch: -0.07 })), look();
  const shots = seen.filter((e) => e.what === 'shot');
  near(shots.length, a.holds, 0, who + ': all that was in it');
  assert.ok(shots.every((e) => e.to.length === a.pellets));
  assert.ok(g.P(0).c.rl > 0, who + ': and then it loads');
  assert.ok(worldEntities(g.w)['c:p0'].rl > 0);
  assert.ok(seen.some((e) => e.k === 'kill' && e.id === id && e.cause === 'gun'), who + ': it is dead');
  assert.ok(!seen.some((e) => e.k === 'swing' || e.k === 'cork'), 'and no bottle');
  g.run(a.reload * 0.6);
  assert.equal(g.P(0).c.am, a.holds, who + ': full again');
  // R loads it too, and only if there's any point
  g.run(0.1, () => ({ sw: 1 }));
  assert.ok(!(g.P(0).c.rl > 0));
  g.run(every + 0.05, () => ({ sw: 1, atk: true })), g.run(0.7, () => ({ sw: 1 })), g.run(0.1, () => ({ sw: 2 }));
  assert.ok(g.P(0).c.rl > 0, who + ': R');
}
// the gauntlet: each lands when it should, once, on as many as it can reach; no round used, and it gets you out of loading; one after another go palm, arc, nova
{
  const g = make(['groom']);
  g.fight();
  const { c, m } = g.P(0);
  const seen = [];
  let from = g.w.seq;
  const look = () => { for (const e of g.w.log) if (e.seq > from) (from = e.seq), seen.push(e); };
  const at = { ml: 0, sw: 0 };
  const go = (s, o = {}) => { for (let n = 0; n < Math.round(s * 60); n++) g.run(1 / 60, () => ({ ...at, pitch: -0.1, ...o })), look(); };
  go(0.1);
  const five = [-1.2, -0.6, 0, 0.6, 1.2].map((x) => { const i = g.one(x, m.z - 3); g.w.horde.frozen[i] = 99; return g.w.horde.id[i]; });
  const am = c.am;
  at.ml++, go(M.lands - 0.03);
  assert.ok(!seen.some((e) => e.k === 'kill'), 'not before it lands');
  go(0.06);
  let blast = seen.filter((e) => e.what === 'blast');
  assert.equal(blast.length, 1), assert.equal(blast[0].n, 0), assert.equal(blast[0].to.length, M.most[0]);
  assert.equal(new Set(blast[0].to.map((q) => q[4])).size, M.most[0], 'nobody twice');
  at.ml++, go(0.3), at.ml++, go(0.3); // (too soon: neither does anything)
  assert.equal(seen.filter((e) => e.what === 'cast').length, 1);
  at.ml++, go(0.8), at.ml++, go(0.8);
  assert.deepEqual(seen.filter((e) => e.what === 'cast').map((e) => e.n), [0, 1, 2]);
  const dead = seen.filter((e) => e.k === 'kill');
  assert.ok(dead.every((e) => e.cause === 'cast') && five.every((id) => dead.filter((e) => e.id === id).length === 1), 'all five, once each');
  assert.equal(c.am, am, 'and not a round used');
  go(2), at.ml++, go(0.3), assert.equal(c.co, 0, 'leave it too long and it starts again');
  go(1);
  // loading: a strike gets you out of it, at once, and it isn't loaded; fire or R and it starts again from the beginning; and a strike stops a burst
  go(0.3, { atk: true }), go(0.6);
  const n = seen.filter((e) => e.what === 'cast').length;
  const [was, blasts] = [c.am, seen.filter((e) => e.what === 'blast').length];
  assert.ok(was < ARMS[0].holds);
  at.sw++, go(ARMS[0].reload - 0.1), assert.ok(c.rl > 0), at.ml++, go(1 / 60);
  assert.ok(!(c.rl > 0) && seen.filter((e) => e.what === 'cast').length === n + 1, 'struck, and not loading');
  assert.ok(!('rl' in worldEntities(g.w)['c:p0']), 'and everybody knows');
  go(3), assert.equal(c.am, was, 'not loaded'), assert.equal(seen.filter((e) => e.what === 'blast').length, blasts + 1, 'and it landed');
  at.sw++, go(ARMS[0].reload - 0.1), assert.equal(c.am, was), go(0.2), assert.equal(c.am, ARMS[0].holds);
  // (with nothing in it, and fire held down: struck, then loading again)
  (c.am = 0), go(0.3, { atk: true }), assert.ok(c.rl > 0), at.ml++, go(0.3, { atk: true }), assert.ok(!(c.rl > 0) && c.am === 0);
  go(0.5, { atk: true }), assert.ok(c.rl > 0), go(2), assert.equal(c.am, ARMS[0].holds);
  go(1 / 60, { atk: true }), at.ml++, go(0.6);
  assert.equal(c.am, ARMS[0].holds - 1, 'one of the three, and then the strike');
}
// the face counts for more
{
  const g = make(['photo']);
  g.fight();
  const { m } = g.P(0);
  const i = g.one(0, m.z - 8), h = g.w.horde;
  Object.assign(h, {}), (h.frozen[i] = 99);
  g.run(0.05);
  const face = Math.atan2(h.y[i] + 1.07 - 1.6 - m.y, 8 - 0.62);
  g.run(0.1, () => ({ atk: true, pitch: face }));
  const e = g.w.log.findLast((q) => q.what === 'shot');
  assert.equal(e.to[0][6], 1), assert.equal(e.to[0][5], Math.round(G.hp[1] * G.crit));
  // and it comes up to your eye by itself while you're firing, and goes back down a while after
  const b = make(['groom']);
  b.fight(), b.run(0.2), assert.equal(b.P(0).c.fo, 0);
  b.run(0.1, () => ({ atk: true, pitch: 0.4 })), assert.equal(b.P(0).c.fo, 1);
  b.run(G.lower - 0.2), assert.equal(b.P(0).c.fo, 1, 'still up'), b.run(0.4), assert.equal(b.P(0).c.fo, 0, 'and down');
  b.run(0.1, () => ({ atk: true })), b.run(0.1, () => ({ sw: 1 })), assert.equal(b.P(0).c.fo, 0, 'not while it loads');
}
// your shield: hurt, and it waits; then all of it's back, quick; and there's nothing to pick up in there
{
  const { D } = await import('../js/decks.js');
  const g = make(['groom']);
  g.fight();
  const { c } = g.P(0);
  c.invincible = false, g.run(0.1), g.w.hurt(g.P(0), c.maxHp * 0.8, 0, 0), g.run(D.shield.wait - 0.3);
  near(c.hp, c.maxHp * 0.2, 1, 'not yet'), g.run(0.3 + D.shield.full), near(c.hp, c.maxHp, 0.1, 'all of it');
  assert.equal(g.w.pickups.length, 0, 'no champagne');
}
// over the edge is dead: down, and lying where they went over for somebody to get to; and by yourself, that's it
{
  const g = make(['groom', 'maid']);
  g.fight();
  const [a, b] = [g.P(0), g.P(1)];
  a.c.invincible = false;
  Object.assign(a.m, { x: 19, y: 0, z: -200 }), Object.assign(b.m, { x: 15, y: 0, z: -200 }), g.run(0.1);
  a.m.x = 21.5, g.run(2.5);
  assert.ok(a.c.down && a.m.y > -0.5 && Math.abs(a.m.x - 18.8) < 0.3, 'down, at the edge: ' + [a.c.down, a.m.x, a.m.y]);
  assert.equal(a.falls, 1), assert.ok(!g.w.fail);
  b.m.x = 18, g.run(3.3, (id) => ({ use: id === 'p1' })), assert.ok(!a.c.down, 'and somebody gets them up');
  const s = make(['groom']);
  s.fight(), (s.P(0).c.invincible = false), s.run(0.1), (s.P(0).m.x = 22), s.run(2.5);
  assert.ok(s.w.log.some((e) => e.k === 'wipe'), 'by yourself');
}
// the Kneelers (feral.js): each blow when its animation has it; up to so many at one of you at once; and a leap goes on, shot or not
{
  const { F, MAULS } = await import('../js/feral.js');
  const g = make(['groom']);
  g.fight();
  const p = g.P(0), h = g.w.horde;
  p.c.invincible = false, (p.c.hp = p.c.maxHp = 1e5);
  Object.assign(p.m, { x: 0, y: 0, z: -186 });
  for (let k = 0; k < 14; k++) h.state[g.one(Math.sin(k) * 9, -186 - Math.abs(Math.cos(k)) * 12)] = 1;
  const seen = [];
  let [from, most, moves] = [g.w.seq, 0, new Set()];
  for (let n = 0; n < 60 * 12; n++) {
    g.run(1 / 60), (most = Math.max(most, h.maul?.size ?? 0));
    for (const e of g.w.log) if (e.seq > from) (from = e.seq), e.what === 'maul' ? (moves.add(e.n), seen.push([e.id, e.n, n / 60, 0])) : e.what === 'mauled' && near(n / 60 - seen.findLast((q) => q[0] === e.id)[2], MAULS[e.n].hits[seen.findLast((q) => q[0] === e.id)[3]++], 0.06, 'lands when it does');
  }
  assert.equal(moves.size, 3, 'all three of them'), assert.equal(most, F.at, 'and no more than that at once');
  assert.ok(1e5 - p.c.hp > 100, 'and it hurts');
  // (killed in the middle of it, and there's room for another)
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.maul.has(h.id[i])) (h.on[i] = 0), h.alive--;
  const was = seen.length;
  for (let n = 0; n < 60 * 4; n++) { g.run(1 / 60); for (const e of g.w.log) if (e.seq > from) (from = e.seq), e.what === 'maul' && seen.push([e.id, e.n, 0, 0]); }
  assert.ok(seen.length > was + 3, 'the rest have a go');
}
// nothing goes through what's solid, and you've got to be pointing at them
{
  const g = make(['groom']);
  g.fight();
  Object.assign(g.P(0).m, { x: -10.6, z: -203 }); // (a tall bit of cover: deckplan.js COVER)
  const i = g.one(-10.6, -211);
  g.w.horde.frozen[i] = 99;
  g.run(1, () => ({ atk: true, pitch: -0.06 }));
  assert.equal(g.w.horde.hp[i], 100, 'behind cover');
  Object.assign(g.P(0).m, { x: 0, z: -190 });
  const j = g.one(8, -200);
  g.w.horde.frozen[j] = 99;
  g.run(1, () => ({ atk: true }));
  assert.equal(g.w.horde.hp[j], 100, 'off to one side');
}
execFileSync(process.execPath, [fileURLToPath(import.meta.url), 'off'], { stdio: 'inherit' });
console.log('ok   guns');
