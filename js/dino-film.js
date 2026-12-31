// Standalone transformation short. The tanks share their pilots and
// mechanical sockets with the eight existing pieces of the Covenant.
import * as T from 'three';
import { Arena } from './brawl-view.js';
import { Brawl } from './ragdoll.js';
import { V, soft, clamp, mix } from './doomkit.js';
import { ground } from './hills.js';
import { saurian } from './saurian.js';

const ease=(t,a,b)=>soft((t-a)/(b-a));
const reveal=7.85;
const duration=21;
const slots=[1,0,3,5,6,2,4,7];
const pad=V(),seat=V(),eye=V(),aim=V();

class Film extends Arena {
  constructor(view){
    super(view);
    this.state=new Brawl().snapshot();
    for(const u of this.pilots){
      u.animateTank=saurian(u);
      u.tank=u.travel.children.at(-1);
    }
  }

  pose(state,title,focus){
    super.pose(state,title,focus);
    const t=this.timecode;
    this.core.frame.scale.setScalar(Math.max(.001,ease(t,5.66,6.78)));
    for(const u of this.pilots){
      const slot=slots[u.station], row=slot>>2;
      const x=((slot%4)-1.5)*7.4;
      const y=ground(x);
      const age=t-(slot===1?0:1.97+.12*(slot%4)+row*.22);
      const jump=clamp((age-.45)/1.1);
      const landed=ease(age,1.48,1.93);
      const air=ease(t,4.16+.07*(slot%4),6.08);
      const k=ease(t,5.61+.09*(slot%4),7.55);
      const yaw=.32*(1-air)+.39*Math.sin(Math.PI*air);
      const {travel,frame,rider,tank}=u;
      seat.copy(rider.position);
      if(t<reveal){
        pad.set(x,y,2-8*row);
        travel.position.lerp(pad,1-air);
        travel.position.y+=Math.sin(air*Math.PI)*(u.forearm ? .3 : row ? 2 : 1.1);
        travel.rotation.y+=yaw;
        travel.rotation.x-=.48*Math.sin(Math.PI*air);
        frame.scale.multiplyScalar(Math.max(.001,k));
        frame.visible=k>0;
        // Rotate both forelimbs in from their stowed transport angle.
        if(u.forearm) u.forearm.rotation.x-=1.55*(1-k);
        if(u.end) u.end.rotation.x-=1.4*(1-k);
        if(u.fins)u.fins.forEach((fin,i)=>fin.rotation[u.blade?'z':'y']=(i?1:-1)*1.48*(1-k));
        if(u.blade)u.blade.scale.y=Math.max(.001,k);
        if(t<6.4){
          const leap=Math.sin(Math.PI*jump);
          rider.position.set(-3.25*(1-jump),1.98+1.65*jump+3.58*leap-.12*landed,2.6-3.05*jump);
          rider.rotation.set(-.32*leap,1.48*leap,0);
          rider.position.lerp(seat,ease(t,5.75,6.4));
          this.show.fold(u,Math.max(0,age),.24*leap+.32*landed);
          u.jets.forEach(({m})=>m.visible=leap>.15);
          u.locked=false;
        } else {
          this.show.fold(u,t,1);
          u.jets.forEach(({m})=>m.visible=false);

        }
      }
      tank.position.copy(seat).multiplyScalar(k);
      tank.rotation.z=u.blade ? rider.rotation.z*k : 0;
      if(this.portrait>=0){
        const pair=Math.floor(this.portrait);
        travel.visible=(slot>>1)===((pair+2)%4);
        const side=slot%2?1:-1;
        travel.position.x+=side*(pair===0?1.28:.49);
        travel.rotation.y=-side*(.9+.11*Math.sin(Math.PI*this.portrait));
      }
      u.animateTank(age+(this.portrait>=0 ? .28*Math.sin(Math.PI*this.portrait) : 0),k,landed,air);
    }
  }

  at(clock){
    // Four paired portraits between boarding and liftoff.
    const parade=clock-4.12;
    const t=clock-Math.min(5,Math.max(0,parade));
    this.timecode=t;
    this.portrait=parade>=0 && parade<5 ? parade/1.25 : -1;
    const {camera,scene,renderer,ps1,state}=this;
    if(t>=reveal){
      state.link=Math.min(13.24,t-2.5);
      this.draw(state);
      return;
    }
    const soundTime=Math.max(0,t-2.5);
    this.sound.link(this.lastLink,soundTime);
    this.lastLink=soundTime;
    state.link=5.35;
    this.pose(state,false,this.pilots[0]);
    this.lights(0);

    this.shadows(this.show.rig,0,state);
    // Tight on the first leap, then crane across the other seven.
    if(t<2.35){
      const f=ease(t,.07,2.25);
      const leap=Math.sin(Math.PI*clamp((t-.45)/1.1));
      aim.set(-5.35+1.65*f,1.6+2.36*leap+.7*f,3.13);
      eye.set(-10.5+3.5*f,2.46+2.34*leap+2.1*f,11.75);
      camera.fov=46;
    }else{
      const crane=ease(t,2.35,4.74);
      const pan=ease(t,4.1,5.97);
      aim.set(0,mix(2.65,11.97,pan),mix(-.8,0,pan));
      eye.set(11*(1-crane),mix(6.1+6.6*crane,11.095,pan),mix(14.6+12.4*crane,29.19,pan));
      camera.fov=52;
      if(t>=5.45){
        const lead=this.pilots.find(u=>u.station===0);
        const fold=ease(t,5.65,7.5), pull=ease(t,6.74,reveal);
        const point=lead.travel.position;
        aim.lerp(pad.set(point.x,point.y+1.52-4.85*fold,point.z),1-pull);
        eye.lerp(pad.set(point.x-6.25+9*fold,point.y+2.7-5*fold,point.z+8.6+4.3*fold),1-pull);
      }
    }
    if(parade>=0 && parade<5){
      const pair=Math.floor(parade/1.25);
      const pan=parade/1.25-pair;
      const x=pair%2?7.4:-7.4, z=pair<2?-6:2;
      aim.set(x,pair===3?3.36:2.32,z+.6);
      eye.set(x-1.36+2.72*pan,3.64-pan,z+(pair===3?13.25:12.25));
      camera.fov=48;
    }
    camera.position.copy(eye);
    camera.lookAt(aim);
    camera.updateProjectionMatrix();
    const crest=t>=5.45 && t<7.58 ? .28+4.12*clamp((t-5.45)/2.13) : 0;
    this.crown(crest,camera,aim,eye.distanceTo(aim),this.pilots.find(u=>u.station===0),this.pilots);
    const flare=.18*Math.exp(-13*Math.abs(t-2.35))+.2*Math.exp(-11*Math.abs(t-6.42))+.21*Math.exp(-16*Math.abs(t-5.45));
    ps1.setFlash(flare,flare*.79,flare*.45);
    ps1.begin();
    renderer.render(scene,camera);
    ps1.end();
  }
}

export function playFilm(view){
  const film=new Film(view);
  let start;
  view.renderer.setAnimationLoop(now=>{
    start??=now;
    const t=Math.min(duration,(now-start)/1000);
    film.at(t);
    if(t===duration)view.renderer.setAnimationLoop(null);
  });
}
