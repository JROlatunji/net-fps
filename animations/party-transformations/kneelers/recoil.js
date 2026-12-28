import * as T from 'three';
const R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }),
  scene = new T.Scene(),
  cam = new T.PerspectiveCamera(48, 16 / 9, 0.06, 180);
R.setSize(960, 540);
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
const dust = pool(new T.OctahedronGeometry(), flat(0x8deaff), 150);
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
const heroes = Array.from({ length: 6 }, () => {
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
  rays = pool(shaft, flat(0xfff3b1), 30),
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
  if (age < 0.034) {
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
window.draw = (T0) => {
  let group = T0 >= cut,
    t = group ? T0 - cut : T0;
  kneeling.root.visible = false;
  for (let o of [sparks, dust, rays, glows, shadow, hot]) o.count = 0;
  for (let h of heroes) h.m.begin();
  cult.time.value = T0 * 1.21;
  pack.begin();
  let cz = group ? 6.35 + 3.94 * t : 3.95 * t + 3.15;
  if (group) {
    cam.fov = 63;
    cam.position.set(0.29 * sin(3 * t), 1.25, cz);
    cam.lookAt(0, 0.91, cz - 5);
  } else {
    cam.fov = 43;
    cam.position.set(2.1 - 0.83 * t, 1.36, cz + 0.57);
    cam.lookAt(0, 1, cz - 3.37);
  }
  cam.updateProjectionMatrix();
  let timeline = group
    ? [
        [
          [0.43, 1, 0.95],
          [1.82, -1, 0.92],
        ],
        [
          [0.79, -1, 1],
          [2.16, 1, 0.88],
        ],
        [
          [1.08, 1, 0.78],
          [1.29, -1, 0.9],
          [2.53, 1, 1.14],
        ],
        [[1.59, -1, 1]],
        [[1.97, 1, 0.94]],
      ]
    : [
        [
          [0.54, -1, 1.06],
          [1.49, 1, 0.87],
          [1.76, -1, 0.91],
          [2.39, 1, 1.25],
        ],
      ];
  timeline.forEach((hits, k) => {
    let st = reaction(t, k, hits),
      base = place(t, k, group),
      h = heroes[k];
    skin(st, h.geo);
    let pos = st.P.clone().add(base);
    h.m.put(
      pos,
      Z.clone().applyQuaternion(st.Q),
      Y.clone().applyQuaternion(st.Q),
      1,
      0,
      0.37 + k * 0.11,
      true,
    );
    make(shadow, V(pos.x, 0.016, pos.z), 2.1, 2.64, 1, down);
    for (let [time, side, force] of hits) {
      let prev = reaction(time, k, hits);
      let loc = V(side * 0.2, 1.04, 0.49)
        .applyQuaternion(prev.Q)
        .add(prev.P)
        .add(place(time, k, group));
      impact(t - time, loc, side, force);
    }
  });
  for (let h of heroes) h.m.end();
  for (let i = 0; i < (group ? 54 : 10); i++) {
    let j = i % 9,
      sg = i % 2 ? 1 : -1;
    let x = group
      ? (j - 4) * 1.27 + 0.5 * sin(i + 4 * t)
      : sg * (2.36 + 0.26 * i + 0.38 * sin(i + 5 * t));
    let z = group ? 5.79 * t - 4.6 - 1.74 * floor(i / 9) + rnd(i) : 4.18 * t - 2.3 - 0.96 * i;
    let air = max(0, 1 - ((t - 1.1 - rnd(411 + i) * 2) / 0.28) ** 2);
    let Q = rot(0.13 * sin(i + 21 * t), 0.13 * sin(t * 6 + i), 0.13 * cos(i + 19 * t));
    pack.put(
      V(x, 0.67 * air, z),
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
  for (let o of [sparks, dust, rays, glows, shadow, hot]) {
    o.instanceMatrix.needsUpdate = true;
    if (o.instanceColor) o.instanceColor.needsUpdate = true;
  }
  sky.position.copy(cam.position);
  stars.position.copy(cam.position);
  R.render(scene, cam);
  return R.domElement.toDataURL('image/jpeg', 0.95);
};
