import assert from 'node:assert/strict';
import { localSession } from '../js/sim.js';

const walk = localSession({ explore: true });
const player = walk.world.players.get('solo');
for (const [x,z] of [[0,37],[3,34],[3,29],[-3,26.5],[-3,22],[3,19.5],[3,15],[-3,12.5],[-3,8],[3,5.5],[3,1],[0,-2.8],[-8.6,-2.8]]) {
  for (let frame=0;frame<900;frame++) {
    const m=player.m;
    if (Math.hypot(x-m.x,z-m.z)<.14) break;
    walk.input({f:1,yaw:Math.atan2(m.x-x,m.z-z),dt:1/60});
  }
  assert.ok(Math.hypot(x-player.m.x,z-player.m.z)<.2, JSON.stringify(player.m));
}
assert.equal(walk.world.horde.alive,0);
console.log('Free walk reached the bodega.');
const combat=localSession({hordeTarget:250});
let peak=0;
for(let i=0;i<3600 && peak<250;i++){
  combat.input({dt:1/60});
  peak=Math.max(peak,combat.world.horde.alive);
}
console.log('Stress test peak',peak);
assert.equal(peak,250);
