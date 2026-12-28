import * as T from 'three';
import { castModel } from './cast.js';
import { carry, poise, readyTwirl, twirl } from './poise.js';
import { equipment } from './props.js';
import { moneyBurst } from './money.js';
import { rageBurst } from './mother.js';
import { flight, throws } from './party.js';
import { SPECIALS } from './audio.js';
import { BURST } from './ex-effects.js';
import { FIZZ, specialStats, LIGHT, HEAVY, PUSH, POP, ATTACKS } from './combat.js';

const pi = Math.PI;
const lerp = T.MathUtils.lerp;
function phase(c) {
  const special = c.act === POP;
  const a = special ? ATTACKS.pop : c.act === HEAVY ? ATTACKS.heavy : c.act === PUSH ? ATTACKS.push : ATTACKS.light;
  const t = c.actT / 1000;
  const active = special || [LIGHT, HEAVY, PUSH].includes(c.act);
  const u = active ? (t < a.at ? t / a.at : 1 + (t - a.at) / (a.time - a.at)) : 0;
  return { special, t, u, hit: Math.sin((Math.min(2, u) * pi) / 2), kick: Math.max(0, 1 - Math.abs(1 - u) * 3) };
}
// Positions in camera space. Each key holds xyz and wrist angles.
const poses = {
  maid:[[.32,-.25,-.51,-.46,0,.24],[.43,-.13,-.48,.35,0,-.68],[.09,-.16,-.63,-1.07,.36,.48],[-.22,-.27,-.54,-1.1,0,1.22]],
  flower:[[.26,-.24,-.47,-.37,0,.21],[.34,.05,-.43,.69,0,-.5],[.12,-.08,-.62,-1.1,0,.15],[.12,-.29,-.64,-1.41,0,.46]],
  ring:[[.32,-.26,-.54,-.82,.05,.21],[.42,-.15,-.44,.15,0,-.73],[.16,-.17,-.59,-1.24,.45,.84],[-.18,-.35,-.51,-1.23,.4,1.47]],
  bartender:[[.3,-.25,-.51,-.48,0,.35],[.39,-.12,-.46,.4,0,-.58],[.07,-.18,-.6,-1.11,.17,.67],[-.17,-.31,-.5,-1.27,0,1.23]],
  ex:[[.245,-.18,-.445,-.38,-.36,.34],[.42,.074,-.39,.14,0,-.62],[.042,-.09,-.59,-.18,-.29,.87],[-.19,-.26,-.51,-.46,-.24,1.52]],
  manager: [
    [0.31, -0.29, -0.55, -0.12, -0.4, 0.07],
    [0.28, -0.26, -0.46, 0.16, -0.59, 0.22],
    [0.09, -0.16, -0.73, -0.04, 0.06, 0],
    [0.21, -0.25, -0.59, -0.19, -0.33, -0.14],
  ],
  photo: [
    [0.31, -0.32, -0.55, -0.16, -0.18, 0.05],
    [0.24, -0.26, -0.52, 0, -0.12, 0.03],
    [0.12, -0.206, -0.53, 0, 0, 0],
    [0.14, -0.22, -0.45, 0.21, -0.02, -0.05],
  ],
  dj: [
    [0.29, -0.29, -0.52, -0.29, 0, 0.31],
    [0.39, -0.11, -0.48, 0.15, 0, -0.51],
    [0.08, -0.19, -0.62, -1.24, 0.25, 0.67],
    [-0.12, -0.32, -0.54, -1.15, 0.23, 1.31],
  ],
  caterer: [
    [0.27, -0.28, -0.51, -0.32, 0, 0.25],
    [0.37, -0.17, -0.42, 0.15, 0, -0.48],
    [0.13, -0.17, -0.65, -1.09, 0.17, 0.39],
    [0.01, -0.31, -0.61, -1.22, 0, 0.71],
  ],
  crasher: [
    [0.27, -0.31, -0.54, -0.52, 0, 0.34],
    [0.38, -0.12, -0.46, 0.24, 0, -0.48],
    [0.1, -0.25, -0.63, -1.15, 0.2, 0.65],
    [-0.11, -0.34, -0.57, -1.34, 0, 1.19],
  ],
};
const specials = {
  flower:[[-.23,-.26,-.53,-.4,0,.36],[.06,-.08,-.61,-1.3,0,.23],[.42,.08,-.44,-.3,0,-.73]],
  ring:[[.19,-.28,-.44,-.13,0,.43],[.06,-.1,-.42,-.14,.35,.07],[.11,-.16,-.45,-.31,-.38,.36]],
  bartender:[[.17,-.17,-.45,-.97,0,.3],[.035,-.055,-.22,-1.12,0,.03],[.04,-.048,-.23,-1.08,0,.01]],
  ex:[[.16,-.15,-.36,0,0,.62],[.29,-.01,-.46,-.08,-.38,-.17],[.4,-.08,-.41,-.22,0,-.81]],
  manager: [
    [0.43, -0.34, -0.49, -0.45, -0.93, -0.37],
    [0.32, -0.28, -0.63, -0.24, -0.88, -0.12],
    [0.29, -0.29, -0.62, -0.28, -0.8, 0],
  ],
  dj: [
    [0.14, -0.075, -0.45, 0.14, 0, 0.35],
    [0.13, -0.43, -0.54, -1.52, 0, 0.17],
    [0.18, -0.37, -0.53, -1.14, 0, 0.15],
  ],
  caterer: [
    [0.3, -0.23, -0.48, 0.05, 0, -0.27],
    [0.13, -0.14, -0.54, -1.34, 0.21, 0],
    [0.18, -0.185, -0.51, -1.37, 0.37, 0.05],
  ],
  toss: [
    [0.36, 0.06, -0.41, 0.94, 0, -0.44],
    [0.14, -0.02, -0.68, -1.23, 0, 0.15],
    [0.16, -0.49, -0.53, -1.63, 0, 0.08],
  ],
};
// At rest the next attack can be wound up without lifting both hands.
export function clawPose(c, left) {
  const striking = c.act === LIGHT || c.act === HEAVY;
  const activeLeft = striking ? c.claw === 2 : c.claw === 1;
  if (c.act === POP || left === activeLeft) return partyPose('ex', c);
  const guard = striking ? phase(c).hit : 0;
  const [x,y,z,...r] = poses.ex[0];
  return {p:[x + .045*guard, y - .07*guard, z + .025*guard], r};
}
export function partyPose(id, c) {
  if (!poses[id]) return null;
  const { special, u } = phase(c),
    [rest, ...attack] = poses[id];
  const [wind, contact, follow] = special ? specials[throws(id) ? 'toss' : id] : attack;
  const keys = [rest, wind, contact, follow, rest];
  const k = u === 0 ? Math.min(1, c.ch / 440) : u < 1 ? 2 * u : u < 1.32 ? 2 + (u - 1) / 0.32 : 3 + (u - 1.32) / 0.68;
  const i = Math.min(3, Math.floor(k)),
    v = keys[i].map((x, j) => lerp(x, keys[i + 1][j], T.MathUtils.smoothstep(k - i, 0, 1)));
  return { p: v.slice(0, 3), r: v.slice(3) };
}

// Additive edges around the sword without postprocessing or a dynamic light.
export function bladeGlow() {
  const halo = new T.Mesh(new T.CylinderGeometry(.043,.079,.52,6),
    new T.MeshBasicMaterial({ color: 0x51caff, transparent:true, opacity:.24,
      blending:T.AdditiveBlending, depthWrite:false }));
  halo.position.y=.389;
  return halo;
}
const itemMeshes = new Map();
function item(id) {
  if (!itemMeshes.has(id)) itemMeshes.set(id, new T.Mesh(equipment(id, false), new T.MeshLambertMaterial({ vertexColors: true })));
  return itemMeshes.get(id).clone();
}

// Third-person rigs only. The first-person camera uses partyPose and CastViewmodel.
export function outfit(f, id) {
  const bone = (n) => f.root.getObjectByName(T.PropertyBinding.sanitizeNodeName(n));
  const key = { maid:'maid',flower:'flower',ring:'ring',bartender:'bartender',dj: 'mic', crasher: 'bottle', caterer: 'tomato', photo: 'film', bestman: 'bestman' }[id];
  const hidden = (
    {
      dj: ['Cable', 'Coil', 'Lead'],
      crasher: ['Flail', 'Tip', 'Bottle'],
      caterer: ['Grenade', 'Tray'],
      bestman: ['Bottle'],
    }[id] ?? []
  )
    .map(bone)
    .filter(Boolean);
  const prop = key ? item(key) : null;
  if (prop) f.root.add(prop);
  if (id === 'ring') prop.add(bladeGlow());
  if(id==='flower'){
    const basket=item('basket');
    f.root.add(basket);
    f.basket=basket;
  }
  readyTwirl(f, id);
  const arms = ['R', 'L'].map((side) => {
    const upper = bone('UpperArm.' + side),
      fore = bone('Forearm.' + side),
      hand = bone('Hand.' + side);
    return {
      upper,
      fore,
      hand,
      foot: bone('Foot.' + side),
      a: fore.position.length(),
      b: hand.position.length(),
      bind: [upper, fore, hand].map((b) => b.quaternion.clone()),
    };
  });
  const bottle = id === 'groom' ? bone('Bottle') : null;
  f.guest = { arms, prop, hidden, camera: bone('Camera'), bottle, bottleBind: bottle?.quaternion.clone() };
}

// Work in model space so an avatar turning, falling or riding the ferry
// carries the entire pose with it. Only bone rotations change.
const axis = new T.Vector3(),
  dir = new T.Vector3(),
  rotation = new T.Quaternion(),
  parent = new T.Quaternion();
const shoulder = new T.Vector3(),
  wrist = new T.Vector3(),
  elbow = new T.Vector3(),
  palm = new T.Vector3();
const inverseRoot = new T.Matrix4(),
  local = new T.Matrix4(),
  stride = new T.Vector3();
function position(bone, out) {
  bone.updateWorldMatrix(true, false);
  return out.setFromMatrixPosition(bone.matrixWorld).applyMatrix4(inverseRoot);
}
function pointBone(bone, bind, direction) {
  local.multiplyMatrices(inverseRoot, bone.parent.matrixWorld);
  parent.setFromRotationMatrix(local);
  dir.copy(direction).normalize().applyQuaternion(parent.invert());
  axis.set(0, 1, 0).applyQuaternion(bind);
  bone.quaternion.copy(rotation.setFromUnitVectors(axis, dir)).multiply(bind);
  bone.updateWorldMatrix(false, false);
}

// Reach for the grip with a soft elbow, bending slightly out and behind.
// (out: how far the elbow's thrown out to the side, for a hand on a hip)
function reach(arm, side, out = 0) {
  const { upper, fore, hand, a, b, bind } = arm;
  const distance = T.MathUtils.clamp(wrist.length(), Math.abs(a - b) + 0.015, a + b - 0.009);
  wrist.normalize();
  const along = (a * a - b * b + distance * distance) / (2 * distance);
  elbow.set(side * (0.48 + 0.6 * out), -0.84 + 0.7 * out, -1 + 0.55 * out);
  elbow
    .addScaledVector(wrist, -elbow.dot(wrist))
    .setLength(Math.sqrt(Math.max(0, a * a - along * along)))
    .addScaledVector(wrist, along);
  wrist.multiplyScalar(distance).sub(elbow);
  pointBone(upper, bind[0], elbow);
  pointBone(fore, bind[1], wrist);
  pointBone(hand, bind[2], palm);
}

export function animateGuest(f, id, c) {
  const { arms, prop, hidden, camera, bottle, bottleBind } = f.guest;
  for (const b of hidden) b.scale.setScalar(0.0001);
  const { special, t, u, hit, kick } = phase(c ?? { act: 0, actT: 0 });
  const toss = special && throws(id);
  const wind = u < 1 ? Math.sin(u * pi) : 0;
  const sweep = special ? 0 : Math.max(0, Math.sin((u - 1) * pi));
  const running = f.blend.Run;
  // the bottle blew up in their hand: thrown up and back, shaken, a new one
  const blown = c?.sw > 0 && (id === 'groom' || id === 'bestman') ? FIZZ.replaceTime - c.sw / 1000 : null;
  const flung = blown === null ? 0 : T.MathUtils.smoothstep(blown, -0.03, 0.05) * (1 - T.MathUtils.smoothstep(blown, 1.1, BURST.look));
  const empty = blown !== null && blown < BURST.fresh;
  const gait = running + 0.65 * f.blend.Walk;
  f.root.updateWorldMatrix(true, false);
  inverseRoot.copy(f.root.matrixWorld).invert();
  const yaw = twirl(f, id); // (from here on, as if she faced forward)
  if (yaw) inverseRoot.premultiply(local.makeRotationY(-yaw));
  for (const [i, arm] of arms.entries()) {
    const side = i ? 1 : -1;
    // The Father of the Bride's and the Mother of the Groom's clips have both their arms in them.
    if (id === 'manager' || id === 'mother') continue;
    position(arm.upper, shoulder);
    const swing = gait * T.MathUtils.clamp(-position(arm.foot, stride).z * 1.65, -0.26, 0.26);
    const bag = (id === 'photo' && i) || (id === 'dj' && !i);
    wrist.set(side * (bag ? 0.128 : 0.072), -0.49 + 0.115 * running + 0.36 * swing * swing, 0.075 + 0.115 * running + swing);
    palm.set(-side * 0.12, -0.92, 0.27 + running * 0.46 + swing);
    if(special && id==='bartender' && !i){
      wrist.lerp(axis.set(.14,.102,.245),hit);
      palm.set(.43,.64,-.48);
    } else if(special && id==='ex'){
      wrist.lerp(axis.set(side*.075,.13,.23),hit);
      palm.set(0,.94,.18);
    } else if (id === 'ex') {
      const attacking = c?.act === LIGHT || c?.act === HEAVY;
      const active = attacking && i === (c.claw === 2 ? 1 : 0);
      wrist.set(side*.09,-.38+.075*running,.24+swing*.42);
      palm.set(side*.18,-.46,.8);
      if (active) {
        wrist.lerp(axis.set(side*.25,.08,.12),wind)
             .lerp(axis.set(-side*.13,.02,.49),hit*hit)
             .lerp(axis.set(-side*.38,-.22,.28),sweep*.87);
        palm.set(-side*(.14+.62*sweep),-.46+.6*hit,.82);
      } else if (attacking) {
        wrist.lerp(axis.set(side*.09,-.42,.065),hit);
      }
    } else if(special && id==='ring' && i){
      wrist.lerp(axis.set(-.164,-.118,.22),hit);
    } else if(id==='flower' && i){
      wrist.set(.137,-.446,.156+.22*swing);
    } else if (id === 'photo' && (!toss || i)) {
      // Bring both hands with the independently animated camera.
      position(camera, wrist).sub(shoulder);
      if (i) wrist.add(axis.set(0.115, -0.058, -0.07));
      else wrist.add(axis.set(-0.154, 0, -0.045));
      palm.set(-side * 0.08, -0.02, 0.068);
    } else if (!i) {
      const loose = id === 'groom' || id === 'crasher';
      wrist.set(bag ? -0.1 : -0.054, (loose ? -0.459 : -0.39) + running * 0.08, 0.16 + (loose ? 0 : 0.094) + swing * 0.45);
      palm.set(0.02, -0.36, 0.78);
      if (toss) {
        if (camera)
          position(camera, wrist)
            .sub(shoulder)
            .add(axis.set(-0.154, 0, -0.045));
        const release = u < 1 ? T.MathUtils.smoothstep(u, 0.58, 1) : hit * hit;
        wrist.lerp(axis.set(-0.15, 0.16, 0.04), wind).lerp(axis.set(0.11, 0.012, 0.49), release);
      } else if (special && (bottle || id === 'bestman')) {
        // Bend the elbow below the bottle as its neck turns forward.
        wrist.lerp(axis.set(-0.12, -0.24, 0.23), wind).lerp(axis.set(0.1, -0.06, 0.395), hit * hit);
      } else if (special && id === 'dj') {
        wrist.lerp(axis.set(-0.13, 0.26, 0.18), wind).lerp(axis.set(0.11, -0.34, 0.34), hit * hit);
      } else {
        wrist.lerp(axis.set(-0.19, -0.085, -0.08), wind);
        wrist.lerp(axis.set(0.095, -0.05, 0.495), hit * hit);
        wrist.lerp(axis.set(0.33, -0.245, 0.29), sweep * 0.85);
      }
      palm.y += 0.42 * hit;
      palm.x += 0.31 * sweep;
    } else {
      // The free hand counterbalances a strike instead of copying a prop clip.
      wrist.lerp(axis.set(0.062, -0.44, 0.13), hit * 0.85);
    }
    const out = poise(f, id, i, wrist, palm, Boolean(c?.act));
    if (flung) {
      // the hand that held it flies up, wrung; the other shields the face
      const wring = 0.06 * Math.sin(blown * 24);
      wrist.lerp(i ? axis.set(-0.08, 0.1, 0.3) : axis.set(-0.3 + wring, 0.2, 0.06), flung);
      palm.lerp(i ? axis.set(-0.4, 0.8, 0.2) : axis.set(-0.35 - 3 * wring, 0.9, -0.2), flung);
    }
    reach(arm, side, out);
  }
  if (bottle) {
    bottle.scale.setScalar(empty ? 0.0001 : 1);
    // The bottle's local +Y runs from the neck to the heavy end.
    const tilt = special ? 0.32 - 1.89 * hit : 0.32 + 1.08 * hit + 1.16 * wind;
    pointBone(bottle, bottleBind, axis.set(-0.09 + 0.26 * sweep, -Math.cos(tilt), Math.sin(tilt)));
  }
  if(f.basket) {
    position(arms[1].hand,f.basket.position).y-=.065;
    f.basket.rotation.set(0,0,0);
    carry(f.basket,yaw);
  }
  if (!prop) return;
  if (empty) {
    prop.visible = false;
    return;
  }
  prop.visible = id === 'photo' ? toss && t < 0.3 : !(toss && t >= 0.3 && t < 0.74);
  position(arms[0].hand, prop.position);
  prop.position.addScaledVector(palm.set(0.02 + 0.31 * sweep, -0.36 + 0.42 * hit, 0.78).normalize(), 0.061);
  if(id==='flower' && !special && u>=1)prop.visible=false;
  if(id==='bartender' && special) {
    prop.position.y+=hit*.034;
    prop.rotation.set(hit*1.01,0,.33+.38*hit);
    return;
  }
  const angle = id === 'bestman' && special ? -1.56 * hit : id === 'dj' && special ? 2.2 * kick : 1.32 * hit - 0.7 * wind;
  prop.rotation.set(angle, 0, 0.26 - 0.58 * sweep);
  if (yaw) carry(prop, yaw);
}

const ring = new T.RingGeometry(0.938, 1, 36);
const colors = { maid:0xffacc6,ring:0xffd556,ex:0xff4667,bartender:0x62ff89,dj: 0xcf89ff, crasher: 0xffaf39, caterer: 0xffd02d, photo: 0x78faff };
// Folded petals with a split tip. Their front and back both show as they tumble.
function petalGeometry() {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute([
    0,-.62,0, -.31,-.2,.1, -.4,.19,.16, -.25,.47,.12,
    0,.36,.02, .25,.47,.12, .4,.19,.16, .31,-.2,.1, 0,0,-.09
  ], 3));
  g.setAttribute('color',new T.Float32BufferAttribute([
    .85,.34,.38, 1,.77,.75, 1,.88,.84, 1,1,1,
    1,.82,.79, 1,1,1, 1,.95,.95, 1,.84,.8, 1,.63,.61
  ],3));
  g.setIndex(Array.from({length:8},(_,i)=>[8,(i+1)%8,i]).flat());
  return g;
}
const petal = petalGeometry();
const blossomColors = [0xff659c,0xffedc9,0xffafbc,0xffce83,0xfffafa,0xe4baff];

function petalBurst(game,e,strength) {
  const preview = e.preview === true;
  const local = e.role === "flower" && game.flowerView?.root.visible && e.p === game.net.myId;
  const mat = new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false});
  const petals = new T.InstancedMesh(petal,mat,Math.round((preview ? 58 : 132)*strength));
  // A single expanding ground line marks the actual heal boundary.
  const rim = new T.Mesh(ring,new T.MeshBasicMaterial({color:0x85ffda,side:T.DoubleSide,transparent:true,depthWrite:false}));
  rim.rotation.x = -pi/2;
  rim.position.set(e.x,e.y+.055,e.z);
  petals.position.set(e.x,e.y,e.z);
  petals.frustumCulled = false;
  petals.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const inner = e.role === 'maid' || e.role === 'flower' ? new T.Mesh(ring,new T.MeshBasicMaterial({
    color:0xff90b6,side:T.DoubleSide,transparent:true,depthWrite:false,
  })) : null;
  if (inner) rim.add(inner);
  game.scene.add(petals,rim);
  const pose = new T.Object3D();
  const seeds = Array.from({length:petals.count},(_,i)=>{
    petals.setColorAt(i,new T.Color(blossomColors[i%blossomColors.length]));
    return {
      angle:i*2.39996, delay:(i%7)*.028,
      reach:.28+.72*((i*37)%89)/88,
      height:(preview ? .65:1.1)+((i*13)%31)/30*(preview?1.02:1.85),
      size:(preview ? .088 : local ? .135 : .22)*(.75+.64*((i*7)%17)/16)*strength,
    };
  });
  const draw = k => {
    rim.scale.setScalar(e.radius*(1-(1-Math.min(1,k*1.9))**3));
    if (inner) {
      inner.scale.setScalar(.63+.22*k);
      inner.material.opacity=.85*(1-k);
    }
    rim.material.opacity=.58*(1-k)**2;
    mat.opacity=1-T.MathUtils.smoothstep(k,.68,1);
    for (let i=0;i<seeds.length;i++) {
      const {angle,delay,reach,height,size}=seeds[i];
      const t=Math.max(0,(k-delay)/(1-delay));
      const a=angle+(2.6+reach)*t;
      const r=e.radius*reach*(1-(1-t)**3);
      const lift=4*t*(1-t);
      pose.position.set(Math.sin(a)*r,.12+height*lift+Math.sin(angle+t*13)*.09*lift,Math.cos(a)*r);
      pose.rotation.set(.83*Math.sin(angle+15*t),a+.85*Math.sin(angle+9*t),angle+7*t,'YXZ');
      pose.scale.setScalar(size*T.MathUtils.smoothstep(t,0,.16));
      pose.updateMatrix();
      petals.setMatrixAt(i,pose.matrix);
    }
    petals.instanceMatrix.needsUpdate=true;
  };
  draw(0);
  game.addEffect(1.32,draw,()=>{
    game.scene.remove(petals,rim);
    petals.dispose();
    mat.dispose();
    inner?.material.dispose();
    rim.material.dispose();
  });
  game.sound.sfx(SPECIALS[e.role]);
}

export function partyEffect(game, e) {
  if(e.k==='ringShot' && e.role==='flower'){
    const flower=flyingProp('flower');
    const yaw=Math.atan2(-e.dx,-e.dz);
    const time=Math.min(.24,.06+e.dist*.014);
    game.scene.add(flower);
    const draw=k=>{
      const d=lerp(Math.min(.56,e.dist),e.dist,k);
      const side=.14*(1-k)**3;
      flower.position.set(e.x+d*e.dx+side*Math.cos(yaw),
        e.y+d*e.dy+.21*Math.sin(k*pi)-.13*(1-k),e.z+d*e.dz-side*Math.sin(yaw));
      flower.rotation.set(.45*Math.sin(pi*k),yaw,-.48-1.08*k,'YXZ');
    };
    draw(0);
    game.addEffect(time,draw,()=>flower.removeFromParent());
    game.sound.sfx('daisy');
    if(e.hit) roseHit(game,e,time);
    return;
  }
  const shot = e.k === 'ringShot',
    role = shot ? 'photo' : e.role;
  const strength = shot ? 1 : specialStats(role, e.power).size;
  if (role === 'flower' && game.flowerView?.root.visible && e.p === game.net.myId)
    scatterHeal(game,strength);
  if (role === 'flower' || role === 'maid') return petalBurst(game,e,strength);
  if (role === 'manager') {
    moneyBurst(game, e, strength);
    return game.sound.sfx(SPECIALS.manager);
  }
  if (role === 'mother') return rageBurst(game, e);
  if (role === 'crasher') return beerBlast(game,e,strength);
  const group = new T.Group(),
    mat = new T.MeshBasicMaterial({ color: e.foam ? 0xfff2ba : colors[role], transparent: true, side: T.DoubleSide, depthWrite: false });
  const spray = e.foam || role === 'caterer',
    cone = spray || role==='ex';
  const geo = cone ? new T.RingGeometry(0.92, 1, 28, 1, pi / 2 - e.half, e.half * 2) : ring;
  for (let i = 0; i < (shot ? 3 : spray ? 6 : 4); i++) group.add(new T.Mesh(geo, mat));
  game.scene.add(group);
  group.position.set(e.x, e.y, e.z);
  if (shot) group.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), new T.Vector3(e.dx, e.dy, e.dz));
  else group.rotation.y = e.yaw;
  const petals = ['bartender','ring'].includes(role);
  const beads = petals || spray ? new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), mat, Math.round(42 * strength)) : null;
  if (beads) game.scene.add(beads);
  const life = shot ? 0.24 : 0.53;
  const draw = (k) => {
    mat.opacity = 0.88 * (1 - k * k);
    if (beads) {
      const transform = new T.Matrix4();
      for (let i = 0; i < beads.count; i++) {
        const a = spray ? e.yaw + Math.sin(i * 2.4) * e.half : i * 2.4;
        const f = spray ? Math.max(0, k * 1.52 - (i % 7) * 0.1) : k;
        const r = Math.min(1, f) * e.radius * (0.62 + (i % 5) * 0.09);
        const y = petals ? .1 + f*(1+(i%5)*.4) : spray ? 1.25 + Math.sin(i * 43) * 0.19 - 0.32 * f : 4 * f * (1 - f) * (1 + (i % 3));
        const s = strength * (0.038 + (i % 4) * 0.022);
        transform.makeScale(s, s, petals?s*.31:s).setPosition(e.x - Math.sin(a) * r, e.y + y, e.z - Math.cos(a) * r);
        beads.setMatrixAt(i, transform);
      }
      beads.instanceMatrix.needsUpdate = true;
    }

    group.children.forEach((m, i) => {
      const p = Math.min(1, Math.max(0, k * 1.55 - i * 0.11));
      if (shot) {
        const d = lerp(Math.min(e.dist, 0.76), e.dist, p);
        m.position.z = d;
        m.scale.setScalar(Math.min(0.17 * d, (e.heavy ? 0.43 : 0.29) + 0.14 * p));
      } else {
        m.rotation.x = -pi / 2;
        m.position.y = spray ? 1.36 - 0.32 * p + i * 0.037 : 0.11 + i * 0.24 * strength;
        m.scale.setScalar(e.radius * p);
      }
    });
  };
  draw(0);
  game.addEffect(life, draw, () => {
    group.removeFromParent();
    if (beads) {
      beads.removeFromParent();
      beads.geometry.dispose();
      beads.dispose();
    }
    mat.dispose();
    if (cone) geo.dispose();
  });
  game.sound.sfx(shot ? 'flash' : e.foam ? 'pop' : SPECIALS[role]);
}

function reel() {
  const g = new T.Group();
  const strip = new T.MeshBasicMaterial({ color: 0x2a172e, side: T.DoubleSide });
  const edge = new T.MeshBasicMaterial({ color: 0xffcf56, side: T.DoubleSide });
  for (let i = 0; i < 4; i++) {
    const r = 2.3 - i * 0.56;
    const band = new T.Mesh(new T.RingGeometry(r - 0.19, r, 24), strip);
    band.rotation.x = -pi / 2;
    g.add(band);
    const marks = new T.Mesh(new T.RingGeometry(r - 0.05, r, 24), edge);
    marks.rotation.x = -pi / 2;
    marks.position.y = 0.01;
    g.add(marks);
  }
  // Sprocket holes and frames along the unwinding film.
  const frames = new T.InstancedMesh(new T.BoxGeometry(0.074, 0.014, 0.036), edge, 144);
  for (let i = 0; i < 144; i++) {
    const a = (i * pi) / 18,
      r = 2.55 - Math.floor(i / 36) * 0.56;
    frames.setMatrixAt(i, new T.Matrix4().makeRotationY(-a + pi / 2).setPosition(r * Math.cos(a), 0.014, r * Math.sin(a)));
  }
  g.add(frames);
  const line = new T.Mesh(new T.BoxGeometry(5.4, 0.035, 0.18), strip);
  line.rotation.y = 0.52;
  g.add(line);
  return g;
}
// Extract the rigid prop from the first-person bind pose, excluding the hands.
function flyingProp(role) {
  const beer = role === 'crasher';
  const rose = role === 'flower';
  const asset = castModel(rose ? 'flowerHands' : beer ? 'crasherHands' : 'maidHands');
  if (!asset) return item(rose ? 'flower' : beer ? 'bottle' : 'maid');
  const key = rose ? 'Rose' : beer ? 'Beer' : 'Bouquet';
  if (!itemMeshes.has(key)) {
    const {geometry,material,skeleton} = asset.meshes[0];
    const stem = skeleton.bones.find(b => b.name === key);
    const keep = new Set([stem,...stem.children].map(b => skeleton.bones.indexOf(b)));
    const g = new T.BufferGeometry();
    const {position,normal,uv,skinIndex} = geometry.attributes;
    g.setAttribute('position',position);
    g.setAttribute('normal',normal);
    g.setAttribute('uv',uv);
    g.setIndex(Array.from(geometry.index.array).filter(i => keep.has(skinIndex.getX(i))));
    const prop = new T.Mesh(g,new T.MeshLambertMaterial({map:material.map,side:T.DoubleSide}));
    prop.position.copy(stem.getWorldPosition(new T.Vector3())).negate();
    const pivot = new T.Group();
    pivot.add(prop);
    pivot.rotation.set(0, Math.PI/2, -Math.PI/2, 'YXZ');
    const projectile = new T.Group();
    projectile.add(pivot);
    if (!beer && !rose) {
      const halo = new T.Mesh(new T.RingGeometry(.121,.128,32),
        new T.MeshBasicMaterial({color:0xffaac8,side:T.DoubleSide,transparent:true,opacity:.62,depthWrite:false}));
      halo.position.y = .15;
      projectile.add(halo);
    }
    itemMeshes.set(key,projectile);
  }
  return itemMeshes.get(key).clone();
}

let master;
export function updateFields(game, view) {
  const fields = (game.partyFields ??= new Map());
  for (const [key, c] of Object.entries(view)) {
    if (!key.startsWith('c:') || !c.field) continue;
    let obj = fields.get(key);
    if (!obj) {
      obj = new T.Group();
      obj.add(c.role === 'photo' ? item('film') : flyingProp(c.role), (master ??= reel()).clone());
      game.scene.add(obj);
      fields.set(key, obj);
    }
    const f = c.field,
      p = Math.min(1, f.age / flight);
    obj.position.set(lerp(f.ox, f.x, p), lerp(f.oy, f.y, p) + 5.2 * p * (1 - p), lerp(f.oz, f.z, p));
    // thrown; then a reel of film snaps open where it lands
    const did = obj.userData;
    if (!did.thrown) {
      did.thrown = true;
      game.soundAt?.('throw', obj.position.x, obj.position.z);
    }
    if (p === 1 && c.role === 'photo' && !did.sprung) {
      did.sprung = true;
      game.soundAt?.('trap', f.x, f.z);
    }
    const [projectile, trap] = obj.children;
    projectile.rotation.x = 2 * pi * p;
    projectile.position.y = 0.07;
    if (c.role === 'maid' || c.role === 'crasher') {
      // Begin in front of the thrower's near plane, at the outstretched hand.
      const yaw = Math.atan2(f.ox-f.x, f.oz-f.z);
      const lead = .56 * (1-p)**5;
      obj.position.x -= Math.sin(yaw)*lead;
      obj.position.z -= Math.cos(yaw)*lead;
      obj.position.x += Math.cos(yaw)*lead*.23;
      obj.position.z -= Math.sin(yaw)*lead*.23;
      projectile.rotation.set(.24*Math.sin(p*2*pi),yaw,.62+2*pi*p,'YXZ');
    }
    trap.visible = p === 1 && c.role === 'photo';
    if (trap.visible) {
      const { size } = specialStats('photo', f.power);
      trap.scale.setScalar(size * Math.min(1, (f.age - flight) * 6 + 0.1));
    }
    trap.rotation.y = f.age * 0.37;
  }
  for (const [key, obj] of fields)
    if (!view[key]?.field) {
      obj.removeFromParent();
      obj.traverse((m) => {
        if (m.isInstancedMesh) m.dispose();
      });
      fields.delete(key);
    }
}

// Beer Grenade: a low pressure ring, amber streaks and tumbling froth.
function beerBlast(game,e,strength) {
  const wave = new T.Mesh(ring,new T.MeshBasicMaterial({
    color:0xffd274,side:T.DoubleSide,transparent:true,depthWrite:false,
  }));
  wave.rotation.x=-pi/2;
  wave.position.set(e.x,e.y+.09,e.z);
  const spray = new T.InstancedMesh(new T.IcosahedronGeometry(1),
    new T.MeshBasicMaterial({transparent:true,depthWrite:false}),Math.round(100*strength));
  spray.frustumCulled=false;
  spray.position.set(e.x,e.y,e.z);
  const pose=new T.Object3D();
  const palette=[0xffb028,0xfff2c8,0xf27c18,0xffdf8d].map(c=>new T.Color(c));
  for(let i=0;i<spray.count;i++) spray.setColorAt(i,palette[i%4]);
  game.scene.add(wave,spray);
  const draw=t=>{
    wave.scale.setScalar(e.radius*(1-(1-t)**5));
    wave.material.opacity=.9*(1-t)**2;
    spray.material.opacity=1-T.MathUtils.smoothstep(t,.54,1);
    for(let i=0;i<spray.count;i++){
      const a=i*2.4, jet=i%4===0;
      const f=Math.min(1,t*(jet?2.2:1.1));
      const r=e.radius*(.05+.92*((i*37%97)/96)**1.9)*(1-(1-f)**3);
      const h=strength*(.55+(i*13%23)/9);
      pose.position.set(Math.sin(a)*r,.08+4*h*f*(1-f),Math.cos(a)*r);
      pose.rotation.set(-.7+f*1.5,a,i*3,'YXZ');
      const size=strength*(1-f)*(.12+.08*(i%3));
      pose.scale.set(size,size,jet?size*6:size);
      pose.updateMatrix();
      spray.setMatrixAt(i,pose.matrix);
    }
    spray.instanceMatrix.needsUpdate=true;
  };
  draw(0);
  game.addEffect(.87,draw,()=>{
    game.scene.remove(wave,spray);
    wave.material.dispose();
    spray.geometry.dispose();
    spray.material.dispose();
    spray.dispose();
  });
  game.sound.sfx('grenade');
}

// Small petal fragments and warm sparks start when the rose reaches a target.
function roseHit(game,e,delay) {
  const lifetime=.31;
  const mat=new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,depthWrite:false});
  const burst=new T.InstancedMesh(petal,mat,e.heavy?24:16);
  const d=Math.max(.24,e.dist-.12);
  burst.position.set(e.x+e.dx*d,e.y+e.dy*d,e.z+e.dz*d);
  burst.rotation.y=Math.atan2(-e.dx,-e.dz);
  burst.visible=false;
  const pose=new T.Object3D();
  for(let i=0;i<burst.count;i++) burst.setColorAt(i,new T.Color(i%2?0xff647b:0xffe59e));
  game.scene.add(burst);
  game.addEffect(delay+lifetime,k=>{
    const t=(k*(delay+lifetime)-delay)/lifetime;
    if(t<0)return;
    burst.visible=true;
    mat.opacity=1-t*t;
    for(let i=0;i<burst.count;i++){
      const a=i*2.4,r=(1-(1-t)**3)*(.21+.08*(i%6));
      pose.position.set(Math.cos(a)*r,Math.sin(a)*r-.28*t*t,.1*Math.sin(i));
      pose.rotation.set(0,i%2?t*8:0,a-pi/2);
      pose.scale.set(i%2?.13:.033,i%2?.16:.38,.1);
      pose.updateMatrix();
      burst.setMatrixAt(i,pose.matrix);
    }
    burst.instanceMatrix.needsUpdate=true;
  },()=>{
    burst.removeFromParent();
    burst.dispose();
    mat.dispose();
  });
}

// Close petals fly up from the basket. The world-space heal boundary remains
// visible to the rest of the party even when the caster is looking down.
function scatterHeal(game,strength) {
  const mat=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:T.DoubleSide});
  const petals=new T.InstancedMesh(petal,mat,Math.round(36*strength));
  const cross=new T.BoxGeometry(1,1,1);
  const signs=new T.InstancedMesh(cross,mat,14);
  const root=game.flowerView.root;
  for(const mesh of [petals,signs]){
    mesh.layers.mask=game.fpCam.layers.mask;
    mesh.frustumCulled=false;
    root.add(mesh);
  }
  for(let i=0;i<petals.count;i++) petals.setColorAt(i,new T.Color(blossomColors[i%3]));
  for(let i=0;i<14;i++) signs.setColorAt(i,new T.Color(0x75ffa0));
  const pose=new T.Object3D();
  const draw=t=>{
    mat.opacity=Math.min(1,t*8,(1-t)*4);
    for(let i=0;i<petals.count;i++){
      const a=i*2.4,u=Math.max(0,(t-.017*(i%9))/(1-.017*(i%9)));
      const r=(.21+.052*(i%6))*(1-(1-u)**3);
      pose.position.set(-.13*(1-u)+r*Math.cos(a),-.19+.48*u+.55*r*Math.sin(a),-.54-.36*u);
      pose.rotation.set(6*u+i,4*u,a+8*u);
      pose.scale.setScalar(.024+.008*(i%4));
      pose.updateMatrix();
      petals.setMatrixAt(i,pose.matrix);
    }
    for(let i=0;i<7;i++){
      pose.position.set(.32*Math.cos(2.4*i),-.23+t*.45+.12*Math.sin(i*4),-1);
      pose.rotation.set(0,0,0);
      for(let j=0;j<2;j++){
        pose.scale.set(j?.013:.049,j?.049:.013,.005);
        pose.updateMatrix();
        signs.setMatrixAt(i*2+j,pose.matrix);
      }
    }
    petals.instanceMatrix.needsUpdate=signs.instanceMatrix.needsUpdate=true;
  };
  draw(0);
  game.addEffect(.93,draw,()=>{
    root.remove(petals,signs);
    petals.dispose();
    signs.dispose();
    cross.dispose();
    mat.dispose();
  });
}

// With a gun in both hands (level 3's last fight: decksview.js), whatever the rest of them's doing. gun: arsenal.js's, pointing along -z
// rl: how far through loading it, or nothing; ca, co: s since a strike, and which
export function holdGun(f, gun, pitch, kick, { rl, ca = 9, co = 0 } = {}) {
  const arms = f.guest?.arms;
  if (!arms) return;
  if (f.guest.prop) f.guest.prop.visible = false;
  if (f.basket) f.basket.visible = false;
  f.root.updateWorldMatrix(true, false);
  inverseRoot.copy(f.root.matrixWorld).invert();
  position(arms[0].upper, shoulder);
  gun.position.set(-0.1, shoulder.y - 0.1, 0.3 - 0.055 * kick);
  // (loading: up across them, and the left hand down to their belt and back twice; a strike: it's out in front, or round, or up and down)
  const load = rl === undefined ? 0 : Math.sin(pi * Math.min(1, rl * 1.15) ** 0.8);
  const hit = ca < 0.68 ? Math.sin(pi * Math.min(1, ca / 0.47)) : 0;
  const out = Math.max(0, hit);
  gun.rotation.set(-pitch * (1 - load) - kick * 0.1 - 0.35 * load + 0.45 * out, pi, 0.5 * load, 'YXZ');
  gun.position.x -= 0.06 * out, (gun.position.y -= 0.12 * out);
  for (const [i, arm] of arms.entries()) {
    position(arm.upper, shoulder);
    wrist.set(0, i ? -0.09 : -0.14, i ? -0.17 : 0.14).applyQuaternion(gun.quaternion).add(gun.position);
    if (i && load) wrist.lerp(parent2.set(0.16, shoulder.y - 0.52, 0.12), load * (0.5 + 0.5 * Math.sin(rl * 13)));
    if (i && out) wrist.lerp(co === 1 ? parent2.set(0.45 - 1 * Math.min(1, ca / 0.4), shoulder.y + 0.02, 0.5) : co === 2 ? parent2.set(0.12, shoulder.y + 0.4 - 0.75 * Math.min(1, Math.max(0, ca - 0.1) / 0.2), 0.42) : parent2.set(0.1, shoulder.y - 0.02, 0.62), out);
    wrist.sub(shoulder);
    palm.set(i ? -0.6 : 0.1, 0.18, 1);
    reach(arm, i ? 1 : -1);
  }
}
const parent2 = new T.Vector3();
// Both hands to where you say, for arming.js: [right, left], in the figure's own space, and which way the fingers point; k: how much of the way there from where they are
export function handsTo(f, at, fingers, k) {
  const arms = f.guest?.arms;
  if (!arms || k <= 0) return;
  f.root.updateWorldMatrix(true, false);
  inverseRoot.copy(f.root.matrixWorld).invert();
  for (const [i, arm] of arms.entries()) {
    position(arm.upper, shoulder), position(arm.hand, parent2);
    wrist.copy(parent2).lerp(at[i], k).sub(shoulder);
    palm.set(0, -1, 0.2).lerp(fingers[i], k);
    reach(arm, i ? 1 : -1);
  }
}
