import assert from 'node:assert/strict';
import { localSession } from '../js/sim.js';
import { KIT } from '../js/combat.js';
import { BOXES, PICKUPS } from '../js/level1.js';

assert.equal(BOXES.some(b => b.kind === 'cooler'),false);
for (const point of PICKUPS.filter((q) => !q.fight)) { // (Shub-Dogoth's arena has its own, out only for the fight)
  const game=localSession({char:"groom"});
  const player=game.world.players.get("solo");
  Object.assign(player.m,point);
  player.c.hp=70;
  game.input({dt:.05});
  assert.equal(player.c.hp,120,JSON.stringify(point));
}
for (const char of ['groom','bestman']) {
  const game = localSession({char});
  const w = game.world, p = w.players.get('solo');
  const tick = (input={}) => game.input({dt:0.05,...input});
  assert.equal(w.crates,undefined);
  p.c.corks=2;
  for(const [x,z] of [[1.7,46.3],[3.3,48.1],[3,47.2],[17.5,-3]]) {
    Object.assign(p.m,{x,z});
    tick({use:true});tick();
    assert.equal(p.c.alt,0);
    assert.equal(p.c.corks,2);
    assert.equal(w.drinks.get('solo').sips,0);
  }
  assert.equal(w.pickups.length,PICKUPS.length);
  Object.assign(p.m,PICKUPS[0]);
  tick();
  assert.equal(w.pickups[0].used,false);
  p.c.hp=70;
  tick();
  assert.equal(p.c.hp,120);
  tick();
  assert.equal(p.c.hp,120);
  // (Liquid Courage is gone, Dec 21: C does nothing)
  tick({cg:1});
  assert.ok(!p.c.cg && KIT.courageDmg===undefined);
}
const game=localSession({char:'bestman'}),p=game.world.players.get('solo');
p.c.corks=1;
Object.assign(p.m,{x:-2,z:42});
// (the block starts once the cart’s been pushed 5 m, and what comes of that: spill.js)
for(let i=0;i<900 && game.world.checkpoint===0;i++)game.input({dt:0.05,f:1,yaw:0,use:true});
assert.equal(game.world.checkpoint,1);
assert.equal(p.c.corks,KIT.corks);
console.log('Removed pickups, health, courage, cart and resupply passed');
