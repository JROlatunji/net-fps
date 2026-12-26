// An astronaut, off the space station (opening.js): a white suit, a gold visor, a pack, and joints you can pose. About 1.8 m, its feet at 0, facing +Z.

import * as THREE from 'three';
import { Bits } from './office.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const [WHITE, GREY, DARK] = ['#e9ecef', '#aeb6be', '#39414b'];

export class Spaceman {
  constructor(game, stripe = '#d8482c') {
    const paint = game.lambert({ vertexColors: true });
    this.root = new THREE.Group();
    // (everything turns about its hips)
    this.body = new THREE.Group();
    this.body.position.y = 0.92;
    this.root.add(this.body);
    const cyl = (r0, r1, h, n = 7) => new THREE.CylinderGeometry(r1, r0, h, n);
    const b = new Bits();
    b.add(cyl(0.2, 0.25, 0.3).scale(1, 1, 0.8).translate(0, 0.06, 0), WHITE).add(cyl(0.25, 0.27, 0.34, 8).scale(1, 1, 0.8).translate(0, 0.37, 0), WHITE);
    b.box(-0.17, 0.17, 0.27, 0.46, 0.18, 0.27, GREY).box(-0.12, -0.02, 0.36, 0.42, 0.27, 0.285, '#c8503a').box(0.02, 0.12, 0.36, 0.42, 0.27, 0.285, '#4a90c8');
    b.box(-0.25, 0.25, 0.02, 0.66, -0.42, -0.17, WHITE).box(-0.2, 0.2, 0.12, 0.3, -0.44, -0.42, GREY).box(-0.27, 0.27, 0.58, 0.68, -0.4, -0.2, GREY);
    b.add(cyl(0.18, 0.18, 0.07, 9).translate(0, 0.57, 0), GREY);
    this.body.add((this.torso = b.mesh(paint)));
    // helmet, and what he's looking out of
    this.head = new THREE.Group();
    this.head.position.set(0, 0.76, 0);
    this.head.add(new Bits().add(new THREE.IcosahedronGeometry(0.235, 1), WHITE).box(-0.27, -0.21, -0.06, 0.08, -0.06, 0.1, GREY).box(0.21, 0.27, -0.06, 0.08, -0.06, 0.1, GREY).mesh(paint));
    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.215, 10, 7, Math.PI * 0.16, Math.PI * 0.68, Math.PI * 0.27, Math.PI * 0.42).toNonIndexed(), game.lambert({ color: 0xffb52e, emissive: 0x6a3c06 }));
    visor.geometry.computeVertexNormals();
    visor.position.z = 0.055;
    // (what's coming, in it)
    const shine = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.05), new THREE.MeshBasicMaterial({ color: 0xfff4d0, fog: false }));
    shine.position.set(-0.08, 0.07, 0.262), (shine.rotation.y = -0.3);
    this.visor = visor;
    this.head.add(visor, shine);
    this.body.add(this.head);
    const limb = (x, y, r, a, c, foot) => {
      const top = new THREE.Group();
      top.position.set(x, y, 0);
      top.add(new Bits().add(cyl(r * 0.85, r, a, 6).translate(0, -a / 2, 0), WHITE).add(cyl(r * 1.06, r * 1.06, 0.05, 6).translate(0, -a * 0.42, 0), stripe).mesh(paint));
      const low = new THREE.Group();
      low.position.y = -a;
      const e = new Bits().add(cyl(r * 0.72, r * 0.88, c, 6).translate(0, -c / 2, 0), WHITE);
      if (foot) e.box(-0.075, 0.075, -c - 0.09, -c + 0.03, -0.09, 0.19, DARK);
      else e.add(cyl(r * 0.8, r * 0.8, 0.05, 6).translate(0, -c, 0), GREY).box(-0.05, 0.05, -c - 0.17, -c, -0.04, 0.04, GREY).box(0.05, 0.085, -c - 0.12, -c - 0.03, -0.02, 0.03, GREY);
      low.add(e.mesh(paint));
      top.add(low);
      this.body.add(top);
      return [top, low];
    };
    this.arms = [-1, 1].map((s) => limb(s * 0.32, 0.46, 0.095, 0.29, 0.27, false));
    this.legs = [-1, 1].map((s) => limb(s * 0.125, -0.06, 0.12, 0.4, 0.38, true));
    // (what comes off when it goes: [the piece, where it was, which way it goes])
    this.bits = [[this.head, 0.2, 1.5, 0.7], [this.arms[0][0], -1.5, 0.7, 0.5], [this.arms[1][0], 1.6, 0.5, 0.6], [this.legs[0][0], -0.8, -0.5, 0.9], [this.legs[1][0], 0.9, -0.4, 0.8]].map(([o, ...to]) => [o, o.position.clone(), V(...to)]);
  }

  // arms, legs: [[lifted forwards, out to the side, elbow or knee], the same for the other one]; head: [down, round]
  pose(arms, legs, head = [0, 0]) {
    for (const [list, to, bend] of [[this.arms, arms, -1], [this.legs, legs, 1]]) list.forEach(([top, low], n) => {
      const [f, o, k] = to[n];
      top.rotation.set(-f, 0, (n ? 1 : -1) * o);
      low.rotation.x = bend * k;
    });
    this.head.rotation.set(head[0], head[1], 0);
  }
  // It's burst, t s ago: the suit's in pieces, and there's no him. (Under 0: he's still in it. swell: 0 to 1, how near it is)
  burst(t, swell = 0) {
    this.torso.visible = t < 0;
    this.torso.scale.set(1 + 0.28 * swell, 1 + 0.06 * swell, 1 + 0.34 * swell);
    for (const [o, at, to] of this.bits) {
      const k = Math.max(0, t);
      o.position.copy(at).addScaledVector(to, 2.6 * k).add(_v.set(to.x * 0.09 * swell, to.y * 0.03 * swell, 0));
      if (t >= 0) o.rotation.set(to.y * k * 5, to.x * k * 4, to.z * k * 6);
      o.visible = t < 1.8;
    }
  }
  // running for it: t is how far through his stride he is
  run(t, wild = 1) {
    const s = Math.sin(t);
    this.pose([[-1.1 * s * wild + 0.3, 0.25, 1.1], [1.1 * s * wild + 0.3, 0.25, 1.1]], [[0.9 * s, 0.05, 0.5 + 0.7 * Math.max(0, -Math.cos(t))], [-0.9 * s, 0.05, 0.5 + 0.7 * Math.max(0, Math.cos(t))]], [0, 0.5 * Math.sin(t * 0.31)]);
  }
  // no hope of getting free
  flail(t, k = 1) {
    const w = (n, f) => Math.sin(t * f + n * 2.1);
    this.pose([[1.6 + 1.1 * k * w(0, 11), 0.7 + 0.4 * w(1, 8), 0.7 + 0.5 * w(2, 13)], [1.6 + 1.1 * k * w(3, 12), 0.7 + 0.4 * w(4, 9), 0.7 + 0.5 * w(5, 14)]], [[0.3 + 0.8 * k * w(6, 10), 0.2, 0.7 + 0.5 * w(7, 12)], [0.3 + 0.8 * k * w(8, 11), 0.2, 0.7 + 0.5 * w(9, 13)]], [0.3 * w(10, 7), 0.6 * w(11, 6)]);
  }
}
const _v = V(0, 0, 0);
