// Level 2's church as the player sees it (three.js), for lab.js: Dr Quench's wedding. Pews full of monsters in their Sunday best, an
// aisle, an arch of flowers, the reactor for a rose window, and the bride, 7 m of her. Where everything is: level2.js BRIDE. The rules:
// bride.js. The wedding itself, her end and the launch are timed in bridecut.js, and everybody in them is put where they go here.

import * as THREE from 'three';
import { BRIDE as K, GLASS, GULP, PAD, UP, WARD, inBelly, inFrom } from './level2.js';
import { Bits, costumeButton } from './office.js';
import { CastFigure, castModel } from './cast.js';
import { worldBox } from './scenery.js';
import { trimmings } from './weddingbar.js';
import { ACTS, GUESTS, MOVES, rayAt, slamAt } from './bride.js';
import { Belly } from './belly.js';
import { BITE, END, LAUNCH, SHOW, herIn, passes } from './bridecut.js';
import { BREAKER, INTERN, PEER, PSYCHO, RAT, ROBOT } from './horde.js';
import { looking } from './ward.js';
import { Rocket } from './rocket.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const PINKS = ['#e88aa4', '#f0b8c6', '#f4efe6', '#c8324e'];
let seed = 3;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => v * v * (3 - 2 * v);
const [X0, X1] = [WARD.x[0][0], WARD.x[1][1]];
const WORN = 3.85; // times the size it is in your hand, on her finger: as big as goes on without touching the ones beside it
const LINKS = 9; // pieces of each cord
const CABLES = 16; // one for each of you, as many as there can be
const FIELD = 9; // field lines between the ring and whatever it's got hold of
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _p = new THREE.Quaternion();
const _m = new THREE.Matrix4();
const YUP = V(0, 1, 0);

// Who's sat where: [kind, m in, z, yaw, in the half she comes through, what they've got on (level2.js COSTUMES), how high up]
const SEATS = [];
{
  const other = [PSYCHO, RAT, INTERN, BREAKER, INTERN, PEER, INTERN];
  let n = 0;
  for (const s of [0, 1]) K.rows.forEach((z, r) => {
    for (const [half, us] of [[0, [1.9, 3.4, 4.9]], [1, [6.9, 8.4, 9.9]]]) us.forEach((u, k) => {
      n++;
      if ((n + r) % 5 === 4) return; // (nobody)
      const kind = (n * 7 + r * 3) % 3 ? INTERN : other[(n * 5 + r) % 7];
      SEATS.push({ kind, x: inFrom(s, u), y: UP + (kind === RAT ? 0.6 : kind === INTERN || kind === PSYCHO ? 0.34 : 0), z: z - (kind === RAT || kind === INTERN || kind === PSYCHO ? 0.05 : 0.85), half, fit: kind === INTERN ? [1, 2, 4, 8, 16, 0][(n * 3 + k) % 6] : 0, t: (n * 0.37) % 2, n });
    });
  });
  // the witnesses, either side of the altar; and somebody on the organ
  for (const e of [-1, 1]) SEATS.push({ kind: PEER, x: GLASS + e * 3.6, y: UP, z: K.altar - 0.4, yaw: Math.PI + e * 0.5, half: 2, fit: 0, t: e, n: 90 + e });
  SEATS.push({ kind: ROBOT, x: GLASS + 8.6, y: UP, z: K.z0 + 2.2, yaw: 0, half: 3, fit: 0, t: 0, n: 95 }, { kind: ROBOT, x: X0 + 1.6, y: UP, z: -262.8, yaw: Math.PI - 1.2, half: 0, fit: 0, t: 0.7, n: 96 });
}

export class Church {
  constructor(lab) {
    this.lab = lab;
    this.game = lab.game;
    this.root = new THREE.Group();
    lab.root.add(this.root);
    this.paint = this.game.lambert({ vertexColors: true, side: THREE.DoubleSide });
    seed = 3;
    this.build();
    this.buildPews();
    this.buildHer();
    this.buildCords();
    this.buildRing();
    this.buildWall();
    this.belly = new Belly(this);
    this.rocket = new Rocket(this);
    this.root.visible = false;
  }

  slab(name, x0, x1, y0, y1, z0, z1, s = 2.4, to = this.root) {
    const m = new THREE.Mesh(worldBox({ x: x0, y: y0, z: z0 }, { x: x1, y: y1, z: z1 }, s), this.lab.mat(name));
    to.add(m);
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
    for (const [a, c] of [[X0, GLASS - K.apse], [GLASS + K.apse, X1]]) this.slab('tiles', a, c, UP, UP + 2.6, K.z0 - 0.2, K.z0), this.slab('slab', a, c, UP + 2.6, top, K.z0 - 0.2, K.z0, 4);
    this.slab('slab', GLASS - K.apse, GLASS + K.apse, UP + 10.4, top, K.z0 - 0.2, K.z0, 4);
    for (const [a, c] of [[X0, K.in.x - K.in.w], [K.in.x + K.in.w, X1]]) this.slab('tiles', a, c, UP, UP + 3.1, K.z1, K.z1 + 0.2), this.slab('slab', a, c, UP + 3.1, top, K.z1, K.z1 + 0.2, 4);
    this.slab('slab', K.in.x - K.in.w, K.in.x + K.in.w, UP + K.in.h, top, K.z1, K.z1 + 0.2, 4);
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
    const [cx, z] = [GLASS, K.z0 + 0.1];
    for (const s of [-1, 1]) for (let k = 0; k < 7; k++) {
      const [x, h] = [cx + s * (5.2 + k * 0.72), 7.6 - Math.abs(k - 2.2) * 0.7];
      if (x < X0 + 0.4 || x > X1 - 0.4) continue;
      b.add(new THREE.CylinderGeometry(0.27, 0.27, h, 8).translate(x, UP + 1.6 + h / 2, z + 0.25), k % 2 ? '#a89a6a' : '#b8a874').add(new THREE.ConeGeometry(0.27, 0.8, 8).rotateX(Math.PI).translate(x, UP + 1.3, z + 0.25), '#8a7d52').box(x - 0.13, x + 0.13, UP + 2.1, UP + 2.4, z + 0.5, z + 0.54, '#17130e');
    }

    // over it all: paper bells, strings of bulbs, and chandeliers made out of whatever hangs
    for (const cz of [-243.3, -251, -259.4, -268.3]) {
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

    // the altar: a cloth, candles, and roses by the armful
    for (const s of [-1, 1]) T.flowers(GLASS + s * 5.4, UP, K.altar - 0.8, 6);
    // the great doors: a frame of flowers, as high as she needs
    const D = K.in;
    for (const e of [-1, 1]) b.box(D.x + e * (D.w + 0.2) - 0.22, D.x + e * (D.w + 0.2) + 0.22, UP, UP + D.h, K.z1 - 0.12, K.z1 + 0.3, '#6a4a34');
    b.box(D.x - D.w - 0.42, D.x + D.w + 0.42, UP + D.h, UP + D.h + 0.4, K.z1 - 0.12, K.z1 + 0.3, '#6a4a34');
    for (let k = 0; k < 110; k++) {
      const t = k / 109;
      const [x, y] = t < 0.38 ? [D.x - D.w - 0.2, UP + (D.h * t) / 0.38] : t > 0.62 ? [D.x + D.w + 0.2, UP + (D.h * (1 - t)) / 0.38] : [D.x - D.w - 0.2 + ((2 * D.w + 0.4) * (t - 0.38)) / 0.24, UP + D.h + 0.2];
      b.add(new THREE.OctahedronGeometry(0.13 + 0.12 * rnd(), 0).translate(x + (rnd() - 0.5) * 0.4, y + (rnd() - 0.5) * 0.3, K.z1 - 0.2 - rnd() * 0.15), k % 6 === 5 ? '#4d6a35' : PINKS[k % 4]);
    }
    // the punch station: a table with a cloth, a bowl as big as a sink, and a pipe down into it from all six buttons
    const S = K.stand;
    const [f, fl] = [new Bits(), new Bits()];
    const [tw, td] = [1.15, 0.5];
    f.box(S.x - tw, S.x + tw, UP + 0.84, UP + 0.9, S.z - td, S.z + td, '#f7f1e6');
    for (let k = 0; k < 12; k++) for (const e of [-1, 1]) f.box(S.x - tw + (k * tw) / 6, S.x - tw + ((k + 1) * tw) / 6, UP + 0.02, UP + 0.86, S.z + e * td - 0.02 - 0.03 * (k % 2), S.z + e * td + 0.02 + 0.03 * (k % 2), k % 2 ? '#efe6d8' : '#f7f1e6');
    for (const e of [-1, 1]) f.box(S.x + e * tw - 0.03, S.x + e * tw + 0.03, UP + 0.02, UP + 0.86, S.z - td, S.z + td, '#efe6d8');
    const TF = trimmings(f, new Bits());
    for (const e of [-1, 0, 1]) TF.bow(S.x + e * 0.8, UP + 0.72, S.z - td - 0.07, 0.24, Math.PI);
    TF.flowers(S.x - 0.92, UP + 0.9, S.z + 0.2, 1.1), TF.flowers(S.x + 0.92, UP + 0.9, S.z + 0.2, 1.1);
    f.add(new THREE.CylinderGeometry(0.2, 0.27, 0.1, 10).translate(S.x, UP + 0.95, S.z), '#dfe9ea').add(new THREE.CylinderGeometry(0.5, 0.2, 0.32, 12, 1, true).translate(S.x, UP + 1.14, S.z), '#dfe9ea').add(new THREE.TorusGeometry(0.5, 0.035, 5, 18).rotateX(Math.PI / 2).translate(S.x, UP + 1.3, S.z), '#ffffff');
    f.bar(V(S.x + 0.1, UP + 1.15, S.z), V(S.x + 0.62, UP + 1.62, S.z - 0.1), 0.025, '#c9ced0');
    fl.add(new THREE.CircleGeometry(0.46, 14).rotateX(-Math.PI / 2).translate(S.x, UP + 1.25, S.z), '#8fdc2e');
    for (const e of [-1, 1]) for (let k = 0; k < 6; k++) {
      const [x, z, y] = [S.x + e * (0.66 + 0.15 * (k % 3)), S.z - 0.32 + 0.17 * (k > 2 ? 1 : 0), UP + 0.9];
      f.add(new THREE.CylinderGeometry(0.055, 0.04, 0.12, 7, 1, true).translate(x, y + 0.06, z), '#dfe9ea');
      if (k % 2) fl.add(new THREE.CircleGeometry(0.05, 7).rotateX(-Math.PI / 2).translate(x, y + 0.09, z), '#8fdc2e');
    }
    f.add(new THREE.CylinderGeometry(0.42, 0.2, 0.6, 10).translate(S.x, UP + 3.3, S.z), '#8a8f90');
    for (const o of K.buttons) f.bar(V(o.x, UP + 3.1, K.z1 - 0.12), V(o.x, UP + 3.85, K.z1 - 0.16), 0.06, '#7a8a5a');
    for (const s of [-1, 1]) f.bar(V(S.x + s * (K.in.w + 0.7), UP + 3.85, K.z1 - 0.16), V(S.x + s * 11.2, UP + 3.85, K.z1 - 0.16), 0.08, '#7a8a5a').bar(V(S.x + s * (K.in.w + 0.7), UP + 3.85, K.z1 - 0.16), V(S.x + s * 0.2, UP + 3.6, S.z), 0.08, '#7a8a5a');

    this.font = new THREE.Group();
    this.font.add(f.mesh(this.paint), fl.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })));
    this.root.add(this.font);

    // the aisle, in lengths, and petals all over
    const run = (x0, x1, z0, z1) => {
      const [nx, nz] = [Math.ceil(x1 - x0), Math.ceil(z1 - z0)];
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) flat.add(new THREE.PlaneGeometry((x1 - x0) / nx, (z1 - z0) / nz).rotateX(-Math.PI / 2).translate(x0 + ((i + 0.5) * (x1 - x0)) / nx, UP + 0.03, z0 + ((j + 0.5) * (z1 - z0)) / nz), '#7d1822');
    };
    run(12.2, 14.8, K.altar + 0.6, -242.3);
    run(12.2, 14.8, -240.3, -236.5);
    for (let k = 0; k < 520; k++) {
      const [x, pz] = k % 2 ? [GLASS + (rnd() - 0.5) * 5, K.z1 - 1 - rnd() * 40] : [X0 + 0.5 + rnd() * 27, K.z1 - 1 - rnd() * 46];
      flat.add(new THREE.PlaneGeometry(0.12, 0.09).rotateX(-Math.PI / 2).rotateY(rnd() * 6).translate(x, UP + 0.05 + rnd() * 0.01, pz), PINKS[k % 4]);
    }
    this.inParts(b);
    this.root.add(flat.mesh(this.game.lambert({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })));
    this.root.add(lit.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })));

    // a button for each kind of guest, with their picture over it
    const load = new THREE.TextureLoader();
    this.buttons = K.buttons.map((o, n) => {
      const made = costumeButton(this.lab, o, 0.05);
      const map = load.load(`images/guests/${n}.png`);
      map.colorSpace = THREE.SRGBColorSpace;
      map.magFilter = map.minFilter = THREE.NearestFilter;
      map.generateMipmaps = false;
      for (const c of made.g.children.slice(3)) made.g.remove(c); // (not a costume)
      const pic = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.24), new THREE.MeshBasicMaterial({ map, fog: false }));
      pic.position.set(0, 2.36, 0.075);
      made.g.scale.set(1.25, 1.25, 1);
      made.g.add(pic);
      this.root.add(made.g);
      return { fit: o.fit, pic, ...made };
    });
    // (where she's about to hit)
    this.mark = new THREE.Mesh(new THREE.CircleGeometry(K.slam.r, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff2a2a, transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide }));
    this.fan = new THREE.Mesh(new THREE.CircleGeometry(K.sweep.r, 20, Math.PI + 0.1, Math.PI - 0.2).rotateX(-Math.PI / 2), this.mark.material);
    // (and where it has to come from: green on the floor, behind her)
    this.root.add(this.mark, this.fan);
    // the doors themselves
    this.leaves = [-1, 1].map((e) => {
      const g = new THREE.Group();
      const m = new THREE.Mesh(worldBox({ x: e < 0 ? 0 : -D.w, y: 0, z: -0.08 }, { x: e < 0 ? D.w : 0, y: D.h, z: 0.08 }, 2), this.lab.mat('steel'));
      const h = new Bits();
      const x = e * -1.3;
      for (const s of [-1, 1]) h.add(T.heart(0.8).rotateY(s < 0 ? Math.PI : 0).translate(x, 4.6, s * 0.1), '#c8324e');
      for (const y of [1.2, 3.4, 6.2, 7.9]) h.box(Math.min(0, x * 2), Math.max(0, x * 2), y - 0.09, y + 0.09, -0.12, 0.12, '#5a4636');
      g.add(m, h.mesh(this.paint));
      g.position.set(D.x + e * D.w, UP, K.z1 + 0.08);
      this.root.add(g);
      return { g, e };
    });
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

  // The pews. The halves by the aisle are loose, and go when she does
  buildPews() {
    const pew = (b, x0, x1, z) => {
      b.box(x0, x1, UP + 0.44, UP + 0.52, z - 0.38, z + 0.2, '#7a4a2c').box(x0, x1, UP + 0.5, UP + K.pew.h, z + 0.22, z + 0.32, '#6a3d24').box(x0, x1, UP + K.pew.h - 0.06, UP + K.pew.h + 0.03, z + 0.18, z + 0.38, '#8a5a36');
      for (const x of [x0, x1]) b.box(x - 0.06, x + 0.06, UP, UP + K.pew.h, z - 0.42, z + 0.36, '#5a3320').box(x - 0.09, x + 0.09, UP + K.pew.h, UP + K.pew.h + 0.1, z - 0.1, z + 0.38, '#8a5a36');
    };
    const still = new Bits();
    const T = trimmings(still, new Bits());
    this.pews = [];
    for (const s of [0, 1]) for (const z of K.rows) {
      const [a, c] = K.outer.map((u) => inFrom(s, u)).sort((p, q) => p - q);
      pew(still, a, c, z);
      T.bow(s ? a - 0.08 : c + 0.08, UP + 0.95, z, 0.34, s ? -Math.PI / 2 : Math.PI / 2);
      const [e, f] = K.inner.map((u) => inFrom(s, u)).sort((p, q) => p - q);
      const [mx, b] = [(e + f) / 2, new Bits()];
      const TT = trimmings(b, new Bits());
      pew(b, e, f, z);
      TT.bow(s ? e - 0.1 : f + 0.1, UP + 1, z, 0.44, s ? -Math.PI / 2 : Math.PI / 2);
      TT.flowers(s ? e : f, UP + 1.2, z + 0.1, 1.7);
      const m = b.mesh(this.paint);
      m.geometry.translate(-mx, -UP - 0.5, -z);
      this.root.add(m);
      this.pews.push({ m, x: mx, z, side: s ? 1 : -1, when: passes(z), spin: [2 + 4 * rnd(), (rnd() - 0.5) * 5, (s ? -1 : 1) * (3 + 3 * rnd())], out: 2.4 + 2.6 * rnd(), on: 1 + 5 * rnd(), high: 4 + 2.4 * rnd() });
    }
    this.root.add(still.mesh(this.paint));
  }
  // Something she's knocked flying, s after: [how far up, how far along (0 to 1)]
  flight(o, s) {
    const long = o.high / 4.9; // (up and down again, at 9.8)
    return [Math.max(0, o.high * s - 4.9 * s * s), Math.min(1, s / long)];
  }

  // Her, what's on her, and him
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
      this.bone = (name) => this.her.root.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(name));
      this.her.root.updateMatrixWorld(true);
      // her face, made up. It splits along the stitches as she roars
      this.her.root.traverse((o) => {
        if (!o.isMesh || !o.isSkinnedMesh) return;
        for (const m of [o.material].flat()) if (/glow/.test(m.name)) this.eyes = o;
        else if (m.map) this.skin = m;
      });
      if (this.skin) {
        const im = this.skin.map.image;
        const c = Object.assign(document.createElement('canvas'), { width: 1024, height: 1024 });
        const g = c.getContext('2d');
        g.imageSmoothingEnabled = false;
        g.drawImage(im, 0, 0, 1024, 1024);
        const t = this.skin.map.clone();
        t.source = new THREE.Source(c); // (its own: setting .image would paint over the one it's a copy of)
        t.needsUpdate = true;
        this.bare = this.skin.map;
        this.made = { t, g, im, how: -1 };
        const face = Object.assign(new Image(), { src: 'models/level-2/BrideFace.png' });
        face.onload = () => ((this.made.face = face), (this.made.how = -1));
      }
    }
    const thing = (id) => {
      const a = castModel(id);
      if (!a) return null;
      const f = new CastFigure(a, glow(0.6));
      const clip = a.clips.get('Glow');
      if (clip) f.mixer.clipAction(clip).play();
      return f;
    };
    // (one on her finger, one in his hand and loose after that; the power supply, in her and out)
    this.worn = thing('magnet');
    this.ring = thing('magnet');
    this.heart = thing('supply');
    this.supply = thing('supply');
    if (this.her) {
      const [ring, heart] = [this.bone('RingSocket'), this.bone('HeartSocket')];
      if (this.worn && ring) ring.add(this.worn.root), this.worn.root.scale.setScalar(WORN), this.worn.root.rotation.set(Math.PI / 2, 0, 0);
      if (this.heart && heart) {
        heart.add(this.heart.root);
        this.heart.root.scale.setScalar(3);
        this.heart.root.quaternion.copy(heart.getWorldQuaternion(new THREE.Quaternion()).invert());
        this.aura = this.heart.root.getObjectByName('Aura');
      }
    }
    for (const f of [this.ring, this.supply]) if (f) this.root.add(f.root);
    this.beam = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 5, 10, 1, true).translate(0, 2.5, 0), new THREE.MeshBasicMaterial({ color: 0xb060ff, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }));
    this.root.add(this.beam);
    const him = castModel('quench');
    if (him) {
      // (whatever of him's gone past the back of her mouth isn't there any more)
      this.throat = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1e5);
      this.game.renderer.localClippingEnabled = true;
      this.him = new CastFigure(him, (o) => Object.assign(glow(0.42)(o), { clippingPlanes: [this.throat] }));
      this.root.add(this.him.root);
    }
  }
  // k: how much of the make-up's still on (1 all of it)
  makeUp(k) {
    const M = this.made;
    if (!M) return;
    if (this.eyes) this.eyes.visible = k < 0.4;
    const how = Math.ceil(k * 8);
    if (how === M.how) return;
    M.how = how;
    this.skin.map = this.skin.emissiveMap = how && M.face ? M.t : this.bare;
    this.skin.needsUpdate = true;
    if (!how || !M.face) return;
    M.g.drawImage(M.im, 0, 0, 1024, 1024);
    // (in strips, coming away from the middle)
    for (let i = 0; i < 32; i++) {
      const gone = (Math.abs(i - 15.5) / 16) * 0.5 + 0.5 * Math.abs(Math.sin(i * 7.3));
      if (how < 8 && gone > how / 8) continue;
      M.g.drawImage(M.face, i * 8, 0, 8, 288, i * 8, 0, 8, 288);
    }
    M.t.needsUpdate = true;
  }

  // The way into her: a ring as big as a door, a bit off the floor in front of her, and the only thing in here that colour. And the ray
  buildRing() {
    const R = K.ring;
    const shine = (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, fog: false, side: THREE.DoubleSide, depthWrite: opacity === 1, blending: opacity < 1 ? THREE.AdditiveBlending : THREE.NormalBlending });
    this.hoop = new THREE.Group();
    this.hoop.position.set(R.x, R.y, R.z);
    this.rim = new THREE.Mesh(new THREE.TorusGeometry(R.r, 0.13, 7, 26), shine(0xd04cff));
    this.halo = new THREE.Mesh(new THREE.TorusGeometry(R.r, 0.42, 6, 26), shine(0x8a1cff, 0.45));
    // what's inside it: it goes round, and in, and down
    const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
    const g = c.getContext('2d');
    const px = g.createImageData(64, 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const [u, v] = [(x - 31.5) / 32, (y - 31.5) / 32];
      const d = Math.hypot(u, v);
      const w = Math.sin(Math.atan2(v, u) * 3 + 9 * Math.log(d + 0.05));
      const k = Math.max(0, w > 0.35 ? d : w > -0.2 ? d * 0.55 : d * 0.2);
      px.data.set([60 + 170 * k, 8 + 70 * k * k, 90 + 165 * k, 255].map(Math.round), (y * 64 + x) * 4);
    }
    g.putImageData(px, 0, 0);
    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    map.magFilter = map.minFilter = THREE.NearestFilter;
    map.generateMipmaps = false;
    this.swirl = [0, 1].map((n) => new THREE.Mesh(new THREE.CircleGeometry(R.r, 26), new THREE.MeshBasicMaterial({ map, fog: false, side: THREE.DoubleSide, transparent: n > 0, opacity: n ? 0.5 : 1, depthWrite: !n })));
    this.swirl[1].position.z = 0.09;
    this.hoop.add(this.rim, this.halo, ...this.swirl);
    // (sparks off the rim)
    this.sparks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.05, 1), shine(0xf0c8ff), 14);
    this.sparks.frustumCulled = false;
    this.hoop.add(this.sparks);
    this.ray = new THREE.Group();
    const long = K.z1 - K.z0;
    // (plasma: it boils)
    const f = Object.assign(document.createElement('canvas'), { width: 64, height: 32 }).getContext('2d');
    const fx = f.createImageData(64, 32);
    for (let y = 0; y < 32; y++) for (let x = 0; x < 64; x++) {
      const [u, v] = [(x / 64) * Math.PI * 2, (y / 32) * Math.PI * 2];
      const w = Math.sin(u * 3 + 2 * Math.sin(v)) + Math.sin(v * 2 + 1.7 * Math.sin(u * 2)) + 0.6 * Math.sin(u * 7 - v * 3);
      fx.data.set(w > 1.3 ? [255, 236, 255, 255] : w > 0.3 ? [232, 120, 255, 255] : w > -0.7 ? [168, 44, 240, 255] : [92, 14, 170, 255], (y * 64 + x) * 4);
    }
    f.putImageData(fx, 0, 0);
    this.boil = new THREE.CanvasTexture(f.canvas);
    this.boil.colorSpace = THREE.SRGBColorSpace;
    this.boil.magFilter = this.boil.minFilter = THREE.NearestFilter;
    this.boil.generateMipmaps = false;
    this.boil.wrapS = this.boil.wrapT = THREE.RepeatWrapping;
    this.boil.repeat.set(4, 1);
    this.sheet = new THREE.Mesh(new THREE.BoxGeometry(K.ray.wide, 11, long - 1), shine(0xa030ff, 0.4));
    this.core = new THREE.Mesh(new THREE.BoxGeometry(0.4, 11, long - 1), new THREE.MeshBasicMaterial({ map: this.boil, fog: false }));
    for (const m of [this.sheet, this.core]) m.position.set(0, UP + 5.5, (K.z0 + K.z1) / 2);
    this.bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1, 8), shine(0xf4d8ff));
    this.ray.add(this.sheet, this.core);
    this.root.add(this.hoop, this.ray, this.bolt);
  }
  ringUp(br, act, T, time) {
    const on = act === 'ring';
    const shut = act === 'belly' && br.u ? clamp(1 - T / 0.35) : 0; // (it snaps to behind them)
    const k = on ? soft(clamp(T / 0.6)) : shut;
    this.hoop.visible = k > 0.01;
    if (this.hoop.visible) {
      const full = on ? br.k : 1;
      const late = on && full > 0.86 && time % 0.16 < 0.08;
      this.hoop.scale.setScalar(k * (1 + 0.035 * Math.sin(time * (6 + 20 * full))));
      this.rim.material.color.set(late ? 0xffffff : 0xd04cff);
      this.halo.material.opacity = 0.35 + 0.4 * full;
      this.halo.scale.setScalar(1 + 0.12 * full + 0.05 * Math.sin(time * 13));
      this.swirl.forEach((m, n) => (m.rotation.z = time * (n ? -4.5 : 2.5) * (1 + full)));
      for (let n = 0; n < 14; n++) {
        const s = Math.floor(time * 14 + n * 0.37);
        const a = ((s * 137 + n * 53) % 360) * 0.01745;
        const r = K.ring.r + 0.1 + 0.45 * full * ((s * 31 + n * 7) % 10) / 10;
        _q.setFromUnitVectors(_c.set(0, 0, 1), _b.set(Math.cos(a + 0.9), Math.sin(a + 0.9), 0));
        this.sparks.setMatrixAt(n, _m.compose(_a.set(Math.cos(a) * r, Math.sin(a) * r, 0.05), _q, _c.set(1, 1, 0.25 + 0.5 * full)));
      }
      this.sparks.instanceMatrix.needsUpdate = true;
    }
    // the ray: a thin line where it's going to start, and then all of it, all the way across
    this.ray.visible = this.bolt.visible = act === 'ray' && T < K.ray.aim + K.ray.over + 0.25;
    if (!this.ray.visible) return;
    const x = rayAt(T) ?? X0 + 0.4;
    const fired = T >= K.ray.aim;
    this.ray.position.x = x;
    this.ray.position.y = this.ray.position.z = 0;
    this.sheet.visible = fired;
    this.core.scale.x = fired ? 1 + 0.4 * Math.sin(time * 40) : 0.12;
    this.boil.offset.set(time * 1.7, time * 0.9);
    this.core.material.color.set(fired || time % 0.2 < 0.1 ? 0xffffff : 0xc850ff);
    const from = this.bone?.('RingSocket')?.getWorldPosition(V(0, 0, 0)) ?? V(GLASS, UP + 6, K.home.z);
    const to = V(x, UP + 3, K.home.z + 4);
    this.bolt.position.lerpVectors(from, to, 0.5);
    this.bolt.quaternion.setFromUnitVectors(YUP, _c.copy(to).sub(from).normalize());
    this.bolt.scale.set(fired ? 1 : 0.15, from.distanceTo(to), fired ? 1 : 0.15);
  }

  // The power cords: out of the roof, into her back
  buildCords() {
    const many = (geo, color, n, basic = true) => {
      const m = new THREE.InstancedMesh(geo, basic ? new THREE.MeshBasicMaterial({ color }) : this.game.lambert({ color }), n);
      m.frustumCulled = false;
      m.count = 0;
      this.root.add(m);
      return m;
    };
    this.links = many(new THREE.CylinderGeometry(0.13, 0.13, 1, 6), 0x3a2a34, LINKS * CABLES, false);
    this.beads = many(new THREE.IcosahedronGeometry(0.21, 0), 0xffb84a, CABLES * 5);
    this.plugs = many(new THREE.TorusGeometry(0.27, 0.1, 6, 12), 0xffb84a, CABLES);
    this.field = many(new THREE.OctahedronGeometry(0.075, 0), 0xc890ff, FIELD * 16);
    this.gantry = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.2, 6, 18).rotateX(Math.PI / 2), this.game.lambert({ color: 0x5c5a60 }));
    this.root.add(this.gantry);
    this.gone = []; // when each came off
  }

  // The wall behind the altar: the window, the arch, the altar, and what they turn into
  buildWall() {
    this.apse = new THREE.Group();
    this.root.add(this.apse);
    const [w, wl] = [new Bits(), new Bits()];
    const T = trimmings(w, wl);
    this.slab('tiles', GLASS - K.apse, GLASS + K.apse, UP, UP + 2.6, K.z0 - 0.2, K.z0, 2.4, this.apse);
    this.slab('slab', GLASS - K.apse, GLASS + K.apse, UP + 2.6, UP + 10.4, K.z0 - 0.2, K.z0, 4, this.apse);
    // the reactor, for a rose window: a great round door in the end wall, lit from behind, and organ pipes that are its pipes
    const [cx, cy, z] = [GLASS, UP + 6.4, K.z0 + 0.1];
    w.add(new THREE.TorusGeometry(3.9, 0.36, 6, 28).translate(cx, cy, z), '#5c5a60').add(new THREE.TorusGeometry(1.35, 0.2, 5, 18).translate(cx, cy, z), '#5c5a60');
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      w.bar(V(cx + 1.35 * Math.cos(a), cy + 1.35 * Math.sin(a), z), V(cx + 3.8 * Math.cos(a), cy + 3.8 * Math.sin(a), z), 0.09, '#4a484e');
      wl.add(new THREE.RingGeometry(1.4, 3.7, 3, 1, a + 0.05, Math.PI / 6 - 0.1).translate(cx, cy, z - 0.06), ['#d8486a', '#e8a030', '#8a3a9a', '#e8c868'][k % 4]);
      w.add(new THREE.CylinderGeometry(0.12, 0.12, 0.2, 6).rotateX(Math.PI / 2).translate(cx + 3.9 * Math.cos(a + 0.26), cy + 3.9 * Math.sin(a + 0.26), z + 0.3), '#8a8790');
    }
    wl.add(T.heart(1.15).translate(cx, cy, z - 0.02), '#ffdf9a');
    for (let k = 0; k < 170; k++) {
      const a = (k / 169) * Math.PI;
      w.add(new THREE.OctahedronGeometry(0.16 + 0.16 * rnd(), 0).translate(GLASS - 4.6 * Math.cos(a) + (rnd() - 0.5) * 0.5, UP + 8.8 * Math.sin(a) ** 0.6 + (rnd() - 0.5) * 0.4, K.z0 + 1.1 + rnd() * 0.4), k % 6 === 5 ? '#4d6a35' : rnd() < 0.1 ? '#8a6a45' : PINKS[k % 4]);
    }
    const az = K.altar - 1;
    w.box(GLASS - 1.6, GLASS + 1.6, UP, UP + 1.04, az - 0.4, az + 0.4, '#e9e2d4').box(GLASS - 1.7, GLASS + 1.7, UP + 1.04, UP + 1.1, az - 0.46, az + 0.46, '#f0eadf').box(GLASS - 0.4, GLASS + 0.4, UP + 0.2, UP + 1.1, az + 0.4, az + 0.43, '#a3202c');
    for (const x of [-1.3, -0.95, 0.95, 1.3]) T.candle(GLASS + x, UP + 1.1, az);
    this.apse.add(w.mesh(this.paint), wl.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })));
    this.rubble = Array.from({ length: 46 }, (_, n) => {
      const g = new THREE.BoxGeometry(0.5 + 1.3 * rnd(), 0.4 + 1.1 * rnd(), 0.4 + 0.5 * rnd());
      const m = new THREE.Mesh(g, this.game.lambert({ color: n % 5 ? [0x6d655c, 0x7d756a, 0x5c5650][n % 3] : [0xd8486a, 0xe8a030][n % 2] }));
      m.userData = { x: GLASS + (n % 2 ? 1 : -1) * (3.4 + 0.8 * rnd()), y: UP + rnd() * 9, vx: (n % 2 ? 1 : -1) * 1.6 * rnd(), vz: -1 - 3 * rnd(), vy: 1 + 3 * rnd(), a: rnd() * 6, s: 2 + 5 * rnd() };
      m.visible = false;
      this.root.add(m);
      return m;
    });
    const puff = (color, o) => new THREE.MeshBasicMaterial({ map: this.lab.puff, color, transparent: true, opacity: o, depthWrite: false });
    this.dust = Array.from({ length: 34 }, (_, n) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), puff(n % 2 ? 0xd8cfc4 : 0xb8b0a8, 0.5));
      m.visible = false;
      this.root.add(m);
      return m;
    });
  }

  event(e) {
    const t = this.game.time;
    if (e.k === 'cableoff') this.gone[e.n] = t;
    if (e.k === 'press' || (e.k === 'chemboom' && e.why === 'bad')) this.pressed = t;
  }

  // Which clip she's in, and how far (s). loop: round and round
  pose(clip, t, loop = false) {
    const f = this.her;
    const a = f.a.clips.get(clip);
    if (!a) return;
    if (this.clip !== clip) {
      f.mixer.stopAllAction();
      this.action = f.mixer.clipAction(a);
      this.action.reset().play();
      this.clip = clip;
    }
    this.action.time = loop ? t % a.duration : Math.max(0, Math.min(a.duration - 1e-3, t));
    f.mixer.update(0);
  }

  update(d, time, dt, eye, gateOn) {
    this.dt = dt;
    const br = d.br;
    const act = br ? ACTS[br.a] : null;
    this.root.visible = eye.z < K.z1 + 6 || Boolean(act);
    if (!this.root.visible) return;
    // (a clock of its own, kept near the host's: snapshots come in steps)
    if (act !== this.act) (this.act = act), (this.T = br?.t ?? 0);
    else if (br) this.T = Math.abs(this.T + dt - br.t) > 0.35 ? br.t : this.T + dt;
    const T = this.T;
    const show = act === 'show' ? T : act ? 99 : -1; // s into the wedding (over; or not begun)
    const inside = act === 'belly' && inBelly(this.game.obs ? eye : this.game.pos);
    this.riding = act === 'belly' && !this.game.obs && br.u === this.game.net.myId && T < GULP;
    this.belly.update(inside || this.riding || (act === 'belly' && inBelly(eye)), this.riding, T, time, dt, this.game.hud?.speaker === 'Dr Quench');
    this.guests(br, show, time);
    this.fly(show);
    this.font.visible = act !== 'show'; // (she'd only trip over it)
    const wide = act === 'show' ? Math.max(clamp((T - 0.05) / 1.1) * (1 - clamp((T - 7) / 1)), clamp((T - SHOW.doors) / 1)) * (1 - clamp((T - SHOW.end + 1.5) / 1)) : 0;
    for (const { g, e } of this.leaves) g.rotation.y = e * 1.75 * soft(wide);
    if (this.her) this.herself(br, act, T, time, dt);
    this.himself(act === 'show' ? T : -1, time, dt);
    for (const f of [this.worn, this.ring, this.heart, this.supply]) f?.mixer.update(dt);
    this.root.updateMatrixWorld();
    this.things(br, act, T, time);
    this.cords(d, act, T, time);
    this.pull(d, br, act, T, time);
    this.ringUp(br, act, T, time);
    this.wall(act, T);
    // the buttons
    const at = act === 'belly' && !this.game.obs ? looking({ ...this.game.pos, yaw: this.game.yaw }, K.buttons) : 0;
    this.buttons.forEach((o) => {
      const on = act === 'belly' && Boolean(br.l & o.fit);
      o.red.color.set(on ? 0x9dff3a : at === o.fit ? 0xff4a52 : act === 'belly' ? 0xa3202c : 0x4a2226);
      o.cap.position.z = on ? 0.16 : 0.22;
      o.pic.material.color.setScalar(on ? 1.25 : act === 'belly' ? 0.95 : 0.55);
    });
    // where she's about to land one; and, with it in your hands or about to be, where it has to come from
    const b = br?.b;
    const move = b && ['hurt', 'belly', 'ready', 'held', 'fly'].includes(act) ? MOVES[b[3]] : '';
    this.mark.visible = move === 'slam' && b[4] < 0.87;
    this.fan.visible = move === 'sweep' && b[4] < 0.8;
    if (this.mark.visible) {
      const [x, z] = slamAt({ x: b[0], z: b[1], yaw: b[2] });
      this.mark.position.set(x, UP + 0.07, z);
    }
    if (this.fan.visible) this.fan.position.set(b[0], UP + 0.07, b[1]), (this.fan.rotation.y = b[2]);
    this.rocket.update(act, T, time, eye);
    this.outside = (eye.z < K.z0 - 0.5 && act !== 'belly') || ['loot', 'go', 'launch'].includes(act) || (act === 'fall' && T > END.wall);
  }

  herself(br, act, T, time, dt) {
    const r = this.her.root;
    const b = br?.b ?? [K.home.x, K.home.z, 0, 0, 0];
    r.visible = act !== null && !(act === 'show' && T < SHOW.doors) && act !== 'launch';
    if (!r.visible) return;
    this.makeUp(act === 'show' ? 1 - clamp((T - SHOW.roar - 0.35) / 0.55) : 0);
    if (act === 'show') {
      const [z, clip, t] = herIn(T);
      r.position.set(GLASS, UP, z);
      r.rotation.y = T < SHOW.hand ? Math.PI : Math.PI * (1 - soft(clamp((T - SHOW.hand) / 0.9)));
      return this.pose(clip, t, clip === 'Idle' || clip === 'Run');
    }
    const lerp = 1 - Math.exp(-14 * dt);
    if (act === 'fall' || act === 'loot' || act === 'go') {
      const t = act === 'fall' ? T : 99;
      const [x, z, yaw] = b;
      const k = soft(clamp((t - END.walk) / (END.there - END.walk)));
      // (a bit to one side, and she falls that way: there's a way out past her)
      const to = Math.PI + 0.42;
      r.position.set(x + (GLASS - 2.3 - x) * k, UP, z + (K.altar - 1.6 - z) * k);
      const turn = Math.atan2(Math.sin(to - yaw), Math.cos(to - yaw));
      r.rotation.y = yaw + turn * soft(clamp((t - END.turn + 0.6) / 1.3));
      if (t < END.turn - 0.4) this.pose('Death', Math.min(1.3, t * 0.75));
      else if (t < END.fall) this.pose('Walk', t * 0.8, true);
      else this.pose('Death', 1.15 + (t - END.fall));
      return;
    }
    r.position.lerp(_a.set(b[0], UP, b[1]), r.position.distanceTo(_a) > 5 ? 1 : lerp);
    r.rotation.y += Math.atan2(Math.sin(b[2] - r.rotation.y), Math.cos(b[2] - r.rotation.y)) * lerp;
    const move = MOVES[b[3]];
    if (act === 'open') return this.pose('Open', time, true);
    // (the ring up in her hand, humming)
    if (act === 'ray') return this.pose('RingSlam', T < K.ray.aim ? 0.3 + 0.3 * (T / K.ray.aim) : 0.6);
    if (move === 'feed') return this.pose('Feed', 0.26 + 0.05 * Math.sin(time * 5));
    if (move === 'sweep') return this.pose('Sweep', b[4]);
    if (move === 'slam') return b[4] > 1.45 ? this.pose('Stuck', b[4], true) : this.pose('RingSlam', b[4]);
    if (move === 'hit') return this.pose('Hit', b[4] * 0.42);
    this.pose({ walk: 'Walk', drag: 'Drag' }[move] ?? 'Idle', time, true);
  }

  // Dr Quench. T: s into the wedding, or he's been eaten
  himself(T, time, dt) {
    const f = this.him;
    if (!f) return;
    f.root.visible = T >= 0 && T < SHOW.gone;
    if (!f.root.visible) return;
    const clip = T < SHOW.ring ? 'Welcome' : T < SHOW.up ? 'Show' : T < SHOW.run + 1.4 ? 'Welcome' : T < SHOW.held ? 'Despair' : T < SHOW.lift + 0.2 ? 'Struggle' : 'Swallowed';
    if (this.hisClip !== clip) {
      f.mixer.stopAllAction();
      f.mixer.clipAction(f.a.clips.get(clip)).reset().play();
      this.hisClip = clip;
    }
    f.mixer.update(dt);
    const [r, s] = [f.root, T - SHOW.held];
    this.throat.constant = 1e5;
    if (s < 0) return r.position.set(GLASS, UP, K.altar), r.rotation.set(0, 0, 0), r.scale.setScalar(1);
    // in her fist, round the middle
    const h = this.bone('Hand.R');
    if (!h) return;
    h.getWorldPosition(_a);
    this.bone('FingersB.R').getWorldPosition(_b);
    _a.lerp(_b, 0.55);
    r.scale.setScalar(1.15);
    r.rotation.set(0, Math.PI, 0.25 * Math.sin(time * 9));
    r.position.set(_a.x, _a.y - 1.05 * 1.15, _a.z);
    const up = soft(clamp((T - SHOW.lift) / (SHOW.lips - SHOW.lift)));
    if (!up) return;
    // and then along the way into her mouth, head first, on his back, as far as he's got
    const m = this.bone('Mouth');
    m.updateWorldMatrix(true, false);
    const out = _c.setFromMatrixColumn(m.matrixWorld, 1).normalize();
    let n = 0;
    while (n < BITE.length - 2 && T >= BITE[n + 1][0]) n++;
    const [[t0, d0], [t1, d1]] = [BITE[n], BITE[n + 1]];
    const far = d0 + (d1 - d0) * soft(clamp((T - t0) / (t1 - t0)));
    m.getWorldPosition(_a);
    this.throat.setFromNormalAndCoplanarPoint(out, _b.copy(_a).addScaledVector(out, 0.04));
    if (up < 1) this.throat.constant = 1e5;
    // (his up's down her throat; his face to the ceiling, and a bit this way)
    const y = out.clone().negate();
    const z = V(-0.5, 1, 0).addScaledVector(y, -V(-0.5, 1, 0).dot(y)).normalize();
    _q.setFromRotationMatrix(_m.makeBasis(y.clone().cross(z), y, z));
    r.quaternion.slerp(_q, up);
    r.scale.setScalar(1.15 - 0.2 * up);
    _b.copy(_a).addScaledVector(out, 0.545 + far + 0.012 * Math.sin(time * 31));
    r.position.lerp(_b, up);
  }

  // The magnet, and her power supply
  things(br, act, T, time) {
    const show = act === 'show';
    const [ring, worn, heart, supply] = [this.ring?.root, this.worn?.root, this.heart?.root, this.supply?.root];
    if (!ring || !worn || !heart || !supply) return;
    worn.visible = act !== null && (show ? T >= SHOW.on : !['loot', 'go', 'launch'].includes(act));
    // (it dies when the power supply comes out)
    const alive = !(act === 'fall' && T > END.field);
    worn.traverse((o) => o.name === 'Field' && (o.visible = alive));
    ring.visible = (show && T < SHOW.on) || act === 'loot';
    this.beam.visible = act === 'loot';
    if (ring.visible && !show) ring.position.set(K.loot[0], UP + 0.9 + 0.12 * Math.sin(time * 2), K.loot[1]), ring.scale.setScalar(5), ring.rotation.set(0, time, 0), this.beam.position.set(K.loot[0], UP, K.loot[1]);
    else if (ring.visible) {
      const hand = this.him?.root.getObjectByName(THREE.PropertyBinding.sanitizeNodeName('Hand.R'));
      if (T < SHOW.float && hand) {
        hand.getWorldPosition(_a);
        ring.position.copy(_a).add(_b.set(0.01, 0.13, 0.05));
        ring.scale.setScalar(1.5);
        ring.rotation.set(0.25, 0.7 * Math.sin(time * 1.3), 0);
        this.dropped = ring.position.clone();
      } else {
        // up out of his hand, all by itself, and it waits for her; round to the end of her finger, square on to it; and down it, to where it goes
        const from = this.dropped ?? _a.set(GLASS, UP + 4, K.altar + 1);
        const socket = this.bone('RingSocket');
        const at = (name) => this.bone(name).getWorldPosition(V(0, 0, 0));
        const [end, tip, knuckle] = [at('RingSocket'), at('RingTip'), at('RingB.R')];
        const axis = tip.clone().sub(knuckle).normalize();
        const before = tip.clone().addScaledVector(axis, 0.55);
        const wait = V(GLASS - 1.6, UP + 5.5, K.altar + 8.6);
        const [a, b, c] = [soft(clamp((T - SHOW.float) / (SHOW.hand + 0.3 - SHOW.float))), soft(clamp((T - SHOW.hand - 0.5) / (SHOW.tip - SHOW.hand - 0.5))), clamp((T - SHOW.tip) / (SHOW.on - SHOW.tip))];
        ring.position.lerpVectors(from, wait, a);
        ring.position.y += 1.2 * Math.sin(Math.PI * a) + 0.06 * Math.sin(time * 2.2) * (1 - b);
        ring.position.lerp(before, b);
        // (the way it goes on: which way its hole faces, all the way down, is the way the finger does there)
        socket.getWorldQuaternion(_q);
        const down = axis.clone();
        if (c > 0) {
          const legs = [before, tip, knuckle, end];
          const long = legs.slice(1).map((p, n) => p.distanceTo(legs[n]));
          let left = c ** 1.3 * long.reduce((p, q) => p + q);
          let n = 0;
          while (n < 2 && left > long[n]) left -= long[n++];
          ring.position.lerpVectors(legs[n], legs[n + 1], Math.min(1, left / long[n]));
          const last = V(0, 1, 0).applyQuaternion(_q);
          const turn = n === 2 ? 1 : n === 1 ? soft(clamp((left / long[1] - 0.6) / 0.4)) * 0.6 : 0;
          down.lerp(last, turn).normalize();
        }
        _p.setFromUnitVectors(V(0, 1, 0).applyQuaternion(_q), down);
        _q.premultiply(_p).multiply(_p.setFromAxisAngle(V(1, 0, 0), Math.PI / 2));
        ring.rotation.set(0.25 + a * 0.6 + 0.2 * Math.sin(time * 1.3), time * 1.2, 0.2 * Math.sin(time));
        ring.quaternion.slerp(_q, b);
        ring.scale.setScalar(1.5 + (WORN - 1.5) * a);
      }
    }
    const open = act === 'open' || (act === 'fall' && T < 0.35);
    heart.visible = act !== null && act !== 'launch' && !(['fall', 'loot', 'go'].includes(act)) && !(show && T < SHOW.back);
    if (this.aura) this.aura.visible = open;
    if (act === 'open') heart.position.set(0, 0, 0).add(_c.set(0, 0.12 * Math.sin(time * 17) * (br.p ?? 0), 0));
    // (out it comes, in somebody's arms)
    supply.visible = act === 'fall' && T < 2.6;
    if (supply.visible) {
      const b = br.b;
      const k = soft(clamp(T / 0.8));
      supply.position.set(b[0] + Math.sin(b[2]) * (1.4 + 2.6 * k), UP + 2.7 - 1.6 * k, b[1] + Math.cos(b[2]) * (1.4 + 2.6 * k));
      supply.scale.setScalar(3 - 0.8 * k);
    }
  }

  cords(d, act, T, time) {
    const many = Math.min(CABLES, act === 'show' ? 4 : d.cm?.n ?? 4);
    const left = many - (d.cm?.p ?? 0);
    const rows = Math.ceil(many / 2);
    const thin = Math.max(0.55, Math.min(1, 1.25 - many * 0.055));
    const on = act !== null && (act === 'show' ? T >= SHOW.cords - 0.5 : ['hurt', 'ring', 'ray', 'belly', 'ready', 'held', 'fly', 'open'].includes(act));
    this.gantry.visible = on;
    this.links.visible = this.beads.visible = this.plugs.visible = on;
    if (!on || !this.her) return;
    const ready = ['held', 'fly'].includes(act) && d.br.hd >= d.br.hn; // (it's charged: this is where it goes)
    const chest = this.bone('Chest');
    const top = K.top - 0.5;
    this.gantry.position.set(this.her.root.position.x, top, this.her.root.position.z);
    const slam = act === 'show' ? clamp((T - SHOW.cords + 0.5) / 0.5) ** 3 : 1; // (they come down out of the roof, and in)
    let [n, m, p] = [0, 0, 0];
    for (let i = 0; i < many; i++) {
      const off = i < many - left;
      const since = off ? time - (this.gone[i] ?? -9) : 0;
      if (off && since > 2.2) continue;
      // her back, either side of her spine (y up, -z behind her, in her own rest pose)
      const back = _a.set((i % 2 ? 1 : -1) * (0.34 + 0.2 * ((i >> 1) % 2)), 5.4 - Math.min(0.75, 2.2 / rows) * (i >> 1), -0.78);
      const inv = (this.chestInv ??= chest ? this.her.a.skeleton.boneInverses[this.her.a.skeleton.bones.findIndex((q) => q.name === chest.name)] : null);
      const end = back.clone().applyMatrix4(inv).applyMatrix4(chest.matrixWorld);
      const from = V(this.gantry.position.x + Math.cos((i * 6.283) / many + 0.8) * 1.7, top, this.gantry.position.z + Math.sin((i * 6.283) / many + 0.8) * 1.7);
      if (slam < 1) end.lerpVectors(_b.set(from.x, top - 1.5, from.z), end, slam);
      if (off) end.add(_b.set(Math.sin(since * 4 + i) * 2 * Math.min(1, since), 1.4 * Math.min(1, since * 2) + 3 * Math.max(0, since - 1), -1.2 * since));
      const at = (t) => V(from.x + (end.x - from.x) * t, from.y + (end.y - from.y) * t, from.z + (end.z - from.z) * t).add(_b.set(Math.sin(t * 9 + time * 2 + i) * 0.16 * Math.sin(Math.PI * t), 0, Math.cos(t * 7 + time * 1.7 + i) * 0.16 * Math.sin(Math.PI * t)));
      for (let j = 0; j < LINKS; j++) {
        const [u, v] = [at(j / LINKS), at((j + 1) / LINKS)];
        const long = u.distanceTo(v);
        _q.setFromUnitVectors(YUP, _c.copy(v).sub(u).normalize());
        this.links.setMatrixAt(n++, _m.compose(u.lerp(v, 0.5), _q, _c.set(thin, long * 1.06, thin)));
      }
      if (off || slam < 1) continue;
      _q.setFromUnitVectors(V(0, 0, 1), _c.copy(end).sub(at(0.9)).normalize());
      const big = thin * (ready ? 1.35 + 0.25 * Math.sin(time * 10) : 1);
      this.plugs.setMatrixAt(p++, _m.compose(end, _q, _c.setScalar(big)));
      for (let j = 0; j < 5; j++) this.beads.setMatrixAt(m++, _m.makeScale(1, 1, 1).setPosition(at((time * 0.6 + j / 5) % 1)));
    }
    this.links.count = n;
    this.beads.count = m;
    this.plugs.count = p;
    for (const o of [this.links, this.beads, this.plugs]) o.instanceMatrix.needsUpdate = true;
    this.plugs.material.color.set(ready && Math.sin(time * 10) > 0 ? 0xd8ff7a : 0xffb84a);
  }

  // What the ring's got hold of: violet lines from it to the drink, or to everything
  pull(d, br, act, T, time) {
    const ring = this.bone?.('RingSocket');
    let to = [];
    if (ring) ring.getWorldPosition(_a);
    const at = d.cm?.at;
    if (act === 'ring') {
      _a.set(K.ring.x, K.ring.y, K.ring.z);
      to = Array.from({ length: 5 }, (_, k) => V(GLASS + [-8, -4.5, 0, 4.5, 8][k], UP + 0.8 + (k % 2) * 2.5, -252.3 - (k % 2) * 4));
    } else if (act === 'fly' && at) to = [V(at[0], at[1] + 0.2, at[2])];
    else if (act === 'show' && T > SHOW.on && T < SHOW.point) to = Array.from({ length: 5 }, (_, k) => V(GLASS + 7 * Math.sin(k * 1.26 + 1), UP + 2 + 3 * (k % 2), this.her.root.position.z + 6 * Math.cos(k * 1.26 + 1)));
    let n = 0;
    const each = Math.floor(FIELD / Math.max(1, to.length)) || 1;
    to.forEach((e, q) => {
      for (let l = 0; l < each; l++) {
        const a = (l / each) * Math.PI * 2 + q + time * 0.7;
        const bow = 0.35 + 0.16 * _a.distanceTo(e) * (0.4 + 0.6 * ((l * 0.37) % 1));
        for (let j = 0; j < 16; j++) {
          const t = 1 - ((time * 0.9 + j / 16 + l * 0.13) % 1); // (in towards the ring)
          const w = Math.sin(Math.PI * t) * bow;
          _b.lerpVectors(_a, e, t);
          // (not all over your own screen, when it's you it's got)
          const s = (0.6 + 0.9 * (1 - t)) * clamp((_b.distanceTo(this.game.camera.position) - 1.6) / 4);
          this.field.setMatrixAt(n++, _m.makeScale(s, s, s).setPosition(_b.x + Math.cos(a) * w, _b.y + Math.sin(a) * w * 0.8 + 0.1, _b.z + Math.cos(a + 1) * w * 0.4));
        }
      }
    });
    this.field.count = n;
    this.field.visible = n > 0;
    this.field.instanceMatrix.needsUpdate = true;
  }

  // The pews she comes through
  fly(show) {
    for (const o of this.pews) {
      const s = show - o.when;
      const [y, k] = s > 0 ? this.flight(o, s) : [0, 0];
      o.m.position.set(o.x + o.side * o.out * k, UP + 0.5 + y + (k >= 1 ? -0.2 : 0), o.z - o.on * k);
      const a = k >= 1 ? 1 : k;
      o.m.rotation.set(o.spin[0] * a, o.spin[1] * a, o.spin[2] * a);
      o.m.scale.setScalar(k >= 1 ? 0.8 : 1);
    }
  }

  // Everybody else who came: sat facing the front, turning round when they should, and in bits when she's been by
  guests(br, show, time) {
    const out = (this.game.extras = []);
    if (!br || show < 0) return;
    const act = ACTS[br.a];
    if (act === 'launch' || act === 'go') return;
    const face = (T) => (show > 90 ? 0 : clamp((T - SHOW.turn) / 0.7) * (1 - clamp((T - SHOW.him - 1.5) / 0.8)) + clamp((T - SHOW.up) / 0.7) * (1 - clamp((T - SHOW.grab + 0.8) / 0.8)));
    for (const o of SEATS) {
      const sat = o.kind === INTERN || o.kind === PSYCHO;
      const e = { kind: o.kind, x: o.x, y: o.y, z: o.z, yaw: o.yaw ?? 0, clip: 'idle', t: time + o.t, fit: o.fit, lean: 0, roll: 0 };
      if (o.half === 2 && show > SHOW.grab) continue; // (that's quite enough witnessing)
      if (o.half === 3 && act !== 'show') continue;
      if (o.half === 1) {
        if (show > SHOW.end) continue;
        const s = show - passes(o.z) - (o.n % 3) * 0.05;
        if (s > 0) {
          const f = { high: 4.5 + (o.n % 4) };
          const [y, k] = this.flight(f, s);
          const side = o.x < GLASS ? -1 : 1;
          Object.assign(e, { x: o.x + side * (2 + (o.n % 3)) * k, y: UP + y + 0.15, z: o.z - (2 + (o.n % 5)) * k, yaw: o.n + 5 * k, lean: -1.5 * k, roll: 3 * k * side, clip: o.kind === INTERN && k < 1 ? 'crawl' : 'idle', t: s * 3 });
          out.push(e);
          continue;
        }
      }
      if (sat) {
        const f = face(show);
        const late = (o.n % 5) * 0.12;
        if (f > 0) Object.assign(e, { clip: 'look', t: clamp(f * 1.6 - late) * 0.95, loop: false });
        else e.clip = 'sit';
      } else e.yaw += face(show) * Math.PI;
      out.push(e);
    }
    // whatever isn't holding on: up out of the pews, over everybody, and into the ring, one after another
    if (act !== 'ring') return;
    const every = 1.15;
    for (let k = 0; k < 3; k++) {
      const s = this.T - 0.9 - k * every;
      if (s < 0) continue;
      const lap = Math.floor(s / (3 * every));
      const u = (s % (3 * every)) / 1.9;
      if (u > 1) continue;
      const g = (k + lap * 3) * 5 % 6;
      const seat = SEATS.filter((o) => o.half === 0 && o.x < GLASS === (k % 2 === 0))[(k * 5 + lap * 7 + 2) % 12];
      const h = u * u;
      out.push({ kind: GUESTS[g], yaw: s * 7 + k, clip: g < 2 ? 'crawl' : 'idle', t: time * 2.5, fit: 0, lean: s * 3, roll: s * 2, size: (g === 2 ? 1.6 : 1) * (1 - 0.75 * h * h), glow: 0.4, x: seat.x + (K.ring.x - seat.x) * h, y: UP + 1 + (K.ring.y - UP - 1.4) * h + 2.6 * Math.sin(Math.PI * u), z: seat.z + (K.ring.z - seat.z) * h });
    }
  }

  wall(act, T) {
    const s = act === 'fall' ? T - END.wall : ['loot', 'go', 'launch'].includes(act) ? 99 : -1;
    this.apse.visible = s < 0;
    this.rubble.forEach((m) => {
      const o = m.userData;
      m.visible = s >= 0 && act !== 'launch';
      if (!m.visible) return;
      const land = (o.vy + Math.sqrt(o.vy * o.vy + 2 * 14 * (o.y - UP - 0.2))) / 14;
      const t = Math.min(s, land);
      m.position.set(o.x + o.vx * t, Math.max(UP + 0.2, o.y + o.vy * t - 7 * t * t), K.z0 + o.vz * t);
      m.rotation.set(o.a + o.s * t, o.a * 2, o.s * t * 0.7);
    });
    this.dust.forEach((m, n) => {
      const t = s - (n % 6) * 0.12;
      m.visible = t > 0 && t < 2.6;
      if (!m.visible) return;
      const k = t / 2.6;
      m.position.set(GLASS + 9 * ((n * 0.618) % 1) - 4.5, UP + 0.8 + 7 * ((n * 0.414) % 1) + 1.5 * k, K.z0 + 2 - (n % 3) * 2 + 3 * k);
      m.scale.setScalar(2 + 4.5 * Math.sqrt(k));
      m.material.opacity = 0.55 * (1 - k);
      m.quaternion.copy(this.game.camera.quaternion);
    });
  }

  // Candlelight down the nave, the reactor behind the altar, and whatever the concoction's doing
  light(L, d, time) {
    const put = (l, color, power, far, x, y, z) => {
      l.color.set(color);
      l.intensity = power;
      l.distance = far;
      l.position.set(x, y, z);
    };
    const eye = this.game.camera.position;
    const [act, T] = [this.act, this.T];
    if (inBelly(eye)) return this.belly.light(put, L, eye, time);
    const show = act === 'show';
    const near = [-241.3, -250.3, -259.3, -268.3, -277.3].sort((a, b) => Math.abs(a - eye.z) - Math.abs(b - eye.z));
    if (eye.z < K.z0 - 1) {
      put(L[0], 0xbfd2ff, 900, 70, GLASS - 7, UP + 15, -302.3);
      put(L[1], 0xffe2b0, 60, 40, GLASS + 6, UP + 8, -314.3);
      put(L[2], 0xfff0d0, 26, 12, GLASS, UP + 2.4, PAD.z);
    } else {
      put(L[0], 0xffd9a4, 50, 22, 6.4, UP + 5, near[0]);
      if (this.outside) put(L[0], 0xbfd2ff, 900, 70, GLASS - 7, UP + 15, -302.3); // (the rocket, through the hole)
      put(L[1], 0xffd9a4, 50, 22, 20.6, UP + 5, near[0]);
      put(L[2], 0xffc8a0, 46, 22, GLASS, UP + 5, near[1]);
      // (the wedding: everybody in the pews wants seeing)
      if (show) put(L[0], 0xffd9a4, 90, 26, 6.4, UP + 4.4, -251.3), put(L[1], 0xffd9a4, 90, 26, 20.6, UP + 4.4, -251.3);
    }
    put(L[3], 0xff9a5a, 64 + 12 * Math.sin(time * 2.1), 26, GLASS, UP + 6.4, K.z0 + 3.4);
    // on whoever it's about: him; her face, soft and pink; and then the rest of her, from underneath
    if (show && T < SHOW.doors) put(L[4], 0xffe8cc, 9, 9, GLASS - 0.9, UP + 2.4, K.altar + 1.9);
    else if (show && T < SHOW.back) put(L[4], 0xffd8cc, 7, 8, GLASS - 1.3, UP + 6.3, K.z1 - 4.6);
    else {
      const p = this.her?.root.position ?? _a.set(K.home.x, UP, K.home.z);
      // (feeding: you want to see what)
      if (act === 'ring') put(L[4], 0xc23cff, 60 + 90 * (d.br?.k ?? 0) + 14 * Math.sin(time * 17), 24, K.ring.x, K.ring.y + 0.6, K.ring.z + 1.6);
      else if (act === 'ray') put(L[4], 0xd070ff, T > K.ray.aim ? 420 : 40, 40, rayAt(T) ?? 1, UP + 4, -259);
      else
      put(L[4], show && T < SHOW.on ? 0xffb8a0 : 0xc89aff, show ? (T > SHOW.run && T < SHOW.grab ? 9 : 26) : 30 + 6 * Math.sin(time * 3), 16, p.x, UP + (show ? 1.2 : 3), p.z + (show && T < SHOW.hand ? -4 : 5));
    }
    put(L[5], 0xfff0d8, 24, 13, eye.x < GLASS ? GLASS - 8 : GLASS + 8, UP + 3.4, K.z1 - 3);
    const at = d.cm?.at;
    const full = d.br?.hn ? d.br.hd / d.br.hn : 0; // (the more it's charged, the more it shines)
    if (at) put(L[6], full >= 1 ? 0xe8ffb0 : 0x9dff3a, 8 + 34 * full + (d.cm.a === 2 ? 14 * (1 - d.cm.f / 8) * (0.5 + 0.5 * Math.sin(time * (6 + 22 * (1 - d.cm.f / 8)))) : 0), 9 + 5 * full, at[0], at[1] + 0.5, at[2]);
    else if (act === 'launch' && T > LAUNCH.light) put(L[6], 0xffa040, 260 + 60 * Math.sin(time * 40), 60, PAD.x, UP + 3, PAD.z + 6);
    else if (act === 'open') put(L[6], 0xffb030, 30 + 10 * Math.sin(time * 6), 12, this.her.root.position.x + Math.sin(this.her.root.rotation.y) * 2.4, UP + 2.6, this.her.root.position.z + Math.cos(this.her.root.rotation.y) * 2.4);
    else put(L[6], 0x9dff6a, 8, 7, K.stand.x, UP + 1.6, K.stand.z - 1);
  }
}
