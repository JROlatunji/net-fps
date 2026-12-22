import assert from 'node:assert/strict';
import { localSession } from '../js/sim.js';

const walk = localSession({ explore: true });
const player = walk.world.players.get('solo');
const go=(x,z)=>{
  for (let frame=0;frame<900;frame++) {
    const m=player.m;
    if (Math.hypot(x-m.x,z-m.z)<.14) break;
    walk.input({f:1,yaw:Math.atan2(m.x-x,m.z-z),dt:1/60});
  }
  return Math.hypot(x-player.m.x,z-player.m.z);
};
for (const [x,z] of [[0,37],[0,-2.8]]) assert.ok(go(x,z)<.2, JSON.stringify(player.m));
go(-8.6,-2.8); // the shops are shut: no way in
assert.ok(player.m.x>-7 && player.m.x<-6.3 && Math.abs(player.m.y)<.01, JSON.stringify(player.m));
assert.equal(walk.world.horde.alive,0);
console.log('Free walk reached the shut shops.');
const combat=localSession({hordeTarget:250});
let peak=0;
for(let i=0;i<3600 && peak<250;i++){
  combat.input({dt:1/60});
  peak=Math.max(peak,combat.world.horde.alive);
}
console.log('Stress test peak',peak);
assert.equal(peak,250);
