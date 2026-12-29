// The launch (bridecut.js LAUNCH is when each shot of it is; rocket.js and rocketbay.js are what's in it). Every shot's a set of its own: where the
// rocket is, what the air and the light are like, and the camera are all put where that shot wants them, from T alone, so a TV and a phone
// see the same thing and it doesn't matter where you come in.

import * as THREE from 'three';
import { GLASS, PAD, SEA, UP } from './level2.js';
import { COUNT, LAUNCH as L, rise } from './bridecut.js';
import { Bits } from './office.js';
import { BACK } from './rocketbay.js';
import { picture } from './lab.js';
import { along } from './earth.js';
import { EARTH, SPACE } from './rocket.js';
import { roar } from './roar.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const ORDER = ['door', 'cabin', 'light', 'low', 'tower', 'far', 'hold', 'cloud', 'off', 'drift', 'cake'];
const FROM = { door: 0, cabin: L.in, light: L.light, low: L.low, tower: L.tower, far: L.far, hold: L.hold, cloud: L.cloud, off: L.off, drift: L.space, cake: L.cake };
export const shotAt = (T) => ORDER.findLast((s) => T >= FROM[s]);

const DECK = V(GLASS, 1500, PAD.z); // the top of the storm
const PUFFS = 130;
const SPARKS = 150;
const ICE = 46;
const [_a, _b, _m, _q] = [V(0, 0, 0), V(0, 0, 0), new THREE.Matrix4(), new THREE.Quaternion()];
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1; // (a number of its own for each n, always the same)

// A tongue of flame, pointing down from 0: bright at the top, and nothing by the bottom (it's added to what's behind it)
function flame(r, long, hot, cold) {
  const g = new THREE.CylinderGeometry(r, r * 0.12, long, 10, 7, true).translate(0, -long / 2, 0);
  const [p, c] = [g.attributes.position, []];
  const [a, b, o] = [new THREE.Color(hot), new THREE.Color(cold), new THREE.Color()];
  for (let i = 0; i < p.count; i++) {
    const k = -p.getY(i) / long;
    const wide = 1 + 1.1 * Math.sin(Math.min(1, k * 1.7) * Math.PI) * 0.5;
    p.setX(i, p.getX(i) * wide), p.setZ(i, p.getZ(i) * wide);
    o.copy(a).lerp(b, Math.min(1, k * 1.6)).multiplyScalar(Math.max(0, 1 - k) ** 1.2);
    c.push(o.r, o.g, o.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  return g;
}

export class Liftoff {
  constructor(rocket) {
    this.rocket = rocket;
    this.game = rocket.game;
    this.lab = rocket.lab;
    this.air = new THREE.Group(); // whatever's round the rocket, wherever that is
    this.deck = new THREE.Group();
    this.isle = new THREE.Group();
    this.lab.root.add(this.air, this.deck, this.isle);
    const glow = (map) => new THREE.MeshBasicMaterial({ vertexColors: !map, map, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    // the fire: one under each booster, and a great one in the middle
    const fire = glow();
    const jet = (r, long, to, x, y, z) => {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(flame(r, long, 0xffa030, 0xff3a08), fire), new THREE.Mesh(flame(r * 0.62, long * 0.62, 0xffffff, 0xffb040), fire));
      g.position.set(x, y, z);
      to.add(g);
      return g;
    };
    this.jets = [jet(3.4, 34, rocket.body, 0, 0.1, 0), ...rocket.boosters.map((b) => jet(0.95, 17, b, 0, 0.3, 0))];
    // (and while it's still on the pad, it's got nowhere to go but out along the ground)
    this.splash = Array.from({ length: 14 }, (_, n) => {
      const g = jet(1.1, 11, this.air, 0, 0, 0);
      g.rotation.set(0, (n / 14) * 6.283 + 0.2, 0);
      for (const m of g.children) m.rotation.x = -Math.PI / 2 - 0.09, m.position.set(0, 0.7, 3.4);
      return g;
    });
    this.halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glow(picture(64, 64, (g) => {
      const b = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      for (const [t, a] of [[0, 'ff'], [0.15, 'b0'], [0.35, '58'], [0.6, '1c'], [1, '00']]) b.addColorStop(t, '#ffffff' + a);
      g.fillStyle = b;
      g.fillRect(0, 0, 64, 64);
    })));
    this.air.add(this.halo);
    // smoke: every puff its own colour, so its own material
    const plane = new THREE.PlaneGeometry(1, 1);
    this.puffs = Array.from({ length: PUFFS }, () => {
      const m = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map: this.lab.puff, transparent: true, depthWrite: false, fog: false }));
      this.air.add(m);
      return m;
    });
    const points = new THREE.BufferGeometry();
    points.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SPARKS * 3), 3));
    this.sparks = new THREE.Points(points, new THREE.PointsMaterial({ color: 0xffd070, size: 0.16, fog: false }));
    this.sparks.frustumCulled = false;
    this.air.add(this.sparks);
    this.ice = new THREE.InstancedMesh(new THREE.BoxGeometry(0.34, 0.42, 0.07), this.game.lambert({ color: 0xeaf6ff }), ICE);
    this.ice.frustumCulled = false;
    this.air.add(this.ice);
    this.buildDeck();
    this.buildIsle();
    this.hide();
  }

  // Over the storm: the tops of the clouds, lumpy as far as you can see, and the sun coming up on them
  buildDeck() {
    this.deck.position.copy(DECK);
    const g = new THREE.PlaneGeometry(640, 640, 56, 56).rotateX(-Math.PI / 2).toNonIndexed();
    const p = g.attributes.position;
    const lump = (x, z) => 5 * Math.sin(x * 0.052 + 1) * Math.cos(z * 0.061) + 3.4 * Math.sin(x * 0.13 + z * 0.09) + 2.6 * Math.cos(z * 0.21 - x * 0.12) - 9 * Math.exp(-(x * x + z * z) / 160);
    for (let i = 0; i < p.count; i++) p.setY(i, lump(p.getX(i), p.getZ(i)));
    g.computeVertexNormals();
    this.tops = new THREE.Mesh(g, this.game.lambert({ color: 0xd8d4e6 }));
    const sky = new THREE.SphereGeometry(370, 24, 24);
    const [q, c] = [sky.attributes.position, []];
    const bands = [[-1, '#6a5a78'], [-0.02, '#ffb070'], [0.04, '#ff9466'], [0.14, '#c8648a'], [0.32, '#4a4a92'], [0.62, '#141a4a'], [1, '#070a22']].map(([y, k]) => [y, new THREE.Color(k)]);
    const o = new THREE.Color();
    for (let i = 0; i < q.count; i++) {
      const y = q.getY(i) / 370;
      const n = Math.max(1, bands.findIndex(([b]) => b >= y - 1e-6));
      const [[y0, a], [y1, b]] = [bands[n - 1], bands[n]];
      o.copy(a).lerp(b, clamp((y - y0) / (y1 - y0)));
      c.push(o.r, o.g, o.b);
    }
    sky.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    this.sky = new THREE.Mesh(sky, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
    this.sky.renderOrder = -9;
    const at = [];
    for (let k = 0; k < 260; k++) {
      const [a, y] = [some(k, 1) * 6.283, 0.3 + 0.7 * some(k, 2)];
      const r = Math.sqrt(1 - y * y);
      at.push(Math.cos(a) * r * 350, y * 350, Math.sin(a) * r * 350);
    }
    const s = new THREE.BufferGeometry();
    s.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
    this.sky.add(new THREE.Points(s, (this.stars = new THREE.PointsMaterial({ color: 0xdfe6ff, size: 1.4, sizeAttenuation: false, fog: false }))));
    const sun = new THREE.Mesh(new THREE.CircleGeometry(13, 20), new THREE.MeshBasicMaterial({ color: 0xfff0c8, fog: false }));
    sun.position.set(-150, 26, -310);
    sun.lookAt(0, 0, 0);
    this.sky.add(sun);
    this.deck.add(this.tops, this.sky);
  }

  // What the pad stands on, for the one shot of it from the sea
  buildIsle() {
    const b = new Bits();
    for (let k = 0; k < 44; k++) {
      const g = new THREE.IcosahedronGeometry(4 + 3.5 * some(k, 3), 0).scale(1, 1.15, 1);
      b.add(g.translate(GLASS - 13 + 26 * some(k, 4), mix(SEA - 1, UP - 4.4, some(k, 5)), mix(PAD.z - 14, -290, k / 43)), ['#2c3238', '#363d44', '#252a30'][k % 3]);
    }
    this.isle.add(b.mesh(this.rocket.paint));
  }

  hide() {
    this.air.visible = this.deck.visible = this.isle.visible = false;
    for (const j of this.jets) j.visible = false;
  }

  // T: s into it, or -1 (it isn't on)
  update(T, time, dt) {
    const R = this.rocket;
    const shot = (this.shot = T < 0 ? null : shotAt(T));
    const s = (this.s = shot ? T - FROM[shot] : 0);
    if (!shot) {
      if (this.on) this.on = false, R.bay.ashore(), this.hide(), this.reset();
      R.door.visible = false;
      R.bay.update(time, dt, {});
      return;
    }
    if (!this.on) (this.on = true), R.bay.board();
    const inside = shot === 'cabin' || shot === 'hold' || shot === 'drift';
    const up = shot === 'off' || shot === 'drift' || shot === 'cake';
    const shut = clamp((T - L.shut) / 1.1);
    R.door.visible = shut > 0;
    R.door.position.y = PAD.bay.h * (1 - shut);
    // where it is
    const y = (this.y = shot === 'low' || shot === 'tower' ? rise(T) : shot === 'far' ? 24 + s * 26 + s * s * 7 : shot === 'cloud' ? -96 + 46 * s + 7 * s * s : 0);
    const lit = T >= L.light && T < L.space;
    const shake = lit && T < L.far ? 0.045 : 0;
    const x = shake * Math.sin(time * 61);
    const z = shake * Math.cos(time * 53);
    R.ship.scale.setScalar(1);
    R.ship.rotation.set(0, 0, 0);
    if (shot === 'cloud') R.ship.position.set(DECK.x, DECK.y + y, DECK.z);
    else if (shot === 'off') R.ship.position.set(SPACE.x, SPACE.y + s * 1.5, SPACE.z), R.ship.rotation.set(0, 0.5 + s * 0.05, 0);
    else if (shot === 'cake') {
      R.ship.scale.setScalar(0.16);
      R.ship.position.copy(SPACE).add(_a.set(-9 + s * 0.95, -4.5 + s * 0.5, -17 - s * 1.2));
      R.ship.rotation.set(0.35, 0.4 + s * 0.05, -1.05);
    } else R.ship.position.set(PAD.x + x, UP + y, PAD.z + z);
    // what's round it
    R.ground.visible = ['door', 'light', 'low', 'tower', 'far'].includes(shot);
    this.isle.visible = shot === 'far';
    this.deck.visible = shot === 'cloud';
    R.space.visible = shot === 'off' || shot === 'cake';
    R.arms.forEach((m, n) => (m.rotation.y = -1.9 * soft((T - L.low - 0.15 - n * 0.12) / 1)));
    // (they come off in twos, and over they go)
    R.boosters.forEach((b, n) => {
      const [bx, bz] = b.userData.at;
      const t = shot === 'off' ? Math.max(0, s - 0.9 - (n >> 1) * 0.35) : 0;
      const far = Math.hypot(bx, bz);
      b.visible = shot !== 'drift' && shot !== 'cake';
      b.position.set(bx + (bx / far) * (t * 3.4 + t * t * 0.9), -t * t * 3.4, bz + (bz / far) * (t * 3.4 + t * t * 0.9));
      b.rotation.set((bz / far) * t * 0.5, 0, (-bx / far) * t * 0.5);
    });
    const hard = shot === 'cabin' ? 0.12 * soft((T - COUNT[0]) / 3) : shot === 'hold' ? 1 : 0;
    const count = COUNT.reduce((k, t) => (T >= t ? 1 - clamp((T - t) / 0.8) : k), T >= COUNT[0] ? 1 : 0);
    if (inside || shot === 'door') {
      R.bay.update(time, dt, {
        shut: true, shake: hard, float: shot === 'drift' ? soft(0.15 + s / 1.8) : 0,
        red: shot === 'cabin' && T >= COUNT[0] - 0.5 ? 0.25 + 0.75 * count : shot === 'hold' ? 0.6 + 0.4 * Math.sin(time * 9) : 0,
        out: shot === 'hold' ? _c.set(0xff8a30).multiplyScalar(0.7 + 0.3 * Math.sin(time * 37)) : null,
      });
    }
    // (you can't see them from out here, and there may be sixteen of you)
    R.bay.root.visible = inside || shot === 'door';
    this.count = count;
    this.fire(shot, T, s, time, lit && !inside);
    this.smoke(shot, T, s, time);
    this.bits(shot, T, s, time);
    // (all the way up, and then nothing)
    const loud = { light: 0.35 + 0.5 * soft(s / 0.8), low: 0.95, tower: mix(0.8, 1.25, Math.exp(-(((s - 1.5) / 0.7) ** 2))), far: mix(0.75, 0.5, clamp(s / 3)), hold: 0.75, cloud: mix(0.4, 0.9, clamp(s / 1.4)) * mix(1, 0.7, clamp((s - 2) / 1.5)), off: s < 0.9 ? 0.45 : 0.28 }[shot] ?? 0;
    roar(this.game.sound, loud, { hold: 260, off: 320, far: 700 }[shot] ?? 1500);
    this.air.visible = !inside && shot !== 'door';
  }

  reset() {
    const R = this.rocket;
    R.ship.position.set(PAD.x, UP, PAD.z), R.ship.rotation.set(0, 0, 0), R.ship.scale.setScalar(1);
    for (const m of R.arms) m.rotation.y = 0;
    for (const b of R.boosters) (b.visible = true), b.position.set(b.userData.at[0], 0, b.userData.at[1]), b.rotation.set(0, 0, 0);
    R.bay.root.visible = this.lab.dome.visible = true;
  }

  fire(shot, T, s, time, lit) {
    const start = clamp((T - L.light - 0.45) / 0.5);
    this.jets.forEach((g, n) => {
      const off = n && shot === 'off' ? 1 - clamp((s - 0.75) / 0.2) : 1;
      g.visible = lit && start > 0 && off > 0;
      if (!g.visible) return;
      const long = (shot === 'light' ? 0.35 + 0.4 * start : shot === 'off' ? 0.75 : 1) * off;
      g.children.forEach((m, k) => {
        const f = 1 + 0.14 * Math.sin(time * (47 + k * 13) + n * 2) + 0.08 * Math.sin(time * 83 + n);
        m.scale.set(0.94 + 0.08 * Math.sin(time * 59 + n * 3 + k), long * f, 0.94 + 0.08 * Math.sin(time * 67 + n + k));
        m.rotation.y = time * (3 + k) + n;
      });
    });
    const low = clamp(1 - this.y / 9);
    this.splash.forEach((g, n) => {
      g.visible = (shot === 'light' || shot === 'low') && start > 0 && low > 0;
      g.position.set(PAD.x, UP, PAD.z - 1.4);
      const f = start * low * (0.75 + 0.4 * some(n, 23) + 0.2 * Math.sin(time * 38 + n * 5) + 0.12 * Math.sin(time * 71 + n));
      g.children.forEach((m, k) => m.scale.set(1 + 0.15 * Math.sin(time * 53 + n + k), f, 1));
    });
    const { halo, rocket } = this;
    halo.visible = lit && start > 0 && shot !== 'off' && shot !== 'cake';
    halo.position.copy(rocket.ship.position).y -= shot === 'light' ? -1 : 5;
    halo.scale.setScalar((shot === 'far' ? 110 : shot === 'light' ? 26 : 70) * (0.95 + 0.07 * Math.sin(time * 41)));
    halo.material.color.set(0xff8a30).multiplyScalar(shot === 'light' ? 0.6 * start : 0.9);
  }

  // Smoke: out along the ground from the pad; and in a column, where it's been
  smoke(shot, T, s, time) {
    const P = this.rocket.ship.position;
    const put = (m, x, y, z, size, heat, dim, alpha) => {
      m.visible = alpha > 0.01;
      if (!m.visible) return;
      m.position.set(x, y, z);
      m.scale.setScalar(size);
      _c.setRGB(dim, dim, dim * 1.04).lerp(_d.set(0xffb060), heat);
      m.material.color.copy(_c);
      m.material.opacity = alpha;
    };
    const ground = shot === 'light' || shot === 'low' || shot === 'tower' || shot === 'far';
    const t0 = T - L.light - 0.5;
    this.puffs.forEach((m, n) => {
      const r = [some(n, 6), some(n, 7), some(n, 8)];
      const column = shot === 'cloud' || ((shot === 'far' || shot === 'tower' || shot === 'low') && n % 2);
      m.visible = false;
      if (column) {
        // born where the engines were, one after another, and left there
        const all = shot === 'cloud' ? 170 : Math.max(0, this.y);
        const top = this.y;
        const gap = shot === 'far' ? 2.4 : shot === 'cloud' ? 1.7 : 1.5;
        const k = Math.floor(top / gap) - (shot === 'cloud' ? n : n >> 1);
        const y = k * gap;
        const old = top - y; // m since
        if (y < (shot === 'cloud' ? -20 : 0) || old > all) return;
        const i = ((k % 97) + 97) % 97;
        const size = 6 + Math.min(20, old * 0.34) + 3 * some(i, 9);
        const a = some(i, 10) * 6.283;
        const w = 1 + old * 0.05;
        const base = shot === 'cloud' ? DECK.y : UP;
        put(m, P.x + Math.cos(a) * w, base + y - 7 + (n % 3), P.z + Math.sin(a) * w, size, clamp(1 - old / 26), shot === 'cloud' ? 0.86 : shot === 'far' ? 0.42 : 0.55, 0.75 * clamp(old / 5));
        return;
      }
      if (!ground || t0 < 0) return;
      const life = 2.6 + r[0] * 1.8;
      const born = ((n * 0.6180339) % 1) * life;
      const t = (t0 - born * 0.25 + 50 * life) % life;
      if (t0 < born * 0.25 || t > t0) return;
      const a = r[1] * 6.283;
      const k = t / life;
      // (at the front, where you're watching from, it goes round you)
      const out = 4 + (13 + 21 * r[2]) * (1 - (1 - k) ** 2.2);
      put(m, PAD.x + Math.cos(a) * out, UP + 0.8 + 1.4 * r[0] + 7 * k * k, PAD.z + Math.sin(a) * out * (Math.sin(a) > 0 ? 0.62 : 1), 3.5 + 13 * Math.sqrt(k), clamp(0.95 - k * 1.7) * clamp(1.3 - this.y / 60), shot === 'far' ? 0.36 : 0.5, 0.72 * clamp(k * 7) * (1 - k ** 3) * (shot === 'light' ? 0.4 * clamp((s - 0.7) / 0.6) : 1));
    });
    // the hole it makes in the clouds: thrown up and out
    if (shot === 'cloud') {
      const t1 = s - 1;
      for (let n = 0; n < 34; n++) {
        const m = this.puffs[PUFFS - 1 - n];
        if (t1 < 0) continue;
        const a = some(n, 11) * 6.283;
        const v = 9 + 15 * some(n, 12);
        const d = 3 + v * (1 - Math.exp(-t1 * 1.3)) * 1.25;
        put(m, DECK.x + Math.cos(a) * d, DECK.y + 1 + (12 + 16 * some(n, 13)) * t1 * Math.exp(-t1 * 0.55), DECK.z + Math.sin(a) * d, 9 + 9 * t1 ** 0.5, 0.55 * Math.exp(-t1 * 1.6), 0.95, 0.85 * Math.exp(-t1 * 0.28));
      }
    }
  }

  // Sparks as they light it, and the ice that comes off it as it goes
  bits(shot, T, s, time) {
    this.sparks.visible = shot === 'light' && s < 1.7;
    if (this.sparks.visible) {
      const p = this.sparks.geometry.attributes.position;
      const B = this.rocket.boosters;
      for (let i = 0; i < SPARKS; i++) {
        const [x, z] = B[i % 4].userData.at;
        const life = 0.35 + 0.4 * some(i, 14);
        const t = (s + some(i, 15) * life) % life;
        const a = some(i + Math.floor((s + some(i, 15) * life) / life) * 7, 16) * 6.283;
        const v = 3 + 6 * some(i, 17);
        p.setXYZ(i, PAD.x + x + Math.cos(a) * v * t, UP + Math.max(0.05, 0.9 + (2 + 3 * some(i, 18)) * t - 9 * t * t), PAD.z + z + Math.sin(a) * v * t);
      }
      p.needsUpdate = true;
    }
    this.ice.visible = shot === 'low' || shot === 'tower' || (shot === 'light' && s > 1);
    if (this.ice.visible) {
      const t0 = T - L.light - 1;
      for (let i = 0; i < ICE; i++) {
        const life = 1.5 + some(i, 19);
        const go = some(i, 20) * life;
        const t = (t0 - go + life * 20) % life;
        const a = some(i, 21) * 6.283;
        const h = 9 + 26 * some(i, 22);
        const r = (h > 26 ? 3 : 3.7) + t * 1.2;
        _q.setFromEuler(_e.set(t * 7 + i, t * 5, i));
        const k = t0 < go ? 0 : 1;
        _m.compose(_a.set(PAD.x + Math.cos(a) * r, UP + Math.max(0, this.y + h - 1.5 * t - 8 * t * t), PAD.z + Math.sin(a) * r), _q, _b.set(k, k, k));
        this.ice.setMatrixAt(i, _m);
      }
      this.ice.instanceMatrix.needsUpdate = true;
    }
  }

  // The seven lights, the sky's, and the air: this shot's
  weather(fog, near, far, moon, sky, lights) {
    const { scene } = this.game;
    scene.fog.color.set(fog), (scene.fog.near = near), (scene.fog.far = far);
    if (scene.background?.isColor) scene.background.set(fog);
    this.game.moon.intensity = moon;
    this.game.sky.intensity = sky;
    this.lab.lights.forEach((l, n) => {
      const o = lights[n];
      l.intensity = o ? o[1] : 0;
      if (o) l.color.set(o[0]), (l.distance = o[2]), l.position.set(o[3], o[4], o[5]);
    });
  }

  // The camera. Returns how wide it is
  film(T, cam) {
    const { shot, s, y, game, rocket: R } = this;
    if (!shot) return cam.fov;
    const time = game.time;
    // (you're in it: not standing on the pad)
    for (const o of game.remote.values()) o.group.visible = false;
    const m = game.motion ?? 1;
    // k: how hard it shakes, in m
    const at = (p, to, k = 0) => {
      const q = k * m;
      cam.position.set(p[0] + q * Math.sin(time * 37), p[1] + q * Math.sin(time * 43 + 1), p[2] + q * Math.sin(time * 31 + 2));
      cam.lookAt(to[0] + q * 0.7 * Math.sin(time * 29), to[1] + q * 0.7 * Math.sin(time * 47), to[2]);
    };
    const P = R.ship.position;
    const [X, Z] = [PAD.x, PAD.z];
    const bolt = this.lab.bolt ?? 0;
    const flick = 1 + 0.16 * Math.sin(time * 40) + 0.1 * Math.sin(time * 67);
    const blaze = [0xff9a40, 900 * flick, 130, X, P.y - 3, Z + 6];
    const cold = [0xbfd2ff, 700, 70, X - 7, UP + 15, Z + 23];
    this.lab.rain.visible = shot === 'door' || shot === 'light' || shot === 'low' || shot === 'tower';
    this.lab.dome.visible = !['cloud', 'off', 'cake', 'cabin', 'hold', 'drift'].includes(shot);
    let fov = 60;
    if (shot === 'door') {
      const k = soft(T / L.in);
      at([X + 0.2, UP + 1.65, Z + mix(8, 9.4, k)], [X, UP + 1.6, Z]);
      this.weather(0x1a2636, 30, 260, 0.75, 1.35 + bolt, [cold, [0xffe2b0, 60, 40, X + 6, UP + 8, Z + 11], [0xfff0d0, 26, 12, X, UP + 2.4, Z]]);
      fov = 54;
    } else if (shot === 'cabin' || shot === 'hold' || shot === 'drift') {
      const hold = shot === 'hold';
      const drift = shot === 'drift';
      const k = drift ? soft(s / 5) : clamp(s / 4.3);
      if (drift) at([X + mix(1.3, 0.5, k), UP + mix(1.35, 1.9, k), Z + mix(2.9, 2.5, k)], [X, UP + 1.6, Z + BACK]);
      else at([X + (hold ? -0.35 : 0.15), UP + (hold ? 1.35 : 1.75), Z + mix(3, hold ? 2.8 : 2.35, k)], [X, UP + (hold ? 1.55 : 1.45), Z + BACK], hold ? 0.055 : 0.006 * soft((T - COUNT[0]) / 3));
      if (drift) cam.rotateZ(0.16 * Math.sin(s * 0.4) * m);
      const red = 0.25 + 0.75 * this.count;
      if (hold) this.weather(0x140604, 10, 60, 0, 0.35, [[0xff3a20, 26 * (0.8 + 0.3 * Math.sin(time * 9)), 12, X, UP + 2.5, Z + 0.6], [0xff9a40, 22 * flick, 10, X, UP + 2, Z + BACK + 0.8]]);
      else if (drift) this.weather(0x0a0e18, 12, 80, 0, 0.7, [[0xfff0d8, 17, 12, X, UP + 2.3, Z + 1], [0x8ac4ff, 13, 9, X, UP + 2, Z + BACK + 0.8]]);
      else {
        const on = T >= COUNT[0] - 0.5;
        this.weather(0x120a08, 12, 80, 0, 0.55, [on ? [0xff4a2a, 30 * red, 12, X, UP + 2.4, Z + 0.8] : [0xfff0d0, 24, 12, X, UP + 2.4, Z + 0.8], [0xffe8d0, 7, 9, X, UP + 1.6, Z + 2.6]]);
      }
      fov = hold ? 80 : 74;
    } else if (shot === 'light') {
      // down by the engines
      const on = clamp((s - 0.45) / 0.35);
      at([X - 6.4 - 0.5 * s, UP + 4.3 + 0.3 * s, Z + 9.4 + 1.2 * s], [X - 3.6, UP + 1.5 + 0.5 * s, Z - 1], 0.02 + 0.09 * on);
      this.weather(0x1a2636, 30, 260, 0.75, 1.2 + bolt, [cold, [0xffa040, (14 + 90 * on) * flick, 40, X - 7.4, UP + 1.6, Z + 2.5], [0xffc070, 70 * on * flick, 40, X + 3, UP + 1.5, Z + 7]]);
      fov = 58;
    } else if (shot === 'low') {
      // from the ground, looking up at all of it; and it goes
      const h = Math.min(y, 40);
      at([X + 3.6, UP + 1.1, Z + 30], [X, UP + 16 + h * 0.75, Z], 0.05 + 0.05 * clamp((T - L.up) / 0.6));
      this.weather(0x1e2836, 40, 280, 0.75, 1.3 + bolt, [cold, blaze, [0xffb060, 420 * flick, 90, X, UP + 2, Z + 14], [0xbfd2ff, 500, 80, X + 12, UP + 26, Z + 22]]);
      fov = 74;
    } else if (shot === 'tower') {
      // beside the top of the tower: it goes past you, all of it, and then what's under it
      const eye = UP + 47;
      const look = y + UP + 16;
      at([X - 9.5, eye, Z + 12.5], [X, mix(look, y + UP + 4, clamp(s / 2.4)), Z - 1], 0.05 + 0.24 * Math.exp(-(((s - 1.6) / 0.6) ** 2)));
      this.weather(0x1e2836, 40, 280, 0.75, 1.3 + bolt, [cold, blaze, [0xbfd2ff, 700, 80, X - 14, eye + 6, Z + 20], [0xffb060, 300 * flick, 60, X - 4, P.y - 8, Z + 6]]);
      fov = 72;
    } else if (shot === 'far') {
      const k = s / 3;
      at([X - 104, SEA + 5, Z + 34], [X + 4, mix(26, P.y + 6, 0.62), Z + 4], 0.12);
      this.weather(0x243044, 90, 420, 0.8, 1.1 + bolt, [[0xff9a40, 5200 * flick, 260, X - 5, P.y - 6, Z + 8], [0xff8a30, 1500 * (1 - 0.5 * k) * flick, 120, X - 12, UP + 8, Z + 6]]);
      fov = 58;
    } else if (shot === 'cloud') {
      // out over the top of the storm: a glow, and then there it is
      at([DECK.x + 46, DECK.y + 13 + s * 1.5, DECK.z + 62], [DECK.x, DECK.y + mix(6, Math.max(6, y + 14), soft((s - 1.2) / 1.1)), DECK.z], 0.03 + 0.22 * Math.exp(-(((s - 1.35) / 0.5) ** 2)));
      const under = clamp(s / 1.1);
      this.weather(0xe09a7c, 120, 330, 2.2, 1.25, [[0xffa850, 5200 * under * flick, 170, DECK.x, DECK.y + Math.max(5, y - 5), DECK.z + 5], [0xffd0a0, 5200, 400, DECK.x - 70, DECK.y + 40, DECK.z - 60], [0xffb890, 2600, 300, DECK.x + 40, DECK.y + 50, DECK.z + 70]]);
      this.sky.position.copy(cam.position).sub(DECK);
      fov = 62;
    } else if (shot === 'off') {
      // high up, looking down the length of it at home
      at([SPACE.x + 22, SPACE.y + 56 + s, SPACE.z + 30], [SPACE.x + 1, SPACE.y + 13 + s, SPACE.z], 0.05 * clamp(1 - s / 3) + 0.1 * Math.exp(-(((s - 1) / 0.25) ** 2)));
      R.halo.position.copy(R.earth.position.set(-20, -232, -60));
      this.weather(0x04050c, 200, 600, 2.4, 0.7, [[0xfff0dc, 3600, 300, SPACE.x + 40, SPACE.y + 60, SPACE.z + 40], [0xffa040, 260 * flick, 60, SPACE.x, SPACE.y - 6, SPACE.z + 6]]);
      fov = 66;
    } else {
      // and there it is
      // (the rocket, huge, and a speck in front of it; then in close to the speck, with the rocket coming up behind it)
      const e = soft((s - 1.1) / 2.6);
      const c = R.cake.position.set(4.9 - s * 0.02, 4.1 - s * 0.01, -26.6);
      cam.position.copy(SPACE).add(_a.set(mix(0.4, c.x + 1.5, e), mix(0.3, c.y + 0.35, e), mix(2, c.z + 2.5, e)));
      cam.lookAt(SPACE.x + mix(0, c.x - 0.42, e), SPACE.y + mix(-1, c.y - 0.1, e), SPACE.z + mix(-20, c.z, e));
      R.halo.position.copy(R.earth.position.set(40, -178, -120));
      R.cake.rotation.set(0.32 + 0.08 * Math.sin(s * 0.5), s * 0.4, 0.16);
      this.weather(0x04050c, 200, 600, 1.6, 0.8, [[0xfff0dc, 420, 90, SPACE.x + 6, SPACE.y + 12, SPACE.z + 4]]);
      fov = 56 - 14 * e;
    }
    R.cake.visible = shot === 'cake';
    cam.updateMatrixWorld();
    if (R.space.visible) R.home.update(cam, _a.copy(R.earth.position).add(SPACE), EARTH, T - (this.homeAt ?? T), { cut: this.homeIn !== shot, track: 1.2, spot: shot === 'cake' ? along([[0, -0.1, -0.55], [1.1, -0.1, -0.55], [3.4, 0.6, -0.85]], s) : undefined });
    (this.homeIn = shot), (this.homeAt = T);
    // (three.js makes points bigger for a phone's fine screen, and the picture's 240 lines whatever it's on)
    const fine = game.renderer.getPixelRatio();
    R.stars.size = 1.6 / fine, this.stars.size = 1.4 / fine, this.sparks.material.size = 0.16 / fine;
    for (const m of this.puffs) if (m.visible) m.quaternion.copy(cam.quaternion);
    this.halo.quaternion.copy(cam.quaternion);
    if (this.lab.dome.visible) this.lab.dome.position.copy(cam.position);
    return fov;
  }
}
const [_c, _d, _e] = [new THREE.Color(), new THREE.Color(), new THREE.Euler()];
