// Metres, seconds and radians in the vertical plane of the practice arena.
// Only the host runs Box2D. Positive angles swing a hanging segment forward.
import { World, Vec2, Box, Circle, Chain, RevoluteJoint, PrismaticJoint } from 'planck';
import { armSpan, axis, chains, legSpan, shieldHeight, shieldOffset, shieldPitch, standingHeight } from './limbs.js';

import { ground, LIMIT, profile } from './hills.js';

export const STEP = 1/90;
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
// Existing arm input masks for rest, reach, low, center and high.
const shoulderAngles={0:.55,2:1.72,4:.77,8:1.34,10:2.22};
const pos = b => [b.getPosition().x,b.getPosition().y,b.getAngle()];
export class Brawl {
  constructor(flat=false) {
    this.straightArms=flat;
    this.guardPitch=0;
    this.floorHeight=flat ? ()=>0 : ground;
    const world = this.world = new World(Vec2(0,-10));
    const floor=world.createBody();
    floor.createFixture(Chain(profile.map((y,i)=>Vec2(i-LIMIT,flat?0:y)).reverse()),{friction:1.45});
    for (const x of [-LIMIT-1,LIMIT+1]) floor.createFixture(Box(1,25,Vec2(x,20),0));
    this.t=0;
    this.down=0;
    this.spawn(0);
    // Only sharp impulses make a footfall. Keep the most recent strike
    // per boot so a guest can miss a packet without missing the landing.
    world.on('post-solve',(contact,impulse)=>{
      const a=contact.getFixtureA().getBody();
      const boot=a===floor ? contact.getFixtureB().getBody() : a;
      if (boot.getUserData()!=='boot') return;
      const foot=boot===this.parts[9] ? 0 : 1;
      const force=impulse.normalImpulses.reduce((sum,v)=>sum+v,0);
      if (force<24 || this.t-(this.strikes[foot]?.t ?? -1)<.46) return;
      const point=contact.getWorldManifold(null).points[0];
      this.strikes[foot]={t:this.t,x:point.x,power:clamp((force-12)/56,.22,1)};
    });
  }

  spawn(x) {
    for (const body of this.parts ?? []) this.world.destroyBody(body);
    this.strikes=[null,null];
    this.parts=[];
    this.motors=[];
    this.grips=[];
    // A body's origin is its upper socket, not its centre of mass.
    const part=(name,at,w,h,cx,cy,density,friction=0.48) => {
      const b=this.world.createDynamicBody({position:at,angularDamping:0.48,linearDamping:0.08,userData:name});
      b.createFixture(Box(w/2,h/2,Vec2(cx,cy),0),{density,friction,filterGroupIndex:-1});
      this.parts.push(b);
      return b;
    };
    const hinge=(a,b,low,high,torque) => {
      const j=this.world.createJoint(new RevoluteJoint({
        enableLimit:true, lowerAngle:low, upperAngle:high,
        enableMotor:true, maxMotorTorque:torque
      },a,b,b.getPosition()));
      this.motors.push({j,torque});
    };
    const y=this.floorHeight(x)+standingHeight;
    const torso=this.torso=part('body',Vec2(x,y),2.65,5.2,0,0.23,1.65);
    torso.createFixture(Circle(Vec2(0,3.25),1.08),{density:0.85,filterGroupIndex:-1});
    for (let i=0;i<4;i++) {
      const arm=i<2, side=i%2 ? 1 : -1;
      const base=Vec2(x+side*(arm ? 0.42 : 0.36),y+(arm ? 1.01 : -2.14));
      const [a,b]=arm ? armSpan : legSpan;
      // Hollow extensions keep segment mass close to the original weight.
      const upper=part(arm?'arm':'thigh',base,1.22,a,0,-a/2,(arm?1.63:3.21)/a);
      const lower=part(arm?'forearm':'shin',Vec2(base.x,base.y-a),1.5,b,0,-b/2,(arm?1.98:2.95)/b);
      const end=part(arm?'fist':'boot',Vec2(base.x,base.y-a-b),arm?1.68:3.25,arm?1.4:1.12,arm?0:0.46,arm?-0.65:-0.75,1.1,arm?0.45:2.2);
      const locked=i<2 && this.straightArms;
      // Fully extended gear has a longer lever arm at the shoulder.
      hinge(torso,upper,arm?-1.3:-1,arm?2.7:1.24,locked?1250:arm?690:2600);
      if(locked)hinge(upper,lower,0,0,450);
      else hinge(upper,lower,arm?-0.06:-1.91,arm?2.19:0.04,arm?450:1800);
      hinge(lower,end,-0.85,0.85,arm?130:715);
    }
    // A pivot in the palm and a sliding shaft give each equipment pilot
    // two independent movements. Both transmit ground reactions to the arm.
    for (let i=0;i<2;i++) {
      const hand=this.parts[3+i*3];
      const pivot=hand.getWorldPoint(Vec2(0,-.67));
      const socket=part('grip',pivot,1.5,.32,0,0,.42);
      if (i===0 && !this.straightArms) hinge(hand,socket,-1.55,1.65,155);
      else hinge(hand,socket,-4.9,3,i===0?650:210);
      const gear=i===0 ? part('sword',pivot,5.88,.58,4.27,0,.105) :
        part('shield',pivot,.85,shieldHeight,shieldOffset,0,.1);
      if (i===0) gear.createFixture(Box(.35,1.25,Vec2(1.32,0),0),
        {density:.12,friction:.5,filterGroupIndex:-1});
      const slide=this.world.createJoint(new PrismaticJoint({
        enableLimit:true, lowerTranslation:-.42, upperTranslation:1.48,
        enableMotor:true, maxMotorForce:195,
      },socket,gear,pivot,Vec2(1,0)));
      this.grips.push(slide);
    }
  }

  drive(inputs) {
    const trunk=this.torso;
    // A limited reaction wheel resists tipping. No translation or gait
    // controller: the only purchase on the floor is contact friction.
    const a=trunk.getAngle();
    if (!this.down) trunk.applyTorque(clamp(-4000*a-1960*trunk.getAngularVelocity(),-1930,1930),true);
    for (let i=0;i<4;i++) {
      const [upper,lower]=chains[i];
      const x=axis(inputs[upper]);
      const y=i<2 ? axis(inputs[upper],2) : axis(inputs[lower]);
      const z=axis(inputs[lower],2);
      // Both boss arms swing from the shoulder with locked elbows.
      const goals=i<2 && this.straightArms ?
        [shoulderAngles[inputs[upper]]??shoulderAngles[0],0,0] : i<2 ?
        [(i===0 ? -.55 : .15)+1.08*x,(i===0 ? .6 : .86)+(y<0 ? .65 : 1.01)*y,-.13*y] :
        [0.12+0.71*x,-0.23+(y<0?1.14:0.23)*y,0.11+0.69*z];
      if (i<2) {
        goals[1]=clamp(goals[1],0,2.06);
        const {j,torque}=this.motors[12+i];
        const pitch=axis(inputs[lower]);
        // In boss mode each equipment pilot aims independently of the shoulder.
        // Counter-rotate the wrist with finite torque so it can still
        // be pushed off target by a hard landing or a fast arm swing.
        // In the boss fight, release the stick to hold the chosen pitch.
        const aim=i===1 && this.enemy?.state.boss;
        if(aim)this.guardPitch=clamp(this.guardPitch+pitch*.5*STEP,-.85,.85);
        const relativeSword=i===0 && !this.straightArms;
        const target=i===0 ? .22+.63*pitch : aim?this.guardPitch:shieldPitch(pitch,z);
        const angle=relativeSword ? -.22+1.02*pitch : target-j.getBodyA().getAngle();
        j.setMaxMotorTorque(this.down ? 0 : torque);
        const limit=i===0 ? 3.3 : 5;
        const speed=relativeSword ? 6*(angle-j.getJointAngle()) :
          9*(angle-j.getJointAngle())-j.getBodyA().getAngularVelocity();
        j.setMotorSpeed(clamp(speed,-limit,limit));
        const slide=this.grips[i];
        slide.setMaxMotorForce(this.down ? 0 : 195);
        const reach=z>0 ? 1.45 : z<0 ? -.4 : 0;
        slide.setMotorSpeed(clamp(7*(reach-slide.getJointTranslation()),-3.6,3.6));
      }
      for (let k=0;k<3;k++) {
        const {j,torque}=this.motors[3*i+k];
        // A toe-down extension drives this knee harder. There is no check
        // for the other pilot, ground contact or a particular arena.
        const extend=i>=2 && k===1 && y>0 && z<0;
        j.setMaxMotorTorque(this.down ? 0 : extend ? 8500 : torque);
        const max=i<2 ? 3.2 : extend ? 8 : 2.4;
        j.setMotorSpeed(clamp((extend?16:6.4)*(goals[k]-j.getJointAngle()),-max,max));
      }
    }
  }

  step(inputs=[]) {
    this.t+=STEP;
    const p=this.torso.getPosition();
    if (this.down) {
      this.down=Math.max(0,this.down-STEP);
      if (!this.down) this.spawn(clamp(p.x,-LIMIT+4,LIMIT-4));
    } else if (Math.abs(this.torso.getAngle())>1.39 || p.y-this.floorHeight(p.x)<2.95) {
      this.down=2.1;
    }
    this.drive(inputs);
    this.world.step(STEP,18,8);
  }
  footContacts(){
    return [9,12].map(i=>{
      for(let e=this.parts[i].getContactList();e;e=e.next){
        const c=e.contact;
        if(c.isTouching() && !c.getFixtureA().isSensor() && !c.getFixtureB().isSensor() &&
            e.other.isStatic() && Math.abs(c.getWorldManifold(null).normal.y)>.5)return true;
      }
      return false;
    });
  }
  snapshot() {
    return {t:this.t,down:this.down,parts:this.parts.map(pos),strikes:this.strikes.slice()};
  }
}
