// Run with node scripts/test-bridal-rig.mjs. Exercise the same scene graph
// used by both the solo boss and LAN with the real Planck bodies.
import assert from 'node:assert/strict';
import * as T from 'three';
import {Arena,LINK} from '../js/brawl-view.js';
import {covenant,group} from '../js/covenant.js';
import {tankFold} from '../js/bridal-fold.js';
import {bridalTrain} from '../js/bridal-train.js';
import {Drill} from '../js/drill.js';
import {armSpan,pilotMovement,shieldOffset} from '../js/limbs.js';
import {YogFight} from '../js/yog-fight.js';

const crew=['groom','bestman','dj','ex','manager','maid','flower','ring'].map(char=>({char}));
const rig=covenant(crew,opts=>new T.MeshLambertMaterial(opts),true,true);
const [core,...pilots]=rig.units;
const train=bridalTrain(core,pilots,rig.build);
const folds=pilots.map(u=>{
  u.rider=group(u.travel);
  u.burst=group(rig.root);
  u.burst.add(new T.Mesh());
  return tankFold(u);
});
const arena=Object.assign(Object.create(Arena.prototype),{
  core,pilots,hills:new T.Group(),time:0,bride:{pose(t){train(t,t);folds.forEach(f=>f(t));}}
});
const seat=n=>pilots.find(u=>u.station===n);
assert.deepEqual(Array.from({length:8},(_,i)=>seat(i).body),[1,14,16,8,11,4,7,10]);
const point=(o,...v)=>o.localToWorld(new T.Vector3(...v));
function pose(sim,t,mine){
  arena.pose({...sim.snapshot(),link:t},false,seat(mine));
  rig.root.updateMatrixWorld(true);
}
const stands=new Drill(true);
// Track every physical node, including pivots and the train. Only jets
// and the aiming overlay are allowed to switch on and off under a unit.
function hardware(){
  const nodes=[];
  function visit(o){
    if(o.userData.exhaust||o===seat(2).aim)return;
    nodes.push(o);
    o.children.forEach(visit);
  }
  for(const u of rig.units)visit(u.travel);
  return nodes;
}
pose(stands,0,0);
const assembly=hardware().map(o=>({o,parent:o.parent,scale:o.scale.clone(),geometry:o.geometry}));
const vertex=new T.Vector3();
function lowest(root){
  let y=Infinity;
  root.traverseVisible(o=>{
    if(!o.isMesh||o.userData.exhaust)return;
    const pos=o.geometry.attributes.position;
    for(let i=0;i<pos.count;i++){
      vertex.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld);
      y=Math.min(y,vertex.y);
    }
  });
  return y;
}
for(const u of pilots){
  for(const i of [0,1]){
    const shoe=u.travel.getObjectByName('Slide '+i);
    assert.ok(Math.abs(lowest(shoe))<.01,u.travel.name+' tread off runway');
  }
}
for(let i=0;i<=LINK*24;i++){
  const t=i/24;
  pose(stands,t,0);
  const current=hardware();
  assert.equal(current.length,assembly.length);
  assembly.forEach(({o,parent,scale,geometry},j)=>{
    assert.ok(o===current[j] && o.parent===parent && o.geometry===geometry && o.visible && o.scale.equals(scale),
      'Part changed or hidden at '+t+'s on '+(o.name||o.id));
  });
  for(const u of pilots){
    if(t<3.8 && u.forearm){
      const pin=point(u.frame,0,-armSpan[0],-1.13);
      assert.ok(pin.distanceTo(point(u.forearm,0,0,-1.13))<1e-6,'Detached elbow at '+t);
    }
    if(i%4===0)assert.ok(lowest(u.travel)>-.01,u.travel.name+' below ground at '+t);
  }
  rig.root.traverseVisible(o=>assert.ok(o.matrixWorld.elements.every(Number.isFinite)));
  for(const [hip,knee] of [[6,3],[7,4]]){
    if(t>=8.34 && t<=13.25)assert.ok(point(seat(hip).axle).distanceTo(point(seat(knee).travel))<1e-5);
    if(t>=11.04 && t<=13.25)assert.ok(Math.abs(point(seat(knee).end).y-1.38)<1e-5);
  }
}
function near(p,v,epsilon=.04){
  assert.ok(Math.hypot(p.x-v.x,p.y-v.y)<epsilon,'Expected '+JSON.stringify(v)+' at '+p.toArray());
}
for(let n=0;n<8;n++){
  const sim=new Drill(true);
  sim.enemy=new YogFight();
  sim.enemy.update(sim);
  for(let i=0;i<540;i++){
    const angle=Math.floor(i/60)*Math.PI/4;
    sim.freeStep(pilotMovement(n,Math.sin(angle),Math.cos(angle),false,true),n);
    if(i%9)continue;
    pose(sim,LINK,n);
    for(const u of pilots){
      const b=sim.parts[u.body];
      near(point(u.travel),b.getPosition(),1e-6);
      if(u.end)near(point(u.end),sim.parts[u.body+1].getPosition());
      if(u.forearm){
        near(point(u.forearm),sim.parts[u.body+1].getPosition());
        near(point(u.hand),sim.parts[u.body+2].getPosition());
      }
      if(u.blade)near(point(u.tip,0,2.68,-.3),b.getWorldPoint({x:7.2,y:0}),1e-6);
      if(u.tool==='shield')near(point(u.face),b.getWorldPoint({x:shieldOffset,y:0}),1e-6);
    }
  }
}
console.log(assembly.length+' permanent nodes, all eight seats, planted landing, live limb pivots, sword tip and shield centre OK.');
