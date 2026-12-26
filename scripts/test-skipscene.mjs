// TEMPORARY, with js/skipscene.js: one player's press skips any scene, and leaves things where watching it would. node scripts/test-skipscene.mjs
import assert from 'node:assert/strict';
import { addPlayer, applyInput, createWorld, parseInput, tickWorld } from '../js/sim.js';
import { BELLY, BRIDE_CP, GULP, LAB } from '../js/level2.js';
import { MASS } from '../js/horde.js';

const T = 1 / 30;
const make = (map, cp) => {
  const w = createWorld({ map, seed: 4, startCp: cp });
  for (const id of ['a', 'b']) addPlayer(w, id, undefined, 'groom');
  tickWorld(w, T);
  return w;
};
const press = (w) => {
  applyInput(w, 'b', parseInput({ skip: true, dt: 0.02 }));
  const t = Date.now();
  tickWorld(w, T);
  const sent = w.log.filter((e) => e.t >= w.time - 1);
  assert(sent.some((e) => e.k === 'skipped') && sent.length < 40, 'quiet about it');
  assert([...w.players.values()].every((p) => Number.isFinite(p.m.x + p.m.y + p.m.z)));
  return Date.now() - t;
};
{
  const w = make(LAB, BRIDE_CP);
  const c = w.dir.c;
  assert.equal(c.act, 'show');
  console.log('  the wedding:', press(w), 'ms');
  assert(c.act === 'vortex' && c.t < 0.2 && w.dir.told.has('wedding'));
  // nothing to skip: nothing happens
  const t = w.time;
  applyInput(w, 'b', parseInput({ skip: true, dt: 0.02 }));
  tickWorld(w, T);
  assert(w.time - t < 0.05 && c.act === 'vortex');
  // down her throat: only as far as the bottom
  Object.assign(c, { act: 'vortex', t: 1, blow: 99, charge: 99, gut: 'a', recipe: 7, nextIn: GULP });
  Object.assign(w.players.get('a'), { inside: true }).m.z = BELLY.in[1];
  press(w);
  assert(c.act === 'vortex' && c.guts[0].t >= GULP && c.guts[0].t < GULP + 0.1 && c.t < 1.2 && w.players.get('a').m.z < BELLY.near);
  Object.assign(c, { act: 'fall', t: 0, gut: null, from: [14, -269] });
  w.players.get('a').inside = false;
  press(w);
  assert(c.act === 'loot' && w.gates.apse === 0);
  Object.assign(c, { act: 'launch', t: 0 });
  press(w);
  assert.equal(w.dir.stage, 'demo');
}
{
  // Shub-Dogoth coming up, and going down; and the train
  const w = make(25, 9);
  for (let k = 0; k < 900 && w.horde.mass?.ph !== MASS.EMERGE; k++) tickWorld(w, T);
  assert.equal(w.horde.mass.ph, MASS.EMERGE);
  console.log('  Shub-Dogoth:', press(w), 'ms');
  assert(w.horde.mass.ph !== MASS.EMERGE && w.dir.stage === 'franken');
  const i = w.horde.id.indexOf(w.dir.bossId);
  assert(w.horde.on[i] && Number.isFinite(w.horde.x[i]));
  Object.assign(w.horde.mass, { ph: MASS.DYING, t: 0, jump: null });
  press(w);
  assert.equal(w.dir.stage, 'leave');
  w.dir.go = w.dir.t;
  press(w);
  assert.equal(w.dir.stage, 'demo');
}
console.log('ok  skipping scenes (TEMPORARY)');
