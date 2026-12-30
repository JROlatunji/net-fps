// A section of the wreck falls with the party. The fight is confined to its
// long axis, so the hips and knees can be read from the same camera.
import * as THREE from 'three';
import { V, mix, soft, clamp } from './doomkit.js';
import { Leviathan } from './leviathan.js';
import { hotdogMark } from './hotdogmark.js';
import { BALL_RADIUS, BOSS_RADIUS } from './ragdoll.js';

export const LINK = 6;
const seatAt = V(), from = V();
const halfTurn = Math.PI/2;
const fade = (t,a,b) => soft((t-a)/(b-a));

export class Arena {
  constructor({game,show,scene,time,camera,ps1,renderer,earth,stars,facing}) {
    Object.assign(this,{show,scene,time,camera,ps1,renderer,earth,stars,facing});
    const set = {
      game, keep:o=>o, mark:hotdogMark(1,128).map,
      shade:o=>new THREE.ShaderMaterial({...o, uniforms:{T:time,...o.uniforms}}),
      put:(g,m,parent,order)=>{
        const mesh=new THREE.Mesh(g,m);
        mesh.frustumCulled=false;
        mesh.renderOrder=order;
        parent.add(mesh);
        return mesh;
      },
    };
    this.foe=new Leviathan(set);
    earth.position.y=-349;
    this.foe.root.rotation.y=0.46;
    scene.add(this.foe.root);
    const add=(geo,mat,x,y,z)=>{
      const m=new THREE.Mesh(geo,mat);
      m.position.set(x,y,z);
      scene.add(m);
      return m;
    };
    const gold=new THREE.MeshBasicMaterial({color:0xffc852});
    const light=new THREE.MeshBasicMaterial({color:0x72faff});
    const metal=game.lambert({color:0x414365});
    const dark=game.lambert({color:0x171727});
    const box=(material,w,h,d,...at)=>add(new THREE.BoxGeometry(w,h,d),material,...at);
    box(dark,40,1.4,10,0,-0.84,0);
    for (let i=-5;i<5;i++) {
      const x=i*4+2;
      box(metal,3.91,0.34,10,x,-0.17,0);
      box(metal,3.76,0.76,0.26,x,-0.81,4.96);
      box(light,2.68,0.11,0.12,x,-0.64,5.1);
      for (const z of [-4.3,4.3]) box(gold,3.93,0.06,0.15,x,0,z);
      for (let j=0;j<4;j++) box(dark,0.42,0.07,0.65,x-1.5+j,0,3.75).rotation.y=0.4;
    }
    for (const x of [-20,20]) {
      box(metal,0.98,2.8,10,x,0,0);
      for (const z of [-4.5,4.5]) box(gold,0.3,3.2,0.31,x,0,z);
    }
    this.projectile=add(new THREE.IcosahedronGeometry(BALL_RADIUS,1),gold,0,0,0);
    this.blast=add(new THREE.RingGeometry(0.81,1,18),
      new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),0,0,4);
    this.shadows=[0,9,12].map(index=> {
      const m=add(new THREE.CircleGeometry(1,12),new THREE.MeshBasicMaterial({
        color:0x070718,transparent:true,opacity:0.53,depthWrite:false}),0,0.04,0);
      m.rotation.x=-halfTurn;
      m.userData.body=index;
      return m;
    });
  }

  pose({parts,link},title) {
    const {show}=this;
    const core=show.rig.units[0];
    // The empty chassis deploys between two ranks of powered guests.
    const turn=fade(link,4.68,LINK);
    const base=parts[0];
    core.travel.position.set(base[0],base[1],0);
    core.travel.rotation.set(-base[2],title ? 0.75 : turn*halfTurn,0,'YXZ');
    core.frame.scale.setScalar(Math.max(0.001,fade(link,0.92,2.21)));
    core.burst.visible=false;
    for (const u of show.rig.units.slice(1)) {
      const {travel,frame,body,seat,rider,depth}=u;
      const [x,y,a]=parts[body];
      const k=clamp((link-u.start)/(u.lock-u.start));
      const dock=fade(k,0.43,1);
      const grow=fade(k,0.18,0.72);
      const side=Math.sign(depth);
      const chain=Math.floor((body-1)/3);
      const arm=chain<2;
      const lower=!!u.end;
      const opening=title ? 0.75 : turn*halfTurn;
      const spread=title ? 0.8 : Math.cos(opening);
      // During play these are the actual solved positions, including hinge
      // error under load. Depth separates the two sides of the same plane.
      travel.position.set(x-depth*spread,y,depth*Math.sin(opening));
      travel.rotation.set(-a*dock,opening*dock-0.24*side*(1-dock),side*0.51*Math.sin(k*Math.PI),'YXZ');
      frame.visible=grow>0;
      frame.scale.setScalar(Math.max(grow,0.001));
      if (lower) u.end.rotation.x=a-parts[body+1][2];
      rider.position.copy(seat.position).multiplyScalar(frame.scale.x);
      const h=arm ? 11.6 : 6.94;
      from.set(base[0]-side*(lower ? 6.22 : 2.28),h+0.26*Math.sin(3*link+u.station),lower?1:2);
      seat.getWorldPosition(seatAt);
      travel.position.addScaledVector(from.sub(seatAt),1-dock);
      if (k<1 || !u.locked) show.fold(u,link,k);
      u.locked=k===1;
      const age=link-u.lock;
      u.burst.visible=age>=0 && age<0.49;
      if (u.burst.visible) {
        u.burst.position.copy(travel.position);
        u.burst.position.z+=1.55;
        u.burst.scale.setScalar(0.25+5*age);
        u.burst.children[0].material.opacity=1-2*age;
      }
    }
  }

  draw(s,title=false) {
    const {time,foe,camera,ps1,renderer,scene,earth,stars,facing}=this;
    const [x,y]=s.parts[0];
    const [bx,by]=s.boss;
    const link=s.link;
    const t=s.t+link+s.end;
    time.value=t;
    this.pose(s,title);
    const age=s.hit ? s.t+s.end-s.hit[0] : 10;
    const hit=Math.exp(-8*age);
    foe.root.visible=link>5;
    foe.act(t,s.enemy ? 'idle' : 'die',s.enemy ? 0 : s.end);
    // The jaw and eyes extend well beyond the radius of its neck.
    const scale=0.67*BOSS_RADIUS/foe.u.headR.value;
    foe.root.scale.setScalar(scale);
    foe.root.position.copy(foe.u.headAt.value).applyQuaternion(foe.root.quaternion)
      .multiplyScalar(-scale).add(V(bx,by,0));
    foe.u.open.value=0.11+0.04*Math.sin(t*2)+0.68*s.wind+(s.lunge?0.6:0);
    foe.u.glow.value=1+2.8*s.wind;
    foe.u.hurt.value=s.hit?.[3]==='strike' ? hit : 0;
    if (!s.enemy) foe.root.position.y-=s.end*s.end*3;
    this.projectile.visible=!!s.balls.length;
    if (s.balls.length) this.projectile.position.set(...s.balls[0]);
    this.blast.visible=age<0.4;
    if (this.blast.visible) {
      this.blast.position.set(s.hit[1],s.hit[2],3.6);
      this.blast.material.color.set(s.hit[3]==='hurt'?0xff5334:0x9dffff);
      this.blast.material.opacity=1-age/0.4;
      this.blast.scale.setScalar(0.5+age*8);
    }
    this.shadows.forEach((m,i)=>{
      const p=s.parts[m.userData.body];
      m.position.x=p[0];
      m.position.z=[0,1.07,-1.07][i];
      m.scale.set(i?1.68:3.4,i?1.42:2,1);
      m.material.opacity=i ? clamp(0.7-p[1]*0.15) : 0.24;
    });
    const pull=fade(link,4.8,6);
    const centre=mix(x,(x+bx)/2,pull);
    const wide=mix(19,Math.max(22,bx-x+17),pull);
    const dist=Math.max(title?32:mix(23,29,fade(link,0.6,3)),wide/(0.66*camera.aspect));
    camera.position.setFromSphericalCoords(dist,1.38,title ? 0.18 : 0.41*pull);
    camera.position.add(V(centre,7+hit*0.27*Math.sin(t*96),0));
    camera.lookAt(centre,7,0);
    stars.rotation.y=t*0.016;
    facing.update(camera,earth.position,340,0,{hold:true});
    ps1.setFlash(0.26*hit,0.15*hit,0.09*hit);
    ps1.begin();
    renderer.render(scene,camera);
    ps1.end();
  }
}
