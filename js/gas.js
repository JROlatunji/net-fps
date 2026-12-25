// What comes out of the Breakthrough with the rats, in level 2's bar (chem.js spill; the Groom, Dec 26: “a noxious gas cloud that players have to avoid”):
// a bank of yellow-green gas that rolls out, hangs about, and thins. Drawn from the snapshot's hazards (sim.js, code 8), so it's where it hurts.

import * as THREE from 'three';
import { UP } from './level2.js';
import { HAZARD_CODES } from './sim.js';

const EACH = 26; // puffs in one
const MOST = 5; // of them at once
const HUES = [0xa8d62e, 0xc8c23a, 0x7fae24];
const clamp = (v) => Math.max(0, Math.min(1, v));

export class Gas {
  constructor(root, puff, game) {
    this.game = game;
    this.sick = 0;
    this.banks = Array.from({ length: MOST }, () => {
      const g = new THREE.Group();
      g.visible = false;
      root.add(g);
      // (the edge of it, on the floor: this far and no further)
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xd8ff3a, transparent: true, opacity: 0.6, depthWrite: false }));
      const floor = new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x8fb81e, transparent: true, opacity: 0.35, depthWrite: false }));
      ring.position.y = 0.09;
      floor.position.y = 0.08;
      const puffs = HUES.flatMap((color, k) => Array.from({ length: Math.ceil((EACH - k) / 3) }, () => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: puff, color, transparent: true, opacity: 0, depthWrite: false }));
        g.add(m);
        return m;
      }));
      g.add(ring, floor);
      return { g, ring, floor, puffs };
    });
  }
  // hz: the snapshot's hazards, seven numbers each
  update(hz, dt, time, eye) {
    let n = 0;
    let inside = false;
    for (let k = 0; k < hz.length && n < MOST; k += 7) {
      if (hz[k] !== HAZARD_CODES.gas) continue;
      const [x, z, r, left, life] = [hz[k + 1] / 100, hz[k + 3] / 100, hz[k + 4] / 100, hz[k + 5] / 1000, hz[k + 6] / 1000];
      const { g, ring, floor, puffs } = this.banks[n++];
      const age = life - left;
      const out = 1 - (1 - clamp(age / 0.7)) ** 3;
      const thin = clamp(left / 1.4);
      g.visible = true;
      g.position.set(x, UP, z);
      ring.scale.setScalar(Math.max(0.05, r * out));
      floor.scale.setScalar(Math.max(0.05, r * out));
      ring.material.opacity = (0.55 + 0.25 * Math.sin(time * 6)) * thin;
      floor.material.opacity = 0.35 * thin;
      puffs.forEach((m, i) => {
        const a = i * 2.4 + time * (i % 2 ? 0.25 : -0.2);
        const d = r * 0.86 * Math.sqrt((i + 0.5) / puffs.length) * out;
        const rise = (time * 0.22 + i * 0.37) % 1;
        m.position.set(Math.cos(a) * d, 0.35 + 1.5 * rise * (1 - (0.5 * d) / r), Math.sin(a) * d);
        m.rotation.y = Math.atan2(eye.x - x - m.position.x, eye.z - z - m.position.z);
        m.scale.setScalar((1.3 + 0.7 * ((i * 0.61) % 1)) * (0.4 + 0.6 * out) * (0.8 + 0.4 * rise));
        m.material.opacity = 0.62 * thin * Math.min(1, rise * 5, (1 - rise) * 3);
      });
      if (Math.hypot(eye.x - x, eye.z - z) < r && age > 0.3) inside = true;
    }
    for (; n < MOST; n++) this.banks[n].g.visible = false;
    // (in it? You can hardly see for it)
    this.sick = inside ? this.sick - dt : 0;
    if (inside && this.sick <= 0 && !this.game.obs) (this.sick = 0.45), this.game.screenFlash(0.55, 0.8, 0.1, 0.32, 0.6);
  }
}
