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
  for (let z of [-4, 5, 14, 23])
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
const game = { ps1: { res: { value: new T.Vector2(640, 360) } } };
const cult = new Cult(game),
  kneeling = new Devoted(game, 80);
const air = {
  uniforms: {},
  glsl: 'vec3 mist(vec3 c,vec3 w,float most){return mix(c,vec3(.03,.07,.16),most*(1.-exp(-pow(length(w-cameraPosition)/33.,1.5))));}',
};
const pack = new Swarm(game, cult, 80, air);
scene.add(pack.root, kneeling.root);
let prayers = [];
const pools = [shadow];
function body(t, i, x, z, angle, scale, u, speed, hero) {
  const id = rnd(i + 91),
    sign = id > 0.5 ? 1 : -1,
    twitch = sin(38 * t + 7 * i);
  const focus = s(-0.82, -0.72, u),
    alarm = s(-0.55, -0.37, u),
    coil = s(-0.27, 0.02, u);
  make(shadow, V(x, 0.012, z), 2.35 * scale, 2.61 * scale, 1, down);
  if (u < 0) {
    const bow = mix(0.64 + 0.28 * cos(3.6 * t + id), 0.07, alarm) + coil * 0.84;
    const snap = sign * (0.84 * s(-1.1, -0.99, u) - 1.34 * focus + 0.5 * alarm);
    const yaw = angle + sign * (0.17 + 0.08 * sin(t * 3)) * (1 - alarm);
    const look = new T.Quaternion().setFromEuler(
      new T.Euler(
        1.24 * bow * (1 - focus) + 0.17 * coil + 0.05 * twitch * alarm,
        angle + snap,
        0.27 * sign * focus * (1 - coil),
        'YXZ',
      ),
    );
    prayers.push({
      x,
      y: 0,
      z,
      yaw,
      bow,
      reach: (1 - bow) * (0.67 + 0.31 * alarm),
      look,
      id,
      size: scale,
    });
    return;
  }
  const stride = 13 * t + id * 50,
    run = s(0.015, 0.25, u);
  const attack = hero ? t - 5.68 : u - (2.65 + id * 3.25);
  const ready = s(0, 0.21, attack) * (1 - s(0.21, 0.38, attack));
  const arc = max(0, 1 - ((attack - 0.63) / 0.39) ** 2) * (hero ? 1.06 : 0.52);
  const hit = s(0.88, 1.02, attack) * (1 - s(1.02, 1.24, attack));
  const snarl = s(0.29, 0.49, attack) * (1 - s(0.5, 0.91, attack));
  const yaw = angle + 0.105 * sin(stride) * run + 0.048 * twitch * ready + 0.22 * sign * ready;
  const pitch = 0.32 * (1 - run) + 0.062 * cos(stride * 2) - 0.22 * ready + 0.28 * snarl - 0.22 * hit;
  const roll = 0.12 * sin(stride + 0.67) + 0.18 * sign * snarl;
  const q = new T.Quaternion().setFromEuler(new T.Euler(-pitch, yaw, roll, 'YXZ'));
  const root = V(x, scale * (0.01 + arc + 0.055 * cos(2 * stride) - 0.14 * ready - 0.13 * hit), z);
  const pivot = V(0, 0.96, 0);
  root.addScaledVector(pivot.clone().sub(pivot.applyQuaternion(q)), scale);
  pack.put(
    root,
    Z.clone().applyQuaternion(q),
    Y.clone().applyQuaternion(q),
    scale,
    0.28 + 0.72 * run - 0.16 * snarl,
    id,
    true,
  );
}
const riseCam = (t) => s(1, 1.5, t) * (1 - s(1.95, 2.5, t));
window.draw = (t, group) => {
  for (let o of pools) o.count = 0;
  let actors = [];
  prayers = [];
  pack.begin();
  cult.time.value = t;
  if (!group) {
    let u = t - 2.12,
      d = 4.55 * max(0, u - 0.23) + 1.6 * s(5.99, 6.62, t),
      x = 0.63 * sin(0.6 * d);
    let move = s(1.53, 4.81, t),
      close = s(5.47, 6.75, t);
    cam.position.set(
      mix(1.99, -3.35, move) + 3.1 * close,
      1.35 + 0.37 * cos(1.37 * t) + 0.46 * close,
      d + 4.63 - 1.94 * move + 1.35 * close - 1.12 * s(6.32, 6.95, t),
    );
    cam.lookAt(
      x,
      1.06 +
        0.16 * cos(t * 1.04) +
        0.39 * riseCam(t) +
        1.09 * max(0, 1 - ((t - 6.34) / 0.46) ** 2) -
        0.26 * s(6.51, 6.89, t),
      d + 0.19,
    );
    actors.push([0, x, d, 0.34 * cos(0.6 * d) * s(0, 0.5, u), 1.16, u, 4.55, true]);
    for (let i = 1; i < 12; i++) {
      let a = t - 2.48 - rnd(i) * 1.02;
      actors.push([
        i,
        (i % 2 ? 1 : -1) * (1.75 + rnd(i) * 1.58),
        -1.8 - floor(i / 2) * 1.53 + max(0, a - 0.23) * 4.42,
        0,
        1,
        a,
        4.42,
        false,
      ]);
    }
  } else {
    let zoom = s(0.32, 5.35, t),
      run = max(0, t - 2.1),
      z = 3.6 * run,
      fall = s(3.2, 6.5, t);
    cam.position.set(
      5.8 * cos(t * 0.58) * (1 - 0.87 * fall),
      mix(10.9, 1.42, zoom) + 0.13 * sin(t * 3),
      11.6 + z - 3.3 * zoom + 1.15 * max(0, t - 4.6) - 1.72 * s(7.7, 9, t),
    );
    cam.lookAt(0, 0.3 + 0.69 * zoom, -1.8 + z);
    for (let i = 0; i < 60; i++) {
      let col = i % 12,
        row = floor(i / 12),
        x0 = (col - 5.5) * 1.74 + 0.46 * (rnd(i) - 0.5);
      let u = t - 1.64 - 0.12 * row - 0.48 * rnd(i + 416) - 0.047 * abs(x0),
        speed = 4.02 + 1.05 * rnd(53 + i),
        d = max(0, u - 0.23) * speed;
      let Z = 2 - row * 2.06 + d + 0.48 * rnd(i + 56);
      let lane = abs(x0) < 5.1 ? x0 * 0.64 : Math.sign(x0) * (7.15 + 0.68 * (abs(x0) - 5.1));
      let X = mix(x0, lane, max(s(0, 2.6, d), 1 - s(1.2, 2.1, abs(Z + 4)))) + 0.28 * sin(i + d * 0.65);
      let inward = s(15, 24, Z);
      X *= 1 - 0.68 * inward;
      X += s(16, 20, Z) * 0.6 * sin(t * 2 + i);
      if (Z < cam.position.z + 0.8)
        actors.push([
          i,
          X,
          Z,
          -Math.sign(x0) * (0.17 * inward + 0.14 * goSide(d)),
          0.86 + 0.29 * rnd(353 + i),
          u,
          speed,
          false,
        ]);
    }
  }
  function goSide(d) {
    return s(0, 2, d) * (1 - s(2, 4, d));
  }
  sky.position.copy(cam.position);
  stars.position.copy(cam.position);
  for (let args of actors) body(t, ...args);
  pack.end();
  kneeling.draw(prayers, t, cam.position);
  for (let o of pools) {
    o.instanceMatrix.needsUpdate = true;
    if (o.instanceColor) o.instanceColor.needsUpdate = true;
  }
  R.render(scene, cam);
  return R.domElement.toDataURL('image/jpeg', 0.95);
};
