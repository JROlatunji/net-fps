// The cult, all over the station, once you've gone (rescue.js out; the Groom, Dec 29: “swarms of cultists everywhere before the hotdog symbols appear”). Streams of them, along the top of every part of it you can see, and all of them going
// to the deck in the middle, where they go round and round. They're devoted.js's: this is only where each of them is.
import * as THREE from 'three';
import { clamp, mix, soft, some } from './doomkit.js';

const MID = -33; // the middle of the deck (opening.js DECK)
// Each way in: where from and to, [x, z]; how far to either side they spread, m; how high it is there; and how round it is on top (r, or 0: it's flat)
const WAYS = [
  { a: [0, 13.5], b: [0, -21], wide: 2.5, y: 0, r: 3.2, n: 0.24 }, { a: [0, -64], b: [0, -46], wide: 2, y: 0, r: 2.7, n: 0.1 },
  { a: [-15, -6], b: [-1.5, -6], wide: 1.4, y: 0, r: 2.1, n: 0.06, across: true }, { a: [15, -6], b: [1.5, -6], wide: 1.4, y: 0, r: 2.1, n: 0.06, across: true },
  { a: [-52, -15], b: [-12, -15], wide: 0.9, y: -4.4, r: 0, n: 0.06 }, { a: [52, -15], b: [12, -15], wide: 0.9, y: -4.4, r: 0, n: 0.06 },
  { a: [-18, -3], b: [-18, -56], wide: 2, y: -6.9, r: 2.6, n: 0.06 }, { a: [18, -3], b: [18, -56], wide: 2, y: -6.9, r: 2.6, n: 0.06 },
  { a: [-52, -52], b: [-6, -52], wide: 1, y: -2.4, r: 0, n: 0.03 }, { a: [52, -52], b: [6, -52], wide: 1, y: -2.4, r: 0, n: 0.03 },
];

export class Swarms {
  constructor(n) {
    let k = 0;
    this.all = [];
    const one = (o) => this.all.push({ k, id: some(k, 171), size: 0.92 + 0.24 * some(k, 172), look: new THREE.Quaternion(), ...o }), next = () => k++;
    for (const w of WAYS) for (let i = 0; i < Math.round(w.n * n); i++) one({ w, from: some(k, 173), side: some(k, 174) * 2 - 1, v: 3.2 + 2.6 * some(k, 175) }), next();
    while (k < n) one({ ring: 2.2 + 10.4 * Math.sqrt(some(k, 176)), from: some(k, 177) * 6.283, v: 3.4 + 2 * some(k, 178) }), next();
  }
  // T: the clock; eye: where from (they know when there's somebody there)
  at(T, eye) {
    for (const o of this.all) {
      const gait = Math.sin(T * (7 + 3 * o.id) + o.k);
      if (o.w) {
        const { a, b, wide, y, r, across } = o.w;
        const dx = b[0] - a[0], dz = b[1] - a[1], long = Math.hypot(dx, dz);
        const t = (o.from + (T * o.v) / long) % 1;
        const off = o.side * wide + 0.18 * Math.sin(T * 2.3 + o.k);
        const [ux, uz] = [dx / long, dz / long];
        (o.x = a[0] + dx * t - uz * off), (o.z = a[1] + dz * t + ux * off), (o.yaw = Math.atan2(ux, uz) + 0.2 * Math.sin(T * 1.7 + o.k));
        (o.y = y + (r ? Math.sqrt(Math.max(0, r * r - off * off)) - r : 0) + 0.12 * Math.abs(gait)), (o.tilt = r && !across ? (uz * off * 0.5) / r : 0);
        o.up = soft(Math.min(t, 1 - t) * 14);
      } else {
        // (round the middle of the deck, all the same way, and the nearer the quicker)
        const an = o.from + (T * o.v) / (o.ring + 2.5), sq = 1 / Math.max(Math.abs(Math.sin(an)) / 1.04, Math.abs(Math.cos(an)));
        const q = o.ring * mix(1, Math.min(1.2, sq), clamp((o.ring - 6) / 6));
        (o.x = Math.sin(an) * q), (o.z = MID + Math.cos(an) * q * 0.97), (o.y = 0.12 * Math.abs(gait)), (o.yaw = an + Math.PI / 2 + 0.25), (o.tilt = 0), (o.up = 1);
      }
      // (up on their feet, bent over, their arms out in front of them; and every so often one of them stops, and looks at you)
      const seen = soft((Math.sin(T * 0.7 + o.id * 40) - 0.72) / 0.12);
      (o.bow = -0.55 - 0.45 * o.id * (0.7 + 0.3 * gait)), (o.reach = 0.35 + 0.4 * gait * (1 - seen) + 0.5 * seen);
      const to = Math.atan2(eye.x - o.x, eye.z - o.z) - o.yaw, turn = Math.max(-1.5, Math.min(1.5, Math.atan2(Math.sin(to), Math.cos(to)))) * seen;
      o.look.setFromEuler(_e.set(-0.1 - 0.5 * seen + 0.1 * gait, o.yaw + turn, 0.12 * gait, 'YXZ'));
      if (o.up < 0.5) o.y -= 3 * (1 - 2 * o.up);
    }
    return this.all;
  }
}
const _e = new THREE.Euler();
