// Host simulation for the optional grounded boss prototype.
import {warnings,impact} from './yog-attacks.js';
import {Vec2} from 'planck';
import {heading,shieldOffset,shieldHeight} from './limbs.js';

// Five damage windows, independent of attack order. Each entry gives the
// exposed eye offset, pitch and the arm and blade headings for vacant seats.
export const eyes=[
  [13.3,11.7,.22,heading(-13),heading(13)],
  [11,8.4,.22,heading(-46),heading(13)],
  [9,12.8,.85,heading(-46),heading(49)],
  [13.2,10,-.41,heading(9),heading(-23)],
  [12,13.8,-.41,heading(37),heading(-23)]
];
const rotation=Object.keys(warnings);
export const runeRadius=1.15;

function guard(s,sim){
  s.hx=s.origin+7.6;s.hy=12.2;
  s.rx=s.origin+22;s.ry=10;
  const hand=sim.parts[6].getPosition(),body=sim.parts[16];
  s.braced=Math.hypot(hand.x-s.hx,hand.y-s.hy)<1.45;
  const source=Vec2(s.x,s.y);
  const ray=Vec2(s.tx-s.x,s.ty-s.y);
  const local=body.getLocalPoint(source),d=body.getLocalVector(ray);
  const k=d.x<-.001?(shieldOffset-local.x)/d.x:-1;
  const contact=k>=0 && k<=1 && Math.abs(local.y+k*d.y)<=shieldHeight/2;
  s.gx=contact?s.x+k*ray.x:s.hx+shieldOffset;
  s.gy=contact?s.y+k*ray.y:s.hy;
  s.aligned=s.braced && contact && s.guarding;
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
    this.state={boss:true,phase:'ready',index:0,round:0,age:0,hull:6,broken:0,time:0};
  }
  change(phase){
    this.state.phase=phase;
    this.state.stride=0;
    this.since=this.state.time;
    this.state.age=0;
  }
  startAttack(){
    const s=this.state;
    this.change('wind');
    s.special=rotation[s.round++%rotation.length];
    s.left=warnings[s.special];
    s.mark=s.origin;
    s.legCrew=false;
    s.jumpVotes=0;
    s.queued=s.jumped=s.guarding=s.aligned=s.locked=false;
    s.success=null;
    s.aim=heading(0);
    s.x=s.origin+17;s.y=15;s.tx=s.origin;s.ty=10.7;
  }
  assist(inputs,occupied){
    const s=this.state;
    if(s.phase==='ready' && inputs.some((k,i)=>k && occupied&(1<<i)))this.startAttack();
    if(s.down || s.recovery){s.guarding=false;return;}
    const set=(seat,k)=>{if(!(occupied&(1<<seat)))inputs[seat]=k;};
    if(s.special==='beam'){
      set(5,heading(0));
      set(2,s.aim);
      s.guarding=inputs[2]>=16;
    }
    if(s.phase==='open' && s.inReach){
      set(0,eyes[s.index][3]);
      set(1,eyes[s.index][4]);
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
    s.down=sim.down;
    s.recovery=sim.recovery?.phase;
    s.time=sim.t;
    s.age=s.time-(this.since??0);
    const {x}=sim.torso.getPosition();
    s.position=x;
    if(s.phase==='ready'){
      s.origin=x;s.tx=x;s.ty=11;
    }else if(s.phase==='wind'){
      s.left=warnings[s.special]-s.age;
      if(s.special==='beam')guard(s,sim);
      if(s.left<=0){
        s.left=0;
        s.success=impact(s,sim);
        if(!s.success)s.hull--;
        this.change('strike');
      }
    }else if(s.phase==='strike' && s.age>=.85){
      s.special=null;
      if(!s.success)this.change(s.hull?'hurt':'lost');
      else{
        s.origin=x;
        s.lane=x+4.5;
        const [dx,cy,angle]=eyes[s.index];
        s.cx=s.lane+dx;s.cy=cy;s.angle=angle;
        s.ready=s.inReach=false;
        s.distance=4.5;
        this.change('open');
      }
    }else if(s.phase==='open'){
      const feet=sim.footContacts();
      const planted=[9,12].some((i,n)=>feet[n] && sim.parts[i].getPosition().x>s.origin+1.8);
      s.distance=s.lane-x;
      s.inReach=Math.abs(x-s.lane)<2.55;
      s.ready=planted && s.inReach;
      if(s.ready && s.age>1 && preciseHit(sim.parts[14],s)){
        s.broken|=1<<s.index;
        this.change(s.broken===(1<<eyes.length)-1?'won':'reel');
      }else if(s.age>14)this.change('miss');
    }else if(['hurt','miss','reel'].includes(s.phase) && s.age>2.25 && ((!s.down && !s.recovery) || s.age>=12)){
      if(s.phase==='reel')s.index++;
      s.origin=x;
      this.startAttack();
      this.update(sim);
    }
  }
}
