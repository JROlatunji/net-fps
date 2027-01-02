import * as T from 'three';
import { Ps1 } from './ps1.js';
import { frame, width, makeHarbour } from './eastbourne.js';

import { ruins } from './ruins.js';
import { drive, advance, retry, finish } from './broken-road.js';
import { attackers, vehicle, skyline } from './harbour-cast.js';
import { TankSounds } from './tank-sound.js';
const renderer = new T.WebGLRenderer({ antialias: false });
document.body.append(renderer.domElement);
const ps1 = new Ps1(renderer);
ps1.dither = true;
ps1.fine = true;
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(62, 1, 0.24, 4200);
scene.fog = new T.FogExp2(0xc2735e, 0.0032);
const sky = new T.Mesh(
  new T.SphereGeometry(3200, 48, 32),
  new T.ShaderMaterial({
    side: T.BackSide,
    vertexShader: `varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 v;
 float hash(vec2 p){return fract(sin(dot(p,vec2(45.3,78.1)))*725.4);}
 void main(){
 vec3 dir=normalize(v);
 float y=max(0.,dir.y);
 vec3 c=mix(vec3(.97,.285,.093),vec3(.21,.052,.086),smoothstep(.0,.29,y));
 c=mix(c,vec3(.034,.009,.054),smoothstep(.22,.87,y));
 float sun=distance(dir,normalize(vec3(.28,.21,-.8)));
 c+=vec3(1.,.65,.28)*pow(max(0.,1.-sun),6.);
 if(sun<.071)c=vec3(1.,.99,.73);
 vec2 p=dir.xz/max(.01,y)*vec2(1.8,4.);
 float f=hash(floor(p))+.45*hash(floor(p*3.));
 if(y>.09&&f>1.08&&hash(floor(p*.35))>.65)c=mix(c,vec3(.22,.085,.1),.8);
 gl_FragColor=vec4(c,1.);}`,
  }),
);
scene.add(sky);
const sea = new T.Mesh(new T.PlaneGeometry(7000, 7000), new T.MeshBasicMaterial({ color: 0x573748 }));
sea.rotation.x = -Math.PI / 2;
scene.add(sea);
const damage = ruins(scene, ps1);
makeHarbour(scene, ps1, damage);
const sun = new T.DirectionalLight(0xffd6a6, 2.25);
sun.position.set(-0.6, 1, 0.55);
scene.add(sun, new T.HemisphereLight(0xffebd8, 0xff8752, 1.75));
const tank = vehicle(scene, ps1),
  yog = skyline(scene);
function resize() {
  const w = innerWidth,
    h = innerHeight;
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.fov = w < h ? 85 : 62;
  camera.updateProjectionMatrix();
  ps1.resize(w, h);
}
resize();
addEventListener('resize', resize);
const $ = (id) => document.getElementById(id);
const start = $('drive'),
  pause = $('pause'),
  mute = $('mute'),
  status = $('status');
const s = drive(),
  keys = new Set();
let time = 0,
  playing = false,
  started = false,
  monsters,
  muted = false,
  ctx,
  sounds,
  engine,
  out,
  shake = 0;
let last = performance.now();
const places = [
  [4140, 'EASTBOURNE'],
  [3880, 'DAYS BAY'],
  [3270, 'LOWRY BAY'],
  [3100, 'POINT HOWARD'],
  [2680, 'SEAVIEW'],
  [2480, 'WAIONE ST'],
  [1940, 'PETONE'],
  [910, 'SH2'],
  [410, 'MOTORWAY'],
  [190, 'AOTEA QUAY'],
  [0, 'WELLINGTON'],
];
const sound = (name, k) => {
  if (playing && sounds) sounds.once(name, k);
};
function toggle() {
  if (!monsters) return;
  if (!ctx && window.AudioContext) {
    ctx = new AudioContext();
    out = ctx.createGain();
    out.connect(ctx.destination);
    out.gain.value = muted ? 0 : 0.6;
    sounds = new TankSounds(ctx, out);
    engine = sounds.engine(0);
  }
  if (s.d >= finish && !playing) Object.assign(s, drive());
  started = true;
  playing = !playing;
  if (playing) ctx?.resume();
  else ctx?.suspend();
  start.hidden = playing;
  start.textContent = s.d >= finish ? 'DRIVE AGAIN' : 'RESUME';
  pause.textContent = playing ? 'II' : '>';
  document.body.classList.toggle('running', playing);
}
start.onclick = pause.onclick = toggle;
mute.onclick = () => {
  muted = !muted;
  mute.textContent = muted ? 'OFF' : 'SND';
  if (out) out.gain.value = muted ? 0 : 0.6;
};
addEventListener('keydown', (e) => {
  if (e.repeat) return;
  keys.add(e.code);
  if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyP') {
    e.preventDefault();
    toggle();
  }
  if (!started && ['KeyW', 'ArrowUp', 'KeyA', 'KeyD', 'ArrowLeft', 'ArrowRight'].includes(e.code)) toggle();
  if (e.code === 'KeyR' && s.d < finish) retry(s);
  if (e.code === 'KeyM') mute.click();
  if (e.code === 'Escape' && playing) toggle();
});
addEventListener('keyup', (e) => keys.delete(e.code));
addEventListener('blur', () => {
  keys.clear();
  if (playing) toggle();
});
for (const b of document.querySelectorAll('[data-key]')) {
  b.onpointerdown = (e) => {
    b.setPointerCapture(e.pointerId);
    keys.add(b.dataset.key);
  };
  b.onlostpointercapture = () => keys.delete(b.dataset.key);
}
const held = (...names) => names.some((n) => keys.has(n));
const clamp = T.MathUtils.clamp;
const ash = new T.BufferGeometry(),
  flakes = new Float32Array(600 * 3);
ash.setAttribute('position', new T.BufferAttribute(flakes, 3));
const sparks = new T.Points(
  ash,
  new T.PointsMaterial({ color: 0xff9940, size: 0.11, transparent: true, opacity: 0.84, depthWrite: false }),
);
sparks.frustumCulled = false;
scene.add(sparks);
function render(now) {
  const elapsed = Math.min(0.1, (now - last) / 1000);
  last = now;
  const dt = playing || !started ? elapsed : 0;
  time += dt;
  const boost = held('ShiftLeft', 'ShiftRight', 'KeyW', 'ArrowUp'),
    brake = held('KeyS', 'ArrowDown');
  const steer = Number(held('KeyD', 'ArrowRight')) - Number(held('KeyA', 'ArrowLeft'));
  const pre = s.jumps,
    failed = s.failed;
  if (playing) {
    for (let t = elapsed; t > 0; t -= 1 / 120) advance(s, Math.min(t, 1 / 120), steer, brake, boost);
    if (pre < s.jumps) {
      sound('land', 0.8);
      shake = 0.24;
    }
    if (failed < s.failed) {
      sound('smash', 0.7);
      shake = 0.35;
    }
    engine?.set({
      dt,
      speed: s.v,
      most: 40,
      push: brake ? 0 : 1,
      air: s.air,
      drift: s.vx,
      brake,
      spin: 0,
      level: 0.49,
    });
    if (s.d >= finish) {
      toggle();
      start.textContent = 'DRIVE AGAIN';
    }
  }
  const p = frame(s.d),
    road = p()[1],
    lift = Math.max(0, s.y - road);
  const pitch = s.air
    ? Math.atan2(s.vy, s.v)
    : s.miss
      ? -0.6
      : lift > 0.1
        ? 0.25
        : Math.atan2(frame(s.d + 2)()[1] - road, 2);
  tank.update(s, dt, time, pitch);
  damage.update(s.d, time, dt, sound);
  yog(time, s.d);
  monsters?.(s, dt, sound);
  shake = Math.max(0, shake - dt);
  const back = frame(s.d - 13);
  camera.position.set(...back(s.x * 0.86, 6.1 + lift * 0.65 + shake * Math.sin(time * 80)));
  const focus = frame(s.d + 21)(s.x * 0.65, 2.2 + lift * 0.36);

  if (s.d > 4210) {
    const t = T.MathUtils.smoothstep(s.d, 4210, finish);
    camera.position.lerp(new T.Vector3(...p(-4, 4, -6)), t);
    focus.splice(0, 3, ...new T.Vector3(...focus).lerp(new T.Vector3(...p(13, 2.5, 0)), t));
  }
  camera.lookAt(...focus);
  camera.rotateZ(-s.vx * 0.0025 + shake * 0.04 * Math.sin(62 * time));
  sky.position.copy(camera.position);
  for (let i = 0; i < flakes.length; i += 3) {
    flakes[i] = ((i * 31.79 + time * 4.1) % 66) - 33;
    flakes[i + 1] = ((i * 3.97 + time * 2.3) % 26) - 6;
    flakes[i + 2] = ((i * 4.48 + time * 1.7) % 66) - 33;
  }
  sparks.position.copy(camera.position);
  ash.attributes.position.needsUpdate = true;
  status.textContent = s.miss
    ? 'RETRY'
    : s.d >= finish
      ? 'EASTBOURNE  ✓'
      : places.find(([d]) => s.d >= d)[1] + '  ' + Math.round(s.v * 3.6) + ' km/h';
  $('bar').style.width = (100 * s.d) / finish + '%';
  ps1.begin();
  renderer.render(scene, camera);
  ps1.end();
  ps1.drawFine(scene, camera);
}
attackers(scene, ps1)
  .then((update) => {
    monsters = update;
    start.disabled = false;
    start.textContent = 'DRIVE';
    renderer.setAnimationLoop(render);
  })
  .catch((e) => {
    start.textContent = 'LOAD FAILED';
    console.error(e);
  });
