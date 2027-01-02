// Level 4's start, what you see (beehive.js has the rules, beehiveplan.js where everything is): the way down (descent.js), and then the Beehive's ground floor, with the rocket in it where it came down, and
// the forecourt out the front with the dinotanks waiting on it. Wellington round it all is Codex's (eastbourne.js), turned so that the Beehive's at 0 and the harbour's at -z; in the fight, what of it
// would be in the way is cut out (the Beehive's own ground floor's this file's). The room, the wreck in it and the look of all that is new, and Claude's, NOT approved; everything else is reused:
// the rocket (rocket.js), the tanks as they stand in the white room (plain-tanks.js), the armour and the guns from level 3's last fight (regalia.js, sidearm.js), and what the guns sound like (mix.js).
import * as THREE from 'three';
import { CARD, Descent, FLAME, SMOKE } from './descent.js';
import { Bits } from './office.js';
import { Lab } from './lab.js';
import { Rocket } from './rocket.js';
import { frame, makeHarbour } from './eastbourne.js';
import { pixelTexture } from './ps1.js';
import { plainTanks } from './plain-tanks.js';
import { coat } from './bridal-forge.js';
import { ARMS } from './guns.js';
import { dress as armour } from './regalia.js';
import { suitUp } from './spacesuit.js';
import { heldArm } from './sidearm.js';
import { holdGun } from './party-view.js';
import { createMix, loadBank } from './mix.js';
import { V, clamp, mix, some } from './doomkit.js';
import { TankSounds } from './tank-sound.js';
import { DESKS, DESK_WIDTH, DESK_HEIGHT, BENCHES, HIVE, HIVE_GATE, PARKED } from './beehiveplan.js';

const { PI } = Math;
const H = HIVE;
const CUT_R = 19.9; // m: inside this, Codex's Beehive goes, up to the top of its glass, in the fight
const BACK = 20; // m: how far inland of where it says its Beehive is, it is
const WOOD = ['#6b4325', '#7b4f2c', '#5a381f'];

// What of Codex's is in the way in the fight: its own Beehive, inside this one's walls, and up through where the rocket came in; the corridors; and the forecourt, and out of the doors
const inTheWay = (x, y, z) => (Math.hypot(x, z) < CUT_R + (y < 7.5 ? 0.6 : 0) && y < 18.6) || (Math.hypot(x - H.hole.x, z - H.hole.z) < H.hole.r + 2.4 && y > 0) || (Math.abs(z) < H.side + 1 && Math.abs(x) < H.r + H.hall + 1 && y < 8)
  || (x > H.yard.x0 - 0.8 && x < H.yard.x1 + 0.8 && z > H.yard.z0 - 0.8 && z < -H.r + 1.5 && y < 14);

export class Hive {
  constructor(game) {
    this.game = game;
    this.root = new THREE.Group();
    game.scene.add(this.root);
    // (what game.js asks a Scenery for)
    Object.assign(this, { gated: new Map(), wave: null, escortV: 0, own: [], doors: 0 });
    this.paint = this.keep(game.lambert({ vertexColors: true, side: THREE.DoubleSide }));
    this.glow = this.keep(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false }));
    this.town();
    this.room = new THREE.Group();
    this.root.add(this.room);
    this.hall(), this.wreck(), this.front(), this.tanks();
    this.lights = [new THREE.PointLight(0xff9a4a, 0, 34, 1.4), new THREE.PointLight(0xffb070, 0, 26, 1.5), new THREE.PointLight(0xa8c4ff, 0, 30, 1.2), new THREE.DirectionalLight(0xffd9b0, 0)];
    this.lights[0].position.set(0, 3, 8), this.lights[1].position.set(-9, 4, -6), this.lights[2].position.set(0, 7, 9), this.lights[3].position.set(-0.4, 1, -0.6);
    this.root.add(...this.lights);
    this.descent = new Descent(this);
    this.guns = new HiveGuns(this);
    this.show('hive');
  }
  keep(o) { this.own.push(o); return o; }

  // --- Wellington: Codex's, turned and moved so the Beehive's where this room is ---
  town() {
    const at = frame(21);
    const [cx, cy, cz] = at(-95, 0, 0), [ox, , oz] = at(0, 0, 0), [lx, , lz] = at(-94, 0, 0);
    void ox, void oz;
    // (out from the Beehive, towards the road and the harbour: that's -z, here)
    const out = V(cx - lx, 0, cz - lz).normalize().negate();
    const q = new THREE.Quaternion().setFromUnitVectors(out, V(0, 0, -1));
    const g = (this.wellington = new THREE.Group());
    makeHarbour(g, this.game.ps1);
    g.quaternion.copy(q), g.position.copy(V(cx, cy, cz).applyQuaternion(q).negate()), (g.position.z -= BACK), g.updateMatrixWorld(true);
    // (and a copy of it without what's in the way in the fight: its own Beehive, inside this one's walls; and in front of the doors, the steps and the lawn, where the forecourt and the tanks are)
    this.whole = [], this.cut = [];
    const p = V(), m = new THREE.Matrix4();
    for (const o of [...g.children]) {
      if (!o.isMesh || o.layers.mask !== 1) continue;
      const a = o.geometry.attributes, pos = a.position.array, col = a.color?.array;
      if (!col || o.geometry.index) continue;
      m.copy(o.matrixWorld);
      const [kp, kc] = [[], []];
      // (a big triangle only some of which is in the way is cut up, till what goes is only what's in the way)
      const keep = (t, k, deep) => {
        const lo = [0, 1, 2].map((a) => Math.min(t[0][a], t[1][a], t[2][a])), hi = [0, 1, 2].map((a) => Math.max(t[0][a], t[1][a], t[2][a]));
        const by = (m) => hi[0] > H.yard.x0 - 9 - m && lo[0] < H.yard.x1 + 3 + m && hi[2] > H.yard.z0 - 3 - m && lo[2] < H.r + 6 + m && lo[1] < 60;
        const near = by(0), size = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]);
        // (and nothing very big anywhere round here: one that goes from in front of you to a long way behind you shows through the walls)
        if (deep < 9 && size > 2.2 && (near || (size > 14 && by(50)))) {
          const half = (a, b) => a.map((v, n) => (v + b[n]) / 2);
          const far = (a, b) => (t[a][0] - t[b][0]) ** 2 + (t[a][1] - t[b][1]) ** 2 + (t[a][2] - t[b][2]) ** 2;
          // (across its longest side)
          const d = [far(0, 1), far(1, 2), far(2, 0)], a = d.indexOf(Math.max(...d)), b = (a + 1) % 3, e = (a + 2) % 3;
          const [tm, km] = [half(t[a], t[b]), half(k[a], k[b])];
          return keep([t[a], tm, t[e]], [k[a], km, k[e]], deep + 0.5), keep([tm, t[b], t[e]], [km, k[b], k[e]], deep + 0.5);
        }
        const [x, y, z] = [0, 1, 2].map((a) => (t[0][a] + t[1][a] + t[2][a]) / 3);
        if (near && inTheWay(x, y, z)) return;
        for (const q of t) kp.push(...q);
        for (const q of k) kc.push(...q);
      };
      for (let i = 0; i < pos.length; i += 9) {
        const t = [0, 3, 6].map((j) => p.set(pos[i + j], pos[i + j + 1], pos[i + j + 2]).applyMatrix4(m).toArray());
        keep(t, [0, 3, 6].map((j) => [col[i + j], col[i + j + 1], col[i + j + 2]]), 0);
      }
      const c = new THREE.BufferGeometry();
      c.setAttribute('position', new THREE.Float32BufferAttribute(kp, 3)), c.setAttribute('color', new THREE.Float32BufferAttribute(kc, 3));
      const copy = new THREE.Mesh(this.keep(c), o.material);
      this.root.add(copy);
      this.whole.push(o), this.cut.push(copy);
    }
    this.root.add(g);
    // (and the harbour, in the fight: only what's out past the shore)
    this.bay = new THREE.Mesh(this.keep(new THREE.PlaneGeometry(1400, 600, 56, 24).rotateX(-PI / 2).translate(0, -1.6, -400)), this.keep(this.game.lambert({ color: 0x1f3a4a })));
    this.root.add(this.bay);
  }
  // Which Wellington: 'town', the way down's, all of it; 'hive', the Beehive's, round this room; or neither (up in the air)
  show(which) {
    for (const o of this.whole) o.visible = which === 'town';
    for (const o of this.cut) o.visible = which === 'hive';
    this.room.visible = this.bay.visible = which === 'hive';
  }

  // Beehive marble, pendant lights and hanging textiles around a fictional
  // debating floor. Batch the small fittings with the same PS1 materials.
  fittings() {
    const b = new Bits(), lit = new Bits(), gold = '#dfa753', oak = '#a06032', dark = '#38221d';
    const ring = (a, r, y, c) => b.add(new THREE.RingGeometry(a, r, 64, 2).rotateX(-PI / 2).translate(0, y, -2), c);
    ring(0, 8.8, 0.04, '#16423a');
    ring(8.8, 9, 0.04, gold);
    ring(8.35, 8.45, 0.05, '#b6944d');
    ring(2.5, 2.58, 0.05, gold);
    ring(2.58, 2.8, 0.05, '#0c2925');
    // A silver fern woven down the centre.
    for (let k = 0; k < 12; k++) {
      const z = -0.24 - k * 0.31, width = 1.2 - 0.8 * (k / 11) ** 3;
      for (const s of [-1, 1]) b.add(new THREE.PlaneGeometry(width, 0.18).rotateX(-PI / 2)
        .rotateY(s * 0.48).translate(s * width * 0.46, 0.06, z), '#a0b59a');
    }
    for (const [x, z, length] of DESKS) {
      const s = Math.sign(x), h = DESK_HEIGHT;
      const part = (u, w, y, top, v, d, color) => b.box(x + s * u - w/2, x + s * u + w/2, y, top, z + v - d/2, z + v + d/2, color);
      part(-0.42, 0.66, 0, h - 0.1, 0, length, oak);
      part(-0.42, 0.81, h - 0.1, h, 0, length, '#e2ad68');
      part(0, DESK_WIDTH, 0.07, 0.18, 0, length, dark);
      const n = Math.round(length);
      for (let j = 0; j < n; j++) {
        const v = length * ((j + 0.5) / n - 0.5);
        part(-0.76, 0.04, 0.28, 0.86, v, 0.79, '#70391e');
        part(-0.79, 0.04, 0.33, 0.81, v, 0.69, '#965328');
        part(0.37, 0.7, 0.18, 0.46, v, 0.76, '#123434');
        part(0.37, 0.7, 0.46, 0.54, v, 0.74, '#267975');
        part(0.73, 0.16, 0.48, h, v, 0.74, '#206460');
        part(0.73, 0.18, h, h+0.035, v, 0.76, gold);
        part(-0.36, 0.34, h, h+0.018, v, 0.26, '#fff1ce');
        part(-0.75, 0.1, h, h+0.12, v-0.29, 0.12, dark);
        b.bar(V(x-s*0.75,h+0.12,z+v-0.29), V(x-s*0.5,h+0.31,z+v-0.29), 0.023, dark);
      }
    }
    // Faceted landscape tapestry, with light and shade on alternating pleats.
    const tapestry = this.keep(pixelTexture(128, c => {
      for (let x = 0; x < 128; x++) {
        const hill = Math.sin(x/15)*18 + Math.abs(x-64)*0.27;
        for (const [y, color] of [[0,'#183843'],[17+hill,'#33767c'],[44-hill/2,'#edac50'],
          [50-hill/2,'#c46437'],[71+hill,'#204859'],[99+Math.cos(x/9)*14,'#0b292f']]) {
          c.fillStyle = color; c.fillRect(x,Math.floor(y),1,128);
        }
        c.fillStyle = x%4 ? '#fff2' : '#0007'; c.fillRect(x,0,1,128);
      }
    }));
    const cloth = this.keep(this.game.lambert({map:tapestry, side:THREE.DoubleSide}));
    for (const side of [-1,1]) {
      for (const a of [0.84, 2.36]) {
        const g = new THREE.CylinderGeometry(18.7,18.7,4.4,28,1,true,PI-side*a-0.52,1.04).translate(0,3.4,0);
        this.room.add(new THREE.Mesh(this.keep(g), cloth));
      }
    }
    for (let k=0;k<32;k++) {
      const a=k*PI/16, sin=Math.sin(a), cos=-Math.cos(a);
      if (Math.abs(sin)<0.21 || Math.abs(cos)<0.15) continue;
      const block = (r,y,w,h,d,c) => b.add(new THREE.BoxGeometry(w,h,d).rotateY(-a).translate(sin*r,y,cos*r),c);
      block(18.45,3.2,0.42,6.4,0.56,'#ddd0ad');
      for (const y of [0.3,1.12,5.73,6.22]) block(18.43,y,3.66,0.13,0.38,gold);
    }
    // A luminous segmented glass ceiling, shattered over the impact.
    for (let k=0;k<40;k++) {
      const a=k*PI/20, sin=Math.sin(a), cos=-Math.cos(a);
      const radius = cos>0.75 ? 16 : 0.5;
      b.bar(V(sin*radius,6.28,cos*radius), V(sin*19,6.28,cos*19),0.075,'#604934');
      for (const r of [5,10,15]) {
        const x=sin*r,z=cos*r;
        if (Math.hypot(x,z-9)<7.4) continue;
        if (r===15 && k%4===2) {
          b.bar(V(x,4.4,z),V(x,6.4,z),0.048,dark);
          for (const y of [4.42,4.84,5.26]) {
            lit.add(new THREE.CylinderGeometry(0.48,0.35,0.23,12).translate(x,y,z),'#ffe3a0');
            b.add(new THREE.CylinderGeometry(0.36,0.37,0.17,12).translate(x,y+0.2,z),dark);
          }
        }
        lit.add(new THREE.RingGeometry(r-1.05,r+1.05,3,1,a+0.012,PI/20-0.024)
          .rotateX(-PI/2).rotateY(PI/2).translate(0,6.35,0),r===10?'#948271':'#c8b59b');
      }
    }
    b.box(-3.7,3.7,4.34,6.39,-18.98,-18.44,dark);
    for (const y of [4.4,6.24]) b.box(-3.75,3.75,y,y+0.1,-18.5,-18.35,gold);
    const sign = this.keep(pixelTexture(128,c=>{
      c.fillStyle='#ffedbd'; c.font='bold 19px sans-serif'; c.textAlign='center';
      c.fillText('PĀREMATA',64,68);
    }));
    this.room.add(new THREE.Mesh(this.keep(new THREE.PlaneGeometry(6,6).translate(0,5.42,-18.3)),
      this.keep(new THREE.MeshBasicMaterial({map:sign,alphaTest:0.5}))));
    this.signal = this.keep(new THREE.MeshBasicMaterial());
    const bars = new Bits();
    for (const s of [-1,1]) bars.box(s*3.4-0.06,s*3.4+0.06,0.3,4.3,-18.8,-18.67,'#ffffff');
    this.room.add(bars.mesh(this.signal),b.mesh(this.paint),lit.mesh(this.glow));
  }

  // --- Its ground floor: round, and panelled ---
  hall() {
    const { r, high, thick } = H;
    const wood = this.keep(pixelTexture(64, (c) => {
      for (let x = 0; x < 64; x += 8) (c.fillStyle = WOOD[(x / 8) % 3]), c.fillRect(x, 0, 8, 64), (c.fillStyle = '#2f1d10'), c.fillRect(x, 0, 1, 64);
      c.fillStyle = '#3a2413', c.fillRect(0, 30, 64, 3), (c.fillStyle = '#9b7040'), c.fillRect(0, 33, 64, 1);
    }, true));
    wood.repeat.set(26, 1);
    const stone = this.keep(pixelTexture(64, (c) => {
      c.fillStyle = '#b9ae98', c.fillRect(0, 0, 64, 64);
      for (let y = 0; y < 64; y += 16) for (let x = (y / 16) % 2 ? 8 : 0; x < 64; x += 16) (c.fillStyle = (x + y) % 32 ? '#a89d88' : '#c7bda8'), c.fillRect(x, y, 15, 15);
    }, true));
    stone.repeat.set(10, 10);
    const panel = this.keep(this.game.lambert({ map: wood, side: THREE.DoubleSide }));
    const floorM = this.keep(this.game.lambert({ map: stone }));
    // the floor: the room, its corridors, and the forecourt
    const floor = this.keep(new THREE.RingGeometry(0, r + thick, 48, 9).rotateX(-PI / 2));
    const f = new THREE.Mesh(floor, floorM);
    f.position.y = 0.01, this.room.add(f);
    this.fittings();
    // the wall, all the way round but where the doors and the corridors are
    const open = [[0, Math.asin((H.door + 0.6) / r)], [PI / 2, Math.asin((H.side + 0.6) / r)], [-PI / 2, Math.asin((H.side + 0.6) / r)]];
    const arcs = [];
    let from = open[0][1];
    for (const [a, w] of [[PI / 2, open[1][1]], [PI, 0], [PI * 1.5, open[2][1]], [PI * 2, open[0][1]]]) arcs.push([from, a - w]), (from = a + w);
    for (const [a0, a1] of arcs) {
      if (a1 <= a0) continue;
      // (three.js goes round from +z; this room's angles go round from -z)
      const g = this.keep(new THREE.CylinderGeometry(r, r, high, Math.ceil((a1 - a0) * 10), 1, true, PI - a1, a1 - a0).translate(0, high / 2, 0));
      this.room.add(new THREE.Mesh(g, panel));
      const out = this.keep(new THREE.CylinderGeometry(r + thick, r + thick, high, Math.ceil((a1 - a0) * 10), 1, true, PI - a1, a1 - a0).translate(0, high / 2, 0));
      this.room.add(new THREE.Mesh(out, this.keep(this.game.lambert({ color: 0xcabfa6, side: THREE.DoubleSide }))));
    }
    // the ceiling, and the hole the rocket made in it
    const sky = new THREE.Shape();
    sky.absarc(0, 0, r + thick, 0, PI * 2, false);
    const hole = new THREE.Path();
    for (let k = 0; k <= 18; k++) { const a = (k / 18) * PI * 2, j = H.hole.r * (0.82 + 0.3 * some(k, 3)); k ? hole.lineTo(H.hole.x + Math.cos(a) * j, H.hole.z + Math.sin(a) * j) : hole.moveTo(H.hole.x + j, H.hole.z); }
    sky.holes.push(hole);
    const lid = this.keep(new THREE.ShapeGeometry(sky, 48).rotateX(PI / 2).translate(0, high, 0));
    this.room.add(new THREE.Mesh(lid, this.keep(this.game.lambert({ color: 0xe6dcc6, side: THREE.DoubleSide }))));
    const b = new Bits();
    // the pillars, with the two the rocket took out lying about
    for (let k = 0; k < H.pillars; k++) {
      const a = (k / H.pillars) * PI * 2 + PI / H.pillars, [x, z] = [Math.sin(a) * H.ring, -Math.cos(a) * H.ring];
      if (z > 3 && Math.abs(x) < 6) { b.add(new THREE.CylinderGeometry(H.pillar, H.pillar, 5, 10).rotateZ(PI / 2 - 0.2).rotateY(a).translate(x * 1.46, 0.45, z + 0.4), '#c8bfad'); continue; }
      b.add(new THREE.CylinderGeometry(H.pillar, H.pillar * 1.1, high, 12).translate(x, high / 2, z), '#cfc6b2').add(new THREE.CylinderGeometry(H.pillar * 1.35, H.pillar * 1.35, 0.3, 12).translate(x, 0.15, z), '#9c917d').add(new THREE.CylinderGeometry(H.pillar * 1.3, H.pillar * 1.1, 0.35, 12).translate(x, high - 0.18, z), '#9c917d');
    }
    // the corridors: panelled, and what's come down at the end of each
    for (const s of [-1, 1]) {
      const [a, c] = s < 0 ? [-(r + H.hall), -(r - 0.5)] : [r - 0.5, r + H.hall];
      b.box(a, c, 0, high, -H.side - 0.5, -H.side, '#6b4325').box(a, c, 0, high, H.side, H.side + 0.5, '#6b4325').box(a, c, high, high + 0.2, -H.side - 0.5, H.side + 0.5, '#d9cfb9').box(a, c, 0.01, 0.03, -H.side, H.side, '#5a1f24');
      const end = s < 0 ? a : c;
      for (let k = 0; k < 9; k++) b.box(end - s * (0.2 + 1.4 * some(k, 5)) - 0.7, end - s * (0.2 + 1.4 * some(k, 5)) + 0.7, 0, 0.6 + 2.6 * some(k, 6), -H.side + 0.5 * k - 0.6, -H.side + 0.5 * k + 0.2, k % 2 ? '#8d8370' : '#4a3020');
    }
    // between the pillars: benches, a desk on its side, papers everywhere
    for (const a of BENCHES) {
      const [x, z] = [Math.sin(a) * 16.6, -Math.cos(a) * 16.6];
      b.add(new THREE.BoxGeometry(3.2, 0.5, 0.8).rotateY(-a).translate(x, 0.45, z), '#4a2c16').add(new THREE.BoxGeometry(3.2, 0.7, 0.12).rotateY(-a).translate(x + Math.sin(a) * 0.4, 0.9, z - Math.cos(a) * 0.4), '#4a2c16');
    }
    b.add(new THREE.BoxGeometry(2.6, 1.1, 1.2).rotateZ(PI / 2).rotateY(0.6).translate(-6.5, 1.3, 2.5), '#5c3a20');
    for (let k = 0; k < 120; k++) { const [x, z] = [(some(k, 7) - 0.5) * 30, (some(k, 8) - 0.5) * 30]; if (Math.hypot(x, z) < r - 1) b.add(new THREE.PlaneGeometry(0.21, 0.3).rotateX(-PI / 2).rotateY(some(k, 9) * 6).translate(x, 0.08 + 0.004 * (k % 5), z), '#f1ece0'); }
    this.room.add(b.mesh(this.paint));
    // up through the hole: the floors above, broken off, with the fire's smoke going up through them
    const up = new Bits();
    for (let j = 1; j <= 4; j++) for (let k = 0; k < 16; k++) { const a = (k / 16) * PI * 2, d = H.hole.r + 0.2 + 1.8 * some(j * 20 + k, 4); up.add(new THREE.BoxGeometry(2.4, 0.35, 1.6 + 2 * some(k, j)).rotateY(-a).translate(H.hole.x + Math.cos(a) * d, high + j * 3.6, H.hole.z + Math.sin(a) * d), j % 2 ? '#9d9282' : '#6e655a'); }
    this.room.add(up.mesh(this.paint));
    this.room.add(new THREE.Mesh(this.keep(new THREE.CylinderGeometry(H.hole.r + 2.6, H.hole.r + 2.6, 15, 24, 1, true).translate(H.hole.x, high + 7.5, H.hole.z)), this.keep(this.game.lambert({ color: 0x3a3430, side: THREE.DoubleSide }))));
    this.u = { T: { value: 0 }, open: { value: 0 } };
// (up the hole, from where it came down)
    this.column = new THREE.Mesh(CARD, this.keep(new THREE.ShaderMaterial({ ...SMOKE, fog: false, uniforms: { T: this.u.T, burn: { value: 0.8 }, id: { value: 0.3 } } })));
    this.column.position.set(H.hole.x, 1, H.hole.z + 2), this.column.scale.set(4.6, 26, 1), (this.column.frustumCulled = false);
    this.room.add(this.column);
  }
  // The rocket, where it came in: nose first through the floor, tail up out of the hole, still burning
  wreck() {
    const game = this.game;
    const lab = Object.assign(Object.create(Lab.prototype), { game, root: this.room, mats: new Map(), parts: new Map() });
    const R = Object.assign(Object.create(Rocket.prototype), { game, lab, paint: this.paint, space: new THREE.Group() });
    const body = R.build();
    for (const b of R.boosters ?? []) b.visible = false;
    const box = new THREE.Box3().setFromObject(body), size = box.getSize(V());
    const ship = (this.ship = new THREE.Group());
    body.position.set(0, -box.min.y, 0);
    ship.add(body);
    const k = 23 / size.y;
    // (upside down: its engines are up out of the ceiling, and it's gone into the floor nose first, leaning back into the room)
    ship.scale.setScalar(k), ship.rotation.set(PI - 0.44, 0.2, 0), ship.position.set(0.4, 18.2, 4.6);
    this.room.add(ship);
    // what it's torn up, round where it went in
    const b = new Bits();
    // Buckled skin and exposed, glowing seams, in the rocket's own coordinates.
    const skin = new Bits(), heat = new Bits();
    for (let k = 0; k < 14; k++) {
      const a = k * PI / 7, length = 1 + some(k, 21) * 3;
      const patch = (bits, radius, y, w, h, tilt, color) => bits.add(
        new THREE.BoxGeometry(w,h,0.18).rotateX(tilt).translate(0,y,radius).rotateY(a),color);
      patch(skin, 2.89, 28, 1.24, 2.9, 0, '#282329');
      patch(heat, 3.02, 27.4, 0.91, 0.14, 0, '#ff641c');
      patch(skin, 3.1, 28.4, 1.06, length, 0.4, k%3 ? '#81736a' : '#ad4031');
      patch(skin, 3.34, 25.1, 0.34, 2.3, -0.29, '#545055');
    }
    ship.add(skin.mesh(this.paint),heat.mesh(this.glow));
    // Torn ceiling slab, reinforcement and hanging wires around the breach.
    const edge = (n, dy, offset=0) => {
      const a = n * PI / 9, r = H.hole.r * (0.82 + 0.3 * some(n%18,3)) + offset;
      return V(Math.cos(a)*r,H.high+dy,H.hole.z+Math.sin(a)*r);
    };
    const sparks = new Bits();
    for (let k = 0; k < 18; k++) {
      const p = edge(k,0), q = edge(k+1,0);
      b.bar(p,q,0.34,k%2 ? '#615044' : '#423636');
      b.bar(edge(k,0,0.6),edge(k,-0.45,-0.9),0.065,'#41332d');
      if (k%3 !== 1) continue;
      const bend = edge(k,-1.15,-0.55), end = edge(k,-1.6-some(k,23),-0.4);
      b.bar(p,bend,0.046,'#161519').bar(bend,end,0.046,'#161519');
      for (let j=0;j<7;j++) {
        const tip = end.clone().add(V(some(j,12)-0.5,-some(j,k),some(j,13)-0.5));
        sparks.bar(tip,tip.clone().add(V(0.03,-0.1,0)),0.017,j%2?'#ff7323':'#ffec99');
      }
    }
    this.room.add(sparks.mesh(this.glow));
    // Cracks run beyond the slabs but stay flush with the floor.
    for (let i=0;i<13;i++) {
      const angle = PI + i*PI/12;
      let p = V(3*Math.cos(angle),0.07,13.5+3*Math.sin(angle));
      for (let j=0;j<5;j++) {
        const a = angle + some(i,j)-0.5;
        const q = p.clone().add(V(1.26*Math.cos(a),0,1.26*Math.sin(a)));
        b.bar(p,q,0.085-j*0.016,'#30241f');
        p=q;
      }
    }
    for (let n = 0; n < 40; n++) { const a = some(n, 11) * PI * 2, d = 3 + 4 * some(n, 12); b.add(new THREE.BoxGeometry(0.6 + 1.6 * some(n, 13), 0.2 + 0.5 * some(n, 14), 0.5 + 1.4 * some(n, 15)).rotateY(a * 3).rotateX(some(n, 16) - 0.5).translate(Math.cos(a) * d, 0.2, 13.5 + Math.sin(a) * d * 0.8), n % 3 ? '#8f8573' : '#3c3631'); }
    b.add(new THREE.CylinderGeometry(4.6, 5.4, 0.5, 20).translate(0, 0.05, 13.5), '#2b2521');
    this.room.add(b.mesh(this.paint));
    // fire, round the front of it and in bits of it about the room
    this.flames = [[-1.4, 0, 10.2, 2.2, 3.4], [-2.6, 0, 14.6, 2, 3.4], [2.8, 0, 13.2, 1.8, 3], [-8.2, 0, 9, 1.1, 1.9], [9.4, 1, 6, 0.9, 1.6], [-5.4, 0, -9.5, 0.8, 1.4], [0.4, 17, 4, 2.4, 5]].map(([x, y, z, w, h], k) => {
      const m = new THREE.Mesh(CARD, this.keep(new THREE.ShaderMaterial({ ...FLAME, fog: false, uniforms: { T: this.u.T, burn: { value: 1 }, id: { value: some(k, 17) } } })));
      m.position.set(x, y, z), m.scale.set(w * 0.8, h, 1), (m.frustumCulled = false), this.room.add(m);
      return m;
    });
  }
  // The front doors, and out the front: the forecourt, and the outside of this floor (Codex's is gone, in the fight)
  front() {
    const { r, door, high } = H;
    const b = new Bits();
    // (the frame the doors are in; they're separate, to open)
    b.box(-door - 0.4, -door, 0, high - 0.6, -r - 0.9, -r + 0.2, '#3c2412').box(door, door + 0.4, 0, high - 0.6, -r - 0.9, -r + 0.2, '#3c2412').box(-door - 0.4, door + 0.4, high - 1, high - 0.6, -r - 0.9, -r + 0.2, '#3c2412');
    // the forecourt: paving, with the joints showing
// (in pieces, and not in one: anything that goes from in front of you to a long way behind you shows through what's on top of it)
    const pieces = (x0, x1, z0, z1, size, at) => { const [nx, nz] = [Math.round((x1 - x0) / size), Math.round((z1 - z0) / size)], [dx, dz] = [(x1 - x0) / nx, (z1 - z0) / nz]; for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) at(x0 + i * dx, x0 + (i + 1) * dx, z0 + k * dz, z0 + (k + 1) * dz); };
    pieces(H.yard.x0 - 3, H.yard.x1 + 3, H.yard.z0 - 3, -r - 1, 6, (x0, x1, z0, z1) => b.box(x0, x1, -0.4, -0.12, z0, z1, '#8d836e'));
    pieces(H.yard.x0, H.yard.x1, H.yard.z0, -r - 0.9, 4, (x0, x1, z0, z1) => b.box(x0 + 0.04, x1 - 0.04, -0.3, 0.005, z0 + 0.04, z1 - 0.04, '#b2a78f'));
    b.box(-door, door, -0.3, 0.005, -r - 0.9, -r + 0.2, '#b2a78f');
    // (low walls round it: what stops you going further)
    for (const x of [H.yard.x0, H.yard.x1]) b.box(x - 0.5, x + 0.5, 0, 1.1, H.yard.z0, -r - 2, '#9a8f79');
    b.box(H.yard.x0, H.yard.x1, 0, 1.1, H.yard.z0 - 0.5, H.yard.z0 + 0.5, '#9a8f79');
    // the outside of the floor it's on: the podium, in the same stone as Codex's
    this.room.add(new THREE.Mesh(this.keep(new THREE.CylinderGeometry(r + H.thick + 0.02, r + H.thick + 0.5, high + 0.2, 56, 1, true, PI + Math.asin((door + 0.6) / r), PI * 2 - 2 * Math.asin((door + 0.6) / r)).translate(0, (high + 0.2) / 2 - 0.2, 0)), this.keep(this.game.lambert({ color: 0xb6ab94, side: THREE.DoubleSide }))));
    this.room.add(b.mesh(this.paint));
    const glass = this.keep(new THREE.MeshBasicMaterial({ color: 0x7fa6b8, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    const wood = this.keep(this.game.lambert({ color: 0x4b2c16 }));
    this.leaves = [-1, 1].map((s) => {
      const g = new THREE.Group();
      const w = door - 0.05;
      const frame_ = new Bits().box(-w / 2, w / 2, 0, 0.3, -0.06, 0.06, '#4b2c16').box(-w / 2, w / 2, high - 1.3, high - 1, -0.06, 0.06, '#4b2c16').box(-w / 2, -w / 2 + 0.2, 0, high - 1, -0.06, 0.06, '#4b2c16').box(w / 2 - 0.2, w / 2, 0, high - 1, -0.06, 0.06, '#4b2c16').box(-0.05, 0.05, 1.1, 1.2, -0.12, 0.12, '#c9a34c');
      g.add(frame_.mesh(this.paint), new THREE.Mesh(this.keep(new THREE.PlaneGeometry(w - 0.4, high - 1.6).translate(0, (high - 1.3) / 2 + 0.15, 0)), glass));
      g.position.set(s * w / 2, 0, -r - 0.35), (g.userData.s = s), this.room.add(g);
      void wood;
      return g;
    });
  }
  // The eight of them, waiting on the forecourt: as they stand in the white room, unpainted, looking at the doors (hangar.js dresses them the same way)
  tanks() {
    const shapes = plainTanks();
    const skin = this.keep(this.game.lambert(coat(null, false))), steel = this.keep(this.game.lambert(coat(null, true)));
    this.parked = shapes.map((shape, seat) => {
      const [x, z] = PARKED[seat];
      const g = new THREE.Group(), hull = new THREE.Group(), parts = {};
      const put = (to, geo, m = skin) => { const o = new THREE.Mesh(geo, m); return (o.frustumCulled = false), to.add(o), o; };
      for (const q of [...shape.belts, ...shape.wheels]) put(g, q);
      g.add(hull), put(hull, shape.body);
      if (shape.steel) put(hull, shape.steel, steel);
      for (const [name, { shape: q, at, lie }] of Object.entries(shape.parts)) {
        const o = (parts[name] = new THREE.Group());
        o.position.copy(at), hull.add(o);
        const in_ = put(o, q);
        (in_.matrixAutoUpdate = false), in_.matrix.copy(lie);
      }
      parts.Head.add(parts.Jaw), parts.Jaw.position.sub(parts.Head.position);
      // (turned to look at the doors, a bit, from where they are)
      g.position.set(x, 0, z), (g.rotation.y = Math.atan2(-x, -H.r - z)), this.room.add(g);
      // a shadow under it
      const size = shape.box.getSize(V());
      const under = new THREE.Mesh(this.keep(new THREE.CircleGeometry(1, 14).rotateX(-PI / 2)), this.keep(new THREE.MeshBasicMaterial({ color: 0x3c3a38, transparent: true, opacity: 0.4, depthWrite: false })));
      under.scale.set(size.x * 0.56, 1, size.z * 0.5), under.position.set(0, 0.03, 0), g.add(under);
      return { g, parts, seat };
    });
  }

  // --- Each frame ---
  update(d, dt, time, posOf, dogs, gateOn) {
    this.gateOn = gateOn;
    this.descent.update(d, dt);
    const inside = d.st !== 'descent';
    if (inside) this.show('hive'), this.descent.backdrop(time); // (it's all still burning, out there)
    this.room.visible = inside;
    this.u.T.value = time;
    for (const [n, m] of this.flames.entries()) m.scale.y = [3.4, 3.4, 3, 1.9, 1.6, 1.4, 5][n] * (0.85 + 0.15 * Math.sin(time * 5.3 + n * 2) + 0.08 * Math.sin(time * 13 + n));
    const f = 0.85 + 0.15 * Math.sin(time * 9.1) * Math.sin(time * 3.3);
    this.lights[0].intensity = inside ? 26 * f : 0, (this.lights[1].intensity = inside ? 6 * f : 0), (this.lights[2].intensity = inside ? 9 : 0), (this.lights[3].intensity = inside ? 0.7 : 0);
    // (the doors: shut, and then they slide away either side)
    const open = !this.gateOn?.(HIVE_GATE) && d.bh?.o > 0;
    this.signal.color.set(open ? 0x54ffb2 : 0xff5327);
    this.doors += ((open ? 1 : 0) - this.doors) * Math.min(1, dt * 1.6);
    for (const g of this.leaves) g.position.x = g.userData.s * ((H.door - 0.05) / 2 + this.doors * (H.door - 0.3));
    // (the tanks, getting on with it: looking about, and now and then a roar at the doors)
    for (const t of this.parked) {
      const { Head, Jaw, Tail } = t.parts, k = time * 0.7 + t.seat * 1.7;
      const roar = Math.max(0, Math.sin(time * 0.31 + t.seat * 2.2)) ** 18;
      Head.rotation.set(-0.08 - 0.3 * roar + 0.05 * Math.sin(k * 1.3), 0.35 * Math.sin(k * 0.6), 0, 'YXZ');
      Jaw.rotation.set(0.05 + 0.6 * roar, 0, 0), (Tail.rotation.y = 0.15 * Math.sin(k));
    }
    // (three of them, as the doors go: heard, and seen)
    if (this.calls) {
      this.since = (this.since ?? 0) + dt;
      for (const c of this.calls) {
        if (!c.at && this.since >= c[0]) (c.at = time), this.throats()?.roar(c[1], 0.8, clamp((PARKED[c[1]][0] - this.game.pos.x) / 30, -0.8, 0.8), 25);
        if (c.at) this.parked[c[1]].parts.Jaw.rotation.x = 0.05 + 0.6 * clamp((time - c.at) * 6) * clamp((c.at + 2.2 - time) * 3);
      }
    }
    if (this.calls && this.since > 8) this.calls = null, (this.since = 0);
    this.creaks(d, dt);
    this.arm(time, dt);
    this.guns.update(dt);
  }
  film(d, dt) {
    return this.descent.film(d, dt);
  }
  react(e) {
    if (e.k === 'hive') return this.heard(e);
    if (e.k !== 'deck') return;
    const mine = e.p === this.game.net?.myId;
    if (e.what === 'shot') this.guns.shot(e, mine);
    else if (e.what === 'blast') this.guns.slam(e, mine);
    else if (!mine) this.guns.other(e);
    else if (e.what === 'cast' && this.game.net?.isHost) this.guns.mine('cast', e);
  }
  // Another lot of them on its way; and the doors going, with the tanks roaring out there (tank-sound.js: from the pack their own level has)
  heard(e) {
    const s = this.game.sound;
    if (!s) return;
    if (e.what === 'wave') s.sfx('sdRumble', 0.9, 0, 0.7), s.sfx('boxBreak', 0.9, 0.35, 0.6), s.sfx('horde', 0.9, 0.5);
    if (e.what === 'open') s.sfx('gate', 1.1, 0, 0.8), s.sfx('door', 1, 0.15, 0.7), (this.calls = [[1.5, 3], [3.1, 5], [4.4, 1]]), this.throats();
  }
  throats() {
    const s = this.game.sound;
    return (this.tanksound ??= s?.ctx?.state === 'running' ? new TankSounds(s.ctx, s.fx, s.verbIn) : null);
  }
  // It's all still coming down, and burning: in here, and out in the city
  creaks(d, dt) {
    const s = this.game.sound;
    if (!s || d.st !== 'beehive') return;
    this.next = (this.next ?? 1.5) - dt;
    if (this.next > 0) return;
    this.next = 2.5 + 3.5 * Math.random();
    const [name, level, rate] = [['burn', 0.3, 0.5], ['boxBreak', 0.22, 0.6], ['grenade', 0.16, 0.5], ['farSiren', 0.45, 1], ['clang', 0.14, 0.5]][Math.floor(Math.random() * 5)];
    s.sfx(name, level, 0, rate);
  }
  // Everybody else, in their armour, with their gun (as in level 3's last fight: decksview.js arm)
  arm(time) {
    const { game } = this;
    for (const [id, o] of game.remote) {
      const c = game.lastView?.['c:' + id];
      if (!o.figure || !c?.gun) continue;
      if (!o.hive) {
        const who = ARMS[c.gun - 1].who;
        const suit = suitUp(o.figure, game, who);
        const cloth = [];
        o.figure.root.traverse((m) => m.isSkinnedMesh && m.userData.suit && cloth.push(m));
        const kit = suit && armour(o.figure, game, who);
        if (!kit) continue;
        for (const m of cloth) if (![kit.under, kit.over, kit.own].includes(m)) m.visible = false;
        if (suit.hat) suit.hat.visible = false;
        kit.show(true), kit.bare();
        const gun = heldArm(game, c.gun - 1);
        o.figure.root.add(gun);
        o.hive = { kit, gun, shots: c.shots, at: -9 };
      }
      const { kit, gun } = o.hive;
      if (c.shots !== o.hive.shots) (o.hive.shots = c.shots), (o.hive.at = time);
      kit.move(time + id.length, 0.25);
      if (!c.down) holdGun(o.figure, gun, game.lastView[id]?.pitch ?? 0, Math.exp(-20 * (time - o.hive.at)), c);
    }
  }
  air() {
    const D = this.descent;
    if (D.on) return D.dome.visible ? [0x6a4a40, 500, 7000] : [0x000000, 90000, 140000];
    return [0x3a2a24, 40, 420];
  }
  skyLight() {
    return this.descent.on ? [0.9, 0.7] : [0.55, 0.62];
  }
  powerOut() { return false; }
  powerOn() { return []; }
  dispose() {
    this.descent.dispose(), this.guns.dispose();
    this.root.removeFromParent();
    for (const o of this.own) o.dispose?.();
  }
}

// What the guns look and sound like in here: a line of light to wherever it went, a spark where it hit, and the arsenal's own sounds (mix.js, as gunfire.js has them). And your own gun's kick (sidearm.js)
const TRACERS = 90;
class HiveGuns {
  constructor(view) {
    this.view = view;
    this.t = 0;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(TRACERS * 6), 3)), g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(TRACERS * 6), 3));
    this.lines = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    (this.lines.frustumCulled = false), view.root.add(this.lines);
    this.sparks = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.14), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), TRACERS);
    (this.sparks.frustumCulled = false), (this.sparks.count = 0), view.root.add(this.sparks);
    this.fx = [];
  }
  listen() {
    const { sound } = this.view.game;
    if (this.mix || this.asking || !sound?.ctx || sound.ctx.state !== 'running') return;
    this.asking = true;
    loadBank().then((bytes) => !this.gone && ((sound.arsenal ??= createMix(sound.ctx, sound.bed, bytes)), (this.mix = sound.arsenal))).catch((e) => console.warn('guns: no sound', e.message)).finally(() => (this.asking = false));
  }
  get gun() {
    const g = this.view.game.sidearm;
    if (g) g.guns = this;
    return g;
  }
  add(from, to, color, hit) { this.fx.push({ from: from.clone(), to: to.clone(), color: new THREE.Color(color), at: this.t, hit }); if (this.fx.length > TRACERS) this.fx.shift(); }
  // What you do, at once (sidearm.js calls it too, if you aren't the host)
  mine(what, { g, am, b, n, ends }) {
    const i = g - 1;
    if (what === 'shot') {
      this.mix?.shot(i, am, b);
      this.gun?.fired(i);
      const from = this.muzzle();
      for (const e of ends ?? []) this.add(from, V(...e), ARMS[i].colours[4], false);
    } else if (what === 'cast') this.mix?.cast(n), this.gun?.struck(n);
  }
  muzzle() {
    const cam = this.view.game.camera;
    return V(0.22, -0.18, -0.9).applyMatrix4(cam.matrixWorld);
  }
  // What the host says happened
  shot(e, mine) {
    const { game } = this.view;
    const cam = game.camera, i = e.g - 1, color = ARMS[i].colours[4];
    if (mine && game.net.isHost) this.mine('shot', { g: e.g, am: e.am, b: e.b, ends: [] });
    const from = mine ? this.muzzle() : V(...e.from);
    if (!mine) {
      const held = game.remote.get(e.p)?.hive?.gun;
      if (held) held.updateWorldMatrix(true, false), from.set(0, 0, held.userData.tip ?? 0).applyMatrix4(held.matrixWorld);
      this.mix?.at('shot', i, e.b, from, cam);
    }
    for (const [x, y, z, what, , , crit] of e.to) {
      const p = V(x, y, z);
      if (!mine || what > 0) this.add(from, p, what > 0 ? (crit ? 0xffe36a : color) : color, what > 0);
      if (what > 0) this.mix?.impact(p, cam, what === 2, Boolean(crit));
      else if (what === 0) this.mix?.miss(p, cam);
    }
  }
  slam(e, mine) {
    const { game } = this.view;
    if (mine) this.mix?.slam(e.n, e.to.length), this.gun && (this.gun.shake = 1);
    else this.mix?.at('slam', 0, e.n, game.remote.get(e.p)?.group.position ?? V(), game.camera);
    for (const [x, y, z] of e.to) this.add(V(x, y + 0.3, z), V(x, y, z), 0xbfeaff, true);
  }
  other(e) {
    const at = this.view.game.remote.get(e.p)?.group.position;
    if (!at) return;
    this.mix?.at(e.what === 'cast' ? 'cast' : 'load', 0, e.what === 'cast' ? e.n : 0, at, this.view.game.camera);
  }
  update(dt) {
    this.t += dt;
    this.listen();
    void this.gun;
    const pos = this.lines.geometry.attributes.position, col = this.lines.geometry.attributes.color;
    let n = 0, k = 0;
    const m = new THREE.Matrix4(), c = new THREE.Color();
    this.fx = this.fx.filter((f) => this.t - f.at < 0.3);
    for (const f of this.fx) {
      const age = (this.t - f.at) / 0.3, a = 1 - age;
      const tail = f.from.clone().lerp(f.to, clamp(age * 2.2 - 0.2)), head = f.from.clone().lerp(f.to, clamp(age * 3 + 0.35));
      pos.setXYZ(n * 2, tail.x, tail.y, tail.z), pos.setXYZ(n * 2 + 1, head.x, head.y, head.z);
      c.copy(f.color).multiplyScalar(a * 0.8), col.setXYZ(n * 2, c.r * 0.3, c.g * 0.3, c.b * 0.3), col.setXYZ(n * 2 + 1, c.r, c.g, c.b), n++;
      if (f.hit && age > 0.1) m.compose(f.to, new THREE.Quaternion(), V(1, 1, 1).multiplyScalar(mix(1.6, 0.2, age))), this.sparks.setMatrixAt(k, m), this.sparks.setColorAt(k, c.copy(f.color).multiplyScalar(a)), k++;
    }
    for (let j = n; j < TRACERS; j++) pos.setXYZ(j * 2, 0, -999, 0), pos.setXYZ(j * 2 + 1, 0, -999, 0);
    (pos.needsUpdate = true), (col.needsUpdate = true), this.lines.geometry.setDrawRange(0, n * 2);
    this.sparks.count = k, (this.sparks.instanceMatrix.needsUpdate = true);
    if (this.sparks.instanceColor) this.sparks.instanceColor.needsUpdate = true;
  }
  dispose() {
    this.gone = true;
    this.lines.geometry.dispose(), this.lines.material.dispose(), this.sparks.dispose();
  }
}
