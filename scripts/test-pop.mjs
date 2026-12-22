import assert from 'node:assert/strict';
import { localSession, parseInput } from '../js/sim.js';
import { spawnHotdog, FRANK, SHIELD, BRUISER, BOSS } from '../js/horde.js';
import { stepCombat } from '../js/combat.js';
const OPEN = -52; // m up the street, clear of the roadblocks
function blast(loc, fizz = 10, wall = false) {
  const w = localSession({ char: 'groom', startCp: 1 }).world,
    p = w.players.get('solo'),
    h = w.horde;
  Object.assign(p.m, wall ? { x: 6, y: 0, z: 54, yaw: -Math.PI / 2 } : { x: 0, y: 0, z: 36 + OPEN, yaw: 0 });
  for (const [x, z, k = FRANK] of loc) spawnHotdog(h, k, { x, y: 0, z: wall ? z : z + OPEN, kind: 'walk', yaw: Math.PI }, false, w.rand);
  p.c.fizz = fizz;
  for (let i = 0; i < 20; i++) stepCombat(w, p, parseInput({ dt: 1 / 60, sw: 1 }));
  return { h, n: w.events.find((e) => e.k === 'pop').n, kill: w.events.find((e) => e.k === 'kill') };
}
const { h, n } = blast([
  [0, 34, BRUISER],
  [3, 33.5, BRUISER],
  [3, 35],
  [0, 26, BRUISER],
  [0, 24],
  [0, 38],
]);
assert.equal(n, 3);
assert.equal(blast([[0, 26], [3, 33.5], [0, 34]], 3).n, 1);
assert.equal(blast([[0, 26], [3, 33.5], [0, 34]], 10).n, 3);
assert.ok(h.kz[0] < 0 && h.kx[1] > 0 && h.kz[3] < 0);
assert.equal(blast([[10, 54]], 3, true).n, 0);
assert.equal(blast(Array.from({ length: 30 }, () => [0, 34])).n, 24);
const elite = blast([
  [0, 34, SHIELD],
  [0, 34, BRUISER],
  [0, 34, BOSS],
]).h;
assert.ok(elite.kz[0] < 0 && elite.kz[1] < 0 && elite.kz[2] === 0);
assert.equal(blast([[0, 34]], 10).kill.knock, 6);
console.log('Pop passed • edges, range, crowd cap, cover, armour, knockback');
