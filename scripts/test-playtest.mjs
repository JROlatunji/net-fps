// The normal roster offers both Grooms. Only the playtest character is invincible.
import assert from 'node:assert/strict';
import { localSession, addPlayer } from '../js/sim.js';
import { KIT } from '../js/combat.js';
import { spawnHotdog, FRANK } from '../js/horde.js';
import { CHARACTERS } from '../js/party.js';

assert.ok(CHARACTERS.some(([id]) => id === 'playtest'));
const session = localSession({ char: 'playtest', startCp: 1 });
const w = session.world;
const p = w.players.get('solo');
const guest = addPlayer(w, 'other', undefined, 'groom');
assert.equal(p.c.groom, true);
assert.equal(p.c.role, 'groom');
assert.equal(session.entities()['c:solo'].invincible, 1);
w.hurt(guest, 999, 0, 0, true);
assert.ok(guest.c.down);
w.dir.teleport = -1;
Object.assign(p.m, { x: 0, z: 29 });
p.c.fizz = 10;
spawnHotdog(w.horde, FRANK, { kind: 'walk', x: 0, y: 0, z: 27.8, spread: 0, yaw: 0 }, false, w.rand);
for (let i = 0; i < 10; i++) session.input({ dt: 1 / 60, atk: i < 2 });
assert.equal(p.c.fizz, 0);
assert.ok(p.c.swapT > 0);
for (const unblockable of [false, true]) w.hurt(p, 999, 0, 0, unblockable);
assert.equal(p.c.hp, KIT.hp);
assert.ok(!p.c.down);
console.log('Playtest Groom and regular Groom passed in one session');
