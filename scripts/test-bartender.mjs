import assert from 'node:assert/strict';
import { localSession, parseInput, tickWorld, worldEntities, addPlayer } from '../js/sim.js';
import { specialStats, stepCombat } from '../js/combat.js';

const {world} = localSession({char:'bartender'});
const p=world.players.get('solo');
const other=addPlayer(world,'other',p.m,'bartender');
const healer=addPlayer(world,'support',p.m,'flower');
function use(player,charge) {
  const sw=player.c.swSeen+1;
  player.c.fizz=charge;
  for(let i=0;i<72;i++) stepCombat(world,player,parseInput({sw,dt:1/60}));
}
function advance(seconds) {
  for(let i=0;i<seconds*30;i++) tickWorld(world,1/30);
}
const level=()=>worldEntities(world)['c:solo'].drinks;
use(p,10);
assert.equal(level(),0);
p.c.hp=40;
use(healer,10);
assert.ok(p.c.hp>40);
assert.equal(level(),0);
for(let i=1;i<=5;i++) {
  p.c.hp=40;
  use(p,i===1?3:10);
  assert.equal(p.c.hp,Math.min(p.c.maxHp,40+specialStats('bartender',i===1?3:10).heal));
  assert.equal(level(),Math.min(i,4));
  assert.equal(worldEntities(world)['c:other'].drinks,0);
  advance(2);
}
advance(4);
assert.equal(level(),4);
advance(12);
assert.equal(level(),3);
advance(36);
assert.equal(level(),0);
assert.equal(other.c.drinks,0);
console.log('Bartender self-heals, stack cap, isolation and timed recovery passed');
