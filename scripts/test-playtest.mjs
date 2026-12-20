// Run both URL modes with isolated module caches.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
if (!process.argv[2]) {
  for (const mode of ['normal', 'playtest']) execFileSync(process.execPath, [process.argv[1], mode], { stdio: 'inherit' });
} else {
  const enabled = process.argv[2] === 'playtest';
  globalThis.location = { search: enabled ? '?playtest=1' : '' };
  const { localSession, addPlayer } = await import('../js/sim.js');
  const { KIT } = await import('../js/combat.js');
  const { spawnHotdog, FRANK } = await import('../js/horde.js');
  const session = localSession({ char: 'playtest', startCp: 1 });
  const w = session.world;
  const p = w.players.get('solo');
  const guest = addPlayer(w, 'other', undefined, 'groom');
  assert.equal(p.c.groom, true);
  assert.equal(p.c.role, 'groom');
  assert.equal(Boolean(session.entities()['c:solo'].invincible), enabled);
  w.hurt(guest, 999, 0, 0, true);
  assert.ok(guest.c.down);
  if (enabled) {
    w.dir.teleport = -1;
    Object.assign(p.m, { x: 0, z: 29 });
    p.c.fizz = 10;
    spawnHotdog(w.horde, FRANK, { kind: 'walk', x: 0, y: 0, z: 27.8, spread: 0, yaw: 0 }, false, w.rand);
    for (let i = 0; i < 10; i++) session.input({ dt: 1 / 60, atk: i < 2 });
    assert.equal(p.c.fizz, 0);
    assert.ok(p.c.swapT > 0);
    assert.equal(p.c.hp, KIT.hp);
  }
  for (const unblockable of [false, true]) w.hurt(p, 999, 0, 0, unblockable);
  assert.equal(p.c.hp, enabled ? KIT.hp : 0);
  assert.equal(Boolean(p.c.down), !enabled);
  console.log(process.argv[2], 'passed');
}
