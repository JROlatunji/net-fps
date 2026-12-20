// The practice dummies in the apartment: ten Franks' worth of health, they
// break (not counted as kills) and stand back up where they were a few
// seconds later; the way from the start spot out of the front door stays clear.
import assert from 'node:assert/strict';
import { createWorld, addPlayer, applyInput as apply, parseInput, tickWorld, STEP_DT, TICK } from '../js/sim.js';
const applyInput = (w, id, v) => apply(w, id, parseInput(v));
import { DUMMIES } from '../js/level1.js';
import { KINDS, DUMMY, FRANK, DUMMY_RESPAWN } from '../js/horde.js';

const dummies = (w) => {
  const h = w.horde;
  const out = [];
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === DUMMY) out.push(i);
  return out;
};
const run = (w, id, seconds, input) => {
  let acc = 0;
  for (let t = 0; t < seconds; t += STEP_DT) {
    applyInput(w, id, { dt: STEP_DT, ...input(t) });
    acc += STEP_DT;
    while (acc >= TICK) {
      tickWorld(w, TICK);
      acc -= TICK;
    }
  }
};
const yawTo = (m, x, z) => Math.atan2(-(x - m.x), -(z - m.z));

// 1. They're all there, at ten Franks' health
{
  const w = createWorld({ startCp: 0 });
  addPlayer(w, 'a');
  tickWorld(w, TICK);
  const on = dummies(w);
  assert.equal(on.length, DUMMIES.length);
  assert.equal(KINDS[DUMMY].hp, 10 * KINDS[FRANK].hp);
  for (const i of on) assert.equal(w.horde.hp[i], KINDS[DUMMY].hp);
}

// 2. Swing at one until it breaks; it isn't a kill; it comes back where it stood
{
  const w = createWorld({ startCp: 0 });
  const p = addPlayer(w, 'a');
  tickWorld(w, TICK);
  const target = DUMMIES[0];
  const first = dummies(w).find((i) => Math.hypot(w.horde.x[i] - target.x, w.horde.z[i] - target.z) < 0.01);
  const id = w.horde.id[first];
  p.m.x = target.x + 0.2;
  p.m.z = target.z + 1.3;
  let broke = -1;
  let t0 = 0;
  const seen = [];
  for (let n = 0; n < 60 * 40 && broke < 0; n++) {
    // (aim at wherever it's been knocked to; tap the attack)
    const i = (() => { for (let j = 0; j < w.horde.used; j++) if (w.horde.on[j] && w.horde.id[j] === id) return j; return -1; })();
    if (i < 0) { broke = w.time; break; }
    const tx = w.horde.x[i], tz = w.horde.z[i];
    const d = Math.hypot(tx - p.m.x, tz - p.m.z);
    applyInput(w, 'a', { dt: STEP_DT, yaw: yawTo(p.m, tx, tz), f: d > 1.4 ? 1 : 0, atk: n % 12 < 6 });
    if (n % 2) tickWorld(w, TICK);
    for (const e of w.log ?? []) if (e.k === 'kill' && e.id === id && !seen.includes(e)) seen.push(e);
    t0 = w.time;
  }
  assert.ok(broke > 0, 'the dummy never broke');
  assert.equal(w.kills, 0, 'a broken dummy counted as a kill');
  assert.equal(p.c.kills, 0);
  assert.equal(dummies(w).length, DUMMIES.length - 1);
  // back after DUMMY_RESPAWN (not before), at its own spot, full health
  run(w, 'a', DUMMY_RESPAWN - 0.5, () => ({}));
  assert.equal(dummies(w).length, DUMMIES.length - 1, 'back too soon');
  run(w, 'a', 1, () => ({}));
  const now = dummies(w);
  assert.equal(now.length, DUMMIES.length, 'not back');
  const back = now.find((i) => Math.hypot(w.horde.x[i] - target.x, w.horde.z[i] - target.z) < 0.01);
  assert.ok(back !== undefined, 'not back at its spot');
  assert.equal(w.horde.hp[back], KINDS[DUMMY].hp);
  console.log(`Dummy broke after ${broke.toFixed(1)} s of light swings; back ${DUMMY_RESPAWN} s later at its spot`);
}

// 3. From the start spot straight out of the front door (x 0, z 44.15)
{
  const w = createWorld({ startCp: 0 });
  const p = addPlayer(w, 'a');
  tickWorld(w, TICK);
  let out = false;
  run(w, 'a', 6, () => {
    if (p.m.z < 43.5) out = true;
    return { f: out ? 0 : 1, yaw: yawTo(p.m, 0, 43) };
  });
  assert.ok(out, `stuck in the apartment at ${p.m.x.toFixed(2)}, ${p.m.z.toFixed(2)}`);
  console.log('Start spot to the front door: clear');
}
console.log('Practice dummies passed');
