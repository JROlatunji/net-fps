// Everybody in level 3's last fight as a gunfight, drawn (docs/level-3-gunfight.md). foes.js and bosses.js have what they do; this has what you see and hear of it: them, moving (troupe.js, foeposes.js; the Franks are spacefranks.js),
// what they throw, the bubbles (veilorb.js), the icing shells, and mustard, the concoction and pink champagne. decksview.js has it, and still draws the crowd on all fours. One colour each: pale blue and white's them, and
// so's what's coming at you (it was orange till Dec 29); orange is only what's marked on the deck. The look and the sounds are Claude's, NOT approved.
import * as THREE from 'three';
import { B, BOSSES } from './bosses.js';
import { bellow } from './bellow.js';
import { DOING, FLAG, NAMED, wander } from './foes.js';
import { Strands } from './strands.js';
import { BURNING } from './gaze.js';
import { GazeView } from './gazeview.js';
import { VurstView } from './vurstview.js';
import { VeilOrbs } from './veilorb.js';
import { ChoirSong } from './choirsong.js';
import { U as VURST } from './vurst.js';
import { POSES } from './foeposes.js';
import { groundUnder, rayWall } from './geo.js';
import { SINGER, WISHER, CARVER, CHAPERONE, COUPLE, KNEELER, MASTER, PALLBEARER, SPACER, STARER, WATCHER } from './horde.js';
import { SpaceFranks } from './spacefranks.js';
import { PLUG } from './tiers.js';
import { Pose, Troupe } from './troupe.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const some = (n) => (((Math.sin(n * 127.1) * 43758.5453) % 1) + 1) % 1;
export const HOT = 0x55c4ff; // what's coming at you: the same light as they've got (the Groom, Dec 29: “Instead of orange bullets they need to be the same ethereal color we've been using this whole time”)
export const PINK = 0xff5fb4; // champagne
export const YELLOW = 0xffd21e; // mustard
export const GREEN = 0x9dff3a; // the concoction (goo.js)
const MANY = { usher: 84, pallbearer: 36, lid: 48, glutton: 16, soloist: 9, watcher: 9, him: 3, her: 3, carver: 1, starer: 1, choirmaster: 1, chaperone: 5, candle: 20, wisher: 34 };
const SIZE = { carver: 1.1, starer: 1.08, choirmaster: 1.02, watcher: 0.9 };
const LORD = { [CARVER]: 'carver', [STARER]: 'starer', [MASTER]: 'choirmaster' };
const PALE = 0x7fd2ff; // (their fire, and what a Chaperone's got hold of them with)
const WARD = 0xffd060; // (a Chaperone's: its own, and nobody else's, so you can see what's hers)
const WISH = [0x7fd2ff, 0xb9a0ff, 0x6ff0d8, 0xffffff]; // (what a Well-wisher sends)
const SMALL = [0, 1, 4, 5, 7, 8]; // (the shots that go straight)

export class FoesView {
  constructor(view) {
    const { game, L } = view;
    Object.assign(this, { view, game, all: new Map(), t: 0, sung: new Map(), lids: [], puddles: new Map(), lit: new Map(), bits: [], lost: new Set() });
    this.root = new THREE.Group();
    view.root.add(this.root);
    this.air = { uniforms: L.air_, glsl: L.airGlsl };
    this.troupes = Object.fromEntries(Object.entries(MANY).map(([k, n]) => { const t = new Troupe(game, L.cult, this.air, k, n); this.root.add(t.root); return [k, t]; }));
    this.franks = new SpaceFranks(game, this.root);
    this.own = [];
    this.shots(), this.glass(), this.dirt(), this.rites(), (this.vurst = new VurstView(this)), (this.gaze = new GazeView(this)), (this.wards = new Strands(this.root, 64));
    this.lamps = [0, 1, 2, 3].map(() => Object.assign(view.lamp(V(0, -9999, 0), HOT, 7, 2), { k: 0 }));
    this.root.traverse((o) => (o.userData.moves = true));
  }
  keep(o) {
    this.own.push(o);
    return o;
  }

  // --- What they throw, and the beams ---
  shots() {
    const add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
    const make = (geo, mat, n, order = 4) => { const m = new THREE.InstancedMesh(this.keep(geo), this.keep(mat), n); (m.frustumCulled = false), (m.count = 0), (m.renderOrder = order); this.root.add(m); return m; };
    // (dark outside, and hot in the middle: so it still shows up once the sky's gone orange behind it)
    this.bolt = [make(new THREE.OctahedronGeometry(1).scale(0.16, 0.16, 0.5), new THREE.MeshBasicMaterial({ color: 0x04283f, fog: false, side: THREE.BackSide }), 60, 3), make(new THREE.OctahedronGeometry(1).scale(0.1, 0.1, 0.42), new THREE.MeshBasicMaterial({ color: 0xf2fcff, fog: false }), 60, 4)];
    this.ball = [make(new THREE.IcosahedronGeometry(0.42, 1), new THREE.MeshBasicMaterial({ color: 0x04283f, fog: false, side: THREE.BackSide }), 14, 3), make(new THREE.IcosahedronGeometry(0.32, 1), new THREE.MeshBasicMaterial({ color: HOT, fog: false }), 14, 4)];
    // (a bouquet: stalks, and a lot of heads)
    this.bunch = [make(new THREE.CylinderGeometry(0.03, 0.12, 0.4, 5).translate(0, -0.2, 0), new THREE.MeshBasicMaterial({ color: 0x11351f, fog: false }), 12), make(new THREE.IcosahedronGeometry(0.2, 0).scale(1, 0.7, 1), new THREE.MeshBasicMaterial({ color: HOT, fog: false }), 12), make(new THREE.IcosahedronGeometry(0.12, 0).translate(0.13, 0.08, 0.05), new THREE.MeshBasicMaterial({ color: 0xe4f7ff, fog: false }), 12)];
    this.glow = Array.from({ length: 96 }, () => this.view.sprite(HOT, 6));
    const g = this.keep(new THREE.CylinderGeometry(1, 1, 1, 7, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.5));
    const beam = () => { const m = new THREE.Mesh(g, this.keep(new THREE.ShaderMaterial({ ...add, side: THREE.DoubleSide, uniforms: { time: this.view.L.clock, k: { value: 0 }, c: { value: new THREE.Color(HOT) } }, vertexShader: 'varying vec3 vL; void main() { vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float time; uniform float k; uniform vec3 c; varying vec3 vL; void main() { float a = k * (.7 + .3 * sin(vL.z * 60. - time * 40.)); a = ceil(a * 5.) / 5.; gl_FragColor = vec4(mix(c, vec3(1.), max(0., k - .7) * 2.) * a, 1.); }' }))); (m.visible = false), (m.frustumCulled = false), (m.renderOrder = 4); this.root.add(m); return m; };
    this.beams = Array.from({ length: 40 }, beam);
    // where Fûtlong's looking: a strip of it, along whatever's under it
    this.rings = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(this.ringGeo ??= this.keep(new THREE.RingGeometry(0.86, 1, 20).rotateX(-Math.PI / 2)), this.keep(new THREE.MeshBasicMaterial({ ...add, fog: false, color: HOT, side: THREE.DoubleSide }))); m.visible = false; this.root.add(m); return Object.assign(m, { t: 9, big: 1, long: 0.5 }); });
  }
  // --- What a Chaperone's put round them, and the deck on fire (rites.js) ---
  rites() {
    const add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
    // (nothing like icing: it doesn't crack. Lines, going round and up)
    this.ward = new THREE.InstancedMesh(this.keep(new THREE.CylinderGeometry(1, 1, 2, 9, 1, true)), this.keep(new THREE.ShaderMaterial({ ...add, side: THREE.DoubleSide, uniforms: { time: this.view.L.clock }, vertexShader: 'varying vec3 vL; void main() { vL = position; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }', fragmentShader: `uniform float time; varying vec3 vL;
      void main() { float a = atan(vL.x, vL.z); float l = step(.72, sin(vL.y * 11. - time * 6. + a)); float up = step(.8, sin(a * 7. + time)); float k = (.1 + .5 * l + .22 * up) * (1. - .55 * abs(vL.y));
        gl_FragColor = vec4(vec3(1., .78, .3) * floor(k * 7. + .5) / 7., 1.); }` })), 66);
    // (and a Chaperone of Fûtlong's has one of her own, the colour his eye burns: gaze.js)
    this.tied = new THREE.InstancedMesh(this.ward.geometry, this.keep(this.ward.material.clone()), 8);
    this.tied.material.uniforms.time = this.view.L.clock, (this.tied.material.fragmentShader = this.ward.material.fragmentShader.replace('vec3(1., .78, .3)', 'vec3(1., .16, .72)'));
    (this.tied.frustumCulled = false), (this.tied.count = 0), (this.tied.renderOrder = 4), this.root.add(this.tied);
    (this.ward.frustumCulled = false), (this.ward.count = 0), (this.ward.renderOrder = 4), this.root.add(this.ward);
    // the fire: what's burning; the edge of it, so you know where to be; and the flames
    const flat = this.keep(new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2));
    this.fires = Array.from({ length: 14 }, (_, n) => {
      const u = { time: this.view.L.clock, k: { value: 0 }, id: { value: n } };
      const m = new THREE.Mesh(flat, this.keep(new THREE.ShaderMaterial({ ...add, uniforms: u, vertexShader: 'varying vec3 vL; void main() { vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float time, k, id; varying vec3 vL;
        void main() { float a = atan(vL.x, vL.z), r = length(vL.xz); float e = .86 + .07 * sin(a * 5. + id + time * 1.3) + .05 * sin(a * 11. - time * 2.); if (r > e) discard;
          float b = .5 + .5 * sin(r * 13. - time * 7. + sin(a * 3. + id) * 2.); float rim = step(e - .1, r);
          vec3 c = mix(vec3(.12, .42, .85) * (.35 + .6 * b), vec3(1., .5, .16), rim); gl_FragColor = vec4(floor(c * 6. + .5) / 6. * k, 1.); }` })));
      (m.visible = false), (m.renderOrder = 2), this.root.add(m);
      return Object.assign(m, { u });
    });
    this.flames = new THREE.InstancedMesh(this.keep(new THREE.ConeGeometry(0.2, 1, 5, 1, true).translate(0, 0.5, 0)), this.keep(new THREE.MeshBasicMaterial({ ...add, color: 0x3f9be0, opacity: 0.6, fog: false, side: THREE.DoubleSide })), 14 * 9);
    (this.flames.frustumCulled = false), (this.flames.count = 0), (this.flames.renderOrder = 4), this.root.add(this.flames);
  }
  burning(k, dt) {
    const at = new Map((k.fi ?? []).map((o) => [o[0], o]));
    let n = 0;
    this.fires.forEach((m, i) => {
      const o = (k.fi ?? [])[i];
      m.visible = Boolean(o);
      if (!o) return;
      const [id, x, y, z, t] = o;
      const u = clamp(t * 1.4) * clamp((this.lit.get(id) ?? this.lit.set(id, this.t).get(id)) + 0.25 > this.t ? (this.t - this.lit.get(id)) * 4 + 0.1 : 1);
      m.position.set(x, y + 0.03 + 0.002 * i, z), m.scale.setScalar(2.75), (m.u.k.value = u);
      for (let j = 0; j < 9; j++) { const a = j * 2.4 + id; const r = 2.2 * Math.sqrt((j + 0.5) / 9); const h = (0.6 + 0.5 * some(id + j)) * (0.75 + 0.35 * Math.sin(this.t * (9 + 4 * some(j)) + j * 2)) * u; this.flames.setMatrixAt(n++, _m2.compose(_p.set(x + Math.sin(a) * r, y, z + Math.cos(a) * r), _q2.identity(), _s.set(0.9, 1.25 * h, 0.9))); }
    });
    for (const id of this.lit.keys()) if (!at.has(id)) this.lit.delete(id);
    (this.flames.count = n), (this.flames.instanceMatrix.needsUpdate = true);
    // and who's being looked after, by whom: out of both its hands, and it lands on them; and when you shoot at them, that's where it comes from
    this.wards.begin();
    this.rang = Math.max(0, (this.rang ?? 0) - dt * 3);
    for (const [q, v] of (this.rungs ??= new Map())) if (v > dt * 2.5) this.rungs.set(q, v - dt * 2.5); else this.rungs.delete(q); // (shoot one, and it's its own line that lights up, all the way back to her)
    this.held = (k.wd ?? []).some((o) => o.length === 4);
    for (const [id, x, y, z, ...who] of k.wd ?? []) { const g = this.game.dogs.get(id); if (!g) continue;
      // (a line to each of them, from one hand or the other)
      who.forEach((q, n) => { const o = this.game.dogs.get(q); const e = n % 2 ? 1 : -1; if (o) this.wards.put(_u.set(g.x - Math.sin(g.yaw) - Math.cos(g.yaw) * 0.34 * e, g.y + 2.1, g.z - Math.cos(g.yaw) + Math.sin(g.yaw) * 0.34 * e), _w.set(o.x, o.y + 1.9, o.z), { color: WARD, r: 0.08 + 0.14 * (this.rungs.get(q) ?? 0), sag: -0.7 - 0.1 * (n % 4), k: 1.1 + 1.6 * (this.rungs.get(q) ?? 0), t: this.t, speed: 1.5, seed: n * 0.37 }); });
      // (Ghrill's choir: one line each, to her, and a thin one; and whoever's turn it is to sing is lit up white, mouth and all: that's who you can hurt)
      if (g.kind === SINGER) {
        const open = !((this.all.get(id)?.flags ?? 0) & FLAG.ward);
        this.wards.put(_u.set(g.x, g.y + 1.9, g.z), _w.set(x, y, z), { color: WARD, r: 0.075 + 0.07 * (this.rungs.get(id) ?? 0), sag: -1.1, k: open ? 0.75 : 1.1, t: this.t, speed: 1.3, seed: id * 0.37 });
        if (open) for (const [big, c] of [[3.6 + 0.9 * Math.sin(this.t * 12.57), 0xbfeaff], [1.5, 0xffffff]]) { const s = this.spot(); if (s) s.position.set(g.x - Math.sin(g.yaw) * 0.35, g.y + 1.62, g.z - Math.cos(g.yaw) * 0.35), s.scale.setScalar(big), s.material.color.set(c); }
        continue;
      }
      if (!who.length) for (const e of [-1, 1]) this.wards.put(_u.set(g.x - Math.sin(g.yaw) * 1 - Math.cos(g.yaw) * 0.34 * e, g.y + 2.1, g.z - Math.cos(g.yaw) * 1 + Math.sin(g.yaw) * 0.34 * e), _w.set(x, y, z), { color: WARD, r: 0.15 + 0.1 * this.rang, sag: -1.4, k: 1.05 + this.rang, t: this.t, speed: 1.5 + 2 * this.rang, seed: e * 0.25 }); const s = this.spot(); if (s) s.position.set(g.x, g.y + 2.4, g.z), s.scale.setScalar(6.5 + 0.8 * Math.sin(this.t * 4) + 4 * this.rang), s.material.color.set(WARD); }
    this.wards.end();
  }
  // --- The bubbles (veilorb.js), and the icing shells ---
  glass() {
    const { L } = this.view;
    (this.orbs = new VeilOrbs(this, 9)), (this.song = new ChoirSong(this.game));
    // (icing: thick, white, cracked, and dripping. All of one shape, and as big as whoever's in it)
    const g = new THREE.SphereGeometry(1, 11, 9);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const k = 1 + 0.12 * Math.sin(p.getX(i) * 9 + p.getZ(i) * 7) * (p.getY(i) < 0.2 ? 1 : 0.4); p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k); }
    this.shell = new THREE.InstancedMesh(this.keep(g), this.keep(new THREE.ShaderMaterial({ uniforms: { time: L.clock }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec3 vN; varying vec3 vP; varying vec3 vL; void main() { vL = position; vec4 v = modelViewMatrix * instanceMatrix * vec4(position, 1.); vP = v.xyz; vN = normalMatrix * mat3(instanceMatrix) * normal; gl_Position = projectionMatrix * v; }', fragmentShader: `varying vec3 vN; varying vec3 vP; varying vec3 vL;
      void main() {
        float f = 1. - abs(dot(normalize(vN), normalize(-vP)));
        vec2 c = abs(fract(vec2(atan(vL.x, vL.z) * 1.6, vL.y * 2.4) + .25 * sin(vL.yx * 8.)) - .5);
        float a = .1 + .55 * smoothstep(.35, 1., f) + (max(c.x, c.y) > .46 ? .3 : 0.);
        a = floor(a * 6.) / 6.;
        gl_FragColor = vec4(vec3(.72, .86, .92) * a, 1.);
      }` })), 150);
    (this.shell.frustumCulled = false), (this.shell.count = 0), (this.shell.renderOrder = 3), this.root.add(this.shell);
  }
  // Bits of everything; and the puddles
  dirt() {
    this.crumbs = new THREE.InstancedMesh(this.view.L.cube, this.keep(new THREE.MeshBasicMaterial({ fog: false })), 260);
    this.crumbs.frustumCulled = false;
    for (let i = 0; i < 260; i++) this.crumbs.setMatrixAt(i, _m.makeScale(0, 0, 0)), this.crumbs.setColorAt(i, _c.set(0));
    this.root.add(this.crumbs);
    this.next = 0;
    this.goo = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(this.gooGeo ??= this.keep(new THREE.CircleGeometry(1, 18).rotateX(-Math.PI / 2)), this.keep(new THREE.ShaderMaterial({ uniforms: { time: this.view.L.clock, k: { value: 1 } }, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vL; void main() { vL = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float time; uniform float k; varying vec2 vL;
      void main() {
        float a = atan(vL.x, vL.y), r = length(vL) / k;
        float e = .8 + .1 * sin(a * 5. + time) + .08 * sin(a * 9. - time * 1.7);
        if (r > e) discard;
        float b = step(.86, sin(vL.x * 13. + time * 2.) * sin(vL.y * 11. - time * 1.6));
        gl_FragColor = vec4(mix(vec3(.12, .42, .04), vec3(.62, 1., .23), step(e - .16, r) + b), .88);
      }` }))); (m.visible = false), (m.renderOrder = 1); this.root.add(m); return m; });
  }
  crumble(p, color, n, v = 5, s = 0.13, up = 1) {
    for (let k = 0; k < n; k++) {
      const i = (this.next = (this.next + 1) % 260);
      this.bits[i] = { t: 0, life: 0.5 + 0.7 * Math.random(), s: s * (0.5 + Math.random()), p: p.clone(), v: V((Math.random() - 0.5) * 2 * v, Math.random() * v * up, (Math.random() - 0.5) * 2 * v) };
      this.crumbs.setColorAt(i, _c.set(Array.isArray(color) ? color[k % color.length] : color));
    }
    this.crumbs.instanceColor.needsUpdate = true;
  }
  ring(p, color, big, long = 0.45) {
    const m = this.rings.reduce((a, b) => (b.t > a.t ? b : a));
    Object.assign(m, { t: 0, big, long }), m.position.copy(p), m.material.color.set(color);
  }

  // --- Every frame. k: the snapshot's (gunfight.js packFive) ---
  update(k, dt, time) {
    const { game, view } = this;
    (this.t += dt), (this.dt = dt);
    const eye = game.camera.position;
    for (const t of Object.values(this.troupes)) t.begin();
    this.franks.begin?.();
    const packed = new Map((k.fo ?? []).map((a) => [a[0], a]));
    const boss = k.bo && { what: BOSSES[k.bo[0]], id: k.bo[1], do: DOING[k.bo[2]], n: k.bo[3], hp: k.bo[4], stage: k.bo[5], aim: k.bo[6], t: k.bo[7], shield: k.bo[8] };
    this.boss = boss;
    for (const b of this.beams) b.visible = false;
    let shells = 0;
    let wards = 0, tied = 0;
    this.orbs.begin(this.t);
    const seen = new Set();
    const pairs = new Map();
    for (const [id, g] of game.dogs) {
      if (g.kind === KNEELER || g.kind < KNEELER) continue;
      const a = packed.get(id);
      const isBoss = boss?.id === id;
      if ((!a && !isBoss) || this.lost.has(id)) continue;
      seen.add(id);
      const [what, n, flags] = isBoss ? [boss.do, boss.n, 0] : [DOING[a[1]], a[2], a[3]];
      let o = this.all.get(id);
      if (!o) this.all.set(id, (o = { id, kind: g.kind, some: some(id), do: what, n, t: 0, ph: some(id) * 9, x: g.x, z: g.z, v: 0, flags, at: undefined }));
      if (o.n !== n || o.do !== what) (o.first = o.do !== 'mad'), (o.was = o.do), (o.do = what), (o.n = n), (o.t = 0), (o.way = 0);
      o.t += dt;
      const [mx, mz] = [g.x - o.x, g.z - o.z];
      const v = Math.hypot(mx, mz) / Math.max(dt, 1e-3);
      if (v < 30) o.v += (v - o.v) * (1 - Math.exp(-9 * dt)), (o.ph += Math.hypot(mx, mz) * (g.kind === COUPLE ? 2 : 2.7));
      if (!o.way && v > 1) o.way = Math.sign(mx * Math.cos(g.yaw) - mz * Math.sin(g.yaw)) || 1;
      (o.x = g.x), (o.z = g.z);
      g.flash = Math.max(0, g.flash - dt * 6);
      const was = o.flags;
      o.flags = flags;
      const ally = flags & FLAG.ally;
      const tint = ally ? [1, 0.8, 0.08, 0.85] : null;
      if (g.kind === SPACER) {
        if (was & FLAG.hat && !(flags & FLAG.hat)) this.franks.off(g.x, g.y, g.z, this.pulled > this.t - 1.2 ? this.up(2 + 5 * o.some) : null), this.hear('clang', 0.5, 0, 1.6 + 0.4 * o.some, g);
        Object.assign(o, { y: g.y, yaw: g.yaw, dt, hat: flags & FLAG.hat, back: flags & FLAG.back, flash: g.flash * 0.35, tint: ally ? [1.5, 1.3, 0.35] : null });
        if (what === 'tug') o.yaw = g.yaw;
        this.franks.put(o);
        view.poses.set(id, { kind: 'frank', m: null });
        continue;
      }
      if (g.kind === WATCHER && a) {
        const [, , , , , up, x, y, z, R] = a; // (up: there's no getting into it till it's all there)
        this.orbs.put(id, x, y, z, R, g.y + 0.35, up ? 9 : o.t);
      }
      const name = LORD[g.kind] ?? (g.kind === COUPLE ? (flags & FLAG.her ? 'her' : 'him') : NAMED[g.kind]);
      const T = this.troupes[name];
      if (!T) continue;
      o.now ??= new Pose(T.J), (o.want ??= new Pose(T.J));
      const to = a?.[4] && this.view.where(a[4]);
      const pose = { do: what, t: o.t, time: time + (name === 'pallbearer' ? 0 : 0), id: o.some, v: o.v, ph: o.ph, way: o.way || 1, led: flags & FLAG.led, mad: flags & FLAG.mad, her: flags & FLAG.her, first: o.first, was: o.was, quick: isBoss && boss.what === 'vurst' ? VURST.quick[Math.min(2, boss.stage)] : 1, hungry: isBoss && Boolean(this.vurst.meal), row: g.kind === COUPLE && this.rows?.get(id) > this.t, pitch: to ? Math.atan2(to.y + 1 - g.y - 1.6, Math.hypot(to.x - g.x, to.z - g.z)) : 0, solo: false };
      POSES[name](o.want.clear(), T.rig, pose);
      o.now.ease(o.want, o.fresh ? 1 - Math.exp(-(isBoss && boss.what === 'vurst' ? (o.t < 0.12 ? 26 : 60) : ['bash', 'fire', 'kick'].includes(what) ? 40 : 17) * dt) : 1), (o.fresh = true);
      const size = (SIZE[name] ?? 1) * (isBoss && name === 'carver' ? this.vurst.big ?? 1 : 1); // (he's bigger for every bubble he's had)
      _q.setFromAxisAngle(Y, g.yaw + Math.PI);
      _m.compose(_p.set(g.x, g.y, g.z), _q, _s.setScalar(size));
      // its light: flares just before it goes for you, and wide open if you've got it reeling
      const eyeK = isBoss && name === 'carver' && !(boss.shield > 0) && !['eat', 'stun', 'emerge', 'dying'].includes(what) ? 0.3 + 0.25 * Math.sin(o.t * 23) * Math.sin(o.t * 7) : name === 'starer' && what === 'come' ? (o.t < 1.7 ? 0 : 2.6 - 1.2 * clamp((o.t - 3) / 2)) : name === 'starer' && what === 'dying' ? (o.t < 2.4 ? 3 + 0.5 * Math.sin(o.t * 40) : Math.max(0, 1 - 2 * (o.t - 2.6))) : what === 'aim' ? 1.4 + 0.8 * Math.sin(o.t * 30) : what === 'wind' || what === 'open' ? 1.8 : what === 'sing' ? 0.9 + 0.8 * clamp(o.t / 2) : what === 'stun' ? 3 + 0.6 * Math.sin(o.t * 11) : what === 'reel' || flags & FLAG.mad ? 1.9 : what === 'swell' ? 1 + 1.4 * o.t : what === 'stare' ? 2.4 : what === 'shut' ? 0.05 : what === 'duck' ? 0.75 : 1;
      // (Vurst's got next to no light of his own: it's all out of the bubbles, vurstarmour.js)
      const dim = isBoss && name === 'carver' ? (this.vurst.dim = (this.vurst.dim ?? 0) + ((boss.shield > 0 ? 0 : what === 'eat' ? 0.85 * (1 - clamp(o.t / VURST.eat.gulp)) : 0.85) - (this.vurst.dim ?? 0)) * (1 - Math.exp(-6 * dt))) : 0;
      T.put(_m, o.now, { seed: o.some, flash: g.flash * (isBoss ? 0.12 : 0.7), eye: eyeK, tint: dim > 0.02 ? [0.015, 0.06, 0.1, dim] : tint });
      view.poses.set(id, { kind: name, id: o.some, m: (view.poses.get(id)?.m ?? new THREE.Matrix4()).copy(_m), size });
      if (g.kind === PALLBEARER && flags & FLAG.lid) this.lid(o, g, what, flags & FLAG.aside, dt, tint);
      if (was & FLAG.lid && !(flags & FLAG.lid)) this.lids.push({ p: V(g.x - Math.sin(g.yaw) * 0.7, g.y + 0.6, g.z - Math.cos(g.yaw) * 0.7), v: V(0, 5, 0), q: _q.clone(), t: 0, to: this.up(3 + 7 * o.some, true) }), this.hear('clang', 1, 0, 0.6, g);
      if (flags & FLAG.ward && wards < 64) this.ward.setMatrixAt(wards++, _m.compose(_p.set(g.x, g.y + 1.15, g.z), _q2.identity(), _s.set(0.78, 1.15, 0.78)));
      if (g.kind === WISHER && !(flags & FLAG.hid)) this.wishes(o, g, what);
      if (flags & FLAG.shell && !(flags & FLAG.hid) && shells < 150) {
        const [w, h] = g.kind === COUPLE ? [0.98, 1.62] : [0.62, 1.24];
        this.shell.setMatrixAt(shells++, _m.compose(_p.set(g.x, g.y + h * 0.97, g.z), _q, _s.set(w, h, w * 0.92)));
      }
      if (g.kind === COUPLE) pairs.set(id, g);
      if (what === 'sing' && a && to) this.beam(_u.set(g.x - Math.sin(g.yaw) * 0.4, g.y + 1.65, g.z - Math.cos(g.yaw) * 0.4), _w.set(to.x, to.y + 1.15, to.z), 0.02 + 0.05 * clamp(o.t / 2), 0.25 + 0.75 * clamp(o.t / 2) ** 2);
      // (all he's got left, straight up)
      if (isBoss && name === 'starer' && what === 'dying' && o.t > 0.15 && o.t < 2.4) this.beam(_u.set(g.x + Math.sin(g.yaw) * 0.4, g.y + 5.9, g.z + Math.cos(g.yaw) * 0.4), _w.set(g.x + Math.sin(g.yaw) * 14 + 3 * Math.sin(o.t * 5), g.y + 60, g.z + Math.cos(g.yaw) * 14), 0.3 + 0.08 * Math.sin(this.t * 40), 1 - clamp((o.t - 2.1) / 0.3));
      if (flags & FLAG.tied && tied < 8) { const k = 1 + 0.25 * (this.rungs?.get(id) ?? 0); this.tied.setMatrixAt(tied++, _m.compose(_p.set(g.x, g.y + 1.45, g.z), _q2.identity(), _s.set(0.95 * k, 1.5, 0.95 * k))); }
      if (isBoss && this.held && what !== 'dying') this.ward.setMatrixAt(wards++, _m.compose(_p.set(g.x, g.y + 2.7, g.z), _q2.identity(), _s.set(1.9, 2.8, 1.9)));
      if (isBoss && what === 'stun') { const s = this.spot(); if (s) s.position.set(g.x - Math.sin(g.yaw) * 1.5, g.y + 2.5, g.z - Math.cos(g.yaw) * 1.5), s.scale.setScalar(3.4 + 0.7 * Math.sin(this.t * 11)), s.material.color.set(0xffffff); }
    }
    this.vurst.update(boss, boss && game.dogs.get(boss.id), boss && this.all.get(boss.id), dt, time);
    {
      const at = boss?.what === 'futlong' && game.dogs.get(boss.id);
      const up = at ? [...new Set([game.net?.myId, ...game.remote.keys()])].filter((id) => id && !(id === game.net?.myId && game.obs) && !(id === game.net?.myId ? game.combat : game.lastView?.['c:' + id])?.down).map((id) => { const p = this.view.where(id); return p && { id, x: p.x, y: p.y, z: p.z }; }).filter(Boolean) : [];
      this.gaze.update(at, at && this.all.get(boss.id), boss?.stage ?? 0, up, game.net?.myId, dt, (game.obs ? 0 : 1) + game.remote.size);
    }
    for (const id of this.all.keys()) if (!seen.has(id)) this.all.delete(id);
    for (const id of this.lost) if (!game.dogs.has(id)) this.lost.delete(id);
    (this.tied.count = tied), (this.tied.instanceMatrix.needsUpdate = true);
    (this.ward.count = wards), (this.ward.instanceMatrix.needsUpdate = true);
    (this.shell.count = shells), (this.shell.instanceMatrix.needsUpdate = true);
    this.orbs.end(dt, game.camera.position);
    // lids, on their way up to it, and stuck there
    for (const o of this.lids) {
      o.t += dt;
      const d = _p.copy(o.to).sub(o.p), l = d.length();
      if (l > 0.3) o.v.addScaledVector(d.divideScalar(l), 55 * dt), o.v.multiplyScalar(Math.exp(-1.7 * dt)), o.p.addScaledVector(o.v, dt), o.q.slerp(_q.setFromEuler(_e.set(0, 0, o.t * 2)), dt * 3);
      else if (!o.hit) (o.hit = 1), o.v.set(0, 0, 0), this.hear('clang', 0.9, 0, 0.5, o.to);
      this.troupes.lid.put(_m.compose(o.p, o.q, _s.setScalar(1)), STILL, { eye: 0 });
    }
    for (const f of this.kept ?? []) (f.dt = dt), (f.t += dt), (f.x += (f.to.x - f.x) * Math.min(1, dt * 3)), (f.y += (f.to.y - f.y) * Math.min(1, dt * 3)), (f.z += (f.to.z - f.z) * Math.min(1, dt * 3)), this.franks.put(f);
    for (const t of Object.values(this.troupes)) t.end();
    this.franks.end?.(dt);
    this.throwing(k, dt);
    this.mess(k, dt, eye);
    this.burning(k, dt);
  }
  // What's going round its head: three of them, slowly; quicker, and brighter, once it's made up its mind; and then one fewer, and one fewer
  wishes(o, g, what) {
    const sent = what === 'fire' ? Math.min(3, Math.floor(o.t / 0.34) + 1) : 0;
    if (what === 'fire') o.sent = this.t;
    const back = what === 'aim' ? 1 : clamp((this.t - (o.sent ?? -9) - 0.5) / 1.4);
    const k = what === 'aim' ? clamp(o.t / 0.5) : 0;
    o.spin = (o.spin ?? 6 * o.some) + (this.dt ?? 0.016) * (1.6 + 8 * k);
    for (let n = sent; n < 3; n++) {
      const a = o.spin + (n / 3) * 6.283;
      const s = this.spot();
      if (!s || what === 'out' || back < 0.05) continue;
      s.position.set(g.x + Math.sin(a) * (0.85 - 0.15 * k), g.y + 2.65 + 0.12 * Math.sin(a * 2) + 0.3 * k, g.z + Math.cos(a) * (0.85 - 0.15 * k)), s.scale.setScalar((0.75 + 1.1 * k + 0.15 * Math.sin(this.t * 13 + n)) * back), s.material.color.set(WISH[n]);
      if (k && Math.random() < 0.25) this.crumble(s.position.clone(), WISH, 1, 1.2, 0.05);
    }
  }
  // (somebody who's near enough's shaken by it)
  jolt(at, k) {
    const { game } = this;
    if (!game.obs) game.shake = Math.max(game.shake ?? 0, k * clamp(1.15 - Math.hypot(at.x - game.pos.x, at.z - game.pos.z) / 34));
  }
  // (a place on the module to be stuck to: h, how far up)
  up(h, flat = false) {
    return V((Math.random() - 0.5) * 14, 4.4 + h, PLUG.z - (flat ? 0.35 : 0.5));
  }
  lid(o, g, what, aside, dt, tint) {
    o.side = (o.side ?? 0) + ((aside ? 1 : 0) - (o.side ?? 0)) * (1 - Math.exp(-14 * dt));
    const bash = what === 'bash' ? soft((o.t - 0.62) / 0.14) * (1 - soft((o.t - 0.85) / 0.25)) : 0;
    const step = 0.05 * Math.abs(Math.sin(this.view.L.clock.value * 5.4)) * clamp(o.v / 1.6);
    _q2.setFromAxisAngle(Y, g.yaw + Math.PI - 1.5 * o.side);
    _p.set(g.x, g.y + 0.04 + step, g.z).add(_u.set(0.5 * o.side, 0, 0.72 + 0.6 * bash - 0.3 * o.side).applyAxisAngle(Y, g.yaw + Math.PI));
    this.troupes.lid.put(_m2.compose(_p, _q2, _s.setScalar(1)), what === 'reel' || aside ? TIPPED : STILL, { seed: o.some, eye: what === 'open' ? 2.6 : 0, flash: g.flash * 0.5, tint });
  }
  beam(a, b, r, k, color = HOT) {
    const m = this.beams.find((q) => !q.visible);
    if (!m) return;
    (m.visible = true), m.position.copy(a), m.lookAt(b), m.scale.set(r, r, a.distanceTo(b)), (m.material.uniforms.k.value = k), m.material.uniforms.c.value.set(color);
  }
  spot() {
    const s = this.glow.find((q) => !q.used);
    if (s) (s.used = true), (s.visible = true);
    return s;
  }
  // Where he's looking: out of his eye, down on to the deck, and along it
  throwing(k, dt) {
    const at = { bolt: 0, ball: 0, bunch: 0 };
    let lamp = 0;
    for (let i = 0; i < 3; i++) this.lamps[i].k = 0;
    const live = new Set();
    for (const [id, n, x, y, z, land] of k.sh ?? []) {
      live.add(id);
      const o = this.sung.get(id) ?? this.sung.set(id, { p: V(x, y, z), v: V() }).get(id);
      if (land) o.p.set(x, y, z), (o.land = (o.land ?? 0) + dt);
      else { if (n === 2 || n === 3 || n === 7) o.v.y -= 12 * dt; if (n === 7 && Math.random() < dt * 40) this.crumble(o.p.clone(), [PALE, 0xffffff, 0x3a6cff], 1, 1, 0.08); if (n === 6) { const v = [o.v.x, o.v.y, o.v.z]; wander(v, id, (o.age = (o.age ?? 0) + dt), dt), o.v.set(...v); if (Math.random() < dt * 45) this.crumble(o.p.clone(), WISH, 1, 0.8, 0.1); } o.p.addScaledVector(o.v, dt); if (o.p.distanceTo(_p.set(x, y, z)) > 2.5) o.p.copy(_p); }
      const color = n === 5 ? YELLOW : n === 7 ? PALE : n === 6 ? WISH[id % 3] : HOT;
      if (SMALL.includes(n)) {
        _q2.setFromUnitVectors(Z, _p.copy(o.v).normalize());
        const big = n === 8 ? 2.1 : n === 4 ? 1.5 : 1;
        if (at.bolt < 60) this.bolt.forEach((m) => m.setMatrixAt(at.bolt, _m2.compose(o.p, _q2, _s.setScalar(big)))), at.bolt++;
      } else if (n === 6) {
        // (just light: a bright one, in a bigger soft one, and it breathes)
        const s2 = this.spot(); if (s2) s2.position.copy(o.p), s2.scale.setScalar(0.9), s2.material.color.set(0xffffff);
      } else if (n === 3) { if (at.ball < 14) this.ball.forEach((m) => m.setMatrixAt(at.ball, _m2.compose(o.p, _q2.setFromEuler(_e.set(this.t * 9, this.t * 7, 0)), _s.setScalar(1)))), at.ball++; }
      else if (at.bunch < 12) { const s = o.land ? 1 + 0.9 * o.land + 0.12 * Math.sin(o.land * 40) : 1; this.bunch.forEach((m) => m.setMatrixAt(at.bunch, _m2.compose(_p.copy(o.p).setY(o.p.y + (o.land ? 0.3 : 0)), _q2.setFromEuler(o.land ? _e.set(0, id, 0) : _e.set(this.t * 11, 0, id)), _s.setScalar(s)))), at.bunch++; if (o.land && Math.floor(o.land * 9) !== Math.floor((o.land - dt) * 9)) this.ring(_p.copy(o.p).setY(o.p.y + 0.05), HOT, 2.7, 0.3); }
      const s = this.spot();
      if (s) s.position.copy(o.p), s.scale.setScalar(n === 6 ? 2.7 + 0.5 * Math.sin(this.t * 9 + id) : n === 7 ? 2.4 : n === 3 ? 2 : n === 8 ? 2.6 + 0.4 * Math.sin(this.t * 12.57) : n === 2 ? 1.5 : 1.45), s.material.color.set(color);
      if (lamp < 3) Object.assign(this.lamps[lamp], { k: 1 }), this.lamps[lamp].c.set(color).multiplyScalar(1.6), this.lamps[lamp++].p.copy(o.p);
    }
    if (this.boss?.do !== 'stare') this.lamps[3].k = 0;
    for (const id of this.sung.keys()) if (!live.has(id) && (this.sung.get(id).t = (this.sung.get(id).t ?? 0) + dt) > 0.4) this.sung.delete(id);
    for (const [name, n] of Object.entries(at)) for (const m of this[name]) (m.count = n), (m.instanceMatrix.needsUpdate = true);
  }
  mess(k, dt) {
    for (const s of this.glow) { if (!s.used) s.visible = false; s.used = false; }
    // (his lamps)
    this.crumbs.instanceMatrix.needsUpdate = true;
    for (const [i, o] of this.bits.entries()) {
      if (!o || o.t > o.life) continue;
      (o.t += dt), (o.v.y -= 11 * dt), o.p.addScaledVector(o.v, dt);
      const s = o.t > o.life ? 0 : o.s * (1 - (o.t / o.life) ** 2);
      this.crumbs.setMatrixAt(i, _m2.compose(o.p, _q2.setFromEuler(_e.set(o.t * 9 + i, o.t * 7, i)), _s.set(s, s, s)));
    }
    for (const m of this.rings) { m.t += dt; const u = m.t / m.long; m.visible = u < 1; if (m.visible) m.scale.setScalar(m.big * (0.15 + 0.85 * Math.sqrt(u))), m.material.opacity = 1 - u; }
    const goo = k.go ?? [];
    this.goo.forEach((m, i) => { const g = goo[i]; m.visible = Boolean(g); if (!g) return; const [, x, y, z, t] = g; m.position.set(x, y + 0.03 + i * 0.002, z), m.scale.setScalar(2.25), (m.material.uniforms.k.value = clamp((5 - t) * 3, 0.05, 1) * clamp(t * 1.5, 0.05, 1)); });
  }
  hear(...a) {
    const e = a[4];
    this.view.hear(a[0], a[1], a[2], a[3], e && { x: e.x, z: e.z });
  }

  // --- What the host says's happened. True if that's all there is to it ---
  react(e, mine) {
    const { game } = this;
    const g = game.dogs.get(e.id);
    const at = e.x !== undefined ? V(e.x, e.y ?? g?.y ?? 0, e.z) : g ? V(g.x, g.y, g.z) : V(0, -80, 0); // (gone already: a long way off)
    const near = at && !game.obs ? clamp(1 - at.distanceTo(game.pos) / 20) : 0;
    const shake = (k) => (game.shake = Math.max(game.shake ?? 0, k * near));
    if (this.vurst.react(e, at, g ?? (this.boss && game.dogs.get(this.boss.id)))) return true;
    switch (e.what) {
      case 'bolt': {
        this.sung.set(e.b, { p: V(...e.from), v: V(...e.v) });
        const f = { x: e.from[0], z: e.from[2] };
        if (e.n < 2) this.hear('grenade', 0.4, 0, e.n ? 1.5 : 1.9, f), this.hear('sdLand', 0.35, 0, 1.7, f);
        else if (e.n === 6) this.hear('bell', 0.55, 0, 1.6 + 0.25 * (e.b % 3), f), this.hear('ready', 0.35, 0, 1.6, f);
        else if (e.n === 7) this.hear('throw', 0.7, 0, 0.7, f), this.hear('burn', 0.4, 0, 1.6, f);
        else if (e.n === 8) this.hear('bell', 0.16, 0, 0.5, f); // (it's them singing that you hear: choirsong.js)
        else if (e.n === 4) this.hear('bell', 0.45, 0, 0.7, f);
        else this.hear('throw', 0.9, 0, e.n === 3 ? 0.6 : 0.9, f);
        this.crumble(V(...e.from), [HOT, 0xe4f7ff], 4, 2, 0.06);
        return true;
      }
      case 'bang': {
        if (e.n === 6) { this.sung.delete(e.b), this.party(at, 2.9, e), shake(0.45); if (mine) this.hear('hurt', 0.4, 0, 1.2); return true; }
        const big = e.n === 2 || e.n === 3;
        this.sung.delete(e.b);
        this.crumble(at, e.n === 5 ? [YELLOW, 0xfff3b0] : [HOT, 0xbfeaff, 0x0b3a5a], big ? 26 : 7, big ? 6 : 3, big ? 0.18 : 0.08);
        if (big) this.ring(at.clone().setY(at.y + 0.1), HOT, e.n === 3 ? 2.4 : 2.7), this.hear('bomberBurst', 0.9, 0, 1.3, e), this.hear('grenade', 0.7, 0, 0.9, e), shake(0.4);
        else this.hear('boxBreak', 0.25, 0, 1.6, e);
        if (mine) this.hear('hurt', 0.4, 0, 1.2);
        return true;
      }
      case 'alight': this.hear('burn', 0.9, 0, 1.2, e), this.crumble(at.setY(at.y + 0.3), [PALE, 0xffffff, 0x3a6cff], 14, 4, 0.12); return true;
      case 'light': this.hear('burn', 0.6, 0, 1.7, at), this.hear('sdFlinch', 0.4, 0, 1.4, at); return true;
      case 'flames': return true;
      case 'ward': (this.rang = 1), (this.rungs ??= new Map()).set(e.id, 1), this.hear('bell', 0.35, 0, 2.2, at), at && this.crumble(at.setY(at.y + 1.5), [WARD, 0xffffff], 5, 3, 0.08); return true;
      case 'unward': this.hear('shieldBreak', 1.5, 0, 0.7, e), this.hear('bell', 0.9, 0.05, 0.6, e), this.hear('scream', 0.6, 0, 0.8, e), this.crumble(at.setY(at.y + 1.6), [PALE, 0xffffff], 40, 7, 0.14), this.ring(at.setY(at.y - 1.5), PALE, 4, 0.5), shake(0.3); return true;
      case 'thrown': if (mine) this.hear('knocked', 1.2, 0, 0.7), (game.shake = Math.max(game.shake ?? 0, 0.9)); return true;
      case 'wishes': this.hear('bell', 0.5, 0, 1.1, at), this.hear('bell', 0.4, 0.3, 1.35, at), this.hear('bell', 0.4, 0.6, 1.6, at); return true;
      case 'wall': this.hear('sdLand', 1.4, 0, 0.5, e), this.hear('clang', 1.2, 0.1, 0.4, e), this.hear('organ', 0.5, 0.1, 0.7, e), shake(0.3); return true;
      case 'bud': this.hear('sdLand', 0.6, 0, 1.4, e); return true;
      case 'aim': this.hear('sdFlinch', 0.4, 0, 1.7, at); return true;
      case 'lob': this.hear('sdFlinch', 0.5, 0, 1.2, at); return true;
      case 'dodge': this.hear('swing', 0.7, 0, 0.8, at); return true;
      case 'slot': this.hear('clang', 0.55, 0, 1.3, at); return true;
      case 'bash': this.hear('clang', 0.9, 0, 0.55, at), this.hear('sdLand', 0.8, 0, 0.8, at), shake(0.3); return true;
      case 'aside': this.hear('clang', 1.1, 0, 0.8, at), this.crumble(at.setY(at.y + 1.4), [0xbfeaff, 0x5aa9cc], 10, 4); return true;
      // (Fûtlong: his eye's open; he's stood up; he's done for)
      case 'eye': this.hear('bell', 1.1, 0, 0.35), this.hear('organ', 0.9, 0.05, 0.4), this.hear('throw', 1.2, 0.1, 0.35, at); return true;
      case 'tall': this.hear('sdRoar', 1.7, 0, 0.5), this.hear('thunder', 1, 0, 0.5), shake(0.7); return true;
      case 'dying': bellow(game.sound, { long: 2.3, low: 0.82 }), this.hear('shieldBreak', 1.2, 0, 0.5, at), this.hear('sdRumble', 1.4, 0.2, 0.4), this.hear('sdLand', 2, 3, 0.3, at), this.hear('thunder', 1, 3, 0.4), (game.shake = Math.max(game.shake ?? 0, 0.8)); return true;
      case 'windup': this.hear('sdRear', 0.7, 0, this.boss?.id === e.id ? 0.8 : 1.2, at); return true;
      case 'rush': case 'charge': this.hear('sdRoar', e.what === 'charge' ? 1 : 0.7, 0, e.what === 'charge' ? 0.9 : 1.3, at), shake(0.3); return true;
      case 'jam': this.hear('sdCrash', 1.4, 0, 0.8, at), this.hear('thunder', 1, 0.02, 0.8, at), this.hear('boxBreak', 1.2, 0.05, 0.5, at), shake(0.9), g && this.crumble(V(g.x - Math.sin(g.yaw) * 1.4, 2.4, g.z - Math.cos(g.yaw) * 1.4), [0x9fb2c4, 0x4e5d6c, 0xdfeaf2], 34, 6, 0.24); return true;
      case 'skid': this.hear('clang', 0.8, 0, 0.35, at); return true;
      case 'slam': this.hear('thunder', 1.1, 0, 0.7, at), this.hear('sdLand', 1.2, 0, 0.5, at), shake(0.8), at && this.ring(at.setY(groundUnder(at.x, at.z, 9) + 0.08), 0x9fe0ff, 6, 0.5); return true;
      case 'kick': this.hear('sdLand', 1, 0, 0.7, at), shake(0.4); return true;
      case 'third': this.hear('sdRoar', 1.1, 0, 0.7, at), this.hear('crash', 1, 0.05, 0.7, at), at && this.crumble(at.setY(at.y + 3), [0xdff4ff, 0x8fd0ea, 0xffffff], 44, 7, 0.26); return true;
      case 'vanish': this.hear('sdFlinch', 1, 0, 0.6, at), at && this.crumble(at.setY(at.y + 2.6), [0x9fe0ff, 0xffffff], 40, 6, 0.16); return true;
      case 'gaze': { const g = this.boss && game.dogs.get(this.boss.id); if (g) this.gaze.mark(e.b, g); this.hear('clang', 0.9, 0, 1.6, at), this.hear('bell', 0.9, 0, 1.5, at); return true; }
      // (off they go: and it's loud, wherever you are. “There needs to be a sound that plays when a beam is fired and also when it hits something”: the Groom, Jan 2)
      case 'stare': { const from = this.boss && game.dogs.get(this.boss.id); if (from) this.gaze.loose(from); const big = this.gaze.lines.some((l) => l.many > 0); this.hear('scream', big ? 1.5 : 0.9, 0, big ? 0.45 : 0.75), this.hear('burn', 0.9, 0.02, 0.6), this.hear('throw', 1.2, 0, big ? 0.4 : 0.7), big && (this.hear('sdRoar', 1.3, 0.04, 0.45), this.hear('thunder', 0.8, 0, 0.9)), shake(big ? 0.6 : 0.2); return true; }
      case 'facehit': {
        const p = V(e.x, e.y, e.z), big = e.big > 0;
        this.gaze.faces.off(e.n, [e.x, e.y, e.z]);
        this.hear('grenade', big ? 1.9 : 1, 0, big ? 0.55 : 1, e), this.hear('bomberBurst', big ? 1.5 : 0.6, 0.02, big ? 0.6 : 1.3, e), this.hear('scream', big ? 0.9 : 0.5, 0.05, big ? 0.7 : 1.4, e), big && this.hear('thunder', 0.9, 0.03, 0.7);
        if (e.on === 'wall') this.hear('crash', big ? 1.3 : 0.6, 0.03, 0.8, e);
        if (e.on === 'orb') this.hear('shieldBreak', big ? 1.3 : 0.6, 0.03, big ? 0.6 : 1.3, e);
        this.crumble(p, [BURNING, 0xffffff, 0x7a1060], big ? 54 : 18, big ? 11 : 6, big ? 0.24 : 0.13), this.ring(p.clone(), BURNING, big ? 6.5 : 2.6, 0.4), big && this.ring(p.clone().setY(e.y + 0.3), 0xffffff, 4, 0.25);
        shake(big ? 0.8 : 0.3); return true;
      }
      case 'undone': this.hear('shieldBreak', 1.6, 0, 0.6, at), at && this.crumble(at.clone().setY(at.y + 1.4), [BURNING, 0xffffff, BURNING], 44, 10, 0.22), at && this.ring(at.clone().setY(at.y + 0.2), BURNING, 7, 0.45); return true;
      // (not enough of you: it's rattled her, and no more than that)
      case 'singed': (this.rungs ??= new Map()).set(e.id, 1), this.hear('clang', 1, 0, 0.9 + 0.5 * e.k, at), this.hear('shieldBreak', 0.4, 0.05, 1.8, at), at && this.crumble(at.clone().setY(at.y + 1.4), [BURNING, 0xffffff], 8, 5, 0.12); return true;
      case 'smash': this.hear('boxBreak', 1.4, 0, 0.7, at), this.hear('crash', 1.1, 0, 0.8, at), shake(0.6); return false; // (tiersview.js has the crate)
      case 'sing': this.note(e, at, mine); return true;
      case 'flat': this.quiet(e.id), this.hear('sour', 0.9, 0, 1.5, at), at && this.crumble(at.setY(at.y + 1.6), [0xffffff, 0x9fe0ff], 12, 3); return true;
      case 'note': if (e.hit) { this.quiet(e.id); const p = this.view.where(e.p); if (p) this.crumble(V(p.x, p.y + 1.1, p.z), [HOT, 0xffffff], 16, 4, 0.1); this.hear('scream', 0.7, 0, 1.5, { x: e.from[0], z: e.from[2] }), this.hear('grenade', 0.8, 0, 1.4, { x: e.from[0], z: e.from[2] }); if (mine) (game.shake = Math.max(game.shake ?? 0, 0.5)), this.hear('bell', 1.1, 0, 0.45); return true; } return false;
      case 'dome': this.hear('sdRumble', 0.9, 0, 0.8, e), this.hear('bell', 0.9, 0.7, 0.45, e); return true;
      case 'glass': { this.hear('sdRumble', 1.2, 0, 1.5, e), this.hear('shieldBreak', 1.2, 0.3, 0.5, e), this.hear('bell', 0.9, 0.3, 0.45, e); const R = 3; for (let n = 0; n < 9; n++) { const a = n * 0.7; this.crumble(V(e.x + Math.sin(a) * R * 0.8, e.y + 0.6 + (n % 3) * 0.9, e.z + Math.cos(a) * R * 0.8), [0x0a1a28, 0xbfeaff, 0x7fc8e8], 9, 4, 0.2, 1.4); } shake(0.6); return true; }
      case 'crack': this.hear('boxBreak', 0.4, 0, 1.5, at); return true;
      case 'shell': this.hear('shieldBreak', 1.1, 0, 0.9, e), this.hear('boxBreak', 1, 0.02, 0.8, e), this.crumble(at.setY(at.y + 1.4), [0xffffff, 0xe6f2f8, 0xbfd6e2], 40, 6, 0.2), this.ring(at.setY(at.y - 1.3), 0xffffff, 2.6), shake(0.25); return true;
      case 'mustard': this.hear('squirt', 1.3, 0, 0.8, e), this.hear('turned', 0.9, 0.05, 1, e), this.crumble(at.setY(at.y + 1.3), [YELLOW, 0xffe88a, 0xd89a00], 30, 5, 0.17); if (e.id && g?.kind === COUPLE) (this.rows ??= new Map()).set(e.id, this.t + 4), this.partner(e.id); return true;
      case 'goo': this.hear('squirt', 1, 0, 0.5, e), this.hear('acid', 1, 0.05, 0.8, e), this.crumble(at.setY(at.y + 0.9), [GREEN, 0x5fae1c, 0xd8ffa0], 26, 4, 0.18); return true;
      case 'melt': this.hear('acid', 0.5, 0, 1.4, at); return true;
      case 'cork': this.hear('popBig', 1.6, 0, 0.8, e), this.hear('fizzing', 0.8, 0, 1.2, e), this.hear('grenade', 0.6, 0, 1.5, e), this.crumble(at.setY(at.y + 1), [PINK, 0xffc4e4, 0xffffff], 50, 8, 0.17, 1.5), this.ring(at.setY(at.y - 0.9), PINK, 3.4, 0.5), shake(0.3); (this.corked ??= new Set()).add(e.id); return true;
      case 'slap': this.hear('hurt', 0.7, 0, 0.6, at), at && this.crumble(at.setY(at.y + 2.3), [YELLOW, 0xffffff], 8, 3, 0.1); return true;
      case 'widow': this.hear('scream', 1.4, 0, 0.5, at), this.hear('sdRoar', 1, 0.1, 1.3, at), shake(0.5); return true;
      case 'couple': this.hear('organ', 0.6, 0, 0.8), this.hear('sdRumble', 0.8, 0, 0.8, at); return true;
      case 'full': this.hear('bomberFuse', 1, 0, 0.7, at), this.hear('sdBurp', 0.8, 0.1, 0.8, at); return true;
      case 'swell': return true;
      case 'gluttonous': this.hear('bomberBurst', 1.4, 0, 0.8, e), this.hear('splat', 1.2, 0, 0.6, e), this.crumble(at.setY(at.y + 0.8), [0xffffff, 0xf6d9e2, 0x9fe0ff, 0xf2e6c8], 60, 8, 0.24, 1.3), this.ring(at.setY(at.y - 0.7), 0xffffff, 4.2, 0.5), shake(0.7); return true;
      case 'trip': this.hear('knocked', 0.5, 0, 1.4, at), this.hear('sdLand', 0.4, 0.2, 1.6, at); return true;
      case 'hat': this.hear('bell', 0.5, 0, 1.9, at); return true;
      case 'tug': { const f = { x: PLUG.x, z: PLUG.z }; this.hear('sdSlurp', 0.8, 0, 1.4, f), this.hear('sour', 0.8, 0, 0.7, f), this.crumble(V(PLUG.x, PLUG.y + 1.4, PLUG.z + 0.6), [0xff8a3a, 0xffffff], 14, 5, 0.12); return true; }
      case 'slip': { const o = this.orbs.where(e.id); if (o) this.orbs.hit(e.id, _p.set(e.x + (o.position.x - e.x) * 0.15, o.position.y + 1.1, e.z + (o.position.z - e.z) * 0.15)); this.crumble(V(e.x, 1.1, e.z), [0x6bccff, 0xffffff], 8, 4, 0.14), this.hear('sour', 0.45, 0, 1.5, e); return true; }
      case 'marked': this.orbs.mark(e.id, e.long), this.hear('sour', 0.9, 0, 0.6, at), this.hear('bell', 0.6, 0, 0.4, at); return true;
      case 'overture': this.song.overture(e.long), this.hear('thunder', 1, 0, 0.4), this.hear('organ', 0.9, 0.4, 0.5); return true;
      case 'phrase': this.song.phrase(e); return true;
      // (all six of them: she's open)
      case 'hushed': this.hear('shieldBreak', 1.8, 0, 0.5), this.hear('sdRoar', 1.3, 0.1, 0.8, at), this.hear('bell', 1, 0, 0.5), at && (this.crumble(at.clone().setY(at.y + 3), [WARD, 0xffffff], 70, 10, 0.22), this.ring(at.clone().setY(at.y + 2), WARD, 9, 0.6)), shake(0.6); return true;
      // (she's hurt, and the cake comes on)
      case 'lurch': this.hear('thunder', 1.3, 0, 0.55), this.hear('grenade', 0.9, 0.1, 0.5), this.hear('ready', 0.9, 0.1, 0.7), shake(1); return true;
      case 'summon': this.hear('organ', 1, 0, 0.7), this.hear('sdRoar', 0.7, 0, 1.1, at), at && this.crumble(at.setY(at.y + 4), [0x9fe0ff, 0xffffff], 40, 6, 0.16); return true;
      case 'muster': this.hear('sdRumble', 1.3, 0, 0.6), this.hear('thunder', 0.7, 0.1, 0.6), (game.shake = Math.max(game.shake ?? 0, 0.4)); return true;
      case 'rift': this.hear('sdRumble', 0.6, 0, 1.3, e), this.hear('sdFlinch', 0.4, 0.1, 0.6, e), this.crumble(V(e.x, e.y + 1.2, e.z), [0x9fe0ff, 0x0a1a28], 16, 4, 0.14); return false;
      case 'shut': this.hear('clang', 1.4, 0, 0.45, e), this.hear('sdFlinch', 0.8, 0, 0.6, e), this.crumble(V(e.x, e.y + 1.3, e.z), [0x9fe0ff, 0xffffff, 0x0a1a28], 40, 7, 0.16), this.ring(V(e.x, e.y + 0.2, e.z), 0x9fe0ff, 3.4, 0.5), shake(0.35); return true;
      case 'perch': this.hear('bell', 0.7, 0, 0.5, e); return true;
      case 'pull': (this.pulled = this.t), this.hear('thunder', 1, 0, 0.6), this.hear('ready', 1.2, 0, 0.3), (game.shake = Math.max(game.shake ?? 0, 0.5)); return false;
      case 'swept': this.lost.add(e.id), this.swept(e); return true;
      case 'lost': if (e.kind === SPACER) { this.lost.add(e.id), this.hear('scream', 0.8, 0, 1.5, e); return true; } return false;
    }
    return false;
  }
  partner(id) {
    const me = this.game.dogs.get(id);
    for (const [k, g] of this.game.dogs) if (k !== id && g.kind === COUPLE && Math.hypot(g.x - me.x, g.z - me.z) < 4) this.rows.set(k, this.t + 1.6);
  }
  // One of a Well-wisher's, where it's got to: light, and glass, and a ring as far as it reaches
  party(at, r, e) {
    this.crumble(at.clone().setY(at.y + 0.4), WISH, 46, 8, 0.15, 1.1), this.ring(at.clone().setY(at.y + 0.1), HOT, r, 0.45), this.ring(at.clone().setY(at.y + 0.12), WISH[1], r * 0.75, 0.35);
    this.hear('shieldBreak', 0.8, 0, 1.3, e), this.hear('bell', 0.7, 0, 0.9, e), this.hear('popBig', 0.5, 0, 0.7, e);
  }
  // Its note: it climbs for as long as it takes, and you can tell where from
  note(e, at, mine) {
    this.quiet(e.id);
    const { ctx } = this.game.sound ?? {};
    if (!ctx || ctx.state !== 'running' || !at) return;
    const [o, o2, g] = [ctx.createOscillator(), ctx.createOscillator(), ctx.createGain()];
    const pan = ctx.createStereoPanner?.();
    const t = ctx.currentTime;
    const cam = this.game.camera;
    const side = _p.copy(at).sub(cam.position).applyQuaternion(_q2.copy(cam.quaternion).invert()).normalize().x;
    (o.type = 'triangle'), (o2.type = 'sine');
    for (const [q, k] of [[o, 1], [o2, 1.498]]) q.frequency.setValueAtTime(230 * k, t), q.frequency.exponentialRampToValueAtTime(930 * k, t + 2), q.connect(g);
    const loud = (mine ? 0.13 : 0.05) * (this.game.sound.level ?? 1);
    g.gain.setValueAtTime(0.0001, t), g.gain.exponentialRampToValueAtTime(loud * 0.35, t + 0.15), g.gain.exponentialRampToValueAtTime(loud, t + 1.95), g.gain.linearRampToValueAtTime(0, t + 3.4);
    if (pan) (pan.pan.value = clamp(side, -0.9, 0.9)), g.connect(pan), pan.connect(this.game.sound.bed ?? ctx.destination);
    else g.connect(this.game.sound.bed ?? ctx.destination);
    o.start(t), o2.start(t), o.stop(t + 3.5), o2.stop(t + 3.5);
    (this.notes ??= new Map()).set(e.id, { o, o2, g });
  }
  quiet(id) {
    const n = this.notes?.get(id);
    if (!n) return;
    const t = this.game.sound.ctx.currentTime;
    n.g.gain.cancelScheduledValues(t), n.g.gain.setTargetAtTime(0, t, 0.02);
    for (const o of [n.o, n.o2]) try { o.stop(t + 0.15); } catch { /* (it has) */ }
    this.notes.delete(id);
  }
  // One that's been killed (decksview.js killed). True if it doesn't go into its own eye: the Franks never did
  killed(e) {
    this.quiet(e.id), this.song.quiet(e.id);
    if (e.kind !== SPACER) return false;
    this.lost.add(e.id);
    const o = this.all.get(e.id);
    this.game.burstChunks(e.x, e.y, e.z, e.dx ?? 0, e.dz ?? 0, 12, 3);
    if (o?.hat) this.franks.off(e.x, e.y, e.z);
    this.crumble(V(e.x, e.y + 1, e.z), [0xe3e8ee, 0xe2b06a, 0xb5452f], 18, 5, 0.14);
    this.hear('frankDie', 1, 0, 0.9 + 0.3 * Math.random(), e), this.hear('splat', 0.7, 0, 1.1, e);
    return true;
  }
  // The magnet's on, and that was everybody: up they go
  swept(e) {
    this.song.quiet(e.id);
    if (e.kind === SPACER) return void (this.kept ??= []).push({ x: e.x, y: e.y, z: e.z, yaw: Math.PI, do: 'stuck', t: 0, v: 0, id: some(e.id), hat: 0, to: this.up(7 * some(e.id + 1)) });
    this.view.killed({ id: e.id, what: 'lost', x: e.x, y: e.y, z: e.z, dx: 0, dz: -2, kind: e.kind });
  }
  ping(id, p) {
    this.orbs.hit(id, p);
  }
  reset() {
    this.song.hush();
    (this.lids = []), (this.kept = []), (this.franks.loose = []), this.all.clear(), this.lost.clear(), (this.pulled = -9);
    for (const id of [...(this.notes?.keys() ?? [])]) this.quiet(id);
  }
  dispose() {
    this.reset();
    for (const t of Object.values(this.troupes)) t.dispose();
    this.franks.dispose?.();
    this.vurst.dispose(), this.wards.dispose();
    for (const o of this.own) o.dispose();
    this.root.removeFromParent();
  }
}
const Y = V(0, 1, 0);
const Z = V(0, 0, 1);
const STILL = new Pose(3);
const TIPPED = new Pose(3);
TIPPED.turn(0, 0.25, 0, 0.35);
const [_p, _s, _u, _w, _c, _e] = [V(), V(1, 1, 1), V(), V(), new THREE.Color(), new THREE.Euler()];
const [_q, _q2, _m, _m2] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Matrix4(), new THREE.Matrix4()];
void B;
