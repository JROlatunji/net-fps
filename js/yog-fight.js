// Host simulation for the optional grounded boss prototype.
import {Recovery} from './recovery.js';
import {Vec2} from 'planck';
import {heading,shieldOffset,shieldHeight} from './limbs.js';

// Each hit has its own windup, angle and contact duration. The last column
// describes the eye position and blade approach relative to the landing lane.
export const patterns=[
  {name:'Fork lash',move:'lash',hits:[[1,3.6,.16]],eye:[13.3,11.7,.22,heading(-13),heading(13)]},
  {name:'Mustard volley',move:'spit',hits:[[-1,3.6,.1],[-1,.75,.1],[-1,.75,.1]],eye:[11,8.4,.22,heading(-46),heading(13)]},
  {name:'Thousand eyes',move:'stare',hits:[[0,3.3,1.6]],eye:[9,12.8,.85,heading(-46),heading(49)]},
  {name:'Devouring bite',move:'bite',hits:[[0,2.85,.55]],eye:[13.2,10,-.41,heading(9),heading(-23)]},
  {name:'Twin roar',move:'roar',hits:[[1,3.7,.24],[-1,4.8,.24]],eye:[12,13.8,-.41,heading(37),heading(-23)]}
];

// Wrist offsets relative to the torso (horizontal) and arena (vertical).
// Each entry also specifies the bot arm input and the marked point on Yog.
const guards=[
  [[6.2,16.5,heading(37),17]],
  [[5.4,7.1,heading(-46),10]],
  [[7.4,10.5,heading(-13),16]],
  [[7.6,13.2,heading(9),6]],
  [[6.2,16.5,heading(37),12],[5.4,7.1,heading(-46),14]]
];
const pose=s=>guards[s.index][s.beat]??guards[s.index][0];
export const runeRadius=1.15;

function guard(s,sim){
  const [dx,hy,,ry]=pose(s);
  s.hx=s.origin+dx;s.hy=hy;
  s.rx=s.origin+21;s.ry=ry;
  const hand=sim.parts[6].getPosition(),body=sim.parts[16];
  s.braced=Math.hypot(hand.x-s.hx,hand.y-s.hy)<1.45;
  const source=Vec2(s.x,s.y);
  const ray=Vec2(s.tx-s.x,s.ty-s.y);
  const local=body.getLocalPoint(source),d=body.getLocalVector(ray);
  const k=d.x<-.001?(shieldOffset-local.x)/d.x:-1;
  const contact=k>=0 && k<=1 && Math.abs(local.y+k*d.y)<=shieldHeight/2;
  s.gx=contact?s.x+k*ray.x:s.hx+shieldOffset;
  s.gy=contact?s.y+k*ray.y:s.hy;
  s.aligned=s.braced && contact && (s.index!==3 || s.gx-s.tx>9.3);
  // Mirror the incident ray about the actual physics body's face normal.
  const outgoing=2*body.getAngle()-Math.atan2(-ray.y,-ray.x);
  const x=s.rx-s.gx,y=s.ry-s.gy;
  const distance=Math.hypot(x,y);
  s.ex=s.gx+distance*Math.cos(outgoing);
  s.ey=s.gy+distance*Math.sin(outgoing);
  const error=Math.atan2(y,x)-outgoing;
  s.trim=Math.atan2(Math.sin(error),Math.cos(error))/2;
  s.aim=heading((s.trim+body.getAngle())*180/Math.PI);
  s.locked=s.aligned && Math.hypot(s.ex-s.rx,s.ey-s.ry)<=runeRadius;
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
  assist(inputs,occupied,sim){
    const s=this.state;
    if(s.phase==='ready' && inputs.some((k,i)=>k && occupied&(1<<i)))this.change('wind');
    const set=(seat,k)=>{if(!(occupied&(1<<seat)))inputs[seat]=k;};
    if(sim && occupied!==255 && (sim.down || this.recovery) && !['won','lost'].includes(s.phase)){
      this.recovery??=new Recovery();
      s.recovery=this.recovery.drive(sim,occupied,set);
      if(s.recovery)return;
    }
    this.recovery=null;
    s.recovery=null;
    if(s.down)return;
    const pattern=patterns[s.index];
    if(s.phase==='wind'||s.phase==='strike'){
      set(5,pose(s)[2]);
      set(2,s.aim??heading(0));
    }
    if(s.phase==='open' && s.inReach){
      set(0,pattern.eye[3]);
      set(1,pattern.eye[4]);
    }
  }
  update(sim){
    const s=this.state;
    // Shift the coordinate origin between exchanges, keeping the next
    // foothold inside the finite practice floor after long advances.
    if(['reel','miss','hurt','deflect'].includes(s.phase) && Math.abs(sim.torso.getPosition().x)>48){
      const delta=sim.torso.getPosition().x>0?40:-40;
      for(const body of sim.parts){
        const p=body.getPosition();
        body.setPosition(Vec2(p.x-delta,p.y));
      }
      sim.strikes=[null,null];
      for(const key of ['origin','lane','cx','tx','gx','x'])if(Number.isFinite(s[key]))s[key]-=delta;
    }
    s.down=sim.down;
    s.time=sim.t;
    s.age=s.time-(this.since??0);
    const {x,y}=sim.torso.getPosition();
    const pattern=patterns[s.index];
    const [dir,wind,duration]=pattern.hits[s.beat];
    s.dir=dir;
    if(['ready','wind','strike'].includes(s.phase)){
      if(s.phase!=='strike'){
        s.origin=x;
        s.tx=x;s.ty=11+(dir>0 ? .6 : dir<0 ? (s.index===4 ? -1.2 : -.3) : pattern.move==='bite' ? .8 : 0);
        s.x=x+17;
        s.y=dir>0?21:dir<0?2:s.ty;
        if(s.phase==='wind' && s.age>=wind){
          this.change('strike');
          this.cover=0;
          this.reflected=0;
          this.samples=0;
        }
      }
      guard(s,sim);
      if(s.phase==='strike'){
        this.samples++;
        if(s.aligned)this.cover++;
        if(s.locked)this.reflected++;
        if(s.age>=duration){
          if(this.cover/this.samples<.7){
            sim.torso.applyLinearImpulse(Vec2(-104,-dir*42),Vec2(x+1,y),true);
            s.hull--;
            this.change(s.hull?'hurt':'lost');
          }else if(this.reflected/this.samples<.7){
            this.change('deflect');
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
            s.ready=false;s.inReach=false;
            s.distance=4.5;
            this.change('open');
          }
        }
      }
    }else if(s.phase==='open'){
      const feet=sim.footContacts();
      const planted=[9,12].some((i,n)=>feet[n] && sim.parts[i].getPosition().x>s.origin+1.8);
      s.distance=s.lane-x;
      s.inReach=Math.abs(x-s.lane)<2.55;
      s.ready=planted && s.inReach;
      if(s.ready && s.age>1 && preciseHit(sim.parts[14],s)){
        s.broken|=1<<s.index;
        this.change(s.broken===31?'won':'reel');
      }else if(s.age>14)this.change('miss');
    }else if(['hurt','miss','reel','deflect'].includes(s.phase) && s.age>2.25){
      do{s.index=(s.index+1)%patterns.length;}while(s.broken&(1<<s.index));
      s.beat=0;
      this.change('wind');
      this.update(sim);
    }
  }
}
