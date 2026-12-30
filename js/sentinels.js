// Practice opponents live in the host's vertical physics plane. All hit
// tests use solved weapon poses, never the input that requested a pose.
import {Vec2} from 'planck';
import {ground} from './hills.js';
import {shieldHeight,shieldOffset} from './limbs.js';

export function guards(shield,bolt,velocity){
  const q=shield.getLocalPoint(bolt);
  const normal=shield.getWorldVector(Vec2(1,0));
  return Math.abs(q.x-shieldOffset)<.94 && Math.abs(q.y)<shieldHeight/2+.25 &&
    Vec2.dot(normal,velocity)<-.93*velocity.length();
}
// Intersect the warning ray with the moving front plane of the shield.
function aligned(shield,s){
  const ray=Vec2(s.tx-s.x,s.ty-s.y);
  const start=Vec2(s.x,s.y);
  const dx=shield.getLocalVector(ray).x;
  if(dx>=0)return false;
  const k=(shieldOffset-shield.getLocalPoint(start).x)/dx;
  return k>=0 && k<=1 && guards(shield,Vec2.add(start,Vec2.mul(k,ray)),ray);
}

export function cuts(sword,core,high){
  const q=sword.getLocalPoint(core);
  const angle=sword.getAngle();
  return q.x>2 && q.x<7.9 && Math.abs(q.y)<1.15 &&
    Math.cos(angle-(high ? .75 : -.14))>.93;
}

export class Sentinels {
  constructor(){
    this.state={phase:'wait',high:true,age:0,kills:0,hits:0};
  }
  assist(inputs,occupied){
    const s=this.state;
    if(s.phase==='wait'){
      if(!inputs.some((v,i)=>v && (occupied & (1<<i))))return;
      this.change('aim');
    }
    const bot=(i,value)=>{if(!(occupied & (1<<i)))inputs[i]=value;};
    if(s.phase==='aim'||s.phase==='fire'){
      bot(5,s.high?10:0);
      bot(2,s.high?10:9);
    }else if(s.phase==='open'){
      bot(0,s.high?8:2);
      bot(1,s.high?8:9);
    }
    // When the leg crew holds all human seats they must close the gap.
    this.advance=!(occupied & 0b100111);
  }
  change(phase){
    const s=this.state;
    s.phase=phase;
    s.age=0;
    this.since=null;
  }
  update(sim){
    const s=this.state;
    const {x,y}=sim.torso.getPosition();
    const sign=s.high?1:-1;
    const base=ground(x);
    this.since??=sim.t;
    s.age=sim.t-this.since;
    if(s.phase==='wait'||s.phase==='aim'){
      s.x=x+15;
      s.y=s.high?base+20:Math.max(ground(s.x)+1.7,base+2);
      s.tx=x;
      s.ty=y+(s.high ? .6 : -.3);
      s.aligned=aligned(sim.parts[16],s);
      if(s.phase==='aim' && s.age>=3.6){
        s.bx=s.x;s.by=s.y;
        this.velocity=Vec2(s.tx-s.x,s.ty-s.y);
        this.velocity.mul(12/this.velocity.length());
        this.change('fire');
      }
    }else if(s.phase==='fire'){
      const pos=Vec2(s.x+s.age*this.velocity.x,s.y+s.age*this.velocity.y);
      s.bx=pos.x;
      s.by=pos.y;
      if(guards(sim.parts[16],pos,this.velocity)){
        this.change('return');
      }else if(Math.hypot(pos.x-x,pos.y-y)<2.7){
        sim.torso.applyLinearImpulse(Vec2(-85,-sign*32),pos,true);
        s.hits++;
        this.change('hit');
      }else if(pos.x<s.tx-3)this.change('miss');
    }else if(s.phase==='return'){
      if(s.age>.55){
        s.fromX=s.x;s.fromY=s.y;
        s.tx=x+(s.high?8:12)+(this.advance?4.8:0);
        s.ty=Math.max(ground(s.tx)+1.4,base+(s.high?12.3:6.4));
        this.change('open');
      }
    }else if(s.phase==='open'){
      const k=Math.min(1,s.age/1.1);
      const u=k*k*(3-2*k);
      s.x=s.fromX+(s.tx-s.fromX)*u;
      s.y=s.fromY+(s.ty-s.fromY)*u;
      if(k===1 && cuts(sim.parts[14],Vec2(s.x,s.y),s.high)){
        s.kills++;
        this.change('break');
      }else if(s.age>6)this.change('miss');
    }else if(s.age>1.3){
      s.high=!s.high;
      this.change('aim');
      this.update(sim);
    }
  }
}
