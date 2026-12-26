import { dress } from './dressing.js';
import { equipment, fitted } from './props.js';
import { TEAM_COLOR, tierCount } from './team.js';
// Level 1 as the player sees it (three.js), for game.js: every solid box in
// level1.js drawn by its kind, the floors, the decor (the statue, the far
// skyline), the lamps for the section you're in, and what the director moves
// around: the cart, the taxis, the train and the gates, hazards (the
// acid pools, the Don’s hits, the slam), health pickups, the regular cart guy and his cart out front (the intro: it
// shakes, then glows green), the safe rooms' red doors and the objective
// marker. Static boxes are
// merged per material, so the whole level is a few dozen draw calls.

import * as THREE from 'three';
import { BLOCK_CART, BOTTLES, BOXES, CITY, DECOR, GROUNDS, MAP, METRO, PICKUPS, TORCH, metroSpot } from './level1.js';
import * as models from './models.js';
import { DEATH, EMERGE } from './director.js';
import { BURNT, MASS } from './horde.js';
import { CAST_FPS, CastActor, bakeClip, castModel, groundSpeed } from './cast.js';

// kind → how it's drawn: a texture (t, tiled every s metres) or a colour (c)
const LOOK = {
  brick: { t: 'brick', s: 2 }, plaster: { t: 'plaster', s: 3 }, floorboards: { t: 'wood', s: 2 },
  roof: { t: 'tar', s: 4 }, stair: { t: 'concrete', s: 1.5 }, iron: { c: '#3a3230' }, rail: { c: '#26262a' },
  wall: { t: 'concrete', s: 3 }, mbox: { t: 'cardboard', s: 0.8 },
  table: { t: 'wood', s: 1.5 }, couch: { c: '#6a2a2a' }, shelf: { t: 'wood', s: 1.5 }, bed: { c: '#c8c0b0' },
  vent: { t: 'steel', s: 1 }, tank: { t: 'wood', s: 2 }, barricade: { t: 'plywood', s: 4 },
  // the sauce stands (the cart run's safe houses): a green shed over the road
  standpost: { c: '#2f6b3a' }, standroof: { c: '#3c7f47' },
  dumpster: { c: '#2c5a35' }, trash: { c: '#18181a' }, crates: { t: 'crate', s: 0.8 },
  shopfront: { c: '#1c2a38' }, cellar: { t: 'brick', s: 2 }, shopfloor: { t: 'lino', s: 2 },
  counter: { c: '#c8c0b0' }, fridge: { c: '#e8ece8', e: '#304030' }, breaker: { c: '#6a6e70' }, boiler: { c: '#7a4a2a' },
  newsbox: { c: '#2d5aa6' }, hydrant: { c: '#b8261c' }, stall: { c: '#c8342a' }, elevator: { t: 'steel', s: 2 },
  tile: { t: 'tile', s: 2 }, platform: { t: 'concrete', s: 2 }, ceiling: { c: '#2a2c30' }, pillar: { c: '#2f5a3e' },
  metrorail: { c: '#1f5a34' }, metrocar: { c: '#8e989f' }, traindoor: { c: '#8f979c' }, trainlight: { c: '#fff6df', e: '#fff1cf' },
  bench: { t: 'wood', s: 1 }, trainfloor: { c: '#3a3a40' }, train: { t: 'steel', s: 3 }, console: { c: '#222226' },
  seat: { c: '#c8782a' }, hull: { t: 'orange', s: 4 }, cabin: { t: 'orange', s: 4 }, deck: { t: 'deck', s: 2 },
  wheelhouse: { t: 'orange', s: 3 }, seawall: { t: 'stone', s: 3 }, stone: { t: 'stone', s: 3 },
  parapet: { t: 'stone', s: 2 }, mouth: { c: '#040406' }, pedestal: { t: 'stone', s: 4 }, planter: { t: 'stone', s: 2 },
  statue: { t: 'copper', s: 3 }, torcharm: { t: 'copper', s: 2 },
  door: { c: '#9a1c14' }, neon: { c: '#39ff7a', e: '#39ff7a' }, pick: { c: '#d9b547', e: '#3a2a08' }, booth: { t: 'plaster', s: 3 },
};
const GROUND_LOOK = {
  asphalt: 'asphalt', sidewalk: 'sidewalk', concrete: 'concrete', floorboards: 'wood', shopfloor: 'lino',
  tile: 'tile', track: 'track', deck: 'deck', water: 'water', stone: 'stone',
};
// Lamps for each section (section → [x, y, z] of each light; the first few
// along streets also get a pole). Six lights at a time, moved as you go.
const LAMPS = [
  [[0, 2.9, 52], [0, 6.1, 52], [0, 9.3, 52], [0, 12.5, 60], [-4, 3, 42], [5, 5, 30]],
  [[-6.35, 5.1, 28], [6.35, 5.1, 14], [-6.35, 5.1, 0], [6.35, 5.1, -14], [-6.35, 5.1, -28], [-21, 3.6, -2]],
  [[-10, 5.1, -45], [-40, 5.1, -59], [-70, 5.1, -45], [-100, 5.1, -59], [-130, 5.1, -45], [-155, 5.1, -59]],
  [[-160, -3.6, -74], [-172, -3.6, -74], [-184, -3.6, -74], [-196, -3.6, -74], [-163, -1, -66], [-176, -3.8, -80]],
  [[375, 4, 0], [390, 4, -6], [405, 4, 6], [420, 4, 0], [395, 8, 4], [425, 3, -6]],
  [[370, 5, 330], [430, 5, 330], [366, 5, 290], [434, 5, 290], [400, 18, 300], [400, 5, 345]],
  // Shub-Dogoth's arena (its fight's part of section 1)
  [[8, 5.1, -42.6], [8, 5.1, -4], [37.8, 5.1, -30], [37.8, 5.1, -14], [23, 5.1, -19], [23, 5.1, -43]],
];
const AFTER = new Set(['franken', 'leave', 'demo', 'breaker', 'regroup']); // (the cart's gone: Shub-Dogoth threw it away)
const TENTACLES = 11; // across the way onto Canal Street
const LINKS = 11;
const UP = new THREE.Vector3(0, 1, 0);
const [_tv, _tw, _ts, _tq, _tm] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Quaternion(), new THREE.Matrix4()];
const TURN = Math.PI * 2;
const clamp01 = (t) => Math.min(1, Math.max(0, t));
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, k) => a + (b - a) * k;
const ARENA = 6; // (its place in LAMPS)
const POLES = new Set(['1', '2', '6']); // (sections whose lamps stand on poles)
const LAMP = 45; // a lamp's light
const LAMP_ON = 0xffd27a; // a lamp head lit, and out
const LAMP_OFF = 0x23211d;
const WAVE_SPEED = 25; // m/s: the lamps coming back on, out from the breaker
const MAX_TAXIS = 6;
const MAX_HAZARDS = 24;
const POOL_BUBBLES = 14; // rising at once in an acid pool
const _bubble = new THREE.Object3D();


// A lamp catching: on and off a few times a second, 0 or 1
function flicker(time, seed) {
  return Math.sin(time * 37 + seed * 5.1) + Math.sin(time * 23 + seed * 2.3) > 0.3 ? 1 : 0;
}

// A box from (min, max), its texture laid on in world units (s metres a tile)
export function worldBox(min, max, s = 2) {
  const w = max.x - min.x;
  const h = max.y - min.y;
  const d = max.z - min.z;
  const geo = new THREE.BoxGeometry(w, h, d, Math.max(1, Math.ceil(w / 4)), Math.max(1, Math.ceil(h / 4)), Math.max(1, Math.ceil(d / 4)));
  geo.translate(min.x + w / 2, min.y + h / 2, min.z + d / 2);
  const pos = geo.getAttribute('position');
  const nor = geo.getAttribute('normal');
  const uv = geo.getAttribute('uv');
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    const pz = pos.getZ(i);
    if (Math.abs(nor.getX(i)) > 0.5) uv.setXY(i, pz / s, py / s);
    else if (Math.abs(nor.getZ(i)) > 0.5) uv.setXY(i, px / s, py / s);
    else uv.setXY(i, px / s, pz / s);
  }
  return geo;
}

// Merge geometries (position, normal, uv; non-indexed) into one
export function merge(list) {
  const out = { position: [], normal: [], uv: [] };
  for (const src of list) {
    const g = src.index ? src.toNonIndexed() : src;
    for (const name of ['position', 'normal', 'uv']) {
      const a = g.getAttribute(name);
      if (a) out[name].push(...a.array);
      else if (name === 'uv') out.uv.push(...new Array(g.getAttribute('position').count * 2).fill(0));
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(out.position, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(out.normal, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(out.uv, 2));
  return geo;
}

// GLB vertices are ordered from the bottom up so damage costs no extra draws.
function weddingCake() {
  const asset = castModel('cake');
  if (!asset) return fallbackCake();
  const root = asset.clone();
  const tiers = root.getObjectByName('Cake');
  const linen = root.getObjectByName('Linen');
  const material = new THREE.MeshBasicMaterial({ map: tiers.material.map, vertexColors: true, side: THREE.DoubleSide, fog: false }); // (no fog: it's seen going into orbit)
  tiers.material = linen.material = material;
  tiers.geometry = tiers.geometry.clone();
  const sparks = new THREE.BufferGeometry();
  const pos = new THREE.BufferAttribute(new Float32Array(4 * 24 * 3), 3);
  sparks.setAttribute('position', pos);
  const points = new THREE.Points(sparks, new THREE.PointsMaterial({
    color: 0xffda87, size: 0.043, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false
  }));
  points.frustumCulled = false;
  root.add(points);
  root.showTiers = (count, finale, time) => {
    tiers.geometry.setDrawRange(0, tiers.userData.ends[count]);
    linen.visible = finale;
    root.scale.setScalar(finale ? 1 : 0.48);
    points.visible = finale && count > 0;
    if (!points.visible) return;
    // Local particles at the four sparkler tips. No network objects or timers.
    for (let i = 0; i < pos.count; i++) {
      const a = ([2, 10, 14, 22][i % 4] - 0.5) * Math.PI / 12;
      const t = (time * 3.6 + i * 0.618) % 1;
      const r = t * t * (0.12 + (i % 3) * 0.046);
      pos.setXYZ(i, 1.31 * Math.sin(a) + r * Math.sin(i * 17),
        1.29 + r * Math.cos(i * 11) + t * (0.16 - 0.19 * t), 1.31 * Math.cos(a) + r * Math.cos(i * 17));
    }
    pos.needsUpdate = true;
  };
  return root;
}

// Seven removable bun rings, frank filling, piped icing and the couple.
// Bake vertex colours into one batch and reveal only the surviving rings.
function fallbackCake() {
  const parts=[],colors=[],ends=[0];
  function layer(geo,color,x,y,z){
    const g=geo.toNonIndexed().translate(x,y,z);
    const c=new THREE.Color(color);
    for(let i=0;i<g.attributes.position.count;i++) colors.push(c.r,c.g,c.b);
    parts.push(g);
  }
  for(let i=0;i<7;i++){
    const r=.43-i*.048, y=.082+i*.162;
    layer(new THREE.CylinderGeometry(r,r,.15,16),0xf4b454,0,y,0);
    for(let n=0;n<12;n++){
      const a=n*Math.PI/6;
      layer(new THREE.SphereGeometry(.07,6,4).scale(r*3,1,1).rotateY(-a),0xb63820,r*Math.sin(a),y,r*Math.cos(a));
    }
    layer(new THREE.CylinderGeometry(r+.035,r+.035,.034,16),i%2?0xf23423:0xffcf24,0,y+.041,0);
    layer(new THREE.CylinderGeometry(r+.02,r+.03,.027,16),0xffedba,0,y+.075,0);
    ends.push(colors.length/3);
  }
  for(const side of [-1,1]){
    const x=.079*side;
    layer(new THREE.CylinderGeometry(.061,.076,.2,8),side<0?0x222131:0xfff0dc,x,1.24,0);
    layer(new THREE.SphereGeometry(.061,8,5).scale(1,1.5,1),0xe66e40,x,1.36,0);
    for(const a of [-1,1]) layer(new THREE.BoxGeometry(.018,.02,.018),0x191221,x+.024*a,1.38,.052);
    if(side>0) layer(new THREE.CylinderGeometry(.05,.11,.22,6),0xfffafa,x,1.34,-.055);
    else layer(new THREE.BoxGeometry(.071,.034,.03),0xed2639,x,1.3,.055);
  }
  ends[7]=colors.length/3;
  const geo=merge(parts);
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  const cake=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true}));
  cake.ends=ends;
  return cake;
}

export class Scenery {
  constructor(game) {
    this.game = game;
    // (all of it in one group, so another map's can take its place: game.js remap)
    this.root = new THREE.Group();
    this.scene = this.root;
    game.scene.add(this.root);
    this.textures = game.levelTextures ??= new Map();
    this.materials = game.levelMaterials ??= new Map();
    this.gated = new Map(); // gate name → [meshes]
    this.section = -1;
    this.build();
  }

  // Gone for good (the next city's is another one)
  dispose() {
    this.root.removeFromParent();
    this.root.traverse((o) => o.isMesh && o.geometry.dispose());
  }

  texture(name) {
    if (!this.textures.has(name)) {
      let t;
      if (name.startsWith('facade')) t = models.facadeTexture(Number(name.slice(6)));
      else if (name === 'asphalt') t = models.asphaltTexture();
      else if (name === 'sidewalk') t = models.sidewalkTexture();
      else if (name === 'plywood') t = models.plywoodTexture();
      else if (name === 'crate') {
        t = models.crateTexture();
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
      } else t = models.surfaceTexture(name);
      this.textures.set(name, t);
    }
    return this.textures.get(name);
  }

  // One material per look (shared by everything drawn that way)
  material(key, look) {
    if (!this.materials.has(key)) {
      const opts = look.t ? { map: this.texture(look.t) } : { color: look.c };
      if (look.e) opts.emissive = new THREE.Color(look.e);
      if (look.side) opts.side = look.side;
      this.materials.set(key, this.game.lambert(opts));
    }
    return this.materials.get(key);
  }

  add(mesh) {
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    this.scene.add(mesh);
    return mesh;
  }

  build() {
    // Solid boxes, merged per look (gated boxes per gate, so they can come and go)
    const groups = new Map(); // key → { look, geos, gate }
    const put = (key, look, geo, gate) => {
      const k = gate ? `${key}|${gate}` : key;
      if (!groups.has(k)) groups.set(k, { key, look, geos: [], gate });
      groups.get(k).geos.push(geo);
    };
    this.painted = this.game.lambert({ vertexColors: true });
    const replaced = dress(this);
    for (const b of BOXES) {
      if (replaced.has(b)) continue;
      if (b.kind === 'blockcart') continue; // (drawn as the cart: buildCart)
      if (b.kind === 'tentacles') continue; // (buildTentacles)
      if (b.kind === 'building') {
        put(`facade${b.style ?? 0}`, { t: `facade${b.style ?? 0}` }, worldBox(b.min, b.max, 0), b.gate);
        if (b.sign) this.sign(b);
        continue;
      }
      const look = LOOK[b.kind] ?? { c: '#777777' };
      put(b.kind, look, worldBox(b.min, b.under ? { ...b.max, y: b.max.y - 0.2 } : b.max, look.s ?? 2), b.gate);
    }
    for (const b of DECOR) {
      if (b.kind === 'statue' || b.kind === 'torcharm') continue;
      if (b.kind === 'building') put(`facade${b.style ?? 0}`, { t: `facade${b.style ?? 0}` }, worldBox(b.min, b.max, 0), null);
      else put(b.kind, LOOK[b.kind] ?? { c: '#5f9a86' }, worldBox(b.min, b.max, LOOK[b.kind]?.s ?? 2), null);
    }
    for (const { key, look, geos, gate } of groups.values()) {
      // facades: one window bay every 4 m across, 3.5 m up
      if (key.startsWith('facade')) for (const g of geos) this.facadeUV(g);
      const mesh = this.add(new THREE.Mesh(merge(geos), this.material(key, look)));
      if (gate) {
        if (!this.gated.has(gate)) this.gated.set(gate, []);
        this.gated.get(gate).push(mesh);
      }
    }

    // Floors
    const floors = new Map();
    for (const f of GROUNDS) {
      const name = GROUND_LOOK[f.mat] ?? 'concrete';
      const w = f.x1 - f.x0;
      const d = f.z1 - f.z0;
      const tile = name === 'asphalt' ? 4 : name === 'water' ? 8 : 2;
      const m = name === 'tile' ? 1 : 3; // (a square's side: the PS1's texture warp bends lines across big ones)
      const geo = new THREE.PlaneGeometry(w, d, Math.ceil(w / m), Math.ceil(d / m)).rotateX(-Math.PI / 2);
      geo.translate((f.x0 + f.x1) / 2, f.y + 0.001, (f.z0 + f.z1) / 2);
      const pos = geo.getAttribute('position');
      const uv = geo.getAttribute('uv');
      for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / tile, -pos.getZ(i) / tile);
      if (!floors.has(name)) floors.set(name, []);
      floors.get(name).push(geo);
    }
    for (const [name, geos] of floors) {
      const mesh = this.add(new THREE.Mesh(merge(geos), this.material(`floor:${name}`, { t: name })));
      if (name === 'water') this.water = mesh;
    }
    // the torch's flame
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.9, 2.2, 6), new THREE.MeshBasicMaterial({ color: 0xffb030 }));
    flame.position.set(TORCH.x, TORCH.y, TORCH.z);
    this.flame = this.add(flame);

    // Lamps: a pool of lights moved to the section you're in, and poles on the streets
    this.lights = Array.from({ length: 6 }, () => {
      const light = new THREE.PointLight(0xffc27a, 45, 22, 1.6);
      light.layers.enable(1);
      this.scene.add(light);
      return light;
    });
    const pole = new THREE.CylinderGeometry(0.07, 0.09, 5.5, 5);
    const head = new THREE.BoxGeometry(0.5, 0.18, 0.3);
    const poleMat = this.game.lambert({ color: 0x2b3a2e });
    // each head its own material, so heads go dark with the power and come
    // back one at a time (same shader for all, so no extra cost to draw)
    this.heads = {};
    for (const sec of POLES) {
      this.heads[sec] = LAMPS[sec].map(([x, y, z]) => {
        if (y < 4) return null;
        const p = new THREE.Mesh(pole, poleMat);
        p.position.set(x, 2.75, z);
        this.add(p);
        const hd = new THREE.Mesh(head, new THREE.MeshBasicMaterial({ color: LAMP_ON }));
        hd.position.set(x, 5.4, z);
        this.add(hd);
        return hd;
      });
    }
    this.wave = null; // the power coming back: { x, z, t } (powerOn)
    if (MAP.seed) this.buildCityLamps(pole, head, poleMat);
    if (CITY.subway.length) this.buildSubway();

    // Moving and changing things
    this.buildCart();
    this.taxis = Array.from({ length: MAX_TAXIS }, () => {
      const t = new THREE.Mesh(fitted('taxi', 1.9, 1.5, 4.4, Math.PI), this.painted);
      t.matrixAutoUpdate = true;
      t.visible = false;
      this.scene.add(t);
      return t;
    });
    this.buildHazards();
    this.buildPickups();
    // the objective marker
    this.marker = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.22, 0),
      new THREE.MeshBasicMaterial({ color: 0xf2d22a, depthTest: false, transparent: true, opacity: 0.85, fog: false }),
    );
    this.marker.renderOrder = 10;
    this.marker.visible = false;
    this.scene.add(this.marker);
    this.beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.22, 4, 8),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.24, fog: false, depthTest: false, depthWrite: false }),
    );
    this.beam.visible = false;
    this.scene.add(this.beam);
    this.cake = weddingCake();
    this.cake.visible = false;
    this.scene.add(this.cake);
    // The family's delivery crate stays behind after the outbreak.
    this.crate = new THREE.Mesh(fitted('crates', 0.85, 0.66, 0.72), this.painted);
    this.crate.position.set(BLOCK_CART.x, 0, BLOCK_CART.z - 1.14);
    this.crate.visible = false;
    this.scene.add(this.crate);
  }

  // facade UVs: one window bay per 4 m wide by 3.5 m tall
  facadeUV(geo) {
    const pos = geo.getAttribute('position');
    const nor = geo.getAttribute('normal');
    const uv = geo.getAttribute('uv');
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const pz = pos.getZ(i);
      if (Math.abs(nor.getX(i)) > 0.5) uv.setXY(i, pz / 4, py / 3.5);
      else if (Math.abs(nor.getZ(i)) > 0.5) uv.setXY(i, px / 4, py / 3.5);
      else uv.setXY(i, 0.02, 0.02); // (roofs: a plain corner of the brick)
    }
  }

  // A shop sign over a building's street side
  sign(b) {
    const text = b.sign === 'couch' ? 'COUCH WORLD' : b.sign.toUpperCase();
    const mat = new THREE.MeshBasicMaterial({ map: models.signTexture(text), side: THREE.DoubleSide });
    const w = Math.min(8, b.max.z - b.min.z - 1);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), mat);
    // the face nearest the street's middle (x = 0)
    const east = b.face ? b.face > 0 : Math.abs(b.max.x) < Math.abs(b.min.x);
    mesh.position.set(east ? b.max.x + 0.03 : b.min.x - 0.03, b.min.y + 0.9, (b.min.z + b.max.z) / 2);
    mesh.rotation.y = east ? Math.PI / 2 : -Math.PI / 2;
    this.add(mesh);
  }

  // The Walk-Up's models (cast.js, Dec 19): the cart guy beside his cart out
  // front, both facing the street you walk up from, as the models' notes
  // place them, and the same cart for the escort later. (The old box cart and
  // cart guy went on Dec 19.) The green light it gives off once it's turned.
  buildCart() {
    this.cartGlow = new THREE.PointLight(0x7aff3a, 0, 7, 2);
    this.cartGlow.position.set(BLOCK_CART.x, 1.6, BLOCK_CART.z);
    this.scene.add(this.cartGlow);
    const guy = castModel('cartguy');
    const cartModel = castModel('hotdogcart');
    const make = (o) => this.game.lambert(o);
    if (guy) {
      this.castGuy = new CastActor(guy, make);
      this.scene.add(this.castGuy.root);
      this.castGuyStep = groundSpeed(bakeClip(guy, 'Walk'), ['Foot.L', 'Foot.R']) || 1;
    }
    if (cartModel) {
      this.castCart = new CastActor(cartModel, make);
      this.scene.add(this.castCart.root);
      this.castEscort = new CastActor(cartModel, make);
      this.castEscort.root.visible = false;
      this.scene.add(this.castEscort.root);
    }
    this.castT = 0;
    this.castLast = null;
  }

  // The Walk-Up's cart guy and cart through the intro (cast.js), on the
  // intro's own beats (director.js): "The usual?" from its start (he serves:
  // TheUsual), the cart shakes at 2.2 s (he jumps back: Startle), its Outbreak
  // from 4.2 s so its green band lights as the first one climbs out (4.6 s),
  // held green after, and he runs off up the street at 4.8 s (Walk, paced to
  // his 5 m/s, vaulting the barriers)
  updateCastIntro(d, time) {
    const dt = this.castLast === null ? 0 : Math.max(0, Math.min(0.1, time - this.castLast));
    this.castLast = time;
    const st = d.st;
    const t = d.t ?? 0;
    const before = d.explore || st === 'start' || st === 'walkup';
    const intro = st === 'intro';
    const guy = this.castGuy;
    const cart = this.castCart;
    const want = (actor, name, from, rate = 1, loop = false) => {
      if (actor.name !== name) actor.play(name, from, rate, loop);
      else if (loop) actor.current.action.timeScale = rate;
    };
    if (guy) {
      const run = intro ? Math.max(0, t - 4.8) : 0;
      guy.root.visible = d.sec <= 1 && (before || (intro && t < 8));
      if (before || !intro) want(guy, 'Idle', 0, 1, true);
      else if (t < 2.2) want(guy, 'TheUsual', t);
      else if (t < 4.8) {
        if (guy.name !== 'Startle' && guy.name !== 'Idle') guy.play('Startle', t - 2.2);
      } else want(guy, 'Walk', 0, Math.min(4, 5 / this.castGuyStep), true);
      const gz = BLOCK_CART.z - run * 5 - (d.explore ? 1.65 : 0);
      // (he vaults the police barriers, z 39.5..40 and 1.4 m tall, on his way)
      const over = d.explore ? 0 : Math.max(0, 1 - ((gz - 39.75) / 0.9) ** 2);
      const back = intro && t > 2.2 ? 0.6 : 0;
      guy.root.position.set(BLOCK_CART.x - 1.54 - back, over * 1.55, gz);
      guy.root.rotation.y = d.explore ? 1.1 : run > 0 ? Math.PI : 0;
    }
    if (cart) {
      cart.root.visible = !d.cart && d.sec <= 1 && !AFTER.has(d.st);
      cart.root.position.set(BLOCK_CART.x, BLOCK_CART.y, BLOCK_CART.z);
      cart.root.rotation.set(0, 0, 0);
      if (before || (intro && t < 4.2)) {
        want(cart, 'Idle', 0, 1, true);
        if (intro && t >= 2.2) {
          // it shakes before the outbreak, harder as it goes
          const k = Math.min(1, (t - 2.2) / 2);
          cart.root.position.x += Math.sin(time * 41) * 0.05 * k;
          cart.root.position.y += Math.abs(Math.sin(time * 33)) * 0.06 * k;
          cart.root.rotation.z = Math.sin(time * 27) * 0.04 * k;
        }
      } else if (intro && t < 6.2) want(cart, 'Outbreak', t - 4.2);
      else if (cart.name !== 'Outbreak' || cart.current.hold === null) cart.hold('Outbreak', cart.a.clips.get('Outbreak').duration);
    }
    // the clips in stiff 24 fps steps
    this.castT += dt;
    if (this.castT >= 1 / CAST_FPS) {
      guy?.update(this.castT);
      cart?.update(this.castT);
      this.castEscort?.update(this.castT);
      this.castT = 0;
    }
  }

  // The cart out front, and its guy: d.st and d.t tell where the intro is
  updateBlockCart(d, time) {
    this.updateCastIntro(d, time);
    const before = d.explore || d.st === 'start' || d.st === 'walkup';
    const green = !before && !(d.st === 'intro' && (d.t ?? 0) < 4.6);
    this.cartGlow.intensity = green && d.sec <= 1 ? 4 + Math.sin(time * 5) * 1.5 : 0;
  }

  // Acid, the Sauerkraut Bomber's and Shub-Dogoth's (the Groom, Dec 22: "a bubbling acid pool on
  // the ground, NOT a glowing ring"): solid, flat and murky, with an uneven
  // edge, and bubbles that swell up through it and pop. No light of its own.
  // Mustard in it (code 7), and it's the same pool in yellow.
  buildPools() {
    this.pools = [];
    const acid = this.poolKit(['#77831c', '#5f6c19', '#8b9524', '#4f5b17'], ['#5a6718', '#333c10', '#23290c'], ['#eef0a8', '#c9d154', '#a0ad30', '#66731e', '#2f370f']);
    const mustard = this.poolKit(['#e0a008', '#c98a04', '#f2b81a', '#b87a02'], ['#d39408', '#8a5502', '#5f3a02'], ['#fff2a0', '#ffd83a', '#f0ae10', '#b87a04', '#6b4302']);
    this.poolKits = [acid, mustard];
    const pool = () => {
      const m = new THREE.Mesh(acid.geo, acid.mat);
      m.visible = false;
      m.frustumCulled = false;
      this.scene.add(m);
      return m;
    };
    this.pools = Array.from({ length: MAX_HAZARDS }, pool);
    this.covers = Array.from({ length: MAX_HAZARDS }, pool); // (a new colour, spreading over the old: drawPool)
  }

  // One colour of pool: its surface, and the bubbles for every one of them
  poolKit(murk, [thick, scum, rim], shades) {
    const EDGE = 26;
    const pos = [0, 0, 0];
    const col = [];
    const idx = [];
    const shade = (c) => col.push(...new THREE.Color(c).toArray());
    shade(murk[0]);
    // rings out from the middle, mottled where it's thick, then a dark scummy rim
    [[0.28], [0.52], [0.72], [0.88, thick], [0.9, scum], [1, rim]].forEach(([r, c], ring) => {
      for (let k = 0; k < EDGE; k++) {
        const a = (k / EDGE) * Math.PI * 2;
        const wob = 1 + 0.05 * Math.sin(a * 3 + 1) + 0.04 * Math.sin(a * 5 + 2.2) + 0.025 * Math.sin(a * 9);
        pos.push(Math.cos(a) * r * wob, 0, Math.sin(a) * r * wob);
        shade(c ?? murk[(k * 7 + ring * 5 + ((k * k) % 3)) % 4]);
        const at = 1 + ring * EDGE + k;
        const next = 1 + ring * EDGE + ((k + 1) % EDGE);
        if (ring) idx.push(at, at - EDGE, next, next, at - EDGE, next - EDGE);
        else idx.push(0, next, at);
      }
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setIndex(idx);
    const mat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
    // the bubbles, for every such pool at once: a dome, lit on its crown
    const dome = new THREE.SphereGeometry(1, 7, 4, 0, Math.PI * 2, 0, Math.PI / 2);
    const tones = shades.map((c) => new THREE.Color(c));
    const dc = [];
    for (let i = 0; i < dome.attributes.position.count; i++) dc.push(...tones[Math.round((1 - dome.attributes.position.getY(i)) * 4)].toArray());
    dome.setAttribute('color', new THREE.Float32BufferAttribute(dc, 3));
    const bubbles = new THREE.InstancedMesh(dome, new THREE.MeshBasicMaterial({ vertexColors: true }), (MAX_HAZARDS + 12) * POOL_BUBBLES * 4);
    bubbles.frustumCulled = false;
    bubbles.count = 0;
    this.scene.add(bubbles);
    return { geo, mat, bubbles };
  }

  // One pool for this frame (from its place and age alone, so it looks the
  // same for everyone): it spreads out of the burst, bubbles, and drains away
  drawPool(slot, x, y, z, r, age, left, yellow = false, dt = 0) {
    const kit = this.poolKits[yellow ? 1 : 0];
    const k = Math.min(1, age / 0.35);
    const size = r * (1 - (1 - k) * (1 - k)) * Math.min(1, left / 0.6);
    const seed = Math.abs(Math.sin(x * 12.99 + z * 78.23)) * 1000;
    const m = this.pools[slot];
    // turned from one to the other: the new colour spreads out over the old
    if (m.userData.at !== seed) Object.assign(m.userData, { at: seed, kit, was: null, t: 0 });
    else if (m.userData.kit !== kit) Object.assign(m.userData, { was: m.userData.kit, kit, t: 0 });
    m.userData.t += dt;
    const over = this.covers[slot];
    const spread = m.userData.was ? Math.min(1, m.userData.t / 0.7) : 1;
    m.geometry = spread < 1 ? m.userData.was.geo : kit.geo;
    m.visible = size > 0.01;
    over.visible = m.visible && spread < 1;
    m.position.set(x, y + slot * 0.0015, z);
    m.rotation.y = seed;
    m.scale.set(size * (1 + Math.sin(age * 2.6) * 0.02), 1, size * (1 + Math.cos(age * 2.1) * 0.02));
    if (over.visible) {
      over.geometry = kit.geo;
      over.position.copy(m.position).y += 0.012;
      over.rotation.copy(m.rotation);
      over.scale.copy(m.scale).multiplyScalar(1 - (1 - spread) ** 2);
    }
    const put = (bx, by, bz, w, h) => {
      _bubble.position.set(bx, by, bz);
      _bubble.scale.set(w, h, w);
      _bubble.updateMatrix();
      kit.bubbles.setMatrixAt(kit.bubbles.count++, _bubble.matrix);
    };
    const rand = (n) => {
      const v = Math.sin(n * 127.1 + seed) * 43758.5453;
      return v - Math.floor(v);
    };
    const many = r > 7 ? 4 : r > 4 ? 2 : 1; // (a flooded corner: more of them, and bigger)
    for (let b = 0; b < POOL_BUBBLES * many; b++) {
      const every = 0.55 + rand(b) * 0.9; // s from one bubble here to the next
      const at = age / every + rand(b + 50);
      const turn = Math.floor(at);
      const u = at - turn;
      const n = b * 31 + turn * 7;
      const a = rand(n + 1) * Math.PI * 2;
      const d = Math.sqrt(rand(n + 2)) * 0.78 * size;
      const bx = x + Math.cos(a) * d;
      const bz = z + Math.sin(a) * d;
      const w = (0.13 + 0.27 * rand(n + 3) ** 2) * (size / r) * (many > 1 ? 1.5 : 1);
      if (u < 0.75) put(bx, y, bz, w * (0.25 + u), w * (0.25 + u) * (0.7 + u * 0.6)); // swelling
      else {
        // popped: three drops hop off it
        const v = (u - 0.75) / 0.25;
        for (let q = 0; q < 3; q++) {
          const c = a + q * 2.1;
          put(bx + Math.cos(c) * w * 1.8 * v, y + w * 6 * v * (1 - v), bz + Math.sin(c) * w * 1.8 * v, w * 0.22, w * 0.3);
        }
      }
    }
  }

  buildHazards() {
    this.buildPools();
    const mk = (geo, color, opacity) => {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide }));
      m.visible = false;
      m.frustumCulled = false;
      this.scene.add(m);
      return m;
    };
    const unitRing = new THREE.RingGeometry(0.85, 1, 20).rotateX(-Math.PI / 2);
    const unitDisc = new THREE.CircleGeometry(1, 16).rotateX(-Math.PI / 2);
    const safe = fitted('safe', 1.46, 1.55, 1.32);
    this.hz = Array.from({ length: MAX_HAZARDS }, () => ({
      safe: new THREE.Mesh(safe, this.painted),
      ring: mk(unitRing, 0xff3020, 0.8),
      disc: mk(unitDisc, 0xff3020, 0.25),
    }));
    for (const slot of this.hz) {
      slot.safe.visible = false;
      this.scene.add(slot.safe);
    }
  }

  // Champagne health pickups
  buildPickups() {
    const geo = fitted('champagne', 0.22, 0.59, 0.22);
    const mat = new THREE.MeshBasicMaterial({ vertexColors: true });
    const squeezy = equipment('mustard').scale(2.6, 2.6, 2.6);
    this.mustard = BOTTLES.map((k) => {
      const m = new THREE.Mesh(squeezy, mat);
      m.position.set(k.x, 0.35, k.z);
      m.visible = false;
      this.scene.add(m);
      return m;
    });
    this.pickups = PICKUPS.map((k) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(k.x, k.y + 0.4, k.z);
      this.scene.add(m);
      return m;
    });
  }

  // The power never goes out now (Jamal, Dec 21: no blackout, and the
  // lighting stays at its normal level). powerOn is kept for the lamps' wave.
  powerOut() {
    return false;
  }

  // (returns [x, z, delay] for each lamp coming on, for its sound)
  powerOn(x, z, time) {
    this.wave = { x, z, t: time };
    return LAMPS[1].slice(0, 5).map(([lx, , lz]) => [lx, lz, 0.15 + Math.hypot(lx - x, lz - z) / WAVE_SPEED]);
  }

  // The random city's lamps: six lights, at whichever six are nearest, and an
  // arrow in bulbs hung over the street at each corner the cake goes round
  buildCityLamps(pole, head, poleMat) {
    this.cityHeads = CITY.lamps.map(([x, y, z, lit]) => {
      if (y > 5) {
        const p = new THREE.Mesh(pole, poleMat);
        p.position.set(x, 2.75, z);
        this.add(p);
      }
      const hd = new THREE.Mesh(head, new THREE.MeshBasicMaterial({ color: lit ? LAMP_ON : LAMP_OFF }));
      hd.position.set(x, y + 0.3, z);
      return this.add(hd);
    });
    this.lightOn = [0, 0, 0, 0, 0, 0].map(() => ({ n: -1, k: 0 }));
    this.bulbs = [new THREE.MeshBasicMaterial({ color: 0xffa51e, fog: false }), new THREE.MeshBasicMaterial({ color: 0x3a2508 })];
    const back = this.game.lambert({ color: 0x16161a });
    const bulb = new THREE.BoxGeometry(0.17, 0.17, 0.1);
    this.arrows = CITY.arrows.map(({ x, z, yaw, right }) => {
      const g = new THREE.Group();
      g.position.set(x, 5.2, z);
      g.rotation.y = yaw - Math.PI;
      const put = (geo, mat, px, py, pz) => {
        const m = new THREE.Mesh(geo, mat);
        m.position.set(px, py, pz);
        g.add(m);
        return m;
      };
      put(new THREE.BoxGeometry(4.6, 1.9, 0.14), back, 0, 0, 0);
      for (const s of [-1, 1]) put(new THREE.BoxGeometry(4.8, 0.05, 0.05), back, s * 4.6, 0.8, 0); // (wires to the buildings)
      const lit = [];
      // a chevron, three times over, running the way to go
      for (let k = 0; k < 3; k++) for (const [bx, by] of [[0, 0.6], [0.3, 0.3], [0.6, 0], [0.3, -0.3], [0, -0.6]]) lit.push([put(bulb, this.bulbs[1], right * (-1.75 + k * 1.3 + bx), by, 0.1), k]);
      this.scene.add(g);
      return lit;
    });
  }

  updateCityLamps(d, time, dt, dogs) {
    for (const lit of this.arrows) for (const [m, k] of lit) m.material = this.bulbs[Math.floor(time * 4) % 4 > k ? 0 : 1];
    if (!d.sec) return void this.lights.forEach((l) => (l.intensity = LAMP)); // (the walk-up's own)
    const at = this.game.camera.position;
    this.lampT = (this.lampT ?? 0) - dt;
    if (this.lampT <= 0) {
      this.lampT = 0.3;
      const near = CITY.lamps.map(([x, y, z, lit], n) => [lit ? Math.hypot(x - at.x, z - at.z) + (y < 0 === at.y < -1 ? 0 : 40) : 1e9, n]).sort((a, b) => a[0] - b[0]).slice(0, 6).filter(([r]) => r < 1e8).map(([, n]) => n);
      this.wantLamps = near;
    }
    // (a Burnt Frank near a lamp, and it can't hold its light)
    const burnt = [...dogs.values()].filter((o) => o.kind === BURNT);
    const has = new Set(this.lightOn.map((o) => o.n));
    this.lights.forEach((l, i) => {
      const o = this.lightOn[i];
      if (!this.wantLamps.includes(o.n)) {
        o.k = Math.max(0, o.k - dt * 5);
        if (o.k <= 0) {
          const next = this.wantLamps.find((n) => !has.has(n));
          if (next !== undefined) {
            has.add(next);
            o.n = next;
            const [x, y, z] = CITY.lamps[next];
            l.position.set(x, y, z);
            l.color.set(y < 0 ? 0xdfeeff : 0xffc27a); // (the subway's tubes are white)
          }
        }
      } else o.k = Math.min(1, o.k + dt * 5);
      if (o.n < 0) return void (l.intensity = 0);
      const [x, , z, lit, level = 1] = CITY.lamps[o.n];
      const shy = burnt.some((b) => Math.hypot(b.x - x, b.z - z) < 13);
      const k = shy ? flicker(time * 1.3, o.n) * 0.7 : lit === 2 && Math.sin(time * 0.9 + o.n * 1.7) > 0.2 ? flicker(time, o.n) : 1;
      l.intensity = LAMP * o.k * k * level;
      this.cityHeads[o.n].material.color.set(k > 0.5 ? LAMP_ON : LAMP_OFF);
    });
  }

  updateLamps(d, time, dt, dogs) {
    if (MAP.seed) return this.updateCityLamps(d, time, dt, dogs);
    const out = this.powerOut(d);
    const lamps = LAMPS[d.sec] ?? LAMPS[0];
    const heads = this.heads[d.sec];
    if (!out && !this.wave) this.wave = d.sec === 1 ? { x: 0, z: 0, t: -99 } : null;
    for (let i = 0; i < this.lights.length; i++) {
      let k = 1;
      if (d.sec === 0) {
        k = 1; // (the lamps out front stay on through the intro: no blackout)
      } else if (d.sec === 1) {
        if (i === 5) k = 1; // the lane behind the shops
        else if (out) k = 0;
        else if (this.wave) {
          const [x, , z] = lamps[i];
          const at = this.wave.t + 0.15 + Math.hypot(x - this.wave.x, z - this.wave.z) / WAVE_SPEED;
          k = time < at ? 0 : time < at + 0.3 ? flicker(time, i) : 1;
        }
      }
      this.lights[i].intensity = LAMP * k;
      if (heads?.[i]) heads[i].material.color.set(k > 0.5 ? LAMP_ON : LAMP_OFF);
    }
    // the next street's lamps are out too while the power is
    for (const sec of POLES) {
      if (+sec === d.sec) continue;
      for (const h of this.heads[sec]) h?.material.color.set(out ? LAMP_OFF : LAMP_ON);
    }
  }

  // Shub-Dogoth's cutscene (director.js EMERGE; d.cut: s into it): the cart
  // shakes, rides up on its head as it peeks out, and goes end over end up
  // Canal Street as it bursts; the cake goes straight up, and down its throat
  flingCart(d) {
    if (d.st !== 'franken' || d.boss?.[3] !== MASS.EMERGE || !d.cart || !this.castEscort) return;
    const E = EMERGE;
    const T = d.cut ?? d.boss[8];
    const cart = this.castEscort.root;
    const [x, z] = [d.cart[0] / 100, d.cart[2] / 100];
    const on = 1.01 - (this.cake.showTiers ? 0.7 * 0.48 : 0);
    const up = smooth(clamp01((T - E.peek) / 0.6));
    if (T < E.burst) {
      const shake = 0.35 * clamp01((T - E.lit) / (E.peek - E.lit)) + 0.65 * up;
      cart.rotation.x = Math.sin(T * 23) * 0.05 * shake + 0.16 * up * Math.sin(T * 5);
      cart.rotation.z = Math.sin(T * 31) * 0.05 * shake - 0.2 * up;
      cart.position.set(x, 1.25 * up + Math.abs(Math.sin(T * 27)) * 0.06 * shake, z);
      this.cake.position.set(0, on, 0).applyEuler(cart.rotation).add(cart.position);
      this.cake.rotation.set(cart.rotation.x, 0, cart.rotation.z);
      return;
    }
    const u = (T - E.burst) / (E.crash - E.burst);
    cart.visible = u < 1;
    // (lit up, or it's black on a black sky)
    cart.traverse((o) => o.isSkinnedMesh && [o.material].flat().forEach((m) => !m.transparent && m.color.setScalar(3)));
    // (up past its shoulder, where the camera can see it, and away over Canal Street)
    cart.position.set(x + 5.5 * Math.sin(Math.min(1, u * 1.6) * Math.PI * 0.5), 1.25 * (1 - u) + 38 * u * (1 - u), z - 27 * u ** 1.8);
    cart.rotation.set(-7.5 * u, Math.PI / 2 + 2 * u, 3 * u);
    const v = clamp01((T - E.burst) / (E.eat - E.burst));
    this.cake.visible = T < E.eat;
    this.cake.position.set(x, lerp(1.25 + on, 2.3, v) + 22 * v * (1 - v), z + 0.7 * v);
    this.cake.rotation.set(0.35 * Math.sin(v * 9), 7 * v, 0.25 * Math.sin(v * 7) + Math.PI * smooth(clamp01((v - 0.7) / 0.3)));
    // (bigger than life, or nobody sees it go; and in, whole)
    this.cake.scale.setScalar((this.cake.showTiers ? 0.48 : 1) * (1 + 0.6 * Math.sin(Math.PI * Math.min(1, v * 1.1))) * (1 - 0.5 * clamp01((v - 0.93) / 0.07)));
  }

  // The end of it (director.js DEATH): the cake comes back up out of the pool on
  // its last burp, and off over the skyline into orbit
  launchCake(d) {
    const T = d.st === 'franken' && d.boss?.[3] === MASS.DYING ? (d.cut ?? d.boss[8]) : -1;
    const up = T >= DEATH.launch;
    if (up !== Boolean(this.launched)) {
      // (lit up, or it's dark on a dark sky)
      this.launched = up;
      this.cake.traverse((o) => o.isMesh && [o.material].flat().forEach((m) => m.color?.setScalar(up ? 2.4 : 1)));
    }
    if (!up) return void (this.star && (this.star.visible = false));
    const at = d.cutAt ?? CITY.at;
    const u = clamp01((T - DEATH.launch) / (DEATH.star - DEATH.launch));
    const cake = this.cake;
    cake.visible = u < 1;
    // (slow enough at first to see what it is)
    const rise = 5 * u + 87 * u ** 3;
    cake.position.set(at.x + 26 * u ** 3, rise - 0.6, at.z - 70 * u ** 2.6);
    cake.rotation.set(1.1 * u + 0.3 * Math.sin(u * 14), 9 * u, 0.5 * Math.sin(u * 9));
    cake.showTiers?.(7, false, 0);
    cake.scale.setScalar((cake.showTiers ? 0.48 : 1) * (1.2 + 5 * u * u));
    // the twinkle, where it was last seen
    if (!this.star) {
      const g = new THREE.BufferGeometry();
      const pts = [];
      for (let k = 0; k < 8; k++) for (const [r, a] of [[0, 0], [k % 2 ? 0.45 : 0.18, k], [k % 2 ? 0.18 : 0.45, k + 1]]) pts.push(Math.cos((a * TURN) / 8) * r, Math.sin((a * TURN) / 8) * r, 0);
      for (let k = 0; k < 4; k++) for (const [r, a] of [[0.16, k - 0.35], [1, k], [0.16, k + 0.35]]) pts.push(Math.cos((a * TURN) / 4) * r, Math.sin((a * TURN) / 4) * r, 0);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      this.star = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xfff6d8, fog: false, side: THREE.DoubleSide }));
      this.scene.add(this.star);
    }
    const s = (T - DEATH.star + 0.05) / 0.9;
    this.star.visible = s > 0 && s < 1;
    if (!this.star.visible) return;
    this.star.position.set(at.x + 26, 91.9, at.z - 70);
    this.star.quaternion.copy(this.game.camera.quaternion);
    this.star.rotateZ(s * 1.2);
    this.star.scale.setScalar(9 * Math.sin(Math.PI * Math.min(1, s * 1.3 + 0.1)) + 0.01);
  }

  // The Canal Street station (level1.js METRO): the green globes and the sign
  // over its stairs, and the signs down on the platform and the train
  buildSubway() {
    const G = METRO.stairs;
    const { m } = CITY.subway[0];
    const paint = (w, h, draw) => {
      const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
      draw(c.getContext('2d'));
      const t = new THREE.CanvasTexture(c);
      t.magFilter = THREE.NearestFilter;
      t.colorSpace = THREE.SRGBColorSpace;
      return new THREE.MeshBasicMaterial({ map: t });
    };
    const words = (g, text, x, y, size, color = '#fff') => {
      g.fillStyle = color;
      g.font = `700 ${size}px Helvetica, Arial, sans-serif`;
      g.fillText(text, x, y);
    };
    const bullet = (g, x, y, r, color, letter, ink = '#fff') => {
      g.fillStyle = color;
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
      g.textAlign = 'center';
      words(g, letter, x, y + r * 0.5, r * 1.4, ink);
      g.textAlign = 'left';
    };
    const board = (w, h, mat, x, y, z, turn = 0) => {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      const p = metroSpot(x, z);
      mesh.position.set(p.x, y, p.z);
      mesh.rotation.y = turn;
      return this.add(mesh);
    };
    const iron = this.game.lambert({ color: 0x1f5a34 });
    const put = (geo, mat, x, y, z) => {
      const mesh = new THREE.Mesh(geo, mat);
      const p = metroSpot(x, z);
      mesh.position.set(p.x, y, p.z);
      return this.add(mesh);
    };
    // the way in
    this.globe = new THREE.MeshBasicMaterial({ color: 0x123018 });
    const W = G.x1 - G.x0;
    for (const x of [G.x0 - 0.06, G.x1 + 0.06]) {
      put(new THREE.BoxGeometry(0.12, 3.1, 0.12), iron, x, 1.55, G.z1);
      put(new THREE.SphereGeometry(0.27, 10, 8), this.globe, x, 3.32, G.z1);
    }
    put(new THREE.BoxGeometry(W + 0.24, 0.72, 0.1), this.game.lambert({ color: 0x0c0c0e }), (G.x0 + G.x1) / 2, 2.62, G.z1);
    board(W, 0.68, paint(512, 110, (g) => {
      g.fillStyle = '#0c0c0e';
      g.fillRect(0, 0, 512, 110);
      g.fillStyle = '#fff';
      g.fillRect(0, 8, 512, 5);
      words(g, 'Canal St', 18, 76, 58);
      bullet(g, 330, 60, 29, '#fccc0a', 'N', '#000');
      bullet(g, 398, 60, 29, '#fccc0a', 'Q', '#000');
      bullet(g, 466, 60, 29, '#00933c', '6');
    }), (G.x0 + G.x1) / 2, 2.62, G.z1 + 0.06);
    // on the platform: the station's name along the wall, and where the train goes
    const name = paint(512, 96, (g) => {
      g.fillStyle = '#0c0c0e';
      g.fillRect(0, 0, 512, 96);
      g.fillStyle = '#fff';
      g.fillRect(0, 6, 512, 4);
      g.textAlign = 'center';
      words(g, 'Canal St', 256, 70, 60);
    });
    for (const x of [-14.5, -8, -1.5, 13]) board(3.4, 0.64, name, x, -3.5, METRO.hall.z1 - 0.02, Math.PI);
    for (const x of [-26, -13, 0, 13, 26]) board(3.4, 0.64, name, x, -3, METRO.hall.z0 + 0.02);
    const to = paint(512, 80, (g) => {
      g.fillStyle = '#0c0c0e';
      g.fillRect(0, 0, 512, 80);
      bullet(g, 44, 40, 30, '#fccc0a', 'N', '#000');
      words(g, 'Launch Pad', 92, 58, 52, '#ffb238');
      words(g, '↓', 440, 58, 52);
    });
    for (const x of [5.3, -9.7]) {
      put(new THREE.BoxGeometry(3.6, 0.6, 0.1), this.game.lambert({ color: 0x0c0c0e }), x, -2.75, -63.5);
      board(3.5, 0.55, to, x, -2.75, -63.44);
    }
    const side = paint(256, 40, (g) => {
      g.fillStyle = '#0c0c0e';
      g.fillRect(0, 0, 256, 40);
      words(g, 'N  LAUNCH PAD', 12, 30, 28, '#ffb238');
    });
    this.metro = [...(this.gated.get('metro') ?? []), ...(this.gated.get('metroDoors') ?? [])];
    for (const x of [-9.75, -3.25, 3.25, 9.75]) this.metro.push(board(1.7, 0.27, side, x, METRO.y + 2.38, METRO.train.z1 + 0.02));
    // poles to hold on to
    for (const c of METRO.doors) this.metro.push(put(new THREE.CylinderGeometry(0.03, 0.03, 2.6, 6), this.game.lambert({ color: 0xc8ccd0, emissive: 0x2a2c2e }), c + 1.25, METRO.y + 1.3, -67.7));
    this.ridden = 0;
    this.metroWay = m;
  }

  // The globes light up when the way's open; and the train's `ride` m out of the station
  updateSubway(d, time) {
    if (!this.metro) return;
    const open = d.st === 'leave';
    this.globe.color.set(open ? 0x4dff7c : 0x123018).multiplyScalar(open ? 0.85 + 0.15 * Math.sin(time * 4) : 1);
    const go = d.ride ?? 0;
    if (go === this.ridden) return;
    this.ridden = go;
    for (const mesh of this.metro) {
      mesh.userData.x0 ??= mesh.position.x;
      mesh.position.x = mesh.userData.x0 + go;
      mesh.updateMatrix();
    }
  }

  // Its tentacles across the way onto Canal Street, links of hotdogs: up out of
  // the road once it's eaten the cake, and back under with it as it dies
  buildTentacles() {
    const parts = [];
    const put = (geo, color) => {
      const g = geo.toNonIndexed();
      const c = new THREE.Color(color);
      g.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: g.attributes.position.count }, () => [c.r, c.g, c.b]).flat(), 3));
      parts.push(g);
    };
    put(new THREE.CapsuleGeometry(0.5, 1, 3, 9), 0x9c3a24);
    // (lit from above by the street's lamps, more or less: its own shading, so it reads in the dark)
    const body = parts[0];
    for (let i = 0; i < body.attributes.normal.count; i++) {
      const shade = 0.55 + 0.35 * body.attributes.normal.getZ(i) + 0.3 * body.attributes.normal.getX(i);
      for (const a of ['setX', 'setY', 'setZ']) body.attributes.color[a](i, body.attributes.color[a.replace('set', 'get')](i) * shade);
    }
    for (let k = 0; k < 6; k++) put(new THREE.BoxGeometry(0.42, 0.1, 0.1).rotateZ(k % 2 ? 0.6 : -0.6).translate(0, -0.62 + k * 0.25, 0.49), 0xf0b91e);
    const geo = merge(parts);
    const colors = parts.flatMap((g) => [...g.attributes.color.array]);
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    this.tentacles = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true }), TENTACLES * LINKS);
    this.tentacles.frustumCulled = false;
    this.tentacles.visible = false;
    this.scene.add(this.tentacles);
    // the holes they come up out of
    this.holes = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 9).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x0d0a08 }), TENTACLES);
    this.holes.frustumCulled = false;
    this.holes.visible = false;
    this.scene.add(this.holes);
  }

  updateTentacles(d, dt, time) {
    if (!this.tentacles) this.buildTentacles();
    const T = d.cut ?? d.boss?.[8] ?? 0;
    const ph = d.st === 'franken' ? d.boss?.[3] : -1;
    const up = d.st === 'franken' && (ph === MASS.EMERGE ? T >= EMERGE.block : ph !== MASS.DYING || T < DEATH.sink);
    // (0 under, 1 up; there already for anyone who starts at the fight)
    if (this.tentUp === undefined) this.tentUp = up && ph !== MASS.EMERGE ? 1.4 : 0;
    this.tentUp = Math.max(0, Math.min(1.4, this.tentUp + (up ? dt / 0.7 : -dt / 2.2)));
    this.tentacles.visible = this.holes.visible = this.tentUp > 0;
    if (!this.tentUp) return;
    const at = _tv.set(0, 0, 0);
    const dir = new THREE.Vector3();
    for (let n = 0; n < TENTACLES; n++) {
      const late = ((n * 3) % TENTACLES) * 0.06; // (one after another)
      const k = clamp01((this.tentUp - late) / 0.9);
      const rise = smooth(k) + (up ? Math.sin(k * Math.PI) * 0.12 : 0);
      const x = CITY.at.x - 6.2 + (12.4 * n) / (TENTACLES - 1);
      const z = CITY.at.z - 41.5 + (n % 2 ? 0.45 : -0.45);
      const fat = 0.92 + 0.16 * ((n * 7) % 5) / 4;
      _tm.makeScale(0.75 * Math.min(1, k * 3), 1, 0.75 * Math.min(1, k * 3)).setPosition(x, 0.02 + n * 0.001, z);
      this.holes.setMatrixAt(n, _tm);
      const lean = n % 2 ? 1 : -1;
      at.set(x, -6.4 * (1 - rise) - 0.3, z);
      for (let j = 0; j < LINKS; j++) {
        const f = j / (LINKS - 1);
        // leaning across each other, curling over at the tips, never still
        const roll = lean * (0.34 + 0.14 * Math.sin(n)) * (1 - f) - lean * 2.1 * f * f + Math.sin(time * 1.7 + n * 1.9 - j * 0.5) * 0.24 * (0.3 + f);
        const pitch = 0.55 * f * f + Math.sin(time * 1.3 + n * 2.7 - j * 0.45) * 0.16 * (0.3 + f);
        const r = 1.05 * fat * (1 - 0.6 * f);
        const len = 0.74 * (1 - 0.35 * f);
        dir.set(Math.sin(roll), Math.cos(roll) * Math.cos(pitch), Math.sin(pitch)).normalize();
        _tq.setFromUnitVectors(UP, dir);
        _tm.compose(_tw.copy(at).addScaledVector(dir, len / 2), _tq, _ts.set(r, len * 0.72, r));
        this.tentacles.setMatrixAt(n * LINKS + j, _tm);
        at.addScaledVector(dir, len);
      }
    }
    this.tentacles.instanceMatrix.needsUpdate = this.holes.instanceMatrix.needsUpdate = true;
  }

  // Each frame. d: the director's entity (d:0); posOf(id): a player's position;
  // dogs: the horde as drawn (id → {x, y, z}); gates are already set (geo.js)
  update(d, dt, time, posOf, dogs, gateOn) {
    if (!d) return;
    // lights for this section
    const sec = d.st === 'franken' ? ARENA : d.sec;
    if (sec !== this.section && (!MAP.seed || !d.sec)) {
      this.section = sec;
      (LAMPS[sec] ?? LAMPS[0]).forEach(([x, y, z], i) => this.lights[i].position.set(x, y, z));
    }
    for (const [gate, meshes] of this.gated) {
      const on = gateOn(gate);
      for (const m of meshes) m.visible = on;
    }
    this.updateDetails(d, gateOn, dt, dogs);
    this.updateBlockCart(d, time);
    this.updateLamps(d, time, dt, dogs);
    // (intensity, not visible: showing or hiding a light rebuilds every shader)
    this.flame.scale.y = 1 + Math.sin(time * 11) * 0.08;
    if (this.water) this.water.material.map.offset.set(time * 0.01, time * 0.006);

    // the cart (tinted red as it's chewed)
    const c = d.cart;
    if (c && this.castEscort) {
      // the Walk-Up's cart: Escort's wheels turning as it rolls (pi m per
      // 2 s cycle along its +X), Idle when it's still; tinted red as it's chewed
      const e = this.castEscort;
      const x = c[0] / 100;
      const z = c[2] / 100;
      const speed = this.escortAt && dt > 0 ? Math.hypot(x - this.escortAt.x, z - this.escortAt.z) / dt : 0;
      this.escortAt = { x, z };
      this.escortV = (this.escortV ?? 0) + (speed - (this.escortV ?? 0)) * Math.min(1, dt * 5);
      e.root.visible = true;
      e.root.position.set(x, c[1] / 100, z);
      e.root.rotation.x = 0;
      e.root.rotation.y = c[3] / 100 + Math.PI / 2; // (its +X along the way it rolls)
      // malfunctioning (ex-effects.js): it judders on its wheels, then bucks as it blows
      const jolt = this.cartRattle ?? 0;
      e.root.position.x += Math.sin(time * 71) * 0.035 * jolt;
      e.root.position.y += Math.abs(Math.sin(time * 47)) * 0.07 * jolt;
      e.root.rotation.z = Math.sin(time * 59) * 0.07 * jolt;
      const rolling = c[6] && this.escortV > 0.1;
      if (rolling) {
        if (e.name !== 'Escort') e.play('Escort', 0, 1, true);
        e.current.action.timeScale = Math.min(3, this.escortV / (Math.PI / 2));
      } else if (e.name !== 'Idle') e.play('Idle', 0, 1, true);
      const hurt = 1 - c[4] / 1000;
      e.root.traverse((o) => o.isSkinnedMesh && [o.material].flat().forEach((m) => !m.transparent && m.color.setRGB(1, 1 - hurt * 0.6, 1 - hurt * 0.6)));
    } else if (this.castEscort) {
      this.castEscort.root.visible = false;
      this.escortAt = null;
    }

    this.crate.visible = d.sec <= 1 && !d.explore && d.st !== 'start';
    this.crate.rotation.z = d.st === 'intro' && d.t > 2.2 && d.t < 5 ? Math.sin(time * 38) * 0.08 : 0;
    this.cake.visible = !!c || (d.st === 'intro' && d.t > 2.7);
    if (this.cake.visible) {
      const root = (c ? this.castEscort : this.castCart)?.root;
      root?.getObjectByName('Canopy')?.scale.setScalar(0.001);
      const finale = !!this.cake.showTiers && (d.st === 'boss' || d.st === 'done');
      if (finale && root) root.visible = false;
      const count = Math.max(0, Math.min(7, c ? tierCount(c[4]) : 7));
      const lift = finale ? 0 : 1.01 - (this.cake.showTiers ? 0.7 * 0.48 : 0);
      this.cake.rotation.set(0, 0, 0);
      this.cake.position.set(c ? c[0] / 100 : BLOCK_CART.x, (c ? c[1] / 100 : 0) + lift, c ? c[2] / 100 : BLOCK_CART.z);
      if (this.cake.showTiers) this.cake.showTiers(count, finale, time);
      else this.cake.geometry.setDrawRange(0, this.cake.ends[count]);
    } else this.castCart?.root.getObjectByName('Canopy')?.scale.setScalar(1);
    this.flingCart(d);
    this.launchCake(d);
    this.updateSubway(d, time);
    this.updateTentacles(d, dt, time);
    // taxis
    const tx = d.tx ?? [];
    this.taxis.forEach((t, i) => {
      t.visible = i * 3 < tx.length;
      if (!t.visible) return;
      t.position.set(tx[i * 3] / 100, 0, tx[i * 3 + 1] / 100);
      const way = tx[i * 3 + 2]; // (1, -1: along z; 2, -2: along x)
      t.rotation.y = Math.abs(way) > 1 ? (way > 0 ? -Math.PI / 2 : Math.PI / 2) : way > 0 ? Math.PI : 0;
    });

    // hazards: code, x, y, z (cm), r (cm), t, life (ms)
    const hz = d.hz ?? [];
    for (const k of this.poolKits) k.bubbles.count = 0;
    for (let n = 0; n < MAX_HAZARDS; n++) {
      const slot = this.hz[n];
      const o = n * 7;
      this.pools[n].visible = this.covers[n].visible = slot.safe.visible = slot.ring.visible = slot.disc.visible = false;
      if (o >= hz.length) continue;
      const [code, x, y, z, r, t, life] = hz.slice(o, o + 7);
      const X = x / 100;
      const Y = y / 100 + 0.03;
      const Z = z / 100;
      const R = r / 100;
      const left = life > 0 ? t / life : 0; // 1 → 0
      if (code === 1 || code === 6 || code === 7) this.drawPool(n, X, Y, Z, R, (life - t) / 1000, t / 1000, code === 7, dt); // acid: the bomber's, Shub-Dogoth's (or mustard)
      else if (code === 3 || code === 4) { // The Don calls a hit.
        slot.safe.visible = true;
        slot.safe.scale.setScalar(code === 3 ? 0.35 : 1);
        slot.safe.position.set(X, Y + 13 * left * (2 - left), Z);
        slot.safe.rotation.y = 3 * left;
        slot.ring.visible = slot.disc.visible = true;
        slot.ring.position.set(X, Y, Z);
        slot.disc.position.set(X, Y - 0.01, Z);
        slot.ring.scale.setScalar(R);
        slot.disc.scale.setScalar(R * (1 - left));
        slot.ring.material.opacity = 0.5 + Math.sin(time * 18) * 0.3;
      } else if (code === 5) { // the slam's shockwave
        slot.ring.visible = true;
        slot.ring.position.set(X, Y, Z);
        slot.ring.scale.setScalar(Math.max(0.1, R * (1 - left)));
        slot.ring.material.opacity = left;
      }
    }

    for (const k of this.poolKits) k.bubbles.instanceMatrix.needsUpdate = true;

    // the mustard, while there's acid to throw it in
    this.mustard.forEach((m, i) => {
      m.visible = Boolean(d.bt?.[i]);
      m.rotation.set(0.2, time * 2, 0);
      m.position.y = 0.35 + Math.sin(time * 3 + i) * 0.08;
    });

    // health pickups
    const pk = d.pk ?? [];
    const tips = d.tips ?? [];
    while (this.pickups.length < PICKUPS.length + tips.length) {
      const bottle = this.pickups[0].clone();
      this.scene.add(bottle);
      this.pickups.push(bottle);
    }
    this.pickups.forEach((m, i) => {
      const tip = tips[i - PICKUPS.length];
      if (i >= PICKUPS.length && !tip) { m.visible = false; return; }
      if (tip) m.position.set(...tip);
      if (pk[i] && !m.userData.collected) m.userData.fade = 0.18;
      m.userData.collected = !!pk[i];
      m.userData.fade = Math.max(0, (m.userData.fade ?? 0) - dt);
      m.visible = !pk[i] || m.userData.fade > 0;
      m.scale.setScalar(pk[i] ? m.userData.fade / 0.18 : 1);
      m.rotation.y = time * 2;
      m.position.y = (tip ? tip[1] : PICKUPS[i].y) + 0.4 + Math.sin(time * 3 + i) * 0.08;
    });

    // the objective marker, floating over the goal
    const g = d.goal;
    // (not over Shub-Dogoth's eyes while they're giving it away: phase 1, rearing; nor in its cutscenes, 5 and 6)
    this.marker.visible = !d.explore && Boolean(g) && d.st !== 'intro' && !(d.st === 'franken' && [1, 5, 6].includes(d.boss?.[3]));
    this.beam.visible = this.marker.visible && d.st !== 'start' && Math.hypot(g[0] - this.game.pos.x, g[2] - this.game.pos.z) > (d.st === 'franken' ? 16 : 5); // (not through the middle of a boss you're fighting)
    if (this.marker.visible && c && g[0] === c[0] / 100 && !this.beam.visible) this.marker.visible = false;
    if (this.marker.visible) {
      this.beam.position.set(g[0], g[1] + 2, g[2]);
      this.marker.material.color.set(d.tint ?? TEAM_COLOR);
      this.beam.material.color.copy(this.marker.material.color);
      this.marker.position.set(g[0], g[1] + (d.st === 'franken' ? 3.7 : 2.4) + Math.sin(time * 3) * 0.12, g[2]);
      this.marker.rotation.y = time * 2;
    }
  }


}
