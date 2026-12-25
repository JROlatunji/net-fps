// Level 2's first room as the player sees it (three.js), for lab.js: where Dr Quench is teaching his guests to walk before the big day
// (ward.js PRACTICE). An open floor with footprints painted on it to follow, the dressing-up clothes on their rails, chairs still in stacks,
// and what he's written up for them. The glass, the ducts, the buttons and the airlock are the office's (office.js); where things are, level2.js.

import * as THREE from 'three';
import { Bits, Office, V, reseed, rnd } from './office.js';
import { worldBox } from './scenery.js';
import { CHAIRS, PRACTICE, RAILS_OF_CLOTHES, UP, WARD, byGlass, inFrom } from './level2.js';

const CLOTHES = ['#2b2f3a', '#7d2f3c', '#cfc4b2', '#3f5a4a', '#8a6a8c', '#b9b2a6', '#46536b', '#c98aa0'];
const TODAY = { title: 'TODAY', lines: [['k', 28, 20, 76, '1.  Walk'], ['k', 28, 20, 116, '2.  Sit down'], ['k', 28, 20, 156, '3.  Clap'], ['r', 27, 20, 204, 'Nobody gets eaten this time']] };
const STEPS = { title: 'LEFT, THEN RIGHT', lines: [['b', 27, 20, 80, 'not both'], ['k', 27, 20, 126, 'arms are for balance'], ['k', 27, 20, 172, '(all four)'], ['r', 26, 20, 222, 'Well done Aroha! 6 steps!']] };

export class Rehearsal extends Office {
  constructor(lab) {
    super(lab, PRACTICE);
  }
  build() {
    this.buildRoom();
    this.buildTrap();
    this.buildCeiling();
    this.buildGlass();
    this.buildButtons();
    // (nothing under this one)
    this.pit = new THREE.Group();
    this.captives = [];
    this.tanks = { color: new THREE.Color() };
  }

  buildRoom() {
    const W = WARD;
    this.root.add(new THREE.Mesh(worldBox({ x: W.x[0][0], y: UP - 0.06, z: W.z0 }, { x: W.x[1][1], y: UP, z: W.z1 }, 2.4), this.lab.mat('wardfloor')));
    reseed(19);
    const b = new Bits();
    const flat = new Bits();
    for (const s of [0, 1]) {
      const X = (u) => inFrom(s, u);
      // footprints to follow, up the room and back, in two colours: left, right
      const foot = (u, z, turn, color) => {
        flat.add(new THREE.CircleGeometry(0.17, 8).scale(0.62, 1.15, 1).rotateX(-Math.PI / 2).rotateY(turn).translate(X(u), UP + 0.035, z), color);
        flat.add(new THREE.CircleGeometry(0.1, 7).rotateX(-Math.PI / 2).translate(X(u) + 0.26 * Math.sin(turn), UP + 0.035, z + 0.26 * Math.cos(turn)), color);
      };
      for (let k = 0; k < 34; k++) {
        const a = (k / 34) * Math.PI * 2;
        const e = k % 2 ? 0.24 : -0.24;
        const [u, z] = [7.2 + (3.1 + e) * Math.cos(a), -62 + (11 + e) * Math.sin(a)];
        foot(u, z, Math.atan2(-3.1 * Math.sin(a) * (s ? -1 : 1), 11 * Math.cos(a)) + Math.PI, k % 2 ? '#d9a81e' : '#c8506a');
      }
      // a cross to stand on, at the top of the room; and the aisle, marked out in tape
      for (const t of [-1, 1]) flat.add(new THREE.PlaneGeometry(1.3, 0.13).rotateX(-Math.PI / 2).rotateY(t * 0.78).translate(X(7.2), UP + 0.04, -51.5), '#e9e4d6');
      for (const g of [0.75, 2.35]) for (let z = -76; z < -48; z += 1.5) flat.add(new THREE.PlaneGeometry(0.09, 1.1).rotateX(-Math.PI / 2).translate(byGlass(s, g), UP + 0.035, z), '#e9e4d6');
      // the dressing-up clothes
      for (const [u, z, long] of RAILS_OF_CLOTHES) {
        const [z0, z1] = [z - long / 2, z + long / 2];
        for (const q of [z0 + 0.06, z1 - 0.06]) b.bar(V(X(u), UP, q), V(X(u), UP + 1.78, q), 0.03, '#9aa3a6'), b.bar(V(X(u - 0.32), UP + 0.05, q), V(X(u + 0.32), UP + 0.05, q), 0.035, '#6a7274');
        b.bar(V(X(u), UP + 1.78, z0 + 0.06), V(X(u), UP + 1.78, z1 - 0.06), 0.03, '#9aa3a6');
        for (let q = z0 + 0.22, k = 0; q < z1 - 0.2; q += 0.17 + rnd() * 0.12, k++) {
          const h = 0.75 + rnd() * 0.5;
          const color = CLOTHES[Math.floor(rnd() * CLOTHES.length)];
          b.add(new THREE.BoxGeometry(0.5, h, 0.09).rotateY((rnd() - 0.5) * 0.35).translate(X(u), UP + 1.68 - h / 2, q), color);
          b.add(new THREE.ConeGeometry(0.27, 0.16, 4).scale(1, 1, 0.28).translate(X(u), UP + 1.72, q), color);
        }
      }
      // the chairs, still in their stacks
      for (const [u, z] of CHAIRS) for (let k = 0; k < 6; k++) {
        const y = UP + 0.42 + k * 0.13;
        const lean = k * 0.012;
        b.box(X(u) - 0.24 + lean, X(u) + 0.24 + lean, y, y + 0.04, z - 0.22, z + 0.22, k % 2 ? '#7d3f45' : '#8a4a4f');
        b.box(X(u) - 0.24 + lean, X(u) + 0.24 + lean, y + 0.28, y + 0.5, z + 0.2, z + 0.24, k % 2 ? '#7d3f45' : '#8a4a4f');
        if (!k) for (const e of [-0.21, 0.21]) for (const g of [-0.19, 0.19]) b.bar(V(X(u) + e, UP, z + g), V(X(u) + e, y, z + g), 0.018, '#9aa3a6');
      }
      // where they crawl in from
      for (const [u, z] of this.hall.vents) {
        flat.add(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(X(u), UP + 0.04, z), '#050607');
        for (const e of [-0.52, 0.52]) b.box(X(u + e) - 0.05, X(u + e) + 0.05, UP, UP + 0.07, z - 0.57, z + 0.57, '#8a8f90').box(X(u) - 0.57, X(u) + 0.57, UP, UP + 0.07, z + e - 0.05, z + e + 0.05, '#8a8f90');
      }
      const turn = s ? -Math.PI / 2 : Math.PI / 2;
      this.hangBoard(s, inFrom(s, 0.06), UP + 1.75, -50.7, turn, 3.2, s ? STEPS : TODAY);
      this.hangBoard(s + 2, inFrom(s, 0.06), UP + 1.75, -65, turn, 3.2, s ? TODAY : STEPS);
    }
    this.root.add(b.mesh(this.paint));
    this.root.add(flat.mesh(this.game.lambert({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })));
  }
}
