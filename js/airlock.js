// How level 3's jumps start (the Groom, Dec 26): on from the end of the opening, in the airlock of the rocket, with everybody getting into their suits; why you can't go through the
// station; and out. level3.js LOCK has when. The room's the first one in leaps.js, so this is only what's in it. It's ours: nobody from the cult's ever in here with you.
import * as THREE from 'three';
import { castModel } from './cast.js';
import { FOV, IN } from './homeward.js';
import { LOCK as L } from './level3.js';
import { Bits } from './office.js';
import { Bay } from './rocketbay.js';
import { suitUp } from './spacesuit.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const FAR = V(0, 300, 0); // where the corridor is, that you see through the porthole
const HAT = 0.75; // s for a helmet to go on
const WARM = 0xffe2b8;

export class Airlock {
  constructor(look) {
    this.look = look;
    this.game = look.game;
    this.root = new THREE.Group();
    look.root.add(this.root);
    this.mine = [];
    const part = (x0, x1, y0, y1, z0, z1, t, to = this.root) => { const m = look.add(look.cube, t, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, to); m.scale.set(x1 - x0, y1 - y0, z1 - z0), (m.userData.moves = true); return m; };
    this.steel = look.stone({ SOLO: 1 }, { uTone: { value: new THREE.Vector4(0.5, 0.52, 0.55, 0) } });
    this.paint = this.game.lambert({ vertexColors: true, emissive: 0x15181d });
    // the way you came in, from the rocket: it shuts behind you
    this.side = part(-3.02, -2.9, 0.1, 2.5, 15.1, 16.9, this.steel);
    look.lamp(V(0, 4, 0.4), WARM, 9, 1.4); // (where you come down, and the way out)
    this.lamps = [[0, 5.4, 8.6], [0, 5.4, 17]].map(([x, y, z]) => Object.assign(look.lamp(V(x, y, z), 0xffffff, 12, 1.7), { first: 14, white: new THREE.Color(WARM).multiplyScalar(1.5) }));
    look.lamp(V(-3.9, 9, 24), WARM, 20, 1.6), look.lamp(V(-5, 4, 8), WARM, 12, 0.9); // (on the rocket)
    this.corridor(part);
    this.crew = [];
    // the air, going out
    this.air = new THREE.InstancedMesh(new THREE.BoxGeometry(0.02, 0.02, 1), this.keep(new THREE.MeshBasicMaterial({ color: 0xcfe6f4, transparent: true, opacity: 0.35, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })), 70);
    (this.air.frustumCulled = false), (this.air.userData.moves = true);
    this.root.add(this.air);
  }
  keep(o) {
    this.mine.push(o);
    return o;
  }
  // What never moves, in the same go as the rest of the station (leapslook.js still). box: (x0, x1, y0, y1, z0, z1, [r, g, b])
  static fit(box, round) {
    const [pad, orange, steel, dark, white] = [[0.13, 0.17, 0.2], [0.62, 0.2, 0.04], [0.5, 0.53, 0.56], [0.04, 0.05, 0.06], [0.75, 0.77, 0.8]];
    // suits' lockers and harnesses down both sides, under the windows; and a rail to hold on to
    for (const s of [-1, 1]) {
      const x = (a, c) => [Math.min(s * (3 - a), s * (3 - c)), Math.max(s * (3 - a), s * (3 - c))];
      for (const z of [18.6, -1.9, 0.6, 14.9 - 0.2 * s]) {
        if (s < 0 && z > 14 && z < 18) continue;
        box(...x(0.13, 0), 0.05, 0.86, z - 0.6, z + 0.6, pad), box(...x(0.17, 0.13), 0.12, 0.8, z - 0.3, z - 0.18, orange), box(...x(0.17, 0.13), 0.12, 0.8, z + 0.18, z + 0.3, orange), box(...x(0.2, 0.13), 0.4, 0.52, z - 0.36, z + 0.36, steel);
      }
      box(...x(0.3, 0.24), 2.98, 3.04, -2.9, 19.9, orange);
    }
    // the pit: a line to jump from, somewhere to come down on the other side, and mats all over the bottom of it
    for (let i = 0; i < 12; i++) box(-3 + i * 0.5, -2.5 + i * 0.5, 0.001, 0.012, 14.02, 14.3, i % 2 ? dark : orange), box(-3 + i * 0.5, -2.5 + i * 0.5, 0.001, 0.012, 1.4, 1.68, i % 2 ? dark : orange);
    for (let a = 0; a < 3; a++) for (let b = 0; b < 5; b++) box(-2.9 + a * 1.97, -1.03 + a * 1.97, -6.2, -6.12, 1.8 + b * 2.43, 4.13 + b * 2.43, (a + b) % 2 ? [0.1, 0.2, 0.42] : [0.13, 0.25, 0.5]);
    // round the way you came in
    box(-3.05, -2.88, 0, 2.7, 14.9, 15.1, steel), box(-3.05, -2.88, 0, 2.7, 16.9, 17.1, steel), box(-3.05, -2.88, 2.5, 2.7, 14.9, 17.1, steel);
    // the way into the station: shut, and staying shut
    box(-1.15, 1.15, 0.05, 2.75, 19.86, 20, steel), box(-1, 1, 0.15, 2.65, 19.8, 19.87, white), box(-0.7, 0.7, 0.55, 0.68, 19.72, 19.8, orange);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; box(0.5 * Math.cos(a) - 0.09, 0.5 * Math.cos(a) + 0.09, 1.75 + 0.5 * Math.sin(a) - 0.09, 1.75 + 0.5 * Math.sin(a) + 0.09, 19.72, 19.82, steel); }
    box(-0.44, 0.44, 1.31, 2.19, 19.76, 19.81, dark);
    // the lamps
    box(-0.8, 0.8, 6.5, 6.58, 0.25, 0.55, [5, 4.6, 3.8]);
    for (const z of [8.6, 17]) box(-1.1, 1.1, 6.5, 6.58, z - 0.16, z + 0.16, [5, 4.6, 3.8]);
    // the rocket itself, stood outside the window you came in by, and what joins you to it
    const tube = (g, t) => round(g, [...t, 0], [22, g.parameters?.height ?? 4]);
    tube(new THREE.CylinderGeometry(3.4, 3.4, 40, 18).translate(-8.2, -4, 16), [2.6, 2.65, 2.75]);
    tube(new THREE.ConeGeometry(3.4, 8, 18).translate(-8.2, 20, 16), [1.7, 0.3, 0.34]);
    tube(new THREE.CylinderGeometry(3.46, 3.46, 1.6, 18).translate(-8.2, 5.8, 16), [0.16, 0.18, 0.2]), tube(new THREE.CylinderGeometry(3.46, 3.46, 1, 18).translate(-8.2, 1.9, 16), [1.7, 0.3, 0.34]), tube(new THREE.CylinderGeometry(3.46, 3.46, 2, 18).translate(-8.2, -7.6, 16), [0.16, 0.18, 0.2]); // (as it is in the opening: rocket.js)
    tube(new THREE.CylinderGeometry(1.9, 3.1, 4, 14).translate(-8.2, -26, 16), [0.2, 0.21, 0.23]);
    tube(new THREE.CylinderGeometry(1.45, 1.45, 1.9, 12).rotateZ(Math.PI / 2).translate(-4.1, 1.35, 16), [0.6, 0.62, 0.66]);
  }
  // Inside the station: a corridor, and all of them in it. Nowhere near here: you only ever see it from the porthole
  corridor(part) {
    const g = (this.inside = new THREE.Group());
    g.position.copy(FAR);
    this.root.add(g);
    const wall = this.look.stone({ SOLO: 1 }, { uTone: { value: new THREE.Vector4(0.26, 0.28, 0.33, 0) } });
    part(-2.4, 2.4, -0.3, 0, 0, 34, wall, g), part(-2.4, 2.4, 3.3, 3.6, 0, 34, wall, g), part(-2.7, -2.4, 0, 3.3, 0, 34, wall, g), part(2.4, 2.7, 0, 3.3, 0, 34, wall, g), part(-2.7, 2.7, 0, 3.6, 34, 34.3, wall, g);
    for (let z = 3; z < 34; z += 4) for (const s of [-1, 1]) part(Math.min(s * 2.1, s * 2.4), Math.max(s * 2.1, s * 2.4), 0, 3.3, z, z + 0.3, wall, g), s > 0 && part(-2.4, 2.4, 3.05, 3.3, z, z + 0.3, wall, g);
    this.crowd = [];
    for (let r = 0; r < 19; r++) for (let c = 0; c < 5; c++) {
      const id = r * 5 + c;
      this.crowd.push({ x: FAR.x + (c - 2) * 0.88 + 0.35 * (some(id, 1) - 0.5), y: FAR.y, z: FAR.z + 2.6 + r * 1.3 + 0.5 * some(id, 2), id: some(id, 3), tilt: 0, yaw: 0.3 * (some(id, 4) - 0.5), look: new THREE.Quaternion(), reach: 0, bow: 0, size: 0.94 + 0.12 * some(id, 5) });
    }
    this.glows = [[0, 2.4, 30, 26, 5], [-1.4, 0.8, 9, 8, 1.6], [1.5, 0.8, 17, 9, 2]].map(([x, y, z, r, k]) => Object.assign(this.look.lamp(V(x, y, z).add(FAR), this.look.look.neon, r, k), { first: 60, burn: 3 + z }));
    this.lead = this.look.cult.add('choirmaster', 0.56, g);
    this.lead.root.position.set(0, 0, 30.5), (this.lead.root.rotation.y = Math.PI);
    // the porthole you're looking through, right in front of you
    const rim = (this.rim = new THREE.Group());
    rim.add(new THREE.Mesh(new THREE.RingGeometry(0.36, 2.6, 28, 1), this.keep(new THREE.MeshBasicMaterial({ color: 0x05070a, fog: false, side: THREE.DoubleSide }))));
    rim.add(new THREE.Mesh(new THREE.TorusGeometry(0.375, 0.035, 6, 28), this.paint));
    const b = new Bits();
    for (let i = 0; i < 10; i++) b.add(new THREE.CylinderGeometry(0.01, 0.01, 0.02, 6).rotateX(Math.PI / 2).translate(0.45 * Math.cos(i * 0.628), 0.45 * Math.sin(i * 0.628), 0.02), '#8d949c');
    rim.add(b.mesh(this.paint));
    rim.position.copy(FAR).add(V(0, 1.72, 1.25)), (rim.rotation.y = Math.PI);
    for (const o of rim.children) o.userData.moves = true;
    this.root.add(rim);
  }

  // Everybody, in here, till it's your own eyes you're looking out of
  board() {
    if (this.crew.length) return;
    const all = Object.values(this.game.net?.roster?.() ?? {}).slice(0, 16);
    all.sort((a, b) => (b?.char === 'groom') - (a?.char === 'groom'));
    all.forEach((info, n) => {
      const a = castModel(info?.char) ?? castModel('groom');
      if (!a) return;
      const f = this.game.crewFigure(a);
      f.bones = new Map(), (f.was = new Map()), (f.n = n);
      f.root.traverse((o) => ((o.userData.shared = true), o.isBone ? f.bones.set(o.name.replace(/\W/g, ''), o) : o.name === 'Rage' && (o.visible = false)));
      const side = n % 2 ? 1 : -1;
      const row = (n - 1) >> 1;
      f.at = n ? [side * (1.05 + 0.55 * (row % 2) + 0.2 * some(n, 6)), 17.1 - row * 0.62, side * -0.35 + 0.3 * (some(n, 7) - 0.5)] : [0.1, 18.75, 0];
      f.update(0.01);
      f.suit = suitUp(f, this.game);
      this.root.add(f.root), this.crew.push(f);
    });
  }
  ashore() {
    for (const f of this.crew) f.root.removeFromParent(), f.dispose();
    this.crew = [];
  }
  arms(f, x, z) {
    for (const [name, s] of [['L', 1], ['R', -1]]) Bay.prototype.turn.call(this, f, 'UpperArm' + name, x, s * z);
  }

  // T: s into it, or undefined once it's over (or before it)
  update(T, time, dt) {
    const on = T !== undefined;
    const film = on && T < L.hall;
    const shot = !film ? null : T < L.peek ? 'seal' : T < L.suit ? 'peek' : T < L.plug ? 'suit' : 'plug';
    this.shot = shot;
    this.inside.visible = this.rim.visible = shot === 'peek';
    for (const o of this.glows) o.off = shot !== 'peek';
    this.side.position.z = 16 + 1.9 * (on ? 1 - soft((T - 0.5) / 0.7) : 0);
    // white; and round and round, amber, while the air goes; and then hardly anything
    const spin = on && T > L.open ? 1 : 0;
    for (const [i, o] of this.lamps.entries()) {
      if (spin) o.c.set(0xff8a20).multiplyScalar(0.3 + 1.7 * Math.max(0, Math.sin(time * 5 + i * 2.4)) ** 2);
      else o.c.copy(o.white).multiplyScalar(on ? 1 : 0.85);
    }
    if (film) this.board(); else if (this.crew.length) this.ashore();
    // (all of it out through the hole, the moment there is one)
    const hiss = on ? clamp((T - L.open - 0.05) / 0.1) * (1 - clamp((T - L.open - 1.6) / 1)) : 0;
    this.air.visible = hiss > 0;
    if (hiss > 0) {
      for (let i = 0; i < 70; i++) {
        const t = (time * (0.9 + 0.7 * some(i, 11)) + some(i, 12)) % 1;
        const [x, y] = [(some(i, 13) - 0.5) * 5.4, 0.2 + 3.1 * some(i, 14)];
        const k = t * t;
        this.air.setMatrixAt(i, _m.compose(_v.set(mix(x, x * 0.08, k), mix(y, 1.5, k), mix(19 * some(i, 15), -3.1, k)), _q.identity(), _s.set(1, 1, hiss * (0.15 + 1.6 * k))));
      }
      this.air.instanceMatrix.needsUpdate = true;
    }
    for (const f of this.crew) {
      for (const [b, q] of f.was) b.quaternion.copy(q);
      f.was.clear();
      f.update(dt);
      let [x, z, yaw] = f.at;
      if (!f.n) yaw = shot === 'seal' ? 0 : Math.PI + 0.15;
      if (shot === 'suit' || shot === 'plug') { z -= f.n ? 0.2 : 1.4; if (f.n) yaw = Math.PI + (x > 0 ? 0.3 : -0.3); }
      if (shot === 'plug') z = Math.max(z, 18.2); // (it's nearly your own eyes: they're behind you)
      f.root.position.set(x, 0.01, z), f.root.rotation.set(0, yaw, 0);
      f.root.updateMatrixWorld(true);
      // (one after another: over their heads, and down)
      const t = T - L.suit - 0.35 - Math.min(f.n, 8) * 0.42;
      const k = clamp(t / HAT);
      const lift = 1 - k * k;
      const { hat, home, up, k: unit } = f.suit ?? {};
      if (!hat) continue;
      hat.visible = t > -0.25;
      hat.position.copy(home).addScaledVector(up, 0.6 * lift * unit);
      const reach = t < -0.25 ? 0 : clamp((t + 0.25) / 0.2) * (1 - soft((t - HAT - 0.1) / 0.35));
      if (reach > 0) this.arms(f, -2.75 * reach, 0.22 * reach);
      else if (shot === 'seal' && f.n) Bay.prototype.turn.call(this, f, 'Head', 0.05 * Math.sin(time + f.n), 0);
    }
  }
  // Who's in the corridor: they're all facing away from you, and looking up
  packed(T) {
    for (const o of this.crowd) {
      const s = Math.sin(T * 1.5 + o.id * 1.4);
      (o.reach = 0.9 + 0.35 * s), (o.bow = 0);
      o.look.setFromEuler(_e.set(-0.62 + 0.08 * s, o.yaw + 0.2 * (o.id - 0.5), 0.1 * Math.sin(o.id * 40), 'YXZ'));
    }
    return this.crowd;
  }
  turn(...a) {
    return Bay.prototype.turn.apply(this, a);
  }

  // The camera, till you're looking out of your own eyes
  film(cam, T, time, eyes = 80) {
    const mine = this.shot === 'plug' ? [cam.position.clone(), cam.quaternion.clone()] : null; // (where your own eyes are)
    const tall = cam.aspect < 1.2;
    let [p, to, fov] = [null, null, 60];
    if (this.shot === 'seal') {
      // (in through the glass, still going, on from the opening)
      const k = 1 - (1 - clamp(T / L.peek)) ** 4;
      (p = IN.at.map((v, i) => mix(v, IN.stop[i], k))), (to = IN.to.map((v, i) => mix(v, IN.then[i], soft(T / L.peek)))), (fov = FOV[tall ? 1 : 0]);
    } else if (this.shot === 'peek') {
      const k = clamp((T - L.peek) / (L.suit - L.peek));
      const j = 0.004 * Math.sin(time * 2.3);
      (p = [0.03 + j, FAR.y + 1.74 + j, mix(0.52, 0.86, soft(k * 1.2))]), (to = [0, FAR.y + mix(1.35, 1.8, soft(k)), 20]), (fov = tall ? 74 : 56);
    } else if (this.shot === 'suit') {
      const s = T - L.suit;
      const k = soft((s - 1.2) / 2.6);
      (p = [mix(0.35, -1.9, k), mix(1.72, 2, k), mix(15.95, 13.5, k)]), (to = [mix(0.1, 0.25, k), mix(1.62, 1.3, k), mix(17.4, 16.6, k)]), (fov = tall ? mix(52, 84, k) : mix(42, 62, k));
    } else {
      // the magnet, into the first of its holders: from your side of it, with where you're going behind it
      const k = soft((T - L.plug) / (L.hall - L.plug));
      (p = [mix(-0.75, -0.5, k), mix(1.3, 1.4, k), mix(16.35, 16.5, k)]), (to = [0, mix(1, 1.05, k), 15]), (fov = tall ? 58 : 46);
    }
    cam.up.set(0, 1, 0), cam.position.set(...p), cam.lookAt(...to);
    // (and back, and it's you that's looking)
    const you = mine ? soft((T - L.hall + 1.3) / 1.3) : 0;
    if (you > 0) cam.position.lerp(mine[0], you), cam.quaternion.slerp(mine[1], you), (fov = mix(fov, eyes, you));
    if (Math.abs(cam.fov - fov) > 0.05) (cam.fov = fov), cam.updateProjectionMatrix();
  }
  dispose() {
    this.ashore();
    for (const o of this.mine) o.geometry?.dispose(), o.dispose?.();
    this.paint?.dispose();
  }
}
const [_v, _s, _q, _m, _e] = [V(0, 0, 0), V(1, 1, 1), new THREE.Quaternion(), new THREE.Matrix4(), new THREE.Euler()];
