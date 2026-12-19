// Level 1 as the player sees it (three.js), for game.js: every solid box in
// level1.js drawn by its kind, the floors, the decor (the statue, the far
// skyline), the lamps for the section you're in, and what the director moves
// around: the cart, the taxis, the train and the gates, hazards (mustard
// clouds, fire, chili, the torch, the slam), sniper lasers, pickups, cork
// crates, the regular cart guy and his cart out front (the intro: it
// shakes, then glows green), the safe rooms' red doors and the objective
// marker. Static boxes are
// merged per material, so the whole level is a few dozen draw calls.

import * as THREE from 'three';
import { BLOCK_CART, BOXES, COOLER, CRATES, DECOR, GROUNDS, PICKUPS, TORCH } from './level1.js';
import * as models from './models.js';
import { CAST_FPS, CastActor, bakeClip, castModel, groundSpeed } from './cast.js';

// kind → how it's drawn: a texture (t, tiled every s metres) or a colour (c)
const LOOK = {
  brick: { t: 'brick', s: 2 }, plaster: { t: 'plaster', s: 3 }, floorboards: { t: 'wood', s: 2 },
  roof: { t: 'tar', s: 4 }, stair: { t: 'concrete', s: 1.5 }, iron: { c: '#3a3230' }, rail: { c: '#26262a' },
  wall: { t: 'concrete', s: 3 }, mbox: { t: 'cardboard', s: 0.8 }, cooler: { c: '#2a5aa0' },
  table: { t: 'wood', s: 1.5 }, couch: { c: '#6a2a2a' }, shelf: { t: 'wood', s: 1.5 }, bed: { c: '#c8c0b0' },
  vent: { t: 'steel', s: 1 }, tank: { t: 'wood', s: 2 }, barricade: { t: 'plywood', s: 4 },
  dumpster: { c: '#2c5a35' }, trash: { c: '#18181a' }, crates: { t: 'crate', s: 0.8 },
  shopfront: { c: '#1c2a38' }, cellar: { t: 'brick', s: 2 }, shopfloor: { t: 'lino', s: 2 },
  counter: { c: '#c8c0b0' }, fridge: { c: '#e8ece8', e: '#304030' }, breaker: { c: '#6a6e70' }, boiler: { c: '#7a4a2a' },
  newsbox: { c: '#2d5aa6' }, hydrant: { c: '#b8261c' }, stall: { c: '#c8342a' }, elevator: { t: 'steel', s: 2 },
  tile: { t: 'tile', s: 2 }, platform: { t: 'concrete', s: 2 }, ceiling: { c: '#2a2c30' }, pillar: { c: '#2f5a3e' },
  bench: { t: 'wood', s: 1 }, trainfloor: { c: '#3a3a40' }, train: { t: 'steel', s: 3 }, console: { c: '#222226' },
  seat: { c: '#c8782a' }, hull: { t: 'orange', s: 4 }, cabin: { t: 'orange', s: 4 }, deck: { t: 'deck', s: 2 },
  wheelhouse: { t: 'orange', s: 3 }, seawall: { t: 'stone', s: 3 }, stone: { t: 'stone', s: 3 },
  parapet: { t: 'stone', s: 2 }, pedestal: { t: 'stone', s: 4 }, planter: { t: 'stone', s: 2 },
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
  [[-5.3, 5.1, 28], [5.3, 5.1, 14], [-5.3, 5.1, 0], [5.3, 5.1, -14], [-5.3, 5.1, -28], [-13, -0.6, -2]],
  [[-10, 5.1, -45], [-40, 5.1, -59], [-70, 5.1, -45], [-100, 5.1, -59], [-130, 5.1, -45], [-155, 5.1, -59]],
  [[-160, -3.6, -74], [-172, -3.6, -74], [-184, -3.6, -74], [-196, -3.6, -74], [-163, -1, -66], [-176, -3.8, -80]],
  [[375, 4, 0], [390, 4, -6], [405, 4, 6], [420, 4, 0], [395, 8, 4], [425, 3, -6]],
  [[370, 5, 330], [430, 5, 330], [366, 5, 290], [434, 5, 290], [400, 18, 300], [400, 5, 345]],
];
const POLES = new Set(['1', '2']); // (sections whose lamps stand on poles)
const LAMP = 45; // a lamp's light
const LAMP_ON = 0xffd27a; // a lamp head lit, and out
const LAMP_OFF = 0x23211d;
const WAVE_SPEED = 25; // m/s: the lamps coming back on, out from the breaker
const MAX_TAXIS = 6;
const MAX_HAZARDS = 24;
const MAX_LASERS = 6;

const _q = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3();

// A lamp catching: on and off a few times a second, 0 or 1
function flicker(time, seed) {
  return Math.sin(time * 37 + seed * 5.1) + Math.sin(time * 23 + seed * 2.3) > 0.3 ? 1 : 0;
}

// A box from (min, max), its texture laid on in world units (s metres a tile)
function worldBox(min, max, s = 2) {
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
function merge(list) {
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

export class Scenery {
  constructor(game) {
    this.game = game;
    this.scene = game.scene;
    this.textures = new Map();
    this.materials = new Map();
    this.gated = new Map(); // gate name → [meshes]
    this.section = -1;
    this.build();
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
    for (const b of BOXES) {
      if (b.kind === 'blockcart') continue; // (drawn as the cart: buildCart)
      if (b.kind === 'car') {
        this.add(this.car(b, b.style === 1));
        continue;
      }
      if (b.kind === 'building') {
        put(`facade${b.style ?? 0}`, { t: `facade${b.style ?? 0}` }, worldBox(b.min, b.max, 0), b.gate);
        if (b.sign) this.sign(b);
        continue;
      }
      const look = LOOK[b.kind] ?? { c: '#777777' };
      put(b.kind, look, worldBox(b.min, b.max, look.s ?? 2), b.gate);
    }
    for (const b of DECOR) {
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
      const geo = new THREE.PlaneGeometry(w, d, Math.ceil(w / 3), Math.ceil(d / 3)).rotateX(-Math.PI / 2);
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

    // Moving and changing things
    this.buildCart();
    this.taxis = Array.from({ length: MAX_TAXIS }, () => {
      const t = this.car({ min: { x: -0.95, y: 0, z: -2.2 }, max: { x: 0.95, y: 1.5, z: 2.2 } }, true);
      t.matrixAutoUpdate = true;
      t.visible = false;
      this.scene.add(t);
      return t;
    });
    this.buildHazards();
    this.buildPickups();
    const crateMat = this.game.lambert({ map: models.crateTexture() });
    this.crates = CRATES.map((c) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.6, 0.8), crateMat);
      mesh.position.set(c.x, (c.y ?? 0) + 0.3, c.z);
      return this.add(mesh);
    });
    // the objective marker
    this.marker = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.22, 0),
      new THREE.MeshBasicMaterial({ color: 0xf2d22a, depthTest: false, transparent: true, opacity: 0.85, fog: false }),
    );
    this.marker.renderOrder = 10;
    this.marker.visible = false;
    this.scene.add(this.marker);
    // the cooler's practice-sip glow
    this.coolerGlow = new THREE.PointLight(0x80b0ff, 6, 4, 2);
    this.coolerGlow.position.set(COOLER.x, COOLER.y + 1.2, COOLER.z);
    this.scene.add(this.coolerGlow);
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
    const text = b.sign === 'bodega' ? 'BODEGA · DELI · ATM' : b.sign === 'couch' ? 'COUCH WORLD' : b.sign.toUpperCase();
    const mat = new THREE.MeshBasicMaterial({ map: models.signTexture(text), side: THREE.DoubleSide });
    const w = Math.min(8, b.max.z - b.min.z - 1);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), mat);
    // the face nearest the street's middle (x = 0)
    const east = Math.abs(b.max.x) < Math.abs(b.min.x);
    mesh.position.set(east ? b.max.x + 0.03 : b.min.x - 0.03, b.min.y + 0.9, (b.min.z + b.max.z) / 2);
    mesh.rotation.y = east ? Math.PI / 2 : -Math.PI / 2;
    this.add(mesh);
  }

  // A parked car or a taxi, filling its box (long along z)
  car(b, taxi) {
    const w = b.max.x - b.min.x;
    const h = b.max.y - b.min.y;
    const d = b.max.z - b.min.z;
    const B = (bw, bh, bd, bx, by, bz) => new THREE.BoxGeometry(bw, bh, bd).translate(bx, by, bz);
    const long = d >= w; // (most face along the street)
    const L = long ? d : w;
    const W = long ? w : d;
    const body = taxi ? '#d9a91e' : ['#27324a', '#4a2a2a', '#3a3f3a'][Math.floor(Math.abs(b.min.x + b.min.z)) % 3];
    const parts = [
      [B(W, h * 0.45, L, 0, h * 0.35, 0), body],
      [B(W * 0.9, h * 0.38, L * 0.5, 0, h * 0.76, 0.1), body],
      [B(W * 0.92, h * 0.26, L * 0.46, 0, h * 0.78, 0.1), '#1a1f28'],
      ...[-1, 1].flatMap((sx) => [-1, 1].map((sz) => [B(0.22, 0.6, 0.6, sx * (W / 2 - 0.08), 0.3, sz * (L / 2 - 0.8)), '#111111'])),
    ];
    if (taxi) parts.push([B(0.5, 0.15, 0.25, 0, h + 0.07, 0.1), '#f1e6b8']);
    const geo = models.mergeParts(parts);
    if (!long) geo.rotateY(Math.PI / 2);
    this.painted ??= this.game.lambert({ vertexColors: true });
    const mesh = new THREE.Mesh(geo, this.painted);
    mesh.position.set((b.min.x + b.max.x) / 2, b.min.y, (b.min.z + b.max.z) / 2);
    return mesh;
  }

  // The cart guy's hotdog cart: a steel box, a red trim, an umbrella, a pot
  buildCart() {
    const B = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
    const geo = models.mergeParts([
      [B(1.4, 0.9, 2.2, 0, 0.75, 0), '#a8acb0'],
      [B(1.44, 0.14, 2.24, 0, 1.25, 0), '#c8342a'],
      [new THREE.CylinderGeometry(0.35, 0.35, 0.8, 6).translate(0, 0.4, -0.8), '#222222'],
      [new THREE.CylinderGeometry(0.35, 0.35, 0.8, 6).translate(0, 0.4, 0.8), '#222222'],
      [B(0.05, 1.5, 0.05, 0, 2, 0), '#777777'],
      [new THREE.ConeGeometry(1.3, 0.5, 6).translate(0, 2.8, 0), '#d8c23a'],
      [new THREE.CylinderGeometry(0.3, 0.3, 0.4, 6).translate(0, 1.5, 0.5), '#4a4a50'], // the pot
    ]);
    // (wheels along its length: the cart rolls along its own z)
    this.cart = new THREE.Mesh(geo, this.game.lambert({ vertexColors: true }));
    this.cart.visible = false;
    this.scene.add(this.cart);
    this.steam = new THREE.Mesh(new THREE.SphereGeometry(0.4, 5, 3), new THREE.MeshBasicMaterial({ color: 0xe8e0c8, transparent: true, opacity: 0.4 }));
    this.steam.visible = false;
    this.scene.add(this.steam);

    // the regular cart guy's cart out front (lengthwise along x), and him behind it
    this.blockCart = new THREE.Mesh(geo, this.game.lambert({ vertexColors: true }));
    this.blockCart.rotation.y = Math.PI / 2;
    this.blockCart.position.set(BLOCK_CART.x, BLOCK_CART.y, BLOCK_CART.z);
    this.scene.add(this.blockCart);
    this.cartGlow = new THREE.PointLight(0x7aff3a, 0, 7, 2);
    this.cartGlow.position.set(BLOCK_CART.x, 1.6, BLOCK_CART.z);
    this.scene.add(this.cartGlow);
    const P = (w, h, dd, x, y, z) => new THREE.BoxGeometry(w, h, dd).translate(x, y, z);
    this.cartGuy = new THREE.Mesh(models.mergeParts([
      [P(0.16, 0.8, 0.18, 0.12, 0.4, 0), '#2a2a34'], // legs
      [P(0.16, 0.8, 0.18, -0.12, 0.4, 0), '#2a2a34'],
      [P(0.5, 0.7, 0.28, 0, 1.15, 0), '#b8261c'], // shirt
      [P(0.42, 0.6, 0.02, 0, 1.05, 0.15), '#efe8dc'], // apron
      [P(0.12, 0.6, 0.12, 0.32, 1.15, 0.05), '#b8261c'], // arms
      [P(0.12, 0.6, 0.12, -0.32, 1.15, 0.05), '#b8261c'],
      [P(0.26, 0.28, 0.26, 0, 1.66, 0), '#c8906a'], // head
      [P(0.3, 0.1, 0.3, 0, 1.85, 0), '#efe8dc'], // paper hat
    ]), this.game.lambert({ vertexColors: true }));
    this.scene.add(this.cartGuy);

    // The Walk-Up's models (cast.js, Dec 19), where they loaded: the cart guy
    // beside his cart out front, both facing the street you walk up from, as
    // the models' notes place them, and the same cart for the escort later
    const guy = castModel('cartguy');
    const cartModel = castModel('hotdogcart');
    const make = (o) => this.game.lambert(o);
    if (guy) {
      this.castGuy = new CastActor(guy, make);
      this.scene.add(this.castGuy.root);
      this.cartGuy.visible = false;
      this.castGuyStep = groundSpeed(bakeClip(guy, 'Walk'), ['Foot.L', 'Foot.R']) || 1;
    }
    if (cartModel) {
      this.castCart = new CastActor(cartModel, make);
      this.scene.add(this.castCart.root);
      this.blockCart.visible = false;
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
    const before = st === 'start' || st === 'walkup';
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
      const gz = BLOCK_CART.z - run * 5;
      // (he vaults the police barriers, z 39.5..40 and 1.4 m tall, on his way)
      const over = Math.max(0, 1 - ((gz - 39.75) / 0.9) ** 2);
      const back = intro && t > 2.2 ? 0.6 : 0;
      guy.root.position.set(BLOCK_CART.x - 1.54 - back, over * 1.55, gz);
      guy.root.rotation.y = run > 0 ? Math.PI : 0;
    }
    if (cart) {
      cart.root.visible = d.sec <= 1;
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
    if (this.castGuy || this.castCart) this.updateCastIntro(d, time);
    const st = d.st;
    const t = d.t ?? 0;
    const before = st === 'start' || st === 'walkup';
    const shaking = st === 'intro' && t >= 2.2 && t < 7;
    const green = !before && !(st === 'intro' && t < 4.6);
    this.blockCart.visible = d.sec <= 1 && !this.castCart;
    this.blockCart.position.set(BLOCK_CART.x, BLOCK_CART.y, BLOCK_CART.z);
    this.blockCart.rotation.z = 0;
    if (shaking) {
      const k = Math.min(1, (t - 2.2) / 2);
      this.blockCart.position.x += Math.sin(time * 41) * 0.05 * k;
      this.blockCart.position.y += Math.abs(Math.sin(time * 33)) * 0.06 * k;
      this.blockCart.rotation.z = Math.sin(time * 27) * 0.04 * k;
    }
    this.blockCart.material.color.setRGB(green ? 0.55 : 1, 1, green ? 0.45 : 1);
    this.cartGlow.intensity = green && d.sec <= 1 ? 4 + Math.sin(time * 5) * 1.5 : 0;
    // he serves, steps back as it shakes, then runs off up the street
    const run = st === 'intro' ? Math.max(0, t - 4.8) : 0;
    this.cartGuy.visible = (before || (st === 'intro' && t < 8)) && !this.castGuy;
    const gz = BLOCK_CART.z - 1.25 - run * 5;
    // (he vaults the police barriers, z 39.5..40 and 1.4 m tall, on his way)
    const over = Math.max(0, 1 - ((gz - 39.75) / 0.9) ** 2);
    this.cartGuy.position.set(BLOCK_CART.x + (st === 'intro' && t > 2.2 ? 0.8 : 0), over * 1.55, gz);
    this.cartGuy.rotation.y = run > 0 ? Math.PI : 0;
  }

  buildHazards() {
    const mk = (geo, color, opacity) => {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide }));
      m.visible = false;
      m.frustumCulled = false;
      this.scene.add(m);
      return m;
    };
    const unitCyl = new THREE.CylinderGeometry(1, 1, 1, 12, 1, true).translate(0, 0.5, 0);
    const unitRing = new THREE.RingGeometry(0.85, 1, 20).rotateX(-Math.PI / 2);
    const unitDisc = new THREE.CircleGeometry(1, 16).rotateX(-Math.PI / 2);
    this.hz = Array.from({ length: MAX_HAZARDS }, () => ({
      cyl: mk(unitCyl, 0xe8c51a, 0.35),
      ring: mk(unitRing, 0xff3020, 0.8),
      disc: mk(unitDisc, 0xff3020, 0.25),
    }));
    const laserGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, 1)]);
    this.lasers = Array.from({ length: MAX_LASERS }, () => {
      const line = new THREE.Line(laserGeo, new THREE.LineBasicMaterial({ color: 0x9aff3a, transparent: true, opacity: 0.9 }));
      line.visible = false;
      line.frustumCulled = false;
      this.scene.add(line);
      return line;
    });
  }

  // Pickups: a hangover-cure sports drink (+50 health)
  buildPickups() {
    const geo = models.mergeParts([
      [new THREE.CylinderGeometry(0.12, 0.12, 0.38, 6).translate(0, 0.19, 0), '#3ad86a'],
      [new THREE.CylinderGeometry(0.06, 0.06, 0.1, 6).translate(0, 0.43, 0), '#f2f2f2'],
      [new THREE.BoxGeometry(0.25, 0.12, 0.02).translate(0, 0.2, -0.12), '#f2f2f2'],
    ]);
    const mat = new THREE.MeshBasicMaterial({ vertexColors: true });
    this.pickups = PICKUPS.map((k) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(k.x, k.y + 0.4, k.z);
      this.scene.add(m);
      return m;
    });
  }

  // The power: the lamps out front flicker and die in the intro, the block is
  // dark but for the cellar lamp by the breaker, then when the breaker's
  // thrown they come back in a wave out from it (powerOn), each with a stutter
  powerOut(d) {
    return !d.esb && (d.sec >= 1 || (d.st === 'intro' && d.t >= 7));
  }

  // (returns [x, z, delay] for each lamp coming on, for its sound)
  powerOn(x, z, time) {
    this.wave = { x, z, t: time };
    return LAMPS[1].slice(0, 5).map(([lx, , lz]) => [lx, lz, 0.15 + Math.hypot(lx - x, lz - z) / WAVE_SPEED]);
  }

  updateLamps(d, time) {
    const out = this.powerOut(d);
    const lamps = LAMPS[d.sec] ?? LAMPS[0];
    const heads = this.heads[d.sec];
    if (!out && !this.wave) this.wave = d.sec === 1 ? { x: 0, z: 0, t: -99 } : null;
    for (let i = 0; i < this.lights.length; i++) {
      let k = 1;
      if (d.sec === 0) {
        // in the intro, the two lamps out front stutter, then go
        if (i >= 4 && d.st === 'intro') k = d.t >= 7 ? 0 : d.t >= 6.5 ? flicker(time, i) : 1;
      } else if (d.sec === 1) {
        if (i === 5) k = out ? 0.8 + 0.2 * flicker(time * 0.3, 9) : 1; // the cellar, by the breaker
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

  // Each frame. d: the director's entity (d:0); posOf(id): a player's position;
  // dogs: the horde as drawn (id → {x, y, z}); gates are already set (geo.js)
  update(d, dt, time, posOf, dogs, gateOn) {
    if (!d) return;
    // lights for this section
    if (d.sec !== this.section) {
      this.section = d.sec;
      (LAMPS[d.sec] ?? LAMPS[0]).forEach(([x, y, z], i) => this.lights[i].position.set(x, y, z));
    }
    for (const [gate, meshes] of this.gated) {
      const on = gateOn(gate);
      for (const m of meshes) m.visible = on;
    }
    this.updateBlockCart(d, time);
    this.updateLamps(d, time);
    // (intensity, not visible: showing or hiding a light rebuilds every shader)
    this.coolerGlow.intensity = d.sec === 0 && (d.st === 'start' || d.st === 'walkup') ? 6 : 0;
    this.flame.scale.y = 1 + Math.sin(time * 11) * 0.08;
    if (this.water) this.water.material.map.offset.set(time * 0.01, time * 0.006);

    // the cart (tinted red as it's chewed)
    const c = d.cart;
    this.cart.visible = Boolean(c) && !this.castEscort;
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
      e.root.rotation.y = c[3] / 100 + Math.PI / 2; // (its +X along the way it rolls)
      const rolling = c[6] && this.escortV > 0.1;
      if (rolling) {
        if (e.name !== 'Escort') e.play('Escort', 0, 1, true);
        e.current.action.timeScale = Math.min(3, this.escortV / (Math.PI / 2));
      } else if (e.name !== 'Idle') e.play('Idle', 0, 1, true);
      const hurt = 1 - c[4] / 1000;
      e.root.traverse((o) => o.isSkinnedMesh && [o.material].flat().forEach((m) => !m.transparent && m.color.setRGB(1, 1 - hurt * 0.6, 1 - hurt * 0.6)));
      this.steam.visible = false;
    } else if (this.castEscort) {
      this.castEscort.root.visible = false;
      this.escortAt = null;
    }
    if (c && !this.castEscort) {
      this.cart.position.set(c[0] / 100, c[1] / 100, c[2] / 100);
      this.cart.rotation.y = c[3] / 100 + Math.PI / 2;
      if (c[6]) this.cart.position.y += Math.abs(Math.sin(time * 9)) * 0.03;
      const hurt = 1 - c[4] / 1000;
      this.cart.material.color.setRGB(1, 1 - hurt * 0.6, 1 - hurt * 0.6);
      this.steam.visible = d.st === 'ferry' && d.tm >= 0;
      if (this.steam.visible) {
        const k = (time * 0.7) % 1;
        this.steam.position.set(c[0] / 100, c[1] / 100 + 1.8 + k * 1.5, c[2] / 100);
        this.steam.scale.setScalar(0.6 + k);
        this.steam.material.opacity = 0.4 * (1 - k);
      }
    } else this.steam.visible = false;

    // taxis
    const tx = d.tx ?? [];
    this.taxis.forEach((t, i) => {
      t.visible = i * 3 < tx.length;
      if (!t.visible) return;
      t.position.set(tx[i * 3] / 100, 0, tx[i * 3 + 1] / 100);
      t.rotation.y = tx[i * 3 + 2] > 0 ? Math.PI : 0;
    });

    // hazards: code, x, y, z (cm), r (cm), t, life (ms)
    const hz = d.hz ?? [];
    for (let n = 0; n < MAX_HAZARDS; n++) {
      const slot = this.hz[n];
      const o = n * 7;
      slot.cyl.visible = slot.ring.visible = slot.disc.visible = false;
      if (o >= hz.length) continue;
      const [code, x, y, z, r, t, life] = hz.slice(o, o + 7);
      const X = x / 100;
      const Y = y / 100 + 0.03;
      const Z = z / 100;
      const R = r / 100;
      const left = life > 0 ? t / life : 0; // 1 → 0
      if (code === 1) { // a sauerkraut cloud (a sour yellow-green)
        slot.cyl.visible = true;
        slot.cyl.material.color.set(0xc8cf6a);
        slot.cyl.material.opacity = 0.18 + 0.12 * Math.min(1, left * 4);
        slot.cyl.position.set(X, Y - 0.03, Z);
        slot.cyl.scale.set(R * (1 + Math.sin(time * 3 + n) * 0.05), 2.2, R);
      } else if (code === 2) { // fire on the ground
        slot.cyl.visible = true;
        slot.cyl.material.color.set(0xff6a1a);
        slot.cyl.material.opacity = 0.35 + Math.sin(time * 20 + n * 3) * 0.12;
        slot.cyl.position.set(X, Y - 0.03, Z);
        slot.cyl.scale.set(R, 0.6 + Math.abs(Math.sin(time * 13 + n)) * 0.5, R);
      } else if (code === 3 || code === 4) { // chili landing, the torch: a warning circle closing in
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

    // sniper lasers: from the sniper to who it's aiming at
    const lz = d.lz ?? [];
    this.lasers.forEach((line, i) => {
      line.visible = false;
      const pair = lz[i];
      if (!pair) return;
      const dog = dogs.get(pair[0]);
      const to = posOf(pair[1]);
      if (!dog || !to) return;
      _v.set(dog.x, dog.y + 1.5, dog.z);
      const dir = new THREE.Vector3(to.x - _v.x, to.y + 1.2 - _v.y, to.z - _v.z);
      const len = dir.length();
      _q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.normalize());
      line.matrixAutoUpdate = false;
      line.matrix.compose(_v, _q, _s.set(1, 1, len));
      line.visible = true;
    });

    // pickups and crates
    const pk = d.pk ?? [];
    this.pickups.forEach((m, i) => {
      m.visible = !pk[i];
      m.rotation.y = time * 2;
      m.position.y = PICKUPS[i].y + 0.4 + Math.sin(time * 3 + i) * 0.08;
    });

    // the objective marker, floating over the goal
    const g = d.goal;
    this.marker.visible = Boolean(g) && d.st !== 'intro';
    if (this.marker.visible) {
      this.marker.position.set(g[0], g[1] + 2.4 + Math.sin(time * 3) * 0.12, g[2]);
      this.marker.rotation.y = time * 2;
    }
  }

  setCrates(used) {
    used?.forEach((u, i) => { if (this.crates[i]) this.crates[i].visible = !u; });
  }
}
