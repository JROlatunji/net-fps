import * as T from 'three';
const R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }),
  scene = new T.Scene(),
  cam = new T.PerspectiveCamera(48, 16 / 9, 0.06, 180);
R.setSize(1152, 648);
scene.fog = new T.FogExp2(0x27365d, 0.031);
const { sin, cos, PI, exp, sqrt, abs, min, max, floor } = Math,
  tau = PI * 2,
  V = (...a) => new T.Vector3(...a),
  Y = V(0, 1, 0),
  Z = V(0, 0, 1),
  C = (c) => new T.Color(c),
  mix = (a, b, t) => a + (b - a) * t,
  sat = (x) => max(0, min(1, x)),
  s = (a, b, x) => {
    let u = sat((x - a) / (b - a));
    return u * u * (3 - 2 * u);
  },
  frac = (x) => x - floor(x),
  rnd = (i) => frac(sin(i * 34.676 + 78.25) * 27632.813);
let M = new T.Matrix4(),
  q = new T.Quaternion(),
  p = V(),
  v = V();
const flat = (c) => new T.MeshBasicMaterial({ color: c }),
  box = new T.BoxGeometry(),
  unit = new T.IcosahedronGeometry(1, 1),
  shaft = new T.CylinderGeometry(0.66, 1, 1, 7);
function pool(g, m, n) {
  let o = new T.InstancedMesh(g, m, n);
  o.frustumCulled = false;
  o.count = 0;
  scene.add(o);
  return o;
}
function make(o, pos, x, y, z, rot) {
  M.compose(pos, rot || q.identity(), v.set(x, y, z));
  o.setMatrixAt(o.count++, M);
}
function line(o, a, b, r, w = r) {
  let d = b.clone().sub(a),
    len = d.length();
  make(o, p.lerpVectors(a, b, 0.5), r, len, w, q.setFromUnitVectors(Y, d.normalize()));
}
function grad(stops) {
  let el = document.createElement('canvas');
  el.width = el.height = 128;
  let ctx = el.getContext('2d'),
    g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (let [x, c] of stops) g.addColorStop(x, c);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new T.CanvasTexture(el);
}
let shine = grad([
  [0, '#ffffff'],
  [0.11, '#ffffff99'],
  [0.36, '#ffffff34'],
  [1, '#ffffff00'],
]);
const halo = (c = 0x43cfff) =>
  new T.MeshBasicMaterial({
    color: c,
    transparent: true,
    blending: T.AdditiveBlending,
    map: shine,
    depthWrite: false,
  });
let plane = new T.PlaneGeometry(),
  glows = pool(plane, halo(), 2000),
  shadow = pool(
    plane,
    new T.MeshBasicMaterial({
      transparent: true,
      opacity: 0.94,
      map: grad([
        [0, '#000515'],
        [0.5, '#00031099'],
        [1, '#00000000'],
      ]),
      depthWrite: false,
    }),
    400,
  );
let down = new T.Quaternion().setFromAxisAngle(V(1, 0, 0), -PI / 2);
function glow(a, r, intensity = 1) {
  glows.setColorAt(glows.count, C(0x64dcff).multiplyScalar(intensity));
  make(glows, a, r, r, 1, cam.quaternion);
}
let still = pool(box, new T.MeshLambertMaterial(), 6000);
function block(x, y, z, w, h, d, col) {
  still.setColorAt(still.count, C(col));
  make(still, V(x, y, z), w, h, d);
}
let lit = pool(box, flat(0xffffff), 3000);
function strip(x, y, z, w, h, d, c) {
  lit.setColorAt(lit.count, C(c));
  make(lit, V(x, y, z), w, h, d);
}
scene.add(new T.HemisphereLight(0xc8ddff, 0x5e5777, 1.55));
let sun = new T.DirectionalLight(0xbceeff, 2.1);
sun.position.set(-4, 7, -6);
scene.add(sun);
function obj(geo, mat, x, y, z) {
  let a = new T.Mesh(geo, mat);
  scene.add(a);
  a.position.set(x, y, z);
  return a;
}
let sky = obj(
  new T.SphereGeometry(130, 48, 24),
  new T.ShaderMaterial({
    side: T.BackSide,
    vertexShader: `varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 dir;void main(){vec3 d=normalize(dir);float h=d.y+.43*d.x*d.x-.087;float k=exp(-abs(h)*39.);vec3 c=mix(vec3(.035,.055,.16),vec3(.002,.003,.013),smoothstep(0.,.34,h))+vec3(.07,.45,.99)*k+vec3(.74,.89,1.)*pow(k,5.);if(h<0.)c+=vec3(.03,.09,.16)*(.65+.3*sin(d.x*64.+sin(h*130.)));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,
  }),
  0,
  0,
  0,
);
let pts = [];
for (let i = 0; i < 5600; i++) {
  let a = rnd(i) * tau,
    h = rnd(i + 9000) * 0.85 + 0.07;
  pts.push(83 * cos(a), 83 * h, 83 * sin(a));
}
let stars = new T.Points(
  new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pts, 3)),
  new T.PointsMaterial({ color: 0xe1eeff, size: 0.108, fog: false }),
);
scene.add(stars);
block(0, -0.38, 13, 28, 0.6, 60, 0x0b1024);
for (let i = -7; i < 7; i++)
  for (let j = -8; j < 22; j++) {
    let x = i * 2 + 1,
      z = j * 2 + 1;
    block(
      x,
      -0.048,
      z,
      1.975,
      0.095,
      1.975,
      [0x414b66, 0x46506a, 0x39455c, 0x394660][floor(rnd(i * 50 + j) * 4)],
    );
    for (let k of [-1, 1]) {
      block(x + 0.81 * k, 0.001, z - 0.82, 0.05, 0.005, 0.18, 0x121b32);
      block(x, 0.001, z + 0.86 * k, 0.65, 0.005, 0.023, 0x1e2c43);
    }
    if (abs(x) == 7 || abs(x) == 13)
      strip(x, 0.008, z, 0.052, 0.01, 1.8, abs(x) == 7 ? 0xffb86e : 0x46fbea);
    if (j % 3 === 0 && i % 2 == 0)
      for (let k = 0; k < 6; k++)
        block(x - 0.7, 0.004, z - 0.6 + 0.077 * k, 0.33, 0.01, 0.042, 0x1a253c);
  }
for (let side of [-1, 1]) {
  for (let j = -3; j < 11; j++) {
    let x = side * 13,
      z = j * 4;
    block(x, 1.95, z, 2.7, 0.4, 4, 0x53617e);
    block(side * 14, 1, z, 0.27, 2, 4, 0x26304c);
    block(11.8 * side, 1, z, 0.28, 2.4, 0.32, 0x53647f);
    strip(side * 11.6, 2, z, 0.06, 0.06, 2.8, 0x5bf6ff);
    strip(side * 12.3, 1.735, z, 0.28, 0.04, 2, 0xffae4c);
    strip(side * 11.8, 1, z + 0.17, 0.095, 1.16, 0.05, 0xffb261);
  }
  for (let z of [-4, 5, 14, 23, 32])
    for (let l of [0, 1]) {
      let x = side * (4.6 + 1.26 * l);
      block(x, 0.63, z, 1.22, 1.26, 1.3, 0x273451);
      block(x, 0.62, z + 0.66, 0.95, 0.87, 0.05, 0x111a31);
      for (let k of [-1, 1]) block(x + 0.48 * k, 0.65, z, 0.12, 1.34, 1.42, 0x647490);
      strip(x, 0.28, z + 0.695, 0.51, 0.075, 0.03, 0xff9e48);
      strip(x, 0.99, z + 0.695, 0.64, 0.023, 0.03, 0xb2c9de);
    }
  for (let j = 0; j < 4; j++) {
    let x = side * (7 + j * 2.2);
    block(x, 2, -15, 2, 0.1, 10, 0x182443);
    for (let k = 0; k < 12; k++) strip(x, 2.06, -19 + k * 0.8, 1.9, 0.01, 0.05, 0xdc803c);
  }
}
for (let j = 0; j < 3; j++)
  obj(
    new T.CylinderGeometry(4 - 0.55 * j, 4 - 0.55 * j, 0.3, 32),
    new T.MeshLambertMaterial({ color: 0x737a96 }),
    0,
    0.13 + j * 0.3,
    -11,
  );
let ring = obj(new T.TorusGeometry(1.36, 0.072, 8, 72), flat(0xffeaff), 0, 2.55, -11);
obj(new T.TorusGeometry(1.44, 0.04, 8, 72), flat(0xd16cff), 0, 2.55, -11);
let aura = obj(plane, halo(0xbf43ff), 0, 2.5, -11);
aura.scale.setScalar(8);
for (let i = 0; i < 32; i++) {
  let x = 2.58 * sin((i * tau) / 32),
    z = -11 + 2.58 * cos((i * tau) / 32),
    h = 0.2 + 0.6 * rnd(i);
  strip(x, 0.85 + h / 2, z, 0.066, h, 0.066, 0xfec785);
  strip(x, 0.93 + h, z, 0.04, 0.13, 0.04, 0xfff6ac);
}
let light = new T.PointLight(0xc355ff, 34, 12);
light.position.set(0, 2, -9);
scene.add(light);
function joint(a, b, dir, len) {
  let d = b.clone().sub(a),
    h = sqrt(max(0.004, len * len - d.lengthSq() * 0.25));
  d.normalize();
  return a
    .clone()
    .lerp(b, 0.5)
    .addScaledVector(dir.addScaledVector(d, -dir.dot(d)).normalize(), h);
}
import { Devoted } from '../../../js/devoted.js';
import { Cult } from '../../../js/cultists.js';
import { Swarm } from '../../../js/leapsswarm.js';
const game = { ps1: { res: { value: new T.Vector2(840, 472) } } };
const cult = new Cult(game),
  kneeling = new Devoted(game, 220);
const air = {
  uniforms: {},
  glsl: 'vec3 mist(vec3 c,vec3 w,float most){return mix(c,vec3(.03,.07,.16),most*(1.-exp(-pow(length(w-cameraPosition)/33.,1.5))));}',
};
const pack = new Swarm(game, cult, 340, air);
scene.add(pack.root);
let prayers = [];
// Joint animation on the original runner's limb attributes, including its shell.
const parts = pack.parts
  .slice(0, 2)
  .map(({ geometry: g }) => ({ g, rest: g.attributes.position.clone(), n: g.attributes.sm.clone() }));
const rot = (x, y, z) => new T.Quaternion().setFromEuler(new T.Euler(x, y, z, 'YXZ'));
const axis = (a, b) =>
  new T.Quaternion().setFromUnitVectors(a.clone().normalize(), b.clone().normalize());
const rig = [];
for (const side of [-1, 1])
  for (const arm of [true, false]) {
    const A = arm ? V(side * 0.25, 0.95, 0.28) : V(side * 0.14, 0.92, -0.6);
    const B = arm
      ? side < 0
        ? V(-0.62, 0.74, 0.42)
        : V(0.6, 0.62, 0.14)
      : side < 0
        ? V(-0.34, 0.62, -0.18)
        : V(0.32, 0.52, -0.72);
    const D = arm
      ? side < 0
        ? V(-0.42, 0.16, 0.86)
        : V(0.44, 0.16, 0.3)
      : side < 0
        ? V(-0.3, 0.08, -0.6)
        : V(0.3, 0.12, -1.22);
    const ab = B.clone().sub(A),
      bd = D.clone().sub(B),
      l1 = ab.length(),
      l2 = bd.length();
    const indices = parts.map(({ g, rest }) => {
      let ids = [];
      let attr = g.attributes.limb;
      for (let j = 0; j < attr.count; j++)
        if (attr.getW(j) === (arm ? 1 : 2) && attr.getX(j) * side > 0) {
          let u = V().fromBufferAttribute(rest, j).sub(B);
          let f = u.dot(bd) / bd.lengthSq(),
            k = u.dot(ab) / ab.lengthSq();
          ids.push([j, s(-0.32, 0.26, f + k * 0.36), s(0.6, 0.96, f)]);
        }
      return ids;
    });
    rig.push({ side, arm, A, B, D, ab, bd, l1, l2, indices });
  }
const dust = pool(new T.OctahedronGeometry(), flat(0x8deaff), 1200);
const streaks = [];
for (let i = 0; i < 6; i++) {
  let g = new T.BufferGeometry(),
    arr = new T.BufferAttribute(new Float32Array(24 * 3), 3);
  g.setAttribute('position', arr);
  let ids = [];
  for (let j = 0; j < 22; j += 2) ids.push(j, j + 1, j + 2, j + 1, j + 2, j + 3);
  g.setIndex(ids);
  let o = obj(
    g,
    new T.MeshBasicMaterial({
      color: 0x81dfff,
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
    0,
    0,
    0,
  );
  o.frustumCulled = false;
  streaks.push(o);
}
const pulse = (t, a, b, c, d) => s(a, b, t) * (1 - s(c, d, t));
function pose(t, type) {
  let pitch = 0.035 * sin(t * tau * 2),
    yaw = 0,
    roll = 0,
    x = 0,
    y = 0.016 * sin(t * tau * 2),
    z = 0,
    shock = 0;
  let arms = [V(-0.43, 0.15, 0.87), V(0.46, 0.15, 0.33)],
    w = [0, 0],
    fly = 0;
  if (type === 1) {
    let prep = pulse(t, 0.23, 0.72, 0.74, 1.1),
      up = pulse(t, 0.75, 1.13, 1.34, 1.65),
      land = pulse(t, 1.5, 1.68, 1.74, 2.33);
    fly = max(0, 1 - ((t - 1.205) / 0.455) ** 2);
    z = -0.27 * prep + 2.12 * pulse(t, 0.73, 1.66, 2.12, 2.94);
    y += fly * 1.02 - 0.33 * prep - 0.32 * land;
    pitch += 0.66 * up - 0.21 * land - 0.16 * prep;
    shock = pulse(t, 1.6, 1.66, 1.68, 1.92);
    for (let i of [0, 1]) {
      let sign = 2 * i - 1;
      arms[i].lerp(V(sign * 0.74, 0.15, 0.67), prep).lerp(V(sign * 0.54, 2.25, 0.83), up);
      arms[i].lerp(V(sign * 0.49, -0.25, 1.03), pulse(t, 1.33, 1.56, 1.58, 1.68));
      arms[i].lerp(V(sign * 0.6, 0.115, 1.08), pulse(t, 1.48, 1.66, 2.1, 2.72));
      w[i] = pulse(t, 1.31, 1.5, 1.63, 1.77);
    }
  } else {
    const rapid = type === 2;
    const beats = rapid ? [0.65, 1.01, 1.31, 1.63, 2.12] : [0.96, 1.61];
    z = (rapid ? 1.87 : 1.23) * pulse(t, 0.34, rapid ? 2.15 : 1.68, 2.26, 2.95);
    for (let j = 0; j < beats.length; j++) {
      const side = j % 2,
        i = side ? 1 : 0,
        sign = side ? 1 : -1,
        r = (t - beats[j]) / (rapid ? 0.65 : 1);
      const wind = pulse(r, -0.59, -0.24, -0.18, 0.01),
        cut = pulse(r, -0.19, 0.015, 0.045, 0.26),
        follow = pulse(r, 0.005, 0.19, 0.2, 0.48);
      let sweep = pulse(r, -0.57, -0.22, 0.2, 0.63);
      let target = V(sign * 0.94, 1.32 + 0.18 * (j % 2), 0.06);
      target
        .lerp(V(sign * 0.26, 1.02, 1.36), s(-0.19, -0.01, r))
        .lerp(V(-sign * 0.61, 0.51, 0.94), s(-0.01, 0.2, r));
      arms[i].lerp(target, sweep);
      w[i] = pulse(r, -0.2, -0.045, 0.18, 0.33);
      yaw += sign * (-0.51 * wind + 0.19 * cut + 0.52 * follow);
      roll += sign * (0.23 * wind - 0.17 * follow);
      pitch += 0.18 * wind + 0.08 * cut - 0.14 * follow;
      x += sign * (0.2 * wind - 0.14 * follow);
      z += -0.28 * wind + 0.32 * cut + 0.12 * follow;
      y += -0.15 * wind + 0.09 * cut - 0.12 * follow;
      shock += pulse(r, -0.02, 0.03, 0.04, 0.19);
    }
  }
  const Q = rot(-pitch, yaw, roll),
    center = V(0, 0.95, 0),
    P = V(x, y, z).add(center).sub(center.clone().applyQuaternion(Q));
  return { P, Q, arms, w, fly, x, y, z, shock };
}
function solve(rigpart, state) {
  let { side, arm, A, B, D, ab, bd, l1, l2 } = rigpart;
  let { P, Q, arms, w, fly, x, y, z } = state,
    i = side > 0 ? 1 : 0;
  let a = A.clone().applyQuaternion(Q).add(P);
  let d = arm ? arms[i].clone().add(V(x, max(y, 0), z)) : state.feet[i].clone().add(V(x, 0, z));
  if (!arm) d.lerp(V(x + side * 0.36, y + 0.52, z - 1.38), fly);
  let dir = d.clone().sub(a),
    L = min(l1 + l2 - 0.002, max(abs(l1 - l2) + 0.01, dir.length()));
  dir.normalize();
  d.copy(a).addScaledVector(dir, L);
  let bend = arm ? V(side, 0.34, -0.51) : V(side * 0.36, 0.04, 1);
  bend.addScaledVector(dir, -bend.dot(dir)).normalize();
  let h = (l1 * l1 - l2 * l2 + L * L) / (2 * L);
  let b = a
    .clone()
    .addScaledVector(dir, h)
    .addScaledVector(bend, sqrt(max(0, l1 * l1 - h * h)));
  let qa = axis(ab, b.clone().sub(a)),
    qb = axis(bd, d.clone().sub(b)),
    hand = arm ? rot(-w[i] * 0.24, -side * w[i] * 0.65, side * w[i] * 0.28) : rot(0.64 * fly, 0, 0);
  return { a, b, d, qa, qb, hand };
}
function skin(state, parts) {
  let inv = state.Q.clone().invert(),
    o = V(),
    n = V();
  for (const bone of rig) {
    let { b, d, qa, qb, hand } = solve(bone, state);
    for (let k = 0; k < 2; k++) {
      const { g, rest, n: normal } = parts[k];
      for (let [j, l, h] of bone.indices[k]) {
        let turn = qa.clone().slerp(qb, l);
        o.fromBufferAttribute(rest, j).sub(bone.B).applyQuaternion(turn).add(b);
        if (h > 0) {
          o.lerp(V().fromBufferAttribute(rest, j).sub(bone.D).applyQuaternion(hand).add(d), h);
          turn.slerp(hand, h);
        }
        o.sub(state.P).applyQuaternion(inv);
        n.fromBufferAttribute(normal, j).applyQuaternion(turn).applyQuaternion(inv);
        g.attributes.position.setXYZ(j, o.x, o.y, o.z);
        g.attributes.sm.setXYZ(j, n.x, n.y, n.z);
      }
      g.attributes.position.needsUpdate = g.attributes.sm.needsUpdate = true;
    }
  }
}
const heroes = Array.from({ length: 12 }, () => {
  const m = new Swarm(game, cult, 1, air);
  scene.add(m.root);
  return { m, geo: parts.map(({ rest, n }, i) => ({ rest, n, g: m.parts[i].geometry })) };
});
// Separate run cadence from the speed of the original icing effect.
for (let o of pack.parts.slice(0, 2))
  o.material.vertexShader = o.material.vertexShader.replace(
    'time * 13.',
    'time * (23. + 5. * who.y) + .4*sin(11.*time+who.y*31.)',
  );
const sparks = pool(new T.OctahedronGeometry(), flat(0xffd889), 800),
  rays = pool(shaft, flat(0xc0ffff), 30),
  hot = pool(plane, halo(0xff9c38), 30);
const cut = 3.2;
function reaction(t, k, hits) {
  let ph = t * 22 + k * 2;
  let yaw = 0.095 * sin(ph),
    pitch = 0.065 * cos(2 * ph),
    roll = 0.1 * sin(ph + 0.3);
  let x = 0,
    y = 0.052 * cos(ph * 2),
    z = 0,
    fly = 0;
  let arms = [],
    feet = [],
    w = [0, 0],
    phase = 1;
  for (let [time, sign, force] of hits) {
    let u = t - time;
    if (u < 0) continue;
    let kick = (1 - (1 - min(1, u / 0.093)) ** 3) * exp(-max(0, u - 0.093) * 7.3),
      crush = pulse(u, 0.14, 0.28, 0.32, 0.58);
    let push = (1 - (1 - min(1, u / 0.24)) ** 3) * (1 - s(0.3, 0.94, u));
    pitch += force * (0.74 * kick - 0.27 * crush);
    roll += force * sign * (0.52 * kick - 0.25 * crush);
    yaw += sign * force * (0.62 * kick - 0.17 * crush);
    x -= sign * force * 0.54 * push;
    z -= force * 1.45 * push;
    y += force * (0.28 * kick - 0.38 * crush);
    phase *= 1 - pulse(u, 0, 0.068, 0.36, 0.63);
    fly = max(fly, kick * 0.45 * force);
  }
  for (let j = 0; j < 2; j++) {
    let sign = j * 2 - 1,
      a = ph + PI * j;
    let hand = V(sign * 0.47, 0.136 + 0.42 * max(0, cos(a)) * phase, 0.61 + 0.4 * sin(a) * phase);
    let foot = V(sign * 0.32, 0.09 + 0.29 * max(0, -cos(a)) * phase, -0.79 - 0.39 * sin(a) * phase);
    for (let [time, side, force] of hits) {
      let u = t - time;
      if (u < 0) continue;
      let flail = pulse(u, 0.015, 0.137, 0.177, 0.355);
      hand.lerp(V(sign * 0.88, side === sign ? 1.39 : 0.91, 0.66), flail);
      hand.lerp(V(sign * 0.63, 0.12, 0.79), pulse(u, 0.2, 0.31, 0.38, 0.61));
      w[j] += flail;
      foot.z += 0.41 * pulse(u, 0.06, 0.21, 0.24, 0.54);
    }
    arms.push(hand);
    feet.push(foot);
  }
  let Q = rot(-pitch, yaw, roll),
    pivot = V(0, 0.95, 0),
    P = V(x, y, z).add(pivot).sub(pivot.clone().applyQuaternion(Q));
  return { x, y, z, Q, P, arms, w, feet, fly };
}
function place(t, k, group) {
  if (!group) return V(0.26 * sin(t * 4), 0, 3.95 * t);
  let lane = [-1.93, 1.85, 0, -2.95, 2.9][k];
  return V(
    lane * (1 - 0.33 * s(1.2, 3.15, t)) + 0.21 * sin(t * 5 + k),
    0,
    5.4 * t + [0.15, -0.13, -1.14, -2.6, -3.1][k],
  );
}
function impact(age, pos, side, strength) {
  if (age < -0.0667 || age > 0.64) return;
  let from = pos.clone().add(V(side * 3.5, 0.32, 5.6));
  if (false) {
    let a = s(-0.09, 0, age);
    line(rays, from.clone().lerp(pos, max(0, a - 0.53)), from.clone().lerp(pos, a), 0.012);
  }
  if (age < 0) return;
  let size = 1.98 * strength * (1 - s(0, 0.124, age));
  make(hot, pos, size, size, 1, cam.quaternion);
  glow(pos, 0.99 * (1 - s(0.03, 0.19, age)), 3);
  for (let j = 0; j < 53; j++) {
    let dir = V(side * -1.9 + 5 * (rnd(j + 6) - 0.5), 7 * rnd(j + 9) - 2.3, 5 * rnd(j + 321) - 3.8);
    let at = pos.clone().addScaledVector(dir, age * strength);
    at.y -= 6.8 * age * age;
    let r = 0.028 * (1 - s(0.05, 0.18 + 0.41 * rnd(j + 144), age));
    if (at.y < 0 || r < 0.001) continue;
    make(
      j % 3 === 0 ? sparks : dust,
      at,
      r * 0.54,
      r * (1.3 + 4 * rnd(j)),
      r * 0.54,
      q.setFromUnitVectors(Y, dir.normalize()),
    );
    if (j % 3) glow(at, 6 * r, 0.5);
  }
}
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
scene.add(cam);
let gun = new T.Group();
cam.add(gun);
let enamel = (c) => new T.MeshPhongMaterial({ color: c, specular: 0xbac9ff, shininess: 25 }),
  gold = enamel(0xfcb24e),
  black = enamel(0x181728),
  purple = enamel(0x6024af),
  ivory = enamel(0xfbf4eb),
  power = flat(0x77ffff),
  pink = flat(0xff75fa);
function piece(g, m, x, y, z) {
  let a = new T.Mesh(g, m);
  gun.add(a);
  a.position.set(x, y, z);
  return a;
}
function plate(x, y, z, w, h, d, m, r = 0.009) {
  return piece(new RoundedBoxGeometry(w, h, d, 2, r), m, x, y, z);
}
function tube(z, r, d, m, y = 0, x = 0) {
  let a = piece(new T.CylinderGeometry(r, r, d, 12), m, x, y, z);
  a.rotation.x = PI / 2;
  return a;
}
tube(-0.72, 0.043, 0.48, black);
for (let j = 0; j < 4; j++)
  tube(-0.94 + 0.044 * j, 0.05, 0.021, j == 0 ? gold : j == 1 ? power : purple);
plate(0, -0.023, -0.59, 0.123, 0.135, 0.43, purple, 0.026);
plate(0, 0.035, -0.59, 0.113, 0.055, 0.42, ivory);
for (let i = 0; i < 9; i++)
  plate(-0.059, 0.014, -0.756 + i * 0.023, 0.012, 0.043, 0.012, black, 0.002).rotation.x = -0.38;
plate(0, -0.014, -0.31, 0.15, 0.17, 0.347, black, 0.03);
plate(0, 0.015, -0.316, 0.155, 0.1, 0.305, purple, 0.02);
for (let z of [-0.486, -0.191]) plate(0, 0.012, z, 0.164, 0.111, 0.025, gold);
tube(-0.334, 0.032, 0.273, power, 0.018, -0.077);
for (let j = 0; j < 8; j++) tube(-0.46 + 0.036 * j, 0.035, 0.008, j % 3 ? purple : gold, 0.018, -0.077);
for (let j = 0; j < 2; j++)
  piece(new T.TorusGeometry(0.022, 0.003, 6, 32), gold, -0.079, -0.05, -0.36 + j * 0.027).rotation.y =
    PI / 2;
plate(0, 0.065, -0.42, 0.108, 0.026, 0.16, black);
for (let j of [-1, 1]) plate(0.044 * j, 0.105, -0.445, 0.014, 0.068, 0.038, gold).rotation.z = 0.18 * j;
plate(0, 0.139, -0.445, 0.09, 0.014, 0.038, ivory);
plate(0, 0.079, -0.733, 0.009, 0.037, 0.013, power);
plate(0, 0.079, -0.334, 0.087, 0.022, 0.036, power);
for (let i = 0; i < 4; i++)
  plate(-0.05, -0.082, -0.703 + i * 0.035, 0.058, 0.083, 0.033, i == 0 ? gold : black, 0.014);
plate(-0.018, -0.119, -0.65, 0.137, 0.069, 0.163, black, 0.029);
function sleeve(a, b, r, m) {
  let u = piece(
    new T.CylinderGeometry(r * 0.8, r, a.distanceTo(b), 10),
    m,
    ...a.clone().lerp(b, 0.5).toArray(),
  );
  u.quaternion.setFromUnitVectors(Y, a.clone().sub(b).normalize());
}
let wrist = V(-0.045, -0.136, -0.64),
  elbow = V(-0.44, -0.32, -0.23);
for (let [a, b, r, m] of [
  [0, 1, 0.086, black],
  [0.07, 0.16, 0.091, gold],
  [0.16, 0.19, 0.092, power],
  [0.2, 0.92, 0.108, purple],
  [0.45, 0.49, 0.103, ivory],
  [0.52, 0.55, 0.108, gold],
  [0.89, 1, 0.12, gold],
])
  sleeve(wrist.clone().lerp(elbow, a), wrist.clone().lerp(elbow, b), r, m);
let flash = new T.PointLight(0x73edff, 0, 2);
flash.position.z = -1;
gun.add(flash);
let fill = new T.DirectionalLight(0xffe2b8, 1.8);
fill.position.set(-4, 3, 4);
scene.add(fill);
const screen = document.createElement('canvas');
screen.width = 1152;
screen.height = 648;
const ctx = screen.getContext('2d');
const lanes = [-0.6, 1.1, 2.15, 0.28, -1.4, -2.4, -0.48, 1.4, 2.25, 1, -1.25, 0.1];
function moment(k) {
  return (21 + k * 18) / 30;
}
function loc(k, t) {
  let u = moment(k) - t,
    d = [6, 5, 4.5, 3.8, 5, 3.6, 4.5, 4, 3.3, 3.6, 3.2, 2.95][k];
  return V(
    lanes[k] + 0.29 * sin(k + 5 * t) + 0.8 * u * sin(k * 8),
    0,
    9 + 2 * t - d + 4.9 * min(0.24, -u),
  );
}
let shots = lanes.flatMap((_, k) => [0, 4, 8].map((j, i) => [moment(k) + j / 30, k, i]));
window.draw = (t, capture = true) => {
  let frame = Math.round(t * 30),
    past = shots.filter(([a]) => a <= t + 0.0001),
    [last, K, J] = past.at(-1) || [-2, 0, 0],
    age = max(0, t - last),
    kick = exp(-age * 22);
  for (let o of [sparks, dust, rays, glows, shadow, hot]) o.count = 0;
  cult.time.value = t * 1.21;
  pack.begin();
  let k = min(11, max(0, floor((t - 0.7) / 0.6))),
    next = min(k + 1, 11),
    blend = s(0.284, 0.604, t - moment(k));
  let target = loc(k, t).lerp(loc(next, t), blend);
  target.y = 1.04 + 0.08 * sin(t * 8);
  cam.position.set(0.75 * sin(t * 2.2), 1.56 + 0.036 * sin(13 * t), 9 + 2 * t);
  cam.lookAt(target);
  cam.rotateX(0.021 * kick + 0.13 * s(0, 0.63, 0.63 - t));
  cam.rotateZ(0.017 * sin(6 * t) + 0.009 * kick);
  cam.fov = 62 + 6 * s(0, 0.62, 0.62 - t) + 1.1 * kick;
  cam.updateProjectionMatrix();
  gun.position.set(
    0.237 + 0.009 * sin(9 * t),
    -0.214 + 0.009 * cos(11 * t) - 0.17 * (1 - s(0, 0.6, t)),
    -0.083 + 0.046 * kick,
  );
  gun.rotation.set(0.076 + 0.066 * kick, 0.112 + 0.009 * sin(7 * t), -0.075 + 0.032 * sin(6 * t));
  flash.intensity = 0.46 * kick;
  cam.updateMatrixWorld();
  for (let i = 0; i < 12; i++) {
    let h = heroes[i];
    h.m.begin();
    let u = t - moment(i),
      hits = [
        [moment(i), 1, 0.5],
        [moment(i) + 4 / 30, -1, 0.59],
        [moment(i) + 8 / 30, 1, 1.4],
      ];
    if (u < 0.75) {
      let base = loc(i, t),
        st = reaction(t, i, hits);
      skin(st, h.geo);
      let pos = st.P.clone().add(base),
        death = s(0.28, 0.72, u);
      pos.z -= death * 2;
      pos.y -= death * 1.6;
      h.m.put(
        pos,
        Z.clone().applyQuaternion(st.Q),
        Y.clone().applyQuaternion(st.Q),
        1 - 0.7 * death,
        0,
        0.37 + i * 0.043,
        true,
      );
      make(shadow, V(pos.x, 0.016, pos.z), 2.1, 2.64, 1, down);
    }
    h.m.end();
    for (let [time, side, force] of hits) {
      let at = loc(i, time).add(V(0.05 * side, 1.04, 0.32));
      impact(max(-1, t - time + 0.00001), at, side, force);
    }
  }
  for (let i = 0; i < 72; i++) {
    let j = i % 9,
      x = (j - 4) * 1.17 + 0.34 * sin(i + 4 * t),
      z = cam.position.z - 9 + 5.6 * s(0, 8, t) - 1.35 * floor(i / 9) + 0.85 * sin(i + 2 * t);
    let air = max(0, 1 - ((frac(t * 0.74 + rnd(i)) - 0.5) * 5) ** 2);
    let Q = rot(0.13 * sin(i + 21 * t), 0.13 * sin(t * 6 + i), 0.13 * cos(i + 19 * t));
    pack.put(
      V(x, 0.86 * air, z),
      Z.clone().applyQuaternion(Q),
      Y.clone().applyQuaternion(Q),
      0.95,
      1,
      rnd(43 + i),
      true,
    );
    make(shadow, V(x, 0.015, z), 1.9, 2.4, 1, down);
  }
  pack.end();
  let muzzle = gun.localToWorld(V(0, 0, -0.975));
  if (age < 0.066) {
    let end = target.clone();
    end.y += 0.09;
    line(rays, muzzle, end, 0.032);
    glow(muzzle, 0.41, 3);
    make(hot, muzzle, 0.44, 0.44, 1, cam.quaternion);
  }
  for (let o of [sparks, dust, rays, glows, shadow, hot]) {
    o.instanceMatrix.needsUpdate = true;
    if (o.instanceColor) o.instanceColor.needsUpdate = true;
  }
  sky.position.copy(cam.position);
  stars.position.copy(cam.position);
  R.render(scene, cam);
  ctx.drawImage(R.domElement, 0, 0);
  let vign = ctx.createRadialGradient(576, 324, 150, 576, 324, 685);
  vign.addColorStop(0, '#05021900');
  vign.addColorStop(1, '#040014b0');
  ctx.fillStyle = vign;
  ctx.fillRect(0, 0, 1152, 648);
  ctx.save();
  ctx.translate(576, 324);
  ctx.shadowColor = '#000';
  ctx.shadowBlur = 4;
  for (let i = 0; i < 4; i++) {
    ctx.rotate(PI / 2);
    ctx.fillStyle = 'white';
    ctx.fillRect(-1, 10 + kick * 8, 2, 6);
    if (age < 0.105) {
      ctx.rotate(0.785);
      ctx.fillStyle = J == 2 ? '#ffbf51' : '#fff';
      ctx.fillRect(-1.5, 5, 3, J == 2 ? 15 : 9);
      ctx.rotate(-0.785);
    }
  }
  ctx.fillStyle = 'white';
  ctx.fillRect(-1.5, -1.5, 3, 3);
  ctx.restore();
  function label(str, x, y, size, c = '#fff') {
    ctx.font = 'bold ' + size + 'px Arial';
    ctx.fillStyle = c;
    ctx.fillText(str, x, y);
  }
  ctx.fillStyle = '#110e28c4';
  ctx.fillRect(44, 533, 267, 76);
  ctx.fillStyle = '#f9cc7b';
  ctx.fillRect(44, 533, 4, 76);
  label('JAMAL   /   THE GROOM', 62, 556, 13, '#ffd685');
  label('ROYAL VOWS', 62, 583, 19);
  label('PLASMA AUTO RIFLE', 62, 599, 10, '#8afaff');
  label(String(42 - past.length).padStart(2, '0'), 225, 589, 42);
  ctx.fillStyle = '#f0ffff';
  ctx.fillRect(450, 39, 252, 4);
  if (!capture) return screen;
  return screen.toDataURL('image/jpeg', 0.95);
};
