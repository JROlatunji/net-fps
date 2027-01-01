// The end of the leap of faith (leaps.js, section 11): a tall round module, stood on its end, with the way in near the bottom of it (the Groom's drawing, Dec 27. It had been a wall, and
// then a module on its side that was far too big): the same round door you left by, with a platform outside it (his), that rolls open as you come down to it. Over the door there's one small blue lamp, and it's all dark but for that:
// from right up there on the ledge it's a speck of light in the abyss (his, with a picture from the Whisper. A great blue V up the face of it was “the bat signal”).
// What's solid is leaps.js's HUB.
import * as THREE from 'three';
import { Bits } from './office.js';
import { OUT, leaf } from './rounddoors.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const DOOR = V(345.4, -88 + OUT.y, -98.2); // the middle of the door
const SEEN = 160; // m: further off than that, it's lost in the dark
const LAMP = V(345.1, -84.45, -98.2); // over it

export class Hub {
  constructor(look, tone) {
    const { x, z, r, y0, y1 } = look.J.HUB;
    const x0 = x - r; // (the front of it)
    this.look = look;
    const at = (a, y, q = r) => V(x - Math.cos(a) * q, y, z + Math.sin(a) * q); // (a: round from the front)
    const quad = (a, b, c, d, t, w, h) => { const g = new THREE.BufferGeometry().setFromPoints([a, b, c, b, d, c]); g.setAttribute('uv', new THREE.Float32BufferAttribute([w[0], h[0], w[1], h[0], w[0], h[1], w[1], h[0], w[1], h[1], w[0], h[1]], 2)); look.round(g, t); };
    const was = look.rounds;
    look.rounds = { p: [], n: [], u: [], t: [] }; // (a mesh of its own, so it needn't be drawn from the other end of the station)
    // the side of it, in panels: but for where the door is, and the window
    const N = 48;
    const rows = [y0, -92, -88.6, -87.2, -84.4, -83.4, -80, -74, -68, -62, -56, -50, -44, -38, y1];
    for (let i = 0; i < N; i++) for (let k = 0; k < rows.length - 1; k++) {
      const [a, b] = [((i - 0.5) / N) * 6.28319, ((i + 0.5) / N) * 6.28319];
      const mid = Math.sin((a + b) / 2) * r, front = Math.cos((a + b) / 2) > 0;
      const [h0, h1] = [rows[k], rows[k + 1]];
      if (front && Math.abs(mid) < 1.7 && h0 >= -88.6 && h1 <= -84.4) continue;
      if (front && mid > 4 && mid < 6.6 && h0 === -87.2) continue;
      if (!front && Math.abs(mid) > 2.4 && Math.abs(mid) < 6.6 && (h0 === -87.2 || h0 === -84.4)) continue; // (and the two at the back, to see the module through)
      quad(at(a, h0), at(b, h0), at(a, h1), at(b, h1), tone(0.42 + 0.12 * some(i * 7 + k * 13, 1)), [a * r, b * r], [h0, h1]);
    }
    const ring = (h0, h1, q0, q1, t) => look.round(new THREE.CylinderGeometry(q1, q0, h1 - h0, N, 1, true).translate(x, (h0 + h1) / 2, z), t, [q0 * 6.283, h1 - h0]);
    // hoops round it; ribs up it; and the ends of it drawn in, top and bottom
    for (const h of [y0, -79, -66, -53, -40, y1 - 0.9]) ring(h, h + 0.9, r + 0.28, r + 0.28, tone(0.3)), ring(h - 0.28, h, r, r + 0.28, tone(0.26)), ring(h + 0.9, h + 1.18, r + 0.28, r, tone(0.26));
    for (let i = 0; i < 12; i++) { const a = ((i + 0.5) / 12) * 6.28319; for (const [h0, h1] of [[-77.8, -66.3], [-64.8, -53.3], [-51.8, -40.3]]) { if (some(i * 5 + h0, 2) > 0.86) continue; look.round(new THREE.BoxGeometry(0.3, h1 - h0, 0.5).rotateY(-a).translate(...at(a, (h0 + h1) / 2, r + 0.06).toArray()), tone(0.3)); } }
    ring(y1, y1 + 2, r, r * 0.72, tone(0.4)), look.round(new THREE.CircleGeometry(r * 0.72, N).rotateX(-Math.PI / 2).translate(x, y1 + 2, z), tone(0.34)), look.round(new THREE.CylinderGeometry(2.6, 3, 1.6, 20).translate(x, y1 + 2.8, z), tone(0.42));
    ring(y0 - 3.2, y0, r * 0.8, r, tone(0.34)), ring(y0 - 5, y0 - 3.2, r * 0.4, r * 0.8, tone(0.28)), look.round(new THREE.CircleGeometry(r * 0.4, N).rotateX(Math.PI / 2).translate(x, y0 - 5, z), tone(0.24));
    // the way in: a collar, with a round hole in it, and through the thickness of it
    const plate = new THREE.Shape([[-2.5, -1.9], [2.5, -1.9], [2.5, 1.2], [1.6, 2.35], [-1.6, 2.35], [-2.5, 1.2]].map(([u, v]) => new THREE.Vector2(u, v)));
    plate.holes.push(new THREE.Path().absarc(0, 0, OUT.r, 0, 6.28319, true));
    look.round(new THREE.ExtrudeGeometry(plate, { depth: 0.75, bevelEnabled: false, curveSegments: 16 }).rotateY(-Math.PI / 2).translate(x0 + 0.62, DOOR.y, DOOR.z), tone(0.5));
    look.round(new THREE.CylinderGeometry(OUT.r, OUT.r, 3.2, 28, 1, true).rotateZ(Math.PI / 2).translate(x0 + 1.5, DOOR.y, DOOR.z), tone(0.55));
    // and the two at the back, with theirs: from the wall of the room in there, out to this
    for (const e of [-1, 1]) {
      const [a, b] = [1.5, 4.5].map((n) => Math.PI - e * (n / N) * 6.28319);
      const [h0, h1, wall] = [-87.2, -83.4, x0 + 21.1];
      for (const [u, v] of [[at(a, h0), at(a, h1)], [at(b, h0), at(b, h1)], [at(a, h0), at(b, h0)], [at(a, h1), at(b, h1)]]) quad(u, v, V(wall, u.y, u.z), V(wall, v.y, v.z), tone(0.4), [0, 2.4], [0, 2.4]);
    }
    // and the window, with its sides
    { const [a, b] = [(2.5 / N) * 6.28319, (4.5 / N) * 6.28319]; const [p, q] = [at(a, 0), at(b, 0)]; const back = x0 + 3.1; const [h0, h1] = [-87.2, -84.4]; const s = (u, v) => quad(u, v, V(back, u.y, u.z), V(back, v.y, v.z), tone(0.35), [0, 2.4], [0, 2.4]); s(V(p.x, h0, p.z), V(q.x, h0, q.z)), s(V(p.x, h1, p.z), V(q.x, h1, q.z)), s(V(p.x, h0, p.z), V(p.x, h1, p.z)), s(V(q.x, h0, q.z), V(q.x, h1, q.z)); }

    // --- The door: it rolls off into the wall, away from the window. And what the platform's standing on ---
    const paint = look.game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x1a1e24 });
    look.mats.set(paint.uuid, paint);
    this.door = new THREE.Group();
    this.door.position.set(x0 + 1.4, DOOR.y, DOOR.z), (this.door.rotation.y = -Math.PI / 2);
    this.door.add((this.leaf = leaf(OUT.r, paint)));
    const frame = new Bits().add(new THREE.TorusGeometry(OUT.r + 0.1, 0.13, 6, 32), '#59616a');
    for (let i = 0; i < 8; i++) frame.add(new THREE.BoxGeometry(0.3, 0.34, 0.2).translate(0, OUT.r + 0.16, 0.04).rotateZ(((i + 0.5) / 8) * 6.2832), i % 2 ? '#8d949c' : '#e8a81c');
    const f = frame.mesh(paint);
    f.position.set(0, 0, 1.56), this.door.add(f);
    look.root.add(this.door), this.door.traverse((o) => (o.userData.moves = true));
    for (const e of [-1, 1]) for (const [from, to] of [[343.9, -88.4], [344.9, -88.4]]) { const [p, q] = [V(from, to, DOOR.z + e * 0.85), V(x0 + 0.4, to - (x0 - from) * 0.75, DOOR.z + e * 0.85)]; look.round(new THREE.CylinderGeometry(0.11, 0.11, p.distanceTo(q), 6).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), q.clone().sub(p).normalize())).translate((p.x + q.x) / 2, (p.y + q.y) / 2, p.z), tone(0.7)); }

    // --- The light: one small lamp over the door, and what falls out of it over the door and the platform. The same blue as the candles, and nothing else down there's lit: from up on the ledge it's a speck ---
    const own = (mat) => (look.mats.set(mat.uuid, mat), mat);
    const put = (geo, mat, order) => { const o = new THREE.Mesh(geo, own(mat)); (o.frustumCulled = false), (o.renderOrder = order), (o.userData.moves = true); look.root.add(o); return o; };
    const glow = { uniforms: { time: look.uni.time, lamp: { value: LAMP } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending };
    const BLUE = `vec3(${new THREE.Color(look.look.neon).toArray().map((v) => v.toFixed(3)).join(', ')})`; // (the candles', and everything else's: his, Dec 27)
    // (wider as it goes: down the face of the door, and then out along the platform)
    const p = [], uv = [];
    const strip = (rows) => { for (let k = 0; k < rows.length - 1; k++) { const [[x, y_, w, t], [x_, y2, w2, t2]] = [rows[k], rows[k + 1]]; const at = (e, a, b, c, d) => (p.push(a, b, DOOR.z + e * c), uv.push(e, d)); at(-1, x, y_, w, t), at(1, x, y_, w, t), at(-1, x_, y2, w2, t2), at(1, x, y_, w, t), at(1, x_, y2, w2, t2), at(-1, x_, y2, w2, t2); } };
    strip([[x0 - 0.62, LAMP.y - 0.05, 0.6, 0], [x0 - 0.7, DOOR.y + 0.2, 1.15, 0.3], [x0 - 0.8, -87.96, 1.1, 0.55], [x0 - 1.5, -87.95, 1.1, 0.7], [x0 - 2.2, -87.94, 1.1, 0.85]]);
    const spill = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)).setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    put(spill, new THREE.ShaderMaterial({ ...glow, vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec2 vU; void main() { float a = pow(1. - vU.y, 1.5) * smoothstep(1., .55, abs(vU.x)); gl_FragColor = vec4(${BLUE} * a * .62, 1.); }` }), 3);
    // the lamp itself: never less than a couple of dots, however far off you are
    put(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ ...glow, vertexShader: 'uniform vec3 lamp; varying vec2 vU; void main() { vU = uv * 2. - 1.; vec4 v = viewMatrix * vec4(lamp, 1.); float s = max(.8, -v.z * .026); v.xyz += normalize(-v.xyz) * .5; v.xy += position.xy * s * vec2(1., .8); gl_Position = projectionMatrix * v; }', fragmentShader: `varying vec2 vU; void main() { float r = length(vU); float c = smoothstep(.62, .4, r); gl_FragColor = vec4(${BLUE} * (c + .45 * max(0., 1. - r)) + vec3(.62, .8, .8) * smoothstep(.45, .15, r), 1.); }` }), 4);
    look.round(new THREE.BoxGeometry(0.4, 0.22, 1.3).translate(x0 - 0.1, LAMP.y + 0.16, DOOR.z), tone(0.5));
    look.lamp(LAMP.clone().add(V(-0.9, -0.5, 0)), look.look.neon, 6.5, 2.1).first = 30;
    (this.body = look.weld(look.rounds)), (this.body.userData.moves = true), (look.rounds = was);
  }
  // open: s since it was told to (breaches.js), or under 0
  update(open) {
    const eye = this.look.game.camera.position;
    this.body.visible = eye.distanceTo(DOOR) < SEEN;
    const go = Math.max(0, Math.min(1, (open - 0.1) / 1.1)) ** 1.4;
    (this.leaf.position.x = -go * 3.2), (this.leaf.rotation.z = (go * 3.2) / OUT.r), (this.leaf.visible = go < 1);
    if (open >= 0 && this.was < 0 && open < 1) { const { sound } = this.look.game; const k = Math.max(0, 1 - eye.distanceTo(DOOR) / 80); sound.sfx('clang', 0.9 * k, 0, 0.45), sound.sfx('sdRumble', 0.9 * k, 0.1, 0.6), sound.sfx('clang', 0.6 * k, 1.1, 0.35); }
    this.was = open;
  }
}
