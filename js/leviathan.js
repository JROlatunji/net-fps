// Yog-Sausoth, to fight: level 4's boss, and the last there is (his, the Groom, Dec 29). The same monster as at the end of level 3 (yogsausoth.js), reared up over the Earth: the bun's a hood now, like a cobra's, with its eyes on the
// inside of it where you can see them; more of them round its jaw; and two great arms with forks on the ends. MOVES is what it can do. Nothing uses it yet, and there are no rules: docs/level-4.md. The look, and the moves, are Claude's, NOT approved.
import * as THREE from 'three';
import { V, clamp, mix, soft } from './doomkit.js';
import { ARMS, YogSausoth, SEED, SPINE } from './yogsausoth.js';

// How long each of them takes, s, and when in it it lands. (Where: the giant)
export const MOVES = {
  idle: [99, 99],
  lash: [2.6, 1.35], // a fork, from high up, across you. Block it, and it's stuck there a moment
  spit: [3, 1.2], // a line of mustard. Get out of the way of it, or put something up
  stare: [3.2, 1.5], // every eye it's got, at once
  bite: [2.8, 1.5], // all of it, at you, with its mouth open: and that's when you can see down it
  reel: [2.4, 0], // it's been hurt. Its hood's down
  roar: [2.6, 0.7],
  die: [6, 3],
};
export const HEAD = 7.6; // m, across its neck, half of it. (The giant's 18 m tall)

export class Leviathan extends YogSausoth {
  constructor(set) {
    super(set);
    this.u.sa.value.set(0.8, 0.995), (this.u.inner.value = 1), this.u.sun.value.set(-0.5, 0.45, 0.74).normalize();
    this.at = V(30, 9, 0), (this.target = V(-14, 10, 0)), (this.claws = [V(), V()]), (this.lean = 0);
    this.jaw(), this.forks();
  }
  // Round its jaw: nine more, and the biggest there are
  jaw() {
    const g = new THREE.InstancedBufferGeometry();
    const b = new THREE.SphereGeometry(1, 14, 10);
    (g.index = b.index), g.setAttribute('position', b.attributes.position);
    g.setAttribute('on', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: 11 }, (_, n) => [0.95 - 0.02 * (n % 2), 0.55 + (n / 11) * 6.283, n % 3 === 1 ? 0.5 : 0.31, 0.12 + 0.06 * n]).flat()), 4)), (g.instanceCount = 11);
    this.put(g, { vertexShader: `uniform float T, grown; attribute vec4 on; varying vec3 o; varying vec3 w; varying float id; varying vec3 e1; ${SPINE}
      void main() { id = on.w; o = position; vec3 t, n, b; frame(on.x, t, n, b); vec3 z = normalize((n * cos(on.y) + b * sin(on.y)) + t * .7), x = normalize(cross(vec3(0., 1., .2), z)), y = cross(z, x); vec4 c = at4(on.x); e1 = vec3(0., 0., 1.);
        vec4 m = modelMatrix * vec4(around(on.x, on.y, .96) + (x * position.x * 1.35 + y * position.y + z * position.z * .85) * c.w * on.z, 1.); w = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }`, fragmentShader: SEED });
  }
  // What's on the ends of its arms
  forks() {
    const steel = this.set.keep(this.set.game.lambert({ color: 0xc9d2e4, emissive: 0x1c2a48, flatShading: true }));
    this.fork = [0, 1].map(() => {
      const g = new THREE.Group();
      const add = (geo, x, y, rx = 0, rz = 0) => { const m = new THREE.Mesh(this.set.keep(geo), steel); m.position.set(x, y, 0), m.rotation.set(rx, 0, rz), g.add(m); };
      add(new THREE.CylinderGeometry(0.5, 0.75, 2.4, 6), 0, 0.6), add(new THREE.BoxGeometry(5, 1, 0.8), 0, 2);
      for (const x of [-2.1, -0.7, 0.7, 2.1]) add(new THREE.CylinderGeometry(0.1, 0.42, 5.4, 5), x, 5.1, 0.12);
      this.root.add(g);
      return g;
    });
  }
  arm(k) {
    if (k < 2) return { front: true, s: 0.88, a: k ? 2.5 : 0.5, thick: 0.3, to: this.claws[k] };
    const o = super.arm(k);
    return { ...o, thick: o.thick * 0.8 };
  }
  // From round behind the Earth, up, and over you
  path(s, grown, coil, big, T, to) {
    const h = this.at;
    const K = KEYS, f = clamp(s) * (K.length - 1), i = Math.min(K.length - 2, Math.floor(f)), u = f - i;
    const one = (n) => { const [a, b, c, d] = [K[Math.max(0, i - 1)][n], K[i][n], K[i + 1][n], K[Math.min(K.length - 1, i + 2)][n]]; return b + 0.5 * u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a))); };
    const sway = (1 - s) * soft(s * 4);
    const near = soft((s - 0.45) / 0.5); // (the front of it goes where its head does)
    const fat = (0.3 + 0.7 * soft(s / 0.35)) * (1 + 0.1 * Math.sin(s * 11)) * (1 - 0.18 * Math.exp(-(((s - 0.84) / 0.07) ** 2)));
    return to.set(mix(REST.x, h.x, near) + one(0) + 5 * sway * Math.sin(T * 0.7 + s * 9), mix(REST.y, h.y, near) + one(1) + 5 * sway * Math.sin(T * 0.9 - s * 8) + this.lean * 6 * Math.sin(clamp((s - 0.5) * 2) * Math.PI), mix(REST.z, h.z, near) + one(2) + 4 * sway * Math.cos(T * 0.6 + s * 7), fat * HEAD);
  }
  // move, t: which of MOVES, and s into it. Gives how hard it's landing, 0 to 1
  act(T, move, t, markedHand=null) {
    const [long, hit] = MOVES[move];
    const end = soft((long - t) / 0.7);
    const wind = soft(t / Math.max(0.2, hit * 0.75)) * (1 - soft((t - hit * 0.8) / 0.25)) * end;
    const on = soft((t - hit * 0.8) / (hit * 0.2 + 0.05)) * end;
    const g = this.target;
    const bob = Math.sin(T * 1.1);
    const o = { open: 0.12 + 0.05 * bob, spread: 1.25 + 0.06 * bob, wake: 0.85, glow: 1, hurt: 0 };
    this.at.set(REST.x + 1.5 * Math.sin(T * 0.8), REST.y + 1.8 * bob, REST.z + 2 * Math.sin(T * 0.6)), (this.lean = 0);
    // (its arms, when they're not after you: up, and open)
    this.claws[0].set(REST.x - 15 + 2 * Math.sin(T * 0.9), REST.y + 14 + 2 * bob, 15), this.claws[1].set(REST.x - 13 + 2 * Math.cos(T * 0.8), REST.y + 11 - 2 * bob, -16);
    if (move === 'lash') { const c = this.claws[0]; c.lerp(_v.set(REST.x - 6, REST.y + 27, 16), wind), c.lerp(_v.set(g.x + 3.5, g.y + 2, 3), on), (this.lean = wind), (o.open += 0.35 * wind); }
    if (move === 'spit') (this.at.x += 5 * wind), (o.open = mix(o.open, 0.42, wind + on)), (o.glow += 1.2 * wind + 0.8 * on);
    if (move === 'stare') (o.spread += 0.35 * (wind + on)), (o.wake = 1), (o.glow += 1.6 * on);
    if (move === 'bite') { this.at.x += 9 * wind, this.at.lerp(_v.set(g.x + 17, g.y + 3.5, 1), on), (o.open = mix(o.open, 0.95, Math.max(wind, on))), (this.lean = -0.6 * on); for (const [k, c] of this.claws.entries()) c.lerp(_v.set(g.x + 6, g.y + 9, k ? -13 : 13), on); }
    if (move === 'reel') { const k = Math.exp(-t * 0.9) * end + 0.15 * end; this.at.x += 13 * k, (this.at.y += 7 * k * Math.sin(t * 5)), (o.spread = mix(o.spread, 0.25, end)), (o.wake = 0.4), (o.open = 0.6 * k), (o.hurt = Math.exp(-t * 4)); }
    if (move === 'roar') (this.at.y += 3 * on), (this.at.x -= 3 * on), (o.open = mix(o.open, 1, on)), (o.spread += 0.3 * on), (o.glow += on);
    if (move === 'die') { const k = soft(t / long); (o.open = mix(1, 0.3, k)), (o.spread = mix(1, -0.1, k)), (o.wake = 1 - soft(t / 3)), (o.hurt = 0.6 * (0.5 + 0.5 * Math.sin(t * 30)) * (1 - k)), (o.glow = 1 + 3 * soft((t - 1) / 2)), this.at.y -= 26 * k * k, (this.at.x += 10 * k); }
    if(markedHand)this.claws[0].copy(markedHand);
    this.set_({ T, grown: 1, much: 0.55, lamp: 1, ...o });
    this.fork.forEach((m, k) => { m.position.copy(this.claws[k]), _v.copy(this.claws[k]).sub(_w.set(this.at.x + 8, this.at.y + 8, this.claws[k].z * 0.4)).normalize(), m.quaternion.setFromUnitVectors(_up, _v), m.scale.setScalar(1.15); });
    return on;
  }
}
// Its line, from where its head is: [x, y, z], from its tail
const KEYS = [[190, -110, -260], [150, -34, -210], [96, -62, -120], [62, -66, -52], [46, -36, -14], [40, -6, -2], [24, 9, 0], [8, 3.5, 0], [0, 0, 0]];
export const REST = V(34, 11, 0);
const [_v, _w, _up] = [V(), V(), V(0, 1, 0)];
void ARMS;
