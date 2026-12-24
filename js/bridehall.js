// Level 2's reactor hall as the player sees it (three.js), for lab.js: Dr Quench's wedding. His top tables, laid for a hundred;
// an aisle and an arch of flowers; the reactor for a rose window; the bride in front of it, 7 m of her, plugged into four guests
// he's strapped to machines; and him, up in a pulpit, with his hand on the lever. Where everything is: level2.js BRIDE. The rules: bride.js.

import * as THREE from 'three';
import { BRIDE as K, GLASS, UP, WARD } from './level2.js';
import { Bits, costumeButton } from './office.js';
import { CastFigure, castModel } from './cast.js';
import { worldBox } from './scenery.js';
import { picture } from './lab.js';
import { trimmings } from './weddingbar.js';
import { ACTS, FLASK, MOVES, slamAt } from './bride.js';
import { looking } from './ward.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const CLOTH = ['#e9e2d4', '#ddd4c4', '#f0eadf'];
const PINKS = ['#e88aa4', '#f0b8c6', '#f4efe6', '#c8324e'];
let seed = 3;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const [X0, X1] = [WARD.x[0][0], WARD.x[1][1]];
const LINKS = 16; // pieces of each cable
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _m = new THREE.Matrix4();
const _s = new THREE.Vector3();
const YUP = V(0, 1, 0);

export class BrideHall {
  constructor(lab) {
    this.lab = lab;
    this.game = lab.game;
    this.root = new THREE.Group();
    lab.root.add(this.root);
    this.paint = this.game.lambert({ vertexColors: true, side: THREE.DoubleSide });
    seed = 3;
    this.build();
    this.buildGlass();
    this.buildHer();
    this.buildCables();
    this.root.visible = false;
  }

  slab(name, x0, x1, y0, y1, z0, z1, s = 2.4) {
    const m = new THREE.Mesh(worldBox({ x: x0, y: y0, z: z0 }, { x: x1, y: y1, z: z1 }, s), this.lab.mat(name));
    this.root.add(m);
    return m;
  }

  build() {
    const [b, lit, flat] = [new Bits(), new Bits(), new Bits()];
    const T = trimmings(b, lit);
    const top = K.top;
    // the room: tiles to head height and concrete over them, ribs up the walls
    this.slab('wardfloor', X0, X1, UP - 0.06, UP, K.z0, K.z1);
    this.slab('slab', X0, X1, top, top + 0.1, K.z0, K.z1, 4);
    for (const [a, c] of [[X0 - 0.2, X0], [X1, X1 + 0.2]]) this.slab('tiles', a, c, UP, UP + 2.6, K.z0, K.z1), this.slab('slab', a, c, UP + 2.6, top, K.z0, K.z1, 4);
    this.slab('tiles', X0, X1, UP, UP + 2.6, K.z0 - 0.2, K.z0);
    this.slab('slab', X0, X1, UP + 2.6, top, K.z0 - 0.2, K.z0, 4);
    for (const [a, c] of [[X0, K.in.x - K.in.w], [K.in.x + K.in.w, X1]]) this.slab('tiles', a, c, UP, UP + 3.1, K.z1, K.z1 + 0.2);
    this.slab('slab', X0, X1, UP + 3.1, top, K.z1, K.z1 + 0.2, 4);
    this.slab('steel', K.in.x - K.in.w, K.in.x + K.in.w, UP, UP + 3.1, K.z1 + 0.12, K.z1 + 0.2, 1.3);
    for (const [x, s] of [[X0, 1], [X1, -1]]) for (let z = K.z1 - 5; z > K.z0 + 2; z -= 8.2) {
      b.box(x, x + s * 0.5, UP, top, z - 0.35, z + 0.35, '#4d4a50').box(x, x + s * 0.62, UP, UP + 0.5, z - 0.45, z + 0.45, '#3a383d');
      // a swag of cloth between one and the next, a lantern on each
      T.bow(x + s * 0.6, UP + 3.6, z, 0.6, (s * Math.PI) / 2);
      lit.add(new THREE.OctahedronGeometry(0.16, 0).translate(x + s * 0.7, UP + 2.7, z), '#ffd9a0');
      for (let k = 0; k < 10; k++) {
        const [p, q] = [k / 10, (k + 1) / 10].map((t) => V(x + s * 0.4, UP + 5.6 - 1.5 * Math.sin(t * Math.PI), z - 8.2 * t));
        if (z - 8.2 > K.z0) b.add(new THREE.PlaneGeometry(0.86, 0.9).rotateY((s * Math.PI) / 2).translate((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2), k % 2 ? '#e8dcd2' : '#f3ebe2');
      }
    }
    // the reactor, for a rose window: a great round door in the end wall, lit from behind, and organ pipes that are its pipes
    const [cx, cy, z] = [GLASS, UP + 6.4, K.z0 + 0.1];
    b.add(new THREE.TorusGeometry(3.9, 0.36, 6, 28).translate(cx, cy, z), '#5c5a60').add(new THREE.TorusGeometry(1.35, 0.2, 5, 18).translate(cx, cy, z), '#5c5a60');
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      b.bar(V(cx + 1.35 * Math.cos(a), cy + 1.35 * Math.sin(a), z), V(cx + 3.8 * Math.cos(a), cy + 3.8 * Math.sin(a), z), 0.09, '#4a484e');
      lit.add(new THREE.RingGeometry(1.4, 3.7, 3, 1, a + 0.05, Math.PI / 6 - 0.1).translate(cx, cy, z - 0.06), ['#d8486a', '#e8a030', '#8a3a9a', '#e8c868'][k % 4]);
      b.add(new THREE.CylinderGeometry(0.12, 0.12, 0.2, 6).rotateX(Math.PI / 2).translate(cx + 3.9 * Math.cos(a + 0.26), cy + 3.9 * Math.sin(a + 0.26), z + 0.3), '#8a8790');
    }
    lit.add(T.heart(1.15).translate(cx, cy, z - 0.02), '#ffdf9a');
    for (const s of [-1, 1]) for (let k = 0; k < 7; k++) {
      const [x, h] = [cx + s * (5.2 + k * 0.72), 7.6 - Math.abs(k - 2.2) * 0.7];
      if (x < X0 + 0.4 || x > X1 - 0.4) continue;
      b.add(new THREE.CylinderGeometry(0.27, 0.27, h, 8).translate(x, UP + 1.6 + h / 2, z + 0.25), k % 2 ? '#a89a6a' : '#b8a874').add(new THREE.ConeGeometry(0.27, 0.8, 8).rotateX(Math.PI).translate(x, UP + 1.3, z + 0.25), '#8a7d52').box(x - 0.13, x + 0.13, UP + 2.1, UP + 2.4, z + 0.5, z + 0.54, '#17130e');
    }

    // his top tables
    for (const [x0, x1, tz] of K.tables) {
      const d = K.table.deep / 2;
      const y = UP + 0.86;
      b.box(x0 + 0.06, x1 - 0.06, UP, y - 0.12, tz - d + 0.1, tz + d - 0.1, '#54463a');
      for (let x = x0; x < x1; x += 2.5) b.box(x, Math.min(x + 2.5, x1), y - 0.1, y, tz - d, tz + d, CLOTH[0]);
      for (let x = x0; x < x1; x += 0.4) for (const s of [-1, 1]) {
        const f = tz + s * (d + 0.03 + 0.02 * Math.sin(x * 7.8));
        b.box(x, Math.min(x + 0.4, x1), UP + 0.06 + 0.1 * rnd(), y - 0.012, f - 0.012, f + 0.012, CLOTH[Math.floor(rnd() * 3)]);
      }
      for (const e of [x0, x1]) b.box(e - 0.03, e + 0.03, UP + 0.1, y - 0.012, tz - d, tz + d, CLOTH[1]);
      for (const s of [-1, 1]) for (let x = x0 + 0.4; x + 2 < x1; x += 2) {
        const f = tz + s * (d + 0.08);
        for (let k = 0; k < 6; k++) {
          const h = (t) => y - 0.08 - 0.24 * Math.sin(t * Math.PI);
          T.b.bar(V(x + k / 3, h(k / 6), f), V(x + (k + 1) / 3, h((k + 1) / 6), f), 0.024, '#c8324e');
        }
        T.bow(x, y - 0.08, f + s * 0.03, 0.2, s > 0 ? 0 : Math.PI);
      }
      // down the middle: candelabra too tall to climb over, flowers, and a cake to each
      for (let x = x0 + 0.7, n = 0; x < x1 - 0.4; x += 1.5, n++) {
        if (n % 5 === 2) {
          for (const [l, r] of [[0, 0.44], [1, 0.32], [2, 0.2]]) {
            b.add(new THREE.CylinderGeometry(r, r, 0.26, 12).translate(x, y + 0.13 + l * 0.26, tz), '#f1e8dc');
            for (let k = 0; k < 7; k++) b.add(new THREE.OctahedronGeometry(0.045, 0).translate(x + r * Math.cos(k * 0.9 + l), y + 0.05 + l * 0.26, tz + r * Math.sin(k * 0.9 + l)), PINKS[(k + l) % 4]);
          }
          b.add(T.heart(0.13).translate(x, y + 0.92, tz), '#a3202c');
        } else if (n % 2) T.flowers(x, y, tz, 1.7);
        else {
          b.add(new THREE.CylinderGeometry(0.04, 0.16, 0.6, 7).translate(x, y + 0.3, tz), '#b08a45').bar(V(x - 0.34, y + 0.55, tz), V(x + 0.34, y + 0.55, tz), 0.025, '#b08a45');
          for (const e of [-0.34, 0, 0.34]) b.add(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 5).translate(x + e, y + 0.66, tz), '#efe6da'), lit.add(new THREE.ConeGeometry(0.03, 0.12, 5).translate(x + e, y + 0.82, tz), '#ffd27a');
        }
        for (const s of [-1, 1]) {
          b.add(new THREE.CylinderGeometry(0.17, 0.13, 0.02, 9).translate(x + 0.55, y + 0.015, tz + s * 0.45), '#dfe4e2');
          T.flute(x + 0.85, y, tz + s * 0.5, rnd() < 0.8);
        }
      }
    }

    // over it all: paper bells, strings of bulbs, and chandeliers made out of whatever hangs
    for (const cz of [-205, -213.7, -221.1, -230]) {
      T.bunting(V(X0 + 0.4, UP + 5, cz), V(GLASS, UP + 6.6, cz - 1), 22, 0.9, 0.5);
      T.bunting(V(GLASS, UP + 6.6, cz - 1), V(X1 - 0.4, UP + 5, cz), 22, 0.9, 0.5);
      for (const x of [6.4, 20.6]) {
        b.bar(V(x, top, cz), V(x, UP + 6.2, cz), 0.03, '#39363c').add(new THREE.TorusGeometry(1.1, 0.06, 5, 14).rotateX(Math.PI / 2).translate(x, UP + 6.2, cz), '#8a7a4a');
        for (let k = 0; k < 9; k++) {
          const [px, pz] = [x + 1.1 * Math.cos(k * 0.7), cz + 1.1 * Math.sin(k * 0.7)];
          lit.add(new THREE.ConeGeometry(0.06, 0.24, 5).translate(px, UP + 6.45, pz), '#ffdc9a');
          T.b.bar(V(px, UP + 6.15, pz), V(px, UP + 5.7 - 0.3 * rnd(), pz), 0.02, '#d8e4e6');
        }
      }
    }
    for (let k = 0; k < 26; k++) T.balloon(X0 + 1 + rnd() * 26, top - 0.5 - rnd() * 0.5, K.z1 - 2 - rnd() * 42, 0.3 + 0.1 * rnd(), PINKS[k % 4], 1.2);

    // the altar: her slab, an arch of flowers over it, and a pair of roses by the armful
    const H = K.home;
    b.box(H.x - 1.3, H.x + 1.3, UP, UP + 0.24, H.z - 5.2, H.z - 0.6, '#5a565c');
    for (let k = 0; k < 170; k++) {
      const a = (k / 169) * Math.PI;
      b.add(new THREE.OctahedronGeometry(0.16 + 0.16 * rnd(), 0).translate(H.x - 4.6 * Math.cos(a) + (rnd() - 0.5) * 0.5, UP + 8.8 * Math.sin(a) ** 0.6 + (rnd() - 0.5) * 0.4, K.z0 + 2.2 + rnd() * 0.4), k % 6 === 5 ? '#4d6a35' : rnd() < 0.1 ? '#8a6a45' : PINKS[k % 4]);
    }
    for (const s of [-1, 1]) T.flowers(H.x + s * 3.4, UP, H.z - 5.6, 6);

    // the machines round her, each with one of the guests in it
    for (const [x, pz] of K.plugs) {
      b.box(x - 0.85, x + 0.85, UP, UP + 0.18, pz - 0.65, pz + 0.65, '#4a4f52').box(x - 0.42, x + 0.42, UP + 0.18, UP + 2.2, pz - 0.36, pz - 0.26, '#6f7678');
      for (const e of [-0.76, 0.76]) b.box(x + e - 0.07, x + e + 0.07, UP, UP + 2.7, pz - 0.38, pz - 0.22, '#5c4636');
      b.box(x - 0.85, x + 0.85, UP + 2.62, UP + 2.84, pz - 0.42, pz - 0.18, '#5c4636');
      for (const h of [1.02, 1.62]) b.box(x - 0.7, x + 0.7, UP + h, UP + h + 0.09, pz + 0.12, pz + 0.17, '#7a4a2a');
      T.bow(x, UP + 2.72, pz - 0.1, 0.5);
    }
    // the stand: a punchbowl, and a mixer over it that's fed from both walls of buttons
    const S = K.stand;
    b.box(S.x - 0.5, S.x + 0.5, UP + 0.84, UP + 0.95, S.z - 0.5, S.z + 0.5, CLOTH[0]).box(S.x - 0.42, S.x + 0.42, UP, UP + 0.84, S.z - 0.42, S.z + 0.42, CLOTH[1]);
    for (const [e, f, t] of [[0, 0.5, 0], [0, -0.5, Math.PI], [0.5, 0, Math.PI / 2], [-0.5, 0, -Math.PI / 2]]) T.bow(S.x + e, UP + 0.68, S.z + f, 0.3, t);
    b.add(new THREE.CylinderGeometry(0.4, 0.22, 0.6, 10).translate(S.x, UP + 3.1, S.z), '#8a8f90');
    for (const s of [-1, 1]) b.bar(V(S.x + s * 0.2, UP + 3.4, S.z), V(S.x + s * 2.4, UP + 3.7, K.z1 - 0.1), 0.07, '#7a8a5a');

    // his pulpit, up the wall: a heart on the front, steps nobody else can get to, and the lever
    const L = K.lever;
    b.box(L.x - 1.3, L.x + 1.3, L.y - 0.3, L.y, K.z0, L.z + 1.1, '#4a3a30');
    for (const [a, c, e, f] of [[-1.3, 1.3, 1, 1.1], [-1.3, -1.2, -1.3, 1.1], [1.2, 1.3, -1.3, 1.1]]) b.box(L.x + a, L.x + c, L.y, L.y + 0.95, L.z + e, L.z + f, '#6a4a34');
    b.add(T.heart(0.4).translate(L.x, L.y + 0.52, L.z + 1.13), '#c8324e');
    T.bunting(V(L.x - 1.3, L.y + 0.95, L.z + 1.14), V(L.x + 1.3, L.y + 0.95, L.z + 1.14), 7, 0.12, 0.26);
    b.box(L.x - 1.05, L.x - 0.65, L.y, L.y + 0.95, L.z + 0.3, L.z + 0.7, '#5a6468');

    // the aisle, in lengths, and petals all over
    const run = (x0, x1, z0, z1) => {
      const [nx, nz] = [Math.ceil(x1 - x0), Math.ceil(z1 - z0)];
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) flat.add(new THREE.PlaneGeometry((x1 - x0) / nx, (z1 - z0) / nz).rotateX(-Math.PI / 2).translate(x0 + ((i + 0.5) * (x1 - x0)) / nx, UP + 0.03, z0 + ((j + 0.5) * (z1 - z0)) / nz), '#7d1822');
    };
    run(12.5, 14.5, -209, -198.2);
    run(12.5, 14.5, -223.9, -211);
    run(12.5, 14.5, -238, -225.8);
    for (let k = 0; k < 520; k++) {
      const [x, pz] = k % 2 ? [GLASS + (rnd() - 0.5) * 5, K.z1 - 1 - rnd() * 40] : [X0 + 0.5 + rnd() * 27, K.z1 - 1 - rnd() * 46];
      flat.add(new THREE.PlaneGeometry(0.12, 0.09).rotateX(-Math.PI / 2).rotateY(rnd() * 6).translate(x, UP + 0.05 + rnd() * 0.01, pz), PINKS[k % 4]);
    }
    this.inParts(b);
    this.root.add(flat.mesh(this.game.lambert({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })));
    this.root.add(lit.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })));

    this.buttons = K.buttons.flatMap((row, s) => row.map((o) => {
      const made = costumeButton(this.lab, o, 0.05);
      this.root.add(made.g);
      return { s, fit: o.fit, ...made };
    }));
    // (where she's about to hit)
    this.mark = new THREE.Mesh(new THREE.CircleGeometry(K.slam.r, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff2a2a, transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide }));
    this.fan = new THREE.Mesh(new THREE.CircleGeometry(K.sweep.r, 20, Math.PI + 0.1, Math.PI - 0.2).rotateX(-Math.PI / 2), this.mark.material);
    this.root.add(this.mark, this.fan);
  }

  inParts(b) {
    const parts = new Map();
    for (let i = 0; i < b.p.length; i += 9) {
      const n = Math.floor((b.p[i + 2] + b.p[i + 5] + b.p[i + 8]) / 3 / 12) * 2 + (b.p[i] > GLASS ? 1 : 0);
      if (!parts.has(n)) parts.set(n, new Bits());
      const o = parts.get(n);
      for (let k = 0; k < 9; k++) o.p.push(b.p[i + k]), o.c.push(b.c[i + k]);
    }
    for (const o of parts.values()) this.root.add(o.mesh(this.paint));
  }

  // The glass: steamed up, as in the first room, and it goes up and down through the floor
  buildGlass() {
    const H = 5.2;
    this.glass = new THREE.Group();
    const steel = this.lab.mat('steel');
    const bar = (y0, y1, z0, z1) => this.glass.add(new THREE.Mesh(worldBox({ x: -0.1, y: y0, z: z0 }, { x: 0.1, y: y1, z: z1 }, 1.2), steel));
    for (let z = K.z0; z <= K.z1; z += 4.9) bar(0, H, z - 0.07, z + 0.07);
    bar(H - 0.12, H, K.z0, K.z1);
    const fog = picture(128, 64, (c) => {
      const g = c.createLinearGradient(0, 0, 0, 64);
      for (const [at, a] of [[0, 0.2], [0.3, 0.42], [0.6, 0.56], [1, 0.4]]) g.addColorStop(at, `rgba(196,176,180,${a})`);
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 64);
      for (let k = 0; k < 20; k++) c.clearRect(Math.floor(rnd() * 128), 8 + rnd() * 24, 1, 8 + rnd() * 26);
      // (hearts, drawn in the steam)
      c.fillStyle = 'rgba(255,235,240,0.3)';
      for (const [x, y] of [[26, 34], [90, 28]]) for (const [a, d, w] of [[1, 0, 3], [6, 0, 3], [0, 1, 10], [0, 2, 10], [1, 3, 8], [2, 4, 6], [3, 5, 4], [4, 6, 2]]) c.fillRect(x + a, y + d, w, 1);
    });
    fog.wrapS = THREE.RepeatWrapping;
    const geo = new THREE.PlaneGeometry(K.z1 - K.z0, H, 12, 3).rotateY(Math.PI / 2);
    for (let i = 0; i < geo.attributes.uv.count; i++) geo.attributes.uv.setX(i, geo.attributes.uv.getX(i) * 6);
    const pane = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: fog, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    pane.position.set(0, H / 2, (K.z0 + K.z1) / 2);
    pane.renderOrder = 4;
    this.glass.add(pane);
    this.glassH = H;
    this.root.add(this.glass);
  }

  // Her, what she's wearing, and him
  buildHer() {
    const glow = (power) => (o) => {
      const m = this.game.lambert(o);
      m.emissive.set(0xffffff).multiplyScalar(power);
      m.emissiveMap = m.map;
      return m;
    };
    const her = castModel('bride');
    if (her) {
      this.her = new CastFigure(her, glow(0.3));
      this.root.add(this.her.root);
      this.socket = (name) => this.her.root.getObjectByName(name);
    }
    const thing = (id) => {
      const a = castModel(id);
      if (!a) return null;
      const f = new CastFigure(a, glow(0.6));
      const clip = a.clips.get('Glow');
      if (clip) f.mixer.clipAction(clip).play();
      return f;
    };
    // (one of each on her, and one of each for the floor)
    this.worn = [thing('magnet'), thing('supply')];
    this.loose = [thing('magnet'), thing('supply')];
    if (this.her) {
      const [ring, heart] = [this.socket('RingSocket'), this.socket('HeartSocket')];
      if (this.worn[0] && ring) ring.add(this.worn[0].root), this.worn[0].root.scale.setScalar(4.6), this.worn[0].root.rotation.set(Math.PI / 2, 0, 0);
      if (this.worn[1] && heart) {
        this.her.root.updateMatrixWorld(true);
        heart.add(this.worn[1].root);
        this.worn[1].root.scale.setScalar(3);
        this.worn[1].root.quaternion.copy(heart.getWorldQuaternion(new THREE.Quaternion()).invert());
        const aura = this.worn[1].root.getObjectByName('Aura');
        if (aura) aura.visible = false;
      }
    }
    this.loose.forEach((f, n) => f && (this.root.add(f.root), f.root.scale.setScalar([5, 3.2][n])));
    this.beams = [0xb060ff, 0xffb02a].map((color) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 5, 10, 1, true).translate(0, 2.5, 0), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }));
      this.root.add(m);
      return m;
    });
    const him = castModel('quench');
    if (him) {
      this.him = new CastFigure(him, glow(0.42));
      this.him.root.scale.setScalar(1.35);
      this.him.root.position.set(K.lever.x, K.lever.y, K.lever.z);
      this.root.add(this.him.root);
    }
    this.lever = new THREE.Group();
    this.lever.add(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.9, 0.08).translate(0, 0.45, 0), new THREE.MeshBasicMaterial({ color: 0xc8ced0 })), new THREE.Mesh(new THREE.IcosahedronGeometry(0.14, 0).translate(0, 0.95, 0), new THREE.MeshBasicMaterial({ color: 0xff3a4a })));
    this.lever.position.set(K.lever.x - 0.85, K.lever.y + 0.95, K.lever.z + 0.5);
    this.root.add(this.lever);
  }

  // Her cables: from the back of her to the four machines, with what's in the guests going along them
  buildCables() {
    const geo = new THREE.CylinderGeometry(0.11, 0.11, 1, 6);
    this.links = new THREE.InstancedMesh(geo, this.game.lambert({ color: 0x4a2f38 }), LINKS * 4);
    this.links.frustumCulled = false;
    this.beads = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.2, 0), new THREE.MeshBasicMaterial({ color: 0xff5a8a }), 4 * 5);
    this.beads.frustumCulled = false;
    this.sockets = K.plugs.map(([x, z]) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.1, 6, 14), new THREE.MeshBasicMaterial({ color: 0xff5a8a }));
      m.position.set(x, UP + 3.05, z - 0.3);
      this.root.add(m);
      return m;
    });
    this.root.add(this.links, this.beads);
    this.people = K.plugs.map(([x, z], n) => ({ who: n, x, y: UP + 0.18, z, yaw: Math.atan2(K.home.x - x, K.stand.z - z), turn: -1, pace: 1.6, t: n * 1.3, gone: false }));
    this.off = [];
  }

  event(e) {
    const t = this.game.time;
    if (e.k === 'lever' || (e.k === 'veil' && e.up)) this.pulled = t;
    if (e.k === 'cableoff') this.off[e.n] = t;
  }

  play(b, time, dt) {
    const f = this.her;
    const act = MOVES[b[3]];
    const fresh = act !== this.act;
    this.act = act;
    f.root.position.lerp(_a.set(b[0], UP, b[1]), fresh && act === 'lie' ? 1 : 1 - Math.exp(-14 * dt));
    if (f.root.position.distanceTo(_a) > 4) f.root.position.copy(_a);
    const turn = Math.atan2(Math.sin(b[2] - f.root.rotation.y), Math.cos(b[2] - f.root.rotation.y));
    f.root.rotation.y += turn * (1 - Math.exp(-14 * dt));
    if (act === 'lie') f.play('SitUp', 1, 0);
    else if (act === 'fall') f.play('Death', 1, 99);
    else if (act === 'slam' && b[4] > 1.05) f.play('Stuck', 1, 99);
    else if (fresh && { rise: 1, sweep: 1, slam: 1, hit: 1 }[act]) f.release('SitUp'), f.play({ rise: 'SitUp', sweep: 'Sweep', slam: 'RingSlam', hit: 'Hit' }[act]), act === 'rise' && (f.move.action.time = Math.min(b[4], 4.9));
    else if (act === 'idle' || act === 'walk') f.move?.hold !== null && f.move && (f.move.action.stop(), (f.move = null));
    f.locomote(act === 'walk' ? K.speed : 0, false);
    f.update(dt);
  }

  update(d, time, dt, eye, gateOn) {
    this.root.visible = eye.z < K.z1 + 3;
    if (!this.root.visible) return;
    const br = d.br;
    const act = br ? ACTS[br.a] : 'meet';
    // the glass
    this.rise = Math.max(0, Math.min(1, (this.rise ?? 0) + (gateOn('veil') ? dt : -dt) * 1.6));
    this.glass.visible = this.rise > 0;
    this.glass.position.set(GLASS, UP - this.glassH * (1 - this.rise), 0);
    if (this.her) this.play(br?.b ?? [K.home.x, K.home.z, 0, 0, 0], time, dt);
    this.root.updateMatrixWorld();
    for (const f of [...this.worn, ...this.loose]) f?.mixer.update(dt);
    // the two things, on her and then not
    this.worn.forEach((f) => f && (f.root.visible = !br?.l));
    [0, 1].forEach((n) => {
      const on = Boolean(br?.l) && !(br.g & (1 << n));
      if (this.loose[n]) this.loose[n].root.visible = on;
      this.beams[n].visible = on;
      if (!on) return;
      this.loose[n]?.root.position.set(br.l[n * 2], UP + 0.9 + 0.12 * Math.sin(time * 2 + n), br.l[n * 2 + 1]);
      if (this.loose[n]) this.loose[n].root.rotation.y = time;
      this.beams[n].position.set(br.l[n * 2], UP, br.l[n * 2 + 1]);
    });
    // where it's about to land
    const b = br?.b;
    const soon = b && ((MOVES[b[3]] === 'slam' && b[4] < 0.87) || (MOVES[b[3]] === 'sweep' && b[4] < 0.8));
    this.mark.visible = Boolean(soon) && MOVES[b[3]] === 'slam';
    this.fan.visible = Boolean(soon) && MOVES[b[3]] === 'sweep';
    if (this.mark.visible) {
      const [x, z] = slamAt({ x: b[0], z: b[1], yaw: b[2] });
      this.mark.position.set(x, UP + 0.07, z);
    }
    if (this.fan.visible) this.fan.position.set(b[0], UP + 0.07, b[1]), (this.fan.rotation.y = b[2]);
    this.cables(br?.x ?? 0, time, act);
    // him: hands on the lever, or his head in them
    const since = time - (this.pulled ?? -9);
    this.lever.rotation.x = since < 2 ? 1.1 * Math.min(1, since * 4) : 1.1 * Math.max(0, 1 - (since - 2)) - 0.3;
    if (this.him) {
      const f = this.him;
      if (act === 'end') f.play('Despair', 1, 99);
      else if (since < 0.1 && f.move?.name !== 'PullLever') f.play('PullLever');
      else if (this.lab.mood?.name === 'despair' && time < this.lab.mood.till) f.play('Despair', 1, 1);
      f.locomote(0, false);
      f.update(dt);
      f.root.rotation.y = Math.atan2(eye.x - K.lever.x, Math.max(2, eye.z - K.lever.z)) * 0.7;
    }
    // the buttons
    const me = eye.x < GLASS ? 0 : 1;
    const at = act === 'find' && !this.game.obs ? looking({ ...this.game.pos, yaw: this.game.yaw }, K.buttons[me]) : 0;
    for (const o of this.buttons) {
      const mine = o.s === me && !this.game.obs;
      const on = act === 'find' && mine && br.pk[o.s] === o.fit;
      o.red.color.set(on ? 0xffc23a : mine && at === o.fit ? 0xff4a52 : act === 'find' ? 0xa3202c : 0x4a2226);
      o.cap.position.z = on ? 0.16 : 0.22;
    }
    this.people.forEach((o, n) => (o.gone = Boolean((br?.x ?? 0) & (1 << n)) && time - (this.off[n] ?? -9) > 0.15));
    this.game.captives = this.people;
  }

  cables(cut, time, act) {
    const chest = this.her && this.socket('Chest');
    if (chest) chest.getWorldPosition(_s);
    else _s.set(K.home.x, UP + 5, K.home.z);
    const from = _s.clone();
    const yaw = this.her?.root.rotation.y ?? 0;
    from.x -= Math.sin(yaw) * 0.7;
    from.z -= Math.cos(yaw) * 0.7;
    const held = this.game.cable;
    let [n, m] = [0, 0];
    K.plugs.forEach(([x, z], i) => {
      const gone = Boolean(cut & (1 << i));
      const k = gone ? Math.min(1, (time - (this.off[i] ?? -9)) / 0.7) : 0;
      const live = !gone && act !== 'end';
      const s = this.sockets[i];
      // (the end you throw at, brighter while there's something to throw)
      const want = live && FLASK.includes(act);
      s.material.color.set(gone ? 0x2a2426 : held?.n === i ? 0xc8ff5a : want && Math.sin(time * 9) > 0 ? 0xffffff : 0xff5a8a);
      s.scale.setScalar(want ? 1.35 + 0.2 * Math.sin(time * 9) : 1);
      // (it whips back off the machine, and hangs down off her)
      const end = _b.set(x, UP + 3.05, z - 0.3).clone().lerp(V(from.x + (x - from.x) * 0.45, UP + 0.12, from.z + (z - from.z) * 0.45), k * k);
      const at = (t) => V(from.x + (end.x - from.x) * t, Math.max(UP + 0.12, from.y + (end.y - from.y) * t - (1.7 - k) * Math.sin(Math.PI * t) + (live ? 0.05 * Math.sin(time * 13 + t * 9 + i) : 0)), from.z + (end.z - from.z) * t);
      for (let j = 0; j < LINKS; j++) {
        const [p, q] = [at(j / LINKS), at((j + 1) / LINKS)];
        const long = p.distanceTo(q);
        _q.setFromUnitVectors(YUP, _a.copy(q).sub(p).normalize());
        _m.compose(p.lerp(q, 0.5), _q, _s.set(1, long * 1.06, 1));
        this.links.setMatrixAt(n++, _m);
      }
      if (live) for (let j = 0; j < 5; j++) {
        const t = 1 - ((time * 0.45 + j / 5) % 1);
        _m.makeScale(1, 1, 1).setPosition(at(t));
        this.beads.setMatrixAt(m++, _m);
      }
    });
    this.links.instanceMatrix.needsUpdate = this.beads.instanceMatrix.needsUpdate = true;
    this.beads.count = m;
  }

  // Candlelight down the hall, the reactor behind her, and whatever the concoction's doing
  light(L, d, time) {
    const put = (l, color, power, far, x, y, z) => {
      l.color.set(color);
      l.intensity = power;
      l.distance = far;
      l.position.set(x, y, z);
    };
    const eye = this.game.camera.position;
    const near = [...K.bands].sort((a, b) => Math.abs(a - eye.z) - Math.abs(b - eye.z));
    put(L[0], 0xffd9a4, 52, 22, 6.4, UP + 5, near[0]);
    put(L[1], 0xffd9a4, 52, 22, 20.6, UP + 5, near[0]);
    put(L[2], 0xffc8a0, 46, 22, GLASS, UP + 5, near[1]);
    put(L[3], 0xff9a5a, 70 + 14 * Math.sin(time * 2.1), 26, GLASS, UP + 6.4, K.z0 + 3.4);
    put(L[4], 0xff9aa8, 13 + 4 * Math.sin(time * 3), 17, K.home.x, UP + 3, K.home.z + 5);
    put(L[5], 0xfff0d8, 16, 9, K.lever.x, K.lever.y + 2.4, K.lever.z + 2);
    const at = d.cm?.at;
    if (at) put(L[6], 0x9dff3a, 12 + (d.cm.a === 2 ? 14 * (1 - d.cm.f / 8) * (0.5 + 0.5 * Math.sin(time * (6 + 22 * (1 - d.cm.f / 8)))) : 0), 9, at[0], at[1] + 0.5, at[2]);
    else put(L[6], 0xffe2b0, 26, 14, eye.x < GLASS ? 5 : 22, UP + 3, K.z1 - 3);
  }
}
