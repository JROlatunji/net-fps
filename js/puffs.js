// What goes off on the slanted shafts, on level 3's jumps (leaps.js BLAST): it was one plain ball. It's the same light that's behind the rams and in the cult (the Groom, Dec 27: the same
// ethereal colour and effects, but round: balls of it that build up, puff, explode, and push you off). They well up out of the shaft one after another, and swell, and shake; everything near is
// drawn in; they catch their breath; and then they go, all of them, outwards, the way you do. When, and who it throws, is leaps.js's. All of it's worked out from the clock, so it's the same for everybody.
import * as THREE from 'three';
import { NOISE, SNAP } from './devoted.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const BALLS = 13; // to a shaft: the first's the middle of it, and what comes at you
const MOTES = 34;
const SOON = 1.4; // s it builds up for (leaps.js blast)
const GONE = 1.25; // s, and there's nothing left of it
const FAR = 130; // m

export class Puffs {
  // plain: leapsview.js's balls, that these are instead of
  constructor(look, plain) {
    this.look = look;
    for (const b of plain) b.removeFromParent(), b.geometry.dispose();
    this.list = look.J.BLAST.map((o, id) => {
      const lamp = Object.assign(look.lamp(V(...o.c).add(V(o.n[0] * 0.5, 0.5, 0)), look.look.neon, 8, 2), { k: 0 });
      return { o, id, lamp, was: undefined, c: V(...o.c), n: V(o.n[0], 0, o.n[1]) };
    });
    const own = (m) => (look.mats.set(m.uuid, m), m);
    const lot = (g, m, n) => {
      const it = new THREE.InstancedMesh(g, own(m), n);
      it.puff = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage);
      g.setAttribute('puff', it.puff);
      it.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      (it.frustumCulled = false), (it.userData.moves = true);
      look.root.add(it);
      return it;
    };
    const o = { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending };
    const { res, time, neon } = look.uni;
    // puff: how bright; how far gone (0 all there, 1 nothing left); and which it is
    this.balls = lot(new THREE.IcosahedronGeometry(1, 3), new THREE.ShaderMaterial({ ...o, uniforms: { res, time, neon },
      vertexShader: `attribute vec3 puff; uniform vec2 res; uniform float time; varying vec3 vL; varying vec3 vN; varying vec3 vP; varying vec3 vK; ${NOISE}
      void main() {
        vK = puff; vL = position;
        // (it's never quite round, and never still)
        float q = n3(position * 1.7 + vec3(puff.z * 40., time * 2.2, 0.));
        vec4 v = viewMatrix * modelMatrix * instanceMatrix * vec4(position * (.86 + .28 * q), 1.);
        vN = mat3(viewMatrix) * mat3(modelMatrix * instanceMatrix) * normal; vP = v.xyz;
        gl_Position = projectionMatrix * v; ${SNAP}
      }`,
      fragmentShader: `uniform float time; uniform vec3 neon; varying vec3 vL; varying vec3 vN; varying vec3 vP; varying vec3 vK; ${NOISE}
      void main() {
        float f = abs(dot(normalize(vN), normalize(vP)));
        vec3 p = vL * 1.5 + vec3(vK.z * 37., -time * .9, time * .4);
        float q = n3(p + n3(p * 1.6) * 1.3) * .62 + n3(p * 3.3 - vec3(0., time * 1.7, 0.)) * .38;
        // (curls of it, brightest round the edge of the ball, and then the edge of that comes apart)
        float a = smoothstep(.34, .74, q) * .75 + smoothstep(.75, .3, f) * .42 * smoothstep(.3, .6, q);
        a *= smoothstep(.04, .42, f + (q - .5) * (.6 + vK.y));
        float g = vK.y * vK.y * .4 + vK.y * .55; a *= smoothstep(g - .2, g + .06, q);
        a = floor(a * vK.x * 7. + .5) / 7.;
        if (a <= 0.) discard;
        gl_FragColor = vec4(neon * a * (.3 + .6 * a) + vec3(.25, .5, .6) * step(.7, a) * a * .5, 1.);
      }` }), this.list.length * BALLS);
    this.motes = lot(new THREE.BoxGeometry(0.018, 0.018, 1), new THREE.ShaderMaterial({ ...o, uniforms: { res, neon },
      vertexShader: `attribute vec3 puff; uniform vec2 res; varying float vA; void main() { vA = puff.x; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.); ${SNAP} }`,
      fragmentShader: 'uniform vec3 neon; varying float vA; void main() { gl_FragColor = vec4(neon * vA + vec3(.2, .35, .35) * step(.8, vA) * vA, 1.); }' }), this.list.length * MOTES);
  }

  // somewhere on a ball round it, a bit further out the way it throws you than back into the shaft
  way(q, n, lean) {
    const [a, y] = [some(q, 1) * 6.2832, some(q, 2) * 1.7 - 0.7];
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    return _d.set(Math.cos(a) * r, y, Math.sin(a) * r).addScaledVector(n, lean).normalize();
  }
  ball(i, p, r, bright, gone, id) {
    this.balls.setMatrixAt(i, _m.compose(p, _q.identity(), _s.setScalar(Math.max(0, bright > 0.02 && gone < 1 ? r : 0))));
    this.balls.puff.setXYZ(i, bright, gone, id);
  }
  mote(i, p, d, long, bright) {
    const k = bright > 0.02 ? 1 : 0;
    this.motes.setMatrixAt(i, _m.compose(p, _q.setFromUnitVectors(_z, d), _s.set(k, k, k * long)));
    this.motes.puff.setXYZ(i, bright, 0, 0);
  }

  // T: the clock everything moves by; jet: jets.js, for the noise of it
  update(T, jet) {
    const eye = this.look.game.camera.position;
    let near = false;
    for (const s of this.list) {
      const { o, id, lamp, c, n } = s;
      const away = c.distanceTo(eye);
      if (away > FAR) { (lamp.k = 0), (s.was = undefined); continue; }
      near = true;
      const p = (((T - o.late) % o.every) + o.every) % o.every;
      const { warn } = this.look.J.blast(o, T);
      const out = p < GONE;
      if (s.was > p && p < 0.3) this.go(s, away, jet);
      s.was = p;
      // (the last of it, it's all drawn in, before it goes)
      const breath = soft((warn - 0.87) / 0.13);
      const shake = warn * warn * 0.07;
      const [at0, m0] = [id * BALLS, id * MOTES];
      for (let i = 0; i < BALLS; i++) {
        const q = id * 53 + i;
        const seed = some(q, 3);
        if (out && i === 0) {
          // what gets you: right across what you're stood on, by the time it's done with you
          const k = 1 - Math.exp(-p * 9);
          this.ball(at0, _p.copy(c).addScaledVector(n, 1.5 * k), 0.8 + 2 * k, 1 - 0.4 * clamp(p / 0.5), clamp(p / 0.55), seed);
        } else if (out) {
          // and the rest: thrown out, swelling, slowing down, and coming apart
          const d = this.way(q, n, 0.75);
          const life = 0.55 + 0.65 * some(q, 4);
          const far = ((8 + 15 * some(q, 5)) * (1 - Math.exp(-4 * p))) / 4;
          this.ball(at0 + i, _p.copy(c).addScaledVector(d, 0.45 + far).setY(_p.y + 0.35 * p), (0.3 + 0.36 * some(q, 6)) * (1 + 1.2 * (1 - Math.exp(-5 * p))), 1.05 - 0.35 * clamp(p / life), clamp(p / life), seed);
        } else {
          // one after another, each of them a puff: out too far, and back a bit
          const born = i ? 0.06 + 0.66 * ((i - 1) / (BALLS - 1)) : 0;
          const u = clamp((warn - born) / 0.2);
          const pop = u * (1 + 0.55 * Math.sin(u * Math.PI));
          const d = this.way(q, n, 0.35);
          const r = i ? (0.17 + 0.24 * some(q, 6)) * pop * (1 + 0.35 * warn) : 0.17 + 0.03 * Math.sin(T * 2.6 + id) + 0.3 * soft(warn);
          _p.copy(c).addScaledVector(d, i ? (0.3 + 0.72 * soft(warn)) * (1 - 0.6 * breath) : 0);
          _p.x += shake * Math.sin(T * 61 + q * 5), _p.y += shake * Math.sin(T * 53 + q * 3), _p.z += shake * Math.cos(T * 57 + q * 7);
          this.ball(at0 + i, _p, r * (1 - 0.25 * breath), 0.6 + 0.25 * warn + 0.4 * breath, i ? 0.25 * (1 - warn) : 0.2 * (1 - warn), seed);
        }
      }
      for (let i = 0; i < MOTES; i++) {
        const q = id * 91 + i + 500;
        const d = this.way(q, n, out ? 0.9 : 0.4);
        if (out) {
          const life = 0.3 + 0.7 * some(q, 4);
          const v = 14 + 18 * some(q, 5);
          this.mote(m0 + i, _p.copy(c).addScaledVector(d, 0.5 + (v * (1 - Math.exp(-3.4 * p))) / 3.4), d, 0.12 + 1.3 * Math.exp(-5 * p), 1.1 * clamp(1 - p / life));
        } else {
          // (in, quicker and quicker, from further off than the balls ever get)
          const u = (T * (0.7 + 0.5 * some(q, 7)) + some(q, 8)) % 1;
          this.mote(m0 + i, _p.copy(c).addScaledVector(d, 0.3 + 2.3 * (1 - u * u)), d, 0.08 + 0.4 * u, warn * Math.min(1, u * 4) * 0.9);
        }
      }
      lamp.k = out ? Math.exp(-p * 4.5) * 1.5 : 0.12 + warn * warn * (0.6 + 0.15 * Math.sin(T * 41));
    }
    this.balls.visible = this.motes.visible = near;
    if (near) for (const m of [this.balls, this.motes]) (m.instanceMatrix.needsUpdate = true), (m.puff.needsUpdate = true);
  }

  // It goes: a soft, deep thump, and the air going out of it. (Only you feel it, and only if it's by you)
  go({ o, c }, away, jet) {
    const { game } = this.look;
    const near = clamp(1 - away / 45) ** 1.5;
    jet?.thump(0.8 * near, 130, 34, 0.5), jet?.blast(0.9 * near, 0.65, 2600, 140);
    const me = game.obs ? null : game.leaper;
    if (me && this.look.J.over(o, [me.x, me.y, me.z], 1) && Math.abs(me.y - o.y) < 3) game.shake = Math.max(game.shake ?? 0, 0.4);
    else if (!game.obs && c.distanceTo(game.camera.position) < 12) game.shake = Math.max(game.shake ?? 0, 0.1);
  }
}
const [_p, _d, _s, _z] = [V(0, 0, 0), V(0, 0, 0), V(1, 1, 1), V(0, 0, 1)];
const [_m, _q] = [new THREE.Matrix4(), new THREE.Quaternion()];
