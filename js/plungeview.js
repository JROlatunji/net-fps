// What you fall past, through one of the wrong portals (plunge.js; the Groom, Dec 27: “the inside of a tall space station module, falling and passing by a slaughter of countless astronauts
// by swarms of cultists”). Twenty-six decks round a shaft, a cage across every one that's open, so it's plain there's nowhere to land; the crew behind the bars, and the cult all over them;
// more of them down the walls, going the same way as you; and bodies in the air, falling slower than you are. At the bottom, the other portal. Nothing in it's anything but a picture, put
// together from the clock, and only what's near you is drawn. How it looks is Claude's, NOT approved.
import * as THREE from 'three';
import { Swarm } from './leapsswarm.js';
import { SHAFT, inShaft } from './plunge.js';
import { roar } from './roar.js';
import { Spaceman } from './spaceman.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const mod = (a, b) => ((a % b) + b) % b;
const { x: X, z: Z, r: R, y0, y1 } = SHAFT;
const [HIGH, SIDES] = [5, 12]; // m, a deck; and how many bays round it
const DECKS = Math.round((y1 - y0) / HIGH);
const WIDE = 2 * R * Math.tan(Math.PI / SIDES);
const DEEP = 4.4;
const [ABOVE, BELOW] = [14, 48]; // m of it that's drawn
const [MEN, MOB, DROPS] = [200, 290, 170];
// (which bays are open: more and more of them, the further down)
const open = (l, s) => some(l * 12 + s, 1) < 0.34 + 0.26 * (l / DECKS);
const POSES = [
  (m, t) => m.flail(t, 1), (m, t) => m.flail(t * 0.8 + 9, 1.1), (m, t) => m.flail(t * 1.2 + 23, 0.8), (m, t) => m.run(t * 13), (m, t) => m.run(t * 12 + 2, 1.2),
  (m) => m.pose([[2.7, 0.25, 0.3], [2.9, 0.1, 0.15]], [[0.05, 0.03, 0.1], [0.3, 0.1, 0.9]], [0.5, 0.4]), (m) => m.pose([[0.9, 0.9, 0.5], [0.3, 1.2, 0.8]], [[0.5, 0.2, 0.9], [-0.2, 0.3, 0.5]], [-0.4, 0.6]),
  // (up against the bars, with his arms out through them)
  (m, t) => m.pose([[1.5 + 0.2 * Math.sin(t * 9), 0.1, 0.1], [1.45 + 0.25 * Math.sin(t * 7 + 2), 0.15, 0.1]], [[0.1, 0.1, 0.1], [-0.1, 0.1, 0.2]], [0.2 * Math.sin(t * 5), 0.3 * Math.sin(t * 6)]),
];

export class Plunge {
  constructor(look) {
    this.look = look;
    this.game = look.game;
    this.root = new THREE.Group();
    this.root.visible = false;
    look.root.add(this.root);
    this.module();
    this.crew();
    this.swarm = new Swarm(this.game, look.cult, MOB, { uniforms: look.air_, glsl: look.airGlsl });
    this.root.add(this.swarm.root);
    this.drops = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 1, 0.05), this.own(new THREE.MeshBasicMaterial({ color: 0x5a0407, fog: false })), DROPS);
    this.drops.frustumCulled = false;
    this.root.add(this.drops);
    // the way out: flat on the floor of it, and light coming up
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R - 1.1, 0.55, 6, 28).rotateX(Math.PI / 2), this.own(new THREE.MeshBasicMaterial({ color: 0xc8f4ff, fog: false })));
    this.pool = new THREE.Mesh(new THREE.CircleGeometry(R - 1.2, 28).rotateX(-Math.PI / 2), this.own(new THREE.MeshBasicMaterial({ color: 0x59d3e8, fog: false })));
    ring.position.set(X, y0 - 3, Z), this.pool.position.set(X, y0 - 3.1, Z);
    this.root.add(ring, this.pool);
    this.white = document.createElement('div');
    this.white.style.cssText = 'position:fixed;inset:0;background:#dff7ff;opacity:0;pointer-events:none';
    this.flash = 0;
    this.root.traverse((o) => (o.userData.moves = true));
  }
  own(m) {
    this.look.mats.set(m.uuid, m);
    return m;
  }

  // The inside of it, in one go: walls, decks, cages, pipes, and what's run down from every deck
  module() {
    const { look } = this;
    const list = [];
    const HULL = [0.3, 0.32, 0.38, 0];
    const [PALE, DARK, STEEL, RED] = [[0.5, 0.52, 0.58, 0], [0.13, 0.14, 0.18, 0], [0.42, 0.45, 0.5, 5], [0.11, 0.002, 0.005, 5]];
    // a: which way it is from the middle; u: along the wall; d: out from the middle
    const put = (a, u, y, d, w, h, t, tone) => {
      const [c, s] = [Math.cos(a), Math.sin(a)];
      list.push([new THREE.Matrix4().makeBasis(V(s, 0, -c), V(0, 1, 0), V(c, 0, s)).scale(V(w, h, t)).setPosition(X + c * d + s * u, y, Z + s * d - c * u), tone]);
    };
    this.bays = [];
    this.lamps = [];
    for (let l = 0; l < DECKS; l++) {
      const y = y0 + l * HIGH;
      const down = DECKS - 1 - l;
      for (let s = 0; s < SIDES; s++) {
        const [a, id] = [(s / SIDES) * 2 * Math.PI, down * SIDES + s];
        if (!open(down, s)) {
          put(a, 0, y + HIGH / 2, R + 0.2, WIDE + 0.08, HIGH, 0.4, some(id, 2) > 0.7 ? PALE : HULL);
          if (some(id, 3) > 0.6) put(a, (some(id, 4) - 0.5) * 2, y + 2.4, R - 0.04, 0.5 + some(id, 5), 0.7 + 1.6 * some(id, 6), 0.12, DARK);
          continue;
        }
        this.bays.push({ a, y, id, kind: Math.floor(some(id, 7) * 5) });
        put(a, 0, y - 0.1, R + DEEP / 2, WIDE + 1, 0.3, DEEP, HULL), put(a, 0, y + 0.2, R + 0.12, WIDE + 0.08, 0.5, 0.3, PALE), put(a, 0, y + 4.45, R + 0.2, WIDE + 0.08, 1.2, 0.4, HULL);
        put(a, 0, y + HIGH / 2, R + DEEP, WIDE + 2.4, HIGH, 0.2, DARK);
        for (const e of [-1, 1]) if (!open(down, mod(s - e, SIDES)) || e > 0) put(a + (e * Math.PI) / SIDES, 0, y + HIGH / 2, R + DEEP / 2 + 0.3, 0.12, HIGH, DEEP, HULL);
        for (let k = 0; k < 5; k++) put(a, (k - 2) * (WIDE / 5), y + 2.1, R + 0.1, 0.07, 3.6, 0.07, STEEL);
        put(a, 0, y + 2.2, R + 0.1, WIDE, 0.07, 0.07, STEEL);
        // (on the floor in there, and down the outside)
        put(a, (some(id, 8) - 0.5) * 1.6, y + 0.06, R + 1.6, 1.4, 0.03, 1.6, RED);
        for (let k = 0; k < 9; k++) {
          const [q, u] = [id * 9 + k, (some(Math.floor(k / 3) + id * 3, 10) - 0.5) * (WIDE - 0.7) + 0.26 * (some(id * 9 + k, 14) - 0.5)];
          const h = 0.25 + 3.6 * some(q, 9) ** 2;
          put(a, u, y - 0.05 - h / 2, R - 0.02, 0.03 + 0.11 * some(q, 11) ** 2, h, 0.03, RED);
          if (k < 3) put(a, u, y + 0.1, R - 0.02, 0.3 + 0.5 * some(q, 15), 0.35 + 0.3 * some(q, 16), 0.035, RED);
        }
      }
      // (what light there is: the alarm, and theirs)
      const a = (Math.floor(some(l, 12) * SIDES) / SIDES) * 2 * Math.PI;
      const red = l % 2;
      this.lamps.push(Object.assign(look.lamp(V(X + Math.cos(a) * (R - 1), y + 2.4, Z + Math.sin(a) * (R - 1)), red ? 0xff2614 : look.look.neon, 12, red ? 2.6 : 2.9), { first: 25, red, off: true, burn: red ? 0 : 3 + l }));
    }
    for (let k = 0; k < 5; k++) { const a = ((Math.floor(some(k, 13) * SIDES) + 0.5) / SIDES) * 2 * Math.PI; put(a, 0, (y0 + y1) / 2, R + 0.05, 0.28, y1 - y0 + 8, 0.28, k % 2 ? DARK : PALE); }
    // (the top of it, that you've come in through)
    put(0, 0, y1 + 5.2, 0, R * 2.4, 0.4, R * 2.4, DARK);
    this.lamps.push(Object.assign(look.lamp(V(X, y0 + 2, Z), 0x7fe0ff, 26, 4), { first: 40, off: true }));
    const g = look.cube.clone();
    g.setAttribute('tone', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(([, t]) => t)), 4));
    const m = new THREE.InstancedMesh(g, look.stone({}), list.length);
    list.forEach(([o], i) => m.setMatrixAt(i, o));
    m.frustumCulled = false;
    this.root.add(m);
  }

  // The crew: a few ways of moving, worked out once a frame, and as many of them as you like doing each
  crew() {
    this.rig = new Spaceman(this.game);
    this.from = [];
    this.rig.root.traverse((o) => o.isMesh && this.from.push(o));
    // (white suits, that you can pick out in the dark at 17 m/s)
    const lit = new Map();
    const bright = (m) => { if (!lit.has(m)) { const c = this.own(m.clone()); c.emissive && !c.emissive.getHex() && c.emissive.set(0x5c626c); lit.set(m, c); } return lit.get(m); };
    this.parts = this.from.map((o) => {
      const m = new THREE.InstancedMesh(o.geometry, bright(o.material), MEN);
      (m.frustumCulled = false), this.root.add(m);
      return m;
    });
    this.how = POSES.map(() => this.from.map(() => new THREE.Matrix4()));
  }
  man(m, pose) {
    if (this.n >= MEN) return;
    this.parts.forEach((p, i) => p.setMatrixAt(this.n, _k.multiplyMatrices(m, this.how[pose][i])));
    this.n++;
  }

  here(p) {
    return inShaft(p.x, p.y, p.z);
  }
  react(e, mine) {
    const { game } = this;
    if (!mine) return;
    if (e.what === 'plunge') (game.pitch = -0.75), (this.flash = 1), (this.next = 0), game.sound.sfx('flood', 1, 0, 0.7), game.sound.sfx('sdRumble', 0.9, 0, 0.8);
    if (e.what === 'spat') (this.flash = 1), game.sound.sfx('grenade', 0.8, 0, 0.6), game.sound.sfx('flood', 0.9, 0, 1.3);
  }

  // True, if you're in there
  update(time, dt) {
    const eye = this.game.camera.position;
    const on = this.here(eye);
    if (this.root.visible !== on) this.root.visible = on;
    for (const l of this.lamps) l.off = !on;
    // (white, coming in, and into the one at the bottom)
    this.flash = Math.max(0, this.flash - dt * 1.7);
    const white = Math.max(this.flash, on ? clamp((y0 + 17 - eye.y) / 17) ** 2 : 0);
    if (white > 0 && !this.white.isConnected) this.look.el.prepend(this.white);
    if (this.shown !== white) this.white.style.opacity = this.shown = white;
    if (!on) return false;
    for (const l of this.lamps) if (l.red) l.k = 0.55 + 0.45 * Math.sin(time * 6 + l.p.y);
    this.pool.material.color.setRGB(0.35 + 0.12 * Math.sin(time * 9), 0.83, 0.95);
    const S = this.swarm;
    S.begin(), (this.n = 0);
    POSES.forEach((pose, k) => {
      pose(this.rig, time), this.rig.root.updateMatrixWorld(true);
      this.from.forEach((o, i) => this.how[k][i].copy(o.matrixWorld));
    });
    for (const b of this.bays) if (b.y < eye.y + ABOVE && b.y > eye.y - BELOW) this.bay(b, time, S);
    this.air(eye, time, S);
    S.end();
    for (const p of this.parts) (p.count = this.n), (p.instanceMatrix.needsUpdate = true);
    this.hear(dt);
    return true;
  }

  // What's going on in one of them. u: along the wall; d: in from the bars
  bay({ a, y, id, kind }, time, S) {
    const [c, s] = [Math.cos(a), Math.sin(a)];
    const at = (u, d, up = 0, v = _p) => v.set(X + c * (R + d) + s * u, y + 0.08 + up, Z + s * (R + d) - c * u);
    const t = time + some(id, 20) * 40;
    // way: 0, towards you; round from there
    const stand = (u, d, way, pose, { tip = 0, up = 0, roll = 0 } = {}) => {
      _q.setFromEuler(_e.set(tip, Math.atan2(-c, -s) + way, roll, 'YXZ'));
      this.man(_m.compose(at(u, d, up), _q, ONE), pose);
    };
    // (one of them, going for somewhere)
    const go = (u, d, tu, td, k, up = 0, size = 1.05) => {
      at(tu, td, 0, _t), at(u, d, up);
      S.put(_p, _w.copy(_t).setY(_p.y).sub(_p).normalize(), UP, size, 1, some(id * 5 + k, 21));
    };
    const jerk = 0.1 * Math.sin(t * 17);
    // (and nearly always somebody else at the bars, trying to get out)
    if (kind && some(id, 22) > 0.25) stand((id % 2 ? 1 : -1) * 0.95 + 0.4 * jerk, 0.34, 0.25 * Math.sin(t * 3), 7);
    if (some(id, 23) > 0.55) stand(0.05 * Math.sin(t * 13), 0.36, 0, id % 3, { up: 0.5 });
    if (kind === 0) {
      // at the bars, and they've got him from behind
      stand(0.1 + jerk, 0.42, 0, 7), go(0.5 + jerk, 1.05, 0.1, 0.4, 0, 0.9), go(-0.7, 1.4 - jerk, 0.1, 0.4, 1, 0.1);
    } else if (kind === 1) {
      // running for it, round and round, with nowhere to go
      const k = mod(t * 0.42, 1);
      const [u, v] = [(0.5 - k) * 4.4, 1.7 + 0.5 * Math.sin(id)];
      stand(u, v, -Math.PI / 2, 3 + (id % 2)), go(u + 1.1, v + 0.1, u, v, 0), go(u + 1.9, v + 0.7, u, v, 1);
    } else if (kind === 2) {
      // held up off the floor, one to each end of him
      stand(jerk, 1.7, Math.PI / 2, id % 3, { tip: -1.45, up: 0.95 }), go(1.3, 1.95, 0, 1.7, 0, 0.2 + jerk), go(-1.35, 1.9, 0, 1.7, 1, 0.2 - jerk);
    } else if (kind === 3) {
      // two who've stopped, and what's at them
      stand(-0.5, 1.3, 1.2, 5, { tip: -1.5, up: -0.62 }), stand(0.8, 2.1, -2, 6, { tip: -1.5, up: -0.62 });
      for (let k = 0; k < 3; k++) { const q = k * 2.1 + id; go(0.1 + 1.15 * Math.cos(q) + jerk * (k % 2), 1.65 + 0.85 * Math.sin(q), 0.1, 1.6, k); }
    } else {
      // dragged off to the back, over and over
      const k = mod(t * 0.3, 1);
      stand(0.3, 0.7 + 3 * k, 0, id % 3, { tip: -1.5, up: -0.5 }), go(0.55, 1.7 + 3 * k, 0.3, 0.6 + 3 * k, 0), go(-0.35, 1.5 + 3 * k, 0.3, 0.6 + 3 * k, 1);
    }
  }

  // In the shaft with you: down the walls; bodies; and blood
  air(eye, time, S) {
    const H = y1 - y0;
    for (let i = 0; i < 80; i++) {
      const y = y1 - mod(some(i, 30) * H + time * (5 + 7 * some(i, 31)), H);
      if (y > eye.y + ABOVE || y < eye.y - BELOW) continue;
      const a = ((Math.floor(some(i, 32) * SIDES) + 0.15 + 0.1 * Math.sin(time * 1.3 + i)) / SIDES) * 2 * Math.PI;
      const n = _n.set(-Math.cos(a), 0, -Math.sin(a));
      S.put(_p.set(X, y, Z).addScaledVector(n, -(R - 0.06)), _w.set(0.25 * Math.sin(time + i) * n.z, -1, -0.25 * Math.sin(time + i) * n.x).normalize(), n, 1 + 0.3 * some(i, 33), 1, some(i, 34));
    }
    for (let i = 0; i < 44; i++) {
      const y = y1 - mod(some(i, 40) * H + time * (6 + 5 * some(i, 41)), H);
      if (y > eye.y + ABOVE || y < eye.y - BELOW) continue;
      const [a, d, t] = [some(i, 42) * 6.283 + 0.1 * time, 3.3 + 2.1 * some(i, 43), time * (0.8 + some(i, 44)) + i];
      _q.setFromEuler(_e.set(t, t * 0.7, t * 0.4));
      const at = _p.set(X + d * Math.cos(a), y, Z + d * Math.sin(a));
      this.man(_m.compose(at, _q, ONE), i % 3 === 2 ? 5 : i % 3);
      // (they don't let go)
      if (i % 3) { _n.set(0, 0, 1).applyQuaternion(_q), _w.set(0, 1, 0).applyQuaternion(_q); S.put(at.addScaledVector(_n, 0.28).addScaledVector(_w, 0.5), _w, _n, 0.95, 1, some(i, 45)); }
    }
    for (let i = 0; i < DROPS; i++) {
      const [a, d] = [some(i, 50) * 6.283, 1 + 4.8 * Math.sqrt(some(i, 51))];
      const y = eye.y + ABOVE - mod(some(i, 52) * 40 + time * (6 + 4 * some(i, 53)) + eye.y, 40);
      this.drops.setMatrixAt(i, _m.compose(_p.set(X + d * Math.cos(a), y, Z + d * Math.sin(a)), _q.identity(), _w.set(1, 0.12 + 0.5 * some(i, 54), 1)));
    }
    this.drops.instanceMatrix.needsUpdate = true;
  }

  // The air going past, and them going past
  hear(dt) {
    const { sound } = this.game;
    roar(sound, 0.55, 1500);
    if ((this.next = (this.next ?? 0) - dt) > 0) return;
    this.next = 0.16 + 0.2 * Math.random();
    const [name, level, rate] = [['scream', 0.6, 0.8], ['scream', 0.45, 1.15], ['hurt', 0.6, 0.6], ['hurtHigh', 0.5, 0.75], ['splat', 0.9, 0.7], ['boxBreak', 0.6, 1.2], ['sdRear', 0.45, 1], ['clang', 0.35, 0.8]][Math.floor(Math.random() * 8)];
    sound.sfx(name, level, 0, rate * (0.85 + 0.3 * Math.random()));
  }
}
const [_p, _t, _w, _n, _q, _e, _m, _k] = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0), V(0, 0, 0), new THREE.Quaternion(), new THREE.Euler(), new THREE.Matrix4(), new THREE.Matrix4()];
const [UP, ONE] = [V(0, 1, 0), V(1, 1, 1)];
