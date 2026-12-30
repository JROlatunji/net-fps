// Metres, seconds and radians in the vertical plane of the practice arena.
// Only the host runs Box2D. Positive angles swing a hanging segment forward.
import { World, Vec2, Box, Circle, Chain, RevoluteJoint } from 'planck';
import { axis, chains } from './limbs.js';

import { ground, LIMIT, profile } from './hills.js';

export const STEP = 1/90;
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
const pos = b => [b.getPosition().x,b.getPosition().y,b.getAngle()];
export class Brawl {
  constructor() {
    const world = this.world = new World(Vec2(0,-30));
    const floor=world.createBody();
    floor.createFixture(Chain(profile.map((y,i)=>Vec2(i-LIMIT,y)).reverse()),{friction:1.45});
    for (const x of [-LIMIT-1,LIMIT+1]) floor.createFixture(Box(1,25,Vec2(x,20),0));
    this.t=0;
    this.down=0;
    this.spawn(0);
  }

  spawn(x) {
    for (const body of this.parts ?? []) this.world.destroyBody(body);
    this.parts=[];
    this.motors=[];
    // A body's origin is its upper socket, not its centre of mass.
    const part=(name,at,w,h,cx,cy,density,friction=0.48) => {
      const b=this.world.createDynamicBody({position:at,angularDamping:0.7,linearDamping:0.12,userData:name});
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
    const y=ground(x)+8.63;
    const torso=this.torso=part('body',Vec2(x,y),2.65,5.2,0,0.23,1.65);
    torso.createFixture(Circle(Vec2(0,3.25),1.08),{density:0.85,filterGroupIndex:-1});
    for (let i=0;i<4;i++) {
      const arm=i<2, side=i%2 ? 1 : -1;
      const base=Vec2(x+side*(arm ? 0.42 : 0.36),y+(arm ? 1.01 : -2.14));
      const a=arm ? 2.04 : 2.43, b=2.68;
      const upper=part(arm?'arm':'thigh',base,1.22,a,0,-a/2,arm?0.8:1.32);
      const lower=part(arm?'forearm':'shin',Vec2(base.x,base.y-a),1.5,b,0,-b/2,arm?0.74:1.1);
      const end=part(arm?'fist':'boot',Vec2(base.x,base.y-a-b),arm?1.68:3.25,arm?1.4:1.12,arm?0:0.46,arm?-0.65:-0.75,1.1,arm?0.45:2.2);
      hinge(torso,upper,arm?-1.3:-1,arm?2.7:1.24,arm?1250:4200);
      hinge(upper,lower,arm?-0.06:-1.91,arm?2.19:0.04,arm?920:3400);
      hinge(lower,end,-0.85,0.85,arm?400:2150);
    }
  }

  drive(inputs) {
    const trunk=this.torso;
    // A limited reaction wheel resists tipping. No translation or gait
    // controller: the only purchase on the floor is contact friction.
    const a=trunk.getAngle();
    if (!this.down) trunk.applyTorque(clamp(-7600*a-2100*trunk.getAngularVelocity(),-3800,3800),true);
    for (let i=0;i<4;i++) {
      const [upper,lower]=chains[i];
      const x=axis(inputs[upper]), y=axis(inputs[lower]), z=axis(inputs[lower],2);
      const goals=i<2 ?
        [-0.12+(x<0?0.77:1.89)*x,0.32+(y<0?0.32:1.73)*y,0.8*z] :
        [0.12+0.71*x,-0.23+(y<0?1.14:0.23)*y,0.11+0.69*z];
      for (let k=0;k<3;k++) {
        const {j,torque}=this.motors[3*i+k];
        j.setMaxMotorTorque(this.down ? 0 : torque);
        const max=i<2 ? 8.4 : 4.1;
        j.setMotorSpeed(clamp(11*(goals[k]-j.getJointAngle()),-max,max));
      }
    }
  }

  step(inputs=[]) {
    this.t+=STEP;
    const p=this.torso.getPosition();
    if (this.down) {
      this.down=Math.max(0,this.down-STEP);
      if (!this.down) this.spawn(clamp(p.x,-LIMIT+4,LIMIT-4));
    } else if (Math.abs(this.torso.getAngle())>1.39 || p.y-ground(p.x)<2.95) {
      this.down=2.1;
    }
    this.drive(inputs);
    this.world.step(STEP,18,8);
  }
  snapshot() {
    return {t:this.t,down:this.down,parts:this.parts.map(pos)};
  }
}
