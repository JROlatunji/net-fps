// Standalone transformation short. The tanks share their pilots and
// mechanical sockets with the eight existing pieces of the Covenant.
import * as T from 'three';
import { Arena } from './brawl-view.js';
import { Brawl } from './ragdoll.js';
import { V, soft, clamp, mix } from './doomkit.js';
import { ground } from './hills.js';

const ease=(t,a,b)=>soft((t-a)/(b-a));
const ink=0x121728,steel=0x414c62,gold=0xffbd38,white=0xfff1cb,cyan=0x57faff;
const cube=new T.BoxGeometry(), spike=new T.ConeGeometry(.5,1,6);
const drum=new T.CylinderGeometry(.5,.5,1,10);
const gem=new T.DodecahedronGeometry(.57);
const paints=new Map();
function part(root,geometry,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  if(!paints.has(color)) paints.set(color,color===cyan ?
    new T.MeshBasicMaterial({color}) : new T.MeshLambertMaterial({color,flatShading:true}));
  const p=new T.Mesh(geometry,paints.get(color));
  p.position.set(x,y,z);
  p.rotation.set(rx,ry,rz);
  p.scale.set(w,h,d);
  root.add(p);
  return p;
}
function joint(parent,x=0,y=0,z=0){
  const j=new T.Group();
  parent.add(j);
  j.position.set(x,y,z);
  return j;
}

function saurian(u){
  const [shade,paint,bright,trim]=u.colors;
  const id=u.station;
  const root=joint(u.travel), hull=joint(root), head=joint(root,0,1.84,1.43);
  const tail=joint(root,0,1.16,-1.65);
  const treads=[], guns=[],hatch=[],jets=[];
  part(hull,gem,shade,0,1.03,0,3.7,1.38,5.45);
  part(hull,cube,paint,0,1.35,0,2.91,.55,3.91);
  part(hull,drum,trim,0,1.7,-.45,2.36,.22,2.36);
  part(hull,drum,ink,0,1.83,-.45,2,.19,2);
  part(hull,gem,steel,0,1.58,1.49,1.56,1.32,1.72);
  for(let i=0;i<5;i++){
    const w=1.27-i*.21;
    part(tail,gem,i%2?shade:paint,0,.03*i,-.52*i,w,w*.95,1.32);
    part(tail,spike,trim,0,w*.62,-.52*i,.48,.7,.5,-.4);
  }
  if(id===4 || id===2) part(tail,gem,gold,0,.21,-2.65,1.2,1,1.4);
  // Independent track frames, outboard cannons and clamshell canopy.
  for(const s of [-1,1]){
    const track=joint(root,s*1.57,.64,0);
    treads.push(track);
    for(const z of [-1.28,1.28]){
      jets.push(part(track,spike,cyan,0,-1,z,.56,1,.56,Math.PI));
      jets.push(part(track,spike,white,0,-1,z,.32,1,.32,Math.PI));
    }
    part(track,cube,ink,0,0,0,1.04,1.18,3.74);
    for(let k=-2;k<=2;k++){
      part(track,drum,steel,0,0,k*.87,1.16,1.1,1.16,0,0,Math.PI/2);
      part(track,drum,k%2?ink:trim,s*.56,0,k*.87,.68,.09,.68,0,0,Math.PI/2);
      part(track,drum,shade,s*.62,0,k*.87,.38,.09,.38,0,0,Math.PI/2);
    }
    for(let k=0;k<10;k++)part(track,cube,steel,0,-.56,k*.44-1.98,1.13,.15,.28);
    part(track,cube,paint,0,.71,0,1.17,.33,4.19);
    part(track,cube,trim,0,.68,2.14,1.17,.23,.26,.55);
    part(track,cube,cyan,0,.3,2.24,.8,.12,.16);
    const gun=joint(root,s*1.62,1.72,-1.29);
    guns.push(gun);
    part(gun,gem,shade,0,0,0,1.1,1.05,1.52);
    for(const [z,len,r,c] of [[1,2,.51,steel],[1.9,.23,.64,trim],[2.35,.75,.39,ink],[2.84,.39,.6,paint],[3.07,.08,.39,cyan]])
      part(gun,drum,c,0,0,z,r,len,r,Math.PI/2);
    const lid=joint(hull,s*.97,1.87,-.45);
    hatch.push(lid);
    part(lid,gem,paint,-s*.19,.19,0,.62,.82,1.72);
    part(lid,cube,trim,-s*.18,.45,0,.17,.1,1.22);
    // Cheek guards, eye sockets and a toothed muzzle.
    part(head,gem,paint,s*.67,.35,.22,.82,1.05,1.15);
    part(head,cube,ink,s*.8,.48,.66,.53,.37,.54,.14,s*.32,-s*.15);
    part(head,cube,cyan,s*.86,.52,.8,.5,.145,.37,.14,s*.32,-s*.18);
    part(head,gem,trim,s*.74,.78,.44,.92,.27,1,0,0,s*.32);
    for(let k=0;k<4;k++)part(head,spike,white,s*.57,-.19,.51+k*.36,.23,.39,.26,Math.PI);
    if([2,5,7].includes(id)){
      part(head,gem,shade,s*.79,.89,-.39,1.65,1.73,.57,-.34,0,-s*.42);
      part(head,spike,white,s*.78,1.18,.73,.46,1.68,.48,.85);
    } else {
      part(head,spike,trim,s*.69,1,-.09,.64,id===1?2.25:1.26,.7,-.77,0,-s*.3);
    }
  }
  part(head,gem,paint,0,.42,.18,2.07,1.67,1.87);
  part(head,gem,bright,0,.22,1.12,1.52,.87,1.94);
  part(head,cube,shade,0,.04,1.26,1.37,.26,1.58);
  for(const s of [-1,1])part(head,gem,ink,s*.34,.36,1.91,.22,.16,.26);
  part(head,spike,gold,0,.87,1.23,.42,[2,5,7].includes(id)?1.38:.62,.48,.58);
  if(id===3 || id===6)for(let i=0;i<4;i++)
    part(head,gem,trim,0,1.13,.62-.36*i,.32,1+i*.31,.61,-.3);
  const jaw=joint(head,0,-.25,.04);
  part(jaw,gem,ink,0,-.09,.99,1.31,.43,2.06);
  part(jaw,cube,paint,0,-.21,1.08,1.29,.21,1.65);
  for(let i=-2;i<=2;i++)part(head,spike,white,i*.24,-.2,1.99,.22,.33,.22,Math.PI);
  const shadow=part(root,drum,0x687792,0,.015,0,4.74,.02,5.43);
  return (time,k,boarded,air)=>{
    shadow.visible=air===0;
    jets.forEach((jet,i)=>{
      jet.visible=air>0 && k<.72;
      const plume=(1-ease(k,.3,.72))*(1.7+.4*Math.sin(time*41+i)+1.5*Math.sin(Math.PI*air));
      jet.scale.y=plume*(i%2 ? .74 : 1);
      jet.position.y=-.6-jet.scale.y*.5;
    });
    const open=ease(time,.06,.6)*(1-ease(time,1.28,1.76));
    hatch.forEach((lid,i)=>lid.rotation.z=(i?1:-1)*(.23-1.72*open));
    jaw.rotation.x=.11+.48*Math.sin(Math.PI*ease(time,1.45,2.39))+.37*Math.sin(Math.PI*air);
    head.rotation.x=-.22*Math.sin(Math.PI*ease(time,1.36,2.55))+.19*k;
    tail.rotation.y=.22*Math.sin(time*4)*(1-k);
    tail.rotation.x=k*1.61;
    hull.scale.setScalar(1-.85*k);
    tail.scale.setScalar(1-.94*k);
    for(let i=0;i<2;i++){
      const s=i?1:-1, track=treads[i],gun=guns[i];
      track.position.set(s*(1.57+1.2*Math.sin(k*Math.PI)-.81*k),.64-k*1.66,-k*.6);
      track.rotation.x=k*Math.PI/2;
      track.scale.setScalar(1-.64*k);
      gun.rotation.x=-1.26*k-.33*boarded;
      gun.position.x=s*(1.62-.94*k);
      gun.scale.setScalar(1-.78*k);
    }
    head.position.set(0,1.84-2.61*k,1.43-.74*k);
    head.scale.setScalar(1-.53*k);
    root.scale.setScalar(1-k*(u.tool ? .48 : .28));
  };
}

const reveal=7.85;
const duration=16;
const slots=[1,0,3,5,6,2,4,7];
const pad=V(),seat=V(),eye=V(),aim=V();

class Film extends Arena {
  constructor(view){
    super(view);
    this.state=new Brawl().snapshot();
    for(const u of this.pilots){
      u.animateTank=saurian(u);
      u.tank=u.travel.children.at(-1);
    }
  }

  pose(state,title,focus){
    super.pose(state,title,focus);
    const t=this.timecode;
    this.core.frame.scale.setScalar(Math.max(.001,ease(t,5.66,6.78)));
    for(const u of this.pilots){
      const slot=slots[u.station], row=slot>>2;
      const x=((slot%4)-1.5)*7.4;
      const y=ground(x);
      const age=t-(slot===1?0:1.97+.12*(slot%4)+row*.22);
      const jump=clamp((age-.45)/1.1);
      const landed=ease(age,1.48,1.93);
      const air=ease(t,4.16+.07*(slot%4),6.08);
      const k=ease(t,5.61+.09*(slot%4),7.55);
      const yaw=.32*(1-air)+.39*Math.sin(Math.PI*air);
      const {travel,frame,rider,tank}=u;
      seat.copy(rider.position);
      if(t<reveal){
        pad.set(x,y,2-8*row);
        travel.position.lerp(pad,1-air);
        travel.position.y+=Math.sin(air*Math.PI)*(u.forearm ? .3 : row ? 2 : 1.1);
        travel.rotation.y+=yaw;
        travel.rotation.x-=.48*Math.sin(Math.PI*air);
        frame.scale.multiplyScalar(Math.max(.001,k));
        frame.visible=k>0;
        // Rotate both forelimbs in from their stowed transport angle.
        if(u.forearm) u.forearm.rotation.x-=1.55*(1-k);
        if(u.end) u.end.rotation.x-=1.4*(1-k);
        if(u.fins)u.fins.forEach((fin,i)=>fin.rotation[u.blade?'z':'y']=(i?1:-1)*1.48*(1-k));
        if(u.blade)u.blade.scale.y=Math.max(.001,k);
        if(t<6.4){
          const leap=Math.sin(Math.PI*jump);
          rider.position.set(-3.25*(1-jump),1.98+1.65*jump+3.58*leap-.12*landed,2.6-3.05*jump);
          rider.rotation.set(-.32*leap,1.48*leap,0);
          rider.position.lerp(seat,ease(t,5.75,6.4));
          this.show.fold(u,Math.max(0,age),.24*leap+.32*landed);
          u.jets.forEach(({m})=>m.visible=leap>.15);
          u.locked=false;
        } else {
          this.show.fold(u,t,1);
          u.jets.forEach(({m})=>m.visible=false);

        }
      }
      tank.position.copy(seat).multiplyScalar(k);
      tank.rotation.z=u.blade ? rider.rotation.z*k : 0;
      u.animateTank(age,k,landed,air);
    }
  }

  at(t){
    this.timecode=t;
    const {camera,scene,renderer,ps1,state}=this;
    if(t>=reveal){
      state.link=Math.min(13.24,t-2.5);
      this.draw(state);
      return;
    }
    const soundTime=Math.max(0,t-2.5);
    this.sound.link(this.lastLink,soundTime);
    this.lastLink=soundTime;
    state.link=5.35;
    this.pose(state,false,this.pilots[0]);
    this.lights(0);

    this.shadows(this.show.rig,0,state);
    // Tight on the first leap, then crane across the other seven.
    if(t<2.35){
      const f=ease(t,.07,2.25);
      const leap=Math.sin(Math.PI*clamp((t-.45)/1.1));
      aim.set(-5.35+1.65*f,1.6+2.36*leap+.7*f,3.13);
      eye.set(-10.5+3.5*f,2.46+2.34*leap+2.1*f,11.75);
      camera.fov=46;
    }else{
      const crane=ease(t,2.35,4.74);
      const pan=ease(t,4.1,5.97);
      aim.set(0,mix(2.65,11.97,pan),mix(-.8,0,pan));
      eye.set(11*(1-crane),mix(6.1+6.6*crane,11.095,pan),mix(14.6+12.4*crane,29.19,pan));
      camera.fov=52;
      if(t>=5.45){
        const lead=this.pilots.find(u=>u.station===0);
        const fold=ease(t,5.65,7.5), pull=ease(t,6.74,reveal);
        const point=lead.travel.position;
        aim.lerp(pad.set(point.x,point.y+1.52-4.85*fold,point.z),1-pull);
        eye.lerp(pad.set(point.x-6.25+9*fold,point.y+2.7-5*fold,point.z+8.6+4.3*fold),1-pull);
      }
    }
    camera.position.copy(eye);
    camera.lookAt(aim);
    camera.updateProjectionMatrix();
    const crest=t>=5.45 && t<7.58 ? .28+4.12*clamp((t-5.45)/2.13) : 0;
    this.crown(crest,camera,aim,eye.distanceTo(aim),this.pilots.find(u=>u.station===0),this.pilots);
    const flare=.18*Math.exp(-13*Math.abs(t-2.35))+.2*Math.exp(-11*Math.abs(t-6.42))+.21*Math.exp(-16*Math.abs(t-5.45));
    ps1.setFlash(flare,flare*.79,flare*.45);
    ps1.begin();
    renderer.render(scene,camera);
    ps1.end();
  }
}

export function playFilm(view){
  const film=new Film(view);
  let start;
  view.renderer.setAnimationLoop(now=>{
    start??=now;
    const t=Math.min(duration,(now-start)/1000);
    film.at(t);
    if(t===duration)view.renderer.setAnimationLoop(null);
  });
}
