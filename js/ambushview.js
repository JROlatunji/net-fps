// How you get from the jumps to being able to shoot, drawn and filmed (ambush.js has when, what's said and what's heard). It's all on the last fight's own three tiers (tiersview.js), with nothing moved, so what you're
// looking at is where you're about to be; the first shot's the opening's own cake (opening.js low). Everything's worked out from T alone, so a TV and a phone see the same.
// What happens is the Groom's (Dec 28). How it looks is Claude's, NOT approved.
import * as THREE from 'three';
import { A, FRONT, SONG } from './ambush.js';
import { castModel } from './cast.js';
import { C, Changing } from './changing.js';
import { chant } from './chant.js';
import { Devoted } from './devoted.js';
import { CakeRings, fineMark, tipOf } from './finemark.js';
import { picture } from './lab.js';
import { CHANT } from './level3.js';
import { fightSong, levelSong } from './levelsong.js';
import { Swarm } from './leapsswarm.js';
import { HOME, fly } from './opening.js';
import { Bay } from './rocketbay.js';
import { suitUp } from './spacesuit.js';
import { BLOCKS, COLUMNS, CRATES, FLIGHTS, ORGANS, ROOFS, TABLE, TIERS, TUNNEL, WALKS, Z, floorAt } from './tiers.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const SHOTS = ['burn', 'shut', 'doors', 'look', 'all', 'rush', 'hit', 'mark', 'change', 'glow', 'near', 'turn', 'lift'];
const GOLD = 0xffd98a;
const WIDE = [0.74, 0.56]; // m: how big it is on you, the hotdog and the cake
const DOOR = Z(0); // the doors out on to the bottom tier
const [FX, FZ] = FRONT;
const SPLIT = [2.6, 4.7, 7]; // s into what it does to you: on to an arm; the face; and all of you
const RUNNERS = 120; // how many of them get to you
// Where the cake is, and how big. (As big as she looks when the fight starts, tiersview.js fall; but nearer and smaller, so that the light behind her isn't further off than the game draws: 400 m)
// She's to the left of the sun all through this, and goes slowly across it, left to right (the Groom, Dec 28), and on past it, so that by the time you're fighting she's over on the right, where that has her.
// SUN: which way it is (leapslook.js LOOK side: it's in the sky, so it's the same from anywhere); OVER: where she is when she's right in front of it; seat: where the camera has to be for that, m off her
const BIG = 49;
const SUN = V(-0.35, 0.12, -1).normalize();
const LEFT = (() => { const [a, e] = [0.58, 0.24]; return V(-Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)).multiplyScalar(313).add(V(FX, 1.5, FZ)); })();
const ACROSS = (() => { const g = LEFT.clone().sub(V(FX, 1.5, FZ)).normalize(); return SUN.clone().addScaledVector(g, -SUN.dot(g)).normalize(); })();
const OVER = LEFT.clone().addScaledVector(ACROSS, 70);
const HERS = 4.1; // s from the song starting till she's said the second half of it
const HEART = 4; // m up her, that it's behind
const seat = (off) => OVER.clone().setY(OVER.y + HEART).addScaledVector(SUN, -off);
const FAR = [94, 64]; // m from her, when it happens, and at the end
const DRIFT = 2.6; // m/s: she never stops
const cakeAt = (T) => { const from = A.glow - 2; const u = clamp((T - from) / (A.eclipse - from)); return OVER.clone().addScaledVector(ACROSS, -70 * (1 - u) ** 1.3 + DRIFT * (Math.max(T, from) - A.eclipse)); };
const ONE = [0.7, Z(14.2)]; // the one you see look round

// Everybody who's worshipping: in rows, all over all three tiers, with their backs to you. The Aisle's kept clear, and so is where you'll be
const SEA = [];
let nth = 0;
for (const [x0, x1, z0, z1, y] of TIERS) for (let z = Math.max(12.4, z0 + 1); z < z1 - 1.2; z += 2.7) for (let x = x0 + 1.2; x < x1 - 1; x += 2.7) {
  const id = nth++;
  const [px, pz] = [x + 0.9 * (some(id, 3) - 0.5), z + 0.8 * (some(id, 4) - 0.5)];
  if ([...CRATES, ...BLOCKS, ...COLUMNS, ...ROOFS, ...ORGANS, TABLE, [TUNNEL.x0, TUNNEL.x1, TUNNEL.down, TUNNEL.up], ...WALKS].some(([a, b, c, d]) => px > a - 0.6 && px < b + 0.6 && pz > c - 0.6 && pz < d + 0.6)) continue;
  if (FLIGHTS.some(([a, b, n]) => px > a - 0.4 && px < b + 0.4 && pz > TIERS[n][3] - 5.6 && pz < TIERS[n][3] + 0.6)) continue;
  if ((Math.abs(px) < 1.5 && pz < TIERS[2][2]) || some(id, 5) < 0.12) continue;
  if (Math.hypot(px - ONE[0], Z(pz) - ONE[1]) < 2) continue;
  SEA.push({ id: some(id, 9), n: id, x: px, y, z: Z(pz), yaw: Math.PI + 0.3 * (some(id, 6) - 0.5), tilt: 0, size: 0.94 + 0.14 * some(id, 7), look: new THREE.Quaternion(), bow: 0, reach: 0 });
}
SEA.push({ id: 0.61, n: 999, x: ONE[0], y: 0, z: ONE[1], yaw: Math.PI, tilt: 0, size: 1, look: new THREE.Quaternion(), bow: 0, reach: 0 });
for (const o of SEA) o.off /* (m from where you'll be. Not `far`: devoted.js uses that) */ = Math.hypot(o.x - FX, o.z - FZ);
SEA.sort((a, b) => a.off - b.off);
SEA.forEach((o, k) => {
  o.k = k;
  if (k >= RUNNERS) return;
  // (off it goes, the nearest first; and where it ends up, in a crowd all round all of you)
  o.go = A.rush + 0.25 * some(k, 11) + 0.012 * o.off;
  o.there = Math.max(A.hit + (k < 10 ? 0.02 * k : 0.15 + 1.5 * (k / RUNNERS) + 0.3 * some(k, 12)), o.go + o.off / 17);
  o.a = some(k, 13) * 6.2832;
  o.out = 0.35 + 3.4 * some(k, 14) ** 1.3;
});

export class Ambush {
  constructor(station) {
    Object.assign(this, { station, game: station.game, view: station.decks, own: [], crew: [], on: false });
    const { game, view } = this;
    this.root = new THREE.Group();
    this.root.visible = false;
    game.scene.add(this.root);
    const { L } = view;
    this.sea = new Devoted(game, SEA.length + 24);
    this.swarm = new Swarm(game, L.cult, RUNNERS + 4, { uniforms: L.air_, glsl: L.airGlsl });
    this.root.add(this.sea.root, this.swarm.root);
    const add_ = (o) => this.keep(new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, ...o }));
    this.warm = view.tiers.hot.map((l) => l.c.clone());
    // (what she's made of, and the sky: they go dark as she goes over the sun)
    this.icing = [];
    view.tiers.cake?.traverse((o) => { for (const m of o.isMesh ? [o.material].flat() : []) if (!this.icing.some((q) => q.m === m)) this.icing.push({ m, c: m.color?.clone(), e: m.emissive?.clone() }); });
    // (and what makes her glow: herself again, all light, right over the top of her; and round the edge of her)
    this.aura = !view.tiers.cake ? [] : [0, 1, 2].map((n) => {
      const m = add_({ color: n ? 0xffd27a : 0xffe2a0, side: n ? THREE.BackSide : THREE.FrontSide, ...(n ? {} : { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 }) });
      game.ps1.patch(m);
      const o = view.tiers.cake.clone(true);
      o.traverse((q) => { q.visible = true, (q.userData = { shared: true, moves: true }); if (q.isMesh) (q.material = Array.isArray(q.material) ? q.material.map(() => m) : m), (q.renderOrder = 6 + n); });
      (o.visible = false), this.root.add(o);
      return Object.assign(o, { glow: m });
    });
    this.night = ['low', 'mid', 'high'].map((k) => L.uni[k]?.value).filter(Boolean).map((v) => ({ v, c: v.clone() }));
    // the doors, in two
    const hull = new THREE.Color(L.look.hull);
    const tone = (k) => [hull.r * k, hull.g * k, hull.b * k, 0];
    this.leaves = [-1, 1].map((e) => {
      const box = (x0, x1, y0, y1, d, k) => [new THREE.Matrix4().compose(V(e * (x0 + x1) / 2, (y0 + y1) / 2, 0), new THREE.Quaternion(), V(x1 - x0, y1 - y0, d)), tone(k)];
      const m = view.meshOf([box(0.03, 2.2, 0, 3.4, 0.26, 0.95), box(0.03, 0.2, 0, 3.4, 0.36, 1.7), box(0.4, 1.9, 0.35, 1.45, 0.34, 0.5), box(0.4, 1.9, 1.95, 3.05, 0.34, 0.5), box(0.2, 2.2, 1.6, 1.8, 0.4, 1.4)]);
      m.removeFromParent(), this.root.add(m);
      return m;
    });
    // the cakes that go round you, once she's saved you (finemark.js)
    this.rings = new CakeRings(game, this.root);
    // the light that puts a stop to it: a ring of it, out over everything; and up through all of you
    const add = (o) => this.keep(new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide, ...o }));
    this.wave = new THREE.Mesh(this.keep(new THREE.CylinderGeometry(1, 1, 1, 40, 1, true).translate(0, 0.5, 0)), add({ color: GOLD, map: this.keep(fade()) }));
    this.wave.renderOrder = 7;
    const [shaft, beam] = [this.keep(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0)), this.keep(ray())];
    this.shafts = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(shaft, add({ color: GOLD, map: beam })); (m.visible = false), this.root.add(m); return m; });
    this.glare = [0, 1].map(() => view.sprite(GOLD, 6));
    // (a scratch of light, wherever one of them's at it)
    this.sparks = new THREE.InstancedMesh(this.keep(new THREE.PlaneGeometry(0.05, 0.05)), add({ color: 0x9fe6ff }), 160);
    this.sparks.frustumCulled = false;
    this.root.add(this.wave, this.sparks);
  }
  keep(o) {
    this.own.push(o);
    return o;
  }

  // Everybody, in their suits, with Jamal in front in the middle
  board() {
    const all = Object.values(this.game.net?.roster?.() ?? {}).slice(0, 16);
    if (!all.length) all.push({ char: 'groom' });
    all.sort((a, b) => (b?.char === 'groom') - (a?.char === 'groom'));
    all.forEach((info, n) => {
      const a = castModel(info?.char) ?? castModel('groom');
      if (!a) return;
      const f = this.game.crewFigure(a);
      Object.assign(f, { bones: new Map(), was: new Map(), n });
      f.root.traverse((o) => ((o.userData.shared = true), o.isBone ? f.bones.set(o.name.replace(/\W/g, ''), o) : o.name === 'Rage' && (o.visible = false)));
      f.update(0.01), f.root.updateMatrixWorld(true);
      const y = (b) => (f.bones.get(b) ? V().setFromMatrixPosition(f.bones.get(b).matrixWorld).y : 0);
      const chest = mix(y('Spine'), y('UpperArmL'), 0.3) || 1.1;
      f.tall = (y('Head') || 1.5) / 1.5;
      f.suit = suitUp(f, this.game, info?.char);
      // (what's on them: one, and then the other, in the same place)
      const bone = f.bones.get('Chest') ?? f.bones.get('Spine');
      f.marks = ['hotdog', 'cake'].map((what, n) => {
        const m = fineMark(this.game, what, WIDE[n] * f.tall);
        m.position.set(0, chest, 0.25 * f.tall), (m.renderOrder = 4), (m.visible = false), f.root.add(m);
        f.root.updateMatrixWorld(true), bone?.attach(m);
        m.userData.at = m.position.clone(), (m.userData.size = m.scale.clone()), (m.userData.out = V(0, 0, 1).applyQuaternion(m.quaternion).multiply(m.scale));
        return m;
      });
      f.changing = f.suit && bone ? new Changing(this.game, f, f.suit, this.root, n) : null;
      // (in the way out, in threes; and then across, up to six of them, with the rest behind)
      const row = Math.floor((n + 1) / 3);
      f.from = n ? [[-1.15, 0, 1.15][(n + 1) % 3] * (row % 2 ? 1 : 0.94), DOOR + 2.7 + 1.05 * row] : [0, DOOR + 2.5];
      const line = Math.floor(n / 6);
      const of = Math.min(6, all.length - line * 6);
      const j = n % 6;
      const slot = j % 2 ? (j + 1) / 2 : -j / 2; // (0, 1, -1, 2, -2, 3)
      f.to = [FX + (slot - (of % 2 ? 0 : 0.5)) * 1.75 + (line % 2 ? 0.6 : 0), FZ + 2.35 * line + 0.35 * (some(n, 21) - 0.5)];
      this.root.add(f.root), this.crew.push(f);
    });
    const xs = this.crew.map((f) => f.to[0]);
    const zs = this.crew.map((f) => f.to[1]);
    this.lie = { x: (Math.min(...xs) + Math.max(...xs)) / 2, z: (Math.min(...zs) + Math.max(...zs)) / 2 + 0.75, w: (Math.max(...xs) - Math.min(...xs)) / 2 + 0.8, d: (Math.max(...zs) - Math.min(...zs)) / 2 + 1.1 };
  }
  leave() {
    if (!this.on) return;
    (this.on = false), (this.T = undefined), (this.root.visible = false);
    const S = this.station;
    S.root.visible = S.cover.visible = false;
    S.dawn.visible = S.rays.visible = false;
    for (const o of [...this.glare, ...this.aura]) o.visible = false;
    for (const f of this.view.tiers?.flames ?? []) f.visible = false;
    // (and the fight has back what it lent)
    for (const o of [this.view.swarm.root, this.view.pray.root, this.view.points.root]) o.visible = true;
    this.view.tiers.hot.forEach((l, n) => l.c.copy(this.warm[n]));
    this.shade(0);
    for (const f of this.crew) { f.changing?.dispose(); for (const m of f.marks) m.geometry.dispose(), m.material.dispose(); f.root.removeFromParent(), f.dispose(); }
    this.rings.hide();
    this.crew = [];
    this.pad(0);
    this.view.borrow(false);
  }

  update(d, dt, time) {
    if (d.st !== 'ambush') return this.leave();
    const { station: S, view, game } = this;
    if (!this.on) (this.on = true), S.lend(), this.board();
    const T = (this.T = this.T === undefined || Math.abs(this.T + dt - d.t) > 0.35 ? d.t : this.T + dt);
    this.shot = SHOTS.findLast((s) => T >= A[s]) ?? 'burn';
    this.s = T - A[this.shot];
    S.T = T;
    // the opening's own: only its cake, for the first of it; and its lights, all through
    const burn = this.shot === 'burn';
    S.root.visible = true;
    for (const o of [S.ship, S.inside, S.dawn, S.fresh, S.panel, S.wisp, S.sparks, S.station, S.devoted.root]) o.visible = false;
    for (const o of [S.space, S.cake, S.burning, S.halo, S.streaks, S.crumbs, S.globe, S.rim]) o.visible = burn;
    for (const o of [...S.last, ...S.franks]) o.root.visible = false; // (nobody's one of those yet)
    view.borrow(true), (view.root.visible = this.root.visible = !burn), (view.el.hidden = true);
    if (burn) this.shade(0), S.cake.scale.setScalar(3.4 / 0.6), S.low(this.s + 2, time);
    else {
      this.place(T, dt, time);
      this.people(T, dt, time);
      this.cult(T, time);
      this.shine(T, time);
      view.shineOn(this.eye ?? game.camera.position, time);
    }
    // the chant, till they've seen you. And the music, till then
    const loud = T < A.look ? mix(0.12, 0.8, soft((T - A.shut) / (A.bang - A.shut + 1.5))) * (burn ? 0 : 1) : 0;
    chant(game.sound, loud, T < A.bang ? 700 : 9000, T - CHANT.from);
    if (T < A.eclipse) levelSong(game.sound, 1000 + time, false, T > A.look);
    // and the fight's, from the top, as you see what's on you (it's there and waiting by then: game.js updateEars). She's talking as it does: so it's under her, but not far, and up as she's done
    if (T >= SONG) { if (!this.sung) (this.sung = true), this.ease(SONG + 0.1 + HERS - T); fightSong(game.sound, T - SONG); }
    else this.sung = false;
    this.pad(T > A.near + 2 ? (0.05 + 0.05 * this.bloom(T)) * (0.25 * soft((T - A.near - 2) / 3) + 0.75 * soft((T - A.eclipse) / 0.8)) * (1 - soft((T - SONG + 0.4) / 0.8)) : 0);
  }

  // Where it all is: the tiers, as they are when the fight starts, with five minutes on the clock
  place(T, dt, time) {
    const { view } = this;
    const { L, tiers } = view;
    (L.clock.value = time), (L.cult.time.value = time);
    for (const c of ['earth', 'green', 'rim']) L.uni[c].value.set(L.look[c]);
    const eye = this.eye ?? V(FX, 3, FZ + 6);
    (L.far.visible = true), L.far.position.copy(eye), (L.globe.position.y = -2600 - eye.y), L.turnHome(dt);
    for (const o of [view.swarm.root, view.pray.root, view.points.root]) o.visible = false;
    for (const o of [...view.marks, ...view.gazes, ...view.hymns]) o.visible = false;
    for (const o of [...view.eyeLamps, ...view.hymnLamps, ...view.endLamps, view.pointLamp]) o.k = 0;
    tiers.update({ cl: 300, lg: 0 }, 'in', dt, time, () => true);
    // (and it's lit up violet, where you've got to get to)
    const call = soft((T - A.bang - 0.8) / 1.5) * (0.8 + 0.2 * Math.sin(time * 3.2));
    tiers.halo.scale.setScalar(5 + 13 * call), (tiers.lamp.k = 0.7 + 2.4 * call), (tiers.lamp.r = 14 + 12 * call);
    // it's on fire, up there
    const calm = soft((T - A.eclipse + 0.8) / 1.2);
    const [x, y, z] = (this.C = cakeAt(T)).toArray();
    const size = BIG;
    if (tiers.cake) tiers.cake.position.set(x, y, z), tiers.cake.scale.setScalar(size);
    tiers.flames.forEach((s, i) => {
      const u = (time * 0.9 + some(i)) % 1;
      const a = i * 2.4 + time * 0.8;
      (s.visible = calm < 0.98), s.position.set(x + Math.sin(a) * 12, y - 7 + 16 * u, z + Math.cos(a) * 8 + 6), s.scale.set(12 + 4 * some(i), 21 + 7 * some(i, 2), 1);
      s.material.color.set(i % 2 ? 0xff4a10 : 0xffa030), (s.material.opacity = 0.75 * (1 - 0.8 * u) * (1 - calm));
    });
    // the doors: shut; and then they aren't
    const go = T - A.bang;
    const open = go < 0 ? 0 : Math.min(1, (go / 0.16) ** 2) - 0.1 * Math.exp(-go * 7) * Math.abs(Math.sin(go * 24)) * (go > 0.16 ? 1 : 0);
    this.leaves.forEach((m, n) => m.position.set((n ? 1 : -1) * 2.45 * open + (go < 0 ? 0.004 * Math.sin(time * 47 + n) : 0), 0, DOOR - 0.45));
    for (const o of view.doors) o.m.visible = false, (o.shut = false);
    if (go > 0 && !this.blown && go < 0.5) { this.blown = true; for (const e of [-1, 1]) view.burst(V(e * 2.1, 1.8, DOOR - 0.5), 0xffb458, 22, 5, 0.16); }
    if (go < 0) this.blown = false;
    for (const [i, o] of view.flying.entries()) {
      if (o.t > o.life) continue;
      (o.t += dt), (o.v.y -= 7 * dt), o.p.addScaledVector(o.v, dt);
      const s = o.t > o.life ? 0 : o.s * (1 - o.t / o.life);
      view.bits.setMatrixAt(i, _m.compose(o.p, _q.setFromEuler(_e.set(o.t * 9 + i, o.t * 7, i)), _s.set(s, s * 0.5, s * 1.6))), (view.bits.instanceMatrix.needsUpdate = true);
    }
  }

  // How far one of you's been knocked down (0 to 1), and how far they've been picked up again
  downed(f, T) {
    return soft((T - A.hit - 0.12 - 0.22 * some(f.n, 31)) / 0.42);
  }
  people(T, dt, time) {
    const { station: S } = this;
    const turn = (f, b, x, z) => Bay.prototype.turn.call(this, f, b, x, z);
    // (how bad it's got: in jerks. And the cake puts it right)
    const cured = soft((T - A.turn - 0.8) / 1.2);
    const bad = clamp((T - A.change) / 7) * (1 - cured);
    this.spots = [];
    this.crew.forEach((f, n) => {
      const w = (hz, p = 0) => Math.sin(time * hz + p + n * 2.3);
      for (const [b, q] of f.was) b.quaternion.copy(q);
      f.was.clear();
      // to the doors, and out of them, and as far as you get
      const start = A.bang + 0.12 + 0.05 * n;
      const stop = A.bang + 5.4;
      const k = clamp((T - start) / (stop - start));
      const along = k * k * (3 - 2 * k) * 0.45 + k * 0.55;
      const speed = T > start && k < 1 ? 5.4 * Math.min(1, (1 - k) * 5) : 0;
      const x = mix(f.from[0], f.to[0], soft((T - start - 0.9) / 2.6));
      const z = mix(f.from[1], f.to[1], along);
      const down = this.downed(f, T);
      const up = soft((T - A.lift - 0.1 * some(n, 32)) / 1.7);
      const thrown = Math.sin(Math.PI * clamp((T - A.hit - 0.12 - 0.22 * some(n, 31)) / 0.42)) * 0.5;
      f.locomote(speed, false), f.update(dt);
      const lying = down * (1 - up);
      f.root.position.set(x + 0.02 * bad * w(43), floorAt(x, z, 2) + 0.27 * lying + thrown + 1.15 * up + 0.05 * up * w(2), z + (down ? 0.75 * down - 0.75 * up : 0) - 0.8 * lying);
      f.root.rotation.set(-1.52 * lying - 0.22 * up, Math.PI + (n ? 0.22 * (some(n, 33) - 0.5) * 2 : 0) * lying, 0.05 * lying * w(1.7), 'YXZ');
      f.root.visible = true;
      f.root.updateMatrixWorld(true);
      // (at the doors, looking at them; back a step, once they've all turned round; on your back, fighting them off; and it gets into your arms and legs)
      const back = soft((T - A.all - 0.3 - 0.4 * some(n, 34)) / 0.5) * (1 - down);
      const fight = down * (1 - soft((T - A.mark - 0.5) / 0.6));
      const held = down * soft((T - A.mark - 0.5) / 0.6) * (1 - up);
      const snap = (a) => soft((T - A.change - a - 0.25 * some(n, 35)) / 0.08) * (1 - cured);
      for (const [e, s] of [['L', 1], ['R', -1]]) {
        const p = s > 0 ? 0 : 2.1;
        turn(f, 'UpperArm' + e, -1.5 * back - (1.7 + 0.5 * w(13, p)) * fight - 0.25 * held * (1 + 0.6 * w(23, p) * bad) - 0.3 * up, s * (0.35 * back + 0.5 * fight + (1.05 + 0.25 * w(19, p) * bad) * held + 1.05 * up));
        turn(f, 'Forearm' + e, -0.7 * back - 0.8 * fight - (s > 0 ? -1.7 * snap(C.limbs[0]) : 1.5 * snap(C.limbs[1])) * held, 0.3 * s * bad * w(17, p));
        turn(f, 'Thigh' + e, -(0.7 + 0.6 * w(11, p)) * fight - 0.2 * held * (1 + w(15, p) * bad) + 0.12 * up, s * (0.12 + 0.35 * (s > 0 ? snap(C.limbs[1]) : snap(C.limbs[2]))) * (held + fight));
        turn(f, 'Shin' + e, (0.8 + 0.5 * w(12, p)) * fight + (0.2 + 1.1 * (s > 0 ? snap(C.limbs[2]) : snap(C.limbs[0]))) * held + 0.3 * up, 0);
      }
      turn(f, 'Head', -0.15 * back + 0.35 * fight * w(9) - 0.5 * held * bad * (0.6 + 0.4 * w(27)) - 0.35 * up, 0.5 * fight * w(7, 1) + 0.55 * held * bad * w(21));
      turn(f, 'Spine', -0.28 * held * bad * (1 + 0.5 * w(16)) - 0.12 * up, 0);
      // the hotdog, a stroke at a time; and then it's a cake
      const [hot, cake] = f.marks;
      const from = A.mark + 0.3 + 0.35 * some(n, 36) * (n ? 1 : 0);
      const done = clamp((T - from) / 3.3);
      const late = 0.3 * some(n, 37) * (n ? 1 : 0);
      const gone = clamp((T - A.turn + 0.7 - late) / 0.5);
      const gold = clamp((T - A.turn + 0.3 - late) / 0.7);
      f.changing?.update(T - A.change, clamp((T - A.turn - 0.7 - late) / 1.6), time);
      for (const [k, m] of f.marks.entries()) {
        const { at, size, out } = m.userData;
        m.visible = k ? gold > 0 : done > 0 && gone < 1;
        m.position.copy(at).addScaledVector(out, f.changing?.fat ?? 0);
        m.scale.copy(size).multiplyScalar(1 + 0.05 * bad * w(11) * (k ? 0 : 1) + (k ? 0.35 * Math.exp(-(((T - SONG - 0.12 - late) / 0.12) ** 2)) : 0));
      }
      (hot.go = gone > 0 ? 1 - gone : done), (hot.hot = 1 + 0.5 * bad * (0.5 + 0.5 * w(9)) + 3 * soft(gone * 4));
      (cake.go = gold), (cake.hot = 1.1 + 2.2 * Math.exp(-3 * Math.abs(T - SONG - 0.12 - late)) + 0.7 * up);
      for (const m of f.marks) (m.material.uniforms.go.value = m.go), (m.material.uniforms.hot.value = m.hot);
      const line = done > 0 && done < 1 ? [hot, tipOf('hotdog', done), WIDE[0]] : gold > 0 && gold < 1 ? [cake, tipOf('cake', gold), WIDE[1]] : null;
      if (line && n < 8) { const [m, [a, b], wide] = line; m.updateWorldMatrix(true, false), this.spots.push(m.localToWorld(V(a * wide * f.tall, b * wide * f.tall, 0.02))); }
      f.claw = T < from + 3.4 && T > A.mark - 0.6 ? 1 : 0;
      const m = this.shafts[n];
      m.visible = up > 0, m.position.set(f.root.position.x, 0, f.root.position.z), m.rotation.y = Math.atan2(this.game.camera.position.x - m.position.x, this.game.camera.position.z - m.position.z), m.scale.set(1.5 + 0.8 * up, 14 * up, 1), (m.material.opacity = 0.75 * up);
    });
    // (and once you're up with her, bits of her that were on fire, going up slowly, in gold)
    const by = this.shot === 'near';
    this.sparks.material.color.set(by || T > A.turn ? 0xffd890 : 0x9fe6ff);
    if (by) for (let i = 0; i < 160; i++) {
      const [x, y, z] = this.C.toArray();
      const a = some(i, 41) * 6.283 + time * 0.05;
      const r = 18 + 26 * some(i, 42);
      const u = (some(i, 43) + time * 0.02) % 1;
      this.sparks.setMatrixAt(i, _m.compose(_v.set(x + Math.cos(a) * r, y - 34 + 70 * u, z + Math.sin(a) * r), this.game.camera.quaternion, _s.setScalar((4 + 9 * some(i, 44)) * Math.sin(Math.PI * u) * soft((T - A.eclipse) / 1.5) * (0.7 + 0.3 * Math.sin(time * 3 + i)))));
    }
    // sparks off the ends of their claws
    else for (let i = 0; i < 160; i++) {
      const at = this.spots[i % Math.max(1, this.spots.length)];
      const life = 0.25 + 0.3 * some(i, 41);
      const beat = time / life + some(i, 42);
      const t = beat % 1;
      const a = some(i + Math.floor(beat) * 7, 43) * 6.283;
      const v = (0.2 + 0.7 * some(i, 44)) * t;
      if (at) _v.set(at.x + Math.cos(a) * v, at.y + 0.9 * v * (1.4 - t), at.z + Math.sin(a) * v);
      this.sparks.setMatrixAt(i, _m.compose(_v, this.game.camera.quaternion, _s.setScalar(at ? (1 - t) * (0.5 + some(i, 45)) : 0)));
    }
    this.sparks.instanceMatrix.needsUpdate = true;
  }

  // All of them. On their knees, till one of them looks round; and the rest; and then they're on you, till they're thrown off
  cult(T, time) {
    const { swarm: W, lie } = this;
    const [list, eye] = [[], this.eye ?? V()];
    const pray = (o) => { const t = ((((Math.min(T, A.look) - CHANT.from) / CHANT.beat) % 2) + 2) % 2; const late = 0.12 * o.id; return soft((t - late) / 0.3) * (1 - soft((t - 1.05 - late) / 0.5)); };
    const wave = this.reach(T);
    W.begin();
    // (not through the camera, while you're looking down on it)
    const clear = this.shot === 'mark' || this.shot === 'change' || this.shot === 'glow' || this.shot === 'turn';
    const far = this.shot === 'change' && this.s > SPLIT[2];
    const space = this.shot === 'lift' ? 3.4 : this.shot === 'hit' ? 2.2 : this.shot === 'glow' ? 3 : far ? 2.6 : clear ? 1.7 : 0.75;
    for (const o of SEA) {
      if (o.k < RUNNERS && T > o.go) {
        const k = clamp((T - o.go) / (o.there - o.go));
        const wide = [lie.w + o.out + (clear ? 0.35 : 0), lie.d + o.out + (clear ? 0.5 : 0)];
        const swirl = o.a + 0.25 * Math.sin(time * 1.1 + o.id * 9);
        const [tx, tz] = [lie.x + Math.sin(swirl) * wide[0], lie.z + Math.cos(swirl) * wide[1]];
        // (from any side but over the top of you: round, and then in)
        let [x, z] = [mix(o.x, tx, k), mix(o.z, tz, k)];
        const gap = 0.45;
        let y = k < 1 ? (floorAt(x, z) + floorAt(x, z + gap) + floorAt(x, z - gap)) / 3 : floorAt(x, z, 1);
        const leap = clamp((k - 0.8) / 0.2);
        y += 1.1 * Math.sin(leap * Math.PI) * (0.5 + some(o.k, 15));
        const way = _u.set(k < 1 ? tx - o.x : lie.x - x, k < 1 ? 1.6 * Math.cos(leap * Math.PI) * (leap > 0 ? 1 : 0) : 0, k < 1 ? tz - o.z : lie.z - z).normalize();
        const mad = k >= 1 ? 1 - soft((T - A.mark - 0.6) / 1) : 0;
        _n.set(0.12 * Math.sin(time * 9 + o.k), 1, 0.12 * Math.sin(time * 8 + o.k * 2)).normalize();
        let size = 0.92 + 0.16 * some(o.k, 16);
        // (it's seen the light: down, and back. And then it's thrown, and there's nothing left of it by the time it lands)
        const cower = soft((T - A.eclipse - 0.6 - 0.5 * o.id) / 0.8);
        const r = Math.hypot(x - lie.x, z - lie.z);
        [x, z] = [x + ((x - lie.x) / r) * 1.1 * cower, z + ((z - lie.z) / r) * 1.1 * cower];
        const hit = wave - r;
        if (hit > 0) {
          const t = hit / 17;
          const stays = o.k % 9 === 0; // (but for a few: they're who you come to with)
          x += ((x - lie.x) / r) * (stays ? 3 * soft(t * 2) : 15 * t), (z += ((z - lie.z) / r) * (stays ? 3 * soft(t * 2) : 15 * t)), (y += stays ? 0.8 * Math.sin(Math.PI * clamp(t * 2)) : 6.5 * t - 3 * t * t);
          if (!stays) (size *= clamp(1 - t * 0.75)), _n.set(Math.sin(t * 7 + o.k), Math.cos(t * 7), Math.sin(t * 5)).normalize();
        }
        if (size < 0.03 || Math.hypot(x - eye.x, y + 0.8 - eye.y, z - eye.z) < space) continue;
        way.y -= 0.35 * cower;
        W.put(_v.set(x, Math.max(y, -3) + 0.05 + 0.12 * mad * Math.abs(Math.sin(time * 11 + o.k)), z), way.normalize(), _n, size, k < 1 ? 1 : 0.15 + 0.6 * mad, some(o.k, 5), true);
        continue;
      }
      // (it stops dead, wherever they'd got to; and round come their heads, the nearest first)
      const mine = o.n === 999;
      const at = A.all - 0.45 + 0.032 * o.off + 0.5 * o.id;
      const round = mine ? [0, 0.5, 0.95, 1.35, 1.7, 2].reduce((a, t) => a + soft((T - A.look - 0.5 - t) / 0.16), 0) / 6 : [0, 0.22, 0.4].reduce((a, t) => a + soft((T - at - t) / 0.1), 0) / 3;
      const light = soft((T - A.eclipse - 0.5 - 0.6 * o.id) / 0.9);
      const r = Math.hypot(o.x - lie.x, o.z - lie.z);
      const t = Math.max(0, wave - r) / 17;
      if (t > 1.2) continue;
      o.bow = mix(pray(o) * (mine ? 0 : 1), 0, round), (o.reach = mix(0.35, -0.35, round));
      if (light) (o.bow = light * 0.95), (o.reach = mix(o.reach, 0.2, light));
      // (its body's still facing the other way)
      const side = o.id < 0.5 ? 1 : -1;
      const want = Math.atan2(FX - o.x, FZ - o.z) - o.yaw;
      const by = Math.atan2(Math.sin(want), Math.cos(want));
      const go = (by * side < 0 && Math.abs(by) > 2.4 ? by + side * 6.2832 : by) * round * (1 - light);
      o.look.setFromEuler(_e.set(mix(mix(-0.15, 1.25, soft(o.bow * 1.2)), 0.06, round * (1 - light)), o.yaw + go, 0.22 * Math.sin(round * Math.PI), 'YXZ'));
      if (t) { const n = { ...o, x: o.x + ((o.x - lie.x) / r) * 15 * t, y: o.y + 6.5 * t - 3 * t * t, z: o.z + ((o.z - lie.z) / r) * 15 * t, size: o.size * clamp(1 - t * 0.85), tilt: t * 3 * side }; list.push(n); continue; }
      list.push(o);
    }
    W.end();
    // and whoever's doing the scratching: one to each of you, sat over you
    this.claws ??= this.crew.map((_, n) => ({ id: some(n, 61), look: new THREE.Quaternion(), tilt: 0 }));
    if (this.claws.length !== this.crew.length) this.claws = this.crew.map((_, n) => ({ id: some(n, 61), look: new THREE.Quaternion(), tilt: 0 }));
    this.crew.forEach((f, n) => {
      const come = soft((T - A.mark + 0.35 - 0.2 * some(n, 62)) / 0.45);
      const done = soft((T - A.change - 0.1 - 0.3 * some(n, 63)) / 0.5);
      const shove = soft((T - A.eclipse - 0.4) / 0.6);
      if (!come || shove >= 1) return;
      const e = n % 2 ? 1 : -1;
      const spot = this.spots[n];
      const o = this.claws[n];
      const busy = f.claw * (1 - done);
      Object.assign(o, { x: f.root.position.x + e * (0.98 + 1.5 * done + 0.8 * shove), y: -1.5 * (1 - come) - 0.5 * shove, z: f.root.position.z + 1.15 + (spot && n < 8 ? 0.5 * (spot.z - f.root.position.z - 1.15) : 0), yaw: (-e * Math.PI) / 2, size: 0.95 * (1 - shove), bow: 0.36 * busy + 0.9 * done + 0.03 * busy * Math.sin(time * 27 + n), reach: -0.5 * busy + 0.1 * Math.sin(time * 31 + n) * busy });
      o.look.setFromEuler(_e.set(0.75, o.yaw, 0.1 * Math.sin(time * 5 + n), 'YXZ'));
      list.push(o);
    });
    this.sea.blaze.value = 1 + 0.75 * soft((T - A.all) / 1.2) * (1 - soft((T - A.eclipse) / 0.8));
    this.sea.first.value = 1 + (this.shot === 'look' ? 0.5 * soft((this.s - 2.35) / 0.2) : 0);
    this.sea.draw(list, time, eye);
  }
  // Where you're looking from as she lights up, and what at
  look(him, s) {
    const u = soft(s / (A.near - A.glow));
    const eye = V(him.x - mix(0.7, 0.4, u), mix(0.62, 1, u), him.z + mix(3.5, 3, u));
    const to = cakeAt(this.T).sub(eye);
    const far = to.length();
    to.normalize(), (to.x += 0.2 * (1 - 0.5 * u)), (to.y -= 0.2 * (1 - 0.5 * u));
    return [eye, eye.clone().addScaledVector(to, far)];
  }
  // dim: how dark it is, 0 to 1; shine: and how bright she is, over the top of that
  shade(dim, shine = 0) {
    for (const { m, c, e } of this.icing) if (c) m.color.copy(c).multiplyScalar((1 - 0.988 * dim) * (1 + 4 * shine)), e && m.emissive.copy(e).multiplyScalar((1 - 0.988 * dim) * (1 + 4 * shine)).addScalar(0.9 * shine);
    for (const { v, c } of this.night) v.copy(c).multiplyScalar(1 - 0.82 * dim);
  }
  // How far she's got to being all there is to see: 0 to 1
  bloom(T) {
    return T < A.turn ? clamp((T - A.turn + 1.9) / 1.8) ** 1.5 : 0;
  }
  // How far out the light's got: m
  reach(T) {
    const t = T - A.lift - 0.55;
    return t > 0 ? 1.5 + 26 * t + 10 * t * t : -1;
  }

  // The cake, a long way off
  shine(T, time) {
    const { station: S, view } = this;
    const up = soft((T - A.eclipse) / 0.9);
    const [x, y, z] = this.C.toArray();
    const size = BIG;
    // (and then she's so bright there's nothing else)
    const white = this.bloom(T);
    const beat = 1 + 0.07 * Math.sin(time * 5.2) + 0.05 * Math.sin(time * 13);
    this.shade(soft((T - A.eclipse + 2.3) / 1.9) * (1 - up), 0.22 * up * beat + white);
    const more = up * (0.75 + 0.25 * soft((T - A.eclipse - 1) / 3)) * beat * (1 + 0.8 * white);
    S.dawn.visible = S.rays.visible = up > 0;
    const eye = this.eye ?? V();
    const { cake } = view.tiers;
    this.aura.forEach((o, n) => {
      o.visible = up > 0 && Boolean(cake);
      if (!o.visible) return;
      const out = [1, 1.05, 1.13][n];
      o.position.copy(cake.position).setY(cake.position.y - [0, 0.4, 1.1][n]), o.quaternion.copy(cake.quaternion), o.scale.copy(cake.scale).multiplyScalar(out);
      o.glow.opacity = Math.min(1, up * [0.34, 0.75, 0.34][n] * beat * (0.7 + 0.3 * soft((T - A.eclipse) / 5)) + white * [1, 0.6, 0.6][n]);
    });
    // (straight behind her)
    const heart = this.C.clone().setY(y + HEART);
    const past = heart.clone().sub(eye).normalize();
    S.dawn.position.copy(heart).addScaledVector(past, 26).sub(HOME), S.dawn.lookAt(eye);
    S.dawn.scale.setScalar(Math.max(0.01, 1.45 * more)), (S.rays.rotation.z = time * 0.09);
    if (cake) cake.scale.setScalar(size * (1 + 0.16 * up)), cake.rotation.set(0.24 * (1 - up) + 0.1, 0.4 + time * 0.12, 0.14 * (1 - up));
    // the last of the sun, as she goes over it; and hers, in front of her, at the end
    const ring = Math.exp(-(((T - A.eclipse + 0.12) / 0.2) ** 2));
    const [halo, front] = this.glare;
    (halo.visible = up > 0 || ring > 0.01), halo.position.copy(heart).addScaledVector(past, 34), halo.scale.setScalar(Math.max(330 * more, 150 * ring)), (halo.material.opacity = Math.max(0.55 * Math.min(1, more), ring));
    (front.visible = white > 0), front.position.copy(heart).addScaledVector(past, -24), front.scale.setScalar(420 * white ** 1.6 + 1), (front.material.opacity = white);
    // (and the light of it, on everything)
    for (const l of view.tiers.hot) up > 0 && l.c.set(0xffc060), (l.k = 0.35 + 2.1 * more + 1.5 * soft((T - A.lift) / 1));
    // cakes, all round all of you, closing in
    const t = T - A.lift + 0.5;
    if (t > 0) this.rings.update({ c: _u.set(this.lie.x, 1.7, this.lie.z), r: [this.lie.w + 7, this.lie.w + 1.1], near: soft(t / 3.5), size: [1.9, 1.05], tall: 4, k: soft(t / 0.8), hot: 0.95 + 0.6 * soft(t / 3), turn: 0.55 * t + 0.3 * t * t, close: 3.4 });
    else this.rings.hide();
    const r = this.reach(T);
    (this.wave.visible = r > 0), this.wave.position.set(this.lie.x, 0, this.lie.z), this.wave.scale.set(r, 5 + 0.1 * r, r), (this.wave.material.opacity = 0.85 * clamp(1 - (r - 20) / 50));
  }

  // The music, under what she's saying as it starts: not so far down as for anybody else (audio.js under), or you'd miss it coming in. s: till she's finished
  ease(s) {
    const { ctx, musicDip } = this.game.sound ?? {};
    if (!musicDip) return;
    const [g, t] = [musicDip.gain, ctx.currentTime];
    g.cancelScheduledValues(t), g.setTargetAtTime(0.6, t, 0.02), g.setTargetAtTime(1, t + Math.max(0, s), 0.4);
  }
  // A chord, held: hers
  pad(level) {
    const { sound } = this.game;
    const ctx = sound?.ctx;
    if (!level && !this.chord) return;
    if (!ctx || ctx.state !== 'running') return;
    if (!this.chord) {
      const [g, f] = [ctx.createGain(), ctx.createBiquadFilter()];
      (g.gain.value = 0), (f.type = 'lowpass'), (f.frequency.value = 1500), f.connect(g), g.connect(sound.bed);
      const all = [174.6, 220, 261.6, 349.2, 523.3, 659.3].flatMap((hz, n) => [-1, 1].map((e) => { const o = ctx.createOscillator(); (o.type = n < 3 ? 'triangle' : 'sine'), (o.frequency.value = hz * (1 + e * 0.0022)), o.connect(f), o.start(); return o; }));
      this.chord = { g, all };
    }
    const { g, all } = this.chord;
    g.gain.cancelScheduledValues(ctx.currentTime), g.gain.setTargetAtTime(level, ctx.currentTime, 0.15), g.gain.setTargetAtTime(0, ctx.currentTime + 0.4, 0.1); // (it dies away by itself, if nobody asks)
    if (!level) { for (const o of all) o.stop(ctx.currentTime + 1); (all[0].onended = () => g.disconnect()), (this.chord = null); }
  }

  // The camera, for game.js cutCamera: true while it's on
  film(d) {
    if (d?.st !== 'ambush' || !this.on) return false;
    const { game, station: S, shot, s, T, lie } = this;
    const cam = game.camera;
    const time = game.time;
    const m = game.motion ?? 1;
    game.hud.setCinematic(true);
    document.body.classList.add('filming');
    game.weapon.visible = false;
    for (const o of game.remote.values()) o.group.visible = false;
    const tall = cam.aspect < 1.2;
    const at = (p, to, k = 0, up = [0, 1, 0]) => {
      const q = k * m;
      cam.up.set(...up);
      cam.position.set(p[0] + q * Math.sin(time * 37), p[1] + q * Math.sin(time * 43 + 1), p[2] + q * Math.sin(time * 31 + 2)), cam.lookAt(...to);
    };
    // sun, and lights: as opening.js light, but where everybody is
    const light = (sky, sun, list) => { const [, h] = HOME.toArray(); S.light(sky, sun, list.map(([c, k, r, x, y, z]) => [c, k, r, x, y - h, z])), S.sun.target.position.set(0, 0, 0); };
    const him = this.crew[0]?.root.position ?? V(FX, 0, FZ);
    let fov = 60;
    if (shot === 'burn') {
      // ahead of it, and under it, and it's coming down right past you
      const k = s / (A.shut - A.burn);
      const go = soft(k);
      at([mix(6.6, 3.9, go), mix(-0.6, -3.6, go), mix(6.8, 6.4, go)], [mix(-0.6, 0, go), mix(0, 0.5, go), 0], 0.035);
      cam.position.add(HOME), cam.lookAt(HOME.x + mix(-0.6, 0, go), HOME.y + mix(0, 0.5, go), HOME.z), cam.rotateZ(mix(0.1, 0.26, go));
      const f = 1 + 0.2 * Math.sin(time * 33) + 0.12 * Math.sin(time * 51);
      S.light(0.55, [0xfff1dc, 1.6, -30, 50, 40], [[0xff7a20, 150 * f, 24, 3.4, -3.4, 2], [0xff5010, 80 * f, 24, 1, -4, 4]]);
      for (const o of S.space.children.slice(0, 2)) o.position.copy(cam.position).sub(HOME);
      S.space.children[0].material.color.set(0x071338), (S.where = undefined), S.horizon(cam);
      fov = 50;
    } else if (shot === 'shut') {
      // all of you, up against them
      const k = s / (A.doors - A.shut);
      at([mix(0.75, 0.25, k), mix(1.5, 1.62, k), DOOR + mix(0.35, 0.05, k)], [mix(-0.1, 0, k), 1.42, DOOR + 3.4], 0.006 + 0.006 * k);
      const f = 0.75 + 0.25 * Math.sign(Math.sin(time * 6.5));
      light(0.75, [0xffffff, 0, 0, 1, 0], [[0xff9a40, 9, 9, 0.9, 2.7, DOOR + 0.6], [0xff3a20, 7 * f, 8, -1.6, 2.9, DOOR + 2.4], [0x7fb4ff, 8, 9, 0, 3, DOOR + 6]]);
      fov = 56;
    } else if (shot === 'doors') {
      // after you, out through them; and up, and there's all of it
      const go = T - A.bang;
      const keys = [[-0.8, 0.25, 2.35, DOOR + 7.6, 0, 1.5, DOOR - 8], [0.4, 0.25, 2.3, DOOR + 6.8, 0, 1.6, DOOR - 8], [1.7, 0.1, 2.3, DOOR + 0.8, 0, 2.4, DOOR - 20], [2.9, -0.2, 4.9, DOOR - 0.9, 0, 3, DOOR - 30], [4.8, -0.4, 5.9, DOOR - 1.4, 0, 3.6, DOOR - 40]];
      at(fly(keys, go, 1).toArray(), fly(keys, go, 4).toArray(), (go > 0 ? 0.05 * Math.exp(-go * 5) : 0) + 0.012 * (1 - soft((go - 2) / 1)));
      light(0.9, [0xbfd2ff, 0.8, 20, 30, 40], [[0xffb060, (go > 0 ? 30 * Math.exp(-go * 1.5) : 0) + 5, 12, 0, 2.6, DOOR + 4], [0x8fd0ff, 26, 16, 0, 4.5, FZ + 1], [0xb060ff, 60, 26, 0, 7, Z(62)]]);
      fov = mix(68, 60, soft((go - 2) / 2));
    } else if (shot === 'look') {
      // right behind one of them; and there's a bone in it
      const k = soft(s / 2.4);
      at([ONE[0] - 0.62 + 0.24 * k, 1.98 - 0.08 * k, ONE[1] + mix(2.3, 1.5, k)], [ONE[0] + 0.05, 1.78, ONE[1]], 0.004);
      light(0.55, [0xffe2b8, 0.4, -30, 24, 10], [[0x4fbdea, 24, 18, 0, 3, ONE[1] - 6], [0xa8e8ff, 8 * soft((s - 2.2) / 0.3), 6, ONE[0], 2, ONE[1] + 1.4]]);
      fov = 46;
    } else if (shot === 'all') {
      // from in among you: every one of them, all the way up
      const k = s / (A.rush - A.all);
      at([0.85 - 0.3 * k, 2.35, FZ + 4.2 - 0.9 * soft(k)], [0, 2.75, FZ - 24], 0.004 + 0.006 * k);
      light(0.7, [0xbfd2ff, 0.5, 20, 30, 40], [[0x9fe4ff, 34, 15, 0, 3.6, FZ - 3], [0x4fbdea, 60, 26, 0, 6, Z(27)], [0xffb060, 6, 8, 0, 2.6, FZ + 5]]);
      fov = mix(56, 44, soft(k));
    } else if (shot === 'rush') {
      // low down, in the way of it
      const k = s / (A.hit - A.rush);
      at([mix(0.5, 0.2, k), mix(1.55, 1.35, k), FZ + mix(-1.3, -0.4, k)], [0, mix(1.9, 1.45, k), FZ - 14], 0.012 + 0.05 * k * k);
      light(0.7, [0xbfd2ff, 0.7, 20, 30, 40], [[0x9fe4ff, 40, 16, 1, 3, FZ - 4], [0x7fd4f4, 40, 20, -4, 4, FZ - 14]]);
      fov = 66;
    } else if (shot === 'hit') {
      const k = s / (A.mark - A.hit);
      const bump = 0.07 * Math.exp(-(((s - 0.35) / 0.18) ** 2));
      at([lie.x + lie.w * 0.7 + (tall ? 3 : 1.5), mix(3, 3.9, k), lie.z - (tall ? 6 : 4.4) - 0.4 * k], [lie.x + 0.2, mix(0.95, 0.2, soft(k * 1.4)), lie.z + 0.1], 0.014 + bump);
      light(0.75, [0xbfd2ff, 0.7, 20, 30, 40], [[0xdfe8ff, 26, 12, lie.x + 3, 4, FZ - 2], [0x7fd4f4, 26, 12, lie.x - 4, 2.6, FZ + 1], [0xffb060, 8, 10, 0, 2.8, DOOR + 0.5]]);
      fov = 58;
    } else if (shot === 'mark') {
      // from right over the top of you all, turning
      const k = s / (A.change - A.mark);
      const wide = Math.max(lie.w * (tall ? 3 : 1), lie.d * 1.75);
      const turn = mix(-0.16, 0.12, k);
      at([lie.x, (wide + 1.1) * mix(1.25, 1, soft(k * 1.3)), lie.z + 0.02], [lie.x, 0, lie.z], 0.008, [Math.sin(turn), 0, Math.cos(turn)]);
      light(0.7, [0xbfd2ff, 0.5, 10, 40, -170], [[0xdfe8ff, 22, 13, lie.x, 5, lie.z - 1], [0x5fc8f0, 5 + 12 * soft(k), 9, lie.x, 1.3, lie.z]]);
      fov = 60;
    } else if (shot === 'change') {
      // what it's doing to him: the front of him; an arm; his face; and then all of you, and what's coming out
      const n = SPLIT.findLastIndex((t) => s >= t) + 1;
      const from = n ? SPLIT[n - 1] : 0;
      const k = (s - from) / ((SPLIT[n] ?? C.long) - from);
      const jolt = [...C.limbs, C.split, ...C.bun].reduce((a, q) => a + Math.exp(-(((s - q) / 0.09) ** 2)), 0);
      const bone = (b) => { const o = this.crew[0]?.bones.get(b); return o ? o.getWorldPosition(V()) : V(him.x, 0.4, him.z + 1.2); };
      const cold = [0x5fc8f0, 5 + 5 * jolt, 6, him.x, 1.2, him.z + 1];
      if (n === 0) {
        at([him.x + mix(0.62, 0.3, k), mix(1.75, 1.32, soft(k)), him.z + mix(0.2, 0.42, k)], [him.x - 0.02, 0.4, him.z + mix(1.16, 1.12, k)], 0.005);
        light(0.6, [0xbfd2ff, 0.5, 10, 40, -170], [[0xdfe8ff, 7, 8, him.x + 1.4, 2.3, him.z], cold, [0xff6a40, 4 * k, 6, him.x - 1.6, 1.2, him.z + 1.6]]);
        fov = 44;
      } else if (n === 1) {
        const e = bone('ForearmR').lerp(bone('HandR'), 0.3);
        at([e.x + 0.5 - 0.2 * k, e.y + mix(1.05, 0.85, k), e.z - mix(1, 0.75, k)], [e.x + 0.12, e.y + 0.02, e.z + 0.02], 0.006 + 0.035 * jolt);
        light(0.65, [0xbfd2ff, 0.5, 10, 40, -170], [[0xffe6d8, 6, 7, e.x + 0.6, e.y + 1.6, e.z - 0.8], cold]);
        fov = 44;
      } else if (n === 2) {
        const h = bone('Head');
        at([h.x + mix(0.95, 0.6, soft(k)), h.y + mix(0.75, 0.86, k), h.z + mix(0.05, 0.22, k)], [h.x, h.y + 0.05, h.z + 0.12], 0.003 + 0.008 * k + 0.02 * jolt);
        light(0.7, [0xbfd2ff, 0.6, 10, 40, -170], [[0xffeee0, 3.6, 5, h.x + 0.5, h.y + 1.3, h.z - 0.8], [0x5fc8f0, 3, 4, h.x - 0.9, h.y + 0.7, h.z + 0.5]]);
        fov = mix(42, 34, k);
      } else {
        at([him.x + mix(1.15, 0.55, k), mix(1.3, 1.75, k), him.z - mix(0.7, 0.45, k)], [him.x + 0.04, 0.5, him.z + 1.12], 0.006 + 0.03 * jolt);
        light(0.7, [0xbfd2ff, 0.5, 10, 40, -170], [[0xffe6d8, 14, 10, him.x + 1.6, 3, him.z - 0.6], cold, [0xff5a40, 7, 8, him.x - 2, 1.4, him.z + 2]]);
        fov = 54;
      }
      if (tall) fov *= 1.22;
    } else if (shot === 'turn') {
      // and all of it goes back in; and it's a cake
      const k = s / (A.lift - A.turn);
      at([him.x + mix(0.72, 0.3, soft(k)), mix(2, 1.5, soft(k)), him.z + mix(-0.2, 0.34, k)], [him.x - 0.02, 0.42, him.z + 1.16], 0.004);
      const gold = soft((s - 0.25) / 0.5);
      light(0.6, [0xbfd2ff, 0.5, 10, 40, -170], [[0xffd080, 6 + 10 * gold, 9, him.x - 0.8, 1.9, him.z - 0.6], [GOLD, 5 * gold, 6, him.x, 1.4, him.z + 1], [0x7fd4f4, 6 * (1 - gold), 8, him.x + 2, 2, him.z + 2]]);
      fov = tall ? 60 : 48;
    } else if (shot === 'glow') {
      // past him, on his back, between them, and she's started to move
      const [eye, to] = this.look(him, s);
      at(eye.toArray(), to.toArray(), 0.004);
      light(0.5, [0xffc890, 0.8, -120, 45, -300], [[0xffa050, 6, 12, him.x + 1, 3, him.z - 2], [0x7fd4f4, 7, 8, him.x - 2, 2, him.z + 2]]);
      fov = mix(54, 50, soft(s / (A.near - A.glow)));
    } else if (shot === 'near') {
      // and up off the deck, over the lot of them, over the module, and all the way out to her; and round, slowly, and in, for as long as she's got to say it
      // up off the deck, over the lot of them and the module, and out; and there you stop, and she goes over the sun. Then in, slowly, for as long as she's got to say it
      const C = this.C;
      const [p, to] = this.look(him, A.near - A.glow);
      const E = seat(FAR[0]);
      const go = A.eclipse - A.near;
      const keys = [[0, ...p.toArray()], [1.8, p.x + 0.5, 8, p.z - 24], [3.6, mix(p.x, E.x, 0.55), E.y * 0.62, mix(p.z, E.z, 0.6)], [5.4, E.x + 1.5, E.y - 1, E.z + 5], [go, ...E.toArray()]];
      const after = Math.max(0, s - go);
      const eye = after ? seat(mix(FAR[0], FAR[1], soft(after / (A.turn - A.eclipse + 1.2)))) : fly(keys, s, 1);
      // (at her; and then between the two of them)
      const at_ = V(C.x, C.y + HEART, C.z).sub(eye).normalize().lerp(SUN, 0.5 * soft((s - 1.2) / 3));
      const first = to.clone().sub(p).normalize();
      const way = first.lerp(at_, soft(s / 1.8)).normalize();
      at(eye.toArray(), eye.clone().addScaledVector(way, 50).toArray(), 0.008 * (1 - soft((s - 3) / 2)));
      cam.rotateZ(0.12 * Math.sin(Math.PI * clamp(s / 5.4)));
      // (dark, with it behind her; and then it's all hers)
      const lit = soft((T - A.eclipse) / 1.1);
      const dark = 1 - 0.75 * soft((s - go + 2.6) / 2.2) * (1 - lit);
      const b = 1 + 26 * this.bloom(T) ** 2;
      const [l, r] = [C.clone().add(V(-30, 16, 48)), C.clone().add(V(30, -16, 40))];
      light(0.95 * dark * (1 + 2 * this.bloom(T)), [0xffe2b0, 1.5 * lit * b, 0, 60, 30], [[lit > 0.01 ? 0xffd080 : 0xff8a3a, (700 * dark + 2400 * lit) * b, 90, ...l.toArray()], [0xfff0cc, 1700 * lit * b, 80, ...r.toArray()]]);
      fov = s < go ? mix(50, 46, soft(s / go)) : mix(46, 40, soft(after / 6));
    } else {
      // up you all go, and off they all go
      const k = s / (A.end - A.lift);
      at([lie.x - mix(1.6, 0.6, k), mix(0.8, 1.15, k), FZ - (tall ? 6.4 : 3.2) - lie.w * (tall ? 1 : 0.5) - 0.9 * k], [lie.x, mix(0.8, 1.9, soft(k)), lie.z], 0.01 + 0.03 * soft((s - 0.5) / 0.3) * (1 - k));
      light(0.95, [0xffd99a, 1.8, 40, 95, -420], [[0xffd080, 34 + 60 * k, 16, lie.x, 2.6, lie.z - 2], [GOLD, 30, 12, lie.x, 0.6, lie.z + 1.4], [0xffe6b0, 20 * k, 12, lie.x - 3, 3, FZ - 4]]);
      fov = 58;
    }
    fov = Math.min(100, tall && !['mark', 'change', 'turn'].includes(shot) ? fov * 1.3 : fov);
    if (Math.abs(cam.fov - fov) > 0.05) (cam.fov = fov), cam.updateProjectionMatrix();
    this.eye = cam.position.clone();
    // out of the dark; and at the end of it, into the light: ceremony.js comes up out of that
    const white = Math.max(soft((T - A.end + 0.75) / 0.6), 0.55 * Math.exp(-(((T - A.lift - 0.55) / 0.14) ** 2)), T < A.turn ? soft((T - A.turn + 0.75) / 0.65) : 1 - soft((T - A.turn - 0.1) / 1)); // (and she whites it all out, and you're back on the ground)
    const { cover } = S;
    const k = Math.max(1 - soft(T / 0.8), white);
    (cover.visible = k > 0.005), cover.material.color.set(white > 0.01 ? 0xfff6e0 : 0x000000), (cover.material.opacity = k);
    cover.position.copy(cam.position).add(_v.set(0, 0, -0.3).applyQuaternion(cam.quaternion)), cover.quaternion.copy(cam.quaternion);
    // (the marks are drawn after all that: so they go with it)
    for (const f of this.crew) for (const m of f.marks) m.material.uniforms.k.value = 1 - k;
    this.rings.mesh.material.uniforms.k.value *= 1 - k;
    game.filmed = true;
    (game.cutT = T), (game.cutOut = undefined);
    (game.cutPos = cam.position.clone()), (game.cutQuat = cam.quaternion.clone());
    return true;
  }

  dispose() {
    this.leave();
    this.root.removeFromParent(), this.swarm.dispose(), this.rings.dispose();
    for (const o of this.own) o.dispose();
  }
}
// Bright along the bottom, and nothing at the top
function fade() {
  return picture(4, 64, (g) => {
    const l = g.createLinearGradient(0, 64, 0, 0);
    for (const [t, c] of [[0, '#ffffff'], [0.08, '#ffffffd0'], [0.3, '#ffffff50'], [1, '#ffffff00']]) l.addColorStop(t, c);
    (g.fillStyle = l), g.fillRect(0, 0, 4, 64);
  });
}
// Bright down the middle, and nothing at the sides or the top
function ray() {
  return picture(16, 64, (g) => {
    for (let x = 0; x < 16; x++) for (let y = 0; y < 64; y++) { const v = Math.round(6 * Math.max(0, 1 - Math.abs(x - 7.5) / 7.5) ** 1.7 * (y / 63) ** 0.8) / 6; (g.fillStyle = `rgba(255,255,255,${v})`), g.fillRect(x, y, 1, 1); }
  });
}
const [_v, _u, _n, _s] = [V(), V(), V(), V(1, 1, 1)];
const [_m, _q, _e] = [new THREE.Matrix4(), new THREE.Quaternion(), new THREE.Euler()];
