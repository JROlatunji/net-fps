import * as T from 'three';
import { Ps1 } from './ps1.js';
import { frame, width, makeHarbour } from './eastbourne.js';

const renderer = new T.WebGLRenderer({ antialias: false });
document.body.append(renderer.domElement);
const ps1 = new Ps1(renderer);
ps1.dither = true;
ps1.fine = true;
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(62, 1, 0.24, 4200);
scene.fog = new T.FogExp2(0xffddbf, 0.00104);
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
 vec3 c=mix(vec3(1.,.71,.47),vec3(.19,.58,.85),smoothstep(.0,.29,y));
 c=mix(c,vec3(.034,.21,.59),smoothstep(.22,.87,y));
 float sun=distance(dir,normalize(vec3(-.65,.21,-.8)));
 c+=vec3(1.,.65,.28)*pow(max(0.,1.-sun),6.);
 if(sun<.071)c=vec3(1.,.99,.73);
 vec2 p=dir.xz/max(.01,y)*vec2(1.8,4.);
 float f=hash(floor(p))+.45*hash(floor(p*3.));
 if(y>.09&&f>1.08&&hash(floor(p*.35))>.65)c=mix(c,vec3(1.,.9,.78),.8);
 gl_FragColor=vec4(c,1.);}`,
  }),
);
scene.add(sky);
const sea = new T.Mesh(new T.PlaneGeometry(7000, 7000), new T.MeshBasicMaterial({ color: 0x1585a4 }));
sea.rotation.x = -Math.PI / 2;
scene.add(sea);
makeHarbour(scene, ps1);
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
const up = new T.Vector3(0, 1, 0),
  finish = 4250;
const keys = new Set(),
  stops = [4, 750, 1965, 2640, 3230, 3850, 4050];
let d = 4,
  x = 0,
  yaw = 0,
  auto = true,
  drag = null;
addEventListener('keydown', (e) => {
  keys.add(e.code);
  if (e.repeat) return;
  if (e.code === 'KeyM') toggleMap();
  if (e.code === 'Space' && e.target.tagName !== 'BUTTON') {
    if (d >= finish) d = 4;
    auto = !auto;
  }
  if (['ArrowUp', 'ArrowDown', 'KeyW', 'KeyS'].includes(e.code)) auto = false;
  const stop = stops[Number(e.key) - 1];
  if (stop) {
    d = stop;
    x = yaw = 0;
  }
});
addEventListener('keyup', (e) => keys.delete(e.code));
addEventListener('blur', () => {
  keys.clear();
  drag = null;
});
renderer.domElement.addEventListener('pointerdown', (e) => (drag = { x: e.clientX, y: e.clientY, d, yaw }));
addEventListener('pointermove', (e) => {
  if (!drag) return;
  yaw = drag.yaw + ((drag.x - e.clientX) * 4) / innerWidth;
  if (Math.abs(drag.y - e.clientY) > 9) {
    auto = false;
    d = drag.d + ((drag.y - e.clientY) * finish) / innerHeight;
  }
});
addEventListener('pointerup', (e) => {
  if (drag && Math.hypot(drag.x - e.clientX, drag.y - e.clientY) < 8) {
    if (d >= finish) d = 4;
    auto = !auto;
  }
  drag = null;
});
addEventListener('pointercancel', () => (drag = null));
addEventListener('wheel', (e) => {
  auto = false;
  d += e.deltaY * 0.18;
});
const held = (a, b) => Number(keys.has(a) || keys.has(b));
let last = performance.now();
renderer.setAnimationLoop((time) => {
  const dt = Math.min(0.1, (time - last) / 1000);
  last = time;
  // Ease past the station before accelerating onto the motorway.
  const speed = 5 + 21 * T.MathUtils.smoothstep(d, 10, 65);
  d += dt * (auto ? speed : 48 * (held('KeyW', 'ArrowUp') - held('KeyS', 'ArrowDown')));
  d = T.MathUtils.clamp(d, 4, finish);
  if (d >= finish) auto = false;
  const limit = width(d) - 1;
  x += dt * 10 * (held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft'));
  if (!drag) yaw *= Math.exp(-dt * 4);
  const p = frame(d);
  const offset = 2.55 * (1 - T.MathUtils.smoothstep(d, 4180, 4210));
  x = T.MathUtils.clamp(x, offset - limit, offset + limit);
  const lane = x - offset;
  camera.position.set(...p(lane, 3.4));
  sky.position.copy(camera.position);
  camera.lookAt(...frame(d + 14)(lane, 2.1));
  const station = 1 - T.MathUtils.smoothstep(d, 10, 54);
  const stadium = T.MathUtils.smoothstep(d, 95, 150) - T.MathUtils.smoothstep(d, 150, 212);
  camera.rotateOnWorldAxis(
    up,
    yaw + 1.16 * station + 0.52 * stadium - Math.PI * 0.5 * T.MathUtils.smoothstep(d, 4210, finish),
  );
  camera.rotateX(0.235 * station + 0.25 * stadium);
  ps1.begin();
  renderer.render(scene, camera);
  ps1.end();
  ps1.drawFine(scene, camera);
  if (!map.hidden) drawMap();
});

// Same centreline as the drive, north up. Tap the nearest stretch to inspect it.
const map = document.querySelector('#route'),
  toggle = document.querySelector('#mapButton');
const ctx = map.getContext('2d');
function point(distance) {
  const [east, , south] = frame(distance)();
  return [64 + east * 0.29, 415 + south * 0.29];
}
const road = Array.from({ length: finish / 5 + 1 }, (_, i) => point(i * 5));
function toggleMap() {
  map.hidden = !map.hidden;
  toggle.setAttribute('aria-expanded', String(!map.hidden));
  toggle.blur();
}
toggle.onclick = toggleMap;
map.onpointerdown = (e) => {
  const px = (e.offsetX * map.width) / map.clientWidth,
    py = (e.offsetY * map.height) / map.clientHeight;
  let best = Infinity;
  road.forEach(([u, v], i) => {
    const r = Math.hypot(px - u, py - v);
    if (r < best) {
      d = i * 5;
      best = r;
    }
  });
  x = yaw = 0;
  auto = false;
};
function drawMap() {
  ctx.fillStyle = '#122337ef';
  ctx.fillRect(0, 0, 840, 560);
  ctx.strokeStyle = '#72d6d1';
  ctx.lineWidth = 6;
  ctx.beginPath();
  for (const [u, v] of road) ctx.lineTo(u, v);
  ctx.stroke();
  ctx.fillStyle = '#fff1d6';
  ctx.font = 'bold 24px monospace';
  for (const [dist, name, dx, dy] of [
    [12, 'Wellington', -30, 40],
    [910, 'Ngauranga', -158, -12],
    [2148, 'Petone', -40, -22],
    [2790, 'Seaview', 10, -12],
    [3200, 'Point Howard', -194, 6],
    [3950, 'Days Bay', -145, 8],
    [4250, 'Eastbourne', -76, 48],
  ]) {
    const [u, v] = point(dist);
    ctx.fillRect(u - 6, v - 6, 12, 12);
    ctx.fillText(name, u + dx, v + dy);
  }
  const [u, v] = point(d);
  ctx.beginPath();
  ctx.arc(u, v, 12, 0, Math.PI * 2);
  ctx.fillStyle = '#ff9345';
  ctx.fill();
}
