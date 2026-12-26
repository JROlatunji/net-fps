// Inside the bride (three.js), for church.js: down her throat, past Dr Quench's signs, and into her stomach (pumproom.js). Where that is:
// level2.js BELLY. The rules: bride.js. The ride down's only for whoever's been eaten; everybody else is still out in the church.

import * as THREE from 'three';
import { BELLY as B, GULP, UP } from './level2.js';
import { Bits } from './office.js';
import { Gullet } from './gullet.js';
import { PumpRoom } from './pumproom.js';
import { OutsideTv } from './outsidetv.js';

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
    this.room = new PumpRoom(this);
    this.tv = new OutsideTv(this);
    this.buildThroat();
    this.ways = new Gullet(this); // (in and out of it)
    this.root.visible = this.down.visible = false;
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
    cam.position.set(B.in[0], UP + B.lip + (1.6 - B.lip) * k, B.gullet[1] + (B.in[1] - B.gullet[1]) * clamp((T - long) / DROP));
    cam.lookAt(B.in[0], UP + 1.9 - 1.5 * (1 - k), B.gullet[1] - 2);
    return 78;
  }

  event(e) {
    this.ways.event(e);
  }
  // (the same way down, further on: out of the other end)
  out(T, cam) {
    return this.ways.ride(T, cam);
  }

  // open: the way out is. leaving: s into going out of it, if you are. (hq, gone: PumpRoom's)
  update(on, riding, T, time, dt, hq, gone, open, leaving) {
    this.root.visible = on;
    this.open = open;
    this.down.visible = (riding && T < GULP - DROP) || leaving !== undefined;
    this.ways.update(on, open, leaving !== undefined, time, dt);
    if (!on) return;
    this.room.update(hq, gone, time, dt);
    this.meat.emissive.setRGB(0.05 + 0.02 * Math.sin(time * 2.2), 0.008, 0.02 + 0.05 * this.room.k);
    if (this.down.visible) this.signs.forEach((g) => g.children.forEach((s) => (s.rotation.z += 0.004 * Math.sin(time * 2.5 + s.userData.n * 2))));
  }

  light(put, L, eye, time) {
    if (this.down.visible) {
      put(L[0], 0xffb0a0, 34, 16, eye.x, eye.y + 0.6, eye.z);
      put(L[1], 0xc23cff, 40, 16, eye.x, eye.y - 1, eye.z - 9);
      for (let n = 2; n < 7; n++) L[n].intensity = 0;
      return;
    }
    // the magnet, all over everything; and once he's out of it, lamps
    const k = this.room.k;
    const [px, pz] = B.pump;
    put(L[0], k > 0.5 ? 0x9a80ff : 0xffd0a0, 34 - 8 * k, 15, B.x, UP + 6.4, B.z + 2.5);
    put(L[1], k > 0.5 ? 0xc23cff : 0xffb070, 24 + 22 * k + 5 * k * Math.sin(time * 7), 13, px, UP + 3.4, pz + 3);
    put(L[2], 0xffc8a0, 20, 10, B.x - 4.6, UP + 3.8, B.z + 1.6);
    put(L[3], 0xffc8a0, 20, 10, B.x + 4.6, UP + 3.8, B.z + 1.6);
    put(L[4], 0x9dff3a, 9, 9, B.x, UP + 0.5, B.z + 3);
    // (on what everybody comes down; on him, in the wheel; and on the way out, once there is one)
    put(L[5], 0xffe0d0, 12, 8, B.gullet[0], UP + 4.6, B.gullet[1] + 2.4);
    if (this.open) put(L[6], 0x4aff7a, 40 + 14 * Math.sin(time * 6), 9, B.out[0] + 0.7, UP + 1.8, B.out[1] + 0.7);
    else put(L[6], 0xffc0b0, 9, 7, B.out[0] + 0.9, UP + 2.4, B.out[1] + 0.9);
  }
}
