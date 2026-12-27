// Level 3's decks, drawn (decks.js, lords.js have the rules; deckplan.js where everything is). The same station as the jumps, in the same light: what it's made of, the sky, the cult, the
// suits and the jets are leapslook.js's own, borrowed while you're here. Only what you see. (With ?look=0 there's none of that to borrow, so there's nothing to see here either.)
// One colour's new, and it means one thing: amber is “hit this”, and nothing else out here's ever amber. The knife, whichever shoulder still needs cutting, and the back of a head that
// somebody ought to be hitting. The plan said the knife had to stand out from all that pale blue. All of how it looks is Claude's, NOT approved
import * as THREE from 'three';
import { anteroom } from './anteroom.js';
import { Checkpoints } from './checkpoints.js';
import { Devoted } from './devoted.js';
import { ALTAR, DECKS, DECK_AID, IN, OUT, ROOM, STANDS, WAYS } from './deckplan.js';
import { ACTS, CLOCK } from './decks.js';
import { BEARER, CHASING, CLIMBING, KNEELER, RECOVERING, SHAMBLING, SINGER, STAGGERED, WATCHER, WINDING } from './horde.js';
import { F } from './finale.js';
import { armour } from './ascend.js';
import { rifleSound } from './riflesound.js';
import { Implosions, gulp } from './implode.js';

import { Jetstream } from './jetstream.js';
import { Swarm } from './leapsswarm.js';
import { levelSong } from './levelsong.js';
import { T as RULES, readLord } from './lords.js';
import { fitted } from './props.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const AMBER = 0xffa028;
const LAMPS = 14; // (leapslook.js: how many lights the station's lit by at once)
const NAMES = { carver: 'Vurst', starer: 'Fûtlong', master: 'Ghrill' };
const SHAPE = { carver: 'carver', starer: 'starer', master: 'choirmaster' };
const SIZE = { carver: [1.1, 0.6], starer: [1.08, 0.6], master: [1.02, 1.02] };
const NOTES = [0, 3, 7, 10, 14]; // (the Choir: a note for each place in the row, so you can hum it)

export class DecksView {
  // L: the jumps' view (leapslook.js); cake: the opening's (opening.js)
  constructor(game, L, cake) {
    Object.assign(this, { game, L, own: [], lamps: [], on: false });
    this.root = new THREE.Group();
    this.root.visible = false;
    game.scene.add(this.root);
    this.still();
    this.candles();
    this.points = new Checkpoints(game, this.root, [...DECKS.map((o) => [...o.rail, 0]), [ALTAR.x, ALTAR.h, ALTAR.z, 0], [...ROOM.rail, 0]]);
    this.pointLamp = this.lamp(V(0, -9999, 0), 0xa838ff, 9, 1.8);
    const { cult } = L;
    this.swarm = new Swarm(game, cult, 110, { uniforms: L.air_, glsl: L.airGlsl });
    this.pray = new Devoted(game, 48);
    this.root.add(this.swarm.root, this.pray.root);
    this.ends = new Implosions(cult, this.root, 1);
    this.endLamps = [0, 1, 2].map(() => Object.assign(this.lamp(V(0, -9999, 0), 0x9fe0ff, 14, 2), { k: 0 }));
    this.pool = new Map(); // which shape → [what's drawn, for one of them]
    this.who = new Map(); // a hotdog's id → what's drawn for it
    this.poses = new Map(); // and where it was last, for how it goes
    this.lost = new Map();
    this.marks = Array.from({ length: 5 }, () => this.sprite(AMBER, 8));
    this.eyeLamps = [0, 1, 2].map(() => Object.assign(this.lamp(V(0, -9999, 0), 0xbfeaff, 12, 1.2), { k: 0 }));
    this.blade();
    this.beams();
    this.hymns = Array.from({ length: 24 }, () => this.sprite(0xbfeaff, 6)); // (what the Choir and Ghrill sing at you, on the last deck: finale.js)
    this.hymnLamps = [0, 1].map(() => Object.assign(this.lamp(V(0, -9999, 0), 0x9fe0ff, 7, 1.6), { k: 0 }));
    this.sung = new Map();
    // (and the rifles' shots, out here: rifles.js. A line of light from the end of it to wherever it went, gone in a moment)
    const beam = this.keep(new THREE.BoxGeometry(1, 1, 1).translate(0, 0, -0.5));
    this.bolts = Array.from({ length: 48 }, () => { const m = new THREE.Mesh(beam, this.keep(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }))); m.visible = false, (m.frustumCulled = false), (m.renderOrder = 6), (m.t = 9), this.root.add(m); return m; });
    this.nextBolt = 0;
    this.muzzle = Object.assign(this.lamp(V(0, -9999, 0), 0xffffff, 7, 1), { k: 0 }); // (the light off the end of yours as it fires)
    this.shards();
    this.aid();
    if (cake) (this.cake = cake.clone(true)), (this.cake.visible = false), this.root.add(this.cake), this.cake.traverse((o) => (o.visible = true)), (this.cake.visible = false);
    this.cakeLamp = this.lamp(V(0, -9999, 0), 0xffd9a0, 60, 0);
    this.hud();
    this.root.traverse((o) => (o.userData.moves = true));
  }
  keep(o) {
    this.own.push(o);
    return o;
  }
  lamp(p, color, r, k = 1) {
    const o = { p, c: new THREE.Color(color).multiplyScalar(k), r, k: 1 };
    this.lamps.push(o);
    return o;
  }
  sprite(color, order = 5) {
    const o = new THREE.Sprite(this.keep(new THREE.SpriteMaterial({ map: this.L.cult.flare, color, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, depthTest: order < 8, fog: false })));
    (o.visible = false), (o.renderOrder = order);
    this.root.add(o);
    return o;
  }

  // --- What never moves ---
  still() {
    const { L } = this;
    const hull = new THREE.Color(L.look.hull);
    const tone = (k, kind = 0) => [hull.r * k, hull.g * k, hull.b * k, kind];
    const list = [];
    const turn = new THREE.Quaternion();
    const box = (x0, x1, y0, y1, z0, z1, t = tone(1), q = turn) => list.push([new THREE.Matrix4().compose(V((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), q, V(x1 - x0, y1 - y0, z1 - z0)), t]);
    const beam = (a, b, w, t) => { const [p, q] = [V(...a), V(...b)]; list.push([new THREE.Matrix4().compose(p.clone().lerp(q, 0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), q.clone().sub(p).normalize()), V(w, p.distanceTo(q), w)), t]); };
    const was = L.rounds;
    L.rounds = { p: [], n: [], u: [], t: [] };
    const can = (a, b, r, k = 1) => {
      const [p, q] = [V(...a), V(...b)];
      const long = p.distanceTo(q);
      const way = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), q.clone().sub(p).normalize());
      const at = p.clone().lerp(q, 0.5).toArray();
      L.round(new THREE.CylinderGeometry(r, r, long, 18).applyQuaternion(way).translate(...at), tone(k), [r * 6.4, long]);
      for (let i = 0; i <= Math.round(long / 7); i++) L.round(new THREE.CylinderGeometry(r * 1.03, r * 1.03, 0.5, 18).translate(0, -long / 2 + (i * long) / Math.round(long / 7), 0).applyQuaternion(way).translate(...at), tone(0.45 * k), [r * 6.4, 0.5]);
    };
    DECKS.forEach(({ x0, x1, z0, z1 }, n) => {
      // the deck: plates, some of them not quite the same as the next, and none of them higher than where your feet are
      const S = 4;
      for (let x = x0; x < x1 - 0.1; x += S) for (let z = z0; z < z1 - 0.1; z += S) { const id = x * 31 + z * 17 + n; box(x, Math.min(x1, x + S), -0.5, -0.012 * Math.floor(3 * some(id, 1)), z, Math.min(z1, z + S), tone(0.8 + 0.5 * some(id, 2), 4)); }
      box(x0 + 0.3, x1 - 0.3, -1, -0.5, z0 + 0.3, z1 - 0.3, tone(0.6));
      // (the edge of it, torn: bits sticking out and hanging down, all of it under your feet)
      for (const [w, at] of [[z1 - z0, (s) => [x0, z0 + s]], [z1 - z0, (s) => [x1, z0 + s]], [x1 - x0, (s) => [x0 + s, z0]], [x1 - x0, (s) => [x0 + s, z1]]]) for (let s = 0.4; s < w; s += 1.1) {
        const id = s * 7 + w + n * 5 + at(0)[0];
        const [x, z] = at(s);
        const long = 0.4 + 1.8 * some(id, 3) ** 2;
        beam([x, -0.25, z], [x + 0.7 * (some(id, 4) - 0.5), -0.3 - long, z + 0.7 * (some(id, 5) - 0.5)], 0.08 + 0.34 * some(id, 6), tone(0.3 + 0.6 * some(id, 7)));
      }
      // what it's stood on
      const m = (z0 + z1) / 2;
      can([x0 - 5, -7, m], [x1 + 5, -7, m], 5.5, 0.8), can([0, -8, z0 - 4], [0, -8, z1 + 4], 4.5, 0.7);
      for (const e of [x0 + 3, x1 - 3]) for (const z of [z0 + 4, z1 - 4]) beam([e, -1, z], [e * 0.7, -8, z], 0.5, tone(0.6));
      // and solar wings, a long way out either side: two blankets, and what holds them
      for (const e of [-1, 1]) for (const z of [m - 9, m + 9]) {
        const from = e < 0 ? x0 - 9 : x1 + 9;
        beam([e < 0 ? x0 - 3 : x1 + 3, -6, m], [from, -4, z], 0.5, tone(0.7));
        list.push([new THREE.Matrix4().compose(V(from + e * 17, 5 + 4 * some(z, 8), z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0.9, 0, e * 0.22)), V(34, 9, 0.12)), tone(1, 2)]);
      }
    });
    // the ways between: a module you go through the middle of
    WAYS.forEach(([z0, z1], i) => {
      const W = 2.2;
      box(-W, W, -0.6, 0, z0, z1, tone(0.75, 4));
      for (const e of [-1, 1]) box(e < 0 ? -W - 0.4 : W, e < 0 ? -W : W + 0.4, -1, 3.4, z0, z1, tone(0.8));
      box(-W - 0.4, W + 0.4, 3.4, 3.8, z0, z1, tone(0.7));
      const mid = (z0 + z1) / 2;
      for (const e of [-1, 1]) can([e * 5.2, 0.6, z0 + 0.6], [e * 5.2, 0.6, z1 - 0.6], 2.6, 0.9);
      can([0, 6.2, z0 + 0.6], [0, 6.2, z1 - 0.6], 2.4, 0.9);
      this.lamp(V(0, 2.6, mid), L.look.inner, 8, 0.9);
      // (a frame round each end)
      for (const z of [z0 - 0.08, z1 + 0.08]) for (const e of [-1, 1]) box(e < 0 ? -W - 0.7 : W, e < 0 ? -W : W + 0.7, 0, 4.1, z - 0.2, z + 0.2, tone(0.4));
      for (const z of [z0 - 0.08, z1 + 0.08]) box(-W - 0.7, W + 0.7, 3.4, 4.1, z - 0.2, z + 0.2, tone(0.4));
      void i;
    });
    // what's been dragged out on to the last deck to hide behind (finale.js): bits of the station, each with a pale edge round the top so you can see how high it is
    for (const [x0, x1, z0, z1, h] of STANDS) {
      const id = x0 * 13 + z0 * 7;
      box(x0, x1, 0, h - 0.1, z0, z1, tone(0.5 + 0.25 * some(id, 1)));
      box(x0 - 0.06, x1 + 0.06, h - 0.1, h, z0 - 0.06, z1 + 0.06, tone(1.4));
      for (const z of [z0 + 0.25, z1 - 0.25]) box(x0 - 0.03, x1 + 0.03, h * 0.45, h * 0.45 + 0.12, z - 0.03, z + 0.03, tone(0.35));
    }
    // the module for experiments, behind the altar: where the magnet goes. Tall, and round
    const end = DECKS[2].z0;
    can([0, -26, end - 11], [0, 22, end - 11], 8.5, 1), can([-26, 3, end - 11], [26, 3, end - 11], 3.4, 0.8);
    for (const e of [-1, 1]) beam([e * 5, 0.2, end - 1], [e * 5, 11, end - 4], 0.55, tone(0.6)), beam([e * 5, 11, end - 4], [0, 15, end - 5], 0.55, tone(0.6));
    // and the altar: bits of the station, with a cloth of old icing run down over it
    const { x, z, w, d, h } = ALTAR;
    box(x - w, x + w, 0, h * 0.86, z - d, z + d, tone(0.55)), box(x - w - 0.15, x + w + 0.15, h * 0.86, h, z - d - 0.15, z + d + 0.15, tone(1.5));
    for (let i = 0; i < 26; i++) { const s = i / 25; const at = x - w + 2 * w * s; const long = 0.15 + 0.5 * some(i, 41); box(at - 0.11, at + 0.11, h * 0.86 - long, h * 0.9, z + d + 0.06, z + d + 0.17, tone(1.5)); }
    const mesh = (all) => {
      const g = L.cube.clone();
      g.setAttribute('tone', new THREE.InstancedBufferAttribute(new Float32Array(all.flatMap(([, t]) => t)), 4));
      if (!this.stone) {
        // (a corner of a plate right level with your eye can't be snapped to the pixels: it'd throw the whole plate over everything. There are a lot of corners round your feet in here)
        this.stone = L.stone({});
        this.stone.vertexShader = this.stone.vertexShader.replace('gl_Position.w > 0.', 'gl_Position.w > .08');
      }
      const m = new THREE.InstancedMesh(g, this.stone, all.length);
      all.forEach(([o], i) => m.setMatrixAt(i, o));
      m.frustumCulled = false;
      this.root.add(m);
      return m;
    };
    mesh(list);
    const g = L.weld(L.rounds);
    L.rounds = was;
    this.root.add(g);
    // the doors: a slab in each, that's there or it isn't (they go with a bang: open(), below)
    this.doors = [...WAYS.map(([z0], i) => [IN[i], z0, z0 + 0.4]), ...WAYS.slice(1).map(([, z1], i) => [OUT[i], z1 - 0.4, z1])].map(([gate, z0, z1]) => {
      const all = [];
      for (let k = 0; k < 6; k++) all.push([new THREE.Matrix4().compose(V(0, 0.29 + k * 0.57, (z0 + z1) / 2 + 0.05 * (k % 2 ? 1 : -1)), turn, V(4.4, 0.54, 0.4)), tone(k % 2 ? 0.5 : 0.75)]);
      return { gate, z: (z0 + z1) / 2, m: mesh(all), shut: true };
    });
    // (and the room before all of it)
    this.doors.push(anteroom(L, this.root, this.stone, this.lamps, (o) => this.keep(o)));
    for (const o of DECKS) for (const x of [o.x0 + 1, o.x1 - 1]) for (const z of [o.z0 + 1, (o.z0 + o.z1) / 2, o.z1 - 1]) this.lamp(V(x, 1.4, z), L.look.neon, 11, 1.7).burn = x + z * 3;
    this.altarLamp = this.lamp(V(0, 2.4, ALTAR.z + 1.6), L.look.neon, 13, 2.2);
  }

  // The cult's candles, burning blue, as on the jumps (leapshorror.js): round the edges, on the altar, and a ring of ten round each of the three. Those go out
  candles() {
    const { rides } = this.L.horror;
    const at = [];
    for (const o of DECKS) for (const [x, z] of [[o.x0, o.z0], [o.x1, o.z0], [o.x0, o.z1], [o.x1, o.z1], [o.x0, (o.z0 + o.z1) / 2], [o.x1, (o.z0 + o.z1) / 2]]) for (let k = 0; k < 4; k++) { const id = x * 3 + z + k; at.push([x - Math.sign(x) * (0.4 + 0.9 * some(id, 21)), 0, z + (z === o.z0 ? 1 : z === o.z1 ? -1 : 0) * (0.4 + 0.9 * some(id, 22)) + (some(id, 23) - 0.5) * 0.8, 0.15 + 0.4 * some(id, 24)]); }
    for (let k = 0; k < 12; k++) { const e = k % 2 ? 1 : -1; at.push([ALTAR.x + e * (1.5 + 1.5 * some(k, 31)), ALTAR.h, ALTAR.z + (some(k, 32) - 0.5) * 2, 0.2 + 0.45 * some(k, 33)]); }
    this.rings = DECKS[2].lords.map(([what, x, z]) => {
      const from = at.length;
      for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; at.push([x + Math.sin(a) * 3.1, 0, z + Math.cos(a) * 3.1, 0.34]); }
      return { what, from, lit: 10, lamp: this.lamp(V(x, 1, z), this.L.look.neon, 10, 2.2) };
    });
    this.sticks = at;
    this.wax = new THREE.InstancedMesh(rides[0].geometry, rides[0].material, at.length);
    const g = new THREE.PlaneGeometry(1, 1).translate(0, 0.42, 0);
    g.setAttribute('own', new THREE.InstancedBufferAttribute(new Float32Array(at.map((_, i) => some(i, 35))), 1));
    this.flames = new THREE.InstancedMesh(this.keep(g), rides[1].material, at.length);
    at.forEach(([x, y, z, h], i) => (this.wax.setMatrixAt(i, _m.makeScale(0.055, h, 0.055).setPosition(x, y, z)), this.flame(i, 1)));
    for (const o of [this.wax, this.flames]) (o.frustumCulled = false), this.root.add(o);
  }
  flame(i, k) {
    const [x, y, z, h] = this.sticks[i];
    this.flames.setMatrixAt(i, _m.makeScale(k * 0.17, k * 0.17, k * 0.17).setPosition(x, y + h, z));
    this.flames.instanceMatrix.needsUpdate = true;
  }

  // The knife: as long as you are. Amber, as nothing else is
  blade() {
    const s = new THREE.Shape();
    s.moveTo(0, 0), s.lineTo(0.2, 0.06), s.lineTo(0.2, 1), s.quadraticCurveTo(0.17, 1.3, 0, 1.44), s.lineTo(0, 0);
    this.knife = new THREE.Group();
    const flat = this.keep(new THREE.MeshBasicMaterial({ color: 0xffc46a, side: THREE.DoubleSide, fog: false }));
    const grip = this.keep(new THREE.MeshBasicMaterial({ color: 0x3a2208, fog: false }));
    const b = new THREE.Mesh(this.keep(new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false })), flat);
    const h = new THREE.Mesh(this.keep(new THREE.BoxGeometry(0.09, 0.36, 0.07)), grip);
    h.position.set(0.09, -0.18, 0.01);
    this.knife.add(b, h);
    this.root.add(this.knife);
    this.knifeGlow = this.sprite(AMBER);
    this.knifeLamp = Object.assign(this.lamp(V(0, -9999, 0), AMBER, 8, 2), { k: 0 });
  }
  // What the Starer's looking down, at whoever it's looking at; and the bubble nothing gets through, round Ghrill
  beams() {
    const g = this.keep(new THREE.CylinderGeometry(1, 0.12, 1, 14, 1, true).rotateX(-Math.PI / 2).translate(0, 0, 0.5));
    const see = (vert, frag, side = THREE.DoubleSide) => this.keep(new THREE.ShaderMaterial({ uniforms: { time: this.L.clock, k: { value: 0 } }, transparent: true, depthWrite: false, side, blending: THREE.AdditiveBlending, vertexShader: `varying vec3 vL; varying vec3 vN; varying vec3 vP; void main() { vL = position; vec4 v = modelViewMatrix * vec4(position, 1.); vP = v.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * v; } ${vert}`, fragmentShader: `uniform float time; uniform float k; varying vec3 vL; varying vec3 vN; varying vec3 vP; void main() { ${frag} }` }));
    this.gazes = [0, 1, 2, 3, 4, 5].map(() => { const m = new THREE.Mesh(g, see('', 'float a = (.1 + .5 * k) * (.55 + .45 * sin(vL.z * 26. - time * (6. + 16. * k))) * (1. - .55 * vL.z); a = floor(a * 7.) / 7.; gl_FragColor = vec4(mix(vec3(.2, .6, .85), vec3(1.), k * k) * a, 1.);')); m.visible = false, (m.frustumCulled = false), (m.renderOrder = 4), this.root.add(m); return m; });
    this.bubble = new THREE.Mesh(this.keep(new THREE.IcosahedronGeometry(1, 3)), see('', 'float f = 1. - abs(dot(normalize(vN), normalize(-vP))); float a = pow(f, 2.5) * .55 + .12 * step(.93, sin(vL.y * 24. + time * 2.)); a += k * .7 * f; a = floor(a * 7.) / 7.; gl_FragColor = vec4(vec3(.16, .5, .68) * a, 1.);', THREE.FrontSide));
    (this.bubble.visible = false), (this.bubble.renderOrder = 4), this.root.add(this.bubble);
  }
  // Bits: off a shell that's been cut, a door that's gone, or what a great fist's come down on
  shards() {
    const n = (this.many = 90);
    this.bits = new THREE.InstancedMesh(this.L.cube, this.keep(new THREE.MeshBasicMaterial({ fog: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })), n);
    this.bits.frustumCulled = false;
    this.flying = Array.from({ length: n }, () => ({ t: 9, life: 1, p: V(), v: V(), s: 0.1 }));
    for (let i = 0; i < n; i++) this.bits.setMatrixAt(i, _m.makeScale(0, 0, 0)), this.bits.setColorAt(i, _c.set(0));
    this.next = 0;
    this.root.add(this.bits);
  }
  burst(p, color, n, v = 5, s = 0.16) {
    for (let k = 0; k < n; k++) {
      const i = (this.next = (this.next + 1) % this.many);
      const o = this.flying[i];
      (o.t = 0), (o.life = 0.5 + 0.7 * Math.random()), (o.s = s * (0.5 + Math.random()));
      o.p.copy(p), o.v.set(Math.random() - 0.5, Math.random() * 0.9, Math.random() - 0.5).multiplyScalar(v * 2);
      this.bits.setColorAt(i, _c.set(color));
    }
    this.bits.instanceColor.needsUpdate = true;
  }
  // Champagne, as everywhere else
  aid() {
    const geo = fitted('champagne', 0.3, 0.8, 0.3);
    const mat = this.keep(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
    const glow = this.keep(new THREE.MeshBasicMaterial({ color: '#8fbf4a', transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    const disc = this.keep(new THREE.CircleGeometry(0.55, 14).rotateX(-Math.PI / 2));
    this.bottles = DECK_AID.map(({ x, z }) => { const g = new THREE.Group(); const f = new THREE.Mesh(disc, glow); f.position.y = 0.05; g.add(new THREE.Mesh(geo, mat), f), g.position.set(x, 0, z), this.root.add(g); return g; });
  }

  // --- What's on the screen: how much of each of them's left, and your jets. No words: he's had the explaining taken off this level's screen (the Groom, Dec 27), and it's Grace, the amber marks and the light that tell you what to do ---
  hud() {
    const make = (css, to, tag = 'div') => { const e = document.createElement(tag); e.style.cssText = css; to.append(e); return e; };
    this.el = make('position:fixed;inset:0;pointer-events:none;z-index:5;color:#fff;text-align:center;text-shadow:0 1px 3px #000c', document.body);
    this.el.hidden = true;
    this.visor = make('position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse 72% 88% at 50% 50%,transparent 74%,#0a182855 84%,#050b14cc 94%,#02040a 100%),linear-gradient(115deg,transparent 12%,#bfe4ff12 16%,#bfe4ff08 21%,transparent 24%)', this.el);
    const bars = make('position:absolute;left:50%;top:calc(52px + env(safe-area-inset-top));transform:translateX(-50%);display:flex;gap:14px;justify-content:center;width:min(560px,46vw)', this.el);
    this.bars = [0, 1, 2].map(() => {
      const o = { box: make('flex:1;min-width:0', bars) };
      o.name = make('font-weight:700;font-size:clamp(12px,1.5vw,16px);margin-bottom:3px', o.box);
      const track = make('height:9px;border:2px solid #cfeeff;border-radius:6px;overflow:hidden;background:#0008', o.box);
      o.fill = make('display:block;height:100%;background:#8fe0ff', track, 'i');
      return o;
    });
    this.jets = make('position:absolute;left:50%;bottom:calc(22px + env(safe-area-inset-bottom));width:min(240px,34vw);height:12px;transform:translateX(-50%);border:2px solid #fff;border-radius:7px;overflow:hidden', this.el);
    this.jets.setAttribute('aria-label', 'Jets left');
    this.fill = make('display:block;height:100%;width:100%;background:#7fdcff', this.jets, 'i');
    // the cake's five minutes (decks.js CLOCK): a thin line of fire across the top, with no words on it, going down, and faster the less there is (no words: his, for the portals)
    this.sky = make('position:absolute;left:50%;top:calc(30px + env(safe-area-inset-top));transform:translateX(-50%);width:min(420px,40vw);height:5px;border-radius:3px;background:#0007;overflow:hidden', this.el);
    this.skyFill = make('display:block;height:100%;width:100%;background:linear-gradient(90deg,#ff5a1a,#ffb347,#fff0c0)', this.sky, 'i');
    // (it's looking at you: how long you've got)
    this.stare = make('position:absolute;inset:0;z-index:-1;opacity:0;box-shadow:inset 0 0 120px 40px #bfeaff', this.el);
  }

  // --- One of them that's more than one of a crowd: a body of its own ---
  body(kind, id) {
    let o = this.who.get(id);
    if (o?.kind === kind) return o;
    const pool = this.pool.get(kind) ?? this.pool.set(kind, []).get(kind);
    o = pool.find((q) => !q.id);
    if (!o) (o = this.L.cult.add(kind, 1, this.root)), (o.keys = Object.keys(this.L.cult.shape(kind).geo)), pool.push(o);
    Object.assign(o, { id, lean: 0, arms: 0, eye: 1, roll: 0, rise: 0 });
    this.who.set(id, o);
    return o;
  }
  stand(o, d, size, dt, { lean = 0, arms = 0, eye = 1, y = 0, roll = 0 } = {}) {
    const k = 1 - Math.exp(-11 * dt);
    (o.lean += (lean - o.lean) * k), (o.arms += (arms - o.arms) * k), (o.eye += (eye - o.eye) * k), (o.roll += (roll - o.roll) * k);
    o.root.visible = true;
    o.root.position.set(d.x, d.y + y, d.z);
    o.root.rotation.set(o.lean, d.yaw + Math.PI, o.roll, 'YXZ');
    o.root.scale.setScalar(size);
    o.sway.value = o.arms;
    for (const e of o.eyes) e.scale.setScalar(e.userData.size * Math.max(0.05, o.eye));
    o.root.updateMatrixWorld(true);
    o.seen = this.stamp;
    this.poses.set(d.id, { kind: o.kind, m: (this.poses.get(d.id)?.m ?? new THREE.Matrix4()).copy(o.root.matrixWorld) });
  }

  // Everybody who's here
  cultists(d, k, time, dt) {
    const { game, swarm: S } = this;
    const eye = game.camera.position;
    this.stamp = (this.stamp ?? 0) + 1;
    S.begin();
    const act = ACTS[k.a];
    const over = k.ck > 2 && k.ck < 8;
    const lords = new Map(k.L.map((a) => [a[0], readLord(a)]));
    const praying = [];
    const row = k.ch?.r ?? [];
    for (const [id, g] of game.dogs) {
      if (g.kind < KNEELER || this.game.time - (this.lost.get(id) ?? -9) < 2) continue;
      g.id = id;
      g.flash = Math.max(0, g.flash - dt * 6);
      if (g.kind === KNEELER) {
        if ((act === 'in' || act === 'on') && g.state === SHAMBLING) {
          // (on its knees; and once the magnet's on, every head comes round)
          const o = (g.knelt ??= { id: some(id, 5), look: new THREE.Quaternion() });
          const turned = act === 'on' ? soft((k.t - 3.4 - o.id * 0.8) / 0.9) : 0;
          const bow = act === 'on' ? 0.35 * (1 - turned) : soft(0.5 + 0.8 * Math.sin(time * 1.6 + o.id * 1.2));
          Object.assign(o, { x: g.x, y: g.y, z: g.z, yaw: g.yaw + Math.PI, bow, reach: 0.5 * (1 - bow) * (1 - turned), size: 1 });
          o.look.setFromEuler(_e.set(turned ? 0 : 1.25 * bow, o.yaw, 0, 'YXZ'));
          praying.push(o);
          this.poses.set(id, { kind: 'kneeler', m: _m.compose(_v.set(g.x, g.y, g.z), _q.setFromAxisAngle(_y, o.yaw), _s.setScalar(1)).clone() });
          continue;
        }
        const f = _w.set(-Math.sin(g.yaw), 0, -Math.cos(g.yaw));
        const rear = g.state === WINDING ? 1 : over && g.state === SHAMBLING ? 0.8 : 0;
        const r = (g.rear = (g.rear ?? 0) + (rear - (g.rear ?? 0)) * Math.min(1, dt * 12));
        const up = g.state === CLIMBING ? 1 : 0;
        // (coming up over the edge: it's outside it till it's up)
        const out = up ? 0.95 * soft(-g.y / 1.2) : 0;
        _v.set(g.x, g.y + 0.02, g.z).addScaledVector(f, -out);
        const way = up && out > 0.15 ? _u.set(0, 1, 0) : _u.copy(f).add(_n.set(0, 0.9 * r, 0));
        const top = up && out > 0.15 ? _n.copy(f).negate() : _n.set(0, 1, 0).addScaledVector(f, -0.9 * r - 0.6 * g.flash).normalize();
        const how = [_v.clone(), way.clone(), top.clone(), 1.2 + 0.15 * r, g.state === CHASING || up ? 1 : r > 0.3 && !over ? 0.5 + 0.5 * Math.sin(time * 30) : g.state === STAGGERED ? 0.9 : 0.1, some(id, 5)];
        S.put(...how, true);
        this.poses.set(id, { kind: 'runner', gait: how[4], id: how[5], m: S.pose(_v, _u.copy(how[1]), _n.copy(how[2]), how[3]).clone() });
        if (g.soak === 2) this.mark(_v.setY(g.y + 1.9), 0.9, 0xffe23a); // (the Caterer's: it's on your side)
        continue;
      }
      if (g.kind === BEARER) {
        const o = this.body('bearer', id);
        const out = g.state === CLIMBING ? 0.8 * soft(-g.y / 1.2) : 0;
        const at = { id, x: g.x + Math.sin(g.yaw) * out, y: g.y, z: g.z + Math.cos(g.yaw) * out, yaw: g.yaw };
        const wind = g.state === WINDING;
        this.stand(o, at, 1.12, dt, { lean: wind ? -0.38 : g.state === RECOVERING ? 0.5 : over && g.state === SHAMBLING ? -0.35 : 0.12 - 0.5 * g.flash, arms: wind ? 0.55 : 0, roll: g.state === CHASING ? 0.09 * Math.sin(time * 9 + id) : 0, y: g.state === CHASING ? 0.06 * Math.abs(Math.sin(time * 9 + id)) : 0 });
        continue;
      }
      if (g.kind === WATCHER) {
        // (a ring of hands round a light, hanging there: brighter once its beam's on you)
        const a = (k.wa ?? []).find((q) => q[0] === id);
        const o = this.body('watcher', id);
        this.stand(o, g, 0.85, dt, { eye: a?.[4] ? 2.4 : 1.1, roll: 0.12 * Math.sin(time * 1.3 + id), lean: -0.4 * (a?.[3] ?? 0) });
        if (a?.[4]) this.lightAt(2, g.x, g.y + 0.85, g.z, 1.4);
        continue;
      }
      if (g.kind === SINGER) {
        // (up on a ledge: its light comes on as it draws breath)
        const wind = g.state === WINDING;
        const o = this.body('chorister', id);
        this.stand(o, g, 1.05 + 0.1 * (wind ? 1 : 0), dt, { eye: wind ? 2.6 : 0.5, lean: wind ? -0.2 : 0.08, y: 0.03 * Math.sin(time * 2 + id) });
        if (wind) this.lightAt(0, g.x, g.y + 1.9, g.z, 1.6);
        continue;
      }
      const L = lords.get(id);
      if (!L) {
        // one of the Choir: its light's on when it's singing
        const n = row.indexOf(id);
        const lit = n >= 0 && n === k.ch.l;
        const o = this.body('chorister', id);
        this.stand(o, g, 1.05 + 0.1 * (lit ? 1 : 0), dt, { eye: lit ? 2.6 : 0.1, lean: lit ? -0.16 : 0.1, y: 0.03 * Math.sin(time * 2 + id) });
        if (lit) this.lightAt(0, g.x, g.y + 1.9, g.z, 1.6);
        continue;
      }
      this.lord(L, g, time, dt, k, over);
    }
    this.pray.root.visible = praying.length > 0;
    if (praying.length) this.pray.draw(praying, time, eye);
    S.end();
    for (const [id, o] of this.who) if (o.seen !== this.stamp) (o.root.visible = false), (o.id = null), this.who.delete(id);
    if (this.poses.size > 220) for (const id of [...this.poses.keys()].slice(0, 80)) if (!game.dogs.has(id)) this.poses.delete(id);
  }
  // One of the three
  lord(L, g, time, dt, k, over) {
    const o = this.body(SHAPE[L.what], L.id);
    const size = SIZE[L.what][L.small];
    const { me } = this;
    let [lean, arms, eye, roll, y] = [0, 0.06 * Math.sin(time * 1.7), 1, 0, 0];
    if (!L.up) (lean = 0.42), (arms = -0.18), (eye = 0.25), (y = L.what === 'master' ? 0 : -0.5 * size);
    else if (over) (lean = -0.42), (arms = 0.3), (eye = 1.3);
    else if (L.do === 'rise') (lean = -0.3), (arms = 0.5), (eye = 1.8);
    else if (L.do === 'wind') (lean = -0.4), (arms = 0.55), (eye = 1.6);
    else if (L.do === 'reach') (lean = -0.12), (arms = -0.35), (eye = 1.8), (roll = 0.05 * Math.sin(time * 40));
    else if (L.do === 'rest') lean = 0.42;
    else if (L.do === 'reel') (lean = -0.5), (roll = 0.16 * Math.sin(time * 22));
    else (roll = 0.05 * Math.sin(time * 3.2)), (y = 0.07 * size * Math.abs(Math.sin(time * 3.2)));
    if (L.open) (lean = 0.55), (arms = -0.45), (eye = 0.7 + 0.5 * Math.sin(time * 16)), (roll = 0.1 * Math.sin(time * 5));
    if (L.what === 'carver' && L.who) (lean = 0.2), (arms = 0.1 + 0.12 * Math.sin(time * 14));
    this.stand(o, { ...g, id: L.id }, size, dt, { lean: lean - 0.12 * g.flash, arms, eye, roll, y });
    const [sin, cos] = [Math.sin(g.yaw), Math.cos(g.yaw)];
    if (L.what === 'carver') {
      // (its shell's gone, once both shoulders are cut)
      o.keys.forEach((name, i) => (name === 'ice' || name === 'crack') && (o.root.children[i].visible = L.cuts < 3 || Boolean(k.pl))); // (in the one big fight it keeps it on: it's only how it looks)
      if (L.up && L.cuts < 3 && k.kn) for (const s of [1, 2]) if (!(L.cuts & s)) { const e = s === 2 ? 1 : -1; this.mark(_v.set(g.x + cos * e * 1.25 * size, 3.75 * size + y, g.z - sin * e * 1.25 * size), (1.5 + 0.35 * Math.sin(time * 9)) * (0.6 + 0.6 * size)); }
    }
    if (L.what === 'starer' && L.up && L.who && !over) {
      const face = _w.set(g.x - sin * 0.6 * size, 5.15 * size + y, g.z - cos * 0.6 * size);
      const to = this.where(L.who);
      const hot = clamp(L.gaze / (k.pl ? F.stare.lock : RULES.starer.stare));
      const m = this.gazes.find((q) => !q.visible);
      if (to && m) {
        (m.visible = true), (m.material.uniforms.k.value = hot);
        m.position.copy(face), m.lookAt(to.x, to.y + 1.2, to.z), m.scale.set(0.5 + 0.35 * hot, 0.5 + 0.35 * hot, face.distanceTo(_u.set(to.x, to.y + 1.2, to.z)));
      }
      if (!k.pl && L.gaze > RULES.starer.late && L.who !== me && this.crowd > 1) this.mark(_v.set(g.x + sin * 0.55 * size, 5.1 * size + y, g.z + cos * 0.55 * size), (1.6 + 0.6 * Math.sin(time * 14)) * (0.5 + 0.6 * size));
      if (L.who === me) this.looked = L;
    }
    if (L.what === 'master') {
      const B = this.bubble;
      B.visible = L.up && !L.open && !k.pl;
      B.position.set(g.x, 2.7, g.z), B.scale.set(2.2, 3.4, 2.2);
      B.material.uniforms.k.value *= Math.exp(-6 * dt);
    }
    if (L.up) this.lightAt(1 + ['carver', 'starer', 'master'].indexOf(L.what) % 2, g.x - sin * 1.4, 3.8 * size, g.z - cos * 1.4, 1);
  }
  lightAt(i, x, y, z, k) {
    const o = this.eyeLamps[i];
    o.p.set(x, y, z), (o.k = k);
  }
  mark(p, size, color = AMBER) {
    const o = this.marks.find((q) => !q.visible);
    if (!o) return;
    (o.visible = true), o.material.color.set(color), o.position.copy(p), o.scale.setScalar(size);
  }
  where(id) {
    if (id === this.game.net?.myId && !this.game.obs) return this.game.pos;
    return this.game.remote.get(id)?.group.position ?? this.game.lastView?.[id] ?? null;
  }

  // One of them's dead: into its own eye (implode.js)
  killed(e) {
    const p = this.poses.get(e.id);
    this.lost.set(e.id, this.game.time);
    this.game.dogs.delete(e.id);
    const o = this.who.get(e.id);
    if (o) (o.root.visible = false), (o.id = null), this.who.delete(e.id);
    if (!p) return;
    this.poses.delete(e.id);
    const v = e.what === 'lost' ? V(0, e.y < -1 ? -9 : 0.4, 0) : V((e.dx ?? 0) * 2.8, 0.6, (e.dz ?? 0) * 2.8);
    const it = this.ends.go(p.kind, p.m, { gait: p.gait ?? 0, id: p.id ?? 0.5, v });
    const near = clamp(1 - it.at.distanceTo(this.game.camera.position) / 40);
    const { jet } = this.L;
    if (jet?.ready) gulp(jet.ready, jet.out(jet.ready), jet.ready.currentTime + 0.01, 0.9 * near, it.slow);
  }
  hear(name, level, delay, rate, e) {
    const { sound, camera } = this.game;
    const near = e?.x !== undefined ? clamp(1 - Math.hypot(e.x - camera.position.x, e.z - camera.position.z) / 45, 0.15) : 1;
    if (e?.x !== undefined) sound.place?.(e.x, e.z);
    sound.sfx(name, level * near, delay, rate);
    if (e?.x !== undefined) sound.place?.(null);
  }

  // From the host (decks.js, lords.js)
  react(e) {
    const { game, points: P } = this;
    const mine = e.p !== undefined && e.p === game.net?.myId && !game.obs;
    const g = game.dogs.get(e.id);
    const at = g ? { x: g.x, z: g.z } : undefined;
    const L = this.last?.L.map(readLord).find((o) => o.id === e.id);
    const shake = (k) => at && !game.obs && (game.shake = Math.max(game.shake ?? 0, k * clamp(1 - Math.hypot(at.x - game.pos.x, at.z - game.pos.z) / 22)));
    switch (e.what) {
      case 'fell': if (mine) P.fell(e.n, null); else P.fell(e.n, () => this.where(e.p)); break;
      case 'back': if (mine) P.back(), (game.yaw = 0), (game.pitch = 0); break;
      case 'fetched': if (mine) (game.yaw = 0); break;
      case 'begin': this.hear('clang', 1.1, 0, 0.45), this.hear('sdRumble', 0.8, 0.15, 1.3); break;
      case 'climb': this.hear('clang', 0.35, 0, 0.8, e), this.hear('clang', 0.25, 0.35, 1.05, e); break;
      case 'bearer': this.hear('clang', 0.8, 0.2, 1.5), this.hear('clang', 0.5, 0.5, 1.9); break;
      case 'dropped': this.hear('clang', 1, 0, 2, e), this.burst(V(e.x, 1, e.z), AMBER, 14, 3, 0.09); break;
      case 'knife': this.hear('ready', 0.8, 0, 1.3); break;
      case 'melt': if (mine) this.hear('boxBreak', 0.5, 0, 1.6); break;
      case 'up': this.hear('sdRoar', 0.8, 0, 0.8, at), this.hear('sdRumble', 1, 0, 0.7, at), shake(0.5); break;
      case 'slam': this.hear('thunder', e.soft ? 0.4 : 0.8, 0, 0.8, at), shake(e.soft ? 0.15 : 0.45); if (at) this.burst(V(at.x - Math.sin(g.yaw) * 2, 0.2, at.z - Math.cos(g.yaw) * 2), 0x4aa8d0, 12, 4, 0.12); break;
      case 'wind': case 'reach': this.hear('sdFlinch', 0.6, 0, e.what === 'reach' ? 0.7 : 0.5, at); break;
      case 'grab': this.hear('sdFlinch', 1, 0, 0.6, at); break;
      case 'letgo': this.hear('sdFlinch', 0.8, 0, 1.2, at); break;
      case 'clang': case 'same':
        this.hear('clang', mine ? 0.6 : 0.3, 0, 1.4, at);
        if (at && mine) this.burst(V((at.x + game.pos.x) / 2, 1.5, (at.z + game.pos.z) / 2), 0x9fe0ff, 5, 2.5, 0.06);
        if (L?.what === 'master') this.bubble.material.uniforms.k.value = 1;
        break;
      case 'cut': case 'bare':
        this.hear('boxBreak', 1, 0, 0.7, at), this.hear('clang', 0.8, 0.05, 0.7, at), shake(0.3);
        if (at) this.burst(V(at.x, 2.4, at.z), 0x9fe8ff, e.what === 'bare' ? 50 : 24, 5, 0.22);
        if (e.what === 'bare') this.hear('grenade', 0.7, 0.05, 0.7, at);
        break;
      case 'took': this.hear('ready', 0.7, 0, 0.7); break;
      case 'got': this.hear('thunder', 1, 0, 1.4, at); break;
      case 'sing': for (const [r, l] of [[1, 0.9], [2, 0.3], [0.5, 0.4]]) this.hear('bell', l, 0, r * 0.75 * 2 ** (NOTES[e.n % 5] / 12), e); break;
      case 'right': this.hear('ready', 0.5, 0, 0.8 + 0.12 * e.n); break;
      case 'wrong': this.hear('organ', 0.7, 0, 0.7), this.hear('sour', 0.7, 0.05, 0.8); break;
      case 'hush': this.hear('bell', 0.6, 0, 0.4, e); break;
      case 'open': this.hear('sdFlinch', 1, 0, 0.45, at); break;
      case 'shut': this.hear('organ', 0.7, 0, 0.9); break;
      case 'dead': this.hear('sdRoar', 1, 0, e.small ? 0.9 : 0.55, at), this.hear('thunder', 0.8, 0.9, 0.6), shake(0.7); break;
      case 'cake': this.hear('sdRumble', 0.7, 0.4, 0.5); break;
      case 'plug': P.reach(3), (this.plugged = game.time), this.hear('thunder', 1, 0.5, 0.5), this.hear('sdRumble', 1, 0.6, 0.6); break;
      case 'turned': this.hear('sdFlinch', 0.8, 0, 0.4); break;
      case 'lost': this.killed(e); break;
      case 'clear': this.hear('ready', 0.7, 0.4, 0.8); break;
      // (the last deck's one big fight: finale.js)
      case 'note': this.sung.set(e.b, { from: V(...e.from), v: V(...e.v), at: game.time }), this.hear('bell', 0.5, 0, 0.6 + 0.2 * ((e.b ?? 0) % 3), { x: e.from[0], z: e.from[2] }); break;
      case 'broke': this.sung.delete(e.b), this.burst(V(e.x, e.y, e.z), 0x9fe0ff, 10, 3, 0.1); break;
      case 'sang': { const b = this.sung.get(e.b); if (b) this.burst(_p.copy(b.from).addScaledVector(b.v, game.time - b.at).clone(), 0xbfeaff, 14, 3, 0.1), this.sung.delete(e.b); if (mine) (game.shake = Math.max(game.shake ?? 0, 0.3)), this.hear('sdFlinch', 0.5, 0, 1.4); break; }
      case 'perch': this.hear('bell', 0.6, 0, 0.5, e); break;
      case 'watcher': this.hear('sdRumble', 0.6, 0, 1.4, e); break;
      case 'beam': if (mine) this.hear('sdFlinch', 0.7, 0, 1.6); break;
      case 'charged': this.hear('thunder', 1, 0, 0.45), this.hear('sdRumble', 1, 0.1, 0.5), (this.plugged = game.time); break;
      case 'shot': this.shot(e, mine); break;
      case 'burnt': this.hear('thunder', 1, 0, 0.35), this.hear('sdRumble', 1, 0.2, 0.4), (game.shake = Math.max(game.shake ?? 0, 0.6)); break;
    }
  }

  // Borrowed from the jumps, and given back
  borrow(on) {
    const { L } = this;
    if (this.on === on) return;
    this.on = on;
    this.root.visible = on, (this.el.hidden = !on);
    L.stream ??= new Jetstream(L.root, L.uni);
    (on ? this.root : L.hull ?? L.root).add(L.far), (on ? this.root : L.root).add(L.stream.mesh);
    if (on) (L.visorAt = undefined), (this.n = undefined);
    if (!on) this.poses.clear(), this.lost.clear(), (this.plugged = null);
  }

  // Every frame
  update(d, dt, time, gateOn) {
    const on = d.st === 'decks' && Boolean(d.dk);
    clearTimeout(this.gone);
    if (on) this.gone = setTimeout(() => (this.el.hidden = true), 600); // (gone back to the menu in the middle of it: nobody'd be here to hide it)
    this.borrow(on);
    if (!on) return;
    this.el.hidden = false;
    const { game, L, points: P } = this;
    const k = (this.last = d.dk);
    const act = ACTS[k.a];
    const eye = game.camera.position;
    this.me = game.obs ? null : game.net?.myId;
    this.looked = null;
    const all = Object.entries(game.lastView ?? {}).filter(([id, m]) => m?.lp && !id.includes(':'));
    this.crowd = all.filter(([id]) => !game.lastView['c:' + id]?.down).length;
    (L.clock.value = time), (L.cult.time.value = time);
    levelSong(game.sound, 1000 + time, false, false); // (the level's song goes on: levelsong.js)
    for (const c of ['earth', 'green', 'rim']) L.uni[c].value.set(L.look[c]);
    L.far.visible = true, L.far.position.copy(eye), (L.globe.position.y = -2600 - eye.y);

    // (the magnet's in the room with you, till you're on the first deck)
    const rail = k.n === 0 && act === 'in' ? 4 : k.n;
    if (this.n !== rail) P.reach(rail, this.n === undefined), (this.n = rail);
    if (act !== 'on' && act !== 'hold' && P.at === 3) P.reach(rail, true);
    P.update(time, dt), P.spot(P.at, this.pointLamp.p);
    const plugged = act === 'on' ? soft((k.t - 0.5) / 1.5) : act === 'hold' ? (0.15 + 0.45 * (k.hd ?? 0)) * (0.75 + 0.25 * Math.sin(time * (4 + 14 * (k.hd ?? 0)))) : 0; // (coming on: finale.js)
    (this.pointLamp.r = 9 + 26 * plugged), (this.pointLamp.k = 1 + 2 * plugged + 0.3 * plugged * Math.sin(time * 9));
    if (plugged) P.held.scale.setScalar(1 + 1.6 * plugged), P.halo.scale.multiplyScalar(1 + 5 * plugged);
    else P.held.scale.setScalar(1);

    for (const o of this.marks) o.visible = false;
    for (const o of this.gazes) o.visible = false;
    for (const o of this.eyeLamps) o.k = 0;
    this.bubble.visible = false;
    this.cultists(d, k, time, dt);
    this.finale(k, time, dt);
    this.ends.update(dt);
    // (there are a lot of them in here, and most go off right in front of you: up close they don't flash, or it'd be all you ever saw)
    for (const o of this.ends.all) if (o.on) { const near = o.at.distanceTo(eye); if (near < 5) (o.flash.visible = o.flash.visible && near > 3.5), (o.u.full.value *= Math.max(0.12, (near / 5) ** 2)); }
    const lit = this.ends.all.filter((o) => o.on);
    this.endLamps.forEach((l, i) => ((l.k = lit[i]?.k ?? 0), lit[i] && l.p.copy(lit[i].at)));
    this.rest(d, k, act, time, dt, gateOn, all);

    // everybody's suits, and their jets; and since the cake's magic, armour (ascend.js)
    L.suits(), L.fly(d, dt, time), L.hear(d, time);
    for (const o of game.remote.values()) armour(o.suit, 1, time);
    const lamps = [...this.lamps, ...(L.glows ?? [])];
    for (const o of lamps) {
      if (o.burn) o.k = 0.82 + 0.12 * Math.sin(time * 7 + o.burn) + 0.1 * Math.sin(time * 17.3 + o.burn * 3) * Math.sin(time * 1.9 + o.burn);
      o.s = o.k > 0.02 ? eye.distanceTo(o.p) - o.r * 1.5 : 1e9;
    }
    lamps.sort((a, b) => a.s - b.s);
    for (let i = 0; i < LAMPS; i++) { const o = lamps[i]; L.lampP.value[i].set(o.p.x, o.p.y, o.p.z, o.r), L.lampC.value[i].copy(o.c).multiplyScalar(o.s < 1e9 ? o.k : 0); }
    this.screen(d, k, act, time);
  }

  // One of the rifles' shots (rifles.js), in the shooter's own colour: a streak from the end of the rifle that runs out to wherever it went, a thin white core in it, and a flash and sparks
  // where it hit. Yours comes out of the end of yours, and lights up round you for a moment; everybody else's out of theirs (battlesuit.js). And it's heard (riflesound.js)
  shot(e, mine) {
    const { game } = this;
    const cam = game.camera;
    const who = mine ? null : game.remote.get(e.p);
    const fp = mine ? game.rifle?.guns?.[e.g] : null;
    const gun = mine ? fp : who?.suit?.gun;
    const from = gun?.root?.visible ? gun.root.localToWorld(_p.copy(gun.tip)).clone() : mine ? V(0.2, -0.22, -0.95).applyQuaternion(cam.quaternion).add(cam.position) : V(...e.from);
    const to = V(...e.to);
    const color = gun?.look?.glow ?? (e.g === 2 ? 0xc488ff : 0x7ff6ff);
    const pulse = e.g === 2;
    for (const [w, life, k, c] of [[pulse ? 0.07 : 0.05, pulse ? 0.16 : 0.09, 1, color], [pulse ? 0.022 : 0.016, pulse ? 0.12 : 0.07, 1, 0xffffff]]) {
      const m = this.bolts[(this.nextBolt = (this.nextBolt + 1) % this.bolts.length)];
      (m.t = 0), (m.life = life), (m.w = w), (m.k = k), m.material.color.set(c);
      (m.from = from.clone()), (m.to = to), (m.long = from.distanceTo(to)), (m.seg = pulse ? 9 : 5), (m.speed = pulse ? 260 : 320);
      m.position.copy(from), m.lookAt(to), m.scale.set(w, w, 0.01), (m.visible = true);
    }
    if (e.hit) this.burst(to, color, pulse ? 9 : 5, 3.2, 0.07), this.burst(to, 0xffffff, 2, 1.5, 0.05);
    if (mine) (this.muzzle.k = 1), this.muzzle.p.copy(from), this.muzzle.c.set(color);
    const near = mine ? 1 : clamp(1 - from.distanceTo(cam.position) / 45) ** 1.5;
    const sound = rifleSound(game.sound);
    sound.shot(e.g, mine ? 0.9 : 0.55 * near);
    if (mine && e.hit) sound.hit(false, e.crit);
  }

  // The last deck's one big fight (finale.js): each Watcher's beam, and everything that's been sung at you, on its way
  finale(k, time, dt) {
    const { game } = this;
    // (each shot's streak: its head runs out to where it went, the rest of it behind)
    for (const m of this.bolts) {
      if (!m.visible) continue;
      if ((m.t += dt) > m.life + m.long / m.speed) { m.visible = false; continue; }
      const head = Math.min(m.long, m.t * m.speed);
      const tail = Math.max(0, head - m.seg);
      m.position.copy(m.from).lerp(m.to, m.long ? tail / m.long : 0), m.scale.set(m.w, m.w, Math.max(0.05, head - tail));
      m.material.opacity = head < m.long ? 1 : Math.max(0, 1 - (m.t - m.long / m.speed) / m.life);
    }
    this.muzzle.k = Math.max(0, this.muzzle.k - dt * 14);
    for (const [id, who, aim, tilt, on] of k.wa ?? []) {
      const g = game.dogs.get(id);
      const m = this.gazes.find((q) => !q.visible);
      if (!g || !m) continue;
      const eye = _w.set(g.x, g.y + 0.85, g.z);
      const to = on && who ? this.where(who) : null;
      if (to) _u.set(to.x, to.y + 1.1, to.z);
      else _u.set(eye.x - Math.sin(aim) * Math.cos(tilt) * 18, eye.y + Math.sin(tilt) * 18, eye.z - Math.cos(aim) * Math.cos(tilt) * 18);
      (m.visible = true), (m.material.uniforms.k.value = on ? 0.9 : 0.25);
      m.position.copy(eye), m.lookAt(_u), m.scale.set(on ? 0.45 : 0.3, on ? 0.45 : 0.3, eye.distanceTo(_u));
      if (to && who === this.me) this.burnt = 1;
    }
    const live = new Set((k.nt ?? []).map((q) => q[0]));
    for (const id of this.sung.keys()) if (!live.has(id)) this.sung.delete(id);
    const all = [];
    for (const [id, x, y, z] of k.nt ?? []) {
      const b = this.sung.get(id);
      // (where it'll be by now, if we saw it go; or where the host last said)
      all.push(b ? _p.copy(b.from).addScaledVector(b.v, game.time - b.at).clone() : V(x, y, z));
    }
    this.hymns.forEach((o, i) => {
      const p = all[i];
      o.visible = Boolean(p);
      if (p) o.position.copy(p), o.scale.setScalar(1 + 0.25 * Math.sin(time * 31 + i)), (o.material.opacity = 0.95);
    });
    this.hymnLamps.forEach((l, i) => ((l.k = all[i] ? 1 : 0), all[i] && l.p.copy(all[i])));
    void dt;
  }

  rest(d, k, act, time, dt, gateOn, all) {
    const { game } = this;
    // the doors
    for (const o of this.doors) {
      const shut = gateOn(o.gate);
      if (o.shut !== shut) {
        if (!shut && this.gated && Math.abs(o.z - game.camera.position.z) < 70) this.burst(V(0, 1.7, o.z), 0xffb458, 40, 6, 0.25), this.hear('grenade', 1, 0, 0.5, { x: 0, z: o.z }), this.hear('clang', 0.8, 0.2, 0.4, { x: 0, z: o.z });
        o.shut = shut;
      }
      o.m.visible = shut;
    }
    this.gated = true;
    // the candles round whoever hasn't got up yet: one goes out, and another
    const due = new Map(k.du ?? []);
    for (const r of this.rings) {
      const L = k.L.map(readLord).find((o) => o.what === r.what);
      const n = k.n !== 2 ? 10 : !L || L.up ? 0 : due.has(L.id) ? Math.ceil(due.get(L.id) / 10) : 10;
      if (n !== r.lit) for (let i = 0; i < 10; i++) this.flame(r.from + i, i < n ? 1 : 0);
      (r.lit = n), (r.lamp.k = n / 10);
    }
    // the knife
    const K = k.kn;
    this.knife.visible = this.knifeGlow.visible = Boolean(K);
    this.knifeLamp.k = K ? 1 : 0;
    if (K) {
      const going = K[1] < 5 ? 0.55 + 0.45 * Math.sin(time * 16) : 1;
      const mine = K[0] && K[0] === this.me;
      if (!K[0]) this.knife.position.set(K[2], 0.75 + 0.1 * Math.sin(time * 2.4), K[3]), this.knife.rotation.set(0, time * 2, 0), this.knife.scale.setScalar(1);
      else if (mine) {
        const cam = game.camera;
        this.knife.position.set(-0.5, -0.5, -1).applyQuaternion(cam.quaternion).add(cam.position), this.knife.quaternion.copy(cam.quaternion).multiply(_q.setFromEuler(_e.set(-0.5, 0.5, -0.25))), this.knife.scale.setScalar(0.5);
      } else {
        const to = this.where(K[0]);
        const yaw = game.remote.get(K[0])?.group.rotation.y ?? 0;
        if (to) this.knife.position.set(to.x - 0.42 * Math.cos(yaw) - 0.3 * Math.sin(yaw), to.y + 1.1, to.z + 0.42 * Math.sin(yaw) - 0.3 * Math.cos(yaw)), this.knife.rotation.set(-0.7, yaw, 0, 'YXZ'), this.knife.scale.setScalar(1);
      }
      this.knifeGlow.position.copy(this.knife.position).y += K[0] ? 0.4 : 0.7;
      this.knifeGlow.scale.setScalar((mine ? 0.7 : 2.6) * going), (this.knifeGlow.material.opacity = mine ? 0.3 : 0.9);
      this.knifeLamp.p.copy(this.knife.position), (this.knifeLamp.k = going);
    }
    // bits
    for (const [i, o] of this.flying.entries()) {
      if (o.t > o.life) continue;
      (o.t += dt), (o.v.y -= 7 * dt), o.p.addScaledVector(o.v, dt);
      const s = o.t > o.life ? 0 : o.s * (1 - o.t / o.life);
      this.bits.setMatrixAt(i, _m.compose(o.p, _q.setFromEuler(_e.set(o.t * 9 + i, o.t * 7, i)), _s.set(s, s * 0.5, s * 1.6)));
      this.bits.instanceMatrix.needsUpdate = true;
    }
    this.bottles.forEach((g, i) => ((g.visible = !d.pk?.[i]), (g.children[0].rotation.y = time * 2), (g.children[0].position.y = 0.5 + 0.08 * Math.sin(time * 3 + i))));
    // the cake, going over: up from behind the far end, where you're all facing, and right over the top of you
    if (this.cake) {
      const t = k.ck === undefined ? -1 : (this.cakeT = Math.abs((this.cakeT ?? -9) + dt - k.ck) > 0.4 ? k.ck : this.cakeT + dt);
      this.cake.visible = t >= 0;
      this.cakeLamp.k = t >= 0 ? 1 : 0;
      if (t >= 0) {
        const o = DECKS[k.n];
        const s = t / 10;
        this.cake.position.set(-30 + 40 * s, -16 + 46 * Math.sin(Math.PI * Math.min(0.6, s * 0.85)), (o.z0 + o.z1) / 2 - 105 + 165 * s);
        this.cake.rotation.set(0.3 + 0.1 * Math.sin(time), time * 0.5, 0.2);
        this.cake.scale.setScalar(12);
        this.cakeLamp.c.set(0xffd9a0).multiplyScalar(1.5 * Math.sin(Math.PI * s)), this.cakeLamp.p.copy(this.cake.position).setY(16);
        this.cakeLamp.p.z = (o.z0 + o.z1) / 2 + (this.cakeLamp.p.z - (o.z0 + o.z1) / 2) * 0.25;
      } else this.cakeT = undefined;
    }
    void act, all;
  }

  screen(d, k, act, time) {
    const { game } = this;
    const c = game.combat;
    const me = game.obs ? null : game.leaper;
    const lords = k.L.map(readLord).filter((o) => o.up && o.hp > 0);
    this.bars.forEach((b, i) => {
      const o = lords[i];
      b.box.style.display = o ? '' : 'none';
      if (!o) return;
      const name = o.small ? '' : NAMES[o.what];
      if (b.name.textContent !== name) b.name.textContent = name;
      b.fill.style.width = `${100 * o.hp}%`;
      // (dull while there's no hurting it)
      b.fill.style.opacity = !k.pl && ((o.what === 'carver' && o.cuts < 3) || (o.what === 'master' && !o.open)) ? 0.4 : 1;
    });
    if (this.jets.hidden !== !me) this.jets.hidden = !me;
    if (me) (this.fill.style.width = `${me.g ? 100 : me.ju ? (100 * Math.max(0, me.fu ?? 0)) / this.L.J.P.fuel : 100}%`), this.L.own && (this.fill.style.background = `#${this.L.own.getHexString()}`);
    this.visor.style.display = game.obs ? 'none' : '';
    const S = this.looked;
    // (the cake's time: going down, and flickering once there's under a minute of it; and orange all over, once it's gone)
    const left = k.cl === undefined ? null : k.cl / CLOCK.long;
    this.sky.style.display = left === null || act === 'on' ? 'none' : '';
    if (left !== null) (this.skyFill.style.width = `${100 * left}%`), (this.skyFill.style.opacity = k.cl < 60 ? 0.6 + 0.4 * Math.sin(time * (k.cl < 30 ? 18 : 9)) : 1);
    const burnt = k.bt ? 0.9 : this.burnt ? 0.5 : 0; // (a Watcher's beam's on you)
    this.burnt = 0;
    this.stare.style.opacity = S ? 0.15 + 0.75 * clamp(S.gaze / (k.pl ? F.stare.lock : RULES.starer.stare)) * (0.8 + 0.2 * Math.sin(time * 12)) : burnt * (0.8 + 0.2 * Math.sin(time * 12));
  }
  reel(dt) {
    if (this.on) this.points.reel(dt);
  }

  dispose() {
    clearTimeout(this.gone);
    this.borrow(false);
    this.el.remove();
    this.root.removeFromParent();
    this.points.dispose(), this.swarm.dispose(), this.ends.dispose();
    for (const o of this.own) o.dispose();
  }
}
const [_v, _w, _u, _n, _y, _p] = [V(), V(), V(), V(), V(0, 1, 0), V()];
const [_m, _q, _e, _s, _c] = [new THREE.Matrix4(), new THREE.Quaternion(), new THREE.Euler(), V(1, 1, 1), new THREE.Color()];

