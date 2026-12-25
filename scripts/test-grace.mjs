// Grace's lines (js/grace.js), as they're said in real games played by bots:
// one at a time, unless it can't wait, and true when she says them; and none of
// the game's own jargon in them. node scripts/test-grace.mjs [-v]
import assert from 'node:assert/strict';
import { STEP_DT, TICK, addPlayer, applyInput, createWorld, parseInput, tickWorld, worldEntities } from '../js/sim.js';
import { Bot } from '../js/bot.js';
import { BOMBER, BURNT, LASSO, MASS, WIENER } from '../js/horde.js';
import { LINES, RIGHT_NOW, START2, lineTime } from '../js/grace.js';

{
  // two lines with one name, and the second's said in place of the first, rooms away (it nearly happened: Dec 25)
  const names = [...(await import('node:fs')).readFileSync(new URL('../js/grace.js', import.meta.url), 'utf8').matchAll(/^  (\w+): \[/gm)].map((m) => m[1]);
  const twice = names.filter((n, i) => names.indexOf(n) !== i);
  if (twice.length) throw new Error('lines with the same name in js/grace.js: ' + twice.join(', '));
}

for (const [id, text] of [...Object.entries(LINES).filter(([, l]) => l[0] === 'Grace').map(([id, l]) => [id, l[1]]), ...Object.entries(START2)]) {
  assert.ok(!/\bSauced\b|\bblooms\b|\bcharge\b|\bphase\b|\bfuel\b/i.test(text), `${id} sounds like a rulebook: ${text}`);
  assert.ok(text.length <= 140, `${id} is a speech (${text.length})`);
}
for (const id of RIGHT_NOW) assert.ok(LINES[id], id);

const has = (w, kind) => [...Array(w.horde.used).keys()].some((i) => w.horde.on[i] && w.horde.kind[i] === kind);
const pool = (w, k) => w.hazards.some((z) => z.k === k);
const ph = (w) => w.horde.mass?.ph;
// what has to be so when she says it
const TRUE = {
  bomber1: (w) => has(w, BOMBER), lasso1: (w) => has(w, LASSO), wiener1: (w) => has(w, WIENER), burnt1: (w) => has(w, BURNT),
  massAcid: (w) => pool(w, 'acid'), massMustard: (w) => pool(w, 'mustard'), massThrow: (w) => pool(w, 'acid'),
  massSick: (w) => ph(w) === MASS.SICK, massSick2: (w) => ph(w) === MASS.SICK, massPuke: (w) => ph(w) === MASS.REAR,
  massEyes: (w) => [MASS.BRAWL, MASS.REAR].includes(ph(w)), massTrick: (w) => [MASS.BRAWL, MASS.REAR].includes(ph(w)),
  massHungry: (w) => ph(w) === MASS.HUNGRY,
  massDown: (w) => ![...w.players.values()].some((p) => p.sauce && !p.c.down),
  last1: (w) => [...w.players.values()].filter((p) => !p.c.down).length <= 1,
};
const WHO = ['groom', 'bestman', 'manager', 'crasher', 'photo', 'caterer', 'dj', 'maid', 'flower', 'ring', 'bartender', 'ex', 'mother'];
const heard = new Set();
let lines = 0;
for (const [map, size, seed, cp, mins] of [[7, 4, 1, 1, 6], [25, 9, 3, 1, 4], [12, 2, 5, 9, 4], [0, 5, 2, 1, 5]]) {
  const w = createWorld({ seed, map, startCp: cp });
  const bots = Array.from({ length: size }, (_, i) => (addPlayer(w, 'p' + i, undefined, WHO[i]), new Bot({ nav: 'p' + i, lead: i ? 'p0' : null, spread: i * 2.4 })));
  let [seq, acc, till, last] = [0, 0, 0, ''];
  for (let t = 0; t < mins * 60 && w.dir.stage !== 'demo'; t += TICK) {
    const v = worldEntities(w);
    const team = [...w.players.values()].map((p) => ({ id: p.id, x: p.m.x, y: p.m.y, z: p.m.z, down: Boolean(p.c.down), sauce: p.sauce || 0, hp: p.c.hp, maxHp: p.c.maxHp }));
    bots.forEach((b, i) => applyInput(w, 'p' + i, { ...parseInput(b.input({ me: v['p' + i], c: v['c:p' + i], horde: v['h:0'].a, d: v['d:0'], id: 'p' + i, team }, STEP_DT * 2)), dt: STEP_DT * 2 }));
    tickWorld(w, TICK);
    for (const e of w.log) {
      if (e.seq <= seq) continue;
      seq = e.seq;
      if (e.k !== 'say') continue;
      lines++;
      heard.add(e.id);
      if (process.argv.includes('-v')) console.log(map, w.time.toFixed(0), e.id);
      assert.ok(e.cut || w.time >= till - 0.1, `${e.id} over ${last}, city ${map} at ${w.time.toFixed(0)} s`);
      assert.ok(!TRUE[e.id] || TRUE[e.id](w), `${e.id} isn't so, city ${map} at ${w.time.toFixed(0)} s`);
      till = w.time + lineTime(e.id);
      last = e.id;
    }
  }
}
for (const id of ['block1', 'rattle1', 'pounce1', 'mass2', 'massAcid', 'massMustard', 'massSick', 'massUp']) assert.ok(heard.has(id), `${id} is never heard`);
console.log(`Grace: ${lines} lines in four games, one at a time and true when she says them (${heard.size} different ones)`);
