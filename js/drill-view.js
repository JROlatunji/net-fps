import {bossCamera} from './yog-view.js';
import {limbMarkers} from './limb-markers.js';
import * as T from 'three';
import {Arena,LINK} from './brawl-view.js';
import {ground} from './hills.js';
import {Drill} from './drill.js';
import {STEP} from './ragdoll.js';

import {freePractice} from './free-practice.js';

const ramp=(x,a,b)=>T.MathUtils.smoothstep(x,a,b);
export function playDrill(view,interactive=false){
  const {camera,scene,ps1,renderer}=view;
  const arena=new Arena({...view,clearSky:interactive});
  const practice=interactive ? freePractice(view.boss) : null;
  const bots=practice?.sim ?? new Drill();
  const bar=(x,y,z,w,h,d,color)=>{
    const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color}));
    scene.add(m);
    m.position.set(x,y,z);
    return m;
  };
  if(!view.boss)bar(35,1.32,0,1.24,2.64,10,0x344765);
  if(!view.boss)bar(35,2.63,0,1.27,.34,10.04,0xff861e);
  const shield=arena.pilots.find(u=>u.tool==='shield');
  const sword=arena.pilots.find(u=>u.tool==='sword');
  const base=ground(52);
  const post=bar(52,0,sword.depth,.44,11-base,.55,0xf53329);
  const stand=bar(52,base,sword.depth,1.8,.48,1.8,0x223650);
  const bolt=new T.Mesh(new T.SphereGeometry(.78,16,12),new T.MeshBasicMaterial({color:0xff4511}));
  const trail=bar(0,0,0,4,.42,.42,0xff9a18);
  scene.add(bolt);
  if(view.boss)post.visible=stand.visible=bolt.visible=trail.visible=false;
  const aim=new T.Vector3(),dir=new T.Vector3();
  const markers=interactive && limbMarkers(document.getElementById('brawl'),arena);
  let start,previous=0,link=0,last;
  const intro=view.boss && practice;
  const hud=document.getElementById('brawl');
  if(intro)hud.hidden=true;
  renderer.setAnimationLoop(now=>{
    if(intro && link<LINK){
      link=Math.min(LINK,link+Math.min(.2,(now-(last??now))/1000));
      last=now;
      arena.draw({...bots.snapshot(),link},false,0);
      if(link===LINK)hud.hidden=false;
      return;
    }
    start??=now;
    const clock=Math.min(18,(now-start)/1000);
    const end=clock+Math.min(clock,8)*.55;
    if(practice)practice.update(now);
    else while(bots.t+STEP<=end)bots.tick();
    arena.enemy(bots.enemy?.state);
    const state=bots.snapshot();
    state.link=LINK;
    if(view.boss)state.enemy=bots.enemy.state;
    arena.time=state.t;
    const focus=view.boss ? arena.pilots.find(u=>u.station===practice.mine) : arena.pilots[0];
    arena.pose(state,false,focus);
    arena.lights(LINK);
    arena.shadows(arena.show.rig,1,state);
    const [x]=state.parts[0], t=bots.t-bots.launch;
    const block=bots.t-(bots.block??Infinity), cut=bots.t-(bots.hit??Infinity);
    const raise=ramp(t,4.94,5.59);
    stand.visible=post.visible=raise>0;
    post.scale.y=raise;
    post.rotation.z=-1.27*ramp(cut,0,.68);
    post.position.set(52,base,sword.depth);
    post.translateY((11-base)*raise/2);
    bolt.visible=trail.visible=!!bots.bolt && block<1.1;
    if(bolt.visible){
      const p=bots.bolt.getPosition(),v=bots.bolt.getLinearVelocity();
      bolt.position.set(p.x,p.y,shield.depth);
      dir.set(v.x,v.y,0).normalize();
      trail.position.copy(bolt.position).addScaledVector(dir,-2);
      trail.rotation.z=Math.atan2(v.y,v.x);
    }
    const jump=practice ? ramp(state.parts[0][1]-ground(x),11,16) : ramp(x,24,30)*(1-ramp(t,1.7,2.6));
    aim.set(x+3,ground(x)+7.6+jump*3.1,0);
    camera.position.set(x+11,ground(x)+4.2,26+jump*4);
    if(t>2.57 && t<5.07){
      aim.set(49,10+2*ramp(t,3,4.4),0);
      camera.position.set(56,8,27);
    }else if(t>=5.07){
      aim.set(46,10-2*ramp(t,6.6,7.45),1);
      camera.position.set(54,6,26-4*ramp(t,6.8,8.4));
    }
    if(practice){
      aim.set(x+5,ground(x)+10+2*jump,0);
      camera.position.set(x+12,ground(x)+6,31+2*jump);
    }
    camera.fov=practice ? 47+10*(1-ramp(camera.aspect,.65,1.2)) : 47;
    camera.position.sub(aim).multiplyScalar(Math.max(1,(practice ? .83 : 1.6)/camera.aspect)).add(aim);
    camera.lookAt(aim);
    camera.updateProjectionMatrix();
    if(view.boss)bossCamera(camera,x);
    if(interactive)markers(bots.inputs,practice.mine);
    for(const [i,hit] of state.strikes.entries())
      if(hit && hit.t>previous)arena.sound.step(hit.power,i);
    if(bots.block>previous || bots.hit>previous)arena.sound.step(1,0);
    previous=bots.t;
    const flash=.32*Math.exp(-14*Math.min(Math.abs(block),Math.abs(cut)));
    ps1.setFlash(flash,flash*.8,flash*.5);
    ps1.begin();
    renderer.render(scene,camera);
    ps1.end();
    arena.closeup?.(practice?.mine);
    if(!practice && clock===18)renderer.setAnimationLoop(null);
  });
}
