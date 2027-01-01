// Metres, seconds and radians in the vertical plane of the practice arena.
// Only the host runs Box2D. Positive angles swing a hanging segment forward.
import { World, Vec2, Box, Circle, Chain, RevoluteJoint, PrismaticJoint } from 'planck';
import { radians, armSpan, axis, chains, legSpan, shieldHeight, shieldOffset, shieldPitch, standingHeight } from './limbs.js';

import { ground, LIMIT, profile } from './hills.js';

export const STEP = 1/90;
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const pos = b => [b.getPosition().x,b.getPosition().y,b.getAngle()];
// How hard a crouched Bridezilla knee springs straight, and how deep the crouch.
export const spring={torque:2000,deep:-.9};
export const upright={gain:10000,damp:3000,max:6000};
export const shortSwing={on:false};
export const ankle={over:.3,speed:.1,reach:.3};

// Grace's lean: how far and how fast she can bend, and how she chooses.
export const grace={density:.8,reach:.85,torque:3200,speed:2.6,follow:.5};
export class Brawl {
  constructor(flat=false) {
    this.straightArms=flat;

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
    this.spring=[false,false];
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
      this.motors.push({j,torque,low,high});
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
      // The boss rig relies on broad, weighted soles and grippy palms.
      const tip=Vec2(base.x,base.y-a-b);
      const end=arm ? part('fist',tip,1.68,1.4,0,-.65,1.1,this.straightArms?1.5:.45) :
        this.straightArms ? part('boot',tip,4.1,1.12,.65,-.75,2,2.2) :
        part('boot',tip,3.25,1.12,.46,-.75,1.1,2.2);
      const locked=i<2 && this.straightArms;
      // Fully extended gear has a longer lever arm at the shoulder.
      hinge(torso,upper,arm?-1.3:-1,arm?2.7:1.24,locked?2400:arm?690:2600);
      if(locked)this.motors.at(-1).j.enableLimit(false);
      if(locked)hinge(upper,lower,0,0,450);
      else hinge(upper,lower,arm?-0.06:-1.91,arm?2.19:0.04,arm?450:1800);
      hinge(lower,end,-0.85,0.85,arm?130:this.straightArms?1800:715);
    }
    // A pivot in the palm and a sliding shaft give each equipment pilot
    // two independent movements. Both transmit ground reactions to the arm.
    for (let i=0;i<2;i++) {
      const hand=this.parts[3+i*3];
      const pivot=hand.getWorldPoint(Vec2(0,-.67));
      const socket=part('grip',pivot,1.5,.32,0,0,.42);
      if (i===0 && !this.straightArms) hinge(hand,socket,-1.55,1.65,155);
      else hinge(hand,socket,-4.9,3,i===0?650:210);
      if(this.straightArms)this.motors.at(-1).j.enableLimit(false);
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
    // Grace rides in Bridezilla's heart and leans her weight as a bot.
    // A real mass on a real hinge: she moves the centre of gravity and
    // pushes back on the body as she swings, and nothing else.
    if(this.straightArms){
      const heart=torso.getWorldPoint(Vec2(0,1.1));
      const body=this.grace=part('grace',heart,.9,2.5,0,1.25,grace.density);
      hinge(torso,body,-grace.reach,grace.reach,grace.torque);
      this.graceMotor=this.motors.at(-1).j;
    }
  }

  drive(inputs,occupied) {
    let swordTarget;
    const trunk=this.torso;
    // Ordinary practice has continuous balance. Bridezilla uses grounded support.
    const a=trunk.getAngle();
    if (!this.straightArms && !this.down) trunk.applyTorque(clamp(-4000*a-1960*trunk.getAngularVelocity(),-1930,1930),true);
    // Grace holds Bridezilla's upper body upright, as the ordinary mech's
    // balance does, but only while a boot is on the floor to push against,
    // and never harder than that balance. Off the floor she can't help.
    if (this.straightArms && !this.down && !this.recovery && this.footContacts().some(Boolean))
      trunk.applyTorque(clamp(-upright.gain*wrap(a)-upright.damp*trunk.getAngularVelocity(),-upright.max,upright.max),true);
    const limp=this.down && (!this.straightArms || !inputs.some(Boolean));
    // Standing still with every leg stick at rest, the ankles hold each shin
    // square to its boot, so she stands firm without anyone's help.
    // Getting up after a fall keeps the original ankles.
    const still=this.straightArms && ([3,4,6,7].every(i=>!inputs[i]) || this.down || this.recovery);
    const crouch=this.straightArms && !still && axis(inputs[3])<0 && axis(inputs[4])<0 && inputs[3]<16 && inputs[4]<16;
    const feet=this.straightArms && !still ? this.footContacts() : [false,false];
    // Like anyone standing, a planted boot's ankle leans the shin a little
    // to keep the weight over it. It can only push on the floor, with the
    // ankle's own strength, so it steadies a stance but can't save a fall.
    let sway=0;
    if(this.straightArms && feet.some(Boolean) && !this.down){
      let mass=0,cx=0,vx=0;
      for(const b of this.parts){const m=b.getMass();mass+=m;cx+=m*b.getWorldCenter().x;vx+=m*b.getLinearVelocity().x;}
      const planted=[9,12].filter((n,i)=>feet[i]);
      const over=cx/mass-planted.reduce((x,n)=>x+this.parts[n].getWorldPoint(Vec2(.65,0)).x,0)/planted.length;
      sway=clamp(ankle.over*over+ankle.speed*vx/mass,-ankle.reach,ankle.reach);
    }
    for (let i=0;i<4;i++) {
      const [upper,lower]=chains[i];
      const legAim=this.straightArms && i>=2;
      const hipAim=legAim && inputs[upper]>=16;
      const kneeAim=legAim && inputs[lower]>=16;
      const x=hipAim?0:axis(inputs[upper]);
      const y=i<2 ? axis(inputs[upper],2) : kneeAim?0:axis(inputs[lower]);
      const z=kneeAim?0:axis(inputs[lower],2);
      // Both boss arms swing from the shoulder with locked elbows.
      const joint=this.motors[3*i].j;
      const shoulder=inputs[upper]>=16 ? radians(inputs[upper])+Math.PI/2-a : i===0 ? -.42 : .55;
      const goals=i<2 && this.straightArms ?
        [joint.getJointAngle()+wrap(shoulder-joint.getJointAngle()),0,0] : i<2 ?
        [(i===0 ? -.55 : .15)+1.08*x,(i===0 ? .6 : .86)+(y<0 ? .65 : 1.01)*y,-.13*y] :
        [0.12+0.71*x,-0.23+(y<0?1.14:0.23)*y,0.11+0.69*z];
      // Keep the supporting bot hip beneath the body on long holds.
      if(legAim && this.kneeStep && shortSwing.on && !hipAim && !(occupied & (1<<upper))){
        goals[0]=x>0 ? .75 : x<0 ? -.18 : .12;
      }
      if (i<2) {
        goals[1]=clamp(goals[1],0,2.06);
        const {j,torque}=this.motors[12+i];
        const pitch=axis(inputs[lower]);
        // In boss mode each equipment pilot aims independently of the shoulder.
        // Counter-rotate the wrist with finite torque so it can still
        // be pushed off target by a hard landing or a fast arm swing.
        const relativeSword=i===0 && !this.straightArms;
        const target=this.straightArms ? (inputs[lower]>=16 ? radians(inputs[lower]) : 0) : shieldPitch(pitch,z);
        if(i===0 && this.straightArms && (occupied & 2) && (inputs[1]>=16 || (!this.down && !this.recovery))){
          j.setMaxMotorTorque(0);
          swordTarget=target;
        }else{
          const angle=this.straightArms ? j.getJointAngle()+wrap(target-j.getBodyB().getAngle()) :
            relativeSword ? -.22+1.02*pitch : target-j.getBodyA().getAngle();
          j.setMaxMotorTorque(limp ? 0 : torque);
          const limit=i===0 ? 3.3 : 5;
          const speed=relativeSword ? 6*(angle-j.getJointAngle()) :
            9*(angle-j.getJointAngle())-j.getBodyA().getAngularVelocity();
          j.setMotorSpeed(clamp(speed,-limit,limit));
        }
        const slide=this.grips[i];
        slide.setMaxMotorForce(limp ? 0 : 195);
        const reach=this.straightArms ? (i===0?1.45:0) : z>0 ? 1.45 : z<0 ? -.4 : 0;
        slide.setMotorSpeed(clamp(7*(reach-slide.getJointTranslation()),-3.6,3.6));
      }
      for (let k=0;k<3;k++) {
        const {j,torque,low,high}=this.motors[3*i+k];
        // A face-down get-up folds the bot knees the opposite way.
        // The pilot's own motors and limits stay under manual control.
        const mirror=legAim && this.recovery?.mirrorLegs &&
          !(this.recovery.occupied & (1<<(k===0?upper:lower)));
        if(mirror)goals[k]*=-1;
        if(mirror && k===1)j.enableLimit(false);
        if(legAim && k<2){
          // Each pointer aims its own hanging segment in the arena plane.
          // Counter the parent motion so pointing the thigh cannot steer
          // a separately piloted shin. Ground contact can still resist it.
          const local=j.getJointAngle();
          if(k===0?hipAim:kneeAim){
            j.enableLimit(false);
            const angle=radians(inputs[k===0?upper:lower])+Math.PI/2;
            const error=wrap(angle-j.getBodyB().getAngle());
            const speed=6.4*error-j.getBodyA().getAngularVelocity();
            j.setMaxMotorTorque(torque);
            j.setMotorSpeed(clamp(speed,-3.2,3.2));
            continue;
          }
          // After a full revolution return through the nearest rest pose.
          // Re-engage the normal stops only once the joint is in range.
          const turn=Math.round((local-goals[k])/(2*Math.PI))*2*Math.PI;
          goals[k]+=turn;
          if(!mirror && !j.isLimitEnabled() && local>=turn+low && local<=turn+high){
            j.setLimits(turn+low,turn+high);
            j.enableLimit(true);
          }
        }
        // Without a toe command a Bridezilla boot stays level with the floor,
        // so a straight leg can roll over it instead of rocking on the heel.
        if(k===2 && (kneeAim || (legAim && !still && !z && y>=0)))goals[k]=clamp(-wrap(j.getBodyA().getAngle())-(feet[i-2]?sway:0),low,high);
        // In a crouch, with both knees bending, keep each boot flat on
        // the floor so she sinks onto her heels instead of her toes.
        if(k===2 && legAim && crouch && feet[i-2])goals[k]=clamp(-wrap(j.getBodyA().getAngle())-sway,low,high);
        else
        // Clear the long toe on a lifted boot without sending an ankle
        // command. Explicit toe controls take priority over clearance.
        if(k===2 && legAim && !kneeAim && (occupied & (1<<lower)) && y<0){
          if(!z)goals[k]=.11+.69;
          else if(z>0)goals[k]=high;
        }
        // A toe-down extension drives this knee harder. There is no check
        // for the other pilot, ground contact or a particular arena.
        // Bridezilla's knees only spring out of a deep crouch, and one
        // knee alone can't lift her: both have to straighten together.
        let extend=i>=2 && k===1 && y>0 && z<0;
        if(legAim && k===1){
          const leg=i-2;
          if(y<=0 || j.getJointAngle()>-.3 || this.down || this.recovery)this.spring[leg]=false;
          // Only a crouch springs: both knees deep at once. A walking step
          // bends one knee at a time and straightens it at the usual speed.
          else if(j.getJointAngle()<spring.deep && this.motors[7].j.getJointAngle()<spring.deep && this.motors[10].j.getJointAngle()<spring.deep)this.spring[leg]=true;
          extend=this.spring[leg];
        }
        const power=legAim ? spring.torque : 8500;
        j.setMaxMotorTorque(limp ? 0 : extend ? power : torque);
        const max=i<2 ? 3.2 : extend ? 8 : 2.4;
        j.setMotorSpeed(clamp((extend?16:6.4)*(goals[k]-j.getJointAngle()),-max,max));
      }
    }
    return swordTarget;
  }

  // The long blade lags behind the lightweight grip. Feeding the previous
  // hand speed into a relative motor amplifies that lag. Brake against the
  // blade itself and apply the opposite torque to the hand at each substep.
  aimSword(target){
    const blade=this.parts[14];
    const {j,torque}=this.motors[12];
    const angle=blade.getAngle();
    const speed=clamp(10*wrap(target-angle),-5,5);
    const lever=blade.getLocalCenter().x+this.grips[0].getJointTranslation();
    const gravity=-this.world.getGravity().y*blade.getMass()*lever*Math.cos(angle);
    const effort=clamp(300*(speed-blade.getAngularVelocity())+gravity,-torque,torque);
    blade.applyTorque(effort,true);
    j.getBodyA().applyTorque(-effort,true);
  }

  // Grace bends on her own, as a bot, but only with the crew: when both
  // hip pilots lean the same way she bends her body that way too, moving
  // her weight with theirs. She never catches a fall for them. If the
  // hips disagree she sits up straight.
  leanGrace(inputs){
    const j=this.graceMotor;
    if(!j)return;
    const hips=[6,7].map(i=>inputs[i]>=16?0:axis(inputs[i]));
    const together=hips[0]===hips[1]?hips[0]:0;
    // A positive hinge angle tips her top backward, so lean forward is negative.
    const goal=this.down || this.recovery ? 0 : -grace.follow*together;
    j.setMaxMotorTorque(grace.torque);
    j.setMotorSpeed(clamp(8*(goal-j.getJointAngle()),-grace.speed,grace.speed));
  }

  // A reversal transfers weight to the other boot. Keep supporting the
  // torso between steps, but never create more steps from a held input.
  plant(inputs,occupied){
    const seats=[6,3,7,4];
    this.kneeStep=false;
    if(this.down || this.recovery || (this.enemy?.state.phase==='strike' && this.enemy.state.success===false)){
      this.braceUntil=this.lastKnee=this.pushUntil=0;
      return;
    }
    const knees=[3,4];
    const held=i=>occupied & (1<<i);
    const knee=knees.find(i=>held(i) && (inputs[i]&3));
    if(knee!==undefined){
      this.kneeStep=true;
      const direction=axis(inputs[knee])*(knee===3?1:-1);
      if(this.lastKnee && this.lastKnee!==direction)this.pushUntil=this.t+.42;
      this.lastKnee=direction;
      this.transferUntil=this.t+.2;
      this.braceUntil=this.t+2;
    }else{
      // Allow a thumb to cross neutral between up and down.
      if(this.t>this.transferUntil)this.lastKnee=this.pushUntil=0;
      if(seats.some(i=>(occupied & (1<<i)) && (inputs[i]&15))){
        this.braceUntil=this.t+2;
        return;
      }
      if(seats.some(i=>inputs[i]))return;
    }
    // Nothing holds her up or pushes her along: only the crew's joints do.
  }

  step(inputs=[],occupied=0) {
    this.t+=STEP;
    const p=this.torso.getPosition();
    if(this.straightArms){
      this.down=Number(Math.abs(wrap(this.torso.getAngle()))>1.05 || p.y<5);
    }else if (this.down) {
      this.down=Math.max(0,this.down-STEP);
      if (!this.down) this.spawn(clamp(p.x,-LIMIT+4,LIMIT-4));
    } else if (Math.abs(this.torso.getAngle())>1.39 || p.y-this.floorHeight(p.x)<2.95) {
      this.down=2.1;
    }
    if(this.straightArms){this.plant(inputs,occupied);this.leanGrace(inputs);}
    const target=this.drive(inputs,occupied);
    // Free leg swings can load a planted hand as well as the boots.
    const aiming=this.straightArms && (inputs[6]>=16||inputs[7]>=16||inputs[3]>=16||inputs[4]>=16);
    const substeps=aiming || this.recovery ? 2 : 1;
    for(let n=0;n<substeps;n++){
      if(target!==undefined)this.aimSword(target);
      this.world.step(STEP/substeps,18,8);
    }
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
