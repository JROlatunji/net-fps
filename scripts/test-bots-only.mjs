// A TV with nobody real, and only bots playing: they have to get through it all by themselves. Level 2 from the train to the scorecard,
// and the end of level 1 (the subway). node scripts/test-bots-only.mjs [how many bots | leave]
import assert from 'node:assert';
import { BotTeam } from '../js/bot.js';
import { CARD } from '../js/drinks.js';
import { addPlayer, createWorld, tickWorld } from '../js/sim.js';
import { MASS } from '../js/horde.js';
import { LAB } from '../js/level2.js';

const CREW = ['groom', 'bestman', 'maid', 'dj', 'caterer', 'photo', 'crasher', 'manager'];
// (what js/p2p.js hostGame gives a TV)
const tv = (opts) => {
  const world = createWorld(opts);
  const roster = {};
  return { world, observer: true, isHost: true, myId: null, roster: () => roster };
};
const DT = 1 / 60;
const only = process.argv[2];

if (!only || only === 'leave') {
  const s = tv({ seed: 3, map: 25, startCp: 9 });
  const bots = new BotTeam(s);
  CREW.slice(0, 3).forEach((c) => bots.add(c));
  const w = s.world;
  w.dir.told.add('mass0');
  for (let k = 0; k < 60; k++) bots.step(DT), k % 2 && tickWorld(w, DT * 2);
  w.horde.hp[w.horde.id.indexOf(w.dir.bossId)] = 0;
  Object.assign(w.horde.mass, { ph: MASS.DYING, t: 0, jump: null });
  let t = 0;
  for (let k = 0; t < 150 && w.dir.stage !== 'demo'; t += DT, k++) bots.step(DT), k % 2 && tickWorld(w, DT * 2);
  assert.equal(w.dir.stage, 'demo', 'onto the train, and off');
  // and on to level 2, with nobody there to press the button; unless somebody turns up, and then it's theirs to press
  let card = 0;
  for (let k = 0; card < 60 && w.dir.stage === 'demo'; card += DT, k++) bots.step(DT), k % 2 && tickWorld(w, DT * 2);
  assert.equal(w.dir.stage, 'lab', 'level 2, by itself');
  assert(card > CARD.alone && card < 30, `after a look at the card: ${card}`);
  console.log(`the scorecard was up for ${card.toFixed(0)} s, and then they went on to level 2`);
  Object.assign(w.dir, { stage: 'demo', t: 0, on: 1, onT: 0 });
  addPlayer(w, 'you');
  for (let k = 0; k < 60 * 60; k++) bots.step(DT), k % 2 && tickWorld(w, DT * 2);
  assert(w.dir.stage === 'demo' && w.dir.ready, 'it waits for you');
  w.dir.on = 0;
  w.players.delete('you');
  for (let k = 0; k < 60 * 60; k++) bots.step(DT), k % 2 && tickWorld(w, DT * 2);
  assert.equal(w.dir.stage, 'space', 'and level 3, by itself');
  Object.assign(w.dir, { stage: 'demo', t: 0 });
  for (let k = 0; k < 60 * 60; k++) bots.step(DT), k % 2 && tickWorld(w, DT * 2);
  assert(['descent', 'beehive'].includes(w.dir.stage), `and level 4’s start, by itself (${w.dir.stage})`);
  console.log(`the subway: ${t.toFixed(0)} s after Shub-Dogoth`);
}
for (const n of only === 'leave' ? [] : only ? [Number(only)] : [2, 4, 7]) {
  const s = tv({ map: LAB, seed: Number(process.env.SEED ?? 5) });
  const bots = new BotTeam(s);
  CREW.slice(0, n).forEach((c) => bots.add(c));
  const w = s.world;
  const at = [];
  let was = '';
  let t = 0;
  for (let k = 0; t < 2400 && w.dir.stage !== 'demo'; t += DT, k++) {
    bots.step(DT);
    if (k % 2) tickWorld(w, DT * 2);
    const now = w.dir.stage === 'ward' ? ['office', 'maze', 'rehearsal'][w.dir.q?.n] : w.dir.stage;
    if (now !== was) at.push(`${(was = now)} ${t.toFixed(0)}`);
  }
  // (two is the fewest there can be, and slow: one mistake in the bar and they start it again)
  console.log(`${n} bots, nobody else: ${at.join(', ')}${w.dir.stage === 'demo' ? '' : `; STUCK (${w.dir.q?.act ?? w.dir.c?.act ?? ''})`}`);
  assert.equal(w.dir.stage, 'demo', 'all the way');
}
