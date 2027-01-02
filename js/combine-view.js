// Eight-player walking practice, or the standalone animation viewer with ?film or ?t=seconds.
import * as THREE from 'three';
import { CastFigure, loadCast, PLAYER_IDS } from './cast.js';
import { Combine } from './combine.js';
import { Facing, earthMaterial } from './earth.js';
import { Ps1 } from './ps1.js';
import { V, clamp, mix, soft, some } from './doomkit.js';

const params = new URLSearchParams(location.search);
const boss=params.has('boss') || document.documentElement.hasAttribute('data-boss');
const chosen = params.get('crew')?.split(',').filter(id => PLAYER_IDS.includes(id));
const cast = chosen?.length ? chosen : ['groom','bestman','dj','ex','manager','maid','flower','ring'];
const roster = cast.slice(0,16).map(char => ({char}));
const practice=roster.length===8 && !params.has("film") && !params.has("t");
const canvas = document.querySelector('canvas');
const renderer = new THREE.WebGLRenderer({ canvas });
const ps1 = new Ps1(renderer);
const camera = new THREE.PerspectiveCamera(39,1,0.1,1500);
const scene = new THREE.Scene();
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w,h,false);
  camera.aspect = w/h;
  camera.updateProjectionMatrix();
  ps1.resize(w,h,boss ? 0 : Math.min(practice ? 432 : 540,w,h));
}
addEventListener('resize',resize);
resize();

let facing, earth, stars;
const time = { value:0 };
if (!practice) {
  facing = new Facing();
  earth = new THREE.Mesh(new THREE.SphereGeometry(340,96,64),earthMaterial(facing));
  earth.material.uniforms.light.value.setRGB(0.38,0.53,0.92);
  earth.position.set(0,-365,0);
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(348,96,64),new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending,
    vertexShader: 'varying vec3 n,v; void main(){vec4 p=modelViewMatrix*vec4(position,1.); v=p.xyz; n=normalMatrix*normal; gl_Position=projectionMatrix*p;}',
    fragmentShader: 'varying vec3 n,v; void main(){float a=abs(dot(normalize(n),normalize(v))); gl_FragColor=vec4(.15,.48,1.,smoothstep(0.,.21,a));}'
  }));
  earth.add(atmosphere);
  scene.background = new THREE.Color(0x080723);
  const sky = new THREE.BufferGeometry().setFromPoints(Array.from({length:6500}, (_,i) =>
    V().setFromSphericalCoords(740,Math.acos(2*some(i)-1),some(i,5)*6.283)));
  stars = new THREE.Points(sky,new THREE.PointsMaterial({color:0xb3bdff,size:1.4,sizeAttenuation:false}));
  // Fast, near flecks of debris against the slow star field.
  const dust = new THREE.BufferGeometry();
  dust.setAttribute('position',new THREE.Float32BufferAttribute(Array.from({length:260},(_,i) =>
    [(some(i,3)-0.5)*36,some(i,4)*30,-3-some(i,5)*17]).flat(),3));
  const flecks = new THREE.Points(dust,new THREE.ShaderMaterial({
    uniforms:{time}, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending,
    vertexShader: `uniform float time; varying float k;
      void main(){
        vec3 p=position;
        k=-p.z/20.;
        p.y=mod(p.y+time*(6.+10.*k),30.)-15.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=1.+3.*k;
      }`,
    fragmentShader: `varying float k; void main(){
      float l=1.-length((gl_PointCoord-0.5)*vec2(5.,2.));
      gl_FragColor=vec4(1.,.54,.19,max(l,0.)*k);
    }`
  }));
  flecks.frustumCulled=false;
  scene.add(flecks,earth,stars);
}
const key = new THREE.DirectionalLight(0xffecd3,2.45);
key.position.set(-4,6,6);
const rim = new THREE.DirectionalLight(0x97beff,3.2);
rim.position.set(4,3,-5);
scene.add(key,rim,new THREE.HemisphereLight(0xd7e5ff,0xb9a7f8,1.38));

await loadCast(undefined, practice ? cast : undefined);
const game = {
  bridal:boss,
  lambert: options => ps1.patch(new THREE.MeshLambertMaterial(options)),
  crewFigure: model => new CastFigure(model, game.lambert),
  net: { roster: () => roster },
};
export const show = new Combine(game,practice);
scene.add(show.root);
const pulse = (t,beat) => t<beat ? 0 : Math.exp(-10*(t-beat));
let yaw = 0, tilt = 0;
function draw(t) {
  show.at(t);
  const eight = Boolean(show.rig.clasp);
  const finish = t-show.extra;
  let x=0, y, z, distance, angle, high, width;
  if (t<4.45) {
    const k = soft(t/2.16), out = soft((t-2.26)/1.85);
    const backRow = roster.length>5 ? soft(t/1.76)*(1-out) : 0;
    y = mix(0.8,0.36,k) + (eight ? 1.23 : 1.63)*backRow;
    z = 3-3*out;
    distance = 2.85+3.6*k+6.6*out+(eight ? 2.65 : 4.65)*backRow;
    angle = mix(-0.29,0.19,soft(t/4.45));
    high = 0.14;
    width = 2.6+5*k+3*out+(eight ? 2 : 10)*backRow;
  } else if (t<6.9) {
    const k = soft((t-4.45)/2.45);
    y = -4.67;
    z = 1;
    distance = 12+1.7*k;
    angle = 0.29-0.59*k;
    high = 0.08-0.22*k;
    width = 14-5*k;
  } else if (t<9.12) {
    const k = soft((t-6.9)/2.44);
    y = -0.56;
    z = 1;
    distance = 15.4-1.2*k;
    angle = -0.31+0.59*k;
    high = 0.21-0.17*k;
    width = 17-3*k;
  } else if (eight && t<10.84) {
    const k = soft((t-9.12)/1.72);
    y = 4.12-1.14*k;
    z = 0;
    distance = 15.9-2*k;
    angle = 0.24-0.51*k;
    high = 0.11;
    width = 16.1-2*k;
  } else if (t<10.84) {
    const k = soft((t-9.12)/1.72);
    y = mix(5.1,3.46,k);
    z = -1;
    distance = 25-9*k;
    angle = 0.31-0.37*k;
    high = 0.31-0.13*k;
    width = 19-8*k;
  } else if (finish<10.84) {
    const k = soft((t-11.08)/1.29);
    x = mix(3.64,0,k);
    y = mix(0.57,0.52,k);
    z = mix(6.24,1.94,k);
    distance = 5.07+2.67*soft((t-10.84)/1.27);
    angle = -0.54+0.69*soft((t-10.84)/1.92);
    high = 0.03;
    width = 4.21+2.45*k;
  } else {
    const k = soft((finish-11.97)/(eight ? 1.54 : 1.83));
    y = mix(3.09,eight ? -0.87 : -0.28,k);
    z = 1.1*(1-k);
    distance = 6.28+(eight ? 20.95 : 21.1)*k;
    angle = 0.23-0.44*soft((finish-10.84)/3.5)+(eight ? 0.44 : 0.57)*soft((finish-14.34)/2.16);
    high = -0.04+0.18*k;
    width = 4.3+(eight ? 18 : 12.7)*k;
  }
  const hit = Math.max(...show.rig.units.slice(0,eight ? 8 : 5).map(u=>pulse(t,u.lock)), pulse(finish,11.82),pulse(finish,13.3));
  distance = Math.max(distance,width/(0.69*camera.aspect));
  camera.position.setFromSphericalCoords(distance,Math.PI/2-high-tilt,angle+yaw);
  camera.position.x += x;
  camera.position.y += y + hit*0.12*Math.sin(t*92);
  camera.position.z += z;
  camera.lookAt(x,y,z);
  facing.update(camera,earth.position,340,0,{hold:true});
  time.value = t;
  stars.rotation.y = t*0.019;
  ps1.setFlash(hit*0.24,hit*0.18,hit*0.09);
  ps1.begin();
  renderer.render(scene,camera);
  ps1.end();
}
let t = clamp(Number(params.get('t')) || 0,0,show.duration);
let play = !params.has('t');
let last, drawn;
function toggle() {
  if (t>=show.duration) { t=0; yaw=tilt=0; }
  play = !play;
  last = undefined;
}
export let fight;
if(boss){
  document.title='Bridezilla · Yog-Sausoth';
  document.body.classList.add('boss-game');
  resize();
}
const rooms=params.has('lan') || (boss && params.has('online'));
const tryJump=(boss && !rooms) || params.has('jump') || document.documentElement.hasAttribute('data-jump');
if(practice && boss && !rooms && !params.has('seat')){
  const {brideModes}=await import('./bride-modes.js');
  brideModes({game,show,scene,camera,ps1,renderer,boss});
  document.querySelector('#load').remove();
} else if (practice && (params.has('drill') || tryJump)) {
  const {playDrill}=await import('./drill-view.js');
  canvas.setAttribute('aria-label',boss?'Bridezilla versus Yog-Sausoth':tryJump?'Free practice':'Eight-bot practice drill');
  document.querySelector('#load').remove();
  playDrill({game,show,scene,camera,ps1,renderer,boss},tryJump);
} else if (practice && params.has('dinos')) {
  const {playFilm}=await import('./dino-film.js');
  canvas.setAttribute('aria-label','The Covenant dinosaur tank transformation');
  document.querySelector('#load').remove();
  playFilm({game,show,scene,camera,ps1,renderer});
} else if (practice) {
  const {playFight}=await import('./brawl-play.js');
  fight=playFight({game,show,scene,camera,ps1,renderer,boss});
  canvas.setAttribute('aria-label',boss?'Bridezilla versus Yog-Sausoth':'The Covenant walking practice');
  document.querySelector('#load').remove();
} else {
let down;
canvas.onpointerdown = e => {
  canvas.setPointerCapture(e.pointerId);
  down = { x:e.clientX,y:e.clientY,yaw,tilt };
};
canvas.onpointermove = e => {
  if (!down) return;
  yaw = down.yaw+(down.x-e.clientX)*0.009;
  tilt = clamp(down.tilt+(e.clientY-down.y)*0.006,-1.2,1.2);
};
canvas.onpointerup = () => {
  if (down && Math.abs(yaw-down.yaw)+Math.abs(tilt-down.tilt)<0.06) toggle();
  down = null;
};
canvas.onpointercancel = () => { down=null; };
addEventListener('keydown',e => {
  if (e.code==='Space') toggle();
  if (e.code==='Home') { t=yaw=tilt=0; play=true; }
  if (e.code==='ArrowLeft' || e.code==='ArrowRight') {
    play=false;
    t=clamp(t+(e.code==='ArrowLeft' ? -0.25 : 0.25),0,show.duration);
  }
});
document.querySelector('#load').remove();
renderer.setAnimationLoop(now => {
  if (play && last!==undefined) t=Math.min(show.duration,t+Math.min(0.1,(now-last)/1000));
  if (t>=show.duration) play=false;
  last=now;
  const frame = [t,yaw,tilt,canvas.width,canvas.height,facing.uniforms.earthMap.value.version];
  if (!drawn || frame.some((v,i) => v!==drawn[i])) {
    draw(t);
    drawn=frame;
  }
});
}
