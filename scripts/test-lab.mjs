// Level 2's arrival (js/level2.js), with no browser: off the train, along the
// walkway, up the stairs and onto the terrace, alone and as sixteen; the sea puts
// you back; its Interns turn up, get about and die; New York comes back after.
// node scripts/test-lab.mjs
import assert from 'node:assert';
import { CHECKPOINTS, MAP, setMap, BOXES } from '../js/level1.js';
import { DOORS, FRONT, LAB, LAB_CP, SEA, UP } from '../js/level2.js';
import { addPlayer, applyInput, createWorld, localSession, tickWorld, worldEntities } from '../js/sim.js';
import { INTERN, damageHotdog } from '../js/horde.js';
import { LINES } from '../js/grace.js';
import { BotTeam } from '../js/bot.js';

const DT = 1 / 60;
const boxes = BOXES.length;
const walk = (s, x, z, secs = 20) => {
  const m = () => s.world.players.get(s.myId).m;
  for (let t = 0; t < secs; t += DT) {
    const [dx, dz] = [x - m().x, z - m().z];
    if (Math.hypot(dx, dz) < 0.3) return true;
    s.input({ f: 1, s: 0, yaw: Math.atan2(-dx, -dz), pitch: 0, dt: DT });
  }
  return false;
};

{ // on your own, on foot
  const s = localSession({ map: LAB, char: 'groom' });
  const w = s.world;
  assert.equal(MAP.seed, LAB);
  assert.equal(w.dir.stage, 'lab');
  assert.equal(w.checkpoint, LAB_CP);
  for (let i = 0; i < 40; i++) s.input({ f: 0, s: 0, yaw: 0, pitch: 0, dt: DT });
  assert(w.horde.alive >= 3, 'its Interns');
  for (let i = 0; i < w.horde.used; i++) if (w.horde.on[i]) assert.equal(w.horde.kind[i], INTERN);
  w.players.get(s.myId).c.hp = w.players.get(s.myId).c.maxHp = 1e6;
  for (const [x, z] of [[0, -6], [0.3, -18], [6.7, -22], [6.7, -31]]) assert(walk(s, x, z), `to ${x}, ${z}`);
  const m = () => w.players.get(s.myId).m;
  assert(Math.abs(m().y - UP) < 0.05, 'up on the terrace');
  for (let i = 0; i < 60 * 18 && w.dir.stage === 'lab'; i++) s.input({ f: 0, s: 0, yaw: 0, pitch: 0, dt: DT });
  assert(w.dir.told.has('lab1') && w.dir.told.has('lab2'), 'both of them spoke');
  // all along the railings: nobody can walk off, or hop over
  for (const [x, z] of [[-12, -4], [12, -4], [-12, -14], [14, -12], [14, -22], [-9, -34], [32, -34], [-6, -29]]) {
    Object.assign(m(), { x: 0.3, y: 0, z: -6, vx: 0, vy: 0, vz: 0 });
    if (z < -28) Object.assign(m(), { x: 10, y: UP, z: -33 });
    for (let i = 0; i < 240; i++) s.input({ f: 1, s: 0, yaw: Math.atan2(m().x - x, m().z - z), pitch: 0, dt: DT, jump: i % 30 === 0, sprint: true });
    assert(m().y > -0.5, `over the side at ${x}, ${z}`);
  }
  // (and if you do get in the sea)
  Object.assign(m(), { x: -8, y: SEA + 1, z: -12, vy: 0 });
  for (let i = 0; i < 90; i++) s.input({ f: 0, s: 0, yaw: 0, pitch: 0, dt: DT });
  const cp = CHECKPOINTS[LAB_CP];
  assert(Math.hypot(m().x - cp.x, m().z - cp.z) < 1 && Math.abs(m().y) < 0.1, 'back on the train');
}

{ // the Interns hold back till Dr Quench has finished; then they come
  const s = localSession({ map: LAB, char: 'groom' });
  const w = s.world;
  const p = w.players.get(s.myId);
  const h = w.horde;
  const idle = { f: 0, s: 0, yaw: 0, pitch: 0, dt: DT };
  for (let i = 0; i < 60; i++) s.input(idle);
  const from = Array.from(h.x).map((x, i) => [x, h.z[i]]);
  let t = 1;
  for (; !w.dir.loose && t < 50; t += DT) {
    // (standing right in among them)
    Object.assign(p.m, { x: h.x[1], y: h.y[1], z: Math.min(-30.9, h.z[1] + 0.9) }); // (not over the railing)
    s.input(idle);
    for (let i = 0; i < h.used; i++) if (h.on[i] && !w.dir.loose) assert(![3, 4, 6, 7].includes(h.state[i]), 'nobody swings');
  }
  assert(w.dir.told.has('lab9') && t > 20 && t < 46, `he finished, at ${t.toFixed(0)} s`);
  assert.equal(p.c.hp, p.c.maxHp, 'not a scratch');
  for (let i = 0; i < h.used; i++) if (h.on[i]) assert(Math.hypot(h.x[i] - from[i][0], h.z[i] - from[i][1]) < 8, 'about where it was');
  for (let i = 0; i < 60 * 5; i++) s.input(idle);
  assert(p.c.hp < p.c.maxHp, 'and now they come');
  console.log(`they hold back for ${t.toFixed(0)} s`);
}

for (const dmg of [10, 1e6]) { // or till you hit one (or kill it outright): that sets them all off, while he's still talking
  const s = localSession({ map: LAB, char: 'groom' });
  const w = s.world;
  const p = w.players.get(s.myId);
  const idle = { f: 0, s: 0, yaw: 0, pitch: 0, dt: DT };
  for (let i = 0; i < 120; i++) s.input(idle);
  assert(!w.dir.loose, 'quiet');
  damageHotdog(w.horde, 0, dmg, 0, 0, 0.2, 0, w.events, s.myId, 'light', w.time);
  s.input(idle);
  s.input(idle);
  s.input(idle);
  assert(w.dir.loose, 'that did it');
  for (let i = 0; i < w.horde.used; i++) if (w.horde.on[i]) assert(w.horde.aggro[i], 'all of them');
  for (let i = 0; i < 60 * 5; i++) s.input(idle);
  assert(w.time < 9 && p.c.hp < p.c.maxHp, 'and here they are');
}

{ // the doors stay shut till he's said it all, however fast you kill them; he says who he is before anything else
  const s = localSession({ map: LAB, char: 'groom' });
  const w = s.world;
  const idle = { f: 0, s: 0, yaw: 0, pitch: 0, dt: DT };
  for (let i = 0; i < 60; i++) s.input(idle);
  for (let i = 0; i < w.horde.used; i++) if (w.horde.on[i]) damageHotdog(w.horde, i, 1e6, 0, 0, 0.2, 0, w.events, s.myId, 'light', w.time);
  const heard = [];
  let t = 1;
  let seq = 0;
  // (and he says nothing at all till you're off the train, however long you sit there: only Grace)
  for (let k = 0; k < 60 * 25; k++) s.input(idle);
  assert.deepEqual(w.log.filter((e) => e.k === 'say').map((e) => e.id), ['lab1'], 'not a word from him on the train');
  seq = w.log.at(-1)?.seq ?? 0;
  heard.push('lab1');
  Object.assign(w.players.get(s.myId).m, { x: 0, y: 0, z: -2 });
  for (; !w.dir.unlocked && t < 70; t += DT) {
    s.input(idle);
    assert(w.gates.labA && w.gates.labB || w.dir.unlocked, 'shut');
    for (const e of w.log) if (e.seq > seq) {
      seq = e.seq;
      if (e.k === 'say') heard.push(e.id);
    }
  }
  const story = ['lab1', 'lab2', 'lab3', 'lab4', 'lab5', 'lab6', 'lab7', 'lab8', 'lab9', 'lab10', 'lock1'];
  assert.deepEqual(heard.filter((id) => story.includes(id)), story, 'all of it, in order, and then you’re let in');
  assert(/Dr Quench/.test(LINES.lab2[1]));
  console.log(`the doors open after ${t.toFixed(0)} s at the soonest`);
}

{ // sixteen of you: all start in the car, each in their own spot
  const w = createWorld({ map: LAB });
  for (let i = 0; i < 16; i++) assert(addPlayer(w, 'p' + i));
  tickWorld(w, 1 / 30);
  const at = [...w.players.values()].map((p) => p.m);
  for (const m of at) assert(m.z > 0.4 && m.z < 3.9 && Math.abs(m.x) < 8.7 && Math.abs(m.y) < 0.05, `in the car: ${m.x}, ${m.y}, ${m.z}`);
  for (let i = 0; i < 30 * 3; i++) {
    for (const [id, p] of w.players) applyInput(w, id, { f: 1, s: 0, yaw: Math.atan2(p.m.x, p.m.z + 5), pitch: 0, dt: 1 / 30 });
    tickWorld(w, 1 / 30);
  }
  assert([...w.players.values()].every((p) => p.m.z < 0), 'all out through the doors');
  assert.equal(worldEntities(w)['d:0'].map, LAB);
}

{ // bots fight their way up with you (they stay by whoever's leading)
  const s = localSession({ map: LAB, char: 'groom' });
  const bots = new BotTeam(s);
  for (const c of ['bestman', 'maid', 'dj']) bots.add(c);
  const w = s.world;
  const me = w.players.get(s.myId);
  me.c.hp = me.c.maxHp = 1e6;
  const way = [[0, -6], [0.3, -18], [6.7, -22], [6.7, -31], [DOORS[0], FRONT + 2]];
  let t = 0;
  let left = 0; // when the first of them got off
  for (; t < 60; t += DT) {
    const [x, z] = way[0] ?? [me.m.x, me.m.z];
    if (way.length && Math.hypot(x - me.m.x, z - me.m.z) < 0.4) way.shift();
    s.input({ f: way.length ? 1 : 0, s: 0, yaw: Math.atan2(me.m.x - x, me.m.z - z), pitch: 0, dt: DT });
    bots.step(DT);
    if (!left && [...w.players.values()].some((p) => p.bot && p.m.z < 0)) left = t;
    if (t < 19.5) assert(!left || w.dir.loose, 'they wait in the train');
    if (!way.length && [...w.players.values()].every((p) => p.m.y > 3 && p.m.z < -29)) break;
  }
  console.log(`you and three bots at the doors after ${t.toFixed(0)} s, ${w.kills} Interns down`);
  assert(left > 19.5 && left < 23, `then off they get: ${left.toFixed(1)}`);
  assert(t < 60, 'the bots came too');
  assert(w.kills > 0, 'they fought');
}

setMap(0);
assert.equal(BOXES.length, boxes, 'New York is all back');
console.log('ok');
