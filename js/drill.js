import {manoeuvre} from './yog-attacks.js';
import {standUp} from './stand-up.js';
import {Brawl,STEP} from './ragdoll.js';
import {helpers,movement,followKnee,clearSword} from './limbs.js';
import {crewLegs} from './crew-legs.js';
import {Vec2,Box,Circle} from 'planck';
function inContact(body){
  for(let edge=body.getContactList();edge;edge=edge.next)
    if(edge.contact.isTouching())return true;
  return false;
}

export class Drill extends Brawl {
  constructor(boss=false){
    super(boss);
    this.boss=boss;
    this.launch=Infinity;
    if(boss)return;
    this.world.createBody({position:Vec2(35,1.4),userData:'hurdle'}).createFixture(Box(.62,1.4));
    this.world.createBody({position:Vec2(52,6),userData:'post'}).createFixture(Box(.22,5),{isSensor:true});
    this.world.on('begin-contact',contact=>{
      const names=[contact.getFixtureA(),contact.getFixtureB()].map(f=>f.getBody().getUserData());
      if(names.includes('hurdle'))this.clipped=true;
      if(names.includes('bolt') && names.includes('shield')) this.block??=this.t;
      if(names.includes('post') && names.includes('sword')) this.hit??=this.t;
    });
  }
  controls(){
    const tick=Math.round(this.t/STEP);
    if(tick<1180)return helpers(tick);
    const keys=Array(8).fill(0);
    const phase=tick-1298;
    // Keep the shield up while both hips flex and the shins fold back.
    if(phase<100)keys[5]=2;
    for(const [hip,knee] of [[6,3],[7,4]]){
      if(phase<0 || (phase>=19 && phase<104)){
        keys[hip]=movement(hip,1,0);
        keys[knee]=movement(knee,1,1);
      }else if(phase<19){
        // Release the hip, straighten the knee and push through the toe.
        keys[knee]=movement(knee,-1,-1);
      }
    }
    const t=this.t-this.launch;
    if(t>2.6 && t<5){keys[5]=2;keys[2]=10;}
    if(t>4.9){keys[0]=t<6.25?10:2;keys[1]=t<6.25?0:9;}
    return keys;
  }
  // The crew's jump call: the whip telegraph, or the lesson's jump.
  jumpCall(){
    const s=this.enemy?.state;
    return !!s && s.special==='whip' && !s.jumped;
  }
  freeStep(input,mine=4){
    const x=this.torso.getPosition().x;
    if(!this.boss && x>=25 && x<36)this.paired=true;
    if(x<22 || x>38)this.paired=false;
    const inputs=Array(8).fill(0);
    inputs[mine]=input;
    const partners=!(this.boss && this.down);
    // Bridezilla walks with the stride rhythm of the ordinary mech; on the
    // jump call the empty legs crouch and straighten with the person.
    if(this.boss && partners && this.jumpCall() && [3,4,6,7].includes(mine)){
      crewLegs(this,inputs,1<<mine,true);
    }else if(partners && (mine===3 || mine===4)){
      followKnee(inputs,1<<mine,mine,this.paired);
    }else if(partners && mine>=6){
      // Drive the corresponding bot knee from thigh motion. Only the
      // pilot can set the occupied hip, even while pushing off together.
      const knee=mine-3;
      inputs[knee]=input&2?9:input&1?(this.paired?6:2):0;
      followKnee(inputs,1<<mine,knee,this.paired);
    }
    // Arm and equipment pilots start with the leg crew in a neutral stance.
    this.enemy?.assist(inputs,1<<mine);
    if(this.boss && !this.down && !this.recovery)clearSword(inputs,1<<mine);
    this.inputs=inputs;
    if(this.boss)standUp(this,inputs,1<<mine);
    this.step(this.enemy?.state.special?manoeuvre(this,inputs,1<<mine):inputs,1<<mine);
    this.enemy?.update(this);
  }
  tick(){
    const keys=this.controls();
    const t=this.t-this.launch;
    if(t>3.42 && !this.bolt){
      this.bolt=this.world.createDynamicBody({userData:'bolt',position:Vec2(69,25),linearVelocity:Vec2(-16,-9),gravityScale:0,bullet:true});
      this.bolt.createFixture(Circle(.78),{density:.09,restitution:.93,friction:0});
    }
    this.step(keys);
    // Observe liftoff for the camera and the next drill only.
    if(!Number.isFinite(this.launch) && this.torso.getPosition().x>30 &&
        this.torso.getLinearVelocity().y>3 && !this.parts.some(inContact))
      this.launch=this.t;
  }
}
