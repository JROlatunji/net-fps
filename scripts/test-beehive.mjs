// Level 4's start (js/beehive.js), with no browser: level 3's scorecard goes on to it; the way down is a scene nobody moves in; then inside the Beehive everybody's got their gun, the three lots
// of hotdogs come and are shot, the doors open, and everybody can walk out to the tanks. A wipe starts it again, doors shut. node scripts/test-beehive.mjs
import assert from 'node:assert';
import { CHECKPOINTS, MAP, setMap } from '../js/level1.js';
import { BEEHIVE, DESCENT_CP, HIVE, HIVE_CP, HIVE_GATE, PARKED, WAVES } from '../js/beehive.js';
import { SHIELD, spawnHotdog } from '../js/horde.js';
import { DESKS, DESK_HEIGHT, DOWN, HIVE_NAV } from '../js/beehiveplan.js';
import { STATION } from '../js/level3.js';
import { localSession, worldEntities } from '../js/sim.js';
import { BotTeam } from '../js/bot.js';
import { solidAt } from '../js/geo.js';

const DT = 1 / 60;
const idle = { f: 0, s: 0, yaw: 0, pitch: 0, dt: DT };

{ // the way down, and in
  const s = localSession({ map: BEEHIVE, char: 'groom' });
  const w = s.world;
  assert.equal(MAP.seed, BEEHIVE);
  assert.equal(w.checkpoint, DESCENT_CP);
  assert.equal(w.dir.stage, 'descent');
  const me = w.players.get(s.myId);
  const at = { x: me.m.x, z: me.m.z };
  for (let t = 0; t < DOWN.end - 0.5; t += DT) s.input({ ...idle, f: 1, sprint: true });
  assert(Math.hypot(me.m.x - at.x, me.m.z - at.z) < 0.01, 'nobody moves while it plays');
  for (let t = 0; t < 1.5; t += DT) s.input(idle);
  assert.equal(w.dir.stage, 'beehive');
  assert.equal(w.checkpoint, HIVE_CP);
  assert(Object.values(HIVE_NAV).every(Number.isInteger), 'whole cells for the navigation grid');
  for (const [x, z] of DESKS) {
    assert(solidAt(x, DESK_HEIGHT - 0.05, z), 'the writing shelf stops shots');
    assert(!solidAt(x, 1.5, z), 'clear above the shelf');
  }
  for (let z = 2; z > -18; z--) assert(!solidAt(0, 0.5, z), 'clear centre aisle');
  assert(w.gates[HIVE_GATE], 'the doors are shut');
  assert(me.c.gun > 0, 'Jamal has his rifle');
  // (the doors are solid, and the wall round them)
  assert(solidAt(0, 1, -HIVE.r - 0.5), 'the doors');
  assert(!solidAt(0, 1, 0), 'the middle of the floor');
}

{ // four of you, all bots but one: they shoot them all, it opens, and out you all go
  const s = localSession({ seed: Number(process.env.HIVE_SEED ?? 1), map: BEEHIVE, char: 'groom', startCp: HIVE_CP });
  const w = s.world;
  assert.equal(w.dir.stage, 'beehive');
  const bots = new BotTeam(s);
  for (const c of ['bestman', 'maid', 'dj']) bots.add(c);
  const me = w.players.get(s.myId);
  me.c.hp = me.c.maxHp = 1e6;
  let most = 0, shots = 0, kills = 0, t = 0;
  const waves = new Set();
  for (; t < 400 && !w.dir.bh.open; t += DT) {
    s.input(idle);
    bots.step(DT);
    for (const p of w.players.values()) if (p.c.down) Object.assign(p.c, { down: false, hp: p.c.maxHp }); // (nobody's down for long: it's their guns this is about)
    most = Math.max(most, w.horde.alive);
    waves.add(w.dir.bh.n);
    for (const e of w.events ?? []) if (e.k === 'deck' && e.what === 'shot') shots++;
  }
  kills = w.kills;
  console.log(`cleared in ${t.toFixed(0)} s, ${kills} down, ${most} at once at most`);
  assert(w.dir.bh.open, `the doors open once they're all dead (${t.toFixed(0)} s)`);
  assert.equal(waves.size, WAVES.length, 'every lot of them');
  assert(kills >= 50, `they were shot (${kills})`);
  assert(most <= 28, 'no more than so many at once');
  assert(!w.gates[HIVE_GATE], 'the doors are open');
  // out to the tanks
  const [x, z] = [PARKED[3][0], PARKED[3][1] + 6];
  for (let t2 = 0; t2 < 40 && !w.dir.bh.out; t2 += DT) {
    const [dx, dz] = me.m.z > -HIVE.r - 4 ? [-me.m.x, me.m.z > 0 ? -8 - me.m.z : -HIVE.r - 6 - me.m.z] : [x - me.m.x, z - me.m.z]; // (out of the doors first)
    s.input({ f: Math.hypot(dx, dz) > 0.5 ? 1 : 0, s: 0, yaw: Math.atan2(-dx, -dz), pitch: 0, dt: DT, sprint: true });
    bots.step(DT);
  }
  assert(me.m.z < HIVE.tanks + 9, `out on the forecourt (${me.m.z.toFixed(1)})`);
  assert(w.dir.bh.out, 'everybody made it out to the tanks');
  const view = worldEntities(w);
  assert(view['d:0'].bh?.x, 'and everybody knows');
}

{ // on your own, a Shieldbearer looking straight at you: enough shots and the shield's out of the way, and then it's dead
  const s = localSession({ map: BEEHIVE, char: 'groom', startCp: HIVE_CP });
  const w = s.world, me = w.players.get(s.myId);
  for (let t = 0; t < 0.3; t += DT) s.input(idle);
  w.dir.bh.t = -1e9; // (nobody else)
  me.c.hp = me.c.maxHp = 1e6;
  const i = spawnHotdog(w.horde, SHIELD, { kind: 'walk', x: 0, y: 0, z: -7, spread: 0.1 }, true, w.rand);
  let t = 0;
  for (; t < 25 && w.horde.on[i]; t += DT) s.input({ ...idle, yaw: Math.atan2(-(w.horde.x[i] - me.m.x), -(w.horde.z[i] - me.m.z)), pitch: -0.1, atk: true });
  console.log(`a Shieldbearer, one of you: ${t.toFixed(1)} s`);
  assert(!w.horde.on[i], 'one of you can kill a Shieldbearer');
}

{ // everybody down: back in, doors shut, the first lot again
  const s = localSession({ map: BEEHIVE, char: 'groom', startCp: HIVE_CP });
  const w = s.world;
  for (let t = 0; t < 20; t += DT) s.input(idle);
  w.dir.bh.n = 2;
  for (const p of w.players.values()) (p.c.hp = 1), (p.c.down = true);
  for (let t = 0; t < 30 && w.dir.bh.n; t += DT) s.input(idle);
  assert.equal(w.dir.bh.n, 0, 'the first lot again');
  assert(w.gates[HIVE_GATE], 'the doors shut');
  assert.equal(w.dir.stage, 'beehive');
}

{ // level 3's over: it goes on to this
  setMap(0);
  const s = localSession({ map: STATION, char: 'groom', startCp: 25 });
  const w = s.world;
  assert.equal(MAP.seed, STATION);
  // (straight to the end: the scorecard)
  w.dir.stage = 'demo', (w.dir.t = 0);
  for (let t = 0; t < 30 && MAP.seed === STATION; t += DT) s.input(idle);
  assert.equal(MAP.seed, BEEHIVE, 'the Beehive is laid out behind the scorecard');
  assert.equal(w.checkpoint, DESCENT_CP);
  void CHECKPOINTS;
}
console.log('beehive: ok');
