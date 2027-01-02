import {unfoldLimb} from './bridal-fold.js';
import {bridezilla} from './bridezilla.js';
import {limbCamera} from './limb-camera.js';
import {bossCamera,bossView} from './yog-view.js';
import {sentinelView} from './sentinel-view.js';
// All players see the same machine. During assembly each camera follows
// its own pilot's head bone all the way to the socket on that machine.
import { Group } from 'three';
import { ascension, assemblyLights } from './ascension.js';
import { V, mix, soft, clamp } from './doomkit.js';
import { armSpan, legSpan } from './limbs.js';
import { ground } from './hills.js';
import { footfalls } from './footfalls.js';
import { practiceGround } from './practice-ground.js';

export const LINK=15;
const fade=(t,a,b)=>soft((t-a)/(b-a));
const point=V(), target=V(), goal=V();
const halfTurn=Math.PI/2;

export class Arena {
  constructor({show,scene,camera,ps1,renderer,clearSky=false,boss=false}) {
    Object.assign(this,{show,scene,camera,ps1,renderer});
    if(!boss)ps1.dither=false; // (level 4's drawn as the rest of the game is: the Groom's)
    this.hills=new Group();
    scene.add(this.hills);
    this.shadows=practiceGround(this.hills,clearSky||boss,boss);
    this.crown=ascension(scene);
    this.sound=footfalls();
    this.enemy=boss?bossView(scene,this.sound):sentinelView(scene,this.sound);
    this.lastLink=0;
    this.lastStrike=[-1,-1];
    this.track=0;
    this.time=0;
    this.pilots=show.rig.units.slice(1);
    this.lights=assemblyLights(scene,this.pilots);
    if(boss)this.closeup=limbCamera(this);
    this.core=show.rig.units[0];
    this.core.burst.visible=false;
    if(boss)this.bride=bridezilla(this.core,this.pilots,show.rig);
    if(boss)scene.traverse(o=>{
      for(const m of [o.material??[]].flat())
        if((m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshStandardMaterial)&&!m.customProgramCacheKey().startsWith('ps1'))ps1.patch(m);
    });
  }

  pose({parts,link,enemy},title,focus) {
    const turn=title ? .35 : fade(link,13.25,LINK)*halfTurn;
    const [x,y,a]=parts[0];
    const core=this.core;
    const solo=!this.bride && link>=.71 && link<3.72;
    this.hills.visible=core.travel.visible=!solo;
    // Hold the whole assembly in the air until the last pair is seated.
    // Bend both knees over planted feet. The two segments have different
    // lengths, so solve the second pitch to cancel the first one's reach.
    const impact=this.bride ? fade(link,10.97,11.2)*(1-fade(link,11.2,11.88)) : 0;
    const stance=this.bride ? .195*fade(link,8.4,10.22)*(1-fade(link,13.25,14.95)) : 0;
    const bend=.6*impact;
    const thighLength=legSpan[0]*Math.cos(stance);
    const shin=Math.asin(thighLength*Math.sin(bend)/legSpan[1]);
    const kneeLift=legSpan[0]-thighLength*Math.cos(bend);
    const sink=kneeLift+legSpan[1]*(1-Math.cos(shin));
    const hover=6*(1-fade(link,10.14,11.04))-sink;
    core.travel.position.set(x,y+hover,0);
    core.travel.rotation.set(-a,turn,0,'YXZ');
    if(!this.bride)core.frame.scale.setScalar(Math.max(.001,fade(link,1.9,3.6)));
    for (const u of this.pilots) {
      const {travel,frame,body,seat,rider,depth}=u;
      const [bx,by,angle]=parts[body];
      const side=-Math.sign(depth);
      const mine=u===focus;
      travel.visible=mine || !solo;
      // All cameras converge on the same exploded formation. The two
      // sides lock a fraction of a beat apart, hips first, equipment last.
      const t=link;
      const fold=clamp((t-1.14)/2.73);
      const lock=(u.tool ? 9.91 : u.forearm ? 9.06 : u.end ? 8.21 : 7.36)+.12*side;
      const dock=this.bride ? .92*fade(t,lock-.84,lock-.15)+.08*fade(t,lock-.15,lock)
        : fade(t,lock-.84,lock);
      const stage=this.bride ? fade(t,3.85,5.55) : fade(t,3.62,5.12);
      u.dock=dock;
      u.lockTime=lock;
      const flight=Math.sin(Math.PI*dock);
      const grow=fade(t,1.38,2.91);
      const extend=fade(t,2.15,3.62);
      travel.rotation.set(-angle*dock+.16*flight,
        turn*dock+side*(.35-.57*fade(t,.12,2.8))*(1-dock),
        side*.32*flight,'YXZ');
      // At full extension the upper and lower sockets coincide with the
      // two simulated bodies. Spread the pairs in depth as the rig turns.
      travel.position.set(x+(bx-x)*Math.sin(turn)-depth*Math.cos(turn),by,depth*Math.sin(turn));
      // Spread the arms for the front view, carrying the grip along the
      // same arc until the side view hands control back to the solver.
      const salute=this.bride ? .17*fade(t,10.08,10.8)+.26*impact+.086*fade(t,11.45,12.03) : 0;
      const spread=side*(.26+salute)*(title ? 1 : 1-turn/halfTurn);
      if (u.forearm) travel.rotation.z+=spread*dock;
      if (u.tool && spread) {
        const reach=armSpan[0]+armSpan[1]+.67;
        travel.position.x+=reach*Math.sin(spread)*Math.cos(turn);
        travel.position.y+=reach*(1-Math.cos(spread));
        travel.position.z-=reach*Math.sin(spread)*Math.sin(turn);
      }
      if(this.bride){
        unfoldLimb(u,t,parts,turn,title,mine);
      }else{
        frame.visible=grow>0;
        frame.scale.set(Math.max(.001,grow),Math.max(.001,grow*(.49+.51*extend)),Math.max(.001,grow));
        if (u.tool) {
          // Socket angles are solved in the side plane. Present the blade
          // broadside and cant the shield so the team can see its pitch.
          const sword=u.tool==='sword';
          if (sword) {
            const start=(.32+.71*dock)*fade(t,2.5,3.87);
            travel.position.z+=.52*dock*(title ? 1 : 1-turn/halfTurn);
            travel.rotation.set(0,travel.rotation.y*(1-dock),
              mix(start,angle-halfTurn,title ? 0 : turn/halfTurn),'YXZ');
            u.blade.scale.y=Math.max(.002,fade(t,2.52,3.87));
            seat.rotation.z=-travel.rotation.z;
          } else {
            u.face.rotation.y=-.68*turn/halfTurn;
            u.aim.visible=mine && !title && link>=LINK;
          }
          u.fins.forEach((fin,i)=>{
            const folded=1-fade(t,2.17+i*.16,3.28+i*.16);
            if (sword) fin.rotation.z=(i?1:-1)*1.38*folded;
            else fin.rotation.y=(i?1:-1)*1.54*folded;
          });
          rider.position.copy(travel.worldToLocal(seat.getWorldPosition(point)));
          rider.rotation.set(0,u.face.rotation.y,seat.rotation.z,'YXZ');
        } else rider.position.copy(seat.position).multiply(frame.scale);
        u.plates.forEach((p,i)=>{
          const open=1-fade(t,2.72+i*.16,3.42+i*.16);
          p.rotation.z=(i?1:-1)*1.64*open;
          p.rotation.y=(i?1:-1)*.7*open;
        });
        u.guards.forEach((p,i)=>{
          const gap=1-fade(t,1.94,2.57);
          p.position.x=(i?1:-1)*gap*.97;
          p.rotation.y=(i?1:-1)*gap*1.28;
        });
        if (u.axle) u.axle.scale.x=.12+.88*fade(t,3.12,3.66);
        if (u.forearm) {
          u.forearm.rotation.x=angle-parts[body+1][2]-1.45*(1-extend);
          u.forearm.scale.setScalar(Math.max(.001,fade(t,2.35,3.41)));
          u.hand.rotation.x=parts[body+1][2]-parts[body+2][2];
        }
        if (u.end) {
          u.end.rotation.x=angle-parts[body+1][2]-1.48*(1-extend);
          u.end.scale.setScalar(Math.max(.001,fade(t,2.45,3.45)));
        }
        // Roll the folded pilot through a full revolution as the suit
        // unfolds. The rider stays attached to the moving armour socket.
        if (mine && t>1.19 && t<2.55) {
          travel.rotation.y+=side*Math.PI*2*fade(t,1.19,2.55);
        }
        if (u.forearm) {
          u.forearm.position.x=side*2.85*(1-fade(t,2.38,3.46));
          u.hand.position.z=2.1*(1-fade(t,2.73,3.56));
        }
        if (u.end) u.end.position.z=2.5*(1-fade(t,2.47,3.44));
        if (u.fins) u.fins.forEach((fin,i)=>{
          const gap=1-fade(t,2.3+i*.13,3.26+i*.13);
          fin.position.x=(i?1:-1)*((u.blade ? .42 : .06)+gap*(u.blade?2.1:1.45));
        });
      }
      if (stance && !u.tool && !u.forearm) {
        if (u.end) {
          const outward=side*legSpan[0]*Math.sin(stance);
          travel.position.x+=outward*Math.cos(turn);
          travel.position.y+=kneeLift;
          travel.position.z+=thighLength*Math.sin(bend)-outward*Math.sin(turn);
          travel.rotation.x+=shin;
          u.end.rotation.x-=shin;
        } else {
          travel.rotation.z+=side*stance;
          travel.rotation.x-=bend;
        }
      }
      travel.position.y+=hover;
      if (dock<1) {
        const sx=this.bride ? side*(mine?22:6+3.3*u.station) : side*(mine ? 13 : u.end || u.tool ? 4 : 1.4);
        const lift=u.forearm ? 7.8 : 2.82;
        const runway=u.forearm?5.33:u.end?2.84:u.blade?2.33:u.tool?3.64:2.72;
        const sy=this.bride ? runway+(.13*Math.sin(4*t)+(u.forearm?6.6:4.1))*fade(t,.43,2.78)
          : ground(sx)+1.95+.13*Math.sin(4*t)+lift*fade(t,.52,2.94);
        seat.getWorldPosition(point);
        goal.set(sx,sy,this.bride ? (mine?16:-16-u.station*5) : mine ? 5 : -3);
        // Leave daylight around every silhouette, including the two
        // small thigh sockets. Keep the blade clear of the right arm.
        const wide=u.tool ? 15.1 : u.forearm ? 8.45 : u.end ? 5.9 : 3.65;
        const high=u.tool ? 10.6 : u.forearm ? 20.6 : u.end ? 5.25 : 10.8;
        const bob=.32*Math.sin(t*2.8+u.station);
        goal.lerp(point.set(side*wide,high+bob,1.1),stage);
        seat.getWorldPosition(point);
        travel.position.addScaledVector(goal.sub(point),1-dock);
        travel.position.y+=flight*(u.tool ? 2.1 : .65);
        travel.position.z+=flight*1.5;
      }
      if (!this.bride && (!u.locked || fold<1)) this.show.fold(u,t,fold);
      u.locked=fold===1 && dock===1;
      const age=t-lock;
      u.burst.visible=!solo && age>=0 && age<.48;
      if (u.burst.visible) {
        travel.getWorldPosition(u.burst.position);
        u.burst.position.z+=1.7;
        u.burst.scale.setScalar(.36+5*age);
        u.burst.children[0].material.opacity=1-age/.48;
      }
    }
    // Grace's lean in the heart, from her own body in the simulation.
    this.bride?.pose(link,this.time+link,enemy,parts[17]?parts[17][2]-parts[0][2]:0);
  }

  draw(s,title=false,mine=-1) {
    const {camera,ps1,renderer,scene}=this;
    const t=s.link;
    const [x]=s.parts[0];
    // On TV, feature the Groom's shoulder. Every controller gets its own
    // take, timed to arrive at the same shared pose before input starts.
    const focus=this.pilots.find(u=>u.station===(mine<0 ? 0 : mine));
    if (title || t<LINK) this.sound.link(this.lastLink,title ? 0 : t);
    this.lastLink=title || t>=LINK ? 0 : t;
    this.pose(s,title,focus);
    this.enemy(s.enemy);
    const pull=fade(t,3.69,5.35);
    const gather=fade(t,8.88,10.42);
    const aloft=1-fade(t,10.14,11.04);
    const display=(1-gather)*pull;
    const turn=fade(t,13.25,LINK);
    const grow=fade(t,focus.tool ? 1.52 : 1.77,3.39);
    const aim=fade(t,3.48,5.52);
    const sign=-Math.sign(focus.depth);
    focus.seat.getWorldPosition(target);
    const sword=focus.tool==='sword';
    const offset=focus.forearm ? 3.62 : focus.end ? 1.69 : focus.tool ? .2 : .71;
    target.y-=mix(.72,sword ? -.89 : offset,fade(t,2.17,3.43));
    if (sword) target.x-=.6*aim;
    // Let the chassis move a little inside the shot as it loads a foot.
    // Follow the ground instead of bouncing along with the hip joint.
    const dt=Math.max(0,s.t-this.time);
    this.time=s.t;
    this.track=s.t===0 ? x : x+clamp((this.track-x)*Math.exp(-5*dt),-1.4,1.4);
    let kick=0;
    s.strikes?.forEach((hit,i)=>{
      if (!hit) return;
      const age=s.t-hit.t;
      if (hit.t!==this.lastStrike[i]) {
        this.lastStrike[i]=hit.t;
        if (age<.25) this.sound.step(hit.power,i);
      }
      kick+=hit.power*Math.sin(age*39)*Math.exp(-9*age);
    });
    // Crane up before a rising foreground ridge can obscure the feet.
    const rise=Math.max(0,ground(this.track+8)-ground(this.track-2));
    const slope=fade(rise,.1,2.8);
    const centre=(this.bride ? 8.74-.75*fade(t,10.63,11.64) : ground(this.track)+7.22)+.36*slope+aloft*(4.75+1.34*gather);
    kick+=t>11.04 ? 2.9*Math.sin(36*(t-11.04))*Math.exp(-6*(t-11.04)) : 0;
    target.lerp(goal.set(this.track+(title ? 0 : 2.05*turn),centre,0),pull);
    const swivel=sign*(.36-.42*fade(t,.05,1.35)-.62*fade(t,2.37,3.76)+.8*aim);
    const yaw=mix(swivel,title ? .15 : -.16+.59*turn+display*.16+.145*Math.sin(fade(t,5.3,10.36)*6.28)+.075*Math.sin(this.track*.1)-.18*slope,pull);
    const pitch=mix(.04-.09*grow, title ? -.24 : -.29+.048*turn+.26*display,pull);
    const fit=sword ? 15.7 : focus.forearm ? 17.2 : focus.tool ? 14.6 : focus.end ? 10.75 : 7.7;
    const close=mix(4.05,fit,grow)+1.26*aim-.66*Math.sin(Math.PI*fade(t,.12,1.21));
    // Widen the lens through the reveal, descending to spectator height.
    const wide=title ? 23.9 : (this.bride ? 24.4 : 21.5)+1.1*turn+1.8*slope+7.7*display+1.25*aloft;
    if(s.enemy)target.set(this.track+5.4,ground(this.track)+10.2,0);
    camera.fov=mix(39,52,pull);
    camera.updateProjectionMatrix();
    const width=mix(2.9,sword ? 7.9 : focus.tool ? 8.1 : 6.3,grow);
    const dist=Math.max(s.enemy?31:0,mix(close,wide,pull),mix(width,25+17*display,pull)/(1.94*Math.tan(camera.fov*Math.PI/360)*camera.aspect));
    const elevation=Math.max(pitch,Math.asin(clamp((ground(this.track)+1.55+rise*1.85-target.y)/dist,-1,1)));
    camera.position.setFromSphericalCoords(dist,halfTurn-elevation,yaw).add(target);
    camera.position.y-=.17*kick;
    target.y+=.14*kick;
    camera.lookAt(target);
    if(s.enemy?.boss)bossCamera(camera,x);
    this.bride?.shot(t,camera,title,target,focus);
    if(this.bride && !title && !s.enemy && t>13.5){
      const k=fade(t,13.5,LINK);
      const start=camera.position.clone();
      const fov=camera.fov;
      bossCamera(camera,x);
      camera.position.lerp(start,1-k);
      camera.fov=mix(fov,camera.fov,k);
      camera.updateProjectionMatrix();
      camera.lookAt(goal.set(x+10,11,0).lerp(target,1-k));
    }
    this.lights(t);
    // Cockpit framing changes the distance after the arena camera is placed.
    // Keep the runway and the silhouette visible during the mechanical fold.
    this.crown(this.bride && t<5?0:t,camera,target,dist,focus,this.pilots);
    this.shadows(this.show.rig,fade(t,1.6,3.2),s);
    const hit=[.71,2.45,3.72,7.36,8.21,9.06,9.91,11.04].reduce((v,mark)=>v+Math.exp(-14*Math.abs(t-mark)),0);
    const strength=this.bride && t<5 ? 0 : hit;
    ps1.setFlash(strength*.23,strength*.18,strength*.105);
    ps1.begin();
    renderer.render(scene,camera);
    ps1.end();
    this.closeup?.(s.enemy?.boss ? mine : -1,true);
  }
}
