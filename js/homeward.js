// Level 3, from the opening into the airlock, all in one go (the Groom, Dec 27: it felt like two scenes, not one story). Out of the light in the last one's face, back over all of
// their heads to your rocket, and in at the only window on the station with a light on: and that's the airlock, with all of you in it. opening.js films it as far as the glass, and
// airlock.js from there. The window's where the real room (leaps.js) would be, at the opening's size: so what you see either side of the glass is the same thing from the same place.
import * as THREE from 'three';
import { picture } from './lab.js';
import { Bits } from './office.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
export const WARM = 0xffe6c2; // the light in there
export const FOV = [58, 78]; // (either side of the glass. The second's for a phone held upright)
const GLASS = 3.4; // x: the outside of the wall, on the station
const HALF = 0.5; // how big things are in the opening, next to in here
// from the airlock's metres (leaps.js) to the opening's
const out = (x, y, z) => [GLASS + (x - 3.4) * HALF, -3.2 + (y - 1.95) * HALF, 13.5 + (z - 20) * HALF];

// The way in, in the airlock's metres: where you go through the glass, what you're looking at, and where you stop
export const IN = { at: [3.4, 1.98, 11.1], to: [0, 1.4, 16.6], stop: [1.5, 1.95, 12.6], then: [0, 1.35, 19.4] };
// And the way there, in the opening's: [s, where from, looking at]. The last of them's only so it's still moving when it gets there
export const HOMEWARD = (last) => {
  const [at, to] = [out(...IN.at), out(...IN.to)];
  const back = [at[0] + 1.5, at[1] + 0.12, at[2] - 2.1];
  const on = at.map((v, i) => v + (at[i] - back[i]) * 0.6);
  return [
    [0, 0, 7.6, -77.5, 0, -0.8, -38], [0.9, 2.3, 7.4, -56, 0.6, 1.2, -20], [1.7, 3.4, 6.6, -30, 1.2, 0, 2], [2.4, 6.4, 3.4, -8, 2.2, -1.8, 12], [last - 0.75, ...back, ...to], [last, ...at, ...to], [last + 0.45, ...on, ...to],
  ];
};

// The three nearest the rocket of the airlock's windows, from outside. Dark, till you've docked
export class LitWindow {
  constructor(paint) {
    this.root = new THREE.Group();
    const b = new Bits();
    const box = (p, q, c) => { const [a, d] = [out(...p), out(...q)]; b.box(a[0], d[0], a[1], d[1], a[2], d[2], c); };
    box([2.4, 0.5, 8.3], [3.36, 0.9, 20.4], '#8d949c'), box([2.4, 3, 8.3], [3.36, 3.4, 20.4], '#8d949c'), box([2.4, 0.9, 8.3], [3.3, 3, 20.4], '#3c424c');
    for (const z of [8.3, 12.1, 15.9, 19.8]) box([2.4, 0.9, z], [3.5, 3, z + 0.6], '#a4aab1');
    this.root.add(b.mesh(paint));
    // what's inside, from out here: the light, and some of you
    const wide = [[8.9, 12.1, []], [12.7, 15.9, [0.2, 0.56]], [16.5, 19.8, [0.2, 0.48, 0.8]]];
    this.panes = wide.map(([z0, z1, who]) => {
      const map = picture(96, 60, (g) => {
        // (the far wall, its plates, the rail along it and the lamp's light down it, as they are in there)
        g.fillStyle = '#cdbfa6', g.fillRect(0, 0, 96, 60), (g.fillStyle = '#efe0c2'), g.fillRect(0, 0, 96, 12), (g.fillStyle = '#c8692c'), g.fillRect(0, 12, 96, 2);
        g.fillStyle = '#8f8472', g.fillRect(0, 34, 96, 2), g.fillRect(0, 50, 96, 2);
        for (const x of [4, 36, 68]) g.fillRect(x, 14, 1, 46), g.fillRect(x + 13, 40, 7, 1), g.fillRect(x + 13, 43, 7, 1);
        for (const [n, x] of who.entries()) {
          // (suits, and heads: nobody's got a helmet on yet)
          const [c, top] = [Math.round(x * 96), 17 + ((n * 5) % 4)];
          g.fillStyle = '#7f8694', g.fillRect(c - 8, top + 12, 16, 50), g.fillRect(c - 11, top + 15, 22, 20), (g.fillStyle = '#5d6472'), g.fillRect(c - 5, top + 17, 10, 14);
          g.fillStyle = '#c8692c', g.fillRect(c - 5, top + 11, 10, 2);
          g.fillStyle = '#4a372c', g.beginPath(), g.arc(c, top + 6, 5.5, 0, 7), g.fill();
        }
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry((z1 - z0) * HALF, 2.1 * HALF).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ map, fog: false }));
      m.position.set(...out(3.38, 1.95, (z0 + z1) / 2));
      this.root.add(m);
      return m;
    });
  }
  // s: since you docked. They come on one after another, the nearest to you first
  update(s) {
    this.panes.forEach((m, n) => {
      const t = s - 0.35 * (2 - n);
      m.material.color.setScalar(t < 0 ? 0.035 : t < 0.12 ? 0.8 : t < 0.2 ? 0.15 : 1);
    });
    this.lit = clamp(s - 0.7);
  }
}
