// The entire pose is a function of scene time, including when seeking back
// through a lock. No simulated velocities or per-frame ownership changes.
import * as THREE from 'three';
import { covenant, group } from './covenant.js';
import { GotCake } from './gotcake.js';
import { V, soft, mix, some, clamp } from './doomkit.js';

const BASE_DURATION = 16.5;
const step = (t, a, b) => soft((t-a)/(b-a));
const offset = V(), head = V(), target = V();
const inverse = new THREE.Quaternion();
const up = V(0,1,0);
const start = [2.43, 6.92, 7.26, 4.49, 4.83];

export class Combine {
  constructor(game, split = false) {
    this.people = Object.assign(new GotCake(), { game, root: new THREE.Group(), crew: [] });
    this.people.board();
    this.rig = covenant(this.people.crew, opts => game.lambert(opts), split, game.bridal);
    this.root = this.rig.root;
    // The eight-player cut follows the ring carrier for two extra seconds.
    this.extra = this.rig.clasp ? 2 : 0;
    this.duration = BASE_DURATION + this.extra;
    for (const u of this.rig.units) {
      const { n, pilot, travel } = u;
      u.start = split ? 1 + 0.34*(n%5) + (n<5 ? 1.38 : 0) : start[n] ?? (u.feathers ? (n===5 ? 9.03 : 9.31) :
        u===this.rig.clasp ? 11.02 : 8.98 + 0.18*Math.abs(u.angle));
      u.lock = u.start + (n < 5 ? 1.63 : 1.32);
      if (pilot) {
        // Only the heads are left under GotCake's powered suits.
        pilot.kit?.bare();
        u.rider = group(travel);
        u.rider.add(pilot.f.root);
        if (split) {
          u.collar=new THREE.Mesh(new THREE.CylinderGeometry(.091,.16,.22,8),game.lambert({color:u.colors[0]}));
          u.collar.position.set(0,-.086,-.028);
          u.rider.add(u.collar);
        }
        const flame = new THREE.MeshBasicMaterial({ color:u.colors[4], transparent:true, depthWrite:false, blending:THREE.AdditiveBlending });
        const nozzle = new THREE.ConeGeometry(0.13,1,5).rotateX(Math.PI).translate(0,-0.5,0);
        u.jets = ['FootR','FootL'].map(name => {
          const m = new THREE.Mesh(nozzle,flame);
          u.rider.add(m);
          return { m, bone:pilot.bones[name]?.b };
        });
      }
      u.burst = this.burst(u);
    }
  }
  burst(u) {
    const fx = group(this.root);
    const flash = new THREE.MeshBasicMaterial({ color: u.colors[4], blending: THREE.AdditiveBlending,
      transparent: true, depthWrite: false, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.97,1,40), flash);
    const sparks = new THREE.InstancedMesh(new THREE.OctahedronGeometry(), flash, 28);
    const m = new THREE.Object3D();
    for (let i=0; i<sparks.count; i++) {
      const a = i*2.4;
      m.position.set(Math.cos(a), Math.sin(a), some(i,8)-0.5).multiplyScalar(0.54+some(i,3));
      m.quaternion.setFromUnitVectors(up, offset.copy(m.position).normalize());
      m.scale.set(0.018,0.1+some(i)*0.21,0.018);
      m.updateMatrix();
      sparks.setMatrixAt(i,m.matrix);
    }
    fx.add(sparks,ring);
    return fx;
  }
  // Tuck the limbs, close the armour over them, keep the same head bone
  // in the socket throughout. Measure in figure space even when paused.
  fold(u, t, k) {
    const { pilot:o, rider, n } = u;
    const lean = Math.sin(t*3+n);
    const tuck = step(k,0,0.52);
    const spin = (b,x,y=0,z=0) => this.people.spin(o,b,x,y,z);
    // Wind up, cross both arms, then throw them open before folding.
    const cross=u.guards ? step(t,0,.43)*(1-step(t,.58,.85)) : 0;
    const flare=u.guards ? step(t,.52,.86)*(1-step(t,1.17,1.64)) : 0;
    spin('Spine', 0.07+0.42*tuck+.21*cross-.22*flare);
    spin('Head', -0.09-0.42*tuck, 0.12*Math.sin(t+n)*(1-tuck));
    for (const s of [-1,1]) {
      const a = s===1 ? 'L' : 'R';
      spin('UpperArm'+a, mix(0.14,-1.13,tuck)-1.08*cross,-s*.46*cross,
        s*(mix(0.28+0.1*lean,-0.19,tuck)+flare*(1.24+.31*s)));
      spin('Forearm'+a,-0.54-0.92*tuck-.81*cross+.43*flare,0,-s*(0.37*tuck+1.25*cross));
      spin('Thigh'+a, mix(-0.38+s*0.24*lean,-1.42,tuck),0,s*0.17);
      spin('Shin'+a, 0.55+1.56*tuck);
    }
    const close = u.guards ? step(k,0.32,0.60) : step(k,0.28,0.68);
    if (u.collar) u.collar.visible=close<.8;
    o.kit?.show(close < 1);
    o.kit?.move(t,1-close);
    const f = o.f.root;
    f.scale.setScalar(mix(1,0.04,close));
    // The head stays full size as the rest of the suit telescopes away.
    o.bones.Head.b.scale.setScalar(mix(1,(n===0 ? 3.4 : 2.95)*u.size,close) / f.scale.x);
    f.position.set(0,0,0);
    f.position.copy(rider.worldToLocal(o.bones.Head.b.getWorldPosition(head))).negate();
    f.position.y -= close*0.23;
    f.position.z += close*0.21 + (u.guards ? 0.08*Math.sin(close*Math.PI) : 0);
    for (const {m,bone} of u.jets) {
      m.visible = Boolean(bone) && k<0.38;
      if (!m.visible) continue;
      m.position.copy(rider.worldToLocal(bone.getWorldPosition(head)));
      m.position.y -= 0.05;
      m.rotation.x = 0.34;
      m.scale.y = (1.2+0.3*Math.sin(t*42+n)+1.6*step(t,1.9,2.7))*(1-step(k,0,0.38));
      m.material.opacity = 0.43;
    }
    rider.visible = n !== 0 || t < 11.73 + this.extra;
  }
  unit(u,t) {
    const { n, travel, frame, seat, side:s, arm, angle, pilot } = u;
    const k = clamp((t-u.start)/(u.lock-u.start));
    const deploy = step(k,0.25,0.79);
    const dock = step(k,u===this.rig.clasp ? 0.07 : 0.57,1);
    const finish = t-this.extra;
    const salute = step(finish,11.85,12.68) - step(finish,12.82,14.02);
    const guard = step(finish,12.82,14.02);
    const breath = Math.sin(2.5*t);
    const hit = t-u.lock;
    const recoil = hit < 0 ? 0 : Math.sin(hit*23)*Math.exp(-hit*8);
    const fly = step(t,1.96,3.72);
    const wind = Math.sin(t*2.4+n)*0.14;
    const sign = n%2 ? -1 : 1;
    const row = Math.ceil(n/2);
    // Wide formation, then peel away from the lead in pairs.
    const spread = 1.54*row;
    target.set(sign*spread, 1+wind+row*0.29, 3-row*0.93);
    frame.visible = deploy > 0;
    const size = Math.max(0.001,deploy);
    frame.scale.set(size, size*(0.38+0.62*deploy), size);
    if (!n) {
      target.lerp(offset.set(0,3.03,0.84),step(k,0.04,1));
      travel.rotation.y = -0.45*Math.sin(Math.PI*k);
    } else if (n < 5) {
      target.lerp(offset.set(s*(arm ? 7 : 5.62), arm ? 0.87 : -4.35, 2.4+wind),fly);
      const gather = step(t,u.start-0.28,u.start+0.66);
      target.x -= s*gather*(arm ? 0.5 : 1.1);
      target.y += wind + (arm ? 0.1 : -0.25)*gather;
      const brace = step(k,0.32,1);
      travel.rotation.set(0, -s*0.46*(1-dock)*fly, s*(0.11+0.37*Math.sin(k*Math.PI))*fly);
      if (arm) {
        travel.rotation.x = -0.07*brace - 0.27*salute - (s<0 ? 0.11 : 0.02)*guard;
        travel.rotation.z += s*brace*(0.17+0.58*salute+0.045*breath-0.12*recoil);
        u.hinge.rotation.x = -brace*(0.26+(s<0 ? 0.23 : 0.18)*guard+0.91*salute);
        u.end.rotation.x = -0.74*u.hinge.rotation.x;
      } else {
        travel.rotation.x = -brace*(0.12+(s>0 ? 0.49 : 0.12)*guard+0.24*salute);
        travel.rotation.z += s*brace*(0.06+0.1*guard-0.09*recoil);
        u.hinge.rotation.x = -travel.rotation.x*1.45;
        u.end.rotation.set(travel.rotation.x*0.45,s*0.14,-travel.rotation.z);
      }
    } else if (u.feathers) {
      target.set(s*2.21, 3.96+wind, 0.9);
      target.lerp(offset.set(s*6.27,5.32+wind,0), fly);
      travel.rotation.y = -s*0.45*fly*(1-dock);
      travel.rotation.z = -s*(0.34*Math.sin(k*Math.PI)+0.08*recoil);
      u.feathers.forEach((pivot,i) => {
        // The blades stack along the flight axis, then spread from the top.
        const open = step(finish,11.93+i*0.09,13.01+i*0.09);
        pivot.rotation.y = s*(1.37*(1-open)+0.08);
        pivot.rotation.z = s*mix(0.14,0.54-0.3*i+0.037*breath,open);
      });
    } else if (u===this.rig.clasp) {
      target.set(0,4.28+wind,0.8);
      target.lerp(offset.set(10.4,10.1+wind,1.7),fly);
      target.lerp(offset.set(3.61,1.28+wind,6.24),step(t,10.3,10.95));
      travel.rotation.y = -0.46*(1-dock)*fly;
      travel.rotation.z = 0.21*Math.sin(k*Math.PI);
      u.band.rotation.x = 0.33*Math.sin(k*2*Math.PI);
      u.latches.forEach((l,i) => l.rotation.y = (i ? 1 : -1)*1.36*(1-step(k,0.58,1)));
    } else {
      const a = angle;
      // An arc behind the five, folding into the halo from the outside.
      const slot = a/0.45;
      target.set(-1.68*slot, 4.65-0.113*slot*slot+wind, -0.5);
      target.lerp(offset.set(-Math.sin(a)*9, 2.1+Math.cos(a)*9, -4), fly);
      travel.rotation.z = a*step(k,0.12,1);
      frame.rotation.x = -1.29*deploy*(1-step(t,12.14+0.14*Math.abs(a),13.27+0.14*Math.abs(a)));
    }
    // Offset the moving joint by its animated socket, not by the origin of
    // the mesh. At the last frame the joint sits on its actual pivot.
    travel.position.set(0,0,0);
    this.root.worldToLocal(seat.getWorldPosition(offset));
    if (u.rider) {
      u.rider.position.copy(offset).applyQuaternion(inverse.copy(travel.quaternion).invert());
      u.rider.quaternion.copy(frame.quaternion);
      if (u.hinge) u.rider.quaternion.multiply(u.hinge.quaternion);
    }
    travel.position.copy(target).sub(offset);
    if (n===0) travel.position.lerp(offset.set(0,0,0),dock);
    else if (n<5) travel.position.lerp(offset.set(s*(arm ? 3.02 : 1.07),arm ? 1.01 : -2.14,0),dock);
    else if (u.dock) travel.position.lerp(u.dock,dock);
    else travel.position.lerp(offset.set(-Math.sin(angle)*3.4,2.06+Math.cos(angle)*3.4,-1.84),dock);
    if (pilot) this.fold(u,t,k);
    const fx = u.burst;
    const ignite = t-u.start-0.68;
    const age = hit>=0 ? hit : ignite;
    fx.visible = age >= 0 && age < 0.55;
    if (fx.visible) {
      fx.position.copy(travel.position);
      if (hit < 0) this.root.worldToLocal(seat.getWorldPosition(fx.position));
      fx.position.z += 1;
      fx.scale.setScalar((n < 5 && hit>=0 ? 3.12 : 1.6)*(0.12+Math.sqrt(age*2)));
      fx.children[0].material.opacity = (1-age/0.55)**2;
    }
  }
  at(t) {
    const { units, mask, eyes, combs, halo, spine, rings, jewel } = this.rig;
    const finish = t-this.extra;
    this.root.position.y = 0.15*Math.sin(2*t) + 0.33*step(finish,13,13.85);
    this.root.rotation.y = 0.18*step(finish,13,14.2);
    for (const u of units) this.unit(u,t);
    const seal = step(finish,11.01,11.75);
    mask.visible = seal > 0;
    mask.position.set(0, -0.68*(1-seal), 0.65*(1-seal));
    mask.scale.y = Math.max(0.01,seal);
    eyes.visible = finish>=11.82;
    combs.forEach((m,i) => m.rotation.z = (i ? -1 : 1)*1.06*(1-step(finish,11.39,11.95)));
    spine.visible = halo.visible = t>8.94;
    spine.scale.setScalar(step(t,8.94,10.2));
    halo.scale.setScalar(step(t,8.94,10.2));
    halo.rotation.x = 1.57*(1-step(t,8.94,10.2));
    const catchRing = this.rig.clasp ? step(t,11.68,12.37) : 0;
    rings.forEach((m,i) => {
      m.position.x = (i ? 1 : -1)*(0.45+1.15*(1-step(t,3.43,4.06))+0.71*catchRing);
      m.scale.setScalar(1-0.24*catchRing);
    });
    jewel.scale.setScalar(step(t,3.82,4.16)*(1-catchRing));
  }
}
