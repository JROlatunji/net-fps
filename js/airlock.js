// How level 3's jumps start (the Groom, Dec 27): straight on from the end of the opening. The rocket's door shuts behind you; you're going straight ahead, till you see what's going on
// through the window; so it's helmets on, right, over the gap, and out. level3.js LOCK has when. The room's the first one in leaps.js, so this is only what's in it. It's ours: nobody from the cult's ever in here with you. (x: the window's at -3, and the rocket's
// at +3. The gap's to the right of you, as you come in.)
import * as THREE from 'three';
import { castModel } from './cast.js';
import { LOCK as L } from './level3.js';
import { Bits } from './office.js';
import { Bay } from './rocketbay.js';
import { suitUp } from './spacesuit.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const DOOR = 17.95; // z of the way in, and of the window across from it
const DEN = V(-6.45, 0, DOOR); // the room in the station, the other side of the glass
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
    this.side = part(2.88, 3, 0.05, 2.5, DOOR - 0.92, DOOR + 0.92, this.steel);
    // and the shutter, over the window
    this.shutter = part(-2.99, -2.88, 0.86, 3.04, 16.45, 19.45, this.steel);
    look.lamp(V(0, 4, 0.4), WARM, 9, 1.4); // (where you come down, and the way out)
    this.lamps = [[0, 5.4, 8.6], [0, 5.4, 17]].map(([x, y, z]) => Object.assign(look.lamp(V(x, y, z), 0xffffff, 12, 1.7), { first: 14, white: new THREE.Color(WARM).multiplyScalar(1.5) }));
    look.lamp(V(3.9, 9, 24), WARM, 20, 1.6), look.lamp(V(5, 4, 8), WARM, 12, 0.9); // (on the rocket)
    this.den(part);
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
        if (s > 0 && z > 14) continue;
        box(...x(0.13, 0), 0.05, 0.86, z - 0.6, z + 0.6, pad), box(...x(0.17, 0.13), 0.12, 0.8, z - 0.3, z - 0.18, orange), box(...x(0.17, 0.13), 0.12, 0.8, z + 0.18, z + 0.3, orange), box(...x(0.2, 0.13), 0.4, 0.52, z - 0.36, z + 0.36, steel);
      }
      box(...x(0.3, 0.24), 2.98, 3.04, -2.9, 19.9, orange);
    }
    // the pit: a line to jump from, somewhere to come down on the other side, and mats all over the bottom of it
    for (let i = 0; i < 12; i++) box(-3 + i * 0.5, -2.5 + i * 0.5, 0.001, 0.012, 14.02, 14.3, i % 2 ? dark : orange), box(-3 + i * 0.5, -2.5 + i * 0.5, 0.001, 0.012, 1.4, 1.68, i % 2 ? dark : orange);
    for (let a = 0; a < 3; a++) for (let b = 0; b < 5; b++) box(-2.9 + a * 1.97, -1.03 + a * 1.97, -6.2, -6.12, 1.8 + b * 2.43, 4.13 + b * 2.43, (a + b) % 2 ? [0.1, 0.2, 0.42] : [0.13, 0.25, 0.5]);
    // round the way you came in, and the light in the rocket
    const [a, b] = [DOOR - 0.92, DOOR + 0.92];
    box(2.84, 3.05, 0, 2.7, a - 0.2, a, steel), box(2.84, 3.05, 0, 2.7, b, b + 0.2, steel), box(2.84, 3.05, 2.5, 2.7, a - 0.2, b + 0.2, steel), box(2.8, 3.05, 0, 0.05, a, b, orange);
    box(2.985, 3.02, 0.05, 2.5, a, b, [0.5, 0.42, 0.32]), box(2.975, 3, 0.35, 2.2, a + 0.3, b - 0.3, [3.4, 2.9, 2.2]);
    // and round the window, with what the shutter comes down out of
    box(-3.02, -2.8, 3.04, 3.4, 16.3, 19.6, steel), box(-3.02, -2.84, 0.72, 0.86, 16.3, 19.6, orange);
    // the lamps
    box(-0.8, 0.8, 6.5, 6.58, 0.25, 0.55, [5, 4.6, 3.8]);
    for (const z of [8.6, 17]) box(-1.1, 1.1, 6.5, 6.58, z - 0.16, z + 0.16, [5, 4.6, 3.8]);
    // the rocket itself, stood outside the window you came in by, and what joins you to it
    const tube = (g, t) => round(g, [...t, 0], [22, g.parameters?.height ?? 4]);
    tube(new THREE.CylinderGeometry(3.4, 3.4, 40, 18).translate(8.2, -4, DOOR), [2.6, 2.65, 2.75]);
    tube(new THREE.ConeGeometry(3.4, 8, 18).translate(8.2, 20, DOOR), [1.7, 0.3, 0.34]);
    tube(new THREE.CylinderGeometry(3.46, 3.46, 1.6, 18).translate(8.2, 5.8, DOOR), [0.16, 0.18, 0.2]), tube(new THREE.CylinderGeometry(3.46, 3.46, 1, 18).translate(8.2, 1.9, DOOR), [1.7, 0.3, 0.34]), tube(new THREE.CylinderGeometry(3.46, 3.46, 2, 18).translate(8.2, -7.6, DOOR), [0.16, 0.18, 0.2]); // (as it is in the opening: rocket.js)
    tube(new THREE.CylinderGeometry(1.9, 3.1, 4, 14).translate(8.2, -26, DOOR), [0.2, 0.21, 0.23]);
    tube(new THREE.CylinderGeometry(1.45, 1.45, 1.9, 12).rotateZ(Math.PI / 2).translate(4.35, 1.35, DOOR), [0.6, 0.62, 0.66]);
  }
  // Inside the station, through the window: three of the crew, up against the wall. It's the opening's (opening.js taken), so this is only the room
  den(part) {
    const g = (this.inside = new THREE.Group());
    g.position.copy(DEN), (g.rotation.y = Math.PI / 2), g.updateMatrixWorld(true); // (+Z's at you)
    this.root.add(g);
    const wall = this.look.stone({ SOLO: 1 }, { uTone: { value: new THREE.Vector4(0.3, 0.32, 0.37, 0) } });
    for (const b of [[-3.2, 3.2, -0.2, 0.1, -1.3, 3.04], [-3.2, 3.2, 3.5, 3.8, -1.3, 3.04], [-3.2, 3.2, 0, 3.6, -1.3, -0.9], [-3.4, -3.1, 0, 3.6, -1.3, 3.04], [3.1, 3.4, 0, 3.6, -1.3, 3.04]]) part(...b, wall, g);
    this.glows = [[0, 3, 2.4, 7, 3.2], [-2.2, 1, 2.6, 5, 1.4], [2.2, 1, 2.6, 5, 1.4]].map(([x, y, z, r, k], n) => Object.assign(this.look.lamp(g.localToWorld(V(x, y, z)), n ? this.look.look.neon : 0xcfe6ff, r, k), { first: 60, burn: 3 + n }));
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
    const shot = !film ? null : T < L.ahead ? 'seal' : T < L.suit ? 'ahead' : T < L.turn ? 'suit' : 'turn';
    this.shot = shot;
    // (it's going on from the moment you're in here, and it's only gone once you can't see it)
    const seen = film && T < L.shut + 0.3;
    const { scenery } = this.game;
    for (const o of this.glows) o.off = !seen;
    if (scenery?.lend) scenery.lend(seen ? this.inside : undefined);
    if (seen && scenery?.again) scenery.again(Math.max(0, T - L.ahead + 1), time, dt);
    this.side.position.z = DOOR - 1.9 * (on ? 1 - soft((T - 0.8) / 0.75) : 0);
    this.shutter.position.y = 1.95 + 2.2 * (on ? 1 - clamp((T - L.shut) / 0.16) ** 2 : 0);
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
      if (shot === 'seal') {
        // (just in, and on your way across)
        const [side, row] = [f.n % 2 ? 1 : -1, (f.n + 1) >> 1];
        (x = f.n ? 0.55 + 0.5 * row - 0.2 * (f.n % 2) : 0.35), (z = f.n ? DOOR + side * (0.62 + 0.4 * (row % 2)) : DOOR), (yaw = -Math.PI / 2);
        x = Math.min(2.4, x);
      }
      f.root.visible = shot === 'seal' || shot === 'suit'; // (and the rest of it's out of your own eyes)
      if (shot === 'suit') { z -= f.n ? 0.2 : 1.4; yaw = Math.PI + (f.n ? (x > 0 ? 0.3 : -0.3) : 0.15); }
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
  turn(...a) {
    return Bay.prototype.turn.apply(this, a);
  }

  // The camera, till you're looking out of your own eyes
  film(cam, T, time, eyes = 80) {
    const mine = this.shot === 'turn' ? [cam.position.clone(), cam.quaternion.clone()] : null; // (where your own eyes are)
    const tall = cam.aspect < 1.2;
    let [p, to, fov] = [null, null, 60];
    if (this.shot === 'seal') {
      // from in front of you all, and the door behind you
      const k = soft(T / L.ahead);
      (p = [mix(-2.5, -2.1, k), mix(1.8, 1.7, k), mix(16.7, 17, k)]), (to = [2.4, mix(1.35, 1.3, k), DOOR]), (fov = tall ? 74 : 56);
    } else if (this.shot === 'ahead') {
      // and then it's you: over to the window. And back, when it comes at you
      const s = T - L.ahead;
      const k = soft(s / 3);
      const back = soft((T - L.bang) / 0.35);
      const step = 0.025 * Math.sin(s * 9) * (1 - k);
      (p = [mix(2.2, -1.75, k) + 0.55 * back, 1.66 + step, DOOR + 0.5 * step]), (to = [mix(-3, -5.9, k), mix(1.6, 1.35, k), DOOR]), (fov = tall ? 78 : mix(64, 58, k));
    } else if (this.shot === 'suit') {
      const s = T - L.suit;
      const k = soft((s - 1.2) / 2.6);
      (p = [mix(0.35, -1.9, k), mix(1.72, 2, k), mix(15.95, 13.5, k)]), (to = [mix(0.1, 0.25, k), mix(1.62, 1.3, k), mix(17.4, 16.6, k)]), (fov = tall ? mix(52, 84, k) : mix(42, 62, k));
    } else {
      // your own eyes, and there's no way through there now. So: right
      const k = soft((T - L.turn - 0.75) / 1.15);
      cam.position.copy(mine[0]);
      cam.quaternion.setFromAxisAngle(_y, (Math.PI / 2) * (1 - k)).slerp(mine[1], k);
      if (Math.abs(cam.fov - eyes) > 0.05) (cam.fov = eyes), cam.updateProjectionMatrix();
      return;
    }
    cam.up.set(0, 1, 0), cam.position.set(...p), cam.lookAt(...to);
    if (Math.abs(cam.fov - fov) > 0.05) (cam.fov = fov), cam.updateProjectionMatrix();
  }
  dispose() {
    this.game.scenery?.lend?.();
    this.ashore();
    for (const o of this.mine) o.geometry?.dispose(), o.dispose?.();
    this.paint?.dispose();
  }
}
const [_v, _s, _q, _m, _y] = [V(0, 0, 0), V(1, 1, 1), new THREE.Quaternion(), new THREE.Matrix4(), V(0, 1, 0)];
