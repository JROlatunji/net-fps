// The two ends of the bride's stomach (three.js), for belly.js: her oesophagus, hanging out of the ceiling, that everything in there comes down; and
// the way out, that's shut till the punch has gone off in her. Rules: stomach.js

import * as THREE from 'three';
import { BELLY as B, UP } from './level2.js';
import { LEAVE, LUMP } from './stomach.js';
import { Bits } from './office.js';
import { canvas, words } from './belly.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => v * v * (3 - 2 * v);
const LIP = B.lip; // m off the floor: the end of it
const TOP = B.h + 0.3;
const [ROWS, ROUND] = [30, 16];
const FROM = 0.42; // how far along her throat the ride out starts (it's the same one, the other way up)
const BYE = ['THANKS FOR\nPASSING THROUGH', 'DO LEAVE\nA REVIEW'];

export class Gullet {
  constructor(belly) {
    this.belly = belly;
    this.game = belly.game;
    this.root = belly.root;
    this.fallen = 9; // s since the last one set off down it
    this.wide = 0;
    this.buildWayIn();
    this.buildWayOut();
    this.buildBye();
  }
  board(w, h, map, x, y, z, turn = 0, to = this.root) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, fog: false }));
    m.position.set(x, y, z);
    m.rotation.y = turn;
    to.add(m);
    return m;
  }

  // --- In ---
  buildWayIn() {
    const g = new THREE.CylinderGeometry(1, 1, 1, ROUND, ROWS, true);
    const c = [];
    // (rings of muscle, pink and dark; and the end of it's the brightest)
    const [a, b, lip] = ['#f08a8c', '#a83a48', '#ffb0a4'].map((q) => new THREE.Color(q));
    for (let i = 0; i <= ROWS; i++) for (let j = 0; j <= ROUND; j++) {
      const k = i >= ROWS - 2 ? lip : a.clone().lerp(b, 0.5 - 0.5 * Math.cos(i * 1.57));
      c.push(k.r, k.g, k.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    this.tube = new THREE.Mesh(g, this.game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x5a2028 }));
    this.tube.frustumCulled = false;
    this.root.add(this.tube);
    const [x, z] = B.gullet;
    const collar = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.42, 7, 18).rotateX(Math.PI / 2), this.game.lambert({ color: 0xc4555a, emissive: 0x3a0812 }));
    collar.position.set(x, UP + B.h - 0.35, z);
    this.root.add(collar);
    // his sign, on chains, next to it, both ways round
    const map = canvas(420, 170, (q, w, h) => {
      q.fillStyle = '#f4efe6';
      q.fillRect(0, 0, w, h);
      q.fillStyle = '#c8324e';
      q.fillRect(0, 0, w, 60);
      words(q, 'ARRIVALS', w / 2, 34, w - 40, 58, '#fff');
      words(q, 'OESOPHAGUS', w / 2, 117, w - 30, 84, '#2a1438');
    });
    const chains = new Bits();
    for (const s of [-1, 1]) {
      const sx = x + s * 2.9;
      this.board(1.9, 0.77, map, sx, UP + B.lip + 0.3, z + s * 0.03);
      this.board(1.9, 0.77, map, sx, UP + B.lip + 0.3, z + s * 0.03 - 0.02, Math.PI);
      for (const e of [-0.8, 0.8]) chains.bar(V(sx + e, UP + B.lip + 0.65, z), V(sx + e, UP + B.h, z), 0.025, '#c9c3b8');
    }
    // and where it's going to land
    chains.add(new THREE.RingGeometry(1.15, 1.32, 24).rotateX(-Math.PI / 2).translate(x, UP + 0.035, z), '#e8c23a');
    this.root.add(chains.mesh(this.belly.paint));
  }
  squeeze(time) {
    const p = this.tube.geometry.attributes.position;
    const [x, z] = B.gullet;
    const t = this.fallen;
    const lump = TOP + 0.8 - (TOP + 0.8 - LIP) * clamp(t / LUMP); // (how high the lump's got to)
    const on = t < LUMP + 0.25 ? 1 : 0;
    const gape = soft(clamp((t - LUMP + 0.22) / 0.2)) * (1 - soft(clamp((t - LUMP - 0.45) / 0.6)));
    const sway = 0.09 * Math.sin(time * 1.3);
    let n = 0;
    for (let i = 0; i <= ROWS; i++) {
      const k = i / ROWS; // (0 at the ceiling, 1 at the end of it)
      const y = TOP + (LIP - TOP) * k;
      let r = 0.98 - 0.2 * k + 0.09 * Math.cos(i * 1.57) + 0.05 * Math.sin(time * 2.4 - k * 7);
      r += on * 0.62 * Math.exp(-(((y - lump) / 0.42) ** 2));
      const end = clamp((k - 0.86) / 0.14); // (pursed, till there's something to let go of)
      r = r * (1 - end * 0.62 * (1 - gape)) + end * gape * 0.42;
      for (let j = 0; j <= ROUND; j++) {
        const a = (j / ROUND) * Math.PI * 2;
        const q = r * (1 + 0.05 * Math.sin(j * 4 + i));
        p.setXYZ(n++, x + Math.cos(a) * q + sway * k * k, UP + y, z + Math.sin(a) * q + 0.6 * sway * k * k);
      }
    }
    p.needsUpdate = true;
    this.tube.geometry.computeVertexNormals();
  }

  // --- Out ---
  buildWayOut() {
    // (across the corner, facing the middle of the room)
    const [x, z] = [B.out[0] - 0.72, B.out[1] - 0.72];
    const y = UP + 1.2;
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = Math.PI / 4;
    this.root.add(g);
    const flesh = (color) => this.game.lambert({ color, emissive: 0x3a0812, side: THREE.DoubleSide });
    g.add(new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.34, 7, 18), flesh(0xd8626a)));
    // a long way down it, painted on
    this.hole = this.board(2.5, 2.5, canvas(128, 128, (q, w) => {
      for (let k = 0; k < 9; k++) {
        const s = 1 - k / 9;
        q.fillStyle = k % 2 ? `rgb(${40 + 90 * s},${50 + 70 * s},${20 + 20 * s})` : `rgb(${90 + 110 * s},${50 + 60 * s},${40 + 40 * s})`;
        q.beginPath();
        q.arc(w / 2 + 2.2 * k, w / 2 + 1.6 * k, (w / 2) * s ** 1.3, 0, 7);
        q.fill();
      }
      q.globalCompositeOperation = 'destination-over';
      q.fillStyle = '#5a1a24';
      q.fillRect(0, 0, w, w);
    }), 0, 0, -0.16, 0, g);
    // pinched shut: ten folds, that go back into it
    this.folds = Array.from({ length: 10 }, (_, k) => {
      const f = new THREE.Group();
      f.rotation.z = (k / 10) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.46, 1.28, 5).scale(1, 1, 0.45).rotateZ(Math.PI).translate(0, -0.6, 0), flesh(k % 2 ? 0xc4555a : 0xa83a48));
      const hinge = new THREE.Group();
      hinge.position.y = 1.2;
      hinge.add(leaf);
      f.add(hinge);
      g.add(f);
      return hinge;
    });
    const sign = (color, back, top, below) => canvas(420, 190, (q, w, h) => {
      q.fillStyle = back;
      q.fillRect(0, 0, w, h);
      q.strokeStyle = color;
      q.lineWidth = 8;
      q.strokeRect(8, 8, w - 16, h - 16);
      words(q, top, w / 2, 66, w - 60, 96, color);
      words(q, below, w / 2, 144, w - 50, 60, color);
    });
    this.shut = sign('#7a5a5e', '#1c1216', 'EXIT', 'WHEN SHE’S READY');
    this.open = sign('#ffffff', '#128a3c', 'EXIT', 'VIA THE COLON ↓');
    this.sign = this.board(2.5, 1.13, this.shut, 0, 2.2, 0.35, 0, g);
    // and arrows across the floor to it
    this.arrows = Array.from({ length: 5 }, (_, k) => {
      const m = new THREE.Mesh(new THREE.CircleGeometry(0.5, 3).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x00a83c, transparent: true, fog: false, depthWrite: false }));
      const s = (k + 0.7) / 5.6;
      const [fx, fz] = [B.x - 0.4, B.z + 1.2];
      m.position.set(fx + (B.out[0] - fx) * s, UP + 0.08, fz + (B.out[1] - fz) * s);
      m.rotation.y = Math.atan2(-(B.out[1] - fz), B.out[0] - fx); // (its point's along +x)
      this.root.add(m);
      return m;
    });
  }

  // His signs on the way out of her, facing you
  buildBye() {
    const { path, down, paint } = this.belly;
    this.bye = new THREE.Group();
    BYE.forEach((text, n) => {
      const u = 0.62 + n * 0.19;
      const at = path.getPointAt(u);
      const from = path.getPointAt(u - 0.09);
      const s = new THREE.Group();
      this.board(2.7, 1.16, canvas(420, 180, (q, w, h) => {
        q.fillStyle = '#128a3c';
        q.fillRect(0, 0, w, h);
        words(q, text, w / 2, h / 2 + 4, w - 28, h - 30, '#fff');
      }), 0, 0, 0, 0, s);
      const chains = new Bits();
      for (const e of [-1, 1]) chains.bar(V(e, 0.5, 0), V(e * 0.8, 2, 0), 0.035, '#c9c3b8');
      s.add(chains.mesh(paint));
      s.position.copy(at).y += 0.95;
      s.lookAt(from.x, at.y + 1.2, from.z);
      this.bye.add(s);
    });
    this.bye.visible = false;
    down.add(this.bye);
  }
  // The camera, T s into going out of her. How wide
  ride(T, cam) {
    const { path, signs } = this.belly;
    signs.forEach((g) => (g.visible = false));
    const k = clamp(T / LEAVE);
    const u = FROM + (0.97 - FROM) * (0.75 * k + 0.25 * k ** 3);
    cam.position.copy(path.getPointAt(u));
    cam.position.y -= 0.35;
    cam.position.x += 0.12 * Math.sin(T * 13);
    const to = path.getPointAt(Math.min(1, u + 0.05));
    cam.lookAt(to.x, to.y - 0.1, to.z);
    cam.rotateZ(0.3 * Math.sin(T * 3.4));
    return 84;
  }

  event(e) {
    if (e.k === 'gullet') this.fallen = 0;
  }
  update(on, open, leaving, time, dt) {
    this.fallen += dt;
    this.bye.visible = leaving;
    if (!on) return;
    this.squeeze(time);
    this.wide += ((open ? 1 : 0) - this.wide) * Math.min(1, dt * 4);
    this.folds.forEach((h, k) => (h.rotation.x = 1.75 * this.wide + 0.09 * Math.sin(time * 2.2 + k * 1.3)));
    this.sign.material.map = open ? this.open : this.shut;
    this.sign.material.color.setScalar(open ? 0.85 + 0.25 * Math.sin(time * 6) : 0.8);
    this.arrows.forEach((m, k) => {
      m.visible = open;
      m.material.opacity = 0.45 + 0.55 * clamp(Math.sin(time * 6 - k * 1.1));
    });
  }
}
