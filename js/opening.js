// Level 3's opening scene (level3.js OPEN has when; docs/level-3.md, “The opening”): what's in it, and the camera. It's what game.js has in place of a
// Scenery while the map's STATION. As with the launch (liftoff.js) every shot's a set of its own, put together from T alone, so a TV and a phone see the same.
// The rocket, the Earth, the cake and the room inside are level 2's own (rocket.js, rocketbay.js). None of it is where anybody really is.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { castModel } from './cast.js';
import { Devoted, puff } from './devoted.js';
import { Lab, picture } from './lab.js';
import { OPEN as O } from './level3.js';
import { Bits } from './office.js';
import { Rocket } from './rocket.js';
import { BACK, Bay, WINDOW } from './rocketbay.js';
import { worldBox } from './scenery.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const ORDER = ['miss', 'window', 'chase', 'over', 'turn', 'dock', 'lock'];
export const shotAt = (T) => ORDER.findLast((s) => T >= O[s]) ?? 'miss';

const HOME = V(0, 4000, 0); // where it all is
const SPINE = 3.2; // m: how fat the long part of the station is; its top's at 0
const END = -58; // z where the spine stops, and the deck with the altar on it starts
const CAKE = 3.4; // m
const CRUMBS = 150;
const HATCH = 0.85; // half as wide as the hole in the airlock's floor
const BELOW = 6.2; // m from there down to the hull

// Everybody kneeling: along the top of the spine, over the arms either side, and round the altar. The first is the one who looks round
const FLOCK = [[0.5, -36.4], [-1.25, -39.2], [1.5, -40.6], [-0.4, -42.6], [1.0, -45], [-1.6, -46.2], [0.2, -48.4], [1.7, -50.2], [-1.2, -51.6], [0.6, -53.6], [-0.6, -56],
  ...Array.from({ length: 9 }, (_, n) => [-5.6 + n * 1.4 + 0.5 * some(n, 6), -61.4 - 2.6 * some(n, 7)]), ...[-7, -9.4, -11.8, 7.2, 9.8, 12].map((x, n) => [x, -38 + 0.6 * some(n, 8)])];
const topAt = (x) => (Math.abs(x) < SPINE ? Math.sqrt(SPINE ** 2 - x * x) - SPINE : 0);

export class Opening {
  constructor(game) {
    this.game = game;
    this.root = new THREE.Group();
    this.root.position.copy(HOME);
    game.scene.add(this.root);
    // (what game.js asks a Scenery for)
    this.gated = new Map();
    this.wave = null;
    this.escortV = 0;
    const paint = (this.paint = game.lambert({ vertexColors: true, side: THREE.DoubleSide }));
    const lab = (this.lab = Object.assign(Object.create(Lab.prototype), { game, root: this.root, mats: new Map(), parts: new Map() }));
    const slab = (name, x0, x1, y0, y1, z0, z1, s = 2.4, to = this.root) => {
      const m = new THREE.Mesh(worldBox({ x: x0, y: y0, z: z0 }, { x: x1, y: y1, z: z1 }, s), lab.mat(name));
      to.add(m);
      return m;
    };
    this.slab = slab;
    // the rocket, on its own, with nothing it was stood on
    const R = (this.rocket = Object.assign(Object.create(Rocket.prototype), { game, lab, paint, space: new THREE.Group() }));
    this.ship = new THREE.Group().add(R.build());
    for (const b of R.boosters) b.visible = false;
    R.buildSpace();
    this.space = R.space;
    this.space.visible = true;
    this.cake = R.cake;
    this.root.add(this.ship, this.space, this.cake);
    this.inside = new THREE.Group();
    this.bay = new Bay({ game, paint, slab }, this.inside);
    this.root.add(this.inside);
    this.buildPane();
    this.buildStation();
    this.buildLock();
    this.flock = FLOCK.map(([x, z], n) => ({ x, z, y: topAt(x), yaw: Math.PI + (some(n, 9) - 0.5) * 0.5, tilt: Math.abs(x) < SPINE ? -x * 0.16 : 0, look: new THREE.Quaternion(), reach: 0 }));
    this.devoted = new Devoted(game, FLOCK.length);
    this.root.add(this.devoted.root);
    // what comes off the cake as it goes over them
    this.crumbs = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: puff(1), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), CRUMBS);
    this.crumbs.frustumCulled = false;
    this.bites = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.12, 0.13), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }), 40);
    this.bites.frustumCulled = false;
    for (let i = 0; i < 40; i++) this.bites.setColorAt(i, _k.set(['#f4efe6', '#e0a24a', '#f4efe6', '#c8483a'][i % 4]));
    this.root.add(this.crumbs, this.bites);
    this.lights = Array.from({ length: 4 }, () => new THREE.PointLight(0xffffff, 0, 10));
    this.sun = new THREE.DirectionalLight(0xfff1dc, 0);
    this.root.add(...this.lights, this.sun, this.sun.target);
    // in and out of the dark
    this.cover = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false }));
    this.cover.renderOrder = 99;
    this.cover.visible = false;
    game.scene.add(this.cover);
    this.root.visible = false;
  }

  dispose() {
    this.cover.removeFromParent();
    this.lab.dispose();
  }
  powerOut() {
    return false;
  }
  powerOn() {
    return [];
  }
  air() {
    return [0x030409, 900, 1800];
  }
  skyLight() {
    return [0, 0.3];
  }

  // What's out of the window: its own little picture, a dozen times a second
  buildPane() {
    const c = Object.assign(document.createElement('canvas'), { width: 96, height: 96 });
    this.view = c.getContext('2d');
    const map = (this.paneMap = new THREE.CanvasTexture(c));
    map.colorSpace = THREE.SRGBColorSpace;
    map.magFilter = map.minFilter = THREE.NearestFilter;
    map.generateMipmaps = false;
    this.pane = new THREE.Mesh(new THREE.CircleGeometry(0.58, 16).translate(WINDOW[0], WINDOW[1], BACK + 0.045), new THREE.MeshBasicMaterial({ map, fog: false }));
    this.inside.add(this.pane);
  }
  // at: how far across the cake is (0 one side, 1 the other)
  paintPane(at, time) {
    const n = Math.floor(time * 12);
    if (n === this.paned) return;
    this.paned = n;
    const g = this.view;
    g.fillStyle = '#04050c';
    g.fillRect(0, 0, 96, 96);
    g.fillStyle = '#dfe6ff';
    for (let k = 0; k < 30; k++) g.fillRect((k * 37) % 96, (k * 23) % 70, 1, 1);
    for (const [r, c] of [[104, '#7cc4ff'], [101, '#2a66a8'], [98, '#1c4a86']]) (g.fillStyle = c), g.beginPath(), g.arc(56, 168, r, 0, 7), g.fill();
    g.fillStyle = '#4c7f3c', g.fillRect(34, 78, 20, 6), g.fillRect(40, 84, 26, 8);
    g.fillStyle = '#e8f2ff', g.fillRect(60, 74, 18, 2), g.fillRect(14, 86, 18, 3);
    if (at < -0.3 || at > 1.3) return void (this.paneMap.needsUpdate = true);
    g.save();
    g.translate(at * 96, 44 + 5 * Math.sin(at * 3));
    g.rotate(-0.5 + at * 1.1);
    for (const [w, y, h] of [[23, 4, 15], [16, -10, 14], [10, -22, 12]]) {
      for (let x = -w; x < w; x += 4) (g.fillStyle = ['#d98a3a', '#b8402c', '#e8a850'][Math.abs(x >> 2) % 3]), g.fillRect(x, y, 4, h);
      g.fillStyle = '#fbf6ec', g.fillRect(-w - 1, y - 2, w * 2 + 2, 5);
      for (let x = -w; x < w; x += 7) g.fillRect(x, y + 2, 3, 4);
    }
    g.fillStyle = '#e8b84a', g.fillRect(-27, 19, 54, 3);
    g.fillStyle = '#23262c', g.fillRect(-4, -33, 3, 9);
    g.fillStyle = '#ffffff', g.fillRect(1, -33, 4, 9);
    g.restore();
    this.paneMap.needsUpdate = true;
  }

  // --- The space station ---
  buildStation() {
    const g = (this.station = new THREE.Group());
    const lam = (map, o = {}) => this.game.lambert({ map, ...o });
    const tile = (map, x, y) => ((map.wrapS = map.wrapT = THREE.RepeatWrapping), map.repeat.set(x, y), map);
    const hull = lam(tile(picture(64, 64, (c) => {
      c.fillStyle = '#b9bdc2', c.fillRect(0, 0, 64, 64);
      for (let i = 0; i < 64; i += 16) (c.fillStyle = '#7e848d'), c.fillRect(i, 0, 1, 64), c.fillRect(0, i, 64, 1), (c.fillStyle = '#d6d9db'), c.fillRect(i + 1, 0, 1, 64), c.fillRect(0, i + 1, 64, 1);
      c.fillStyle = '#5a606a';
      for (let i = 0; i < 64; i += 16) for (let j = 0; j < 64; j += 16) for (const [a, b] of [[3, 3], [13, 3], [3, 13], [13, 13]]) c.fillRect(i + a, j + b, 1, 1);
      c.fillStyle = '#8d8f8a', c.fillRect(18, 34, 12, 12), (c.fillStyle = '#3c424c'), c.fillRect(20, 36, 8, 2), c.fillRect(20, 40, 8, 2);
    }), 1, 1));
    const sail = picture(64, 64, (c) => {
      for (let y = 0; y < 64; y += 16) for (let x = 0; x < 64; x += 16) {
        c.fillStyle = ['#d6912e', '#e0a03a', '#cd8827', '#e6aa44'][(x * 3 + y * 7) / 16 % 4], c.fillRect(x, y, 16, 16);
        c.fillStyle = '#8a5214', c.fillRect(x, y, 2, 16), c.fillRect(x, y, 16, 2);
        c.fillStyle = '#f6cc6e', c.fillRect(x + 4, y + 4, 4, 2);
      }
    });
    const gold = lam(tile(sail, 1, 1), { side: THREE.DoubleSide, emissive: 0x4a2a06, emissiveMap: sail });
    const parts = { hull: [], gold: [] };
    // a tube of it, along z or along x
    const tube = (r, long, x, y, z, across = false) => {
      const c = new THREE.CylinderGeometry(r, r, long, 14, Math.ceil(long / 3)).toNonIndexed();
      const u = c.attributes.uv;
      for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 4, (u.getY(i) * long) / 5);
      if (across) c.rotateZ(Math.PI / 2);
      else c.rotateX(Math.PI / 2);
      parts.hull.push(c.translate(x, y, z));
      const n = Math.max(2, Math.round(long / 7));
      for (let k = 0; k <= n; k++) {
        const o = -long / 2 + (k * long) / n;
        const band = new THREE.CylinderGeometry(r * 1.035, r * 1.035, 0.3, 14);
        if (across) band.rotateZ(Math.PI / 2);
        else band.rotateX(Math.PI / 2);
        b.add(band.translate(x + (across ? o : 0), y, z + (across ? 0 : o)), '#767d87');
      }
    };
    const b = new Bits();
    const lit = new Bits();
    tube(SPINE, 12 - END, 0, -SPINE, (12 + END) / 2);
    tube(2.1, 26, 0, -2.1, -38, true);
    tube(2.3, 20, 0, -3.4, -14, true);
    tube(1.5, 9, -7.5, -6.6, -14), tube(1.5, 9, 7.5, -6.6, -14);
    // girders: the long arm the sails are on, either side
    const girder = (x0, x1, y, z, w) => {
      const h = w / 2;
      for (const p of [-h, h]) for (const q of [-h, h]) b.bar(V(x0, y + p, z + q), V(x1, y + p, z + q), 0.13, '#a4aab1');
      const n = Math.round(Math.abs(x1 - x0) / w);
      for (let i = 0; i <= n; i++) {
        const x = mix(x0, x1, i / n);
        for (const s of [-h, h]) b.bar(V(x, y - h, z + s), V(x, y + h, z + s), 0.08, '#8f959d').bar(V(x, y + s, z - h), V(x, y + s, z + h), 0.08, '#8f959d');
        if (i < n) for (const s of [-h, h]) b.bar(V(x, y + (i % 2 ? -h : h), z + s), V(mix(x0, x1, (i + 1) / n), y + (i % 2 ? h : -h), z + s), 0.06, '#7c828c');
      }
    };
    girder(-46, 46, -3.2, -27, 2.2);
    const panel = (x, y, z, w, l) => {
      for (const s of [-1, 1]) {
        const p = new THREE.PlaneGeometry(w, l, 2, 8).toNonIndexed();
        const u = p.attributes.uv;
        for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i), (u.getY(i) * l) / w);
        parts.gold.push(p.rotateY(0.35).translate(x + s * (w / 2 + 0.3) * Math.cos(0.35), y, z - s * (w / 2 + 0.3) * Math.sin(0.35)));
      }
      b.bar(V(x, y - l / 2 - 0.6, z), V(x, y + l / 2 + 0.6, z), 0.18, '#a4aab1');
    };
    for (const x of [-42, -28, 28, 42]) panel(x, 9.6, -27, 4.4, 21), panel(x, -16, -27, 4.4, 21);
    // radiators, white, hung under the middle
    for (const x of [-15, 15]) for (let k = 0; k < 4; k++) b.box(x - 2.6, x + 2.6, -16.6 + k * 3, -13.8 + k * 3, -27.06, -26.94, k % 2 ? '#dfe4e6' : '#eef1f2');
    // handrails, yellow, all the way along
    for (let z = 8; z > END + 3; z -= 6) for (const s of [-1, 1]) {
      const [x, y] = [s * 2.35, topAt(2.35)];
      b.bar(V(x, y + 0.2, z), V(x, y + 0.2, z - 2.4), 0.05, '#ffc42e');
      for (const q of [0, -2.4]) b.bar(V(x, y - 0.05, z + q), V(x, y + 0.2, z + q), 0.04, '#ffc42e');
    }
    // the far end: a deck, and what they've put on it
    b.box(-8, 8, -0.7, 0, END - 13, END, '#8e949c').box(-8, 8, 0, 0.22, END - 13.2, END - 12.9, '#767d87');
    for (const s of [-1, 1]) b.box(s * 8 - 0.12, s * 8 + 0.12, 0, 0.22, END - 13, END, '#767d87');
    b.box(-2, 2, 0, 1, END - 11.4, END - 9.4, '#a08c72').box(-1.6, 1.6, 1, 1.5, END - 11.2, END - 9.6, '#efe7da');
    for (let k = 0; k < 9; k++) {
      const [x, y] = [-1.8 + k * 0.45, k % 8 ? 1.5 : 1];
      b.bar(V(x, y, END - 9.8), V(x, y + 0.5, END - 9.8), 0.06, '#f4efe4');
      lit.add(new THREE.OctahedronGeometry(0.11, 0).scale(1, 1.9, 1).translate(x, y + 0.68, END - 9.8), '#ffb04a');
    }
    b.add(new THREE.TorusGeometry(1, 0.14, 5, 14).translate(0, 3.1, END - 10.4), '#a4aab1').bar(V(-0.9, 1.4, END - 10.4), V(-0.8, 2.6, END - 10.4), 0.1, '#a4aab1').bar(V(0.9, 1.4, END - 10.4), V(0.8, 2.6, END - 10.4), 0.1, '#a4aab1');
    // windows, and nobody at them
    for (const [x, z] of [[-6, -14], [5, -14], [9, -38], [-10, -38]]) for (const k of [0, 1.1]) lit.add(new THREE.CircleGeometry(0.3, 8).translate(x + k, -2.2, z + 2.36), '#6f7f94');
    const weld = (list, m) => g.add(new THREE.Mesh(mergeGeometries(list.map((q) => (q.deleteAttribute('normal'), q.computeVertexNormals(), q))), m));
    weld(parts.hull, hull), weld(parts.gold, gold);
    g.add(b.mesh(this.paint), lit.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })));
    // from a long way off all there is of them is their lights
    const at = [];
    for (const [x, z] of FLOCK) at.push(x, topAt(x) + 1.8, z);
    const far = new THREE.BufferGeometry();
    far.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
    this.glints = new THREE.Points(far, new THREE.PointsMaterial({ color: 0x9fe4ff, size: 1.6, sizeAttenuation: false, transparent: true, fog: false }));
    g.add(this.glints);
    this.root.add(g);
    // the sun, coming up behind it: rings of it, and no more than a few
    this.dawn = new THREE.Group();
    for (const [r, o] of [[44, 0.05], [28, 0.09], [16, 0.18], [9, 0.4], [5, 1]]) this.dawn.add(new THREE.Mesh(new THREE.CircleGeometry(r, 24), new THREE.MeshBasicMaterial({ color: o === 1 ? 0xfffbe8 : 0xffb458, transparent: true, opacity: o, blending: o === 1 ? THREE.NormalBlending : THREE.AdditiveBlending, depthWrite: false, fog: false })));
    this.dawn.children.forEach((m, n) => (m.position.z = n * 0.2));
    this.root.add(this.dawn);
  }

  // --- The airlock, and the hole in its floor ---
  buildLock() {
    const g = (this.lock = new THREE.Group());
    const [w, h, H] = [2.7, 2.9, HATCH];
    for (const [x0, x1, z0, z1] of [[-w, w, -w, -H], [-w, w, H, w], [-w, -H, -H, H], [H, w, -H, H]]) this.slab('wardfloor', x0, x1, -0.14, 0, z0, z1, 3, g);
    this.slab('steel', -w - 0.12, w + 0.12, 0, h, -w - 0.12, -w, 2.4, g);
    for (const s of [-1, 1]) this.slab('steel', Math.min(s * w, s * (w + 0.12)), Math.max(s * w, s * (w + 0.12)), 0, h, -w, w, 2.4, g);
    this.slab('steel', -w - 0.12, w + 0.12, 0, h, w, w + 0.12, 2.4, g);
    this.slab('steel', -w, w, h, h + 0.1, -w, w, 2.4, g);
    const b = new Bits();
    // the door you came in by, shut; pipes; and the stripes round the edge of the hatch
    b.add(new THREE.CylinderGeometry(1.02, 1.02, 0.12, 14).rotateX(Math.PI / 2).translate(0, 1.35, -w + 0.05), '#6b7480').add(new THREE.TorusGeometry(1.04, 0.09, 6, 16).translate(0, 1.35, -w + 0.08), '#aab4ba').add(new THREE.TorusGeometry(0.34, 0.045, 5, 12).translate(0, 1.35, -w + 0.2), '#d9a81e');
    for (const s of [-1, 1]) b.bar(V(s * (w - 0.14), 0.05, -w + 0.2), V(s * (w - 0.14), h, -w + 0.2), 0.07, '#8a9298').bar(V(s * (w - 0.12), 2.5, -w), V(s * (w - 0.12), 2.5, w), 0.05, '#ffc42e');
    for (let k = 0; k < 8; k++) for (const s of [-1, 1]) {
      const [a, c] = [-H - 0.16 + k * 0.2525, -H - 0.16 + (k + 1) * 0.2525];
      const color = k % 2 ? '#14171a' : '#d9a81e';
      b.box(a, c, 0.002, 0.02, s > 0 ? H : -H - 0.16, s > 0 ? H + 0.16 : -H, color).box(s > 0 ? H : -H - 0.16, s > 0 ? H + 0.16 : -H, 0.004, 0.022, a, c, color);
    }
    g.add(b.mesh(this.paint));
    this.leaves = [-1, 1].map((s) => {
      const m = new Bits().box(-H / 2, H / 2, -0.1, -0.02, -H, H, '#59636c').box(-H / 2 + 0.08, H / 2 - 0.08, -0.02, 0, -H + 0.1, H - 0.1, '#77828b').mesh(this.paint);
      m.userData.s = s;
      g.add(m);
      return m;
    });
    this.lamp = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.2).translate(0, h - 0.08, -w + 0.35), new THREE.MeshBasicMaterial({ color: 0xff3020, fog: false }));
    g.add(this.lamp);
    this.root.add(g);
    this.crew = [];
  }
  // All of you, in what you've got on, with a glass bowl over it and a pack on the back
  suitUp() {
    if (this.crew.length) return;
    const all = Object.values(this.game.net?.roster?.() ?? {}).slice(0, 16);
    const white = this.game.lambert({ color: 0xe6e8ea });
    const glass = this.game.lambert({ color: 0x9fd8f5, transparent: true, opacity: 0.26, depthWrite: false });
    all.forEach((info, n) => {
      const a = castModel(info?.char) ?? castModel('groom');
      if (!a) return;
      const f = this.game.crewFigure(a);
      f.root.traverse((o) => (o.userData.shared = true));
      const bones = (f.bones = new Map());
      f.root.traverse((o) => {
        if (o.isBone) bones.set(o.name.replace(/\W/g, ''), o);
        else if (o.name === 'Rage') o.visible = false;
      });
      f.was = new Map();
      // (round the hatch; and from nine, a second row behind)
      const row = n < 8 ? 0 : 1;
      const of = Math.min(8, all.length - row * 8);
      const turn = ((n - row * 8 + (row ? 0.5 : 0)) / of) * Math.PI * 2 + Math.PI + 0.35;
      const r = 1.5 + row * 0.65;
      f.root.position.set(Math.max(-2.3, Math.min(2.3, Math.sin(turn) * r)), 0, Math.max(-2.2, Math.min(2.2, Math.cos(turn) * r)));
      f.root.rotation.y = turn + Math.PI;
      f.groom = info?.char === 'groom';
      f.update(0.01);
      f.root.updateMatrixWorld(true);
      const head = bones.get('Head')?.getWorldPosition(V(0, 0, 0)).y ?? 1.5;
      const suit = new THREE.Group();
      const [bowl, ring] = [new THREE.Mesh(new THREE.IcosahedronGeometry(0.25, 1), glass), new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 4, 9).rotateX(Math.PI / 2), white)];
      bowl.position.y = head + 0.11, (ring.position.y = head - 0.08);
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.2), white);
      pack.position.set(0, head - 0.36, -0.25);
      suit.add(bowl, ring, pack);
      f.root.add(suit);
      this.lock.add(f.root);
      this.crew.push(f);
    });
  }
  undress() {
    for (const f of this.crew) f.root.removeFromParent(), f.dispose();
    this.crew = [];
  }
  // Turn somebody's head: y round to their left, x down
  nod(f, x, y) {
    const b = f.bones.get('Head');
    if (!b) return;
    f.root.updateMatrixWorld(true);
    if (!f.was.has(b)) f.was.set(b, new THREE.Quaternion());
    f.was.get(b).copy(b.quaternion);
    b.parent.getWorldQuaternion(_a);
    f.root.getWorldQuaternion(_b);
    _c.copy(_b).multiply(_d.setFromEuler(_e.set(x, y, 0, 'YXZ'))).multiply(_b.invert());
    b.quaternion.premultiply(_a).premultiply(_c).premultiply(_a.invert());
  }

  // --- Each frame ---
  update(d, dt, time) {
    const on = d.st === 'space';
    this.root.visible = on;
    if (!on) {
      if (this.on) (this.on = false), this.bay.ashore(), this.undress(), (this.cover.visible = false), (this.T = undefined);
      return;
    }
    // (its own clock, kept near the host's: snapshots come in steps)
    this.T = this.T === undefined || Math.abs(this.T + dt - d.t) > 0.35 ? d.t : this.T + dt;
    if (!this.on) (this.on = true), this.bay.board(), this.suitUp();
    const T = this.T;
    const shot = (this.shot = shotAt(T));
    const s = (this.s = T - O[shot]);
    this.space.visible = shot !== 'window';
    this.ship.visible = shot === 'miss' || shot === 'dock';
    this.cake.visible = ['miss', 'chase', 'over', 'turn'].includes(shot);
    this.station.visible = ['chase', 'over', 'turn', 'dock', 'lock'].includes(shot);
    this.devoted.root.visible = ['over', 'turn', 'lock'].includes(shot);
    this.inside.visible = shot === 'window';
    this.lock.visible = shot === 'lock';
    this.dawn.visible = shot === 'chase' || shot === 'over' || shot === 'dock';
    this.crumbs.visible = this.bites.visible = shot === 'over';
    this.glints.visible = shot === 'chase' || shot === 'dock';
    this.station.position.set(0, 0, 0), this.station.rotation.set(0, 0, 0), this.station.scale.setScalar(1);
    this.devoted.root.position.set(0, 0, 0);
    this.space.position.set(0, 0, 0), this.space.rotation.set(0, 0, 0);
    this.cake.scale.setScalar(CAKE / 0.6);
    this[shot === 'lock' ? 'room' : shot](s, time, dt);
  }

  // You come up on it, and go straight past it
  miss(s, time) {
    this.cake.position.set(-0.6, 0.6, 0);
    this.cake.rotation.set(0.3 + 0.1 * Math.sin(s * 0.4), 0.6 + s * 0.22, 0.2 + s * 0.03);
    _v.set(0.1, 0.07, 1).normalize();
    const z = -178 + s * 33;
    this.ship.position.set(3.4 + z * 0.1, -4.4 + z * 0.07, z);
    this.ship.quaternion.setFromUnitVectors(_y, _v);
    this.ship.rotateY(0.6 + s * 0.05);
    this.earth(60, -196, -110, 0.4);
  }

  // Every head goes round after it
  window(s, time, dt) {
    this.bay.update(time, dt, { shut: true, float: 1 });
    const at = -0.35 + s / 2.6;
    this.paintPane(at, time);
    const gone = soft((s - 4) / 0.5);
    const groom = this.bay.crew.find((f) => f.a === castModel('groom'));
    const { held } = this.bay;
    if (held) held.position.set(0.06 * Math.sin(time * 0.6), 0.8 + 0.04 * Math.sin(time * 0.9), BACK + 0.75), held.rotation.set(1.2, 0.3 * time, 0.2);
    // (all of you up against it: a side each, and the rest over their heads)
    this.bay.crew.forEach((f) => {
      const [e, row] = [f.n % 2 ? 1 : -1, f.n >> 1];
      const x = e * (0.98 + 0.42 * (row % 3));
      f.root.position.x += x - f.at[0] * 0.82;
      f.root.position.z = BACK + 1.25 + 0.62 * (row % 3) + 0.05 * Math.sin(time * 0.5 + f.n);
      f.root.position.y = 0.1 + 0.14 * some(f.n, 31) + (row > 2 ? 0.75 : 0) + 0.05 * Math.sin(time * 0.8 + f.n * 2);
      f.root.rotation.set(0.12 * Math.sin(time * 0.45 + f.n), Math.PI - e * 0.55, e * -0.12 + 0.1 * Math.sin(time * 0.37 + f.n));
    });
    for (const f of this.bay.crew) {
      f.root.updateMatrixWorld(true);
      // (arms down a bit: there's somebody behind you)
      for (const e of ['L', 'R']) this.bay.turn(f, 'UpperArm' + e, 0.35, e === 'L' ? -0.55 : 0.55);
      const look = (tx, tz) => {
        const y = Math.atan2(tx - f.root.position.x, tz - f.root.position.z) - f.root.rotation.y;
        return Math.max(-1.25, Math.min(1.25, Math.atan2(Math.sin(y), Math.cos(y))));
      };
      const after = look((clamp(at) - 0.5) * 6, BACK - 1.6);
      // and then at whoever was meant to be driving
      const him = groom && f !== groom ? look(groom.root.position.x, groom.root.position.z) : 0;
      this.nod(f, -0.05, mix(after, him, gone));
    }
  }

  // After it, over the edge of the Earth; and there's a space station
  chase(s, time) {
    const k = s / (O.over - O.chase);
    this.cake.rotation.set(0.35, 0.9 + s * 0.3, -0.22 + s * 0.03);
    this.station.scale.setScalar(0.8);
    this.station.rotation.set(0.1, 0.55, -0.06);
    const come = 1 - soft(k * 0.92);
    this.station.position.set(mix(4, 62, come), mix(5, -14, come), mix(-44, -205, come));
    // (it's going to go right by the far end: so that's the way it's heading, from here)
    this.station.updateMatrix();
    _v.set(0, 9, END - 6).applyMatrix4(this.station.matrix).multiplyScalar(0.5);
    this.cake.position.set(-2.6, -0.4, -9).lerp(_v, soft(k * 0.98) * 0.9);
    this.dawn.position.set(34, mix(30, -34, 1 - soft((s - 1.2) / 6)), -232);
    this.dawn.rotation.set(0, 0, 0);
    this.glints.material.opacity = clamp((s - 5) / 2) * (0.7 + 0.3 * Math.sin(time * 5));
    this.earth(-10, -190, -130, 0.9 + s * 0.02);
  }

  // Where the cake is, going over the end of it, and how close
  passing(s) {
    const k = s / (O.turn - O.over);
    this.cake.position.set(mix(17, -10, k), 9.2 - 5.2 * Math.sin(Math.min(1, k * 1.15) * Math.PI) ** 2, mix(-38, -66, soft(k)));
    this.cake.rotation.set(0.3, 1.2 + s * 0.35, 0.22 * Math.sin(s * 0.5));
    return Math.sin(clamp((k - 0.18) / 0.7) * Math.PI);
  }
  // They follow it round, all together. The first does as he's told (turned: how far round he's looking the other way)
  watch(near, turned = 0) {
    this.flock.forEach((o, n) => {
      _v.copy(this.cake.position).sub(_w.set(o.x, o.y + 1.7, o.z));
      const yaw = Math.atan2(_v.x, _v.z);
      const off = Math.atan2(Math.sin(yaw - o.yaw), Math.cos(yaw - o.yaw));
      const pitch = Math.atan2(_v.y, Math.hypot(_v.x, _v.z));
      const round = Math.max(-1.3, Math.min(1.3, off)) * (n || !turned ? 1 : 1 - turned) + (n ? 0 : turned * Math.PI);
      o.look.setFromEuler(_e.set(-pitch * (n ? 1 : 1 - turned) * 0.9 + (n ? 0 : turned * 0.1), o.yaw + round, n ? 0 : 0.2 * Math.sin(turned * Math.PI), 'YXZ'));
      o.reach = clamp(near * 1.25 - 0.25 * some(n, 12));
    });
    this.devoted.draw(this.flock, this.game.time);
  }
  over(s, time) {
    const near = this.passing(s);
    this.devoted.blaze.value = 1;
    this.watch(near);
    this.dawn.position.set(-62, 40, -225);
    this.dawn.rotation.set(0, 0, 0);
    this.earth(30, -186, -140, 1.7);
    // icing sugar, off the cake and down into their hands; and a few bites with it
    const q = this.game.camera.quaternion;
    const from = this.cake.position;
    const land = (n) => this.flock[1 + (n * 7) % (this.flock.length - 7)];
    const drop = (i, m, big, k0, turn) => {
      const t0 = 3.4 + 4 * some(i, 21);
      const t = (s - t0) / (1.6 + some(i, 22));
      const to = land(i);
      if (t < 0 || t > 1) return m.setMatrixAt(i, _m.makeScale(0, 0, 0));
      const k = t * t;
      _v.set(mix(from.x + (some(i, 23) - 0.5) * 2.6, to.x, k), mix(from.y - 1.2, to.y + 2.1, k), mix(from.z + (some(i, 24) - 0.5) * 2.6, to.z - 0.4, k));
      _w.setScalar(big * (k0 + some(i, 25)));
      m.setMatrixAt(i, _m.compose(_v, turn ? _a.setFromEuler(_e.set(t * 7 + i, t * 5, i)) : q, _w));
    };
    for (let i = 0; i < CRUMBS; i++) drop(i, this.crumbs, 0.7, 0.5, false);
    for (let i = 0; i < 40; i++) drop(i, this.bites, 1, 0.5, true);
    this.crumbs.instanceMatrix.needsUpdate = this.bites.instanceMatrix.needsUpdate = true;
  }
  turn(s) {
    this.passing(O.turn - O.over + s * 0.5);
    this.cake.position.y += s * 1.5;
    // (in jerks, as if there's a bone in it)
    const steps = [0, 0.5, 0.95, 1.35, 1.7, 2].map((t) => soft((s - 1.6 - t) / 0.16));
    this.watch(0.1, steps.reduce((a, b) => a + b, 0) / steps.length);
    this.devoted.blaze.value = 1 + 3.4 * clamp((s - 4.5) / 0.9) ** 1.6;
    this.earth(30, -186, -140, 1.7);
  }

  // The rocket at one end, and them at the other
  dock(s, time) {
    const k = soft(s / 2.9);
    this.ship.position.set(0, -SPINE, 12.2 + 40 + mix(9, 0, k));
    this.ship.quaternion.setFromUnitVectors(_y, _v.set(0, 0, -1));
    this.glints.material.opacity = 0.8 + 0.2 * Math.sin(time * 5);
    this.dawn.position.set(-118, 26, -200);
    this.dawn.rotation.set(0, 0.45, 0);
    this.earth(-20, -200, -60, 2.2);
  }

  // Everybody round the hatch; and it opens
  lockUp(s) {
    return soft((s - (O.hatch - O.lock)) / 0.9);
  }
  room(s, time, dt) {
    const open = this.lockUp(s);
    for (const m of this.leaves) m.position.x = m.userData.s * (HATCH / 2 + HATCH * open);
    const red = s < O.hatch - O.lock - 1 || Math.floor(time * 4) % 2;
    this.lamp.material.color.set(red ? 0xff3020 : 0x4a1410);
    for (const f of this.crew) {
      for (const [b, q] of f.was) b.quaternion.copy(q);
      f.update(dt);
      // (at each other; and then at the floor)
      this.nod(f, mix(0.05, 0.62, soft((s - (O.hatch - O.lock) + 1.1) / 0.5)), 0.25 * Math.sin(time * 0.7 + f.root.position.x * 3) * (1 - open));
    }
    // the hull's under you, and so are they. One after another they look up
    this.station.position.set(-0.4, -BELOW, 45.5);
    this.devoted.root.position.copy(this.station.position);
    const t = s - (O.hatch - O.lock);
    this.flock.forEach((o, n) => {
      const up = clamp((t - 2.3 - 0.32 * [3, 1, 5, 0, 2, 4][n % 6] - (n > 5 ? 0.6 : 0)) / 0.3);
      o.look.setFromEuler(_e.set(mix(0.1, -1.25, soft(up)), o.yaw + soft(up) * 2.6 * (n % 2 ? 1 : -1), 0, 'YXZ'));
      o.reach = 0;
    });
    this.devoted.blaze.value = 1;
    this.devoted.draw(this.flock, time);
    this.earth(24, -190, 20, 2.9);
  }

  earth(x, y, z, turn) {
    const { earth, halo } = this.rocket;
    earth.position.set(x, y, z), halo.position.copy(earth.position);
    earth.rotation.set(0.3, turn, 0.2);
  }

  // sun: [colour, how bright, from x, y, z]; lights: [colour, how bright, how far, x, y, z] each
  light(sky, sun, lights = []) {
    const { scene, moon } = this.game;
    moon.intensity = 0;
    this.game.sky.intensity = sky;
    scene.fog.color.set(0x030409), (scene.fog.near = 900), (scene.fog.far = 1800);
    if (scene.background?.isColor) scene.background.set(0x030409);
    this.sun.color.set(sun[0]), (this.sun.intensity = sun[1]), this.sun.position.set(sun[2], sun[3], sun[4]);
    this.lights.forEach((l, n) => {
      const o = lights[n];
      l.intensity = o ? o[1] : 0;
      if (o) l.color.set(o[0]), (l.distance = o[2]), l.position.set(o[3], o[4], o[5]);
    });
  }

  // The camera, for game.js cutCamera: true while it's on
  film(d, dt) {
    if (d?.st !== 'space' || !this.on) return false;
    const { game, shot, s, T } = this;
    const cam = game.camera;
    game.hud.setCinematic(true);
    document.body.classList.add('filming');
    game.weapon.visible = false;
    for (const o of game.remote.values()) o.group.visible = false;
    const time = game.time;
    const m = game.motion ?? 1;
    const at = (p, to, k = 0) => {
      const q = k * m;
      cam.up.set(0, 1, 0);
      cam.position.set(p[0] + q * Math.sin(time * 37), p[1] + q * Math.sin(time * 43 + 1), p[2] + q * Math.sin(time * 31 + 2)).add(HOME);
      cam.lookAt(HOME.x + to[0], HOME.y + to[1], HOME.z + to[2]);
    };
    const C = this.cake.position;
    let fov = 60;
    if (shot === 'miss') {
      const by = Math.exp(-(((s - 5.5) / 0.75) ** 2));
      at([4.6 - s * 0.14, 1.8, 8.6 - s * 0.1], [0.5 - 0.3 * s * 0.1, 0.5, -2], 0.02 * by);
      this.light(0.55, [0xfff1dc, 2.6, 60, 50, 60], [[0xffe6c0, 40 * by, 30, 6, 2, 8]]);
      fov = 58;
    } else if (shot === 'window') {
      at([0.35 - 0.05 * s, 1.72 + 0.03 * s, BACK + 4.9 - s * 0.12], [-0.05, 1.6, BACK]);
      cam.rotateZ(0.07 * Math.sin(s * 0.5 + 0.6) * m);
      this.light(0.75, [0xffffff, 0, 0, 1, 0], [[0xfff0d8, 17, 12, 0, 2.3, 1], [0x8ac4ff, 13, 9, 0, 2, BACK + 0.9]]);
      fov = 58;
    } else if (shot === 'chase') {
      const k = s / (O.over - O.chase);
      const P = this.station.position;
      const see = soft((s - 1.4) / 4);
      at([0.4, 0.8 + 0.6 * k, 0], [mix(C.x * 0.6, C.x * 1.25, see), mix(C.y, P.y * 0.4 + C.y * 0.6, see), mix(C.z, -50, see)]);
      this.light(0.5 + 0.3 * k, [0xffe2b8, 1 + 2.4 * soft((s - 2) / 5), -30, 34 * soft((s - 1) / 6), 26], [[0xffe6c0, 30, 26, C.x - 4, C.y + 3, C.z + 7]]);
      fov = 60;
    } else if (shot === 'over') {
      const k = s / (O.turn - O.over);
      at([mix(-2.3, -1.1, soft(k)), mix(2.7, 2.0, soft(k)), mix(-29.5, -33.4, soft(k))], [mix(2.6, 0.2, soft(k)), mix(2.7, 2.6, k), -54]);
      this.light(0.55, [0xffe2b8, 2.6, -40, 34, -60], [[0xfff0d0, 90, 26, C.x, C.y - 2.6, C.z + 2], [0x9db8ff, 26, 16, -3, 4, -32]]);
      fov = 62;
    } else if (shot === 'turn') {
      const o = this.flock[0];
      const k = soft(s / 4.4);
      at([o.x - 0.75 + 0.25 * k, o.y + 2.0 - 0.12 * k, o.z + mix(2.5, 1.62, k)], [o.x + 0.02, o.y + 1.84, o.z], 0.012 * clamp(s - 4.4));
      this.light(0.5, [0xffe2b8, 2.2, -40, 34, -60], [[0x9db8ff, 16, 12, o.x - 2, o.y + 3, o.z + 3], [0xa8e8ff, 60 * clamp((s - 4.4) / 0.8), 14, o.x, o.y + 2, o.z + 1.2]]);
      fov = 44;
    } else if (shot === 'dock') {
      const k = s / (O.lock - O.dock);
      at([mix(33, 29, k), mix(17, 15, k), mix(50, 44, k)], [mix(3, 0, k), -4, mix(4, -8, k)], 0.09 * Math.exp(-(((s - 3) / 0.22) ** 2)));
      this.light(0.6, [0xffe9cc, 3, 50, 60, 40]);
      fov = 60;
    } else {
      const H = O.hatch - O.lock;
      const down = soft((s - H - 0.7) / 1.5);
      const open = this.lockUp(s);
      if (s < H + 0.9) at([mix(2.0, 1.75, s / H), 2.42, mix(2.45, 2.3, s / H)], [-0.15, 0.75, -0.45], 0.02 * open * (1 - open) * 4);
      else {
        // over it; and through it
        cam.position.set(HOME.x + 0.02, HOME.y + mix(2.3, -0.9, soft((s - H - 0.9) / 3.4)), HOME.z + mix(1.5, 0.35, down));
        cam.up.set(0, 1, 0);
        cam.lookAt(HOME.x, HOME.y - 5, HOME.z - 0.55);
      }
      this.light(0.5, [0xfff1dc, 1.6 * open, 30, 40, 50], [[0xff4a30, 11 * (1 - 0.6 * open), 9, 0, 2.5, -2.2], [0xfff0d8, 9, 8, 0.6, 2.6, 0.8], [0x9fd8ff, 22 * open, 9, 0, -0.7, 0], [0x9db8ff, 40 * open, 20, 0, -2.5, 3]]);
      fov = s < H + 0.9 ? 74 : 70;
    }
    fov = Math.min(100, cam.aspect < 1.2 ? fov * 1.35 : fov);
    if (Math.abs(cam.fov - fov) > 0.05) (cam.fov = fov), cam.updateProjectionMatrix();
    // up out of black, and back into it
    const dark = Math.max(1 - soft(T / 1.1), soft((T - O.end + 0.35) / 0.3), shot === 'dock' ? 1 - soft(s / 0.5) : 0);
    this.cover.visible = dark > 0.005;
    this.cover.material.opacity = dark;
    // (it's looked at you)
    const lit = shot === 'turn' ? soft((s - 4.75) / 0.6) : 0;
    this.cover.material.color.set(lit ? 0xd8f6ff : 0x000000);
    if (lit) (this.cover.visible = true), (this.cover.material.opacity = lit);
    this.cover.position.copy(cam.position).add(_v.set(0, 0, -0.3).applyQuaternion(cam.quaternion));
    this.cover.quaternion.copy(cam.quaternion);
    // (game.js cutCamera puts your own eyes back after)
    game.filmed = true;
    game.cutT = T, (game.cutOut = undefined);
    game.cutPos = cam.position.clone(), (game.cutQuat = cam.quaternion.clone());
    return true;
  }
}
const [_a, _b, _c, _d] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion()];
const [_v, _w, _y, _e, _m, _k] = [V(0, 0, 0), V(0, 0, 0), V(0, 1, 0), new THREE.Euler(), new THREE.Matrix4(), new THREE.Color()];
