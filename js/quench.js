// The magnet quenches, and that's all of you (three.js), for church.js. The Groom's (Dec 25), and it's what a superconducting magnet does: it charges up cold,
// and then bursts out as heat. Nothing about it goes in to her hand, and none of it's purple: that's the vortex (vortex.js), and you've got to be able to tell.
//   cold   the helium boils off: cloud pours off the ring and heaps up round her, frost runs out along the floor, and what was in the air hangs there, blue
//   (and her end, bridecut.js END: just the same, all the way to where it'd go; and it peters out. chargeAt)
//   heat   the coil's not a superconductor any more, with all that current in it: red, white, and out it goes, in arcs, over everybody, junk and cloud and all
// When, and how far out it's got: bride.js burstAt. How it looks is Claude's, NOT approved
import * as THREE from 'three';
import { BRIDE as K, UP, WARD } from './level2.js';
import { burstAt } from './bride.js';
import { END, chargeAt } from './bridecut.js';

const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => v * v * (3 - 2 * v);
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UPWARD = V(0, 1, 0);
const [_a, _b, _c, _p, _s] = [V(), V(), V(), V(), V()];
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _m = new THREE.Matrix4();
const _k = new THREE.Color();
let seed = 17;
const R = Array.from({ length: 1200 }, () => (seed = (seed * 16807) % 2147483647) / 2147483647);
const [X0, X1] = [WARD.x[0][0] + 0.3, WARD.x[1][1] - 0.3];

const PUFFS = 84;
const ARCS = 26;
const BENDS = 11; // pieces in each
const SPARKS = 190;
const BARS = ARCS * BENDS + SPARKS;
const ICE = 210;
const HOT = ['#fff6d0', '#ffc048', '#ff7a1e', '#ea3a10'].map((c) => new THREE.Color(c));
const FROST = ['#e2f5ff', '#a9d8f2', '#ffffff'].map((c) => new THREE.Color(c));
const [WHITE, SMOKE, EMBER] = ['#ffffff', '#3a2c2a', '#b8481c'].map((c) => new THREE.Color(c));

export class Quench {
  constructor(church) {
    this.church = church;
    const glow = (opacity = 1) => new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, transparent: opacity < 1, opacity, depthWrite: opacity === 1, blending: opacity < 1 ? THREE.AdditiveBlending : THREE.NormalBlending });
    const root = (this.root = new THREE.Group());
    root.visible = false;
    church.root.add(root);
    const many = (geo, mat, n) => {
      const m = new THREE.InstancedMesh(geo, mat, n);
      m.frustumCulled = false;
      for (let i = 0; i < n; i++) m.setColorAt(i, WHITE);
      root.add(m);
      return m;
    };
    this.bars = many(new THREE.CylinderGeometry(1, 1, 1, 5), glow(), BARS);
    this.halo = many(new THREE.CylinderGeometry(1, 1, 1, 6, 1, true), glow(0.45), BARS);
    this.ice = many(new THREE.ConeGeometry(1, 1, 5), new THREE.MeshBasicMaterial(), ICE);
    for (let i = 0; i < ICE; i++) this.ice.setColorAt(i, FROST[i % 3]);
    this.coil = new THREE.Mesh(new THREE.TorusGeometry(1, 0.2, 7, 26), glow());
    this.core = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), glow(0.6));
    root.add(this.coil, this.core);
    const from = church.dust[0];
    this.puffs = Array.from({ length: PUFFS }, () => {
      const m = new THREE.Mesh(from.geometry, from.material.clone());
      root.add(m);
      return m;
    });
  }

  // What it does to the light: [colour, how bright], over her; and down the sides
  light(T) {
    const out = this.lame ? null : burstAt(T);
    const cold = this.lame ? chargeAt(T) : T / K.ray.aim;
    if (out === null) return [0x9fd4ff, 30 * (this.lame ? Math.min(1, cold * 4) : 1) + 130 * cold ** 2, 0x6fb0ff, 24 + 40 * cold];
    const k = clamp((T - K.ray.aim - K.ray.over) / 1.5);
    return [0xff8a2a, 270 * (1 - 0.8 * k), 0xff2a10, 100 * (1 - 0.5 * k)];
  }

  // One piece, from a to b. near: thinner, right in front of your nose
  bar(a, b, wide, color, halo, eye) {
    const n = this.n++;
    _c.subVectors(b, a);
    const long = _c.length() || 0.001;
    _q.setFromUnitVectors(UPWARD, _c.divideScalar(long));
    _c.addVectors(a, b).multiplyScalar(0.5);
    const w = wide * Math.min(1, 0.12 + _c.distanceTo(eye) / 9);
    this.bars.setMatrixAt(n, _m.compose(_c, _q, _s.set(w, long * 1.04, w)));
    this.halo.setMatrixAt(n, _m.compose(_c, _q, _s.set(w * halo, long, w * halo)));
    this.bars.setColorAt(n, color);
    this.halo.setColorAt(n, color);
  }

  update(act, T, time) {
    const lame = (this.lame = act === 'fall' && T > END.raise && T < END.spray + 0.8);
    const on = act === 'ray' || lame;
    this.root.visible = on;
    if (!on) return;
    const { vortex, game } = this.church;
    const h = vortex.hand;
    const eye = game.camera.position;
    const cold = lame ? chargeAt(T) : clamp(T / K.ray.aim);
    const far = lame ? null : burstAt(T);
    // (and how much of the cloud there is: once it's failing it thins out where it is, and whatever was hanging there drops)
    const flop = lame ? Math.max(0, T - END.full) : 0;
    const mist = flop ? 1 : cold;
    const thin = 1 - clamp(flop / (END.spray + 0.6 - END.full));
    const gone = far !== null;
    const s = T - K.ray.aim; // since it went
    const after = clamp((s - K.ray.over) / 1.5);
    this.n = 0;

    // the coil: white with frost; then, right at the end, it turns
    const red = clamp((cold - 0.84) / 0.16);
    this.coil.position.copy(this.core.position.copy(h));
    this.coil.rotation.set(0.5, 0.35, 0);
    this.coil.scale.setScalar(gone ? 1.5 : 0.95 + 0.2 * red + 0.04 * cold * Math.sin(time * 50));
    if (gone) this.coil.material.color.copy(HOT[1]).lerp(HOT[3], after);
    else this.coil.material.color.set(0x8fd0ff).lerp(WHITE, cold).lerp(HOT[3], red);
    if (lame) this.coil.scale.multiplyScalar(cold > 0.02 ? 1 : 0.0001);
    this.core.scale.setScalar(gone ? 0.9 + 3.2 * Math.max(0, 1 - s * 1.6) + 0.5 * (1 - after) : (lame ? Math.min(1, cold * 5) : 1) * 0.4 + 1.2 * cold ** 2);
    this.core.material.color.set(gone ? 0xffb050 : 0xbfe8ff).lerp(HOT[3], gone ? after : red);

    // the cloud: off her hand, down, and heaped up round her. And then blown out over everybody, burning
    this.puffs.forEach((m, i) => {
      const a = R[i] * Math.PI * 2;
      const born = 0.75 * (i / PUFFS);
      const k = clamp((mist - born) / 0.45);
      let [size, alpha] = [0, 0];
      if (!gone) {
        const fall = soft(clamp(k * 1.5));
        const out = 0.5 + (1.6 + 6.5 * R[i + 100]) * k * mist;
        m.position.set(h.x + Math.cos(a) * out, h.y + (UP + 0.5 + 1.8 * R[i + 200] ** 2 - h.y) * fall * (i % 5 ? 1 : 0.15), h.z + 0.4 + Math.sin(a) * out);
        size = 1.1 + (1.3 + 1.6 * R[i + 300]) * k;
        alpha = k > 0 ? 0.8 * Math.min(1, k * 5) * thin : 0;
        m.material.color.copy(R[i + 400] < 0.4 ? FROST[0] : WHITE);
      } else {
        const d = 2 + (far * (0.35 + 0.5 * R[i + 100]));
        m.position.set(h.x + Math.cos(a) * d, UP + 0.6 + (2 + 6 * R[i + 200]) * clamp(0.3 + s / 2), h.z + Math.sin(a) * d);
        size = 2.4 + 2.6 * clamp(s) * (0.5 + R[i + 300]);
        alpha = 0.7 * (1 - after) * (1 - 0.45 * clamp(s));
        // (white, lit up from behind; and then only smoke)
        m.material.color.copy(WHITE).lerp(R[i + 400] < 0.5 ? HOT[1] : EMBER, clamp(s * 5)).lerp(SMOKE, clamp(s - 0.4) * 0.9);
      }
      alpha *= clamp((m.position.distanceTo(eye) - 1.6) / 2.5);
      m.visible = alpha > 0.02;
      m.scale.setScalar(size);
      m.material.opacity = alpha;
      m.quaternion.copy(game.camera.quaternion);
      m.rotateZ(a);
    });

    // frost, out along the floor from under her; and it doesn't last
    this.ice.visible = !gone || s < 0.5;
    for (let i = 0; i < ICE; i++) {
      const a = R[i + 250] * Math.PI * 2;
      const d = 1.6 + 17 * R[i + 500] ** 0.7;
      const up = clamp((mist * 20 - d) / 2) * thin * (gone ? 1 - clamp(s / 0.5) : 1);
      const x = h.x + Math.sin(a) * d;
      const z = h.z + Math.cos(a) * d;
      const tall = x < X0 || x > X1 || z < K.z0 ? 0 : (0.25 + 1.2 * R[i + 700] ** 2) * up;
      _q.setFromEuler(_e.set(0.8 * Math.cos(a), 0, -0.8 * Math.sin(a)));
      this.ice.setMatrixAt(i, _m.compose(_p.set(x, UP + tall * 0.3, z), _q, _s.set(0.13 * up + tall * 0.1, tall || 0.0001, 0.13 * up + tall * 0.1)));
    }
    this.ice.instanceMatrix.needsUpdate = true;

    // everything that was on its way to her: it stops where it is, and shivers. And then it isn't on its way to her any more
    vortex.things.forEach((m, t) => {
      m.visible = true;
      for (let i = 0; i < 7; i++) {
        const j = i * 13 + t * 29;
        const a = R[j] * Math.PI * 2;
        const shiver = gone ? 0 : 0.05 * cold * Math.sin(time * 60 + j);
        const d = 3 + 5 * R[j + 60] + (gone ? Math.min(26, 17 * s) * (0.6 + 0.6 * R[j + 90]) : 0) + shiver;
        const y = Math.max(UP + 0.25, UP + 3 + 5.5 * R[j + 120] + (gone ? 5 * s - 9 * s * s : -9 * Math.max(0, flop - 0.9 - 0.4 * R[j + 90]) ** 2));
        _p.set(Math.max(X0, Math.min(X1, h.x + Math.cos(a) * d)), y, Math.max(K.z0 + 0.5, Math.min(K.z1 - 0.5, h.z + Math.sin(a) * d)));
        const spin = gone ? s * 5 : 0;
        _q.setFromEuler(_e.set(j + spin, t + spin * 0.7, a));
        m.setMatrixAt(i, _m.compose(_p, _q, _s.setScalar(clamp((lame ? T - END.raise : T) / 0.3) * (lame ? clamp((END.spray + 0.8 - T) / 0.4) : 1) * clamp((_p.distanceTo(eye) - 1.8) / 1.5))));
      }
      m.instanceMatrix.needsUpdate = true;
    });

    // and the heat: out of the coil, as far as it's got, into the floor and the roof and all of you
    if (gone && after < 1) {
      const fat = 1 - after;
      const jump = Math.floor(time * 14); // (never the same shape for long)
      for (let n = 0; n < ARCS; n++) {
        const a = ((n + 0.6 * R[n + 30]) / ARCS) * Math.PI * 2;
        const long = Math.min(far, 34) * (0.7 + 0.3 * R[n + 80]);
        _p.set(Math.max(X0, Math.min(X1, h.x + Math.sin(a) * long)), n % 5 === 4 ? UP + 10 : UP + 0.15 + (n % 3 ? 0 : 3 * R[n + 9]), Math.max(K.z0, Math.min(K.z1, h.z + Math.cos(a) * long)));
        _a.copy(h);
        for (let j = 1; j <= BENDS; j++) {
          const u = j / BENDS;
          const w = j === BENDS ? 0 : 1.1;
          const o = (n * 37 + j * 11 + jump * 7) % 1100;
          _b.lerpVectors(h, _p, u);
          _b.x += (R[o] - 0.5) * 2 * w;
          _b.y = Math.max(UP + 0.1, _b.y + (R[o + 1] - 0.5) * 2 * w + 1.5 * Math.sin(Math.PI * u));
          _b.z += (R[o + 2] - 0.5) * 2 * w;
          this.bar(_a, _b, 0.14 * fat * (1.25 - 0.7 * u), HOT[Math.min(3, Math.floor(u * 3.2 + 0.6 * R[o + 3]))], 2.6, eye);
          _a.copy(_b);
        }
      }
    }
    // sparks: a few off the coil as it turns, and then all of them
    const sparks = gone ? SPARKS : Math.round(50 * red);
    for (let i = 0; i < sparks; i++) {
      const a = R[i + 600] * Math.PI * 2;
      const lift = 2 * R[i + 800] - 1;
      const d = gone ? 1.5 + far * (0.2 + 0.8 * R[i + 900]) : 0.9 + 2 * ((R[i + 900] + time * 2) % 1);
      _c.set(Math.cos(a), 0, Math.sin(a));
      _a.set(h.x + _c.x * d, Math.max(UP + 0.1, h.y + lift * d * 0.6 - (gone ? 3 * s * s : 0)), h.z + _c.z * d);
      const tail = (0.25 + 0.5 * R[i + 300]) * (1 - after);
      _b.set(_a.x + _c.x * tail, _a.y + lift * tail * 0.6 + 0.01, _a.z + _c.z * tail);
      this.bar(_a, _b, 0.035 * (1 - after), HOT[i % 4], 2, eye);
    }
    for (const m of [this.bars, this.halo]) (m.count = this.n), (m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true);
  }
}
