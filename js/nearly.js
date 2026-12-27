// Between the jumps and the fights (the Groom, Dec 27: nobody could tell what they'd just done, or where it had got them). The opening's own station (opening.js), the cult all over it and the
// cake going by; the camera goes after the cake, round the side, to a window, and it's you in there; and along a bit, and there's the module for experiments, right next door to you.
// Then the cake (the Groom, Dec 27): their worship of it twinkles and builds up, and it becomes an angel. It flares, asks you to save it, and gives you its magic: you're all lifted up in
// surprise, and bursts of light turn each of you into armour, with a rifle (rifles.js). Five minutes, and it falls out of the sky (decks.js CLOCK).
// Then you're in that room (anteroom.js). level3.js NEAR has when, and who says what. The camera, what's in the room, and what the angel looks like are Claude's, NOT approved
import * as THREE from 'three';
import { castModel } from './cast.js';
import { chant } from './chant.js';
import { CHANT, NEAR } from './level3.js';
import { levelSong } from './levelsong.js';
import { Bits } from './office.js';
import { CAKE, DECK, HOME, LAB, fly } from './opening.js';
import { Bay } from './rocketbay.js';
import { leaf } from './rounddoors.js';
import { suitUp } from './spacesuit.js';
import { armour } from './ascend.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;

// The last length of the station before the module: the room's in there, and this is the hole for the window (x: out through the side of it)
const R = { x: -1.5, y0: -3.55, y1: -1.7, z0: -63.7, z1: -55.8 };
const W = { x: 2.62, y0: -3.38, y1: -2.36, z0: -62.2, z1: -57 };
const YOU = 0.5; // how big you are, on it (opening.js SMALL)
// [s, where the camera is, what it's looking at]
const WAY = [
  [0, -4.4, 3.2, -14, 0, 1.4, -34], [2.6, -2, 4.6, -24, 0.4, 3, -50], [5.2, 7.6, 4.4, -41, 2, -0.6, -60], [NEAR.window, 8.6, -1.2, -56, 2, -2.8, -59.4],
  [9.4, 6.9, -2.5, -58.9, 2, -2.9, -59.6], [NEAR.along, 6.3, -2.6, -59.3, 2, -2.9, -59.8], [14.6, 11, -0.5, -60.4, 0.6, -1.7, -63.2], [16.4, 11.6, 0.1, -61.2, 0.4, -1.4, -64],
  // (back out, to the cake coming down to the window as it all builds up; round it, as it changes, and in close while it speaks; then through the window to you)
  [NEAR.glow, 13.5, 2.4, -55, 4, 1, -46], [20.5, 15, 1, -52, 9, 2.6, -60], [NEAR.rise, 15.8, 0.4, -55.5, 9, 3.2, -60], [NEAR.speak, 14.6, -0.6, -57.4, 9, 3.4, -60],
  [36, 13.2, -1.1, -58.6, 9, 3.4, -60], [41.5, 7.6, -2.2, -58.2, 2, -2.6, -59.8], [NEAR.lift, 6.8, -2.4, -58.9, 2, -2.6, -59.9], [NEAR.burst, 5.8, -2.5, -59.3, 1.8, -2.7, -60],
  [NEAR.armed, 4.7, -2.7, -59.8, 1.75, -2.85, -60.05], [NEAR.end, 4.3, -2.68, -59.95, 1.7, -2.88, -60.1],
];
const ANGEL = V(9, 3.3, -60); // (where it comes to, outside the window)
// (a soft round light, bright in the middle, with a ring at the edge of it: each burst that changes you)
let soft_ = null;
function halo() {
  const c = Object.assign(document.createElement('canvas'), { width: 128, height: 128 });
  const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [at, a] of [[0, 1], [0.18, 0.85], [0.45, 0.28], [0.72, 0.1], [0.82, 0.32], [0.88, 0.08], [1, 0]]) r.addColorStop(at, `rgba(255,255,255,${a})`);
  (g.fillStyle = r), g.fillRect(0, 0, 128, 128);
  for (let k = 0; k < 6; k++) { g.save(), g.translate(64, 64), g.rotate((k / 6) * Math.PI), (g.fillStyle = 'rgba(255,255,255,0.35)'), g.fillRect(-64, -1.5, 128, 3), g.restore(); } // (and rays)
  return new THREE.CanvasTexture(c);
}

export class Nearly {
  constructor(station) {
    Object.assign(this, { station, game: station.game, crew: [], own: [], on: false });
    this.root = new THREE.Group();
    this.root.visible = false;
    station.root.add(this.root);
    // --- The room you're all in ---
    const paint = this.keep(this.game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x1c2026 }));
    const [b, lit] = [new Bits(), new Bits()];
    const { x, y0, y1, z0, z1 } = R;
    b.box(x, 2.4, y0 - 0.06, y0, z0, z1, '#6a7078').box(x - 0.06, x, y0, y1, z0, z1, '#a9afb8').box(x, 2.4, y1, y1 + 0.06, z0, z1, '#8a9098');
    b.box(x, 2.4, y0, y1, z1, z1 + 0.06, '#a9afb8').box(x, 2.4, y0, y1, z0 - 0.06, z0, '#a9afb8');
    for (let z = z0 + 0.6; z < z1; z += 1.15) b.box(x, x + 0.05, y0, y1, z - 0.04, z + 0.04, '#5a616b');
    b.box(x + 0.1, x + 0.5, y0, y0 + 0.24, z0 + 1.2, z1 - 1.2, '#6b4a30'); // (the bench)
    lit.box(-0.2, 0.2, y1 - 0.03, y1, z0 + 1, z1 - 1, '#fff0cf');
    // the window: a heavy frame, two bars across it, and light all round the edge of it
    const f = 0.13;
    b.box(W.x - 0.14, W.x + 0.14, W.y0 - f, W.y0, W.z0 - f, W.z1 + f, '#e8a81c').box(W.x - 0.14, W.x + 0.14, W.y1, W.y1 + f, W.z0 - f, W.z1 + f, '#e8a81c');
    for (const z of [W.z0 - f, W.z1]) b.box(W.x - 0.14, W.x + 0.14, W.y0, W.y1, z, z + f, '#e8a81c');
    for (const k of [1, 2]) { const z = mix(W.z0, W.z1, k / 3); b.box(W.x - 0.05, W.x + 0.06, W.y0, W.y1, z - 0.035, z + 0.035, '#59616a'); }
    this.root.add(b.mesh(paint), lit.mesh(this.keep(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }))));
    // and the door on, at the module's end of it
    const door = leaf(0.68, paint);
    door.position.set(0.6, y0 + 0.75, z0 + 0.1);
    this.root.add(door);
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(W.z1 - W.z0, W.y1 - W.y0).rotateY(Math.PI / 2), this.keep(new THREE.MeshBasicMaterial({ color: 0x9fd4e8, transparent: true, opacity: 0.07, depthWrite: false, fog: false })));
    pane.position.set(W.x + 0.02, (W.y0 + W.y1) / 2, (W.z0 + W.z1) / 2);
    this.root.add(pane);
    // (and the hull's cut away behind it: what's inside all of these at once isn't drawn)
    const H = HOME;
    const plane = (nx, ny, nz, at) => new THREE.Plane(V(nx, ny, nz), -at);
    this.hole = [plane(-1, 0, 0, -(H.x + 1)), plane(0, 1, 0, H.y + W.y1), plane(0, -1, 0, -(H.y + W.y0)), plane(0, 0, 1, H.z + W.z1), plane(0, 0, -1, -(H.z + W.z0))];
    this.angel_();
  }
  // What the cake becomes (the Groom, Dec 27: “transcends into an angelic being”): wings of light, a ring over it, rays, and a glare. And what goes up into it: their worship, a mote at a time
  angel_() {
    const add = (color) => this.keep(new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    const A = (this.angel = new THREE.Group());
    A.visible = false;
    this.wings = [];
    const feather = this.keep(new THREE.PlaneGeometry(1, 0.32).translate(0.5, 0, 0));
    for (const e of [-1, 1]) for (let k = 0; k < 6; k++) {
      const m = new THREE.Mesh(feather, add(0xfff1d0));
      m.userData = { e, k };
      this.wings.push(m), A.add(m);
    }
    this.ring = new THREE.Mesh(this.keep(new THREE.TorusGeometry(1.6, 0.09, 6, 40)), add(0xffe7a8));
    this.ring.rotation.x = Math.PI / 2;
    this.rays = Array.from({ length: 14 }, (_, n) => { const m = new THREE.Mesh(this.keep(new THREE.PlaneGeometry(0.22, 1).translate(0, 0.5, 0)), add(0xfff6e0)); m.userData.n = n; A.add(m); return m; });
    this.glare = new THREE.Mesh(this.keep(new THREE.CircleGeometry(1, 24)), add(0xffffff));
    A.add(this.ring, this.glare);
    this.root.add(A);
    // their worship, going up: motes that leave the deck and go into it
    const n = (this.motes = 360);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    this.twinkle = new THREE.Points(this.keep(g), this.keep(new THREE.PointsMaterial({ size: 0.28, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })));
    this.twinkle.frustumCulled = false;
    this.twinkle.visible = false;
    this.root.add(this.twinkle);
    // and the light that each of you comes out of, changed
    this.bursts = [];
  }
  // T: s into the scene. k: how much of an angel it is
  becoming(T, time) {
    const S = this.station;
    const build = soft((T - NEAR.glow) / (NEAR.rise - NEAR.glow));
    const k = soft((T - NEAR.rise) / 2.4);
    const flare = Math.exp(-2.2 * Math.max(0, T - NEAR.rise - 2)) * (T > NEAR.rise + 2 ? 1 : soft((T - NEAR.rise) / 2));
    // (down out of the sky to the window, as it all builds up; and still, once it's an angel)
    if (T > NEAR.glow) {
      const from = (this.from ??= S.cake.position.clone());
      S.cake.position.lerpVectors(from, ANGEL, soft((T - NEAR.glow) / 5));
      S.cake.position.y += 0.15 * Math.sin(time * 1.3);
      S.cake.rotation.set(0.1 * (1 - k), 0.6 + T * 0.4 * (1 - 0.7 * k), 0.12 * Math.sin(T * 0.9) * (1 - k));
      S.halo.position.copy(S.cake.position), S.halo.scale.setScalar(10 + 22 * build + 30 * flare), S.halo.material.color.setScalar(0.34 + 0.5 * build + 0.6 * flare);
    } else this.from = null;
    const A = this.angel;
    A.visible = k > 0;
    this.twinkle.visible = build > 0 && T < NEAR.speak + 4;
    const C = S.cake.position;
    if (this.twinkle.visible) {
      const P = this.twinkle.geometry.attributes.position;
      const Q = this.twinkle.geometry.attributes.color;
      for (let i = 0; i < this.motes; i++) {
        // (more of them, and faster, the longer it goes on)
        const life = 2.6 - 1.2 * build;
        const u = ((time / life + some(i, 3)) % 1);
        const on = some(i, 4) < 0.15 + 0.85 * build ? 1 : 0;
        const [x, z] = [(some(i, 5) - 0.5) * DECK.w * 1.6, mix(DECK.z0, DECK.z1, some(i, 6))];
        const swirl = (1 - u) * 1.4;
        P.setXYZ(i, mix(x, C.x, u * u) + Math.sin(u * 9 + i) * swirl, mix(0.3, C.y, u) + Math.sin(u * 3.14) * 3, mix(z, C.z, u * u) + Math.cos(u * 9 + i) * swirl);
        const tw = on * (0.45 + 0.55 * Math.max(0, Math.sin(time * 17 + i * 1.7))) * Math.min(1, u * 5) * (1 - u * 0.4);
        Q.setXYZ(i, mix(0.45, 1, u) * tw, mix(0.85, 0.92, u) * tw, mix(1, 0.6, u) * tw);
      }
      P.needsUpdate = Q.needsUpdate = true;
    }
    if (!A.visible) return k;
    A.position.copy(C);
    const cam = this.game.camera;
    // wings, opening out from behind it; and slowly beating
    for (const m of this.wings) {
      const { e, k: n } = m.userData;
      const open = k * (0.6 + 0.4 * soft((T - NEAR.rise - 1.5) / 1.5));
      m.position.set(0, 0.6 - n * 0.05, -0.6);
      m.rotation.set(0, e < 0 ? Math.PI : 0, (0.95 - n * 0.32) * open + 0.08 * Math.sin(time * 1.6 + n) * open);
      m.scale.set((2.6 + n * 0.55) * open * 2.2, 1 + 0.5 * open, 1);
      m.material.opacity = (0.55 - n * 0.05) * k * (0.85 + 0.15 * Math.sin(time * 4 + n));
    }
    this.ring.position.set(0, 3.2, 0), this.ring.scale.setScalar(0.6 + 0.6 * k), (this.ring.material.opacity = 0.9 * k), (this.ring.rotation.z = time * 0.6);
    for (const m of this.rays) {
      const { n } = m.userData;
      m.quaternion.copy(cam.quaternion).multiply(_q.setFromAxisAngle(_z, (n / this.rays.length) * 6.2832 + time * 0.15));
      m.scale.set(1, (5 + 4 * some(n, 7) + 3 * Math.sin(time * 1.3 + n)) * k * (1 + 1.5 * flare), 1);
      m.material.opacity = (0.16 + 0.12 * Math.sin(time * 2 + n)) * k + 0.4 * flare;
    }
    this.glare.quaternion.copy(cam.quaternion), this.glare.scale.setScalar(2.4 + 9 * flare), (this.glare.material.opacity = 0.35 * k + 0.85 * flare);
    // (and it brightens as it speaks)
    const says = T > NEAR.speak && T < NEAR.lift + 2 ? 0.12 * Math.max(0, Math.sin(time * 7)) : 0;
    this.glare.material.opacity += says;
    return k;
  }
  keep(o) {
    this.own.push(o);
    return o;
  }

  // Everybody, in there (as airlock.js does it), with Jamal nearest the door
  board() {
    const all = Object.values(this.game.net?.roster?.() ?? {}).slice(0, 16);
    all.sort((a, b) => (b?.char === 'groom') - (a?.char === 'groom'));
    all.forEach((info, n) => {
      const a = castModel(info?.char) ?? castModel('groom');
      if (!a) return;
      const f = this.game.crewFigure(a);
      f.bones = new Map(), (f.was = new Map()), (f.n = n), (f.jamal = info?.char === 'groom');
      f.root.traverse((o) => ((o.userData.shared = true), o.isBone ? f.bones.set(o.name.replace(/\W/g, ''), o) : o.name === 'Rage' && (o.visible = false)));
      // (two rows of them, as many as there are, and the ones behind in the gaps)
      const row = n >> 3;
      const wide = Math.min(8, all.length - row * 8);
      const gap = Math.min(0.72, 4.6 / Math.max(1, wide));
      f.at = [1.75 - 0.75 * row + 0.12 * (some(n, 6) - 0.5), -60.05 + ((n % 8) - (wide - 1) / 2) * gap + 0.3 * row];
      f.root.position.set(f.at[0], R.y0, f.at[1]), f.root.scale.setScalar(YOU);
      f.update(0.01);
      f.suit = suitUp(f, this.game, info?.char);
      this.root.add(f.root), this.crew.push(f);
    });
  }
  burst() {
    const b = new THREE.Mesh(this.keep(new THREE.PlaneGeometry(2.4, 2.4)), this.keep(new THREE.MeshBasicMaterial({ color: 0xfff4d6, map: (soft_ ??= halo()), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })));
    b.visible = false;
    this.root.add(b), this.bursts.push(b);
    return b;
  }
  // Clear of it, with everything as it was
  leave() {
    if (!this.on) return;
    (this.on = false), (this.T = undefined);
    this.root.visible = this.station.root.visible = this.station.cover.visible = false;
    this.cut(null);
    for (const f of this.crew) f.root.removeFromParent(), f.dispose();
    this.crew = [];
    for (const b of this.bursts) b.removeFromParent();
    this.bursts = [];
    this.angel.visible = this.twinkle.visible = false;
    this.from = null;
    this.wake = 0.7; // (up out of black, into the room)
  }
  cut(planes) {
    const { hull } = this.station;
    this.game.renderer.localClippingEnabled = true;
    (hull.clippingPlanes = planes), (hull.clipIntersection = Boolean(planes)), (hull.needsUpdate = true);
  }

  update(d, dt, time) {
    if (d.st !== 'nearly') return this.leave();
    const S = this.station;
    if (!this.on) (this.on = true), S.lend(), this.cut(this.hole), this.board();
    const T = (this.T = this.T === undefined || Math.abs(this.T + dt - d.t) > 0.35 ? d.t : this.T + dt);
    S.T = T; // (what the opening's own parts go by)
    S.root.visible = this.root.visible = true;
    for (const o of [S.ship, S.inside, S.dawn, S.fresh, S.panel, S.wisp, S.sparks, S.burning, S.streaks, S.crumbs]) o.visible = false;
    for (const o of [S.space, S.station, S.devoted.root, S.cake, S.halo]) o.visible = true;
    for (const o of [...S.last, ...S.franks]) o.root.visible = false;
    S.devoted.blaze.value = S.devoted.first.value = 1;
    // what they've scratched, in time with them
    const beat = (((T - CHANT.from) / (CHANT.beat / 2)) % 1 + 1) % 1;
    const throb = 0.55 + 0.45 * Math.exp(-3.2 * beat);
    S.hot.color.setScalar(throb * 1.15), S.great.material.color.setScalar(throb * 1.3), S.circle.material.color.setScalar(throb * 0.95), S.haze.color.set(0x2a86b0).multiplyScalar(throb);
    for (const m of S.risen) {
      const { n } = m.userData;
      const k = (time * 0.22 + n / 3) % 1;
      m.position.set(0.12 * Math.sin(time * 0.8 + n), 0.15 + k * 2.2, -k * 0.04 * DECK.mid + 0.1 * Math.cos(time * 0.7 + n)), m.scale.set(1 + 0.05 * k, 1, 1 + 0.04 * k);
      m.material.color.set(0x2f96c4).multiplyScalar(throb * (1 - k) * Math.min(1, k * 6) * 0.75);
    }
    // the light on the module: brighter, once it's what you're looking at
    const found = soft((T - NEAR.along - 0.8) / 1);
    S.beacon.quaternion.copy(this.game.camera.quaternion), S.beacon.scale.setScalar((2.5 + 3 * found) * (1 + 0.4 * found * Math.max(0, Math.sin(time * 3.2)) ** 3));
    // the cake, over all of them, and on ahead of you to the far end
    S.over(clamp(T / 7), -24, -120, 9, 15), S.cake.scale.setScalar(CAKE / 0.6);
    this.k = this.becoming(T, time);
    S.worship(T, soft((T - 1) / 1.5) * (1 - soft((T - NEAR.glow) / 2)) + soft((T - NEAR.glow) / 2) * 0.85);
    S.lords_(T, time, 'nearly'), S.hunt(0, time, false);
    S.earth(46, 0.3, 0, 0.66, [0, 0, DECK.mid]);
    this.people(T, dt, time);
    const loud = mix(0.5, 0.1, soft((T - 4) / 3)) * (1 - soft((T - NEAR.end + 1) / 0.8));
    chant(this.game.sound, loud, 500 + 3500 * loud, T - CHANT.from);
    levelSong(this.game.sound, 1000 + time, false, false); // (the level's song goes on)
  }
  // Out of the window; arms up, when she says so; and then round, to what's next door. But for Jamal, who's looking at the door already
  people(T, dt, time) {
    for (const f of this.crew) {
      for (const [b, q] of f.was) b.quaternion.copy(q);
      f.was.clear();
      f.update(dt);
      const round = soft((T - NEAR.along - 0.2 - 0.5 * some(f.n, 3)) / 0.6);
      f.root.rotation.set(0, !f.jamal ? mix(Math.PI / 2 + 0.5 * (some(f.n, 5) - 0.5), 2.7, round) : 2.35, 0);
      f.root.updateMatrixWorld(true);
      const up = !f.jamal ? soft((T - NEAR.window - 0.3 - 0.9 * some(f.n, 7)) / 0.3) * (1 - soft((T - NEAR.along + 0.6 - 0.8 * some(f.n, 8)) / 0.4)) : 0;
      if (up > 0) for (const [name, s] of [['L', 1], ['R', -1]]) if (s > 0 || f.n % 3) Bay.prototype.turn.call(this, f, 'UpperArm' + name, -2.6 * up, s * (0.3 + 0.16 * Math.sin(time * 9 + f.n * 2)) * up);
      // (everybody round to the window, once it's out there; and then up off the floor, every one of you, arms out in surprise)
      const look = soft((T - NEAR.glow - 1 - 0.6 * some(f.n, 9)) / 0.8);
      if (look > 0) f.root.rotation.y = mix(f.root.rotation.y, Math.PI / 2, look);
      const lift = soft((T - NEAR.lift - 0.4 * some(f.n, 10)) / 1.6);
      f.root.position.y = R.y0 + lift * (0.32 + 0.03 * Math.sin(time * 2 + f.n));
      f.root.rotation.z = lift * 0.08 * Math.sin(time * 0.9 + f.n);
      if (lift > 0) for (const [name, s] of [['L', 1], ['R', -1]]) Bay.prototype.turn.call(this, f, 'UpperArm' + name, -1.1 * lift, s * 1.1 * lift);
      // the light that changes you: one at a time, and then you're in armour
      const at = NEAR.burst + 0.45 * (f.n % 8) + 0.1 * (f.n >> 3);
      const b = (f.burst ??= this.burst());
      const since = T - at;
      b.visible = since > -0.25 && since < 1.5;
      if (b.visible) {
        f.root.updateMatrixWorld(true);
        b.position.set(f.root.position.x, f.root.position.y + 0.45, f.root.position.z);
        b.quaternion.copy(this.game.camera.quaternion);
        b.scale.setScalar(0.15 + 1.1 * soft((since + 0.25) / 0.35) * (1 - 0.6 * soft((since - 0.3) / 1.1)));
        b.material.opacity = since < 0 ? 0.5 : 1 - soft(since / 1.5);
      }
      armour(f.suit, since / 1.3, time); // (from the feet up, over a second and a bit: battlesuit.js)
    }
  }

  // The camera, for game.js cutCamera: true while it's on
  film(d) {
    const { game, station: S } = this;
    const cam = game.camera;
    if (d?.st !== 'nearly' || !this.on) {
      if (!(this.wake > 0)) return false;
      // (straight into your own eyes: they're nowhere near where the camera was)
      if (this.wake === 0.7) game.cutT = game.cutOut = game.cutFrom = undefined;
      this.black(soft((this.wake -= this.last ? Math.max(0, game.time - this.last) : 0) / 0.6)), (this.last = game.time);
      if (this.wake <= 0) (this.wake = 0), (S.cover.visible = false);
      return false;
    }
    const { T } = this;
    this.last = game.time;
    game.hud.setCinematic(true);
    document.body.classList.add('filming');
    game.weapon.visible = false;
    for (const o of game.remote.values()) o.group.visible = false;
    cam.up.set(0, 1, 0);
    cam.position.copy(fly(WAY, T, 1)).add(HOME);
    const near = soft((T - 5) / 2.5);
    if (cam.aspect < 1.2) cam.position.x += 4.5 * near;
    cam.lookAt(fly(WAY, T, 4).add(HOME));
    const along = soft((T - NEAR.along) / 2.2);
    const C = S.cake.position;
    const holy = soft((T - NEAR.glow) / 4);
    S.light(0.24 + 0.3 * holy, [0xffc48a, 1.1, 50, 26, -30], [
      holy > 0 ? [0xfff0d0, 60 * holy + 40 * (this.k ?? 0), 34, ANGEL.x, ANGEL.y, ANGEL.z] : near < 0.5 ? [0x4fbdea, 170 * S.great.material.color.r, 30, 0, 2, DECK.mid] : [0xffe6bc, 9, 7, 0.9, -2, -59.6],
      near < 0.5 ? [0xffe2b0, 200, 40, C.x, C.y - 2.5, C.z] : [0xb060ff, 6 + 24 * along, 13, 3.6, 1.6, LAB + 6],
      [0xffe6bc, 5 * near, 5, 1.6, -1.9, -61.6],
      [0xdfe8ff, 34 * near, 18, 9, 3, -61],
    ]);
    const fov = mix(mix(60, 40, soft((T - 6) / 3)), 50, along);
    for (const m of S.space.children.slice(0, 2)) m.position.copy(cam.position).sub(HOME);
    S.space.children[0].material.color.set(0x04050c);
    S.globe.visible = S.rim.visible = true;
    S.horizon(cam);
    // (a phone held upright: further back, or you wouldn't all be in it)
    const wide = cam.aspect < 1.2 ? Math.min(96, fov * mix(1.4, 1.9, near)) : fov;
    if (Math.abs(cam.fov - wide) > 0.05) (cam.fov = wide), cam.updateProjectionMatrix();
    this.black(Math.max(1 - soft(T / 0.9), soft((T - NEAR.end + 0.5) / 0.4)));
    game.filmed = true;
    game.cutT = T, (game.cutOut = undefined);
    game.cutPos = cam.position.clone(), (game.cutQuat = cam.quaternion.clone());
    return true;
  }
  black(k) {
    const { cover } = this.station;
    const cam = this.game.camera;
    cover.visible = k > 0.005, cover.material.color.set(0x000000), (cover.material.opacity = k);
    cover.position.copy(cam.position).add(V(0, 0, -0.3).applyQuaternion(cam.quaternion)), cover.quaternion.copy(cam.quaternion);
  }

  dispose() {
    this.leave();
    for (const o of this.own) o.dispose();
  }
}

const _q = new THREE.Quaternion();
const _z = V(0, 0, 1);
