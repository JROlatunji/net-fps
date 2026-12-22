import assert from 'node:assert/strict';
import { localSession } from '../js/sim.js';
import { spawnHotdog, FRANK } from '../js/horde.js';
import { FIZZ, KIT, POP } from '../js/combat.js';
function setup(char='groom') {
  const session=localSession({char,startCp:1});
  const {world:w}=session;
  const p=w.players.get('solo');
  w.dir.teleport=-1;
  Object.assign(p.m,{x:0,z:29});
  const tick=(n,input={})=>{for(let i=0;i<n;i++)session.input({dt:1/60,...input})};
  const enemy=()=>spawnHotdog(w.horde,FRANK,{kind:'walk',x:0,y:0,z:27.8,spread:0,yaw:0},false,w.rand);
  const hit=()=>{enemy();tick(2,{atk:true});tick(8)};
  return {p,w,tick,hit,session,enemy};
}
{
 const {p,tick}=setup();
 p.c.fizz=2; tick(1,{sw:1});
 assert.equal(p.c.act,0);assert.equal(p.c.corks,KIT.corks);
 p.c.fizz=3;tick(1,{sw:2});assert.equal(p.c.act,POP);
 tick(20,{sw:2});assert.equal(p.c.fizz,0);
}
{
 const {p,hit,tick}=setup();
 p.c.fizz=9;hit();assert.equal(p.c.fizz,10);assert.equal(p.c.hp,KIT.hp);
 tick(50,{sw:1});assert.equal(p.c.fizz,1); // (Chaser: one kill, one bubble)
}
for(const hp of [150,20]) {
 const {p,hit,tick,session}=setup();
 p.c.hp=hp;p.c.fizz=10;hit();
 assert.equal(p.c.hp,Math.max(0,hp-FIZZ.selfDamage));
 assert.equal(p.c.fizz,0);assert.ok(p.c.swapT>0);
 assert.equal(!!p.c.down,hp<=25);
 assert.equal(session.entities()['c:solo'].fizz,0);
 if(hp===150){tick(FIZZ.replaceTime*60-20);assert.ok(p.c.swapT>0);tick(25);assert.equal(p.c.swapT,0)}
}
{
 const {p,tick,enemy}=setup();
 p.c.fizz=9;tick(35,{atk:true});enemy();tick(10,{atk:true});
 assert.equal(p.c.fizz,0);assert.equal(p.c.hp,125);
}
{
 const {p,tick}=setup('bestman');tick(1,{sw:1});assert.equal(p.c.w,0);p.c.fizz=3;tick(1,{sw:2});assert.equal(p.c.act,POP);
}
console.log('Groom pressure, Pop, overflow, replacement, downing and Best Man Pop passed');
