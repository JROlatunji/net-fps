import {heading} from './limbs.js';

// Timings in 90 Hz physics steps. Selected by running the same eight-seat
// solver with individual pilots unavailable. The heavy blade makes the
// two directions asymmetric. Alternate the stance after a failed lift.
const front=[
  {arm:-105,blade:-35,brace:70,push:250,cycle:95,lead:.8,cut:20},
  {arm:-90,blade:-60,brace:95,push:200,cycle:130,lead:.8,cut:30},
  {arm:-90,blade:-60,brace:70,push:250,cycle:155,lead:.5,cut:20}
];
const back=[
  {arm:-105,blade:-105,brace:70,push:175,cycle:70,lead:1,cut:30},
  {arm:-90,blade:-145,brace:115,push:220,cycle:70,lead:.5,cut:20},
  {arm:-90,blade:-105,brace:70,push:220,cycle:95,lead:.5,cut:20},
  {arm:-105,blade:-145,brace:115,push:220,cycle:95,lead:.5,cut:20}
];

// This controller can only suggest stick commands. It never writes body
// transforms, applies impulses, or changes contact or motor settings.
export class Recovery {
  tick=0;
  stable=0;
  attempt=0;
  drive(sim,occupied,set){
    const torso=sim.torso;
    const angle=torso.getAngle();
    const lean=Math.atan2(Math.sin(angle),Math.cos(angle))*180/Math.PI;
    const spin=torso.getAngularVelocity()*180/Math.PI;
    const height=torso.getPosition().y;
    if(height>10.7 && Math.abs(lean)<10 && Math.abs(spin)<20)this.stable++;
    else this.stable=0;
    if(this.stable>42 && sim.footContacts().some(Boolean))return null;

    if(!this.plan || this.tick>850){
      this.forward=lean<0;
      const choices=this.forward?front:back;
      // Select a brace that can work without the player supplying torque.
      const rightArm=occupied&1,sword=occupied&2,rightKnee=occupied&8;
      let offset=0;
      if(this.forward && rightArm)offset=2;
      if(!this.forward && rightKnee)offset=2;
      if(!this.forward && sword)offset=height>4?3:1;
      this.plan=choices[(this.attempt+offset)%choices.length];
      this.attempt++;
      this.tick=0;
    }
    const f=this.forward,p=this.plan,t=this.tick++;
    let arms=0,blade=0,shield=0,ankle=0,phase;
    if(t<p.brace){
      phase='Bracing';
      arms=heading(f?40:140);
      blade=heading(f?20:160);
      shield=heading(f?10:170);
    }else if(t<p.push || Math.abs(lean)>p.cut){
      phase='Pushing up';
      arms=heading(p.arm);
      blade=heading(p.blade);
      shield=heading(f?-25:205);
      // Rock the soles only after the shoulders have taken the load.
      if(t>=p.push && (t-p.push)%p.cycle<p.cycle/2)ankle=f?8:4;
    }else{
      phase='Planting feet';
      if(!f && Math.cos(sim.parts[14].getAngle())<.3)blade=heading(70);
      const tilt=lean+spin*p.lead;
      ankle=tilt>5?8:tilt< -5?4:0;
    }
    [arms,blade,shield,ankle,ankle,arms,0,0].forEach((value,seat)=>set(seat,value));
    return phase;
  }
}
