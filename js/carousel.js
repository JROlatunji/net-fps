// Level 2's hall as the player sees it (three.js), for lab.js: the glass, the
// four rooms that go round, the plates in the floor, the two buttons, what's
// wrong on each side, and the couples who've got together. The rules are
// ward.js; where everything is, level2.js.

import * as THREE from 'three';
import { CastFigure, castModel } from './cast.js';
import { worldBox } from './scenery.js';
import { BUTTONS, DOORS, GLASS, HALL, HEART, PLATE, PLATES, QUARANTINE, ROOMS, UP, WARD, byGlass, plateAt } from './level2.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
let seed = 5;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const PINK = 0xff7aa6;
const OUTSIDE = [new THREE.Plane(V(1, 0, 0), -(WARD.x[1][1] + 0.35)), new THREE.Plane(V(-1, 0, 0), WARD.x[0][0] - 0.35)];
const ARROWS = { back: 0x4ab4ff, on: 0xffa62a }; // (blue one way, orange the other: easy to shout)

// Lots of small shapes in one mesh, each its own colour, shaded here by which way it faces (nothing lights them)
class Shapes {
  constructor() {
    this.p = [];
    this.c = [];
  }
  add(geo, color, shade = 0.55) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.computeVertexNormals();
    const n = g.attributes.normal;
    const c = new THREE.Color(color);
    this.p.push(...g.attributes.position.array);
    for (let i = 0; i < n.count; i++) {
      const k = 1 - shade + shade * Math.max(0, 0.5 + 0.35 * n.getY(i) + 0.3 * n.getX(i) + 0.15 * n.getZ(i));
      this.c.push(c.r * k, c.g * k, c.b * k);
    }
    return this;
  }
  box(x0, x1, y0, y1, z0, z1, color, shade) {
    return this.add(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), color, shade);
  }
  mesh(lab) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    // (only outside the hall: the corners of it stick out past the way round)
    return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, clippingPlanes: OUTSIDE, clipIntersection: true }));
  }
}
function canvas(w, h, draw, smooth = false) {
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.NearestFilter;
  t.minFilter = smooth ? THREE.LinearMipmapLinearFilter : THREE.NearestFilter;
  t.generateMipmaps = smooth;
  return t;
}
const heartPath = (g, x, y, r) => {
  g.beginPath();
  for (let k = 0; k <= 30; k++) {
    const t = (k / 30) * Math.PI * 2;
    g.lineTo(x + (r * 16 * Math.sin(t) ** 3) / 16, y - (r * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))) / 16);
  }
  g.closePath();
};

// ---------- The rooms: each built facing west (its way out at x = -16.6), seen through the opening ----------
const NEAR = -16.6;
const FAR = -23.5;
const WIDE = 6.6;
const TALL = 4.9;
function shell(m, wall, floor, back) {
  m.box(FAR, NEAR, -0.1, 0, -WIDE, WIDE, floor);
  m.box(FAR, NEAR, TALL, TALL + 0.1, -WIDE, WIDE, '#15191c');
  m.box(FAR - 0.1, FAR, 0, TALL, -WIDE, WIDE, back);
  for (const e of [-1, 1]) m.box(FAR, NEAR, 0, TALL, e * WIDE - 0.05, e * WIDE + 0.05, wall);
}
const FILL = {
  green(m) {
    shell(m, '#2c5a3c', '#2a2a1c', '#1f4a34');
    for (let k = 0; k < 7; k++) m.box(FAR + 0.02, FAR + 0.08, 0.6, TALL, -6 + k * 2 - 0.05, -6 + k * 2 + 0.05, '#8fb8a0');
    for (const x of [-18.4, -20.4, -22.4]) {
      m.box(x - 0.45, x + 0.45, 0, 0.75, -5.6, 5.6, '#5a4028');
      for (let k = 0; k < 13; k++) {
        const z = -5.2 + k * 0.87;
        const h = 0.7 + rnd() * 1.7;
        m.add(new THREE.ConeGeometry(0.34 + rnd() * 0.2, h, 5).translate(x + (rnd() - 0.5) * 0.4, 0.7 + h / 2, z), ['#3f8a3a', '#5aa83e', '#2f6e40'][k % 3]);
        if (rnd() < 0.55) m.add(new THREE.IcosahedronGeometry(0.17, 0).translate(x, 0.85 + h, z), ['#ff6a9a', '#ffd34a', '#d95af0'][k % 3], 0.2);
      }
      m.box(x - 0.12, x + 0.12, 3.9, 4.02, -5.4, 5.4, '#ff7ae0', 0);
    }
    for (let k = 0; k < 16; k++) {
      const z = -6.2 + rnd() * 12.4;
      const l = 0.7 + rnd() * 1.8;
      m.box(NEAR - 0.35, NEAR - 0.25, TALL - l, TALL, z - 0.05, z + 0.05, '#3a7a34');
    }
  },
  cold(m) {
    shell(m, '#7fa6bc', '#a9c6d4', '#5c86a0');
    for (const z of [-5.2, -2.7, 2.7, 5.2]) for (let y = 0; y < 3; y++) {
      m.box(-22.6, -17.8, 0.55 + y * 1.2, 0.63 + y * 1.2, z - 0.42, z + 0.42, '#d6e4ea');
      for (let k = 0; k < 6; k++) m.add(new THREE.CylinderGeometry(0.2, 0.2, 0.55, 7).translate(-22.1 + k * 0.78, 0.92 + y * 1.2, z), ['#7ae0ff', '#9af0c8', '#c8b0ff'][(k + y) % 3], 0.25);
    }
    // (coats, or something in coats, on hooks down the middle)
    for (let k = 0; k < 5; k++) {
      const x = -18.2 - k * 1.05;
      m.box(x - 0.02, x + 0.02, 3.3, TALL, -0.02, 0.02, '#46545c');
      m.add(new THREE.ConeGeometry(0.42, 2.1, 6).translate(x, 2.3, 0), '#e8eef0');
    }
    for (let k = 0; k < 26; k++) {
      const l = 0.3 + rnd() * 0.9;
      m.add(new THREE.ConeGeometry(0.07, l, 4).rotateX(Math.PI).translate(NEAR - 0.2 - rnd() * 0.5, TALL - l / 2, -6.3 + k * 0.5), '#dff4ff', 0.2);
    }
  },
  kitchen(m) {
    shell(m, '#8a5a34', '#4a3a30', '#a86a3a');
    for (const z of [-5, -2.5, 0, 2.5, 5]) {
      m.box(FAR, FAR + 1.3, 0, 1.15, z - 1.1, z + 1.1, '#b9c0c2');
      m.box(FAR + 1.3, FAR + 1.36, 0.25, 0.85, z - 0.75, z + 0.75, '#ff8a2a', 0);
      for (const e of [-0.5, 0.5]) m.add(new THREE.CylinderGeometry(0.32, 0.28, 0.4, 9).translate(FAR + 0.65, 1.35, z + e), '#7a8286');
    }
    for (const z of [-4, 4]) {
      m.box(-19.9, -18.1, 0, 1, z - 1.5, z + 1.5, '#d8d2c4');
      // cakes, a bit burnt
      for (const e of [-0.8, 0.7]) for (let y = 0; y < 3; y++) m.add(new THREE.CylinderGeometry(0.52 - y * 0.15, 0.52 - y * 0.15, 0.36, 9).translate(-19, 1.18 + y * 0.36, z + e), ['#f4e8dc', '#f0b8c6', '#6a4630'][(y + (e > 0 ? 1 : 0)) % 3]);
    }
    m.box(-20.6, -20.5, 3.5, 3.58, -5.5, 5.5, '#c8a040');
    for (let k = 0; k < 12; k++) m.add(new THREE.CylinderGeometry(0.26, 0.26, 0.08, 9).rotateZ(Math.PI / 2).translate(-20.55, 3.1, -5.2 + k * 0.94), ['#c87a3a', '#8a9296'][k % 2]);
  },
  coats(m) {
    shell(m, '#4a3560', '#4a2a34', '#5a4274');
    const C = ['#8a2a3a', '#2a4a7a', '#c8b48a', '#2c5a40', '#22262e', '#a8683a', '#7a3a78'];
    for (const x of [-18.4, -20.6, -22.7]) {
      m.box(x - 0.04, x + 0.04, 2.3, 2.38, -6, 6, '#c8a040');
      for (const z of [-5.9, 0, 5.9]) m.box(x - 0.05, x + 0.05, 0, 2.3, z - 0.05, z + 0.05, '#c8a040');
      for (let k = 0; k < 19; k++) {
        const z = -5.6 + k * 0.62;
        const h = 1.2 + rnd() * 0.55;
        m.box(x - 0.42, x + 0.42, 2.2 - h, 2.2, z - 0.13, z + 0.13, C[(k * 3 + Math.round(-x)) % 7]);
      }
      m.box(x - 0.5, x + 0.5, 2.9, 2.97, -6, 6, '#6a4a34');
      for (let k = 0; k < 8; k++) m.add(new THREE.CylinderGeometry(0.2, 0.24, 0.32, 8).translate(x, 3.14, -5 + k * 1.4), C[(k + 2) % 7]);
    }
  },
};
const NAMES = { green: 'GREENHOUSE', cold: 'COLD STORE', kitchen: 'KITCHEN', coats: 'CLOAKROOM' };
const TINT = { green: '#7fe08a', cold: '#9ae4ff', kitchen: '#ffb05a', coats: '#d8a8ff' };

export class Carousel {
  constructor(lab) {
    this.lab = lab;
    this.game = lab.game;
    seed = 5;
    this.game.renderer.localClippingEnabled = true;
    this.at = -1; // which way round the rooms are drawn
    this.up = 0; // the glass, m
    this.last = null;
    this.buildRooms();
    this.buildGlass();
    this.buildPlates();
    this.buildButtons();
    this.buildHurts();
    this.pairs = []; // the ones who've got together
  }
  basic(o) {
    return new THREE.MeshBasicMaterial({ fog: false, ...o });
  }

  buildRooms() {
    const ring = (this.ring = new THREE.Group());
    ring.position.set(GLASS, UP, HALL.z);
    this.lab.root.add(ring);
    this.rooms = ROOMS.map((name, k) => {
      const m = new Shapes();
      FILL[name](m);
      // the arch it's seen through, and what it says over it
      for (const e of [-1, 1]) m.box(NEAR - 0.1, NEAR + 0.25, 0, TALL, e * 5.75 - 0.6, e * 5.75 + 0.6, '#5a4c40');
      m.box(NEAR - 0.1, NEAR + 0.25, 3.62, TALL + 0.6, -6.3, 6.3, '#4a3e36');
      const g = new THREE.Group();
      g.add(m.mesh(this.lab));
      const sign = canvas(512, 72, (c) => {
        c.fillStyle = '#1a1512';
        c.fillRect(0, 0, 512, 72);
        c.font = '900 56px Impact, "Arial Black", Arial, sans-serif';
        c.textAlign = 'center';
        c.fillStyle = TINT[name];
        c.fillText(NAMES[name], 256, 57, 490);
      }, true);
      const s = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 0.9), this.basic({ map: sign, clippingPlanes: OUTSIDE, clipIntersection: true }));
      s.position.set(NEAR + 0.3, 4.14, 0);
      s.rotation.y = Math.PI / 2;
      g.add(s);
      g.rotation.y = (k * Math.PI) / 2;
      ring.add(g);
      return g;
    });
    // between them, the drum they're built on
    this.drum = [0, 1, 2, 3].map((k) => {
      const m = new Shapes();
      for (let n = 0; n < 8; n++) {
        const a = Math.PI * (0.25 + k / 2) + (n - 3.5) * 0.112;
        const [x, z] = [Math.cos(a) * 17.4, Math.sin(a) * 17.4];
        m.add(new THREE.BoxGeometry(0.2, 5.4, 1.98).rotateY(-a).translate(x, 2.6, z), n % 2 ? '#3a3438' : '#453d40');
        m.add(new THREE.BoxGeometry(0.1, 0.3, 1.98).rotateY(-a).translate(Math.cos(a) * 17.25, 1.2, Math.sin(a) * 17.25), n % 2 ? '#d9a81e' : '#1a1a1a', 0.2);
      }
      const mesh = m.mesh(this.lab);
      ring.add(mesh);
      return mesh;
    });
  }

  buildGlass() {
    const W = WARD;
    const [y0, y1] = [UP, W.top];
    const g = (this.glass = new THREE.Group());
    this.lab.root.add(g);
    const steel = this.lab.mat('steel');
    const bar = (a, b, c, d2, e, f) => g.add(new THREE.Mesh(worldBox({ x: a, y: c, z: e }, { x: b, y: d2, z: f }, 1.2), steel));
    const n = 8;
    for (let k = 0; k <= n; k++) {
      const z = W.z0 + ((W.z1 - W.z0) * k) / n;
      bar(GLASS - 0.14, GLASS + 0.14, y0, y1, z - 0.08, z + 0.08);
    }
    for (const y of [y0 + 0.08, y1 - 0.08]) bar(GLASS - 0.14, GLASS + 0.14, y - 0.08, y + 0.08, W.z0, W.z1);
    const pane = canvas(128, 64, (c) => {
      c.fillStyle = 'rgba(160,210,200,0.10)';
      c.fillRect(0, 0, 128, 64);
      c.fillStyle = 'rgba(215,245,235,0.14)';
      for (const [px, w] of [[14, 7], [25, 2], [84, 10], [98, 3]]) for (let y = 0; y < 64; y++) c.fillRect(px + (63 - y) * 0.5, y, w, 1);
      // (six-fingered handprints)
      c.fillStyle = 'rgba(205,215,195,0.28)';
      for (const [hx, hy] of [[30, 50], [74, 46], [104, 53]]) {
        c.fillRect(hx, hy, 5, 5);
        for (let k = 0; k < 6; k++) c.fillRect(hx - 1 + k * 1.3, hy - 6 + Math.abs(k - 2.5), 1, 6);
      }
    });
    pane.wrapS = THREE.RepeatWrapping;
    const geo = new THREE.PlaneGeometry(W.z1 - W.z0, y1 - y0, 12, 3).rotateY(Math.PI / 2);
    for (let i = 0; i < geo.attributes.uv.count; i++) geo.attributes.uv.setX(i, geo.attributes.uv.getX(i) * 4);
    const p = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: pane, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    p.position.set(GLASS, (y0 + y1) / 2, (W.z0 + W.z1) / 2);
    p.renderOrder = 4;
    g.add(p);
    // three hearts high on it, one for each couple
    const heart = canvas(64, 64, (c) => {
      heartPath(c, 32, 33, 27);
      c.fillStyle = '#ffffff';
      c.fill();
    });
    this.hearts = Array.from({ length: QUARANTINE.couples }, (_, k) => {
      const mat = this.basic({ map: heart, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5).rotateY(Math.PI / 2), mat);
      m.position.set(GLASS, UP + 4.6, HEART.z + (k - 1) * 1.9);
      g.add(m);
      return m;
    });
  }

  buildPlates() {
    const icon = (draw, back) => canvas(64, 64, (g) => {
      g.fillStyle = back;
      g.fillRect(0, 0, 64, 64);
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#ffffff';
      g.lineWidth = 5;
      draw(g);
    });
    const arrow = (g) => {
      g.beginPath();
      for (const [x, y] of [[32, 8], [54, 32], [40, 32], [40, 56], [24, 56], [24, 32], [10, 32]]) g.lineTo(x, y);
      g.fill();
    };
    this.icons = {
      dark: icon((g) => { // a light bulb
        g.beginPath();
        g.arc(32, 26, 16, 0, 7);
        g.fill();
        g.fillRect(24, 40, 16, 6);
        g.fillRect(26, 49, 12, 5);
      }, '#b8901a'),
      gas: icon((g) => { // a fan
        for (let k = 0; k < 4; k++) {
          g.beginPath();
          g.ellipse(32 + 13 * Math.cos(k * 1.571 + 0.5), 32 + 13 * Math.sin(k * 1.571 + 0.5), 13, 6.5, k * 1.571 + 0.5, 0, 7);
          g.fill();
        }
      }, '#2f8a4a'),
      fire: icon((g) => { // water
        for (const [x, y, r] of [[32, 38, 14], [14, 22, 6], [50, 22, 6]]) {
          g.beginPath();
          g.arc(x, y, r, 0, 7);
          g.moveTo(x - r * 0.85, y - r * 0.4);
          g.lineTo(x, y - r * 2.1);
          g.lineTo(x + r * 0.85, y - r * 0.4);
          g.fill();
        }
      }, '#2a72c8'),
      med: icon((g) => (g.fillRect(25, 10, 14, 44), g.fillRect(10, 25, 44, 14)), '#c0303a'),
      off: icon(() => 0, '#2a3034'),
      back: icon(arrow, '#1f6eb8'),
      on: icon(arrow, '#c87414'),
    };
    const beam = canvas(8, 64, (g) => {
      const f = g.createLinearGradient(0, 0, 0, 64);
      f.addColorStop(0, 'rgba(255,255,255,0)');
      f.addColorStop(1, 'rgba(255,255,255,0.75)');
      g.fillStyle = f;
      g.fillRect(0, 0, 8, 64);
    });
    const rim = this.game.lambert({ color: 0x8f989a });
    this.plates = [0, 1].flatMap((s) => Object.keys(PLATES).map((k) => {
      const { x, z } = plateAt(s, k);
      const base = this.lab.add(new THREE.BoxGeometry(PLATE * 2 + 0.24, 0.06, PLATE * 2 + 0.24), rim, x, UP + 0.03, z);
      const mat = this.basic({ map: this.icons[k] ?? this.icons.off });
      const top = this.lab.add(new THREE.PlaneGeometry(PLATE * 2, PLATE * 2), mat, x, UP + 0.09, z);
      // (which way up: the arrows go the way the rooms do, on that side; the rest are the right way up as you come to them)
      top.rotation.set(-Math.PI / 2, 0, k === 'on' ? (s ? Math.PI : 0) : k === 'back' ? (s ? 0 : Math.PI) : s ? -Math.PI / 2 : Math.PI / 2);
      const glow = new THREE.MeshBasicMaterial({ map: beam, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false });
      const light = this.lab.add(new THREE.CylinderGeometry(PLATE * 0.95, PLATE * 0.95, 5, 4, 1, true).rotateY(Math.PI / 4), glow, x, UP + 2.55, z);
      light.renderOrder = 5;
      return { s, k, base, top, mat, glow };
    }));
  }

  buildButtons() {
    const steel = this.lab.mat('steel');
    this.buttons = BUTTONS.map((b, s) => {
      const o = s ? 1 : -1;
      const face = GLASS + o * 0.6;
      const box = this.lab.add(new THREE.BoxGeometry(0.46, 1.1, 1.1), this.game.lambert({ color: 0xd98aa2 }), GLASS + o * 0.37, UP + 0.55, b.z);
      const collar = this.lab.add(new THREE.CylinderGeometry(0.42, 0.44, 0.1, 12).rotateZ(Math.PI / 2), steel, face + o * 0.03, UP + 0.72, b.z);
      const red = this.basic({ color: PINK });
      const cap = this.lab.add(new THREE.CylinderGeometry(0.31, 0.33, 0.2, 12).rotateZ(Math.PI / 2), red, face + o * 0.13, UP + 0.72, b.z);
      return { all: [box, collar, cap], red, cap, x: cap.position.x, o };
    });
    // where the two of them wait
    const heart = canvas(64, 64, (c) => {
      heartPath(c, 32, 33, 28);
      c.fillStyle = '#ffffff';
      c.fill();
    });
    this.spot = this.lab.add(new THREE.PlaneGeometry(5.4, 5.4), this.basic({ map: heart, transparent: true, alphaTest: 0.5 }), GLASS, UP + 0.075, HEART.z);
    this.spot.rotation.x = -Math.PI / 2;
  }

  // Gas and fire: puffs and flames all over a side, that go down while somebody's seeing to it
  buildHurts() {
    this.hurts = [0, 1].map((s) => {
      const puff = new THREE.MeshBasicMaterial({ map: this.lab.puff, color: 0x86e04a, transparent: true, opacity: 0, depthWrite: false });
      const place = (m, y) => {
        m.position.set(byGlass(s, 1.4 + rnd() * 11.6), UP + y, WARD.z1 - 1.5 - rnd() * 29);
        m.visible = false;
        return m;
      };
      const gas = Array.from({ length: 16 }, () => place(this.lab.add(new THREE.PlaneGeometry(1, 1), puff), 0.7 + rnd() * 1.4));
      const fire = Array.from({ length: 20 }, () => place(this.lab.add(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), this.lab.flameMats[0]), 0));
      return { puff, gas, fire, k: 0 };
    });
  }

  // --- What happens ------------------------------------------------------------------------
  event(e) {
    if (e.k === 'together') this.meet = { n: e.n, t: 0 };
  }

  // A couple who've got together: two figures (cast.js), in what they had on, who run into each other's arms and then dance
  join(fit, k, fresh) {
    const a = castModel('intern');
    if (!a) return null;
    const two = [0, 1].map((s) => {
      const f = new CastFigure(a, (o) => this.game.lambert(o));
      this.lab.root.add(f.root);
      const bones = {};
      f.root.traverse((o) => o.isBone && (bones[o.name] = o));
      for (const [bit, socket] of [[1, 'HeadSocket'], [2, 'HeadSocket'], [4, 'HeadSocket'], [8, 'HeadSocket'], [16, 'NeckSocket'], [32, 'HandSocket']]) {
        if (!(fit & bit) || !bones[socket]) continue;
        let mesh = null;
        castModel('fit' + bit)?.traverse((o) => o.isMesh && (mesh = o));
        if (!mesh) continue;
        const map = mesh.material.map;
        const m = new THREE.Mesh(mesh.geometry, this.game.lambert({ map, side: THREE.DoubleSide, alphaTest: bit & 36 ? 0.5 : 0, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.32 }));
        m.userData.shared = true;
        m.scale.setScalar({ 1: 1.35, 2: 1.15, 4: 2.1, 8: 1.35, 16: 2.3, 32: 1.1 }[bit]);
        bones[socket].add(m);
      }
      const off = byGlass(s, HEART.x);
      return { f, s, x: fresh ? off : null, z: HEART.z, yaw: 0 };
    });
    return { two, k, t: fresh ? 0 : 9 };
  }
  // where couple k dances: out of the way by the way out, then in a ring in the middle once the glass is up
  floor(k, dance, time) {
    if (!dance) return [[GLASS - 4.2, -75.4], [GLASS + 4.2, -75.4], [GLASS, HEART.z]][k % 3];
    const a = time * 0.22 + (k * Math.PI * 2) / 3;
    return [GLASS + 3 * Math.cos(a), HALL.z + 3 * Math.sin(a)];
  }
  movePairs(q, time, dt) {
    const want = q && !q.o ? q.dn : [];
    while (this.pairs.length > want.length || (this.pairs.length && this.pairs[0].fit !== want[0])) for (const o of this.pairs.pop().two) o.f.root.removeFromParent(), o.f.dispose();
    while (this.pairs.length < want.length) {
      const k = this.pairs.length;
      const p = this.join(want[k], k, this.meet?.n === k + 1);
      if (!p) return;
      this.pairs.push(Object.assign(p, { fit: want[k] }));
      this.meet = null;
    }
    for (const p of this.pairs) {
      p.t += dt;
      const [cx, cz] = this.floor(p.k, q.t === 3, time);
      p.x = p.x === undefined ? (p.t < 5 ? GLASS : cx) : p.x;
      p.z = p.z === undefined ? (p.t < 5 ? HEART.z : cz) : p.z;
      if (p.t > 2.2) {
        const [dx, dz] = [cx - p.x, cz - p.z];
        const d = Math.hypot(dx, dz);
        const step = Math.min(d, 2.6 * dt);
        if (d > 0.01) (p.x += (dx / d) * step), (p.z += (dz / d) * step);
      }
      // (into each other's arms, then round and round)
      const near = 0.47 + 0.9 * Math.max(0, 1 - p.t / 0.8);
      const a = p.t < 2.2 ? 0 : (p.t - 2.2) * 1.1;
      for (const o of p.two) {
        const e = o.s ? 1 : -1;
        const root = o.f.root;
        root.position.set(p.x + e * near * Math.cos(a), UP + 0.03 * Math.abs(Math.sin(time * 4.4)), p.z + e * near * Math.sin(a));
        root.rotation.y = Math.atan2(-e * Math.cos(a), -e * Math.sin(a));
        root.rotation.z = 0.07 * Math.sin(time * 2.2 + p.k);
        o.f.locomote(p.t < 0.8 ? 2 : 0.9, false);
        o.f.update(dt);
      }
    }
  }

  update(q, time, dt, zone) {
    const inside = zone >= 2 || (zone === 1 && q);
    this.ring.visible = this.glass.visible = inside;
    if (!inside) return;
    const eye = this.game.camera.position;
    // the rooms: only the two you can see, unless they're going round
    const spin = q?.sp;
    const at = (q?.r ?? 0) + (spin ? spin[0] * (spin[1] < 0.5 ? 2 * spin[1] ** 2 : 1 - 2 * (1 - spin[1]) ** 2) : 0);
    this.turned = spin ? at : this.turned === undefined || Math.abs(at - this.turned) > 0.5 ? at : this.turned + (at - this.turned) * Math.min(1, dt * 8);
    this.ring.rotation.y = -(this.turned * Math.PI) / 2;
    this.rooms.forEach((g, k) => (g.visible = Math.abs(Math.cos(((k - this.turned) * Math.PI) / 2)) > (spin ? 0.3 : 0.7)));
    this.drum.forEach((m) => (m.visible = Boolean(spin)));
    // the glass goes up for the first dance
    const lift = q?.t === 3 ? 8 : 0;
    this.up += Math.max(-dt * 8, Math.min(dt * 2.6, lift - this.up));
    this.glass.position.y = this.up;
    for (const b of this.buttons) for (const m of b.all) m.visible = this.up < 0.5;
    this.hearts.forEach((m, k) => {
      const on = q && k < q.n;
      const now = q?.rd && k === q.n;
      m.material.color.set(on ? 0xff5a90 : now && Math.sin(time * 9) > 0 ? 0xffc0d4 : 0x4a3a42);
      m.scale.setScalar(on ? 1.05 + 0.07 * Math.sin(time * 4 + k) : 0.9);
    });

    // the buttons, and the heart on the floor
    this.buttons.forEach((b, s) => {
      const hit = q?.bt[s];
      b.red.color.set(hit ? 0xffffff : q?.rd ? (Math.sin(time * 14) > 0 ? 0xff9ac0 : 0xff2a6a) : 0x5a2a3a);
      b.cap.position.x = b.x - b.o * (hit ? 0.1 : 0);
    });
    this.spot.material.color.set(q?.rd ? 0xff5a90 : 0x6a3044).multiplyScalar(q?.rd ? 0.8 + 0.2 * Math.sin(time * 6) : 1);
    this.spot.visible = q?.t !== 3;

    // the plates: lit when there's a reason to stand on one, with a beam over it
    for (const p of this.plates) {
      const other = 1 - p.s;
      let on = 0;
      let color = 0xffffff;
      if (p.k === 'back' || p.k === 'on') {
        const stood = q && q.t === 2 && q.ar[p.s] & (p.k === 'back' ? 1 : 2);
        on = q?.t === 2 && !spin ? (stood ? 1.4 : 0.8) : 0;
        color = ARROWS[p.k];
      } else if (p.k === 'cure') {
        const hz = q?.t === 1 ? q.hz[other] : null;
        p.mat.map = this.icons[hz ?? 'off'];
        on = hz ? (q.cu[other] ? 1.4 : 0.9 + 0.5 * Math.sin(time * 6)) : 0;
        color = hz === 'gas' ? 0x6aff8a : hz === 'fire' ? 0x6ab4ff : 0xffe07a;
      } else on = q?.md[p.s] && !q.o && q.t !== 3 ? 0.35 : 0;
      p.mat.color.setScalar(on ? Math.min(1, 0.55 + 0.45 * on) : 0.22);
      p.glow.color.set(p.k === 'med' ? 0xff6a7a : color);
      p.glow.opacity = 0.34 * on * (p.k === 'med' ? 0.4 : 1);
      p.top.visible = p.base.visible = q?.t !== 3;
    }

    // what's wrong on each side
    this.hurts.forEach((o, s) => {
      const hz = q?.t === 1 ? q.hz[s] : null;
      const want = hz && !q.cu[s] ? 1 : 0;
      o.k += (want - o.k) * Math.min(1, dt * 2.2);
      const gas = hz === 'gas' && o.k > 0.02;
      const fire = hz === 'fire' && o.k > 0.04;
      o.puff.opacity = 0.26 * o.k;
      o.gas.forEach((m, n) => {
        m.visible = gas;
        if (!gas) return;
        m.scale.setScalar(Math.min(1, Math.hypot(m.position.x - eye.x, m.position.z - eye.z) / 5) * (3 + 1.1 * Math.sin(time * 0.6 + n * 2))); // (none right in your face)
        m.position.x += Math.sin(time * 0.4 + n) * dt * 0.4;
        m.quaternion.copy(this.game.camera.quaternion);
      });
      o.fire.forEach((m, n) => {
        m.visible = fire;
        if (!fire) return;
        m.material = this.lab.flameMats[(Math.floor(time * 11) + n) % 3];
        m.scale.set(1.0, (1.5 + 0.35 * Math.sin(time * 9 + n * 2)) * o.k, 1);
        m.rotation.y = Math.atan2(eye.x - m.position.x, eye.z - m.position.z);
      });
    });
    this.movePairs(q, time, dt);
  }

  // How the light is: what's wrong with side s, for lab.js's lamps
  gloom(q, s) {
    return q?.t === 1 && q.hz[s] === 'dark' ? this.hurts[s].k : 0;
  }
}
