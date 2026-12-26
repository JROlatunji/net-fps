import { LinearMipmapLinearFilter } from 'three';
import * as T from 'three';
import { pixelTexture } from './ps1.js';

// Camera-space effects behind the hands. They never cover the whole viewport.
function effect(game,geometry,color,count,duration,draw,root=game.exView.root) {
  const material = new T.MeshBasicMaterial({
    color, transparent:true, depthWrite:false, side:T.DoubleSide, fog:false,
  });
  const mesh = new T.InstancedMesh(geometry,material,count);
  mesh.frustumCulled=false;
  mesh.layers.mask=game.fpCam.layers.mask;
  root.add(mesh);
  const pose = new T.Object3D();
  const update = t => {
    for(let i=0;i<count;i++){
      draw(pose,i,t);
      pose.updateMatrix();
      mesh.setMatrixAt(i,pose.matrix);
    }
    mesh.instanceMatrix.needsUpdate=true;
    material.opacity=.84*(1-t*t);
  };
  update(0);
  game.addEffect(duration,update,()=>{
    mesh.removeFromParent();
    mesh.dispose();
    geometry.dispose();
    material.dispose();
  });
}

export function scratch(game,left,hit) {
  const side = left ? -1 : 1;
  const slash = new T.BufferGeometry();
  slash.setAttribute('position',new T.Float32BufferAttribute([
    -.23,-.12,0, -.025,-.023,0, .24,.12,0, .02,.019,0,
  ],3));
  slash.setIndex([0,1,3,1,2,3]);
  effect(game,slash,hit ? 0xff4761 : 0xffdec5,3,.19,(o,i,t)=>{
    o.position.set(side*(.15-.29*t),.04-i*.047-.1*t,-.84);
    o.scale.set(side*(.55+.55*t),.58+.55*t,1);
  });
  if(hit)effect(game,new T.OctahedronGeometry(1),0xffdb67,14,.24,(o,i,t)=>{
    const a=i*2.4, r=.03+t*(.1+.05*(i%4));
    o.position.set(.06*side+r*Math.cos(a),r*Math.sin(a)-.05*t*t,-.8);
    o.rotation.z=a;
    o.scale.set(.036*(1-t),.007,.004);
  });
}

export function screamWaves(game,strength) {
  effect(game,new T.RingGeometry(.98,1,48),0xffccdd,4,.78,(o,i,t)=>{
    const p=Math.max(0,t*1.6-i*.2);
    o.position.set(0,-.065+.06*p,-.95);
    o.scale.setScalar(p*strength*.69);
  });
}

export function bouquetImpact(game,hit) {
  const root=game.maidView.root;
  effect(game,new T.RingGeometry(.374,.383,20,1,.3,.94),0xffe6db,2,.16,(o,i,t)=>{
    o.position.set(.015,-.31,-.83);
    o.rotation.z=.21*t+i*.11;
    o.scale.setScalar(1+i*.09);
  },root);
  if(!hit)return;
  const petal=new T.CircleGeometry(1,6);
  effect(game,petal,0xff859c,19,.36,(o,i,t)=>{
    const a=i*2.4,r=.03+(1-(1-t)**2)*(.14+.05*(i%4));
    o.position.set(r*Math.cos(a),r*Math.sin(a)-.16*t*t,-.8+.21*t);
    o.rotation.set(t*8+i,t*4,a+6*t);
    o.scale.set(.014,.023,.01);
  },root);
  effect(game,new T.OctahedronGeometry(1),0xffde83,11,.21,(o,i,t)=>{
    const a=i*2.4,r=.02+t*.25;
    o.position.set(r*Math.cos(a),r*Math.sin(a),-.8);
    o.rotation.z=a;
    o.scale.set(.048*(1-t),.006,.004);
  },root);
}

export function beerImpact(game,hit,wine=false) {
  const root=wine ? game.bartenderView.root : game.crasherView.root;
  effect(game,new T.RingGeometry(.435,.444,24,1,.44,.93),0xffcb79,2,.14,(o,i,t)=>{
    o.position.set(-.09,-.4,-.85);
    o.rotation.z=.25*t+i*.14;
    o.scale.setScalar(1+i*.045);
  },root);
  if (!hit) return;
  effect(game,new T.IcosahedronGeometry(1),wine?0xbe163f:0xffedbf,26,.32,(o,i,t)=>{
    const a=i*2.4, r=.018+(.09+.034*(i%6))*(1-(1-t)**2);
    o.position.set(r*Math.cos(a),r*Math.sin(a)-.17*t*t,-.76+.13*t);
    o.scale.setScalar((.007+.003*(i%4))*(1-t));
  },root);
  effect(game,new T.OctahedronGeometry(1),0xffbc46,13,.2,(o,i,t)=>{
    const a=i*2.4,r=.035+t*(.19+.05*(i%3));
    o.position.set(r*Math.cos(a),r*Math.sin(a),-.78);
    o.rotation.z=a;
    o.scale.set(.068*(1-t),.009,.005);
  },root);
}

// The two glows are parented to the animated joints. No full-screen overlay.
export function ringMagic(rig) {
  const gradient=document.createElement('canvas');
  gradient.width=gradient.height=64;
  const ctx=gradient.getContext('2d');
  const fade=ctx.createRadialGradient(32,32,0,32,32,32);
  fade.addColorStop(0,'#fff');
  fade.addColorStop(.42,'#ffffff45');
  fade.addColorStop(.78,'#ffffff08');
  fade.addColorStop(1,'#ffffff00');
  ctx.fillStyle=fade;
  ctx.fillRect(0,0,64,64);
  const map=new T.CanvasTexture(gradient);
  const blade=new T.Mesh(new T.PlaneGeometry(.44,.18),
    new T.MeshBasicMaterial({map,color:0x39baff,side:T.DoubleSide,transparent:true,
      fog:false,depthWrite:false,blending:T.AdditiveBlending}));
  blade.position.x=-.218;
  blade.rotation.x=-.92;
  rig.root.getObjectByName('Sword').add(blade);
  const flash=new T.Sprite(new T.SpriteMaterial({map,color:0x60cfff,transparent:true,
    depthWrite:false,depthTest:false,blending:T.AdditiveBlending,fog:false}));
  flash.renderOrder=4;
  const rayMat=new T.MeshBasicMaterial({color:0x8ddfff,depthWrite:false,transparent:true,blending:T.AdditiveBlending});
  const star=new T.BufferGeometry();
  const points=[];
  for(let i=0;i<12;i++) {
    const a=i*Math.PI/6, r=i%3===0?.145:.084;
    for(const [angle,length] of [[a-.067,.026],[a,r],[a+.067,.026]])
      points.push(Math.cos(angle)*length,Math.sin(angle)*length,0);
  }
  star.setAttribute('position',new T.Float32BufferAttribute(points,3));
  const rays=new T.Mesh(star,rayMat);
  rayMat.side=T.DoubleSide;
  rays.rotation.x=-Math.PI/2;
  rays.renderOrder=3;
  rig.root.getObjectByName('GoldRing').add(rays);
  rig.root.getObjectByName('GoldRing').add(flash);
  const mesh=rig.root.getObjectByProperty('isSkinnedMesh',true);
  const material=mesh.material;
  const hidden={value:0};
  const patch=material.onBeforeCompile;
  material.transparent=true;
  material.forceSinglePass=true;
  material.customProgramCacheKey=()=> 'ring-linen-v1';
  material.onBeforeCompile=shader=>{
    patch(shader);
    shader.uniforms.hiddenAmount=hidden;
    shader.fragmentShader='uniform float hiddenAmount;\n'+shader.fragmentShader.replace(
      '#include <opaque_fragment>',`
      // The first strip of the atlas is reserved for luminous blade facets.
      float steel=step(.688,vMapUv.x)*(1.0-step(.171,vMapUv.y));
      outgoingLight+=steel*vec3(.12,.58,1.);
      float gold=step(.688,vMapUv.x)*step(.344,vMapUv.y)*(1.0-step(.516,vMapUv.y));
      float veil=hiddenAmount*(1.0-gold);
      float rim=pow(1.0-abs(dot(normalize(vViewPosition),normal)),2.0);
      outgoingLight=mix(outgoingLight,vec3(.09,.35,.64)+vec3(.35,.8,1.)*rim,veil);
      outgoingLight+=steel*veil*vec3(.22,.62,.98);
      outgoingLight=mix(outgoingLight,vec3(1.,.48,.035)*(.5+diffuseColor.g),gold*.86);
      diffuseColor.a*=1.0-veil*(.78-.48*rim-.26*steel);
      #include <opaque_fragment>`);
  };
  return (remaining,t,clock)=>{
    hidden.value=remaining>0 ? Math.min(1,remaining*4) : 0;
    blade.material.opacity=(.72+.13*Math.sin(clock*5))*(1-.54*hidden.value);
    const pulse=Math.max(0,1-Math.abs(t-.33)*4.6);
    flash.visible=pulse>0;
    flash.scale.setScalar(.09+.21*pulse);
    flash.material.opacity=pulse*.48;
    rays.visible=flash.visible;
    rays.scale.setScalar(.58+.42*pulse);
    rayMat.opacity=pulse*.76;
  };
}

export function swordImpact(game,hit) {
  const root=game.ringView.root;
  const arc=new T.BufferGeometry(), points=[], indices=[];
  for(let i=0;i<=24;i++){
    const a=.9+i*.051, width=.011*Math.sin(i*Math.PI/24);
    for(const r of [.67-width,.67+width]) points.push(r*Math.cos(a),r*Math.sin(a),0);
    const k=i*2;
    if(i) indices.push(k-2,k-1,k,k,k-1,k+1);
  }
  arc.setAttribute('position',new T.Float32BufferAttribute(points,3));
  arc.setIndex(indices);
  effect(game,arc,0x85e5ff,2,.2,(o,i,t)=>{
    o.position.set(.28,-.60,-.82);
    o.rotation.z=.36*t+.17+i*.09;
    o.scale.setScalar(1-i*.024);
  },root);
  if(!hit)return;
  effect(game,new T.OctahedronGeometry(1),0x9cefff,24,.31,(o,i,t)=>{
    const a=i*2.4,r=.025+t*(.13+.05*(i%5));
    o.position.set(r*Math.cos(a),r*Math.sin(a)-.09*t*t,-.77);
    o.rotation.z=a;
    o.scale.set((.028+.012*(i%4))*(1-t),.006,.003);
  },root);
}

export function wineHeal(game) {
  effect(game,new T.BoxGeometry(1,1,1),0x5aff91,18,.86,(o,i,t)=>{
    const j=Math.floor(i/2);
    o.position.set(.31*Math.sin(j*2.4),-.24+.42*t+.11*Math.cos(j*2.4),-.85);
    o.scale.set(i%2?.011:.046,i%2?.046:.011,.003);
  },game.bartenderView.root);
}

// ---------------------------------------------------------------------------
// The cart malfunctions (the Groom, Dec 22: being Sauced is the cart going
// wrong, not a stand dousing you): it rattles and hisses, its sauce blows, the
// globs fly into whoever was pushing and splash off them, and they stand there
// dripping. In your own eyes it hits the screen and runs down it.
// Drawing only: director.js stand() has already Sauced them ('sauced' event).

export const RATTLE = 0.45; // s the cart shakes before it blows
const FLY = 0.24; // s from the cart to the player
const HIT = RATTLE + FLY; // s until the sauce lands
const LIFE = 4.2; // s, the last of the drips and splats gone
const GLOBS = 54; // thrown at the player: they splash off
const STRAY = 26; // thrown wide: they land as splats on the road
const DRIPS = 30; // run off the player afterwards
const COLORS = ['#d3200f', '#a5140a', '#ee4a26'];

const _o = new T.Object3D();
const _c = new T.Color();
const rnd = (a, b) => a + Math.random() * (b - a);

// at: { x, z } the cart; who(): where the player is now ({ x, y, z }) or null;
// mine: it's you; onBlow, onHit: called once each
export function sauceBurst(game, { at, who, mine, onBlow, onHit }) {
  const geometry = new T.IcosahedronGeometry(1, 0);
  const material = game.lambert({ color: 0xffffff });
  const mesh = new T.InstancedMesh(geometry, material, GLOBS + STRAY + DRIPS);
  mesh.frustumCulled = false;
  for (let i = 0; i < mesh.count; i++) mesh.setColorAt(i, _c.set(COLORS[i % 3]));
  game.scene.add(mesh);

  const globs = Array.from({ length: GLOBS }, () => ({
    t0: RATTLE + rnd(0, 0.16),
    fly: FLY * rnd(0.8, 1.25),
    from: [rnd(-0.3, 0.3), rnd(0.9, 1.3), rnd(-0.3, 0.3)],
    to: [rnd(-0.28, 0.28), rnd(0.35, 1.7), rnd(-0.2, 0.2)],
    arc: rnd(0.1, 0.45),
    v: [rnd(-2.4, 2.4), rnd(0.5, 3.2), rnd(-0.8, 2.4)], // (off them, mostly on away from the cart)
    size: rnd(0.05, 0.13),
    end: null, // where it hit
  }));
  const strays = Array.from({ length: STRAY }, () => {
    const a = rnd(0, Math.PI * 2);
    return { a, r: rnd(1.1, 3.4), t0: RATTLE + rnd(0, 0.08), fly: rnd(0.45, 0.8), up: rnd(1, 2.4), size: rnd(0.07, 0.17) };
  });
  const drips = Array.from({ length: DRIPS }, () => {
    const a = rnd(0, Math.PI * 2);
    return { x: Math.cos(a) * rnd(0.18, 0.3), z: Math.sin(a) * rnd(0.18, 0.3), y: rnd(0.7, 1.5), t0: HIT + rnd(0.1, 2.6), size: rnd(0.025, 0.05), at: null };
  });

  const last = { x: at.x, y: 0, z: at.z + 1.5 };
  let t = 0;
  let blown = false;
  let hit = false;
  let screen = null;
  const eye = game.camera.position;
  const put = (i, x, y, z, sx, sy = sx, sz = sx) => {
    // (nothing right in your eyes: one glob there would fill the screen)
    if (mine && Math.hypot(x - eye.x, y - eye.y, z - eye.z) < 0.45 + sx) sx = sy = sz = 0;
    _o.position.set(x, y, z);
    _o.rotation.set(i, i * 1.7, 0);
    if (sy !== sx) _o.rotation.set(0, i, 0); // (a splat lies flat)
    _o.scale.set(sx, sy, sz);
    _o.updateMatrix();
    mesh.setMatrixAt(i, _o.matrix);
  };
  // a splat on the road, shrinking away at the end
  const splat = (i, x, y, z, size, age) => {
    const s = size * Math.min(1, 0.5 + age * 6) * Math.min(1, Math.max(0, (LIFE - t) * 2));
    put(i, x, y + 0.02, z, s * 2, s * 0.18 + 1e-4, s * 2);
  };

  const update = (_, dt = 0) => {
    t += dt;
    const p = who();
    if (p) Object.assign(last, { x: p.x, y: p.y, z: p.z });
    game.scenery.cartRattle = t < RATTLE ? 0.35 + (0.65 * t) / RATTLE : Math.max(0, 1.6 * (1 - (t - RATTLE) / 0.35));
    if (!blown && t >= RATTLE) {
      blown = true;
      onBlow?.();
    }
    if (!hit && t >= HIT) {
      hit = true;
      if (mine) screen = screenSauce(COLORS);
      onHit?.();
    }
    screen?.draw(t - HIT);

    let i = 0;
    for (const g of globs) {
      const k = (t - g.t0) / g.fly;
      if (k < 0) put(i, 0, -9, 0, 0);
      else if (k < 1) {
        const x = at.x + g.from[0] + (last.x + g.to[0] - at.x - g.from[0]) * k;
        const y = g.from[1] + (last.y + g.to[1] - g.from[1]) * k + Math.sin(k * Math.PI) * g.arc;
        const z = at.z + g.from[2] + (last.z + g.to[2] - at.z - g.from[2]) * k;
        put(i, x, y, z, g.size * (1 + k * 0.5));
      } else {
        // splashed off them, down onto the road
        g.end ??= { x: last.x + g.to[0], y: last.y + g.to[1], z: last.z + g.to[2], floor: last.y };
        const s = (k - 1) * g.fly;
        const h = g.end.y - g.end.floor;
        const land = (g.v[1] + Math.sqrt(g.v[1] * g.v[1] + 2 * 14 * h)) / 14;
        const f = Math.min(s, land);
        const x = g.end.x + g.v[0] * f;
        const z = g.end.z + g.v[2] * f;
        if (s < land) put(i, x, g.end.y + g.v[1] * s - 7 * s * s, z, g.size * 0.8);
        else splat(i, x, g.end.floor, z, g.size * 0.8, s - land);
      }
      i++;
    }
    for (const g of strays) {
      const k = (t - g.t0) / g.fly;
      const f = Math.min(1, Math.max(0, k));
      const x = at.x + Math.cos(g.a) * g.r * f;
      const z = at.z + Math.sin(g.a) * g.r * f;
      if (k < 0) put(i, 0, -9, 0, 0);
      else if (k < 1) put(i, x, 1.1 * (1 - k) + Math.sin(k * Math.PI) * g.up, z, g.size);
      else splat(i, x, 0, z, g.size, (k - 1) * g.fly);
      i++;
    }
    for (const g of drips) {
      const s = t - g.t0;
      if (s < 0 || (mine && !p)) put(i, 0, -9, 0, 0);
      else {
        g.at ??= { x: last.x + g.x, y: last.y + g.y, z: last.z + g.z, floor: last.y };
        const y = g.at.y - 5 * s * s;
        if (y > g.at.floor) put(i, g.at.x, y, g.at.z, g.size);
        else splat(i, g.at.x, g.at.floor, g.at.z, g.size * 1.4, s);
      }
      i++;
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
  update(0);
  game.addEffect(LIFE, update, () => {
    mesh.removeFromParent();
    mesh.dispose();
    geometry.dispose();
    material.dispose();
    screen?.clear();
    game.scenery.cartRattle = 0;
  });
}

// Sauce on your eyes: chunky low-res splats round the edges (the middle stays
// clear enough to fight), running down as they thin out, gone in 3 s
function screenSauce(colors) {
  const el = document.getElementById('hud-sauce');
  const g = el.getContext('2d');
  const W = el.width;
  const H = el.height;
  const blobs = [];
  for (let n = 0; n < 15; n++) {
    const a = (n / 15) * Math.PI * 2 + rnd(-0.2, 0.2);
    const far = rnd(0.62, 1.05);
    const x = W / 2 + Math.cos(a) * (W / 2) * far;
    const y = H / 2 + Math.sin(a) * (H / 2) * far;
    const r = rnd(5, 13);
    const parts = Array.from({ length: 9 }, () => {
      const b = rnd(0, Math.PI * 2);
      const d = r * rnd(0.7, 1.7);
      return [Math.cos(b) * d, Math.sin(b) * d, r * rnd(0.12, 0.4)];
    });
    blobs.push({ x, y, r, parts, c: colors[n % 3], run: rnd(6, 26), w: rnd(1.5, 3.5), gone: rnd(1.6, 3) });
  }
  const dot = (x, y, r) => {
    g.beginPath();
    g.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
    g.fill();
  };
  return {
    draw(s) {
      g.clearRect(0, 0, W, H);
      for (const b of blobs) {
        const k = Math.min(1, s / 0.07); // (it smacks on)
        const thin = Math.max(0, Math.min(1, (b.gone - s) / 0.7));
        if (!thin) continue;
        g.globalAlpha = 0.92 * thin;
        g.fillStyle = b.c;
        const slide = s * s * 1.6;
        const run = b.run * (1 - Math.exp(-s * 1.3));
        dot(b.x, b.y + slide, b.r * k * (0.6 + 0.4 * thin));
        for (const [x, y, r] of b.parts) dot(b.x + x * k, b.y + y * k + slide, r * k);
        g.fillRect(b.x - b.w / 2, b.y + slide, b.w, b.r + run);
        dot(b.x, b.y + slide + b.r + run, b.w * 0.8);
      }
      g.globalAlpha = 1;
    },
    clear: () => g.clearRect(0, 0, W, H),
  };
}

// ---------------------------------------------------------------------------
// Sauced (the Groom, Dec 22): a guest's own texture with tomato sauce drawn all
// over it, in the same hard pixels. Every roster texture is 128 across with the
// face in the top left corner; the torso's under it, or beside it on Jamal's.
// Kept off the eyes and mouth, so you can still tell who it is.

const SKIN = 128;
// (bright, thick, with seeds, basil and lumps in it: thin dark red reads as blood)
const SAUCES = [[178, 34, 12], [240, 58, 22], [255, 106, 46], [255, 226, 180]];
const [SEED, BASIL, LUMP] = [[255, 214, 110], [70, 150, 40], [255, 136, 70]];
// [x, y, size, drip length] from the region's corner
const ON_FACE = [[9, 3, 9, 8], [41, 13, 8, 9], [6, 39, 8, 4]];
const ON_TORSO = [[33, 20, 17, 15], [7, 44, 11, 11], [54, 50, 12, 11], [28, 68, 8, 5]];
// the back of the torso, where it isn't the front's drawing mirrored (on the sheet)
const BACK = [96, 113, 7, 5];
const ON_BACK = { mother: [116, 102, 6, 5], manager: BACK, crasher: BACK, bestman: BACK, caterer: BACK, dj: BACK, photo: [118, 90, 7, 7], groom: [16, 97, 9, 12], ring: [3, 62, 5, 10], bartender: [3, 62, 5, 10] };
const skins = { sauce: new Map(), flux: new Map() }; // a texture → it, sauced; or covered in flux (the bride's: no seeds in that, and it shines)
const FLUX = [[108, 24, 168], [194, 60, 255], [226, 130, 255], [255, 236, 255]];

export function saucedSkin(map, id, of = 'sauce') {
  if (skins[of].has(map)) return skins[of].get(map);
  const [EDGE, SAUCE, WET, SHINE] = of === 'flux' ? FLUX : SAUCES;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SKIN;
  const g = canvas.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(map.image, 0, 0, SKIN, SKIN);
  let seed = 7;
  const r = (a, b) => a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a);
  const wet = new Uint8Array(SKIN * SKIN);
  const torso = id === 'groom' ? { x: 48, y: 0, w: 64, h: 80 } : { x: 0, y: 48, w: 64, h: 80 };
  const face = { x: 0, y: 0, w: 48, h: 48 };
  const dot = (x, y, s, in_) => {
    for (let v = Math.floor(y - s); v <= y + s; v++) {
      for (let u = Math.floor(x - s); u <= x + s; u++) {
        if (u < in_.x || v < in_.y || u >= in_.x + in_.w || v >= in_.y + in_.h || (u + 0.5 - x) ** 2 + (v + 0.5 - y) ** 2 > s * s) continue;
        if (in_ === face && u > 9 && u < 38 && v > 11 && v < 36) continue; // (eyes, nose and mouth)
        wet[v * SKIN + u] = 1;
      }
    }
  };
  // a splat: a lumpy middle, fingers flung out with a drop at the end of each,
  // and runs down from it
  const splat = (x, y, s, run, in_) => {
    dot(x, y, s * 0.74, in_);
    const n = 5 + Math.round(s / 5);
    for (let i = 0; i < n; i++) {
      const a = ((i + r(-0.3, 0.3)) / n) * Math.PI * 2;
      const far = s * r(0.75, 1.2);
      for (let d = 0; d < far; d += 0.7) dot(x + Math.cos(a) * d, y + Math.sin(a) * d, Math.max(1, s * 0.4 * (1 - d / far)), in_);
      dot(x + Math.cos(a) * far, y + Math.sin(a) * far, Math.max(1.3, s * r(0.16, 0.28)), in_);
    }
    for (let i = 0; i < Math.max(1, Math.round(s / 6)); i++) {
      const u = x + r(-0.6, 0.6) * s;
      const long = run * r(0.55, 1);
      for (let d = 0; d < long; d++) dot(u, y + d, 1.5, in_);
      dot(u, y + long, 2.4, in_);
    }
  };
  const place = (list, at) => list.forEach(([x, y, s, run]) => splat(at.x + x, at.y + y, s, run, at));
  place(ON_FACE, face);
  place(ON_TORSO, torso);
  // everything else on the sheet (hair, arms, hands, legs, what they carry)
  const rest = { x: 0, y: 0, w: SKIN, h: SKIN };
  const back = ON_BACK[id];
  if (back) splat(...back, rest);
  for (let v = 6; v < SKIN; v += 23) {
    for (let u = 6; u < SKIN; u += 23) {
      const [x, y] = [u + r(-5, 5), v + r(-5, 5)];
      if (back && Math.hypot(x - back[0], y - back[1]) < back[2] * 2) continue;
      if ([face, torso].some((b) => x > b.x - 6 && x < b.x + b.w + 6 && y > b.y - 6 && y < b.y + b.h + 6)) continue;
      splat(x, y, r(4, 6.5), r(3, 7), rest);
    }
  }
  // lit from the top left, dark round the lower right, with seeds in the thick of it
  const px = g.getImageData(0, 0, SKIN, SKIN);
  const at = (u, v) => u >= 0 && v >= 0 && u < SKIN && v < SKIN && wet[v * SKIN + u];
  for (let v = 0; v < SKIN; v++) {
    for (let u = 0; u < SKIN; u++) {
      if (!at(u, v)) continue;
      const c = !at(u + 1, v) || !at(u, v + 1) ? EDGE : !at(u - 1, v) || !at(u, v - 1) ? WET : !at(u - 2, v - 2) && at(u + 2, v + 2) && r(0, 1) < 0.4 ? SHINE : SAUCE;
      px.data.set([...c, 255], (v * SKIN + u) * 4);
    }
  }
  for (let n = 0; n < (of === 'flux' ? 0 : 420); n++) {
    const [u, v] = [Math.floor(r(2, SKIN - 3)), Math.floor(r(2, SKIN - 3))];
    if (!at(u - 2, v) || !at(u + 3, v) || !at(u, v - 2) || !at(u, v + 3)) continue;
    const [c, wide, high] = [[SEED, 1, 2], [SEED, 2, 1], [LUMP, 2, 2], [BASIL, 2, 1]][n % 4];
    for (let j = 0; j < high; j++) for (let i = 0; i < wide; i++) px.data.set([...c, 255], ((v + j) * SKIN + u + i) * 4);
  }
  g.putImageData(px, 0, 0);
  const texture = map.clone();
  texture.source = new T.Source(canvas);
  texture.needsUpdate = true;
  skins[of].set(map, texture);
  return texture;
}

// ---------- The icons over people's heads ----------
// In 16 pixels a side, a letter a colour. A tomato if you're Sauced; a sparkle
// if you're clean, once the boss fight's on (the Groom, Dec 22).
const INK = { k: '#1c1420', r: '#e0321c', d: '#a81a10', o: '#ff7a55', w: '#ffffff', g: '#3f9b35', l: '#7ed058', b: '#5fd0ff', c: '#c9f2ff' };
const ICONS = {
  tomato: [
    '.......kk.......',
    '...kkkkggkkkk...',
    '..kgllkggkllgk..',
    '..kkgllllllgkk..',
    '.krrkgglggkrrdk.',
    'krooorkggkrrrrdk',
    'krowworkkrrrrrdk',
    'krowwrrrrrrrrrdk',
    'krorrrrrrrrrrddk',
    'krrrrrrrrrrrrddk',
    'krrrrrrrrrrrrddk',
    '.krrrrrrrrrrddk.',
    '.kdrrrrrrrrdddk.',
    '..kddrrrrddddk..',
    '...kkddddddkk...',
    '.....kkkkkk.....',
  ],
  clean: [
    '......kk........',
    '......kbk...k...',
    '.....kbck..kbk..',
    '.....kcck.kbwbk.',
    '....kbcwbk.kbk..',
    '...kbcwwcbk.k...',
    '.kkbcwwwwcbkk...',
    'kbccwwwwwwccbk..',
    '.kkbcwwwwcbkk...',
    '...kbcwwcbk.....',
    '....kbwcbk..k...',
    '.....kcck..kbk..',
    '.....kcbk.kbwbk.',
    '......kbk..kbk..',
    '......kk....k...',
    '................',
  ],
};
// Whose side you're on, in level 2: the Groom's own picture, square for square (Dec 25), with a thin pale edge so that a
// black suit shows up in the dark
const THEM_INK = { g: '#7fdc3a', d: '#3f8a22', y: '#fff36a', t: '#8a5fc0', h: '#4a2c1a', s: '#ffbf92', k: '#141414', w: '#ffffff', r: '#d61f26', p: '#ff8faf' };
const THEM = {
  groom: [
    '..hh..',
    '.hhhh.',
    '.ssss.',
    '.ssss.',
    '.ssss.',
    '..ss..',
    '.kkkk.',
    'kkwwkk',
    'kkwwrk',
    'kkkkkk',
    'kkkkkk',
    'kkkkkk',
    'skkkks',
    '.k..k.',
    '.k..k.',
    '.k..k.',
    '.k..k.',
    '.k..k.',
    'kk..kk',
  ],
  bride: [
    '...www...',
    '..whhhw..',
    '.whhhhhw.',
    '.whssshw.',
    '.whssshw.',
    '.wwsssww.',
    '.wwwswww.',
    'wwsssssww',
    'wswwwwwsw',
    'wswwwwwsw',
    'wswpppwsw',
    '..sppps..',
    '..wwwww..',
    '..wwwww..',
    '..wwwww..',
    '.wwwwwww.',
    '.wwwwwww.',
    '.wwwwwww.',
    'wwwwwwwww',
  ],
};
// Been eaten (the bride's church): his, Dec 25: “marked by a magnet symbol”
THEM.magnet = [
  '.www.....www.',
  '.www.....www.',
  '.www.....www.',
  '.rrr.....rrr.',
  '.rrr.....rrr.',
  '.rrr.....rrr.',
  '.rrr.....rrr.',
  '.rrrr...rrrr.',
  '..rrrrrrrrr..',
  '...rrrrrrr...',
  '....rrrrr....',
];
// Mutated (the chemistry lab): the same two, gone green, with eyes like lamps, their clothes in rags and more arms than they had
const rot = (rows, more) => rows.map((row, y) => [...`.${row}.`].map((c, x) => more[`${y},${x}`] ?? (c === 's' ? 'g' : c === 'p' || c === 'r' ? 't' : c === 'h' ? 'd' : c)).join(''));
const bits = (list) => Object.fromEntries(list.split(' ').map((s) => [s.slice(2), s[0]]));
THEM.groomMut = rot(THEM.groom, bits('y:3,3 y:3,4 d:1,1 d:0,1 d:1,6 d:0,6 g:8,0 g:7,0 g:9,7 g:10,7 t:8,4 .:11,2 .:16,6 g:13,2 g:14,2 g:6,0'));
THEM.brideMut = rot(THEM.bride, bits('y:4,4 y:4,6 g:7,0 g:6,0 g:8,10 g:9,10 .:3,2 .:9,1 .:15,3 .:17,8 .:18,2 .:18,6 g:12,2 g:12,8 d:0,3 d:0,7'));
export const isPicture = (name) => name in THEM;
const iconMaps = {};
export function statusIcon(name) {
  if (THEM[name] && !iconMaps[name]) {
    const map = pixelTexture(20 * 6, (g, s) => {
      const rows = THEM[name];
      const left = (s - rows[0].length * 6) / 2;
      for (const edge of [1, 0]) rows.forEach((row, y) => [...row].forEach((c, x) => {
        if (!THEM_INK[c]) return;
        g.fillStyle = edge ? '#f3eee7' : THEM_INK[c];
        g.fillRect(left + x * 6 - edge, 3 + y * 6 - edge, 6 + 2 * edge, 6 + 2 * edge);
      }));
    });
    map.minFilter = LinearMipmapLinearFilter; // (or they come apart, far off)
    map.generateMipmaps = true;
    iconMaps[name] = map;
  }
  if (THEM[name]) return iconMaps[name];
  const rows = ICONS[name];
  iconMaps[name] ??= pixelTexture(rows.length, (g) => {
    rows.forEach((row, y) => [...row].forEach((c, x) => {
      if (!INK[c]) return;
      g.fillStyle = INK[c];
      g.fillRect(x, y, 1, 1);
    }));
  });
  return iconMaps[name];
}

// ---------------------------------------------------------------------------
// A bottle shaken past its last bubble goes off in the hand holding it (the
// Groom, Dec 22): FIZZ.replaceTime in all. `t` is seconds since it blew.
export const BURST = { look: 1.7, drop: 3, fresh: 4.3, end: 5 };

// What's left in the fist: the neck, in its foil, ending in jagged glass.
// Along z as FirstPerson.glb's bottle is, the cork's end at +0.23.
export function brokenBottle() {
  const N = 9;
  const teeth = [0.03, -0.022, 0.044, 0.004, -0.034, 0.036, -0.008, 0.046, 0.012];
  const p = [];
  const c = [];
  const [foil, dark, glass, edge] = [0xc99a35, 0x173f26, 0x2f7a45, 0x4f9c68].map((h) => new T.Color(h));
  const at = (i, z, r) => [Math.cos((i / N) * Math.PI * 2) * r, Math.sin((i / N) * Math.PI * 2) * r, z];
  const band = (z1, r1, z2, r2, k1, k2) => {
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      const [a, b] = [at(i, z1, r1), at(j, z1, r1)];
      const [d, e] = [at(i, z2 ?? teeth[i], r2), at(j, z2 ?? teeth[j], r2)];
      p.push(...a, ...b, ...e, ...a, ...e, ...d);
      const lit = [1, 0.7, 1.35][i % 3]; // (flat facets catching the light)
      for (const k of [k1, k1, k2, k1, k2, k2]) c.push(k.r * lit, k.g * lit, k.b * lit);
    }
  };
  band(0.232, 0.013, 0.12, 0.018, foil, foil);
  band(0.12, 0.018, 0.085, 0.03, dark, dark);
  band(0.085, 0.03, 0.06, 0.045, dark, glass);
  band(0.06, 0.045, null, 0.048, glass, edge);
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
  return new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, fog: false }));
}

// Glass, foil, label and cork flying out of (x, y, z) in a ball of foam. The
// glass tumbles, bounces once or twice off `floor` and lies there glinting.
export function bottleBurst(game, x, y, z, floor, mine) {
  const LIFE = 1.5;
  const GLASS = 34;
  const FOAM = 30;
  const paint = [0x2f7a45, 0x58b06c, 0x1f5a33, 0xc8ffd4, 0xe8b93e, 0xfff1cf];
  const make = (geometry, count, opacity) => {
    const m = new T.InstancedMesh(geometry, new T.MeshBasicMaterial({ transparent: true, opacity, side: T.DoubleSide }), count);
    m.frustumCulled = false;
    game.scene.add(m);
    return m;
  };
  const glass = make(new T.TetrahedronGeometry(1), GLASS + 1, 1);
  const foam = make(new T.IcosahedronGeometry(1, 0), FOAM, 0.95);
  const o = new T.Object3D();
  const color = new T.Color();
  const bits = Array.from({ length: GLASS + 1 }, (_, i) => {
    const cork = i === GLASS;
    const a = rnd(0, Math.PI * 2);
    const v = rnd(1.6, 5.2);
    glass.setColorAt(i, color.setHex(cork ? 0xd9a066 : paint[i % paint.length]));
    const size = cork ? 0.035 : rnd(0.02, 0.055);
    return { x, y, z, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: cork ? 9 : rnd(0.6, 4.8), spin: rnd(9, 26), size, thin: cork ? 1 : rnd(0.2, 0.5) };
  });
  const puffs = Array.from({ length: FOAM }, (_, i) => {
    const a = rnd(0, Math.PI * 2);
    const up = rnd(-0.35, 1);
    const flat = Math.sqrt(1 - up * up);
    foam.setColorAt(i, color.setHex([0xffffff, 0xfff5d0, 0xffdf7d][i % 3]));
    return { x: Math.cos(a) * flat, y: up, z: Math.sin(a) * flat, far: rnd(0.35, 1.15), size: rnd(0.05, 0.13) };
  });
  const splash = mine ? screenSauce(['#fff3c4', '#ffe28a', '#fffdf2']) : null;
  const update = (k, dt = 0) => {
    const t = k * LIFE;
    bits.forEach((b, i) => {
      b.vy -= 13 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.z += b.vz * dt;
      if (b.y < floor + 0.03) {
        b.y = floor + 0.03;
        b.vy = b.vy < -1 ? b.vy * -0.35 : 0;
        b.vx *= 0.5;
        b.vz *= 0.5;
        b.spin *= 0.4;
      }
      o.position.set(b.x, b.y, b.z);
      o.rotation.set(b.spin * t, b.spin * 0.7 * t + i, 0);
      const s = b.size * Math.min(1, (1 - k) * 5);
      o.scale.set(s, s * b.thin, s * 1.4);
      o.updateMatrix();
      glass.setMatrixAt(i, o.matrix);
    });
    const out = 1 - Math.exp(-t * 9);
    const left = Math.max(0, 1 - t / 0.75);
    puffs.forEach((f, i) => {
      o.position.set(x + f.x * f.far * out, Math.max(floor + 0.04, y + f.y * f.far * out - 1.6 * t * t), z + f.z * f.far * out);
      o.rotation.set(i, t * 3, 0);
      o.scale.setScalar(f.size * Math.min(1, 0.35 + t * 12) * left);
      o.updateMatrix();
      foam.setMatrixAt(i, o.matrix);
    });
    glass.instanceMatrix.needsUpdate = foam.instanceMatrix.needsUpdate = true;
    splash?.draw(t * 2);
  };
  update(0);
  game.addEffect(LIFE, update, () => {
    for (const m of [glass, foam]) {
      m.removeFromParent();
      m.dispose();
      m.geometry.dispose();
      m.material.dispose();
    }
    splash?.clear();
  });
}
