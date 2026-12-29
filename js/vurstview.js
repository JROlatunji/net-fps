// What's round Vurst (vurst.js has the rules, vurstpose.js how he moves): the veil's own light, on him like a skin; what ties him to it; and what he does to the deck. The Groom, Dec 28: there's to be “a clear connection between Vurst
// and the wall, visually. possibly through a force shield colour”. So it's the same stuff, the same colour and the same pattern (tiersview.js VEIL), and each third of him takes a third of it down. Claude's, NOT approved.
import * as THREE from 'three';
import { VEIL } from './tiersview.js';
import { Z } from './tiers.js';
import { U } from './vurst.js';
import { Strands } from './strands.js';
import { Warnings } from './warnings.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const BLUE = 0x6bccff;
// where it's tied to the veil: [x, y]; and which third of him it goes with
const TIES = [[-19, 5.4, 1], [15.5, 6, 1], [-10.5, 6.4, 2], [8, 6.3, 2], [-4.6, 5.2, 3], [4.2, 5.6, 3]];
const [_a, _b, _s] = [V(), V(), V()];
const [_m, _q, _e] = [new THREE.Matrix4(), new THREE.Quaternion(), new THREE.Euler()];

export class VurstView {
  constructor(foes) {
    Object.assign(this, { foes, t: 0, on: 0, shook: 0, snaps: [], later: [] });
    const { L } = foes.view;
    this.strands = new Strands(foes.root, 12), (this.warn = new Warnings(foes.root));
    const g = foes.keep(new THREE.SphereGeometry(1, 18, 13));
    this.u = { time: L.clock, k: { value: 0 }, left: { value: 1 }, hit: { value: 0 } };
    this.skin = new THREE.Mesh(g, foes.keep(new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: 'varying vec3 vL; varying vec3 vN; varying vec3 vP; void main() { vL = position; vN = normalMatrix * normal; vec4 v = modelViewMatrix * vec4(position, 1.); vP = v.xyz; gl_Position = projectionMatrix * v; }', fragmentShader: `uniform float time, k, left, hit; varying vec3 vL; varying vec3 vN; varying vec3 vP; ${VEIL}
      void main() {
        float a = atan(vL.x, vL.z) * 3.2, h = vL.y * .5 + .5;
        float f = 1. - abs(dot(normalize(vN), normalize(-vP)));
        // (it goes in holes, the more of it's been shot away)
        float gone = .5 + .5 * sin(a * 2.3 + vL.y * 5.) * sin(vL.y * 7. - a * 1.7);
        if (gone > .25 + .8 * left || h > k * 1.05) discard;
        float rim = smoothstep(.13, 0., .25 + .8 * left - gone) * step(left, .97);
        float c = veil(a, vL.y * 2.6, 1. - h * .4, time) * .42 + .55 * smoothstep(.62, 1., f) + rim * .8 + hit * (.35 + .5 * step(.5, fract(vL.y * 6. - time * 4.))) + smoothstep(.1, 0., k * 1.05 - h) * step(k, .96);
        gl_FragColor = vec4(TINT * floor(c * 8. + .5) / 8., 1.);
      }` })));
    (this.skin.visible = false), (this.skin.renderOrder = 5), foes.root.add(this.skin);
    // what comes up out of the deck along a rent: teeth of it
    this.teeth = new THREE.InstancedMesh(foes.keep(new THREE.ConeGeometry(0.42, 2.6, 4).translate(0, 1.2, 0)), foes.keep(new THREE.MeshBasicMaterial({ color: 0x3f9be0, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })), 260);
    (this.teeth.frustumCulled = false), (this.teeth.count = 0), (this.teeth.renderOrder = 4), foes.root.add(this.teeth);
    this.rents = [];
  }
  // b: what's packed of him (foesview.js); g: where he is; o: what he's doing, and for how long
  update(b, g, o, dt, time) {
    this.t += dt;
    const { foes } = this;
    this.strands.begin(), this.warn.update(dt, time);
    this.later = this.later.filter((q) => (q.t -= dt) > 0 || q.go());
    const here = b?.what === 'vurst' && g && o;
    // --- his skin ---
    const up = here && b.shield > 0 && o.do !== 'emerge' ? 1 : here && o.do === 'emerge' && o.t > U.come[3] ? 1 : 0;
    this.on += (up - this.on) * (1 - Math.exp(-(up ? 5 : 22) * dt));
    this.skin.visible = Boolean(here) && this.on > 0.03;
    this.shook = Math.max(0, this.shook - dt * 5);
    if (here) {
      // (as low as he is, and as far over)
      const t = o.t / U.quick[Math.min(2, b.stage)];
      const [low, over] = o.do === 'charge' ? [0.68, 1.5] : o.do === 'wind' && t > 0.4 ? [0.68, 0.4] : (o.do === 'rend' && t > 0.42 && t < 1) || (o.do === 'after' && ['raise', 'leap'].includes(o.was) && t < 0.5) ? [0.7, 1.3] : [1, 0];
      const go = 1 - Math.exp(-14 * dt);
      (this.tall = (this.tall ?? 1) + (low - (this.tall ?? 1)) * go), (this.over = (this.over ?? 0) + (over - (this.over ?? 0)) * go);
      const lean = this.over;
      this.skin.position.set(g.x - Math.sin(g.yaw) * lean, g.y + 2.65 * this.tall, g.z - Math.cos(g.yaw) * lean), this.skin.rotation.set(0, g.yaw, 0), this.skin.scale.set(2.2, 2.95 * this.tall, 2 + 0.55 * this.over);
      (this.u.k.value = this.on), (this.u.left.value = b.shield ?? 1), (this.u.hit.value = Math.max(this.shook, Math.min(1, g.flash ?? 0)));
    }
    // --- what ties him to it: from the veil, to the middle of his back ---
    if (here) {
      const slack = o.do === 'stun' ? 1 : 0;
      this.slack = (this.slack ?? 0) + (slack - (this.slack ?? 0)) * (1 - Math.exp(-7 * dt));
      const come = o.do === 'emerge' ? clamp((o.t - U.come[2] + 0.2) / 0.5) : 1;
      _b.set(g.x + Math.sin(g.yaw) * 0.9, g.y + (o.do === 'stun' || o.do === 'dying' ? 2.6 : 3.5) * (this.tall ?? 1), g.z + Math.cos(g.yaw) * 0.9);
      TIES.forEach(([x, y, n], j) => {
        if (b.stage >= n && !(o.do === 'dying' && n === 3 && o.t < 1.5)) return;
        _a.set(x, y, Z(23.8));
        const surge = o.do === 'getup' || o.do === 'dying' ? 1 : 0;
        this.strands.put(_a, _s.copy(_a).lerp(_b, come), { color: BLUE, r: 0.1 + 0.06 * surge, sag: 1 + 2.4 * this.slack, k: (0.95 + 0.7 * surge) * (1 - 0.75 * this.slack) + 0.8 * this.shook, t: this.t, speed: surge ? 3.4 : 1.2, seed: j * 0.37 });
      });
    }
    // (one that's been cut: it whips back, and it's gone)
    for (const q of this.snaps) (q.t += dt), this.strands.put(q.a, _s.copy(q.b).lerp(q.a, clamp(q.t / 0.5)), { color: 0xffffff, r: 0.12, sag: 3 * q.t, k: 1.6 * (1 - q.t / 0.55), t: this.t, speed: 5 });
    this.snaps = this.snaps.filter((q) => q.t < 0.5);
    this.strands.end();
    // --- the teeth ---
    let n = 0;
    for (const r of this.rents) {
      r.t += dt;
      for (const [k, a] of r.lanes.entries()) for (let d = 1.4; d < U.rend.long && n < 260; d += 1.15) {
        const u = (r.t - d * 0.007) / 0.6;
        if (u < 0 || u > 1) continue;
        const h = u < 0.18 ? u / 0.18 : 1 - ((u - 0.18) / 0.82) ** 2;
        const j = Math.sin(d * 13 + k * 5);
        _e.set(0.3 * j, d * 3, 0.35 * Math.sin(d * 7 + k));
        this.teeth.setMatrixAt(n++, _m.compose(_a.set(r.x - Math.sin(a) * d + Math.cos(a) * 0.4 * j, r.y - 0.2, r.z - Math.cos(a) * d - Math.sin(a) * 0.4 * j), _q.setFromEuler(_e), _s.set(1, Math.max(0.01, h * (0.8 + 0.35 * j)), 1)));
      }
    }
    this.rents = this.rents.filter((r) => r.t < 0.95);
    (this.teeth.count = n), (this.teeth.instanceMatrix.needsUpdate = true);
    // (every step of his)
    if (here && (o.do === 'go' || (o.do === 'emerge' && o.t < 2.3))) {
      const step = Math.floor((o.do === 'go' ? o.ph * 0.42 : o.t * 6.6) / Math.PI);
      if (step !== this.step && this.step !== undefined) foes.hear('sdLand', 0.7, 0, 0.55, g), foes.jolt(g, 0.16);
      this.step = step;
    }
  }
  react(e, at, g) {
    const { foes } = this;
    const hear = (...a) => foes.hear(...a);
    const dust = (p, n, v, s) => foes.crumble(p.clone().setY(p.y + 0.3), [0x8fa3b5, 0x4e5d6c, 0xdfeaf2], n, v, s);
    switch (e.what) {
      case 'emerge': hear('sdRumble', 1.4, 0, 0.45), hear('thunder', 0.7, 0, 0.5), hear('organ', 0.7, 0.2, 0.5); return true;
      case 'grip': hear('sdFlinch', 1, 0, 0.5, g), hear('shieldBreak', 0.5, 0, 0.5, g), foes.jolt(at, 0.4); return true;
      case 'rip': hear('sdRoar', 1.7, 0, 0.55, g), hear('shieldBreak', 1.6, 0, 0.45, g), hear('crash', 1, 0.05, 0.6, g), foes.crumble(V(0, 5, Z(23.8)), [BLUE, 0xffffff, 0x2f7fc0], 60, 9, 0.18), foes.jolt(at, 0.8); return true;
      case 'shielded': hear('ready', 1.2, 0, 0.45, g), hear('bell', 0.8, 0, 0.8, g), (this.shook = 1); return true;
      case 'warn': return this.telegraph(e, at, g), true;
      case 'toll': {
        const go = () => (hear('grenade', 1.4, 0, 0.5, e), hear('sdLand', 1.7, 0, 0.35, e), hear('thunder', 0.8, 0, 0.6), foes.ring(V(e.x, e.y + 0.12, e.z), 0xff8a1c, e.far, e.far / e.v), foes.ring(V(e.x, e.y + 0.3, e.z), 0xffe0b0, e.far * 0.98, e.far / e.v + 0.02), dust(V(e.x, e.y, e.z), 40, 9, 0.26), foes.jolt(e, 1));
        if (e.wait) this.later.push({ t: e.wait, go: () => (go(), false) }); else go();
        return true;
      }
      case 'rent': hear('crash', 1.5, 0, 0.5, g), hear('sdRoar', 0.9, 0, 0.8, g), hear('shieldBreak', 0.7, 0, 0.6, g), foes.jolt(at, 0.8); if (this.next) this.rents.push({ ...this.next, t: 0 }); return true;
      case 'swept_': hear('throw', 1.6, 0, 0.45, g), hear('sdRoar', 0.7, 0, 0.9, g), foes.jolt(at, 0.4); return true;
      case 'bare': {
        this.warn.clear();
        hear('shieldBreak', 2, 0, 0.55, e), hear('crash', 1.4, 0, 1.2, e), hear('sdRoar', 1, 0.1, 1.1, e);
        for (let n = 0; n < 7; n++) { const a = n * 0.9; foes.crumble(V(e.x + Math.sin(a) * 1.8, e.y + 1 + 0.7 * n, e.z + Math.cos(a) * 1.8), [BLUE, 0xffffff, 0x2f7fc0], 12, 7, 0.2); }
        foes.ring(V(e.x, e.y + 0.2, e.z), BLUE, 6, 0.5), foes.jolt(e, 0.8), hear('sdLand', 1.6, 0.62, 0.4, e);
        return true;
      }
      case 'getup': hear('sdRoar', 1.8, 0.95, 0.6, g); return true;
      case 'third': if (g) for (const [x, y, n] of TIES) if (n === e.n) this.snaps.push({ a: V(x, y, Z(23.8)), b: V(g.x, g.y + 3, g.z), t: 0 }); hear('shieldBreak', 1.4, 0, 0.8, { x: 0, z: Z(23.8) }), hear('bell', 0.9, 0.05, 0.7); return false;
      case 'dying': hear('sdRoar', 1.8, 0, 0.45, g), hear('scream', 1, 0.2, 0.5, g), hear('sdRumble', 1.4, 0.4, 0.5), hear('sdLand', 1.8, 1.45, 0.35, g); return true;
    }
    return false;
  }
  // Before any of it lands
  telegraph(e, at, g) {
    const { foes, warn } = this;
    const base = { x: e.x, y: e.y, z: e.z, a: e.a, long: e.t };
    const follow = (out = 0) => () => { const q = foes.game.dogs.get(e.id); return q ? [q.x - Math.sin(q.yaw) * out, q.z - Math.cos(q.yaw) * out, q.yaw] : null; };
    if (e.w === 'wind') warn.add('lane', { ...base, far: U.charge.long, wide: U.charge.wide, follow: follow(), lock: e.lock }), foes.hear('sdRoar', 1, 0, 0.8, g), foes.hear('sdRumble', 0.8, 0.45, 1.2, g);
    if (e.w === 'raise') warn.add('disc', { ...base, far: U.slam.under + 0.2, follow: follow(1.7), lock: 0.3 }), foes.hear('sdRumble', 0.9, 0, 0.8, g), foes.hear('organ', 0.35, 0, 1.4, g);
    if (e.w === 'sweep') warn.add('slice', { ...base, far: U.sweep.near, arc: U.sweep.arc, follow: follow(), lock: 0.2 }), foes.hear('sdFlinch', 1.2, 0, 0.6, g);
    if (e.w === 'rend') { this.next = { x: e.x, y: e.y, z: e.z, lanes: e.lanes }; for (const a of e.lanes) warn.add('lane', { ...base, a, far: U.rend.long, wide: U.rend.wide }); foes.hear('crash', 0.9, 0.48, 0.6, g), foes.hear('sdRumble', 1, 0.5, 1.1, g); }
    if (e.w === 'leap') warn.add('disc', { ...base, far: U.leap.under + 0.3 }), foes.hear('sdRoar', 1.1, 0, 0.7, g);
  }
  dispose() {
    this.strands.dispose(), this.warn.dispose();
  }
}
