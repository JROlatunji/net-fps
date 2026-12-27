// What goes off on the slanted shafts, on level 3's jumps (leaps.js BLAST): it was one plain ball. It's the same light that's behind the rams and in the cult (the Groom, Dec 27), and there's
// a torn round vent in the shaft for it to come out of. It builds up in the mouth of that as balls, one after another, that swell and shake; everything near is drawn in; they catch their
// breath; and then it all goes one way, out across what you're stood on: a white-hot jet, that frays into long wisps (his, Dec 27: “build up as spheres but then puff out directionally”).
// When, and who it throws, is leaps.js's. All of it's worked out from the clock, so it's the same for everybody.
import * as THREE from 'three';
import { NOISE, SNAP } from './devoted.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const BALLS = 13; // to a shaft: the first's the middle of it, and the biggest
const MOTES = 34;
const WISPS = 30;
const LONG = 9; // m, the jet
const MOUTH = 0.62; // m across the middle of the vent, to its edge
const GONE = 1.25; // s, and there's nothing left of it
const FAR = 130; // m

export class Puffs {
  // plain: leapsview.js's balls, that these are instead of
  constructor(look, plain) {
    this.look = look;
    for (const b of plain) b.removeFromParent(), b.geometry.dispose();
    const hull = new THREE.Color(look.look.hull);
    this.list = look.J.BLAST.map((o, id) => {
      // where the face of the shaft is, a metre up from what you stand on, and how it leans
      const [[x, y, z], [a, b]] = look.J.SHAFT[id];
      const n = V(o.n[0], 0, o.n[1]);
      const up = V(a * 15, 58, b * 15).normalize();
      const face = n.clone().addScaledVector(up, -n.dot(up)).normalize();
      const at = V(x, y, z).addScaledVector(face, 1.31);
      at.addScaledVector(up, (o.y + 1.05 - at.y) / up.y);
      const g = new THREE.Group();
      g.position.copy(at), g.quaternion.setFromUnitVectors(V(0, 0, 1), face);
      look.root.add(g);
      look.add(this.vent(id, hull), (look.torn ??= look.stone({ ROUND: 1 })), 0, 0, 0, g);
      const c = at.clone().addScaledVector(n, 0.3);
      const lamp = Object.assign(look.lamp(c.clone().addScaledVector(n, 0.8).setY(c.y + 0.3), look.look.neon, 8, 2), { k: 0 });
      return { o, id, lamp, was: undefined, c, n, g };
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
        mat3 m = mat3(modelMatrix * instanceMatrix); vN = mat3(viewMatrix) * (m * (normal / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])))); vP = v.xyz;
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
    // the vent itself: black, with that in the back of it
    const e = (this.lit = this.list.map(() => ({ value: 0 })));
    this.list.forEach((s, i) => look.add(new THREE.CircleGeometry(MOUTH * 1.12, 14), own(new THREE.ShaderMaterial({ uniforms: { res, time, neon, e: e[i] }, side: THREE.DoubleSide,
      vertexShader: `uniform vec2 res; varying vec3 vL; void main() { vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); ${SNAP} }`,
      fragmentShader: `uniform float time; uniform float e; uniform vec3 neon; varying vec3 vL; ${NOISE}
      void main() { float r = length(vL.xy) / ${MOUTH}; float q = n3(vec3(vL.xy * 4., time * (.6 + e * 4.))); float a = clamp((1.15 - r) * (.25 + 1.5 * e) + (q - .6) * .9, 0., 1.); a = floor(a * 6. + .5) / 6.; gl_FragColor = vec4(vec3(.004, .008, .014) + neon * a * .9 + vec3(.55, .65, .6) * a * a * e, 1.); }` })), 0, 0, 0.02, s.g));
    // The jet. along: 0 at the mouth of it, 1 at the far end; puff: how far out it's got, how far out it's gone from behind, and which it is
    const jet = `float reach(float along, vec3 k) { return smoothstep(k.x, k.x - .22, along) * smoothstep(k.y - .16, k.y + .06, along) * (1. - .6 * min(1., k.y)); }
      float close(float d) { return .16 + .84 * smoothstep(.6, 5., d); }`; // (stood in it, you can still see)
    // the body: cones, one in another, all streaks
    const cone = new THREE.CylinderGeometry(1, 0.16, 1, 18, 8, true).rotateX(Math.PI / 2).translate(0, 0, 0.5);
    this.cones = lot(cone, new THREE.ShaderMaterial({ ...o, uniforms: { res, time, neon },
      vertexShader: `attribute vec3 puff; uniform vec2 res; varying vec3 vL; varying vec3 vN; varying vec3 vP; varying vec3 vK; void main() { vK = puff; vL = position; mat3 m = mat3(modelMatrix * instanceMatrix); vN = mat3(viewMatrix) * (m * (vec3(normal.xy, normal.z) / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])))); vec4 v = viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.); vP = v.xyz; gl_Position = projectionMatrix * v; ${SNAP} }`,
      fragmentShader: `uniform float time; uniform vec3 neon; varying vec3 vL; varying vec3 vN; varying vec3 vP; varying vec3 vK; ${NOISE} ${jet}
      void main() {
        float f = abs(dot(normalize(vN), normalize(vP))), z = vL.z;
        vec2 d = normalize(vL.xy);
        float q = n3(vec3(d * 3.4 + vK.z * 9., z * 1.8 - time * 5.)) * .55 + n3(vec3(d * 9. + vK.z * 5., z * 2.6 - time * 9.)) * .45;
        float a = smoothstep(.3 + .42 * z, .78 + .2 * z, q) * (1. - z) + smoothstep(.3, .0, z) * .75;
        a *= reach(z, vK) * smoothstep(.0, .55, f) * close(length(vP));
        a = floor(a * 9. + .5) / 9.; if (a <= 0.) discard;
        gl_FragColor = vec4(neon * a * .6 + vec3(.45, .6, .62) * smoothstep(.45, 1., a) * a, 1.);
      }` }), this.list.length * 3);
    // and the wisps: long, soft, a bit bent, always side on to you
    const strip = new THREE.PlaneGeometry(1, 1, 1, 16).translate(0, 0.5, 0);
    this.wisps = lot(strip, new THREE.ShaderMaterial({ ...o, uniforms: { res, time, neon },
      vertexShader: `attribute vec3 puff; uniform vec2 res; uniform float time; varying vec2 vU; varying vec3 vK; varying float vD; ${NOISE} void main() {
        vK = puff; vU = vec2(position.x * 2., position.y); mat4 m = modelMatrix * instanceMatrix;
        vec3 d = m[2].xyz; float s = position.y;
        vec3 w = m[3].xyz + d * s + m[1].xyz * s * s * sin(puff.z * 40. + s * 2.5 - time * 2.);
        // (it snakes, more and more the further out it's got)
        w += (vec3(n3(vec3(s * 3.5 - time * 3., puff.z * 60., 1.)), n3(vec3(s * 3.5 - time * 3., puff.z * 60., 7.)), n3(vec3(s * 3.5 - time * 3., puff.z * 60., 13.))) - .5) * s * (1.5 + 1.6 * puff.y);
        vec3 side = normalize(cross(d, w - cameraPosition) + vec3(0., 1e-4, 0.));
        w += side * position.x * length(m[0].xyz) * (.25 + .75 * smoothstep(0., .6, s)); vD = distance(w, cameraPosition);
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); ${SNAP} }`,
      fragmentShader: `uniform float time; uniform vec3 neon; varying vec2 vU; varying vec3 vK; varying float vD; ${NOISE} ${jet}
      void main() {
        float q = n3(vec3(vU.x * 2.2, vU.y * 4. - time * 7., vK.z * 50.)) * .6 + n3(vec3(vU.x * 5., vU.y * 7. - time * 11., vK.z * 90.)) * .4;
        float a = smoothstep(1., .1, abs(vU.x) + (q - .5) * 1.5) * pow(1.02 - vU.y, 1.3) * smoothstep(.12 + .3 * vU.y + .2 * vK.y, .62 + .2 * vU.y, q) * 1.35 * reach(vU.y, vK) * close(vD);
        a = floor(a * 9. + .5) / 9.; if (a <= 0.) discard;
        gl_FragColor = vec4(neon * a * .72 + vec3(.4, .52, .55) * a * a * .7, 1.);
      }` }), this.list.length * WISPS);
    this.motes = lot(new THREE.BoxGeometry(0.018, 0.018, 1), new THREE.ShaderMaterial({ ...o, uniforms: { res, neon },
      vertexShader: `attribute vec3 puff; uniform vec2 res; varying float vA; void main() { vA = puff.x; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.); ${SNAP} }`,
      fragmentShader: 'uniform vec3 neon; varying float vA; void main() { gl_FragColor = vec4(neon * vA + vec3(.2, .35, .35) * step(.8, vA) * vA, 1.); }' }), this.list.length * MOTES);
  }

  get lots() {
    return (this.all ??= [this.balls, this.motes, this.cones, this.wisps]);
  }
  // What it comes out of: a round mouth, burst open from inside, its edges bent out. (Only to look at, like the rest)
  vent(id, hull) {
    const [p, u, t] = [[], [], []];
    const tri = (a, b, c, k, bare) => { for (const v of [a, b, c]) p.push(v.x, v.y, v.z), u.push(v.x + v.z, v.y), t.push(hull.r * k, hull.g * k, hull.b * k, bare ? -0.04 : 0); };
    const N = 18;
    const ring = (r, z, j, wild, tall = 0) => Array.from({ length: N }, (_, i) => { const a = (i / N) * 6.2832; const q = id * 71 + i + j * 29; const k = MOUTH * (r + wild * (some(q, 21) - 0.5)); return V(Math.cos(a) * k, Math.sin(a) * k, z + tall * some(q, 22) ** 1.5); });
    // (the wall, up to a collar, over the lip of it, and back down inside)
    const rings = [ring(1.55, 0, 0, 0.35), ring(1.32, 0.1, 1, 0.16, 0.12), ring(1.12, 0.16, 2, 0.1, 0.3), ring(0.98, 0.1, 3, 0.08, 0.1), ring(1.02, 0.015, 4, 0)];
    for (let j = 0; j < 4; j++) for (let i = 0; i < N; i++) {
      const [a, b, c, d] = [rings[j][i], rings[j][(i + 1) % N], rings[j + 1][(i + 1) % N], rings[j + 1][i]];
      const q = id * 131 + j * 37 + i;
      tri(a, b, d, 0.35 + 0.7 * some(q, 23), some(q, 24) > 0.6), tri(b, c, d, 0.3 + 0.6 * some(q, 25), some(q, 26) > 0.6);
    }
    const g = new THREE.BufferGeometry();
    for (const [k, v, n] of [['position', p, 3], ['uv', u, 2], ['tone', t, 4]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, n));
    g.computeVertexNormals();
    return g;
  }

  // one way out of it: n, and off that by as much as wide
  out(q, n, wide) {
    const [a, r] = [some(q, 11) * 6.2832, wide * Math.sqrt(some(q, 12))];
    return _d.copy(n).addScaledVector(_y, Math.sin(a) * r * 0.8 + 0.05).addScaledVector(_x.set(-n.z, 0, n.x), Math.cos(a) * r).normalize();
  }
  // somewhere on a ball round it, a bit further out the way it throws you than back into the shaft
  way(q, n, lean) {
    const [a, y] = [some(q, 1) * 6.2832, some(q, 2) * 1.7 - 0.7];
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    return _d.set(Math.cos(a) * r, y, Math.sin(a) * r).addScaledVector(n, lean).normalize();
  }
  // d, long: pulled out that way, that much longer than it's wide
  ball(i, p, r, bright, gone, id, d = _z, long = 1) {
    const k = bright > 0.02 && gone < 1 ? Math.max(0, r) : 0;
    this.balls.setMatrixAt(i, _m.compose(p, _q.setFromUnitVectors(_z, d), _s.set(k, k, k * long)));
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
        if (out) {
          // off down the jet, each of them pulled out long, and gone into it almost at once
          const d = this.out(q, n, 0.3);
          const life = 0.16 + 0.2 * some(q, 4);
          const far = ((22 + 16 * some(q, 5)) * (1 - Math.exp(-6 * p))) / 6;
          this.ball(at0 + i, _p.copy(c).addScaledVector(d, 0.1 + far), (i ? 0.2 + 0.24 * some(q, 6) : 0.5) * (1 + 2.2 * p), 1 - 0.4 * clamp(p / life), clamp(p / life), seed, d, 1 + 16 * p);
        } else {
          // one after another, each of them a puff: out too far, and back a bit
          const born = i ? 0.06 + 0.66 * ((i - 1) / (BALLS - 1)) : 0;
          const u = clamp((warn - born) / 0.2);
          const pop = u * (1 + 0.55 * Math.sin(u * Math.PI));
          const d = this.way(q, n, 0.35);
          const r = i ? (0.17 + 0.24 * some(q, 6)) * pop * (1 + 0.35 * warn) : 0.17 + 0.03 * Math.sin(T * 2.6 + id) + 0.3 * soft(warn);
          _p.copy(c).addScaledVector(d, i ? (0.24 + 0.5 * soft(warn)) * (1 - 0.6 * breath) : 0);
          _p.x += shake * Math.sin(T * 61 + q * 5), _p.y += shake * Math.sin(T * 53 + q * 3), _p.z += shake * Math.cos(T * 57 + q * 7);
          this.ball(at0 + i, _p, r * (1 - 0.25 * breath), 0.6 + 0.25 * warn + 0.4 * breath, i ? 0.25 * (1 - warn) : 0.2 * (1 - warn), seed);
        }
      }
      for (let i = 0; i < MOTES; i++) {
        const q = id * 91 + i + 500;
        const d = out ? this.out(q, n, 0.42) : this.way(q, n, 0.6);
        if (out) {
          const life = 0.3 + 0.7 * some(q, 4);
          const v = 20 + 22 * some(q, 5);
          this.mote(m0 + i, _p.copy(c).addScaledVector(d, 0.5 + (v * (1 - Math.exp(-3.4 * p))) / 3.4), d, 0.12 + 1.3 * Math.exp(-5 * p), 1.1 * clamp(1 - p / life));
        } else {
          // (in, quicker and quicker, from further off than the balls ever get)
          const u = (T * (0.7 + 0.5 * some(q, 7)) + some(q, 8)) % 1;
          this.mote(m0 + i, _p.copy(c).addScaledVector(d, 0.3 + 2.3 * (1 - u * u)), d, 0.08 + 0.4 * u, warn * Math.min(1, u * 4) * 0.9);
        }
      }
      // (it's out as far as it goes in a sixth of a second, and it's over: you're thrown as long as it's got you. Then it's cut off at the mouth, and what's left blows away)
      const [head, tail] = [out ? 0.1 + 1.2 * (1 - Math.exp(-p * 15)) : 0, soft((p - 0.24) / 0.85) * 1.2];
      for (let i = 0; i < 3; i++) {
        const w = [0.7, 1.45, 2.3][i] * (1 + 0.35 * p);
        this.cones.setMatrixAt(id * 3 + i, _m.compose(_p.copy(c).addScaledVector(n, -0.25), _q.setFromUnitVectors(_z, _d.copy(n).setY(0.05).normalize()), _s.set(out ? w : 0, out ? w : 0, out ? LONG * [1, 0.85, 0.65][i] : 0)));
        this.cones.puff.setXYZ(id * 3 + i, head, tail, some(id * 7 + i, 13));
      }
      for (let i = 0; i < WISPS; i++) {
        const q = id * 67 + i + 900;
        const d = this.out(q, n, 0.4);
        const long = out ? LONG * (0.55 + 0.7 * some(q, 14)) : 0;
        const wide = (0.22 + 0.5 * some(q, 15)) * (1 + 0.9 * p);
        // (by hand: across, how it bends, along, and where from)
        _x.set(-d.z, 0, d.x).normalize(), _s.set(0, 1, 0).multiplyScalar(some(q, 16) - 0.4).addScaledVector(_x, some(q, 17) - 0.5).multiplyScalar(0.9 + p);
        _m.makeBasis(_x.multiplyScalar(out ? wide : 0), _s, _d.multiplyScalar(long)).setPosition(_p.copy(c).addScaledVector(n, -0.15).setY(c.y + 0.5 * MOUTH * (some(q, 18) - 0.5)));
        this.wisps.setMatrixAt(id * WISPS + i, _m);
        this.wisps.puff.setXYZ(id * WISPS + i, head * (0.8 + 0.3 * some(q, 19)), tail * (0.75 + 0.5 * some(q, 20)), some(q, 21));
      }
      this.lit[id].value = out ? Math.exp(-p * 3.5) : 0.1 + 0.6 * warn * warn + 0.3 * breath;
      lamp.k = out ? Math.exp(-p * 4.5) * 1.5 : 0.12 + warn * warn * (0.6 + 0.15 * Math.sin(T * 41));
    }
    for (const m of this.lots) m.visible = near;
    if (near) for (const m of this.lots) (m.instanceMatrix.needsUpdate = true), (m.puff.needsUpdate = true);
  }

  // It goes: a deep thump, and a long rush of air. (Only you feel it, and only if it's by you)
  go({ o, c }, away, jet) {
    const { game } = this.look;
    const near = clamp(1 - away / 45) ** 1.5;
    jet?.thump(0.7 * near, 130, 34, 0.4), jet?.blast(1.1 * near, 0.9, 5200, 260);
    const me = game.obs ? null : game.leaper;
    if (me && this.look.J.over(o, [me.x, me.y, me.z], 1) && Math.abs(me.y - o.y) < 3) game.shake = Math.max(game.shake ?? 0, 0.4);
    else if (!game.obs && c.distanceTo(game.camera.position) < 12) game.shake = Math.max(game.shake ?? 0, 0.1);
  }
}
const [_p, _d, _x, _s, _y, _z] = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0), V(1, 1, 1), V(0, 1, 0), V(0, 0, 1)];
const [_m, _q] = [new THREE.Matrix4(), new THREE.Quaternion()];
