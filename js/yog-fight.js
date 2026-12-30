// Host simulation for the optional grounded boss prototype.
import {Vec2} from 'planck';
import {shieldOffset,shieldHeight} from './limbs.js';

// Each hit has its own windup, angle and contact duration. The last column
// describes the eye position and blade approach relative to the landing lane.
export const patterns=[
  {name:'Fork lash',move:'lash',hits:[[1,3.6,.16]],eye:[8,12.1,.75,8,8]},
  {name:'Mustard volley',move:'spit',hits:[[-1,3.6,.1],[-1,.75,.1],[-1,.75,.1]],eye:[12,6.5,-.14,2,9]},
  {name:'Thousand eyes',move:'stare',hits:[[0,3.3,1.6]],eye:[10.1,13,.94,2,8]},
  {name:'Devouring bite',move:'bite',hits:[[0,2.85,.55]],eye:[10.6,8.7,.42,6,8]},
  {name:'Twin roar',move:'roar',hits:[[1,3.7,.24],[-1,3.6,.24]],eye:[8.2,12.3,.75,8,8]}
];

function guard(s,body){
  const source=Vec2(s.x,s.y);
  const ray=Vec2(s.tx-s.x,s.ty-s.y);
  const local=body.getLocalPoint(source);
  const d=body.getLocalVector(ray);
  if(d.x>-.92*ray.length())return false;
  const k=(shieldOffset-local.x)/d.x;
  if(k<0||k>1||Math.abs(local.y+k*d.y)>shieldHeight/2+.15)return false;
  s.gx=s.x+k*ray.x;
  s.gy=s.y+k*ray.y;
  return s.index!==3 || s.gx-s.tx>7.4;
}
export function preciseHit(blade,s){
  const tip=blade.getLocalPoint(Vec2(s.cx,s.cy));
  return Math.cos(blade.getAngle()-s.angle)>Math.cos(.29) &&
    tip.x>=4.6 && tip.x<=7.75 && Math.abs(tip.y)<.83;
}

export class YogFight{
  constructor(){
    this.state={boss:true,phase:'ready',index:0,beat:0,age:0,hull:6,broken:0,time:0};
  }
  change(phase){
    this.state.phase=phase;
    this.since=this.state.time;
    this.state.age=0;
  }
  assist(inputs,occupied){
    const s=this.state;
    if(s.phase==='ready' && inputs.some((k,i)=>k && occupied&(1<<i)))this.change('wind');
    const set=(seat,k)=>{if(!(occupied&(1<<seat)))inputs[seat]=k;};
    const pattern=patterns[s.index];
    if(s.phase==='wind'||s.phase==='strike'){
      const [dir]=pattern.hits[s.beat];
      set(5,dir>0?10:dir<0?0:8);
      set(2,dir>0?10:dir<0?9:8);
    }
    if(s.phase==='open' && s.ready){
      set(0,pattern.eye[3]);
      set(1,pattern.eye[4]);
    }
  }
  update(sim){
    const s=this.state;
    // Shift the coordinate origin between exchanges, keeping the next
    // foothold inside the finite practice floor after long advances.
    if(['reel','miss','hurt'].includes(s.phase) && Math.abs(sim.torso.getPosition().x)>48){
      const delta=sim.torso.getPosition().x>0?40:-40;
      for(const body of sim.parts){
        const p=body.getPosition();
        body.setPosition(Vec2(p.x-delta,p.y));
      }
      sim.strikes=[null,null];
      for(const key of ['origin','lane','cx','tx','gx','x'])if(Number.isFinite(s[key]))s[key]-=delta;
    }
    s.time=sim.t;
    s.age=s.time-(this.since??0);
    const {x,y}=sim.torso.getPosition();
    const pattern=patterns[s.index];
    const [dir,wind,duration]=pattern.hits[s.beat];
    s.dir=dir;
    if(['ready','wind','strike'].includes(s.phase)){
      if(s.phase!=='strike'){
        s.origin=x;
        s.tx=x;s.ty=11+(dir>0 ? .6 : dir<0 ? -.3 : pattern.move==='bite'?-1.7:0);
        s.x=x+17;
        s.y=dir>0?21:dir<0?2:s.ty;
        if(s.phase==='wind' && s.age>=wind){
          this.change('strike');
          this.cover=0;
          this.samples=0;
        }
      }
      s.aligned=guard(s,sim.parts[16]);
      if(s.phase==='strike'){
        this.samples++;
        if(s.aligned)this.cover++;
        if(s.age>=duration){
          if(this.cover/this.samples<.7){
            sim.torso.applyLinearImpulse(Vec2(-104,-dir*42),Vec2(x+1,y),true);
            s.hull--;
            this.change(s.hull?'hurt':'lost');
          }else if(s.beat+1<pattern.hits.length){
            s.beat++;
            this.change('wind');
          }else{
            // Freeze a world-space target. Neither leaning nor extending
            // the sword can substitute for moving the feet into range.
            s.origin=x;
            s.lane=x+4.5;
            const [dx,cy,angle]=pattern.eye;
            s.cx=s.lane+dx;s.cy=cy;s.angle=angle;
            s.ready=false;
            s.distance=4.5;
            this.change('open');
          }
        }
      }
    }else if(s.phase==='open'){
      const feet=sim.footContacts();
      const planted=[9,12].some((i,n)=>feet[n] && sim.parts[i].getPosition().x>s.origin+1.8);
      s.distance=s.lane-x;
      s.ready=planted && Math.abs(x-s.lane)<2.55;
      if(s.ready && s.age>1 && preciseHit(sim.parts[14],s)){
        s.broken|=1<<s.index;
        this.change(s.broken===31?'won':'reel');
      }else if(s.age>14)this.change('miss');
    }else if(['hurt','miss','reel'].includes(s.phase) && s.age>2.25){
      do{s.index=(s.index+1)%patterns.length;}while(s.broken&(1<<s.index));
      s.beat=0;
      this.change('wind');
      this.update(sim);
    }
  }
}
