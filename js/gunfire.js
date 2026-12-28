// What you see and hear of the shooting (guns.js has the rules; sidearm.js what's in your hands): the shot going past, what it does where it lands, the light off it on everything round about, and
// what the cult do about being hit: knocked back and round, arms out, and coming on again. decksview.js has it. Claude's, NOT approved.
import * as THREE from 'three';
import { gunSound, light, star } from './sidearm.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const [CYAN, GOLD, WHITE] = [0x7ff4ff, 0xffc552, 0xffffff];

export class Gunfire {
  constructor(view) {
    this.view = view;
    this.root = new THREE.Group();
    view.root.add(this.root);
    // a shot: a bright line, and a wider dimmer one round it, there for three frames
    const beam = new THREE.BoxGeometry(1, 1, 1).translate(0, 0, 0.5);
    const mesh = (g, m, order) => { const o = new THREE.Mesh(g, m); (o.visible = false), (o.frustumCulled = false), (o.renderOrder = order), this.root.add(o); return o; };
    const glow = (color) => new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    this.bolts = Array.from({ length: 12 }, () => ({ t: 9, a: mesh(beam, glow(WHITE), 7), b: mesh(beam, glow(CYAN), 6) }));
    // and where it lands
    const flat = new THREE.PlaneGeometry(1, 1);
    this.stars = Array.from({ length: 16 }, (_, i) => ({ t: 9, m: mesh(flat, light(star(5 + (i % 3), i), WHITE), 8) }));
    this.sparks = Array.from({ length: 160 }, () => ({ t: 9, life: 1, p: V(), v: V(), s: 0 }));
    this.dust = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), glow(WHITE), this.sparks.length);
    (this.dust.frustumCulled = false), (this.dust.renderOrder = 7), this.root.add(this.dust);
    this.sparks.forEach((_, i) => (this.dust.setMatrixAt(i, _m.makeScale(0, 0, 0)), this.dust.setColorAt(i, _c.set(WHITE))));
    // the light off it: one at the end of the barrel, one where it lands
    this.lamps = [view.lamp(V(0, -9999, 0), CYAN, 13, 2.6), view.lamp(V(0, -9999, 0), 0xffd090, 8, 2.2)];
    for (const o of this.lamps) o.k = 0;
    view.swarm.pace.value = 21; // (they run faster, for this)
    this.n = this.s = this.i = 0;
    this.root.traverse((o) => (o.userData.moves = true));
  }

  shot(e, mine) {
    const { view } = this;
    const { game } = view;
    const cam = game.camera;
    const to = V(...e.to);
    const from = mine && game.sidearm?.on ? game.sidearm.muzzle(cam, game.fpOn ? game.fpCam : cam, V()) : V(...e.from);
    const o = this.bolts[(this.n = (this.n + 1) % this.bolts.length)];
    (o.t = 0), (o.from = from), (o.to = to), (o.long = from.distanceTo(to)), (o.mine = mine);
    this.lamps[0].p.copy(from), (this.lamps[0].k = 1);
    const near = mine ? 1 : clamp(1 - from.distanceTo(cam.position) / 40) ** 1.5;
    const jet = view.L.jet;
    gunSound(jet, 'shot', 0.6 * near);
    if (e.hit < 0) return;
    const back = from.clone().sub(to).normalize();
    this.lamps[1].p.copy(to).addScaledVector(back, 0.4), (this.lamps[1].k = 0.5 + 0.5 * e.hit);
    // (right up against you, it'd be all you could see)
    const off = clamp(to.distanceTo(cam.position) / 6, 0.22, 1.3);
    const big = off * (e.hit === 2 ? 1.7 : e.hit ? 1.05 : 0.55);
    this.flash(to.clone().addScaledVector(back, 0.35), big, e.hit === 2 ? GOLD : CYAN);
    if (e.hit === 2) this.flash(to.clone().addScaledVector(back, 0.4), 0.9 * off, WHITE);
    this.spray(to.addScaledVector(back, 0.2), back, e.hit === 2 ? 26 : e.hit ? 11 : 6, e.hit, off);
    if (e.hit) gunSound(jet, e.hit === 2 ? 'kill' : 'hit', (e.hit === 2 ? 0.75 : 0.42) * near, 0.03);
    if (mine) cam.userData.bloom = 1;
  }
  flash(p, big, color) {
    const o = this.stars[(this.s = (this.s + 1) % this.stars.length)];
    (o.t = 0), (o.big = big), o.m.position.copy(p), o.m.material.color.set(color), (o.turn = Math.random() * 6);
  }
  spray(p, back, n, kind, off = 1) {
    for (let k = 0; k < n; k++) {
      const i = (this.i = (this.i + 1) % this.sparks.length);
      const o = this.sparks[i];
      (o.t = 0), (o.life = 0.16 + 0.34 * Math.random()), (o.s = (0.02 + 0.022 * Math.random()) * off);
      o.p.copy(p), o.v.set(Math.random() - 0.5, Math.random() - 0.3, Math.random() - 0.5).multiplyScalar((kind === 2 ? 11 : 7) * Math.min(1, 0.4 + 0.6 * off)).addScaledVector(back, 1.5);
      this.dust.setColorAt(i, _c.set(k % 3 ? (kind === 2 && k % 2 ? GOLD : CYAN) : kind ? GOLD : WHITE));
    }
    this.dust.instanceColor.needsUpdate = true;
  }

  // One of them's been hit
  struck(e) {
    const g = this.view.game.dogs.get(e.id);
    if (!g) return;
    const cam = this.view.game.camera.position;
    const now = this.view.game.time;
    // (the harder, the more of them it's had in a row)
    const n = g.shot && now - g.shot.at < 0.4 ? g.shot.n + 1 : 1;
    g.shot = { at: now, n, side: n % 2 ? 1 : -1, x: e.dx ?? g.x - cam.x, z: e.dz ?? g.z - cam.z };
  }
  // What that does to how it's stood: leans it back and round, and gives how far out its arms are
  reel(g, at, way, top) {
    const u = this.view.game.time - g.shot.at;
    if (u > 0.6) return (g.shot = null), 0;
    const hard = Math.min(1.25, 0.62 + 0.24 * g.shot.n);
    const kick = (1 - (1 - Math.min(1, u / 0.06)) ** 3) * Math.exp(-Math.max(0, u - 0.06) * 6.5);
    const down = soft((u - 0.12) / 0.13) * (1 - soft((u - 0.28) / 0.28));
    const s = g.shot.side;
    // (up off its hands and away from it; then down on to them again, lower than it was)
    _r.crossVectors(top, way).normalize();
    const lean = hard * (0.95 * kick - 0.22 * down);
    way.applyAxisAngle(_r, -lean), top.applyAxisAngle(_r, -lean);
    _f.copy(way).normalize();
    top.applyAxisAngle(_f, s * hard * (0.55 * kick - 0.18 * down));
    way.applyAxisAngle(_y, s * hard * 0.6 * kick);
    at.x += g.shot.x * 0.3 * hard * kick, (at.z += g.shot.z * 0.3 * hard * kick);
    at.y += hard * (0.3 * kick - 0.2 * down);
    return Math.max(0.02, hard * kick);
  }
  // On its way over to you, it jumps, every so often
  hop(g, id, eye) {
    const far = Math.hypot(g.x - eye.x, g.z - eye.z);
    const s = ((this.view.game.time * 0.72 + some(id, 9)) % 1) - 0.5;
    return far > 5 ? 0.5 * soft((far - 5) / 3) * Math.max(0, 1 - (s * 5) ** 2) : 0;
  }

  update(dt) {
    const cam = this.view.game.camera;
    for (const o of this.bolts) {
      const on = (o.t += dt) < 0.055 + dt;
      o.a.visible = o.b.visible = on;
      if (!on) continue;
      const k = (o.k = clamp((o.t - dt) / 0.055));
      this.lay(o);
      for (const [m, w] of [[o.a, 0.022], [o.b, 0.07]]) m.scale.x = m.scale.y = w * (1 - 0.4 * k), (m.material.opacity = (m === o.a ? 1 : 0.55) * (1 - 0.6 * k));
    }
    for (const o of this.stars) {
      o.m.visible = (o.t += dt) < 0.11 + dt;
      if (!o.m.visible) continue;
      const k = clamp((o.t - dt) / 0.11);
      o.m.quaternion.copy(cam.quaternion), o.m.rotateZ(o.turn + k), o.m.scale.setScalar(o.big * (0.75 + 0.5 * k)), (o.m.material.opacity = 1 - k);
    }
    this.sparks.forEach((o, i) => {
      if (o.t > o.life) return;
      (o.t += dt), (o.v.y -= 16 * dt), o.p.addScaledVector(o.v, dt);
      const s = o.t > o.life || o.p.y < 0 ? 0 : o.s * (1 - 0.6 * (o.t / o.life));
      if (!s) o.t = 9;
      this.dust.setMatrixAt(i, _m.compose(o.p, _q.setFromUnitVectors(_y, _f.copy(o.v).normalize()), _s.set(s, s * 5, s)));
    });
    this.dust.instanceMatrix.needsUpdate = true;
    this.lamps[0].k *= Math.exp(-22 * dt), (this.lamps[1].k *= Math.exp(-13 * dt));
    // (the crosshair opens, and closes up again)
    const b = (cam.userData.bloom = (cam.userData.bloom ?? 0) * Math.exp(-12 * dt));
    this.cross ??= document.getElementById('crosshair');
    if (this.cross) this.cross.style.transform = b > 0.02 ? `scale(${(1 + 0.55 * b).toFixed(2)})` : '';
  }
  // Where a shot is, just now: the back end of it's catching up with the front
  lay(o) {
    const a = 0.08 + 0.55 * o.k;
    for (const m of [o.a, o.b]) m.position.lerpVectors(o.from, o.to, a), m.lookAt(o.to), (m.scale.z = Math.max(0.05, o.from.distanceTo(o.to) * (1 - a)));
  }
  // Once the camera's where it's going to be: yours come out of the end of your gun, however fast you're turning
  aim() {
    const { game } = this.view;
    if (!game.sidearm?.on) return;
    for (const o of this.bolts) if (o.mine && o.a.visible) game.camera.updateMatrixWorld(true), game.sidearm.muzzle(game.camera, game.fpOn ? game.fpCam : game.camera, o.from), this.lay(o);
  }
  dispose() {
    if (this.cross) this.cross.style.transform = '';
    this.root.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
    this.root.removeFromParent();
  }
}
const [_r, _f, _y, _s] = [V(), V(), V(0, 1, 0), V()];
const [_m, _q, _c] = [new THREE.Matrix4(), new THREE.Quaternion(), new THREE.Color()];
