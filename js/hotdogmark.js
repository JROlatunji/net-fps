// The hotdog cult's mark (docs/level-3.md): what they scratch into the space station, and into people; and what's burnt into the street in New York just before
// Shub-Dogoth comes up through it (the Groom, Dec 26). In the same ghostly blue as they are.

import * as THREE from 'three';
import { chant } from './chant.js';
import { EMERGE } from './director.js';
import { picture } from './lab.js';

const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;

// go: 0 to 1, how much of it's been done; n: pixels across. Gives back the picture, and where the last of it had got to
export function hotdogMark(go = 1, n = 256) {
  let tip;
  const map = picture(n, n / 2, (g) => {
    g.scale(n / 256, n / 256);
    const line = (pts) => {
      const far = pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
      return { pts, far };
    };
    const arc = (cx, cy, rx, ry, a0, a1, k = 14) => line(Array.from({ length: k + 1 }, (_, i) => [cx + Math.cos(mix(a0, a1, i / k)) * rx, cy + Math.sin(mix(a0, a1, i / k)) * ry]));
    const P = Math.PI;
    // the bun, over and under; the sausage, out of both ends of it; the mustard; and rays off it
    const strokes = [arc(128, 58, 74, 32, P, P * 2), line([[54, 58], [60, 62], [196, 62], [202, 58]]), arc(128, 70, 74, 32, 0, P), line([[202, 70], [196, 66], [60, 66], [54, 70]]),
      arc(48, 64, 13, 12, P * 0.5, P * 1.5, 8), arc(208, 64, 13, 12, P * 1.5, P * 2.5, 8), line([[48, 52], [208, 52]]), line([[48, 76], [208, 76]]),
      line(Array.from({ length: 11 }, (_, i) => [68 + i * 12, i % 2 ? 56 : 72])), ...[-1, 1].flatMap((s) => [-66, -34, 0, 34, 66].map((x) => line([[128 + x * 0.98, 64 + s * (40 - Math.abs(x) * 0.1)], [128 + x * 1.24, 64 + s * (57 - Math.abs(x) * 0.12)]])))];
    let left = go * strokes.reduce((a, o) => a + o.far, 0);
    const run = (wide, color, wobble) => {
      let ink = left;
      g.strokeStyle = color, (g.lineWidth = wide), (g.lineCap = g.lineJoin = 'round');
      strokes.forEach(({ pts }, m) => {
        g.beginPath();
        for (let i = 0; i < pts.length; i++) {
          const [x, y] = [pts[i][0] + wobble * (some(i + m * 17, wide) - 0.5), pts[i][1] + wobble * (some(i + m * 13, wide + 3) - 0.5)];
          if (!i) g.moveTo(x, y);
          else if (ink > 0) {
            const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
            const k = Math.min(1, ink / d);
            const [px, py] = pts[i - 1];
            g.lineTo(px + (x - px) * k, py + (y - py) * k), (tip = [px + (x - px) * k, py + (y - py) * k]);
            ink -= d;
          }
        }
        g.stroke();
      });
    };
    run(17, 'rgba(1,5,12,0.42)', 1), run(12, 'rgba(1,5,12,0.75)', 1), run(7, 'rgba(20,120,180,0.85)', 4), run(4.2, 'rgba(66,190,240,1)', 3), run(1.9, '#b4f0ff', 4);
  });
  return { map, tip };
}

const STEPS = 16;
const WIDE = 11; // m
// On the street, in Shub-Dogoth's first scene (director.js EMERGE; game.js cutCamera asks every frame): a line at a time, and it lights up, and the pool opens in it
export class StreetMark {
  constructor(game) {
    this.game = game;
    this.steps = Array.from({ length: STEPS + 1 }, (_, k) => hotdogMark(k / STEPS, 256));
    this.root = new THREE.Group();
    const flat = new THREE.PlaneGeometry(WIDE, WIDE / 2).rotateX(-Math.PI / 2);
    const make = (o) => new THREE.Mesh(flat, new THREE.MeshBasicMaterial({ map: this.steps[0].map, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, ...o }));
    this.mark = make({});
    this.ghosts = [0, 1, 2].map(() => make({ blending: THREE.AdditiveBlending }));
    this.sparks = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.1, 0.1), new THREE.MeshBasicMaterial({ color: 0x9fe6ff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }), 60);
    this.sparks.frustumCulled = false;
    this.root.add(this.mark, ...this.ghosts, this.sparks);
    this.root.visible = false;
    game.scene.add(this.root);
  }
  hide() {
    this.root.visible = false;
  }
  // T: s into the scene; x, z: the middle of it
  update(T, x, z) {
    const E = EMERGE;
    const gone = soft((T - E.sign - 0.5) / 1.1); // (the pool's over it)
    this.root.visible = T >= 0 && gone < 1;
    if (!this.root.visible) return;
    const { time, camera, sound } = this.game;
    this.root.position.set(x, 0.05, z);
    const go = clamp((T - 0.35) / (E.lit - 0.35));
    const o = this.steps[Math.floor(go * STEPS + 0.001)];
    for (const m of [this.mark, ...this.ghosts]) if (m.material.map !== o.map) m.material.map = o.map;
    const flare = T < E.lit ? 0 : Math.exp(-(T - E.lit) * 2.2);
    this.mark.material.color.setScalar(0.95 + 1.3 * flare + 0.12 * Math.sin(time * 9));
    this.mark.material.opacity = 1 - gone;
    this.ghosts.forEach((m, n) => {
      const k = (time * 0.45 + n / 3) % 1;
      m.position.y = 0.1 + 1.6 * k;
      m.material.color.set(0x3aa4d2).multiplyScalar(soft((T - E.lit) / 0.4) * (1 - k) * Math.min(1, k * 6) * 0.8 * (1 - gone));
    });
    // (sparks off the end of the line)
    const [tx, tz] = o.tip ? [(o.tip[0] / 256 - 0.5) * WIDE, (o.tip[1] / 128 - 0.5) * (WIDE / 2)] : [0, 0];
    for (let i = 0; i < 60; i++) {
      const life = 0.3 + 0.35 * some(i, 1);
      const beat = time / life + some(i, 2);
      const t = beat % 1;
      const a = some(i + Math.floor(beat) * 7, 3) * 6.283;
      const v = (0.4 + 1.2 * some(i, 4)) * t;
      _w.setScalar(go > 0 && go < 1 ? (1 - t) * (0.6 + some(i, 5)) : 0);
      this.sparks.setMatrixAt(i, _m.compose(_v.set(tx + Math.cos(a) * v, 0.1 + 1.6 * v * (1 - t), tz + Math.sin(a) * v), camera.quaternion, _w));
    }
    this.sparks.instanceMatrix.needsUpdate = true;
    // (and a long way off, if you listen: them)
    chant(sound, 0.3 * soft(T / 1.2) * (1 - gone), 900, T);
  }
}
const [_v, _w, _m] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Matrix4()];
