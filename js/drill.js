import {Brawl,STEP} from './ragdoll.js';
import {helpers} from './limbs.js';
import {Vec2,Box,Circle} from 'planck';
export class Drill extends Brawl {
  constructor(){
    super();

    this.launch=Infinity;
    this.world.createBody(Vec2(35,1.4)).createFixture(Box(.62,1.4));
    this.world.createBody({position:Vec2(52,6),userData:'post'}).createFixture(Box(.22,5),{isSensor:true});
    this.world.on('begin-contact',contact=>{
      const names=[contact.getFixtureA(),contact.getFixtureB()].map(f=>f.getBody().getUserData());
      if(names.includes('bolt') && names.includes('shield')) this.block??=this.t;
      if(names.includes('post') && names.includes('sword')) this.hit??=this.t;
    });
  }
  tick(){
    const x=this.torso.getPosition().x;
    if(x>=29 && !isFinite(this.launch)){
      this.launch=this.t;
      // Practice-only launch assist. Carry the whole rig into the same arc.
      for(const body of this.parts){
        const v=body.getLinearVelocity();
        body.applyLinearImpulse(Vec2((6-v.x)*body.getMass(),10*body.getMass()),body.getWorldCenter(),true);
      }
    }
    const t=this.t-this.launch;
    const keys=helpers(Math.round(this.t/STEP));
    if(t>=0){
      keys.fill(0);
      if(t<1.52){keys[6]=2;keys[3]=9;keys[4]=9;}
      if(t>2.6 && t<5){keys[5]=2;keys[2]=10;}
      if(t>4.9){keys[0]=t<6.25?10:2;keys[1]=t<6.25?0:9;}
    }
    if(t>3.42 && !this.bolt){
      this.bolt=this.world.createDynamicBody({userData:'bolt',position:Vec2(69,25),linearVelocity:Vec2(-16,-9),gravityScale:0,bullet:true});
      this.bolt.createFixture(Circle(.78),{density:.09,restitution:.93,friction:0});
    }
    this.step(keys);
  }
}
