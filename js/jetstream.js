// Everybody's own colour of jet on level 3's jumps, and the smoke it leaves behind (the Groom, Dec 27). What each colour is, and how the smoke looks, is Claude's, NOT approved.
// They go with everybody's suits (docs/level-3-suits.md).
// The smoke's one lot of flat puffs, all drawn in one go: each is written down once, when it comes out, and the graphics card works out the rest. It's only ever something to look at.
import * as THREE from 'three';
import { NOISE, SNAP } from './devoted.js';

// (The colours: he loves them, Dec 27.) By who they are, since there's only ever one of each: so it's the same on every machine, and it stays yours. (None of them white, which is what's about to hit you, or the cult's pale blue)
export const JET = {
  groom: 0x2f6bff, bestman: 0x1f9e4a, maid: 0xff3fa4, flower: 0xff9d8a, ring: 0xff960a, bartender: 0x12d6b0, ex: 0xff2230,
  manager: 0xb4bcc8, crasher: 0xb6f01c, photo: 0x6a2bff, caterer: 0xffd21f, dj: 0xe22cff, mother: 0xc4a6ff,
};
// and what comes out of the other jet, for the two who've got two: the flag's red, and ketchup
export const JET2 = { groom: 0xff2a3a, caterer: 0xe8321e };
export const jetOf = (char, i = 0) => (i && JET2[char]) || (JET[char] ?? (i ? JET2.groom : JET.groom));

export const CLOCK = { value: 0 }; // s: what the smoke and the flames go by (one for good: people outlast a level)
const MOST = 900; // puffs at once: past that, the oldest go
const FAR = 75; // m: nobody's going to see it from further

export class Jetstream {
  constructor(root, uni) {
    this.next = 0;
    this.fresh = false;
    const g = (this.geometry = new THREE.InstancedBufferGeometry());
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.instanceCount = MOST;
    // from: where, and when; go: which way (m/s), and how long it lasts; hue: its colour, and how big
    for (const n of ['from', 'go', 'hue']) (this[n] = new THREE.InstancedBufferAttribute(new Float32Array(MOST * 4), 4)).setUsage(THREE.DynamicDrawUsage), g.setAttribute(n, this[n]);
    this.material = new THREE.ShaderMaterial({ uniforms: { res: uni.res, time: CLOCK }, transparent: true, depthWrite: false,
      vertexShader: `uniform vec2 res; uniform float time; attribute vec4 from; attribute vec4 go; attribute vec4 hue; varying vec2 vU; varying vec3 vC; varying float vA; varying float vN; varying float vS;
      void main() { float t = time - from.w; vA = go.w > 0. ? t / go.w : 2.; vU = position.xy; vC = hue.rgb; vS = fract(from.w * 7.31 + from.x * 3.17 + from.z * 5.71) * 40.;
        if (vA < 0. || vA >= 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        vec3 p = from.xyz + go.xyz * (1. - exp(-3. * t)) / 3. + .16 * vA * vec3(sin(vS + t * 1.7), sin(vS * 1.3 + t), cos(vS + t * 1.4));
        vec4 v = viewMatrix * vec4(p, 1.); vN = smoothstep(.9, 3., -v.z);
        v.xy += position.xy * hue.w * (.4 + 1.6 * (1. - exp(-3. * vA)));
        gl_Position = projectionMatrix * v; ${SNAP} }`,
      // (lit by the jet to begin with, and then it's smoke, with a bit of whose it was left in it)
      fragmentShader: `uniform float time; varying vec2 vU; varying vec3 vC; varying float vA; varying float vN; varying float vS; ${NOISE}
      void main() { float r = length(vU); float q = n3(vec3(vU * 2.1 + vS, vS + time * .5)) * .6 + n3(vec3(vU * 4.6 - vS, vS - time * .8)) * .4;
        float a = (1. - r * r) * (.1 + 1.6 * q) * (1. - vA) * vN; if (a < .13) discard;
        a = min(.6, ceil(a * 5.) / 5. * .6);
        float lit = floor((.5 + .32 * vU.y + .4 * (q - .5)) * 5. + .5) / 5.;
        vec3 smoke = mix(vec3(.46, .5, .58), vC, max(.5, 1. - 9. * dot(vC, vec3(.33)))) * (.3 + .95 * lit);
        gl_FragColor = vec4(mix(smoke, vC * (.55 + lit), exp(-vA * 6.)), a); }` });
    this.mesh = new THREE.Mesh(g, this.material);
    (this.mesh.frustumCulled = false), (this.mesh.renderOrder = 3), (this.mesh.userData.moves = true);
    root.add(this.mesh);
  }
  // One puff. v: m/s; s: how big, m; life: s; ago: s since it came out
  puff(p, v, color, s, life, ago = 0) {
    const i = this.next;
    this.next = (i + 1) % MOST;
    this.from.setXYZW(i, p.x, p.y, p.z, CLOCK.value - ago), this.go.setXYZW(i, v.x, v.y, v.z, life), this.hue.setXYZW(i, color.r, color.g, color.b, s);
    this.fresh = true;
  }
  // Out of one nozzle, for as long as it's lit. o: what's remembered of it; at: where it is now; out: which way it blows; on: how hard, 0 to 1.5
  trail(o, at, out, color, on, dt) {
    const was = (o.at ??= at.clone());
    if (was.distanceToSquared(at) > 9) was.copy(at); // (they've been put somewhere else)
    o.due = on > 0.05 ? (o.due ?? 0) + dt * (8 + 9 * Math.min(1.4, on)) : 0;
    // (spread along the way it's come, or it'd be in lumps on a slow machine)
    const n = Math.min(8, Math.floor(o.due));
    o.due -= Math.floor(o.due);
    for (let i = 0; i < n; i++) {
      const k = (i + Math.random()) / n;
      _p.lerpVectors(was, at, k).addScaledVector(out, 0.35 + 0.45 * Math.random() * on);
      _v.copy(out).multiplyScalar(2.2 + 2.5 * on).add(_r());
      this.puff(_p, _v, color, 0.12 + 0.07 * on + 0.06 * Math.random(), 1.1 + 0.9 * Math.random(), (1 - k) * dt);
    }
    was.copy(at);
  }
  // A push: a ring of it, blown out below them; and landing, or running dry, a smaller one
  // (other: every second one of them's this colour)
  ring(at, color, n, wide, big, down = 1.5, other = color) {
    for (let i = 0; i < n; i++) {
      const a = ((i + Math.random() * 0.6) / n) * Math.PI * 2;
      _v.set(Math.cos(a) * wide, -down * (0.5 + Math.random()), Math.sin(a) * wide);
      this.puff(_p.copy(at).addScaledVector(_v, 0.03), _v, i % 2 ? other : color, big * (0.8 + 0.5 * Math.random()), 1.1 + 0.7 * Math.random());
    }
  }
  near(p, eye) {
    return p.distanceToSquared(eye) < FAR * FAR;
  }
  update(dt) {
    CLOCK.value += dt;
    if (this.fresh) for (const a of [this.from, this.go, this.hue]) a.needsUpdate = true;
    this.fresh = false;
  }
  dispose() {
    this.mesh.removeFromParent(), this.geometry.dispose(), this.material.dispose();
  }
}
const [_p, _v, _w] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
const _r = () => _w.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.9);
export const SOOT = new THREE.Color(0x14161c); // (what they cough up as they run out)
