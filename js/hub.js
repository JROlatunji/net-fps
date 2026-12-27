// The end of the leap of faith (leaps.js, section 11): the round end of a great module, lying on its side, and the way in near the bottom of it (the Groom, Dec 27: it was a wall, and you
// couldn't tell where the door was): the same round door you left by, with a platform outside it (his), that rolls open as you come down to it. The light over the door spreads up over the face of it in a V, and out into the dark, and goes on pouring down into the point: so from right up there
// on the ledge there's only one place to aim for. What's solid is leaps.js's HUB, in slices.
import * as THREE from 'three';
import { NOISE } from './devoted.js';
import { Bits } from './office.js';
import { OUT, leaf } from './rounddoors.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const DOOR = V(345.4, -88 + OUT.y, -98.2); // (where all of it comes from)
const [HIGH, WIDE] = [40, 0.36]; // m up the face it goes, and how fast it spreads: the slope of each side

export class Hub {
  constructor(look, tone) {
    const { x0, x1, y, z, r } = look.J.HUB;
    this.look = look;
    const at = (q, a, x = 0) => V(x0 + x, y + Math.sin(a) * q, z + Math.cos(a) * q);
    // the face of it: round, with the way in and the window cut out
    const shape = new THREE.Shape(Array.from({ length: 72 }, (_, i) => new THREE.Vector2(Math.cos((i / 72) * 6.28319) * r, Math.sin((i / 72) * 6.28319) * r)));
    shape.holes.push(new THREE.Path().absarc(DOOR.z - z, DOOR.y - y, OUT.r, 0, 6.28319, true));
    for (const [a, b, c, d] of [[-96, -91.6, -87.2, -84.4]]) shape.holes.push(new THREE.Path([[a, c], [a, d], [b, d], [b, c]].map(([p, q]) => new THREE.Vector2(p - z, q - y))));
    const flat = new THREE.ShapeGeometry(shape);
    const m = new THREE.Matrix4().makeBasis(V(0, 0, 1), V(0, 1, 0), V(-1, 0, 0));
    for (const x of [0, 1]) look.round(flat.clone().applyMatrix4(m).translate(x0 + x, y, z), tone(x ? 0.4 : 0.95));
    look.round(new THREE.CylinderGeometry(OUT.r, OUT.r, 1, 28, 1, true).rotateZ(Math.PI / 2).translate(x0 + 0.5, DOOR.y, DOOR.z), tone(0.55));
    for (const [a, b, c, d] of [[-96, -91.6, -87.2, -84.4]]) for (const [p, q] of [[[a, c], [a, d]], [[b, c], [b, d]], [[a, d], [b, d]], [[a, c], [b, c]]]) look.round(new THREE.PlaneGeometry(1, Math.hypot(q[0] - p[0], q[1] - p[1])).applyMatrix4(new THREE.Matrix4().makeBasis(V(1, 0, 0), V(0, (q[1] - p[1]), (q[0] - p[0])).normalize(), V(0, 0, 1))).translate(x0 + 0.5, (p[1] + q[1]) / 2, (p[0] + q[0]) / 2), tone(0.4));
    // and the length of it, going away from you, in sections; and the far end drawn in
    const drum = (q0, q1, a, b, t, n = 48) => look.round(new THREE.CylinderGeometry(q1, q0, b - a, n, 1, true).rotateZ(-Math.PI / 2).translate((a + b) / 2, y, z), t, [q0 * 6.283, b - a]);
    drum(r, r, x0, x1, tone(0.85)), drum(r, r * 0.55, x1, x1 + 10, tone(0.6)), look.round(new THREE.CircleGeometry(r * 0.55, 32).rotateY(Math.PI / 2).translate(x1 + 10, y, z), tone(0.4));
    for (let x = x0 + 0.5; x <= x1; x += 9.6) drum(r * 1.022, r * 1.022, x, x + 1.1, tone(0.45)), drum(r, r * 1.022, x - 0.35, x, tone(0.4)), drum(r * 1.022, r, x + 1.1, x + 1.45, tone(0.4));
    // on the face: hoops, ribs from the middle out, and a collar where something used to be docked. (None of it near the way in, and it's all but flat)
    const hoop = (q, w, d, t) => { const n = 64; for (let i = 0; i < n; i++) { const [a, b] = [(i / n) * 6.28319, ((i + 1) / n) * 6.28319]; const mid = at(q, (a + b) / 2); if (Math.abs(mid.z - DOOR.z) < 6.5 && mid.y < -81) continue; if (some(i + q * 9, 1) > 0.94) continue; const g = new THREE.BufferGeometry().setFromPoints([at(q - w, a), at(q - w, b), at(q - w * 0.7, a, -d), at(q - w, b), at(q - w * 0.7, b, -d), at(q - w * 0.7, a, -d), at(q - w * 0.7, a, -d), at(q - w * 0.7, b, -d), at(q + w * 0.7, a, -d), at(q - w * 0.7, b, -d), at(q + w * 0.7, b, -d), at(q + w * 0.7, a, -d), at(q + w * 0.7, a, -d), at(q + w * 0.7, b, -d), at(q + w, a), at(q + w * 0.7, b, -d), at(q + w, b), at(q + w, a)]); look.round(g, t); } };
    hoop(r - 0.6, 0.6, 0.35, tone(0.8)), hoop(18.4, 0.4, 0.22, tone(0.65)), hoop(11.2, 0.35, 0.2, tone(0.7)), hoop(5.4, 0.9, 0.55, tone(1.1)), hoop(3.7, 0.3, 0.3, tone(0.5));
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.28319 + 0.2;
      const list = [[5.9, 10.8], [11.6, 18], [18.9, r - 1.2]];
      for (const [q0, q1] of list) {
        const [p, q] = [at(q0, a), at(q1, a)];
        if ([p, q].some((v) => Math.abs(v.z - DOOR.z) < 7.5 && v.y < -80) || some(i * 3 + q0, 2) > 0.9) continue;
        look.round(new THREE.BoxGeometry(0.24, q1 - q0, 0.34).applyMatrix4(new THREE.Matrix4().makeRotationX(Math.PI / 2 - a)).translate(x0 - 0.1, (p.y + q.y) / 2, (p.z + q.z) / 2), tone(0.6));
      }
    }
    // (it's shut, whatever it was; and there's a crack in it, with that light behind)
    look.round(new THREE.CircleGeometry(3.4, 24).rotateY(-Math.PI / 2).translate(x0 - 0.06, y, z), tone(0.28));

    // --- The door: it rolls off into the wall, away from the window. And what the platform's standing on ---
    const paint = look.game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x1a1e24 });
    look.mats.set(paint.uuid, paint);
    this.door = new THREE.Group();
    this.door.position.set(x0 + 0.5, DOOR.y, DOOR.z), (this.door.rotation.y = -Math.PI / 2);
    this.door.add((this.leaf = leaf(OUT.r, paint)));
    const frame = new Bits().add(new THREE.TorusGeometry(OUT.r + 0.1, 0.13, 6, 32), '#59616a');
    for (let i = 0; i < 8; i++) frame.add(new THREE.BoxGeometry(0.3, 0.34, 0.2).translate(0, OUT.r + 0.16, 0.04).rotateZ(((i + 0.5) / 8) * 6.2832), i % 2 ? '#8d949c' : '#e8a81c');
    const f = frame.mesh(paint);
    f.position.set(0, 0, 0.52), this.door.add(f);
    look.root.add(this.door), this.door.traverse((o) => (o.userData.moves = true));
    for (const e of [-1, 1]) for (const [from, to] of [[341.7, -88.4], [343.8, -88.4]]) { const [p, q] = [V(from, to, DOOR.z + e * 2.1), V(x0 + 0.2, to - (x0 - from) * 0.75, DOOR.z + e * 2.1)]; look.round(new THREE.CylinderGeometry(0.11, 0.11, p.distanceTo(q), 6).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), q.clone().sub(p).normalize())).translate((p.x + q.x) / 2, (p.y + q.y) / 2, p.z), tone(0.7)); }

    // --- The light ---
    const uni = (this.uni = { time: look.uni.time, neon: look.uni.neon, door: { value: DOOR }, near: { value: 1 } }); // (near: less of it, the nearer you are: by then you can see the door)
    const own = (mat) => (look.mats.set(mat.uuid, mat), mat);
    const put = (geo, mat, order) => { const o = new THREE.Mesh(geo, own(mat)); (o.frustumCulled = false), (o.renderOrder = order), (o.userData.moves = true); look.root.add(o); return o; };
    const glow = { uniforms: uni, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending };
    // a V: how far up it you are (0 at the point), and how far over (1 at the edge of it)
    const BEAM = `uniform float near; uniform float time; uniform vec3 neon; varying vec2 vU; ${NOISE}
      float beam(vec2 u, float soft) {
        float s = abs(u.x); if (s > 1.) return 0.;
        float dust = .7 + .6 * n3(vec3(u.x * 3., u.y * 9. - time * .05, time * .12));
        float side = exp(-(1. - s) * 9.) * .95 + .3 * (1. - s * .5); // (brightest along the two sides of it: so it's a V, and not a fan)
        float down = pow(.5 + .5 * sin(u.y * 34. + s * 5. + time * 3.4), 7.) * .55; // (and it runs down into the point)
        return side * dust * pow(1. - u.y, 1.25) * smoothstep(1., .985, s) * (1. + down) * (1. + 1.6 * exp(-u.y * 16.)) * soft * near;
      }`;
    const fan = (lean, spread, high) => { const c = []; const uv = []; const n = 12; for (let i = 0; i < n; i++) for (const [s, t] of [[-1, i], [1, i], [-1, i + 1], [1, i], [1, i + 1], [-1, i + 1]]) { const h = (t / n) * high; c.push(DOOR.x + 0.3 - h * lean, DOOR.y - 1.5 + h, DOOR.z + s * (1.5 + h * spread)); uv.push(s, t / n); } return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(c, 3)).setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); };
    const vert = 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
    // up the face of it; and out of it, two more, leaning out a bit towards you, so there's some depth to it. (Any further over, and from up there they'd be upside down)
    [[0.012, WIDE, HIGH, 1.15], [0.16, WIDE, 34, 0.5], [0.32, WIDE, 28, 0.35]].forEach(([lean, spread, high, k], i) => put(fan(lean, spread, high), new THREE.ShaderMaterial({ ...glow, vertexShader: vert, fragmentShader: `${BEAM} void main() { float a = beam(vU, ${k.toFixed(2)}); gl_FragColor = vec4((neon * 1.1 + vec3(.22, .3, .3) * a) * a, 1.); }` }), 3 + i));
    // and where it comes from: never smaller than you can see, however far down it is
    put(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ ...glow, vertexShader: 'uniform vec3 door; varying vec2 vU; void main() { vU = uv * 2. - 1.; vec4 v = viewMatrix * vec4(door, 1.); float s = max(5.5, -v.z * .15); v.xyz += normalize(-v.xyz) * 1.2; v.xy += position.xy * s; gl_Position = projectionMatrix * v; }', fragmentShader: 'uniform float near; uniform float time; uniform vec3 neon; varying vec2 vU; void main() { float r = length(vU); float a = max(0., 1. - r); float c = smoothstep(.2, .02, r); gl_FragColor = vec4((neon * a * a * a * (1.1 + .25 * sin(time * 2.6)) + vec3(.8, .97, 1.) * c) * near * near, 1.); }' }), 7);
    look.lamp(DOOR.clone().add(V(-2.2, 1.2, 0)), look.look.neon, 17, 2.6).first = 20;
    look.lamp(DOOR.clone().add(V(-4, 12, 0)), look.look.neon, 22, 1.2).first = 10;
  }
  // open: s since it was told to (breaches.js), or under 0
  update(open) {
    const eye = this.look.game.camera.position;
    this.uni.near.value = Math.max(0.12, Math.min(1, (eye.distanceTo(DOOR) - 5) / 24));
    const go = Math.max(0, Math.min(1, (open - 0.1) / 1.1)) ** 1.4;
    (this.leaf.position.x = -go * 3.2), (this.leaf.rotation.z = (go * 3.2) / OUT.r), (this.leaf.visible = go < 1);
    if (open >= 0 && this.was < 0 && open < 1) { const { sound } = this.look.game; const k = Math.max(0, 1 - eye.distanceTo(DOOR) / 80); sound.sfx('clang', 0.9 * k, 0, 0.45), sound.sfx('sdRumble', 0.9 * k, 0.1, 0.6), sound.sfx('clang', 0.6 * k, 1.1, 0.35); }
    this.was = open;
  }
}
