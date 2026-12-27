// What the Choir sing at you, over the tiny hole on level 3's jumps (leapsrun.js shoot has when, and who it gets): it was a plain ball. Now it's a voice, with a face on it: a wailing
// head, black, with the cult's own light getting out of it, torn off the front of a long flame, with three ribbons wound round it, and the rings of the note it's singing left hanging in the air behind.
// Whoever's next to sing draws it in first (docs/level-3.md: the one that's lit is the one that's singing); and it breaks, on you or on what you're stood on.
import * as THREE from 'three';
import { NOISE, SNAP } from './devoted.js';
import { SHOT, landing } from './leapsrun.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const MANY = 16; // of them at once, at most
const TAIL = 6.5; // m
const RINGS = 6; // left behind each one
const EVERY = 0.085; // s, between those
const SPARKS = 14;
const BROKEN = 0.75; // s, and there's nothing left of it
const NOTES = [220, 261.6, 329.6]; // one each: between them, a chord

export class Hymns {
  // plain: leapsview.js's balls, that these are instead of
  constructor(look, plain) {
    this.look = look;
    for (const b of plain) b.m.removeFromParent();
    this.all = [];
    this.singers = look.J.GUN.map((p, i) => ({ p: V(...p), i, k: 0, t: 0, of: 0, kick: 0, yaw: Math.PI }));
    this.lamps = Array.from({ length: 3 }, () => Object.assign(look.lamp(V(0, -9999, 0), look.look.neon, 9, 2.2), { k: 0 }));
    const { res, time, neon } = look.uni;
    const uniforms = { res, time, neon };
    this.lots = [];
    // puff: three numbers for each of them, that mean something different to each kind
    const lot = (g, o, n) => {
      const m = new THREE.ShaderMaterial({ uniforms, ...o });
      look.mats.set(m.uuid, m);
      const it = new THREE.InstancedMesh(g, m, n);
      g.setAttribute('puff', (it.puff = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage)));
      it.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      (it.frustumCulled = false), (it.userData.moves = true), (it.count = 0), (it.most = n);
      look.root.add(it), this.lots.push(it);
      return it;
    };
    const light = { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending };
    const near = 'float close(float d) { return .12 + .88 * smoothstep(.7, 4., d); }'; // (when it's got you, you can still see)

    // The head of it. puff: how much of it there is; which it is; how wide its mouth is
    this.heads = lot(new THREE.IcosahedronGeometry(1, 4), {
      vertexShader: `attribute vec3 puff; uniform vec2 res; uniform float time; varying vec3 vL; varying vec3 vN; varying vec3 vP; varying vec3 vK; ${NOISE}
      void main() {
        vK = puff; vL = position; vec3 p = position;
        // (a long jaw, cheeks sucked in, and the back of it already coming away)
        p.y -= .34 * puff.z * smoothstep(.1, -.8, p.y) * smoothstep(-.4, .5, p.z);
        p.x *= 1. - .26 * smoothstep(.25, -.7, p.y);
        p *= 1. + (n3(position * 2.6 + vec3(puff.y * 40., 0., time * 7.)) - .5) * (.16 + .75 * smoothstep(.2, -.9, position.z));
        mat4 m = modelMatrix * instanceMatrix; vN = mat3(viewMatrix) * normalize(mat3(m) * normal);
        vec4 v = viewMatrix * m * vec4(p, 1.); vP = v.xyz; gl_Position = projectionMatrix * v; ${SNAP}
      }`,
      fragmentShader: `uniform float time; uniform vec3 neon; varying vec3 vL; varying vec3 vN; varying vec3 vP; varying vec3 vK; ${NOISE}
      float hole(vec2 p, vec2 c, vec2 r, float lean) { p -= c; p.y += p.x * lean; return length(p / r); }
      void main() {
        float f = abs(dot(normalize(vN), normalize(vP)));
        float q = n3(vL * 3.2 + vec3(vK.y * 30., 0., time * 6.)) * .6 + n3(vL * 8. + vec3(0., time * 3., time * 9.)) * .4;
        // (it's coming apart: at its edges, and more and more of it towards the back)
        if (q < (1. - vK.x) * 1.1 || q < .62 - f * 1.1 || (vL.z < .1 && q < .1 - vL.z * .8)) discard;
        vec2 p = vL.xy + (q - .5) * .2;
        float s = sign(p.x);
        // (two eyes, pulled down at the outside; and the mouth: that's where the light gets out)
        float d = vL.z > 0. ? min(hole(p, vec2(s * .36, .26), vec2(.23, .13), s * .7), hole(p, vec2(0., -.42), vec2(.19, .14 + .32 * vK.z), 0.)) : 9.;
        // black, with currents of it running back over it
        float w = n3(vec3(vL.xy * 3.4 + n3(vL * 4. + time) * 1.4, vL.z * 1.6 + time * 5. + vK.y * 20.));
        float a = smoothstep(.13, .0, abs(w - .5)) * .7 + smoothstep(.8, .25, f) * .75 + smoothstep(2.1, 1., d) * .5 + smoothstep(.2, -.7, vL.z) * .5;
        a = floor(clamp(a, 0., 1.2) * 6. + .5) / 6.;
        vec3 c = vec3(.0, .012, .03) + neon * a * .8 + vec3(.4, .5, .5) * smoothstep(.75, 1.2, a);
        c = d < .72 + .2 * q ? vec3(.93, 1., 1.) : d < 1.1 ? neon * .9 + vec3(.3, .4, .35) : c;
        gl_FragColor = vec4(c, 1.);
      }`,
    }, MANY);

    // The flame off the back of it, one inside another: 0 at the front of it, 1 at the end. puff: how bright; which; how thin
    const out = Array.from({ length: 15 }, (_, i) => { const s = i / 14; return new THREE.Vector2(0.02 + Math.sin(Math.min(1, s * 5.5) * Math.PI * 0.5) * (1 - s) ** 0.8, s); });
    this.flames = lot(new THREE.LatheGeometry(out, 14).rotateX(-Math.PI / 2), { ...light,
      vertexShader: `attribute vec3 puff; uniform vec2 res; uniform float time; varying vec3 vL; varying vec3 vN; varying vec3 vP; varying vec3 vK; ${NOISE}
      void main() {
        vK = puff; vL = position; float s = -position.z; vec3 p = position;
        p.xy *= 1. + (n3(vec3(normalize(position.xy + 1e-4) * 1.6, s * 5. - time * 11. + puff.y * 30.)) - .5) * 1.1;
        p.xy += (vec2(n3(vec3(s * 4. - time * 6., puff.y * 50., 1.)), n3(vec3(s * 4. - time * 6., puff.y * 50., 9.))) - .5) * 1.7 * s;
        mat4 m = modelMatrix * instanceMatrix; vN = mat3(viewMatrix) * normalize(m[0].xyz * normal.x + m[1].xyz * normal.y);
        vec4 v = viewMatrix * m * vec4(p, 1.); vP = v.xyz; gl_Position = projectionMatrix * v; ${SNAP}
      }`,
      fragmentShader: `uniform float time; uniform vec3 neon; varying vec3 vL; varying vec3 vN; varying vec3 vP; varying vec3 vK; ${NOISE} ${near}
      void main() {
        float s = -vL.z, f = abs(dot(normalize(vN), normalize(vP)));
        vec2 d = normalize(vL.xy + 1e-4);
        float q = n3(vec3(d * 2.4 + vK.y * 9., s * 5. - time * 9.)) * .6 + n3(vec3(d * 6. + vK.y * 5., s * 9. - time * 17.)) * .4;
        float a = smoothstep(.26 + .42 * s, .66 + .3 * s, q) * pow(1. - s, .8) * smoothstep(0., .5, f) * smoothstep(0., .05, s) * vK.x * close(length(vP));
        a = floor(a * 8. + .5) / 8.; if (a <= 0.) discard;
        gl_FragColor = vec4(neon * a * .75 + vec3(.5, .62, .62) * smoothstep(.5, 1., a) * a, 1.);
      }`,
    }, MANY * 2);

    // The ribbons round that, always side on to you. puff: how bright, how far round it starts, how long
    this.ribbons = lot(new THREE.PlaneGeometry(1, 1, 1, 26).translate(0, 0.5, 0), { ...light,
      vertexShader: `attribute vec3 puff; uniform vec2 res; uniform float time; varying vec2 vU; varying vec3 vK; varying float vD;
      vec3 at(mat4 m, float s) { float a = puff.y + s * 8.5 - time * 13.; float r = (.34 + .75 * s) * smoothstep(0., .12, s); return m[3].xyz - m[2].xyz * s * puff.z + (m[0].xyz * cos(a) + m[1].xyz * sin(a)) * r; }
      void main() {
        vK = puff; vU = vec2(position.x * 2., position.y); mat4 m = modelMatrix * instanceMatrix; float s = position.y;
        vec3 w = at(m, s), d = at(m, s + .02) - w;
        w += normalize(cross(d, w - cameraPosition) + vec3(0., 1e-4, 0.)) * position.x * (.16 * (1. - s) + .03);
        vD = distance(w, cameraPosition); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); ${SNAP}
      }`,
      fragmentShader: `uniform float time; uniform vec3 neon; varying vec2 vU; varying vec3 vK; varying float vD; ${NOISE} ${near}
      void main() {
        float q = n3(vec3(vU.x * 1.5, vU.y * 11. - time * 8., vK.y * 9.));
        float a = (1. - vU.y) * smoothstep(1., .2, abs(vU.x)) * smoothstep(.12 + .4 * vU.y, .5 + .3 * vU.y, q) * vK.x * close(vD) * 1.2;
        a = floor(a * 6. + .5) / 6.; if (a <= 0.) discard;
        gl_FragColor = vec4(neon * a * .8 + vec3(.5, .6, .6) * a * a * .8, 1.);
      }`,
    }, MANY * 3);

    // The note: rings in the air, that shake. puff: how bright, how thick, which
    this.rings = lot(new THREE.PlaneGeometry(2, 2), { ...light,
      vertexShader: `attribute vec3 puff; uniform vec2 res; varying vec2 vU; varying vec3 vK; varying float vD; void main() { vK = puff; vU = position.xy; vec4 v = viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.); vD = length(v.xyz); gl_Position = projectionMatrix * v; ${SNAP} }`,
      fragmentShader: `uniform float time; uniform vec3 neon; varying vec2 vU; varying vec3 vK; varying float vD; ${NOISE} ${near}
      void main() {
        float r = length(vU), g = atan(vU.y, vU.x);
        float e = .82 + .05 * sin(g * 9. + vK.z * 40. + time * 30.) + .035 * sin(g * 17. - time * 43.);
        float q = n3(vec3(normalize(vU + 1e-4) * 3., vK.z * 30. + time * 3.));
        float a = smoothstep(vK.y, 0., abs(r - e)) * smoothstep(.2, .55, q + vK.x * .25) * vK.x * close(vD);
        a = floor(a * 6. + .5) / 6.; if (a <= 0.) discard;
        gl_FragColor = vec4(neon * a * .85 + vec3(.45, .55, .55) * a * a * .7, 1.);
      }`,
    }, MANY * RINGS + 24);

    // What comes off it. puff: how bright
    this.sparks = lot(new THREE.BoxGeometry(0.035, 0.035, 1), { ...light,
      vertexShader: `attribute vec3 puff; uniform vec2 res; varying float vA; void main() { vA = puff.x; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.); ${SNAP} }`,
      fragmentShader: 'uniform vec3 neon; varying float vA; void main() { gl_FragColor = vec4(neon * vA + vec3(.35, .45, .45) * step(.5, vA) * vA, 1.); }',
    }, MANY * (SPARKS + 26) + 60);

    // The glow round it, that never gets smaller than you can see: it's a long way off, and it's coming for you. puff: how bright, how big
    this.glows = lot(new THREE.PlaneGeometry(1, 1), { ...light,
      vertexShader: `attribute vec3 puff; varying vec2 vU; varying float vA; ${near} void main() { vec4 c = viewMatrix * modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float d = length(c.xyz); vA = puff.x * close(d); c.xy += position.xy * max(puff.y, d * .035); vU = uv; gl_Position = projectionMatrix * c; }`,
      fragmentShader: 'uniform vec3 neon; varying vec2 vU; varying float vA; void main() { float r = max(0., 1. - 2. * length(vU - .5)); float a = floor((r * r * .55 + pow(r, 7.)) * vA * 28. + .5) / 28.; if (a <= 0.) discard; gl_FragColor = vec4(neon * a + vec3(.6, .7, .7) * a * a, 1.); }',
    }, MANY * 2 + 6);

    // And when it breaks: torn balls of it, going out. puff: how bright, how far gone, which
    this.clouds = lot(new THREE.IcosahedronGeometry(1, 3), { ...light,
      vertexShader: `attribute vec3 puff; uniform vec2 res; uniform float time; varying vec3 vL; varying vec3 vN; varying vec3 vP; varying vec3 vK; ${NOISE} void main() { vK = puff; vL = position; vN = mat3(viewMatrix) * normalize(mat3(modelMatrix * instanceMatrix) * normal); vec4 v = viewMatrix * modelMatrix * instanceMatrix * vec4(position * (.8 + .4 * n3(position * 1.9 + puff.z * 40.)), 1.); vP = v.xyz; gl_Position = projectionMatrix * v; ${SNAP} }`,
      fragmentShader: `uniform float time; uniform vec3 neon; varying vec3 vL; varying vec3 vN; varying vec3 vP; varying vec3 vK; ${NOISE} ${near}
      void main() {
        float f = abs(dot(normalize(vN), normalize(vP)));
        float q = n3(vL * 2. + vec3(vK.z * 37., -time, 0.)) * .6 + n3(vL * 5. - vec3(0., time * 2., 0.)) * .4;
        float a = (smoothstep(.3, .7, q) * .7 + smoothstep(.7, .2, f) * .4) * smoothstep(0., .4, f) * smoothstep(vK.y - .2, vK.y + .12, q) * vK.x * close(length(vP));
        a = floor(a * 7. + .5) / 7.; if (a <= 0.) discard;
        gl_FragColor = vec4(neon * a * .7 + vec3(.5, .65, .65) * smoothstep(.5, 1., a) * a, 1.);
      }`,
    }, MANY * 6);
  }

  put(lot, a, b = 0, c = 0) {
    if (lot.count >= lot.most) return;
    lot.setMatrixAt(lot.count, _m), lot.puff.setXYZ(lot.count++, a, b, c);
  }
  // p, facing d, the right way up
  stand(p, d, x, y = x, z = x) {
    _x.crossVectors(_up, d);
    if (_x.lengthSq() < 1e-4) _x.set(1, 0, 0);
    _x.normalize(), _y.crossVectors(d, _x);
    _m.makeBasis(_x, _y, d).scale(_s.set(x, y, z)).setPosition(p);
  }
  spark(p, d, long, bright) {
    if (bright > 0.03) this.stand(p, d, 1, 1, long), this.put(this.sparks, bright);
  }

  // From the host. e: from, v; b: which it is; g: who sang it; n: who's next, and in how long
  sing(e) {
    const from = V(...e.from);
    const v = V(...e.v);
    const ends = e.l ?? landing(this.look.J, e.from, e.v);
    if (this.all.length >= MANY) this.all.shift();
    this.all.push({ id: e.b, from, v, d: v.clone().normalize(), p: from.clone(), age: 0, ends, lands: ends < SHOT.life, seed: some(e.b ?? 1, 9), dead: -1, was: 1e9, past: false });
    const S = this.singers[e.g];
    if (S) (S.kick = 1), (S.of = 0), (S.k = 0), (S.yaw = Math.atan2(v.x, v.z));
    const next = this.singers[e.n];
    if (next) (next.t = 0), (next.of = e.s);
    this.voice(NOTES[e.g] ?? NOTES[(e.b ?? 0) % 3], from, 0.5);
  }
  // It's got somebody
  hit(id, me) {
    const b = this.all.find((o) => o.id === id && o.dead < 0);
    if (b) this.break(b, me);
    if (me) this.look.game.shake = Math.max(this.look.game.shake ?? 0, 0.4);
  }
  break(b, me = false) {
    b.dead = 0;
    const near = me ? 1 : clamp(1 - b.p.distanceTo(this.look.game.camera.position) / 40) ** 1.5;
    this.look.jet?.thump(0.75 * near, 210, 46, 0.32), this.look.jet?.blast(0.9 * near, 0.5, 6500, 320);
  }
  // Somebody singing one note at you, open-mouthed: a few voices that don't quite agree, going up to it and falling off
  voice(hz, at, level) {
    const { jet, game } = this.look;
    const ctx = jet?.ready;
    const near = level * clamp(1.15 - at.distanceTo(game.camera.position) / 75);
    if (!ctx || near < 0.01) return;
    const t = ctx.currentTime;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t), g.gain.exponentialRampToValueAtTime(near, t + 0.05), g.gain.setTargetAtTime(0.0001, t + 0.22, 0.16);
    const mix = ctx.createGain();
    mix.gain.value = 0.3;
    for (const [f, q, k] of [[720, 7, 1], [1150, 9, 0.7], [2700, 11, 0.3]]) {
      const b = Object.assign(ctx.createBiquadFilter(), { type: 'bandpass' });
      (b.frequency.value = f), (b.Q.value = q);
      const l = ctx.createGain();
      (l.gain.value = k * 3), mix.connect(b).connect(l).connect(g);
    }
    g.connect(jet.out(ctx));
    const all = [0.5, 0.994, 1.007, 1.5].map((k) => {
      const o = Object.assign(ctx.createOscillator(), { type: 'sawtooth' });
      o.frequency.setValueAtTime(hz * k * 0.8, t), o.frequency.exponentialRampToValueAtTime(hz * k, t + 0.09), o.frequency.setTargetAtTime(hz * k * 0.86, t + 0.35, 0.25);
      o.connect(mix), o.start(t), o.stop(t + 1.1);
      return o;
    });
    all[0].onended = () => g.disconnect();
  }

  // stood: the ones who sing them (leapslook.js), in the same order as GUN
  update(dt, time, stood) {
    const eye = this.look.game.camera.position;
    for (const l of this.lots) l.count = 0;
    for (const S of this.singers) this.singer(S, dt, time, stood[S.i]);
    this.all = this.all.filter((b) => b.dead < BROKEN);
    for (const b of this.all) {
      if (b.dead >= 0) (b.dead += dt), this.broken(b);
      else {
        b.age += dt;
        b.p.copy(b.from).addScaledVector(b.v, Math.min(b.age, b.ends));
        this.flying(b);
        // (you hear it go past your head)
        const far = b.p.distanceTo(eye);
        if (!b.past && far > b.was && b.was < 7) (b.past = true), this.look.jet?.blast(0.8 * clamp(1 - b.was / 8), 0.45, 3800, 240);
        b.was = far;
        if (b.age >= b.ends) b.lands ? this.break(b) : (b.dead = BROKEN);
      }
    }
    // (the ones nearest you light up what they go by)
    const near = this.all.filter((b) => b.dead < BROKEN).sort((a, b) => a.p.distanceToSquared(eye) - b.p.distanceToSquared(eye));
    this.lamps.forEach((l, i) => { const b = near[i]; l.k = b ? (b.dead >= 0 ? 1.7 * Math.exp(-b.dead * 6) : 0.85 + 0.15 * Math.sin(time * 37 + i)) : 0; if (b) l.p.copy(b.p); });
    for (const l of this.lots) if ((l.visible = l.count > 0)) (l.instanceMatrix.needsUpdate = true), (l.puff.needsUpdate = true);
  }

  flying(b) {
    const { p, d, age, seed } = b;
    const n = Math.floor(seed * 9999);
    const grown = soft(age / 0.12);
    const gone = b.lands ? 1 : clamp((b.ends - age) / 0.5); // (it runs out of breath)
    const size = (0.36 + 0.24 * grown) * (0.4 + 0.6 * gone);
    this.stand(p, d, size, size * 1.18, size), this.put(this.heads, gone, seed, 0.65 + 0.35 * Math.sin(age * 23 + seed * 9));
    // (never longer than how far it's come)
    const tail = Math.min(TAIL, age * SHOT.v + 0.2) * (0.3 + 0.7 * gone);
    for (const [k, w, l] of [[0, 0.62, 0.62], [1, 1.05, 1]]) this.stand(_p.copy(p).addScaledVector(d, 0.42 * grown), d, w * size * 1.5, w * size * 1.5, tail * l), this.put(this.flames, (k ? 0.75 : 1.15) * gone, some(n, k + 3));
    for (let i = 0; i < 3; i++) this.stand(p, d, 1), this.put(this.ribbons, gone * grown, i * 2.094 + seed * 6, tail * 1.15);
    this.stand(_p.copy(p).addScaledVector(d, -1.3), d, 1), this.put(this.glows, 0.7 * gone, 3.2); // (behind it, so there's a face to see)
    // the rings, each where it was when it sang it
    const last = Math.floor(age / EVERY);
    for (let i = Math.max(1, last - RINGS + 1); i <= last; i++) {
      const old = age - i * EVERY;
      const u = old / (RINGS * EVERY);
      this.stand(_p.copy(b.from).addScaledVector(b.v, i * EVERY), d, 0.5 + 1.5 * Math.sqrt(u)), this.put(this.rings, 0.85 * (1 - u) * gone, 0.17 - 0.09 * u, some(n + i, 5));
    }
    for (let i = 0; i < SPARKS; i++) {
      const life = 0.3 + 0.35 * some(n + i, 11);
      const at = age + life * some(n + i, 12);
      const old = at % life;
      const q = n + i * 31 + Math.floor(at / life) * 7;
      if (old > age) continue;
      const a = some(q, 13) * 6.2832;
      this.stand(p, d, 1);
      _w.copy(_x).multiplyScalar(Math.cos(a)).addScaledVector(_y, Math.sin(a));
      _p.copy(b.from).addScaledVector(b.v, age - old * 0.8).addScaledVector(_w, 0.3 + 2.6 * old);
      this.spark(_p, _w.multiplyScalar(0.35).add(d).normalize(), 0.15 + 0.5 * some(q, 14), 0.9 * (1 - old / life) * gone);
    }
  }

  // In bits: a flash, two rings, torn balls of it and sparks, off whatever it hit
  broken(b) {
    const { p, dead: t } = b;
    const n = Math.floor(b.seed * 9999);
    const u = t / BROKEN;
    const off = b.lands ? _up : _back.copy(b.d).negate();
    const fast = 1 - Math.exp(-7 * t);
    _c.copy(p).addScaledVector(off, 0.15);
    if (t < 0.3) this.stand(_c, b.d, 1), this.put(this.glows, 1.3 * (1 - t / 0.3), 3 + 9 * t);
    const flat = b.lands ? _w.set(0, 1, 0.001).normalize() : b.d;
    for (const [r, k] of [[2.9, 1], [1.7, 0.7]]) this.stand(_c, flat, 0.3 + r * fast), this.put(this.rings, 1.2 * k * (1 - u) ** 1.5, 0.22 * (1 - 0.6 * u), some(n, r));
    for (let i = 0; i < 6; i++) {
      this.way(n + i, off, 0.7);
      this.stand(_p.copy(_c).addScaledVector(_d, 0.95 * fast * (0.5 + some(n + i, 23))), _d, (0.25 + 0.6 * some(n + i, 24)) * (0.35 + 0.9 * fast)), this.put(this.clouds, 1.1 * (1 - u), 0.15 + 0.75 * u, some(n + i, 25));
    }
    for (let i = 0; i < 26; i++) {
      this.way(n + i * 3, off, 0.8);
      const life = 0.25 + 0.5 * some(n + i, 26);
      _p.copy(_c).addScaledVector(_d, ((6 + 13 * some(n + i, 27)) * (1 - Math.exp(-4 * t))) / 4).y -= 3 * t * t;
      this.spark(_p, _d, 0.1 + 0.7 * Math.exp(-6 * t), 1.1 * clamp(1 - t / life));
    }
  }
  // a way out, more off it than into it
  way(q, off, lean) {
    const [a, y] = [some(q, 21) * 6.2832, some(q, 22) * 2 - 1];
    const r = Math.sqrt(1 - y * y);
    return _d.set(Math.cos(a) * r, y, Math.sin(a) * r).addScaledVector(off, lean).normalize();
  }

  // One of the three: it draws it in, rising and leaning back; and then it's thrown forward by it
  singer(S, dt, time, o) {
    if (!o) return;
    S.t += dt;
    // (nobody left to sing at? It lets it go)
    const to = S.of && S.t < S.of + 0.5 ? soft(S.t / S.of) : 0;
    S.k += (to - S.k) * Math.min(1, dt * 14), (S.kick *= Math.exp(-dt * 5));
    const { root, eyes } = o;
    const turn = Math.atan2(Math.sin(S.yaw - root.rotation.y), Math.cos(S.yaw - root.rotation.y));
    root.rotation.order = 'YXZ';
    root.rotation.y += turn * Math.min(1, dt * 7);
    root.rotation.x = 0.05 * Math.sin(time * 0.9 + S.i * 2) - 0.2 * S.k + 0.42 * S.kick;
    root.position.set(S.p.x, S.p.y + 0.06 + 0.05 * Math.sin(time * 1.4 + S.i * 2.3) + 0.3 * S.k, S.p.z);
    for (const e of eyes) e.scale.setScalar(e.userData.size * (0.8 + 1.1 * S.k + 1.3 * S.kick));
    if (!root.visible || (S.k < 0.03 && S.kick < 0.03) || !eyes[0]) return;
    root.updateMatrixWorld();
    const face = eyes[0].getWorldPosition(_c);
    const ahead = _f.set(Math.sin(root.rotation.y), -0.35, Math.cos(root.rotation.y)).normalize();
    face.addScaledVector(ahead, 0.25);
    this.stand(face, ahead, 1), this.put(this.glows, 0.7 * S.k + S.kick, 1.6 + 1.4 * S.k + 3 * S.kick);
    // (in, as it breathes; and out, as it goes)
    for (let i = 0; i < 3; i++) {
      const u = (time * 1.9 + i / 3) % 1;
      this.stand(_p.copy(face).addScaledVector(ahead, 0.9 * (1 - u)), ahead, 0.2 + 1.3 * (1 - u)), this.put(this.rings, S.k * u, 0.12, i / 3);
    }
    if (S.kick > 0.05) this.stand(_p.copy(face).addScaledVector(ahead, 0.5 * (1 - S.kick)), ahead, 0.4 + 2.2 * (1 - S.kick)), this.put(this.rings, S.kick * 1.2, 0.2, S.i / 3);
    for (let i = 0; i < 16; i++) {
      const u = (time * (1.1 + 0.8 * some(i, 31)) + some(i, 32)) % 1;
      this.way(i + S.i * 40 + Math.floor(time * (1.1 + 0.8 * some(i, 31)) + some(i, 32)) * 17, ahead, 0.6);
      this.spark(_p.copy(face).addScaledVector(_d, 0.15 + 1.7 * (1 - u * u)), _d, 0.08 + 0.35 * u, S.k * u);
    }
  }
}
const [_p, _d, _x, _y, _s, _w, _c, _f, _back, _up] = [...Array.from({ length: 9 }, () => V(0, 0, 0)), V(0, 1, 0)];
const _m = new THREE.Matrix4();
