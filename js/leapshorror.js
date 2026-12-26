// What's frightening about level 3's jumps (leapslook.js puts it in): the cult's candles, that are all the light there is where you land; what's left of the astronauts; and the
// cult, along every roof and up every wall, and the three who lead them, a long way off and far too big. Only to look at. None of it's anywhere, and none of them minds you (the Groom).
// Light, not things that glow: the neon's the flames, and the metal's only lit by them (his, Dec 26). Everything here is Claude's, NOT approved.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Devoted } from './devoted.js';
import { picture } from './lab.js';
import { roar } from './roar.js';
import { Spaceman } from './spaceman.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const mod = (a, n) => ((a % n) + n) % n;

// Up walls and over things: [from, to, what they're holding on to is under this way, how many, m/s, s between lots (0: they never stop coming), how big]
const CLIMBS = [
  // 1 and 2: only ever one, over your head, and gone
  [[4.46, 2.75, -15], [4.46, 3, -29], [-1, 0, 0], 1, 8, 13, 0.9],
  [[-8.96, -5.4, -61], [-8.96, -5.2, -79], [1, 0, 0], 1, 8, 17, 0.95],
  [[8.16, -16.6, -93], [8.16, -16.9, -116], [-1, 0, 0], 2, 8, 15, 0.95],
  // 5: up the lift's shaft, either side of you, the same way you're going
  [[101.1, -54, -198.04], [101.1, -28.5, -198.04], [0, 0, -1], 4, 1.9, 0, 1],
  [[105.9, -54, -198.04], [105.9, -28.5, -198.04], [0, 0, -1], 4, 2.3, 0, 1],
  [[70, -42.2, -212.96], [91, -41.6, -212.96], [0, 0, 1], 2, 7, 14, 1],
  // 7: across the great wall, all round the only way in
  [[139, -64, 12.46], [141.5, -31, 12.46], [0, 0, -1], 5, 1.6, 0, 1.15],
  [[158.5, -64, 12.46], [157, -31, 12.46], [0, 0, -1], 5, 1.9, 0, 1.15],
  [[144.6, -46, 12.46], [145.4, -31, 12.46], [0, 0, -1], 3, 1.3, 0, 1.15],
  // 10: down to where you're going, before you
  [[342.96, -43, -106], [342.96, -82, -104], [-1, 0, 0], 7, 2.6, 0, 1.2],
  [[342.96, -43, -91], [342.96, -82, -92.5], [-1, 0, 0], 7, 2.2, 0, 1.2],
  // 11: over your heads, in the room where you wait
  [[346, -82.64, -106], [362, -82.64, -91], [0, -1, 0], 4, 1.1, 0, 1],
  [[362, -82.64, -105], [346, -82.64, -94], [0, -1, 0], 3, 0.8, 0, 1],
];
// What's left of them: [where, which way round (x, y, z), 0: hung up by the feet; 1: adrift; 2: sat against something]
const BODIES = [
  [[-2.62, 0.05, -1.9], [0, 0.9, 0], 2], [[-4.4, -3.2, -44.6], [0, 0.4, 0.2], 0], [[-10, -13.5, -92], [0.6, 1, 2.2], 1], [[13.5, -6.5, -72], [2, 0.3, 0.8], 1],
  [[-1.2, -23, -147], [1.4, 2, 0.3], 1], [[-7.6, -29.95, -132.2], [0, 1.57, 0], 2], [[14.5, -39, -160], [0.4, 0.2, 2.6], 1], [[20, -44.6, -200.5], [2.8, 0.5, 0.4], 1], [[43, -45.4, -201], [0.3, 2.5, 1.5], 1],
  [[90.8, -43.6, -212.6], [0, 0.3, 0], 0], [[126, -31, -212], [1, 1, 1], 1], [[151.5, -28.6, -150], [0, 1, 0.1], 0], [[146.6, -28.8, -128], [0, 2.4, -0.1], 0],
  [[149.8, -47, -58], [2.2, 0.6, 1.2], 1], [[159.5, -40, -24], [0.3, 0.2, 0.7], 1], [[153.3, -44.5, 11.6], [0, 3.1, 0], 0], [[145.4, -45, 11.6], [0, 3.1, 0.1], 0],
  [[142, -51, 36], [1.2, 0.4, 2], 1], [[252.6, -31.4, -128], [0, 0.6, 0], 2], [[311, -30, -118], [1.8, 1, 0.5], 1], [[327, -58, -110], [0.5, 2, 2.5], 1], [[345.1, -87.95, -106.8], [0, 0.8, 0], 2], [[362.6, -87.95, -90.4], [0, -2.2, 0], 2],
];
// Where one of them's been dragged: [middle of it, which way out of the wall, how long, how high, how far round]
const SMEARS = [
  [[0.4, 0.012, 0.6], [0, 1, 0], 5.4, 1.3, 1.6], [[4.47, 0.5, -21], [-1, 0, 0], 4.6, 1.4, 0.05], [[-6.1, -7.4, -47.96], [0, 0, 1], 2.6, 1.5, -0.4], [[-8.97, -7.6, -69], [1, 0, 0], 4.5, 1.3, -0.08], [[8.17, -19.4, -106.2], [-1, 0, 0], 3.6, 1.3, 0.12],
  [[-6.6, -29.985, -131], [0, 1, 0], 3, 1, 0.3], [[-7.97, -28.3, -131], [1, 0, 0], 2.6, 1.9, 0.5], [[56.3, -45.985, -197.4], [0, 1, 0], 3, 1, 1.4], [[78, -45.4, -212.97], [0, 0, 1], 5, 1.5, 0.05], [[148.97, -33.1, -196.5], [-1, 0, 0], 3, 1.1, 0.1],
  [[148.5, -43.585, -92], [0, 1, 0], 6, 1.3, 1.5], [[149.5, -50.2, 12.46], [0, 0, -1], 4, 2.6, 1.5], [[149.6, -54.185, 47], [0, 1, 0], 6, 1.6, 1.2], [[270, -35.7, -111.42], [0, 0, 1], 4, 0.9, 0.05], [[342.96, -86.1, -100.4], [-1, 0, 0], 2.4, 1.6, 0.6],
  [[356, -87.985, -98.6], [0, 1, 0], 9, 1.7, 0.1],
];

export class Horror {
  constructor(look) {
    this.look = look;
    const { game, root, J } = look;
    this.game = game, (this.J = J), (this.root = root);
    this.mine = [];
    this.candles();
    this.bodies();
    this.smears();
    this.kneelers();
    // the three of them: over the drum in 3, on top of the great wall in 7, and out past the portals in 8, with her arms up
    this.lords = [['starer', [41, -38.6, -178], 0, 3.4], ['carver', [149.5, -29.9, 15], Math.PI, 2.6], ['choirmaster', [149.5, -78, 122], Math.PI, 9]].map(([kind, at, yaw, size]) => {
      const o = look.cult.add(kind, size, root);
      o.root.position.set(...at), (o.root.rotation.y = yaw);
      return Object.assign(o, { yaw });
    });
    this.lights();
  }
  keep(o) {
    this.mine.push(o);
    return o;
  }

  // --- Candles: stood about in their own wax, at the edges of wherever you can land, and never where you'd walk ---
  candles() {
    const { J, look } = this;
    const L = look.look;
    const line = [];
    const r = J.run({ way: 0 });
    for (let t = 0; t < r.long; t += 0.12) line.push(J.where(r, t).p);
    const [wax, flames, halos] = [[], [], []];
    let id = 0;
    for (const b of J.B) {
      if (!['lit', 'black', 'floor', 'lip'].includes(b.m) || b.y1 - b.y0 > 3) continue;
      const [w, d] = [b.x1 - b.x0, b.z1 - b.z0];
      const near = line.filter((p) => Math.abs(p[1] - b.y1) < 1 && p[0] > b.x0 - 1 && p[0] < b.x1 + 1 && p[2] > b.z0 - 1 && p[2] < b.z1 + 1);
      const inn = Math.min(0.55, Math.min(w, d) * 0.25); // (well in from the edge: that's bitten)
      const round = 2 * (w + d);
      const n = b.m === 'lip' ? 2 : Math.max(2, Math.min(9, Math.round(round / (b.m === 'floor' ? 13 : 8))));
      for (let i = 0; i < n; i++) {
        id++;
        // (round the edge of it, till there's somewhere that isn't in your way, or a block's)
        let at = null;
        for (let k = 0; k < 14 && !at; k++) {
          let s = mod((i + 0.25 + k * 0.071 + 0.3 * some(id, 1)) / n, 1) * round;
          const p = s < w ? [b.x0 + s, b.z0 + inn] : (s -= w) < d ? [b.x1 - inn, b.z0 + s] : (s -= d) < w ? [b.x1 - s, b.z1 - inn] : [b.x0 + inn, b.z1 - (s - w)];
          p[0] = Math.max(b.x0 + inn, Math.min(b.x1 - inn, p[0])), (p[1] = Math.max(b.z0 + inn, Math.min(b.z1 - inn, p[1])));
          if (near.some((q) => Math.hypot(q[0] - p[0], q[2] - p[1]) < Math.min(0.75, Math.min(w, d) * 0.3))) continue;
          if (J.PUSH.some((o) => Math.abs(o.c[1] - b.y1) < 1 && Math.abs((p[0] - o.c[0]) * o.a[0] + (p[1] - o.c[2]) * o.a[1]) < o.w / 2 + 0.3 && Math.abs((p[0] - o.c[0]) * o.n[0] + (p[1] - o.c[2]) * o.n[1]) < o.far + 0.3)) continue;
          if (J.RAILS.some((o) => Math.abs(o[1] - b.y1) < 1 && Math.hypot(o[0] - p[0], o[2] - p[1]) < 0.75)) continue;
          if (J.B.some((o) => o !== b && p[0] > o.x0 - 0.05 && p[0] < o.x1 + 0.05 && p[1] > o.z0 - 0.05 && p[1] < o.z1 + 0.05 && o.y1 > b.y1 + 0.1 && o.y0 < b.y1 + 0.5)) continue;
          at = p;
        }
        if (!at) continue;
        const many = 3 + Math.floor(5 * some(id, 2));
        const wide = Math.min(0.3, inn * 0.5);
        for (let k = 0; k < many; k++) {
          const a = some(id * 9 + k, 3) * 6.283;
          const q = wide * Math.sqrt(some(id * 9 + k, 4));
          const h = 0.07 + 0.42 * some(id * 9 + k, 5) ** 1.8;
          const r = 0.035 + 0.035 * some(id * 9 + k, 6);
          const [x, z] = [at[0] + Math.cos(a) * q, at[1] + Math.sin(a) * q];
          wax.push([x, b.y1, z, r, h]);
          flames.push([x, b.y1 + h, z, 0.1 + 0.09 * some(id * 9 + k, 7), some(id * 9 + k, 8)]);
        }
        halos.push([at[0], b.y1 + 0.42, at[1], some(id, 9)]);
        const lamp = look.lamp(V(at[0], b.y1 + 0.62, at[1]), L.neon, b.m === 'floor' ? 5.5 : 7.5, b.m === 'floor' ? 1.5 : 2.4);
        lamp.burn = some(id, 10) * 50;
      }
    }
    // (and some that go up and down on the lift. Last, so they can be moved)
    const { LIFT } = J;
    this.riding = [[wax, 5], [flames, 5], [halos, 1]].map(([list, n]) => [list.length, n]);
    for (let k = 0; k < 5; k++) {
      const [x, z, h] = [LIFT.x1 - 0.4 - 0.3 * some(k, 11), LIFT.z1 - 0.4 - 0.3 * some(k, 12), 0.1 + 0.35 * some(k, 13)];
      wax.push([x, 0, z, 0.05, h]), flames.push([x, h, z, 0.13 + 0.05 * some(k, 14), some(k, 15)]);
    }
    halos.push([LIFT.x1 - 0.5, 0.42, LIFT.z1 - 0.5, 0.4]);
    this.lift = Object.assign(look.lamp(V(LIFT.x1 - 0.7, 0, LIFT.z1 - 0.7), L.neon, 7.5, 2.4), { burn: 11, first: 14 });
    const m = new THREE.Matrix4();
    const many = (g, mat, list, set) => {
      const o = new THREE.InstancedMesh(g, mat, list.length);
      list.forEach((q, i) => o.setMatrixAt(i, set(q)));
      o.frustumCulled = false;
      this.root.add(o);
      return this.keep(o);
    };
    // (wax: lit by the flame on it. A drip down it, and what it's stood in)
    const stick = mergeGeometries([new THREE.CylinderGeometry(0.85, 1.15, 1, 6).translate(0, 0.5, 0), new THREE.CylinderGeometry(1.9, 2.3, 0.05, 7).translate(0, 0.02, 0)]);
    this.rides = [many(stick, this.keep(new THREE.ShaderMaterial({ uniforms: look.uni, vertexShader: 'uniform vec2 res; varying float vY; varying vec3 vW; void main() { vY = position.y; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: 'uniform vec3 neon; varying float vY; varying vec3 vW; void main() { gl_FragColor = vec4(vec3(.05, .07, .1) + neon * .1 + (neon * .8 + .12) * pow(clamp(vY, 0., 1.), 3.), 1.); }' })), wax, ([x, y, z, r, h]) => m.compose(_v.set(x, y, z), _q.identity(), _s.set(r, h, r))),
    ];
    const flame = new THREE.PlaneGeometry(1, 1).translate(0, 0.42, 0);
    flame.setAttribute('own', new THREE.InstancedBufferAttribute(new Float32Array(flames.map((f) => f[4])), 1));
    this.rides.push(many(flame, this.keep(new THREE.ShaderMaterial({ uniforms: look.uni, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: `
      attribute float own; uniform float time; varying vec2 vU;
      void main() {
        vec4 c = viewMatrix * modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.);
        float s = length(instanceMatrix[0].xyz), t = time * (6. + 5. * own) + own * 40.;
        float up = clamp(position.y, 0., 1.);
        c.x += position.x * s * 1.3 + up * up * s * .5 * (sin(t) * .6 + sin(t * 2.7) * .4);
        c.y += position.y * s * (2.3 + .5 * sin(t * 1.7));
        vU = uv; gl_Position = projectionMatrix * c;
      }`, fragmentShader: 'uniform vec3 neon; varying vec2 vU; void main() { float x = abs(vU.x - .5) * 2., y = vU.y; float w = .75 * sqrt(y) * (1. - y) * 1.9; float a = 1. - x / max(w, .001); if (a < 0.) discard; gl_FragColor = vec4(a > .55 && y < .62 ? vec3(.8, .97, 1.) : neon * (.75 + .6 * a), 1.); }' })), flames, ([x, y, z, s]) => m.compose(_v.set(x, y, z), _q.identity(), _s.setScalar(s))));
    // (the light in the air round them: it never gets so small you can't find it)
    const map = this.keep(picture(32, 32, (g) => {
      const b = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      for (const [t, c] of [[0, '#ffffff'], [0.12, '#8c8c8c'], [0.35, '#343434'], [0.65, '#101010'], [1, '#000000']]) b.addColorStop(t, c);
      (g.fillStyle = b), g.fillRect(0, 0, 32, 32);
    }));
    const halo = new THREE.PlaneGeometry(1, 1);
    halo.setAttribute('own', new THREE.InstancedBufferAttribute(new Float32Array(halos.map((f) => f[3])), 1));
    this.rides.push(many(halo, this.keep(new THREE.ShaderMaterial({ uniforms: { ...look.uni, puff: { value: map } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'attribute float own; uniform float time; varying vec2 vU; varying float vA; void main() { vec4 c = viewMatrix * modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float d = -c.z; c.xy += position.xy * max(2.6, d * .1); c.z += .3; vA = (.5 + .1 * sin(time * 9. + own * 60.) + .06 * sin(time * 23. + own * 20.)) * smoothstep(.6, 3., d); vU = uv; gl_Position = projectionMatrix * c; }', fragmentShader: 'uniform vec3 neon; uniform sampler2D puff; varying vec2 vU; varying float vA; void main() { gl_FragColor = vec4(neon * texture2D(puff, vU).r * vA, 1.); }' })), halos, ([x, y, z]) => m.makeTranslation(x, y, z)));
    this.rides[2].renderOrder = 4;
    this.up = 0;
  }

  // --- The astronauts there's nothing to be done for ---
  bodies() {
    const { game } = this;
    const poses = [
      (s) => s.pose([[2.7, 0.25, 0.3], [2.9, 0.1, 0.15]], [[0.05, 0.03, 0.1], [0.3, 0.1, 0.9]], [0.5, 0.4]),
      (s) => s.pose([[0.9, 0.9, 0.5], [0.3, 1.2, 0.8]], [[0.5, 0.2, 0.9], [-0.2, 0.3, 0.5]], [-0.4, 0.6]),
      (s) => s.pose([[0.3, 0.12, 0.25], [0.45, 0.2, 0.35]], [[1.5, 0.14, 0.15], [1.45, 0.3, 0.35]], [0.65, 0.35]),
    ];
    poses.forEach((pose, k) => {
      const list = BODIES.filter((b) => b[2] === k);
      const man = new Spaceman(game, '#5a2018');
      pose(man), man.root.updateMatrixWorld(true);
      const parts = [];
      man.root.traverse((o) => {
        if (!o.isMesh) return;
        const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld);
        if (!g.attributes.color) {
          // (nobody in there: black, and a light that isn't his)
          const c = o === man.visor ? [0.004, 0.006, 0.01] : [0.1, 0.5, 0.75];
          g.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: g.attributes.position.count }, () => c).flat(), 3));
        }
        for (const n of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(n)) g.deleteAttribute(n);
        parts.push(g);
      });
      const g = mergeGeometries(parts);
      // blood down the front of it, and it's filthy
      const [p, c] = [g.attributes.position, g.attributes.color];
      for (let i = 0; i < p.count; i++) {
        const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
        const red = z > 0.05 && Math.abs(x) < 0.3 && y > 0.5 && y < 1.6 && some(Math.floor(x * 9) + Math.floor(y * 7) * 13, 5) > 0.42;
        const dirt = 0.3 + 0.35 * some(Math.floor(x * 5) + Math.floor(y * 5) * 7 + k, 6);
        if (red) c.setXYZ(i, 0.16, 0.004, 0.006);
        else c.setXYZ(i, c.getX(i) * dirt, c.getY(i) * dirt, c.getZ(i) * dirt);
      }
      // (sat down: his hips are on the floor. Hung up: head down, from his boots; and what he's hung from)
      if (k === 2) g.translate(0, -0.78, 0);
      if (k === 0) g.translate(0, -1.85, 0).rotateZ(Math.PI);
      const o = new THREE.InstancedMesh(g, this.look.stone({ ROUND: 1, BODY: 1 }), list.length);
      const n = g.attributes.position.count;
      g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2));
      g.setAttribute('tone', new THREE.Float32BufferAttribute(Array.from({ length: n }, (_, i) => [c.getX(i), c.getY(i), c.getZ(i), 5]).flat(), 4));
      o.frustumCulled = false;
      this.root.add(this.keep(o));
      (this.dead ??= []).push({ o, list, k });
    });
    // (cables)
    const hung = BODIES.filter((b) => b[2] === 0);
    const cable = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 3).translate(0, 0.5, 0), this.keep(new THREE.MeshBasicMaterial({ color: 0x0c1016, fog: false })), hung.length);
    hung.forEach(([[x, y, z]], i) => cable.setMatrixAt(i, _m.compose(_v.set(x, y, z), _q.identity(), _s.set(1, 7, 1))));
    cable.frustumCulled = false;
    this.root.add(this.keep(cable));
  }

  // --- Blood: dragged, and by the hands ---
  smears() {
    const map = this.keep(picture(128, 48, (g) => {
      for (let i = 0; i < 46; i++) {
        const y = 8 + 32 * some(i, 31);
        const x = 40 * some(i, 32) ** 2;
        g.strokeStyle = `rgba(${70 + 50 * some(i, 33) | 0},2,4,${0.5 + 0.5 * some(i, 34)})`;
        g.lineWidth = 1 + 4 * some(i, 35);
        g.beginPath(), g.moveTo(x, y), g.bezierCurveTo(40, y + 6 * (some(i, 36) - 0.5), 80, y + 9 * (some(i, 37) - 0.5), 60 + 66 * some(i, 38), y + 12 * (some(i, 39) - 0.5)), g.stroke();
      }
      g.fillStyle = '#6a0306';
      for (const [x, y, s] of [[104, 14, 1], [112, 34, 0.9]]) {
        g.beginPath(), g.ellipse(x, y, 4 * s, 4.5 * s, 0, 0, 7), g.fill();
        for (let f = 0; f < 4; f++) g.fillRect(x + 3 * s, y - 5 * s + f * 2.8 * s, (6 + 3 * some(f, 40)) * s, 1.7 * s);
      }
    }));
    const list = SMEARS.map(([at, n, long, high, turn]) => {
      const g = new THREE.PlaneGeometry(long, high).rotateZ(turn);
      const face = V(...n);
      _m.identity().lookAt(face, V(0, 0, 0), Math.abs(face.y) > 0.9 ? V(0, 0, -1) : UP);
      return g.applyMatrix4(_m).translate(...at);
    });
    const o = new THREE.Mesh(mergeGeometries(list), this.keep(new THREE.MeshBasicMaterial({ map, color: 0x8a7474, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })));
    o.frustumCulled = false, (o.renderOrder = 1);
    this.root.add(this.keep(o));
  }

  // --- Along the roofs, on their knees, all facing back the way you've come. More of them the further you get ---
  kneelers() {
    const { J } = this;
    this.flock = [];
    J.CAPS.filter((c) => c.on && c.m === 'hull' && c.long > 11 && c.half > 1.5).forEach((c, k) => {
      const many = Math.min(1, 0.22 + 0.16 * k);
      for (let i = 0.8, id = k * 100; i < c.long - 0.8; i += 1.35, id++) {
        if (some(id, 51) > many) continue;
        const o = c.along ? 0 : 1;
        const t = i - c.long / 2;
        const u = (some(id, 52) - 0.5) * c.half * 0.8;
        const y = c.y + c.high * Math.sqrt(1 - (u / c.half) ** 2) - 0.05;
        const [x, z] = c.along ? [c.x + u, c.z + t] : [c.x + t, c.z + u];
        if (k === 2 && z > -145 && z < -126) continue; // (the one that's being run along)
        this.flock.push({ x, y, z, id: some(id, 53), tilt: 0, yaw: (o ? -Math.PI / 2 : z < 0 && x < 60 ? 0 : Math.PI) + (some(id, 54) - 0.5) * 0.5, look: new THREE.Quaternion(), reach: 0, bow: 0, size: 1.05 });
      }
    });
    // (the drum in 10: round the rim of it)
    for (const c of J.CYL) for (let i = 0; i < 22; i++) { const a = (i / 22) * 6.283; this.flock.push({ x: c.x + Math.cos(a) * (c.r - 0.9), y: c.y1, z: c.z + Math.sin(a) * (c.r - 0.9), id: some(i, 55), tilt: 0, yaw: Math.PI / 2 - a, look: new THREE.Quaternion(), reach: 0, bow: 0, size: 1.05 }); }
    this.devoted = new Devoted(this.game, this.flock.length);
    this.root.add(this.devoted.root);
  }

  // All the ones past the portals: only their lights, as far as you can see, and none of them moving
  lights() {
    const n = 260;
    const p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) p.set([149.5 + (some(i, 61) - 0.5) * 230, -92 + 74 * some(i, 62) ** 1.6, 105 + 90 * some(i, 63)], i * 3);
    this.eyes = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(p, 3)), this.keep(new THREE.PointsMaterial({ color: 0xbfe9ff, size: 2, sizeAttenuation: false, fog: false })));
    this.eyes.frustumCulled = false;
    this.root.add(this.keep(this.eyes));
  }

  // T: the clock everybody shares. swarm: leapsswarm.js, in the middle of being told who's where
  crawl(T, swarm) {
    const eye = this.game.camera.position;
    CLIMBS.forEach(([a, b, up, n, v, rest, size], k) => {
      _a.set(...a), _b.set(...b);
      if (eye.distanceTo(_a) > 95 && eye.distanceTo(_b) > 95) return;
      const long = _a.distanceTo(_b);
      _n.set(...up), _w.copy(_b).sub(_a).normalize();
      _x.crossVectors(_n, _w);
      for (let i = 0; i < n; i++) {
        const id = some(k * 10 + i, 71);
        const at = rest ? mod(T + k * 3.7, rest) * v - i * 2.2 : mod(T * v * (0.8 + 0.4 * id) + (i / n) * long + id * 3, long);
        if (at < 0 || at > long) continue;
        const wide = rest ? 0.35 : 1.1;
        swarm.put(_v.copy(_a).addScaledVector(_w, at).addScaledVector(_x, Math.sin(at * 0.7 + id * 20) * wide), _s.copy(_w).addScaledVector(_x, 0.5 * Math.cos(at * 0.7 + id * 20)), _n, size, rest ? 1 : 0.8, id);
      }
    });
    // round the drum in 10, over your head and under your feet
    const c = this.J.CYL[0];
    if (Math.hypot(eye.x - c.x, eye.z - c.z) < 75) for (let i = 0; i < 26; i++) {
      const id = some(i, 72);
      const way = i % 2 ? 1 : -1;
      const a = (i / 26) * 6.283 + way * T * (0.05 + 0.06 * id);
      const y = i % 3 ? -33 + 9 * id : -48 + 7 * id;
      _n.set(Math.cos(a), 0, Math.sin(a));
      swarm.put(_v.set(c.x + _n.x * (c.r + 0.02), y + 0.8 * Math.sin(T * 0.5 + i), c.z + _n.z * (c.r + 0.02)), _s.set(-_n.z * way, 0.35 * Math.sin(i), _n.x * way), _n, 1.1, 0.8, id);
    }
  }

  update(T, time, dt) {
    const eye = this.game.camera.position;
    const up = this.J.lift(T);
    this.rides.forEach((o, k) => {
      const [from, n] = this.riding[k];
      for (let i = from; i < from + n; i++) o.getMatrixAt(i, _m), (_m.elements[13] += up - this.up), o.setMatrixAt(i, _m);
      if (up !== this.up) o.instanceMatrix.needsUpdate = true;
    });
    this.up = up, (this.lift.p.y = up + 0.6);
    for (const { o, list, k } of this.dead) {
      list.forEach(([[x, y, z], [a, b, c]], i) => {
        const t = time + i * 9;
        if (k === 1) _e.set(a + t * 0.09, b + t * 0.06, c + t * 0.04);
        else if (k === 0) _e.set(a + 0.07 * Math.sin(t * 0.7), b + 0.5 * Math.sin(t * 0.21), c + 0.06 * Math.sin(t * 0.53));
        else _e.set(a, b, c);
        o.setMatrixAt(i, _m.compose(_v.set(x, y + (k === 1 ? 0.4 * Math.sin(t * 0.3) : 0), z), _q.setFromEuler(_e), _s.setScalar(1.05)));
      });
      o.instanceMatrix.needsUpdate = true;
    }
    // (down and up again, very slowly, and all together but for the odd one)
    const near = this.flock.filter((o) => (o.off = Math.hypot(o.x - eye.x, o.z - eye.z)) < 130);
    for (const o of near) {
      const s = Math.sin(T * 0.45 + o.id * 0.8);
      o.bow = s > 0.2 ? ((s - 0.2) / 0.8) ** 2 * 0.8 : 0;
      o.reach = 0.5 * Math.max(0, -s);
      o.look.setFromEuler(_e.set(0.1 + o.bow, o.yaw + 0.25 * Math.sin(T * 0.3 + o.id * 30) * (1 - o.bow), 0.12 * Math.sin(o.id * 60), 'YXZ'));
    }
    this.devoted.root.visible = near.length > 0;
    if (near.length) this.devoted.draw(near, T, eye);
    for (const [i, o] of this.lords.entries()) {
      const d = Math.hypot(o.root.position.x - eye.x, o.root.position.z - eye.z);
      o.root.visible = d < 150;
      o.root.rotation.set(0, o.yaw + 0.05 * Math.sin(T * 0.23 + i), 0.03 * Math.sin(T * 0.31 + i * 2));
      o.sway.value = i === 2 ? 0.9 * Math.sin(T * 0.4) : 0.15 * Math.sin(T * 0.5);
    }
    this.eyes.visible = Math.abs(eye.x - 149.5) < 40 && eye.z > 5 && eye.z < 80;
    // the wind that isn't there: very low. And something, a long way off inside it, gives
    const { sound } = this.game;
    roar(sound, 0.1 + 0.04 * Math.sin(T * 0.21), 85 + 25 * Math.sin(T * 0.13));
    const n = Math.floor(T / 19);
    if (n !== this.groan) {
      if (this.groan !== undefined && some(n, 91) > 0.35) sound.sfx(some(n, 92) > 0.5 ? 'sdRumble' : 'clang', 0.22, 0, 0.3 + 0.15 * some(n, 93));
      this.groan = n;
    }
  }
  dispose() {
    for (const o of this.mine) o.geometry?.dispose(), o.dispose?.();
  }
}
const [_a, _b, _n, _w, _x, _v, _s] = Array.from({ length: 7 }, () => V(0, 0, 0));
const [_q, _m, _e] = [new THREE.Quaternion(), new THREE.Matrix4(), new THREE.Euler()];
