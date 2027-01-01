// The same round airlock door as you left by (rounddoors.js), everywhere else there's a door on the way to the experimental module: out of the room at the bottom of the jumps, and out on to the
// deck in front of it, where it rolls open (ambushview.js) and then it's shut behind you (decksview.js). That it's the same one's the Groom's (Jan 1); the rest's Claude's, NOT approved.
import * as THREE from 'three';
import { Bits } from './office.js';
import { leaf } from './rounddoors.js';

// The doorway's [half as wide, how high]; the hole in it: how big, and how high up the middle of it is
const [W, H, R, UP] = [2.2, 3.4, 1.62, 1.68];
const [STEEL, DARK, YELLOW] = ['#59616a', '#343d4b', '#e8a81c'];

// Filling a square doorway, 4.4 m by 3.4: on the floor, in the middle of it, facing +Z. Gives back a group; roll(k): 0, shut, to 1, gone
export function roundWay(game) {
  const g = new THREE.Group();
  const paint = game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x15181d });
  const s = new THREE.Shape([[-W, 0], [W, 0], [W, H], [-W, H]].map(([x, y]) => new THREE.Vector2(x, y)));
  s.holes.push(new THREE.Path().absarc(0, UP, R, 0, Math.PI * 2, true));
  const b = new Bits().add(new THREE.ExtrudeGeometry(s, { depth: 0.36, bevelEnabled: false, curveSegments: 18 }).translate(0, 0, -0.18), DARK);
  for (const z of [-0.2, 0.2]) {
    b.add(new THREE.TorusGeometry(R + 0.05, 0.11, 6, 36).translate(0, UP, z), STEEL);
    for (let i = 0; i < 8; i++) b.add(new THREE.BoxGeometry(0.3, 0.2, 0.16).translate(0, R + 0.03, z * 1.5).rotateZ(((i + 0.5) / 8) * 6.2832).translate(0, UP, 0), i % 2 ? '#8d949c' : YELLOW);
  }
  g.add(b.mesh(paint));
  const door = leaf(R, paint);
  door.position.y = UP, g.add(door);
  g.roll = (k) => { (door.position.x = -k * 3.5), (door.rotation.z = (k * 3.5) / R), (door.visible = k < 1); };
  return g;
}

// On the wall at the end of the room at the bottom of the jumps: shut, with a lamp over it; and the wheel on it spins once you're all in. p: on the floor, in the middle of the door
export class WayOn {
  constructor(look, [x, y, z]) {
    const g = (this.root = new THREE.Group());
    g.position.set(x, y, z), (g.rotation.y = -Math.PI / 2);
    const paint = look.game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x1a1e24 });
    look.mats.set(paint.uuid, paint);
    // (a collar stood out from the wall, and the door set back in it)
    const b = new Bits().add(new THREE.CylinderGeometry(R + 0.3, R + 0.42, 0.34, 36, 1, true).rotateX(Math.PI / 2).translate(0, UP + 0.06, 0.17), DARK).add(new THREE.RingGeometry(R, R + 0.3, 36).translate(0, UP + 0.06, 0.34), STEEL).add(new THREE.CylinderGeometry(R, R, 0.34, 36, 1, true).rotateX(Math.PI / 2).translate(0, UP + 0.06, 0.17), DARK);
    for (let i = 0; i < 8; i++) b.add(new THREE.BoxGeometry(0.36, 0.26, 0.14).translate(0, R + 0.15, 0.38).rotateZ(((i + 0.5) / 8) * 6.2832).translate(0, UP + 0.06, 0), i % 2 ? '#8d949c' : YELLOW);
    b.box(-0.65, 0.65, 2 * R + 0.5, 2 * R + 0.68, 0, 0.5, STEEL);
    this.leaf = leaf(R, paint);
    this.leaf.position.set(0, UP + 0.06, 0.1);
    this.bulb = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.1, 0.16), new THREE.MeshBasicMaterial({ color: look.look.neon, fog: false }));
    look.mats.set(this.bulb.material.uuid, this.bulb.material);
    this.bulb.position.set(0, 2 * R + 0.44, 0.36);
    g.add(b.mesh(paint), this.leaf, this.bulb);
    look.root.add(g), g.traverse((o) => (o.userData.moves = true));
    this.lamp = look.lamp(new THREE.Vector3(x - 1.2, y + 2.9, z), look.look.neon, 7, 1.7);
  }
  // all: you're all in
  update(all, dt, near) {
    if (this.root.visible !== near) this.root.visible = near;
    this.v = (this.v ?? 0) + ((all ? 2.6 : 0) - (this.v ?? 0)) * (1 - Math.exp(-2 * dt));
    this.leaf.rotation.z += this.v * dt;
  }
}
