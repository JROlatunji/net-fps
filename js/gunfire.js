// The shooting, out in the world (guns.js has the rules; sidearm.js what's in your hands): the other agent's Royal Vows scene (royalvows.js), with whoever's really there in place of the ones it had.
// The burst where it lands, the crosshair and how the crowd runs are as they were in it; what one of them does when it's hit is kneelers/recoil.js, and what each gun's shots look like is arsenal/lab.js, from the same place. decksview.js has it.
import * as T from 'three';
import { ARMS } from './guns.js';
import { KNEELER } from './horde.js';
import { Swarm } from './leapsswarm.js';
import { V, bones, cos, exp, flat, frac, halo, max, min, reaction, rnd, rot, s, shade, sin, skin } from './royalvows.js';
import { gunSound } from './sidearm.js';

const HEROES = 10; // how many can be reacting to it at once (each is worked out corner by corner)
// (what a hit does to it is kneelers/recoil.js, on the same branch. Flung up off its hands and round, slammed down on them again, and up and running)
const FORCE = [1.06, 0.6, 1.25]; // how hard: off a slow gun, off a quick one, and the one that kills it
const OVER = 0.74; // s from the shot that kills it till it's gone
const AFTER = 0.95; // s after any other till it's running again
const Y = V(0, 1, 0);
const Z = V(0, 0, 1);

export class Gunfire {
  constructor(view) {
    const { game, L } = view;
    Object.assign(this, { view, hits: [], bursts: [], age: 9, J: 0 });
    this.root = new T.Group();
    view.root.add(this.root);
    const pool = (g, m, n, order = 6) => { const o = new T.InstancedMesh(g, m, n); (o.frustumCulled = false), (o.count = 0), (o.renderOrder = order), this.root.add(o); return o; };
    const plane = new T.PlaneGeometry();
    this.glows = pool(plane, halo(), 400, 7), (this.hot = pool(plane, halo(0xa050ff), 60, 7));
    this.shadow = pool(plane, shade(), 130, 1);
    this.dust = pool(new T.OctahedronGeometry(), flat(0x8deaff), 700), (this.sparks = pool(new T.OctahedronGeometry(), flat(0xd58cff), 400));
    this.core = pool(new T.OctahedronGeometry(), flat(0xffffff), 24, 8);
    this.shots = [];
    // the shots themselves, and what comes off them where they land (arsenal/lab.js, on the same branch)
    this.rays = pool(new T.CylinderGeometry(0.018, 0.034, 1, 5), flat(0xffffff), 60, 7);
    this.bits = pool(new T.OctahedronGeometry(0.036), flat(0xffffff), 700, 7);
    this.down = new T.Quaternion().setFromAxisAngle(V(1, 0, 0), -Math.PI / 2);
    // the crowd: how they run in it
    const air = { uniforms: L.air_, glsl: L.airGlsl };
    this.was = [];
    for (const o of view.swarm.parts.slice(0, 2)) this.was.push([o.material, o.material.vertexShader]), (o.material.vertexShader = o.material.vertexShader.replace('time * 13.', 'time * 1.21 * (23. + 5. * who.y) + .4*sin(13.3*time+who.y*31.)')), (o.material.needsUpdate = true);
    // and one each for whoever's been hit, with arms and legs that bend
    this.heroes = Array.from({ length: HEROES }, () => { const m = new Swarm(game, L.cult, 1, air); this.root.add(m.root); return { m, geo: m.parts.slice(0, 2).map(({ geometry: g }) => ({ g, rest: g.attributes.position.clone(), n: g.attributes.sm.clone() })) }; });
    this.rig = bones(this.heroes[0].geo);
    this.sight();
    this.root.traverse((o) => (o.userData.moves = true));
  }
  put(o, pos, x, y, z, turn) {
    if (o.count >= o.instanceMatrix.count) return;
    _M.compose(pos, turn ?? _q.identity(), _v.set(x, y, z)), o.setMatrixAt(o.count++, _M);
  }
  glow(at, r, k = 1) {
    if (this.glows.count < 400) this.glows.setColorAt(this.glows.count, _c.setRGB(min(1, 0.127 * k), min(1, 0.716 * k), min(1, k))); // (0x64dcff)
    this.put(this.glows, at, r, r, 1, this.view.game.camera.quaternion);
  }

  // --- What happens ---
  shot(e, mine) {
    const { game } = this.view;
    const cam = game.camera;
    const i = e.g - 1;
    const from = V(...e.from);
    const ends = e.to.map((q) => V(q[0], q[1], q[2]));
    if (!mine) { const gun = game.remote.get(e.p)?.armed?.gun; if (gun) gun.updateWorldMatrix(true, false), from.set(0, 0, gun.userData.tip).applyMatrix4(gun.matrixWorld); }
    if (mine) (this.age = 0), (this.J = e.to.some((q) => q[3] === 2) ? 2 : 0);
    const way = V().subVectors(ends[0], from).setY(0).normalize();
    this.shots.push({ i, t: 0, from, ends, mine, spin: Math.random() * 6, across: V(-way.z, 0, way.x), way });
    if (this.shots.length > 24) this.shots.shift();
    const near = mine ? 1 : max(0, 1 - from.distanceTo(cam.position) / 40) ** 1.5;
    const jet = this.view.L.jet;
    gunSound(jet, 'shot', i, 0.8 * near);
    if (e.to.some((q) => q[3] === 2)) gunSound(jet, 'hit', i, 0.8 * near, 0.02);
    // (a wall, or something big: the burst, at that end of it. One of the crowd has its own: struck)
    e.to.forEach((q, n) => { if (n < 3 && q[3] >= 0 && !(q[4] && (q[3] === 2 || game.dogs.get(q[4])?.kind === KNEELER))) this.burst(ends[n], from, 1, 0.5); });
  }
  burst(at, from, side, force) {
    const back = V().subVectors(from, at).setY(0).normalize();
    this.bursts.push({ at: at.clone(), t: this.view.game.time, side, force, back, across: V().crossVectors(Y, back) });
    if (this.bursts.length > 9) this.bursts.shift();
  }
  // One of them's been hit; dead: and that's the end of it
  struck(e, dead = false) {
    const { game } = this.view;
    const t = game.time;
    let o = this.hits.find((h) => h.id === e.id);
    // (a dead one's gone from the game already, by the time we're told)
    const g = game.dogs.get(e.id) ?? (dead && e.kind === KNEELER ? { kind: KNEELER, x: e.x, y: e.y, z: e.z, yaw: o?.yaw ?? Math.atan2(e.dx, e.dz) } : null);
    if (!g || g.kind !== KNEELER) return false;
    if (!o) {
      if (this.hits.length >= HEROES) { const old = this.hits.findIndex((h) => !h.dead); this.hits.splice(old < 0 ? 0 : old, 1); }
      this.hits.push((o = { id: e.id, k: e.id % 12, list: [], n: 0 }));
    }
    const by = game.lastView?.['c:' + e.by]?.gun;
    const n = dead ? 2 : by && ARMS[by - 1].rate > 5 ? 1 : 0;
    o.n++;
    const side = (e.id + o.n) % 2 ? -1 : 1;
    o.list.push([t, side, FORCE[n]]), o.list.splice(0, max(0, o.list.length - 3));
    (o.last = t), (o.dead = dead);
    Object.assign(o, { x: g.x, y: g.y, z: g.z, yaw: g.yaw });
    const face = _p.set(-sin(g.yaw), 0, -cos(g.yaw));
    this.burst(V(g.x, g.y + 1.04, g.z).addScaledVector(face, 0.32), game.camera.position, side, FORCE[n]);
    return true;
  }
  // Is one of these doing it for it?
  has(id) {
    return this.hits.some((h) => h.id === id && !h.dead);
  }
  // How one that hasn't been runs: which way's forward and up for it, and how far off the floor it is (they jump)
  run(g, id, way, top, eye) {
    const t = this.view.game.time;
    const i = id % 97;
    const air = max(0, 1 - ((frac(t * 0.74 + rnd(i)) - 0.5) * 5) ** 2) * s(3, 7, Math.hypot(g.x - eye.x, g.z - eye.z));
    _q.setFromAxisAngle(Y, g.yaw + Math.PI).multiply(rot(0.13 * sin(i + 21 * t), 0.13 * sin(t * 6 + i), 0.13 * cos(i + 19 * t)));
    way.copy(Z).applyQuaternion(_q), top.copy(Y).applyQuaternion(_q);
    return 0.86 * air;
  }

  // --- Every frame, after everybody's been put where they are ---
  update(dt) {
    const { game } = this.view;
    const t = game.time;
    const cam = game.camera;
    (this.age += dt), (this.step = dt);
    for (const o of [this.sparks, this.dust, this.glows, this.shadow, this.hot, this.core]) o.count = 0;
    for (const g of game.dogs.values()) if (g.kind === KNEELER && g.y > -0.2) this.put(this.shadow, _p.set(g.x, 0.016, g.z), 1.9, 2.4, 1, this.down);
    this.hits = this.hits.filter((h) => t - h.last < (h.dead ? OVER : AFTER));
    this.heroes.forEach(({ m, geo }, i) => {
      m.begin();
      const h = this.hits[i];
      if (h) {
        const g = !h.dead && game.dogs.get(h.id);
        if (g) Object.assign(h, { x: g.x, y: g.y, z: g.z, yaw: g.yaw });
        const st = reaction(t, h.k, h.list);
        skin(st, geo, this.rig);
        const death = h.dead ? s(0.36, 0.72, t - h.last) : 0;
        const size = 1;
        const pos = st.P.clone();
        (pos.z -= death * 2), (pos.y -= death * 1.6);
        _q.setFromAxisAngle(Y, h.yaw + Math.PI);
        pos.multiplyScalar(size).applyQuaternion(_q), (pos.x += h.x), (pos.y += h.y), (pos.z += h.z);
        const Q = _q.clone().multiply(st.Q);
        m.put(pos, Z.clone().applyQuaternion(Q), Y.clone().applyQuaternion(Q), size * (1 - 0.7 * death), 0, 0.37 + h.k * 0.043, true);
        if (h.dead) this.put(this.shadow, _p.set(pos.x, 0.016, pos.z), 2.1 * (1 - death), 2.64 * (1 - death), 1, this.down);
      }
      m.end();
    });
    this.bursts = this.bursts.filter((b) => t - b.t < 0.64);
    for (const b of this.bursts) this.impact(t - b.t, b, cam);
    for (const o of [this.sparks, this.dust, this.shadow]) o.instanceMatrix.needsUpdate = true;
  }
  impact(age, { at: pos, side, force, back, across }, cam) {
    if (age < 0) return;
    const far = max(1, min(2.2, pos.distanceTo(cam.position) / 4)); // (bigger than theirs, a way off: there are a third as many pixels here)
    const size = 1.98 * force * (1 - s(0, 0.124, age));
    if (size > 0.001) this.put(this.hot, pos, size, size, 1, cam.quaternion);
    if (size > 0.001) this.put(this.core, pos, size * 0.08, size * 0.08, size * 0.08);
    this.glow(pos, 1.3 * (1 - s(0.03, 0.19, age)), 3);
    for (let j = 0; j < 53; j++) {
      const [x, y, z] = [side * -1.9 + 5 * (rnd(j + 6) - 0.5), 7 * rnd(j + 9) - 2.3, 5 * rnd(j + 321) - 3.8];
      const dir = V().addScaledVector(across, x).addScaledVector(back, z);
      dir.y += y;
      const at = pos.clone().addScaledVector(dir, age * force);
      at.y -= 6.8 * age * age;
      const r = 0.028 * far * (1 - s(0.05, 0.18 + 0.41 * rnd(j + 144), age));
      if (at.y < 0 || r < 0.001) continue;
      this.put(j % 3 === 0 ? this.sparks : this.dust, at, r * 0.54, r * (1.3 + 4 * rnd(j)), r * 0.54, _q.setFromUnitVectors(Y, dir.normalize()));
      if (j % 3) this.glow(at, 3 * r, 0.5);
    }
  }
  // The shots, and what comes off them
  fly(dt) {
    this.rays.count = this.bits.count = 0;
    for (const { i, t: u, from, ends, spin, across, way } of this.shots) {
      const light = _c.set(ARMS[i].colours[4]);
      if (u < 0.093) for (const b of ends) {
        const d = _d.subVectors(b, from);
        const long = d.length();
        this.rays.setColorAt(min(59, this.rays.count), light);
        this.put(this.rays, _p.lerpVectors(from, b, 0.5), i === 8 ? 3 : 1, long, i === 8 ? 3 : 1, _q.setFromUnitVectors(Y, d.normalize()));
      }
      if (u < 0.44) for (let j = 0; j < 32; j++) {
        // (x is across the way it went, z back along it)
        let [x, y, z] = [sin(j * 17) * 2 * u, cos(j * 6.6) * 2 * u, sin(j * 15) * 2 * u];
        if ([6, 9, 13].includes(i)) { const angle = (j * Math.PI) / 16, radius = u * (i === 9 ? 3 : 1.9); (x = cos(angle) * radius), (y = sin(angle) * radius), (z = 0.2 * sin(i * angle)); }
        if (i === 4 || i === 12) y += u * 2.5;
        y -= u * u * 3;
        const at = _p.copy(ends[j % ends.length]).addScaledVector(across, x).addScaledVector(way, -z);
        at.y += y;
        const size = (1 - u / 0.45) * 0.83;
        this.bits.setColorAt(min(699, this.bits.count), j % 4 ? light : _w.set(0xfff8de));
        this.put(this.bits, at, size, size * (1 + (i % 4)), size, _q.setFromAxisAngle(way, spin + u * 6 + j));
      }
    }
    for (const o of this.shots) o.t += dt;
    this.shots = this.shots.filter((o) => o.t < 0.44);
    for (const o of [this.rays, this.bits, this.core]) (o.instanceMatrix.needsUpdate = true), o.instanceColor && (o.instanceColor.needsUpdate = true);
  }
  // And once the camera's where it's going to be: the kick, and the shot out of the end of it
  aim() {
    const { game } = this.view;
    const gun = game.sidearm;
    const on = Boolean(gun?.on) && !game.filmed;
    if (!on && this.aimed) game.cam.fovSet = 0; // (your own way of seeing again)
    this.aimed = on;
    if (on) {
      gun.view(game.camera);
      game.fpCam?.updateMatrixWorld(true), gun.root.updateWorldMatrix(true, true);
      const muzzle = gun.muzzle(game.camera, game.fpOn ? game.fpCam : game.camera, V());
      for (const o of this.shots) if (o.mine && o.t < 0.1) o.from.copy(muzzle);
    }
    this.fly(this.step ?? 0);
    for (const o of [this.glows, this.hot]) (o.instanceMatrix.needsUpdate = true), o.instanceColor && (o.instanceColor.needsUpdate = true);
    this.cross(on);
  }

  // The crosshair: opens as it kicks, and a cross in it for each shot
  sight() {
    this.el = Object.assign(document.createElement('canvas'), { width: 120, height: 120 });
    this.el.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none;z-index:3';
    this.dim = document.createElement('div');
    this.dim.style.cssText = 'position:fixed;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 50%,#05021900 22%,#040014b0 104%)';
    document.getElementById('hud').before(this.dim), document.body.append(this.el); // (behind everything on the screen)
  }
  cross(on) {
    for (const o of [this.el, this.dim]) o.style.display = on ? '' : 'none';
    document.body.classList.toggle('shooting', on);
    if (!on) return;
    const big = max(0.7, window.innerHeight / 648);
    this.el.style.width = this.el.style.height = 120 * big + 'px';
    const ctx = this.el.getContext('2d');
    const kick = exp(-this.age * 22);
    ctx.clearRect(0, 0, 120, 120), ctx.save(), ctx.translate(60, 60);
    (ctx.shadowColor = '#000'), (ctx.shadowBlur = 4);
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      (ctx.fillStyle = 'white'), ctx.fillRect(-1, 10 + kick * 8, 2, 6);
      if (this.age < 0.105) ctx.rotate(0.785), (ctx.fillStyle = this.J === 2 ? '#ffbf51' : '#fff'), ctx.fillRect(-1.5, 5, 3, this.J === 2 ? 15 : 9), ctx.rotate(-0.785);
    }
    (ctx.fillStyle = 'white'), ctx.fillRect(-1.5, -1.5, 3, 3), ctx.restore();
  }
  stop() {
    if (this.aimed) this.view.game.cam.fovSet = 0;
    this.aimed = false, this.cross(false);
  }
  dispose() {
    this.stop();
    this.el.remove(), this.dim.remove();
    for (const [m, v] of this.was) (m.vertexShader = v), (m.needsUpdate = true);
    for (const { m } of this.heroes) m.dispose();
    this.root.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
    this.root.removeFromParent();
  }
}
const [_p, _v, _d] = [V(), V(), V()];
const [_M, _q, _c, _w] = [new T.Matrix4(), new T.Quaternion(), new T.Color(), new T.Color()];
