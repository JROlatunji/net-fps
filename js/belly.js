// Inside the bride (three.js), for church.js: down her throat, past Dr Quench's signs, and into his waiting room. Where the room is:
// level2.js BELLY. The rules: bride.js. The ride down's only for whoever's been eaten; everybody else is still out in the church.

import * as THREE from 'three';
import { BELLY as B, GULP, UP } from './level2.js';
import { Bits } from './office.js';
import { CastFigure, castModel } from './cast.js';
import { Gullet } from './gullet.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => v * v * (3 - 2 * v);
let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const DROP = 0.8; // s of the ride that's falling into the room out of the ceiling
const FAR = [B.x, UP + 60, -420]; // where her throat's kept: nobody ever sees it from outside
// What it says on the way down, a set for each of you (the Groom's idea, Dec 25). There's time for about four words each
export const SIGNS = [
  ['YOU LOOK\nATTRACTIVE', 'MIND THE\nGAUSS', 'RESISTANCE\nIS ZERO', 'DR QUENCH\nOUTSTANDING IN HIS FIELD', 'YOU’RE STUCK\nWITH US NOW'],
  ['OPPOSITES\nWELCOME', 'WHAT THE\nFLUX?', 'PLEASE STAY\nPOSITIVE', 'MY FIELD\nIS MEDICINE', 'COIL AGAIN\nSOON'],
  ['SHE FELT\nA PULL', 'TESLA\nFRIEND', 'NO REPELLING\nTHE STAFF', 'ALL POLES\nARE WELCOME', 'SHE’S VERY\nATTACHED TO YOU'],
];

export const canvas = (w, h, draw) => {
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.LinearFilter;
  t.generateMipmaps = false;
  return t;
};
// Words as big as they'll go, over as many lines as there are
export const words = (g, text, x, y, w, h, color, font = 'Rajdhani, system-ui, sans-serif') => {
  const lines = text.split('\n');
  g.fillStyle = color;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  lines.forEach((l, n) => {
    let s = Math.min(h / lines.length, 200);
    do g.font = `bold ${s}px ${font}`; while (g.measureText(l).width > w && (s -= 2) > 8);
    g.fillText(l, x, y + (n - (lines.length - 1) / 2) * (h / lines.length));
  });
};

export class Belly {
  constructor(church) {
    this.game = church.game;
    this.paint = church.paint;
    this.root = new THREE.Group();
    this.down = new THREE.Group();
    church.root.add(this.root, this.down);
    this.meat = this.game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x3a0812 });
    this.buildRoom();
    this.buildThroat();
    this.ways = new Gullet(this); // (in and out of it)
    this.root.visible = this.down.visible = false;
  }

  // --- The waiting room ---
  buildRoom() {
    const [b, lit, flesh] = [new Bits(), new Bits(), new Bits()];
    const [x0, x1, z0, z1] = [B.x - B.w, B.x + B.w, B.z - B.d, B.z + B.d];
    // the walls: her, folded and shiny, bulging in between the ribs. (u along, v up; and which way's in)
    const reds = ['#a8323e', '#b8434a', '#8f2636', '#c4555a'].map((c) => new THREE.Color(c));
    const skin = (nu, nv, at) => {
      const p = (i, j) => at(i / nu, j / nv);
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
        const g = new THREE.BufferGeometry();
        const q = [p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j), p(i + 1, j + 1), p(i, j + 1)];
        g.setAttribute('position', new THREE.Float32BufferAttribute(q.flatMap((v) => v.toArray()), 3));
        const c = reds[2].clone().lerp(reds[3], 0.5 + 0.5 * Math.sin(q[0].x * 1.1 + q[0].y * 1.7 + 2 * Math.sin(q[0].z * 0.8)));
        flesh.add(g, c.multiplyScalar(0.94 + 0.12 * rnd()));
      }
    };
    const fold = (u, v) => 0.13 + 0.13 * Math.sin(u * 5.1 + Math.sin(v * 2.3)) + 0.09 * Math.sin(v * 4.7 + u * 1.7);
    const long = [z1 - z0, x1 - x0];
    for (const e of [-1, 1]) {
      skin(16, 7, (u, v) => V(B.x + e * (B.w - fold(u * long[0], v * B.h) * Math.sin(Math.PI * Math.min(1, 0.12 + v))), UP + v * B.h, z0 + u * long[0]));
      skin(18, 7, (u, v) => V(x0 + u * long[1], UP + v * B.h, B.z + e * (B.d - fold(u * long[1] + 9, v * B.h) * Math.sin(Math.PI * Math.min(1, 0.12 + v)))));
    }
    skin(18, 16, (u, v) => V(x0 + u * long[1], UP + B.h - 0.1 - 0.35 * Math.sin(Math.PI * u) * 0 - fold(u * 9, v * 12) * 1.4 * (Math.hypot(u - 0.5, (B.z - B.d + v * long[0] - B.gullet[1]) / 14) > 0.09 ? 1 : 0.2), z0 + v * long[0]));
    // ribs, round the side walls and over
    for (const e of [-1, 1]) for (let k = 0; k < 5; k++) {
      const z = z0 + 1.3 + k * 2.55;
      const pts = Array.from({ length: 13 }, (_, n) => {
        const t = n / 12;
        return V(B.x + e * (B.w - 0.22 - (B.w - 0.7) * clamp((t - 0.35) / 0.65) ** 1.5), UP + 0.1 + (B.h - 0.75) * Math.sin(Math.min(1, t / 0.75) * Math.PI / 2), z + 0.12 * Math.sin(n));
      });
      for (let n = 0; n < 12; n++) b.bar(pts[n], pts[n + 1], 0.14 - 0.06 * (n / 12), '#e6dcc4');
    }
    // the floor: surgery lino, and what's coming up through it
    const tiles = new Bits();
    for (let i = 0; i < 18; i++) for (let j = 0; j < 16; j++) {
      const [w, d] = [long[1] / 18, long[0] / 16];
      if (Math.hypot(i - 3, j - 12) < 2.2 || Math.hypot(i - 15, j - 4) < 1.8) continue;
      tiles.add(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2).translate(x0 + (i + 0.5) * w, UP + 0.015, z0 + (j + 0.5) * d), (i + j) % 2 ? '#d8d2bc' : '#8fae9c');
    }
    flesh.add(new THREE.PlaneGeometry(long[1], long[0]).rotateX(-Math.PI / 2).translate(B.x, UP - 0.05, B.z), '#8f2636');
    for (const [i, j, r] of [[3, 12, 1.05], [15, 4, 0.85], [2, 13, 0.6]]) lit.add(new THREE.CircleGeometry(r, 9).rotateX(-Math.PI / 2).translate(x0 + (i + 0.5) * (long[1] / 18), UP + 0.06, z0 + (j + 0.5) * (long[0] / 16)), '#86d62e');

    // the chairs, in rows down either side, bolted together, the way they are; and somebody's been here a while
    const chair = (x, z, turn, color) => {
      const at = (g) => g.rotateY(turn).translate(x, UP, z);
      b.add(at(new THREE.BoxGeometry(0.5, 0.06, 0.46).translate(0, 0.46, 0)), color).add(at(new THREE.BoxGeometry(0.5, 0.48, 0.05).rotateX(-0.12).translate(0, 0.78, -0.25)), color);
      for (const e of [-0.2, 0.2]) b.add(at(new THREE.BoxGeometry(0.04, 0.45, 0.4).translate(e, 0.22, 0)), '#5c6166');
    };
    const row = (side, z, n) => {
      for (let k = 0; k < n; k++) chair(B.x + side * (B.w - 0.75), z + k * 0.58, -side * Math.PI / 2, k % 3 === 1 ? '#2f7f86' : '#d9762b');
    };
    row(-1, B.z - 2.6, 5);
    row(1, B.z - 1.4, 6);
    this.bones(b, B.x + (B.w - 0.75), B.z - 1.4 + 0.58 * 2, -Math.PI / 2);
    // magazines, a plant that's not well, and the water cooler
    const [tx, tz] = [B.x - B.w + 0.8, B.z + 1.1];
    b.box(tx - 0.4, tx + 0.4, UP + 0.4, UP + 0.45, tz - 0.45, tz + 0.45, '#8a5a36').box(tx - 0.3, tx + 0.3, UP, UP + 0.4, tz - 0.05, tz + 0.05, '#6a3d24');
    ['#e8c23a', '#c8324e', '#4a7fc4', '#f4efe6'].forEach((c, k) => b.add(new THREE.BoxGeometry(0.24, 0.03, 0.32).rotateY(k * 1.3).translate(tx - 0.12 + 0.09 * k, UP + 0.47 + 0.03 * k, tz + 0.2 * Math.sin(k * 2.1)), c));
    const [px, pz] = [B.x + B.w - 0.8, B.z + B.d - 0.9];
    b.add(new THREE.CylinderGeometry(0.28, 0.2, 0.45, 8).translate(px, UP + 0.22, pz), '#b0603a');
    for (let k = 0; k < 9; k++) b.add(new THREE.ConeGeometry(0.07, 0.95, 4).translate(0, 0.5, 0).rotateZ(0.5 + 0.5 * rnd()).rotateY(k * 0.7).translate(px, UP + 0.4, pz), k % 3 ? '#6a7a3a' : '#8a7a3a');
    const [cx, cz] = [B.x - B.w + 0.75, B.z - B.d + 0.9];
    b.box(cx - 0.2, cx + 0.2, UP, UP + 0.95, cz - 0.2, cz + 0.2, '#dfe3e0').box(cx + 0.2, cx + 0.26, UP + 0.72, UP + 0.8, cz - 0.04, cz + 0.04, '#c8324e');
    lit.add(new THREE.CylinderGeometry(0.19, 0.19, 0.5, 9).translate(cx, UP + 1.22, cz), '#9dff3a');

    // reception
    const [dx, dz] = B.desk;
    b.box(dx - 1.6, dx + 1.6, UP, UP + 1.02, dz - 0.35, dz + 0.35, '#7a4a2c').box(dx - 1.7, dx + 1.7, UP + 1.02, UP + 1.1, dz - 0.42, dz + 0.42, '#c9a06a').box(dx - 1.45, dx + 1.45, UP + 0.16, UP + 0.86, dz + 0.35, dz + 0.38, '#8a5a36');
    b.add(new THREE.SphereGeometry(0.09, 8, 5, 0, 7, 0, 1.6).translate(dx + 0.7, UP + 1.1, dz + 0.2), '#e0b23a').box(dx - 1.3, dx - 0.95, UP + 1.1, UP + 1.24, dz - 0.15, dz + 0.3, '#f4efe6');
    const basic = (map) => new THREE.MeshBasicMaterial({ map, fog: false });
    const board = (w, h, map, x, y, z, turn = 0, to = this.root) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), basic(map));
      m.position.set(x, y, z);
      m.rotation.y = turn;
      to.add(m);
      return m;
    };
    board(1.7, 0.42, canvas(340, 84, (g, w, h) => ((g.fillStyle = '#e9dfc6'), g.fillRect(0, 0, w, h), words(g, 'RECEPTION', w / 2, h / 2 + 3, w - 30, h, '#5a2130'))), dx, UP + 0.52, dz + 0.42);
    // the board over his head, and the ticket machine: it's going to be a while
    b.box(dx - 1.65, dx + 1.65, UP + 2.85, UP + 3.85, dz - 0.72, dz - 0.5, '#26222a');
    board(3.1, 0.84, canvas(372, 100, (g, w, h) => {
      g.fillStyle = '#16070a';
      g.fillRect(0, 0, w, h);
      words(g, 'NOW DIGESTING', w * 0.38, h / 2 + 3, w * 0.66, h * 0.72, '#ff5a3a');
      words(g, '3', w * 0.87, h / 2 + 5, w * 0.2, h * 1.05, '#ffd23a');
    }), dx, UP + 3.35, dz - 0.46);
    const [mx, mz] = [dx + 2.75, dz + 0.4];
    b.box(mx - 0.05, mx + 0.05, UP, UP + 1.2, mz - 0.05, mz + 0.05, '#5c6166').box(mx - 0.24, mx + 0.24, UP + 1.15, UP + 1.75, mz - 0.14, mz + 0.14, '#c8324e');
    board(0.42, 0.42, canvas(96, 96, (g, w, h) => ((g.fillStyle = '#f4efe6'), g.fillRect(0, 0, w, h), words(g, 'YOU ARE\n94', w / 2, h / 2 + 2, w - 10, h - 6, '#1c1418'))), mx, UP + 1.46, mz + 0.18);
    this.root.add(b.mesh(this.paint), tiles.mesh(this.paint), flesh.mesh(this.meat), lit.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })));
    const him = castModel('quench');
    if (him) {
      this.him = new CastFigure(him, (o) => this.game.lambert(o));
      this.him.root.position.set(dx - 0.1, UP + 0.42, dz - 0.85);
      this.root.add(this.him.root);
    }
  }
  // Number 2, sat there with a magazine
  bones(b, x, z, turn) {
    const C = '#ece4d0';
    const at = (g) => b.add(g.rotateY(turn).translate(x, UP, z), C);
    at(new THREE.IcosahedronGeometry(0.15, 1).scale(0.9, 1.05, 1).translate(0, 1.36, 0.02));
    at(new THREE.BoxGeometry(0.15, 0.08, 0.14).translate(0, 1.21, 0.07));
    at(new THREE.BoxGeometry(0.05, 0.6, 0.05).translate(0, 0.84, -0.1));
    for (let k = 0; k < 4; k++) at(new THREE.TorusGeometry(0.17 - 0.015 * k, 0.018, 4, 10).rotateX(Math.PI / 2).translate(0, 1.06 - 0.1 * k, -0.02));
    at(new THREE.BoxGeometry(0.3, 0.12, 0.16).translate(0, 0.55, -0.05));
    for (const e of [-1, 1]) {
      at(new THREE.BoxGeometry(0.05, 0.05, 0.46).translate(e * 0.11, 0.54, 0.2));
      at(new THREE.BoxGeometry(0.05, 0.5, 0.05).translate(e * 0.11, 0.27, 0.43));
      at(new THREE.BoxGeometry(0.06, 0.05, 0.2).translate(e * 0.11, 0.03, 0.5));
      at(new THREE.BoxGeometry(0.04, 0.32, 0.04).rotateX(-0.3).translate(e * 0.22, 0.95, 0.03));
      at(new THREE.BoxGeometry(0.04, 0.04, 0.32).translate(e * 0.17, 0.82, 0.22));
    }
    for (const e of [-1, 1]) b.add(new THREE.BoxGeometry(0.06, 0.06, 0.02).translate(e * 0.055, 1.38, 0.155).rotateY(turn).translate(x, UP, z), '#1c1418').add(new THREE.BoxGeometry(0.2, 0.28, 0.01).rotateY(e * 0.35).rotateX(-0.5).translate(e * 0.09, 0.93, 0.38).rotateY(turn).translate(x, UP, z), '#c8324e');
  }

  // --- Her throat ---
  buildThroat() {
    const [X, Y, Z] = FAR;
    this.path = new THREE.CatmullRomCurve3([[0, 3, 9], [0, 1.4, 1], [0, 0, -7], [2.6, -2.4, -16], [1, -6, -25], [-3, -9, -34], [-1.4, -13, -43], [1.4, -18, -51], [0.6, -24, -58]].map(([x, y, z]) => V(X + x, Y + y, Z + z)));
    const [N, M, R] = [96, 16, 2.7];
    const frames = this.path.computeFrenetFrames(N, false);
    const reds = ['#a22a3a', '#c24a54', '#8a2034', '#d8656a'].map((c) => new THREE.Color(c));
    const p = [];
    const c = [];
    const ring = Array.from({ length: N + 1 }, (_, i) => {
      const at = this.path.getPointAt(i / N);
      return Array.from({ length: M }, (_, j) => {
        const a = (j / M) * Math.PI * 2;
        const r = R * (1 + 0.1 * Math.sin(i * 1.55) + 0.05 * Math.sin(j * 3 + i));
        return at.clone().addScaledVector(frames.normals[i], Math.cos(a) * r).addScaledVector(frames.binormals[i], Math.sin(a) * r);
      });
    });
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
      const [q, k] = [(j + 1) % M, reds[((i % 4 < 2 ? 0 : 1) + (j % 5 === 0 ? 2 : 0)) % 4]];
      for (const v of [ring[i][j], ring[i][q], ring[i + 1][q], ring[i][j], ring[i + 1][q], ring[i + 1][j]]) p.push(...v.toArray()), c.push(k.r, k.g, k.b);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    g.computeVertexNormals();
    this.down.add(new THREE.Mesh(g, this.meat));
    // (and at the bottom, where it goes dark)
    const end = new THREE.Mesh(new THREE.CircleGeometry(4, 12), new THREE.MeshBasicMaterial({ color: 0x14020a, side: THREE.DoubleSide, fog: false }));
    end.position.copy(this.path.getPointAt(1));
    end.lookAt(this.path.getPointAt(0.97));
    this.down.add(end);
    // teeth on the way in, and the thing that hangs down at the back
    const t = new Bits();
    const mouth = this.path.getPointAt(0.075);
    for (let k = 0; k < 9; k++) for (const e of [-1, 1]) {
      const a = (k - 4) * 0.3;
      t.add(new THREE.BoxGeometry(0.62, 0.95 + 0.25 * rnd(), 0.4).translate(0, -e * 0.3, 0).translate(Math.sin(a) * 2.45, e * (0.75 + 1.65 * Math.cos(a)), 0).translate(mouth.x, mouth.y, mouth.z), k % 4 === 2 ? '#d8c890' : '#f0e8d2');
    }
    const uv = this.path.getPointAt(0.17);
    t.add(new THREE.SphereGeometry(0.34, 8, 6).scale(1, 1.35, 1).translate(uv.x, uv.y + 1.25, uv.z), '#e8808a').add(new THREE.CylinderGeometry(0.2, 0.3, 1.3, 7).translate(uv.x, uv.y + 2.1, uv.z), '#d8656a');
    this.down.add(t.mesh(this.game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x241014 })));
    // his signs, hung on chains across the top of it, one after another
    this.signs = SIGNS.map((set) => {
      const group = new THREE.Group();
      set.forEach((text, n) => {
        const u = 0.27 + n * 0.145;
        const at = this.path.getPointAt(u);
        const from = this.path.getPointAt(Math.max(0, u - 0.09));
        const s = new THREE.Group();
        const map = canvas(420, 180, (q, w, h) => {
          q.fillStyle = '#f4efe6';
          q.fillRect(0, 0, w, h);
          q.fillStyle = '#6a2aa8';
          q.fillRect(0, 0, w, 14), q.fillRect(0, h - 14, w, 14);
          words(q, text, w / 2, h / 2 + 4, w - 28, h - 42, '#2a1438');
        });
        const face = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.07), new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide, fog: false }));
        const chains = new Bits();
        for (const e of [-1, 1]) chains.bar(V(e, 0.5, 0), V(e * 0.8, 2, 0), 0.035, '#c9c3b8');
        s.add(face, chains.mesh(this.paint));
        s.position.copy(at).y += 0.95;
        s.lookAt(from.x, at.y + 1.2, from.z);
        s.userData.n = n;
        group.add(s);
      });
      this.down.add(group);
      return group;
    });
  }

  // The camera, T s into going down: past the signs, and then out of the ceiling. How wide, or null: you're there
  ride(T, cam, set) {
    if (T >= GULP) return null;
    this.signs.forEach((g, n) => (g.visible = n === set % this.signs.length));
    const long = GULP - DROP;
    if (T < long) {
      const u = 0.005 + 0.955 * (0.86 * (T / long) + 0.14 * (T / long) ** 3);
      cam.position.copy(this.path.getPointAt(u));
      cam.position.y -= 0.35;
      cam.position.x += 0.09 * Math.sin(T * 9);
      const to = this.path.getPointAt(Math.min(1, u + 0.055));
      cam.lookAt(to.x, to.y - 0.1, to.z);
      cam.rotateZ(0.13 * Math.sin(T * 2.3));
      return 78;
    }
    const k = clamp((T - long) / DROP) ** 2;
    // (out of the end of it, and back, so it's right there in front of you when you've landed)
    cam.position.set(B.in[0], UP + 3.4 + (1.6 - 3.4) * k, B.gullet[1] + (B.in[1] - B.gullet[1]) * clamp((T - long) / DROP));
    cam.lookAt(B.in[0], UP + 1.6 - 1.4 * (1 - k), B.gullet[1] - 1);
    return 78;
  }

  event(e) {
    this.ways.event(e);
  }
  // (the same way down, further on: out of the other end)
  out(T, cam) {
    return this.ways.ride(T, cam);
  }

  // open: the way out is. leaving: s into going out of it, if you are
  update(on, riding, T, time, dt, talks, open, leaving) {
    this.root.visible = on;
    this.open = open;
    this.down.visible = (riding && T < GULP - DROP) || leaving !== undefined;
    this.ways.update(on, open, leaving !== undefined, time, dt);
    if (!on) return;
    this.meat.emissive.setRGB(0.05 + 0.02 * Math.sin(time * 2.2), 0.008, 0.02);
    const f = this.him;
    if (f) {
      const clip = talks ? 'Welcome' : 'Show';
      if (this.clip !== clip) {
        f.mixer.stopAllAction();
        f.mixer.clipAction(f.a.clips.get(clip)).reset().play();
        this.clip = clip;
      }
      f.mixer.update(dt);
    }
    if (this.down.visible) this.signs.forEach((g) => g.children.forEach((s) => (s.rotation.z += 0.004 * Math.sin(time * 2.5 + s.userData.n * 2))));
  }

  light(put, L, eye, time) {
    if (this.down.visible) {
      put(L[0], 0xffb0a0, 34, 16, eye.x, eye.y + 0.6, eye.z);
      put(L[1], 0xc23cff, 40, 16, eye.x, eye.y - 1, eye.z - 9);
      for (let n = 2; n < 7; n++) L[n].intensity = 0;
      return;
    }
    // strip lights over the desk; and her magnet, on the other side of the wall
    put(L[0], 0xfff2d8, 26, 12, B.desk[0], UP + 3, B.desk[1] + 1.4);
    put(L[1], 0xffe6cc, 24, 12, B.x, UP + 3.4, B.z + 1.5);
    put(L[2], 0xc23cff, 20 + 14 * Math.max(0, Math.sin(time * 2.2)), 11, B.x - B.w + 0.8, UP + 2.4, B.z - 0.5);
    put(L[3], 0xc23cff, 20 + 14 * Math.max(0, Math.sin(time * 2.2 + 1)), 11, B.x + B.w - 0.8, UP + 2.4, B.z - 0.5);
    put(L[4], 0x9dff3a, 7, 6, B.x - B.w + 2.8, UP + 0.6, B.z + 3.6);
    // (on what everybody comes down; and on the way out, once there is one)
    put(L[5], 0xffc0b0, 11, 7, B.gullet[0], UP + 3.2, B.gullet[1] + 2.4);
    if (this.open) put(L[6], 0x4aff7a, 40 + 14 * Math.sin(time * 6), 9, B.out[0], UP + 1.8, B.out[1] + 1);
    else put(L[6], 0xffd8b0, 8, 6, B.desk[0], UP + 1.8, B.desk[1] + 0.8);
  }
}
