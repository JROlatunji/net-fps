// The airlock's three round doors (the Groom, Dec 27: “circular”): the rocket's, that rolls shut behind you; the one into the station, with a great round window in it, that's staying shut;
// and the one out into space, that rolls open once somebody's hit the switch by it. Each is in a real round hole through the wall. Only what you see: leaps.js has what's solid (HATCH).
import * as THREE from 'three';
import { picture } from './lab.js';
import { Bits } from './office.js';

export const DOOR = 17.95; // z of the first two: across from each other
export const ROCKET = { y: 1.5, r: 1.3 };
export const STATION = { y: 2.1, r: 1.85, glass: 1.5 };
export const OUT = { y: 1.55, r: 1.48, z: -3.3 };
// What's cut out of the walls for the first two: [x0, x1, y0, y1, z0, z1]
const CUTS = [[-3.4, -3, 0, 4.1, 15.95, 19.95], [3, 3.4, 0, 3, 16.5, 19.4]];
export const cut = (b) => {
  for (const [x0, x1, y0, y1, z0, z1] of CUTS) {
    if (b.x0 < x0 - 0.01 || b.x1 > x1 + 0.01 || b.y1 <= y0 || b.y0 >= y1 || b.z1 <= z0 || b.z0 >= z1) continue;
    const [a, c] = [Math.max(b.z0, z0), Math.min(b.z1, z1)];
    return [{ ...b, z1: z0 }, { ...b, z0: z1 }, { ...b, z0: a, z1: c, y1: y0 }, { ...b, z0: a, z1: c, y0: y1 }].filter((o) => o.y1 - o.y0 > 0.01 && o.z1 - o.z0 > 0.01);
  }
  return [b];
};
// and what goes back in: a plate with a round hole in it. put: leapslook.js round
export function plates(put, tone) {
  const plate = (w, h, up, r, deep) => {
    const s = new THREE.Shape([[-w, -up], [w, -up], [w, h - up], [-w, h - up]].map(([x, y]) => new THREE.Vector2(x, y)));
    s.holes.push(new THREE.Path().absarc(0, 0, r, 0, Math.PI * 2, true));
    return new THREE.ExtrudeGeometry(s, { depth: deep, bevelEnabled: false, curveSegments: 14 });
  };
  put(plate(2, 4.1, STATION.y, STATION.r, 0.4).rotateY(Math.PI / 2).translate(-3.4, STATION.y, DOOR), tone);
  put(plate(1.45, 3, ROCKET.y, ROCKET.r, 0.4).rotateY(Math.PI / 2).translate(3, ROCKET.y, DOOR), tone);
  put(plate(1.5, 3.1, OUT.y, OUT.r, 0.58).translate(0, OUT.y, -3.59), tone);
}

const [STEEL, PALE, DARK, YELLOW] = ['#8d949c', '#cfd5da', '#23282e', '#e8a81c'];
// Yellow and black, all the way round
const stripes = (b, r0, r1, z, n = 24) => { for (let i = 0; i < n; i++) b.add(new THREE.RingGeometry(r0, r1, 2, 1, (i / n) * 6.2832, 6.2832 / n).translate(0, 0, z), i % 2 ? DARK : YELLOW); };
// One you can't see through. It faces +Z
export function leaf(r, paint) {
  const b = new Bits();
  b.add(new THREE.CylinderGeometry(r, r, 0.2, 28).rotateX(Math.PI / 2), PALE).add(new THREE.CylinderGeometry(r * 0.72, r * 0.72, 0.26, 24).rotateX(Math.PI / 2), STEEL);
  for (const s of [1, -1]) {
    const q = new Bits();
    stripes(q, r * 0.8, r * 0.97, 0.106);
    const m = q.mesh(paint);
    m.rotation.y = s > 0 ? 0 : Math.PI;
    (b.sides ??= []).push(m);
  }
  for (let i = 0; i < 6; i++) b.add(new THREE.BoxGeometry(0.16, r * 0.66, 0.3).translate(0, r * 0.4, 0).rotateZ((i / 6) * 6.2832), i % 2 ? STEEL : PALE);
  // the wheel in the middle of it
  b.add(new THREE.TorusGeometry(r * 0.24, 0.045, 6, 16).translate(0, 0, 0.2), YELLOW).add(new THREE.CylinderGeometry(0.1, 0.1, 0.42, 8).rotateX(Math.PI / 2), DARK);
  const g = new THREE.Group().add(b.mesh(paint), ...b.sides);
  return g;
}

export class RoundDoors {
  constructor(look, root, paint) {
    const flat = (color) => new THREE.MeshBasicMaterial({ color, fog: false });
    this.look = look;
    const both = (this.paint = look.game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x14161a }));
    const add = (o, x, y, z, turn = 0) => (o.position.set(x, y, z), (o.rotation.y = turn), root.add(o), o);
    // --- the rocket's, and what's the other side of it: a short round tunnel, lit, and the cabin at the end
    this.rocket = add(new THREE.Group(), 3.2, ROCKET.y, DOOR, -Math.PI / 2);
    this.rocket.add((this.rocketLeaf = leaf(ROCKET.r, both)));
    const t = new Bits().add(new THREE.CylinderGeometry(1.27, 1.27, 1.5, 24, 1, true).rotateZ(Math.PI / 2), '#aeb4ba');
    for (const x of [-0.45, 0.35]) t.add(new THREE.TorusGeometry(1.2, 0.07, 5, 24).rotateY(Math.PI / 2).translate(x, 0, 0), '#6c747d');
    add(t.mesh(both), 3.98, ROCKET.y, DOOR);
    const glow = new THREE.Group();
    for (const x of [-0.05, 0.62]) glow.add(new THREE.Mesh(new THREE.TorusGeometry(1.21, 0.035, 5, 28).rotateY(Math.PI / 2).translate(x, 0, 0), flat(0xffe6bc)));
    add(glow, 3.98, ROCKET.y, DOOR);
    const cabin = picture(96, 96, (g) => {
      g.fillStyle = '#b9a88c', g.fillRect(0, 0, 96, 96), (g.fillStyle = '#d9c8a8'), g.fillRect(0, 0, 96, 40), (g.fillStyle = '#6f6558'), g.fillRect(0, 70, 96, 26);
      g.fillStyle = '#fff3d6', g.fillRect(24, 8, 48, 6);
      for (const x of [30, 66]) (g.fillStyle = '#7d2c30'), g.fillRect(x - 11, 44, 22, 32), (g.fillStyle = '#a23c40'), g.fillRect(x - 8, 38, 16, 14), (g.fillStyle = '#3a3f46'), g.fillRect(x - 12, 74, 24, 4);
      g.fillStyle = '#20303e', g.beginPath(), g.arc(48, 28, 9, 0, 7), g.fill(), (g.fillStyle = '#7f8790'), g.fillRect(8, 0, 3, 72), g.fillRect(85, 0, 3, 72);
    });
    add(new THREE.Mesh(new THREE.CircleGeometry(1.26, 24), new THREE.MeshBasicMaterial({ map: cabin, fog: false })), 4.72, ROCKET.y, DOOR, -Math.PI / 2);
    // --- the way into the station. You can't miss it
    const b = new Bits();
    const { r, glass } = STATION;
    b.add(new THREE.CylinderGeometry(r + 0.02, r + 0.02, 0.3, 32, 1, true).rotateX(Math.PI / 2), STEEL).add(new THREE.RingGeometry(glass, r + 0.02, 32, 1).translate(0, 0, 0.15), PALE).add(new THREE.RingGeometry(glass, r + 0.02, 32, 1).rotateY(Math.PI).translate(0, 0, -0.15), STEEL);
    b.add(new THREE.CylinderGeometry(glass, glass, 0.3, 32, 1, true).rotateX(Math.PI / 2), DARK).add(new THREE.TorusGeometry(glass + 0.02, 0.05, 6, 32).translate(0, 0, 0.16), DARK);
    b.add(new THREE.TorusGeometry(r + 0.13, 0.11, 6, 36).translate(0, 0, 0.24), '#59616a');
    stripes(b, glass + 0.09, r - 0.05, 0.158, 28);
    for (let i = 0; i < 8; i++) b.add(new THREE.BoxGeometry(0.26, 0.42, 0.2).translate(0, r + 0.06, 0.3).rotateZ(((i + 0.5) / 8) * 6.2832), i % 2 ? STEEL : '#b8322a'); // (clamps, all of them on)
    this.station = add(b.mesh(both), -3.2, STATION.y, DOOR, Math.PI / 2);
    this.pane = add(new THREE.Mesh(new THREE.CircleGeometry(glass, 32), new THREE.MeshBasicMaterial({ color: 0x3f7f9c, transparent: true, opacity: 0.1, depthWrite: false, fog: false })), -3.12, STATION.y, DOOR, Math.PI / 2);
    const sign = picture(256, 40, (g) => {
      g.fillStyle = '#10151b', g.fillRect(0, 0, 256, 40), (g.fillStyle = '#e8edf0'), (g.font = 'bold 27px sans-serif'), (g.textAlign = 'center'), (g.textBaseline = 'middle'), g.fillText('SPACE STATION', 128, 21);
    });
    add(new THREE.Mesh(new THREE.PlaneGeometry(3, 0.47), new THREE.MeshBasicMaterial({ map: sign, fog: false })), -2.96, 4.62, DOOR, Math.PI / 2);
    this.shut = [-1.75, 1.75].map((z) => add(new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), flat(0xff2a18)), -2.95, 4.62, DOOR + z));
    // --- and out: with the switch for it
    this.out = add(new THREE.Group(), 0, OUT.y, OUT.z);
    this.out.add((this.outLeaf = leaf(OUT.r, both)));
    const f = new Bits().add(new THREE.TorusGeometry(OUT.r + 0.1, 0.1, 6, 32), '#59616a');
    add(f.mesh(both), 0, OUT.y, -2.98);
    const s = new Bits().box(-0.3, 0.3, -0.42, 0.42, 0, 0.12, YELLOW).box(-0.24, 0.24, -0.36, 0.36, 0.12, 0.15, DARK).box(-0.04, 0.04, -1.3, -0.42, 0, 0.07, STEEL);
    add(s.mesh(both), 2.3, 1.35, -3);
    this.knob = add(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.16, 14).rotateX(Math.PI / 2), flat(0xff2a18)), 2.3, 1.35, -2.78);
    this.arrow = add(new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.26, 4).rotateX(Math.PI), flat(0xffc42e)), 2.3, 2.1, -2.8);
    this.lamp = look.lamp(new THREE.Vector3(2.2, 1.5, -2.2), 0xff4a30, 4, 1.6);
    for (const o of root.children) o.traverse((q) => (q.userData.moves = true));
  }
  // T: s into the start of it, or undefined if you're past that; open: s since the switch, or under 0
  update(T, open, time) {
    // (they roll: so far along's so far round)
    const shut = T === undefined ? 1 : ((k) => k * k * (3 - 2 * k))(Math.max(0, Math.min(1, (T - 0.5) / 1.15)));
    this.rocketLeaf.position.x = -(1 - shut) * 2.7, (this.rocketLeaf.rotation.z = ((1 - shut) * 2.7) / ROCKET.r);
    const go = Math.max(0, Math.min(1, (open - 0.25) / 1.1)) ** 1.6;
    this.outLeaf.position.x = -go * 3.2, (this.outLeaf.rotation.z = (go * 3.2) / OUT.r), (this.outLeaf.visible = go < 1);
    const on = open >= 0;
    const blink = 0.5 + 0.5 * Math.sin(time * 6);
    this.knob.material.color.set(on ? 0x38e070 : 0xff2a18).multiplyScalar(on ? 1 : 0.6 + 0.6 * blink), (this.knob.position.z = on ? -2.84 : -2.78);
    this.arrow.visible = !on && T === undefined, (this.arrow.position.y = 2.05 + 0.1 * blink);
    this.lamp.c.set(on ? 0x38e070 : 0xff4a30).multiplyScalar(on ? 1.2 : 0.8 + 1.2 * blink);
    for (const m of this.shut) m.material.color.setHex(0xff2a18).multiplyScalar(Math.sin(time * 9) > 0 ? 1.2 : 0.25);
  }
}
