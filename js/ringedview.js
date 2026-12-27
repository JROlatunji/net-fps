// What you see through the last of the wrong portals (ringed.js; the Groom, Dec 27): ethereal space, going up past you; and the cult's hotdogs, spinning all round you, in rings that lean
// every which way, and close in, and come level, till they're one tight circle. This is the one place on the jumps they are (he'd had them off it till he asked). Where it lets you out,
// it's hanging in the air over the platform for a moment. How it looks is Claude's, NOT approved.
import * as THREE from 'three';
import { chant } from './chant.js';
import { NOISE } from './devoted.js';
import { hotdogMark } from './hotdogmark.js';
import { LASTS, VOID, closing, inVoid } from './ringed.js';
import { roar } from './roar.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const mod = (a, b) => ((a % b) + b) % b;
const [RINGS, EACH, STARS] = [5, 12, 420];
const [WIDE, TIGHT] = [17, 1.35]; // m from you, to begin with and at the end
const LEFT = 1.1; // s it hangs there, over the platform

export class Ringed {
  constructor(look) {
    this.look = look;
    this.game = look.game;
    this.root = new THREE.Group();
    this.root.visible = false;
    look.root.add(this.root);
    const own = (m) => (look.mats.set(m.uuid, m), m);
    this.uni = { time: { value: 0 }, near: { value: 0 } };
    const sky = new THREE.Mesh(new THREE.SphereGeometry(180, 32, 20), own(new THREE.ShaderMaterial({ uniforms: this.uni, side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `
      uniform float time; uniform float near; varying vec3 vD; ${NOISE}
      void main() {
        vec3 d = normalize(vD);
        // long veils of it, streaming up, that you're falling down between
        vec3 p = vec3(d.x * 2.6, d.y * 1.5 - time * (.5 + near), d.z * 2.6);
        float w = n3(p * 1.3 + n3(p * 2.1) * 1.4);
        float v = n3(vec3(d.x * 9. + w * 3., d.y * 1.3 - time * (1.1 + near * 1.6), d.z * 9.));
        float a = smoothstep(.42, .8, w) * (.35 + .65 * v), b = smoothstep(.5, .85, n3(p * .8 + 11.));
        vec3 c = mix(vec3(.004, .012, .035), vec3(.012, .05, .1), smoothstep(-1., .8, d.y));
        c += vec3(.05, .42, .62) * a * .75 + vec3(.32, .16, .5) * b * v * .55 + vec3(.6, .95, 1.) * pow(a, 3.) * .5;
        // (there's a light a very long way down, and you never get any nearer to it)
        c += vec3(.2, .7, .9) * pow(max(0., -d.y), 9.) * (.55 + .5 * near);
        gl_FragColor = vec4(floor(c * 26. + .5) / 26., 1.);
      }` })));
    sky.position.set(VOID.x, VOID.y, VOID.z), (sky.renderOrder = -5);
    this.root.add(sky);
    const lots = (g, m, n) => { const o = new THREE.InstancedMesh(g, own(m), n); (o.frustumCulled = false), o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); return o; };
    this.stars = lots(new THREE.BoxGeometry(0.05, 1, 0.05), new THREE.MeshBasicMaterial({ color: 0xbfeeff, fog: false, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }), STARS);
    this.root.add(this.stars);
    // the marks: what's there, and the light coming off it
    const { map } = hotdogMark(1, 256);
    look.mats.set('ringmark', map);
    const flat = new THREE.PlaneGeometry(2, 1);
    const [mark, glow] = [{}, { blending: THREE.AdditiveBlending }].map((o) => () => new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, ...o }));
    this.marks = [lots(flat, mark(), RINGS * EACH), lots(flat, glow(), RINGS * EACH), lots(flat, glow(), RINGS * EACH)];
    this.marks.forEach((o, i) => ((o.renderOrder = 3 + i), this.root.add(o)));
    this.over = lots(flat, glow(), EACH * 2);
    (this.over.visible = false), (this.over.renderOrder = 4);
    look.root.add(this.over);
    this.gone = 9;
    for (const o of [this.root, this.over]) o.traverse((q) => (q.userData.moves = true));
  }
  here(p) {
    return inVoid(p.x, p.y, p.z);
  }
  react(e, mine) {
    const { sound } = this.game;
    if (e.what === 'dropped') (this.gone = 0), (this.first = true);
    if (!mine) return;
    if (e.what === 'ring') (this.game.pitch = -0.15), (this.look.plunge.flash = 1), sound.sfx('flood', 0.8, 0, 0.6), sound.sfx('ready', 0.7, 0.1, 0.4);
    if (e.what === 'dropped') (this.game.pitch = -0.7), (this.look.plunge.flash = 1), (this.game.shake = 0.4), sound.sfx('grenade', 0.9, 0, 0.7), sound.sfx('flood', 1, 0, 1.2), sound.sfx('sdRumble', 0.8, 0.05, 1.2);
  }

  // A ring of them. c: the middle; r: how far out; a: how far round; q: how it's leaning; from: where in the lot
  ring(lots, from, n, c, r, a, q, size, bob = 0) {
    for (let i = 0; i < n; i++) {
      const g = a + (i / n) * 6.2832;
      _n.set(Math.cos(g), 0, Math.sin(g)).applyQuaternion(q);
      _u.set(0, 1, 0).applyQuaternion(q);
      _x.crossVectors(_u, _n);
      lots.forEach((o, k) => {
        const s = size * (1 + 0.1 * k * (1 + Math.sin(this.now * 5 + i)));
        _m.makeBasis(_x, _u, _n).scale(_s.set(s, s, s)).setPosition(_p.copy(c).addScaledVector(_n, r * (1 + 0.05 * k)).addScaledVector(_u, bob * Math.sin(this.now * 2.3 + i * 1.7)));
        o.setMatrixAt(from + i, _m);
      });
    }
  }

  // True, if you're in there
  update(time, dt) {
    const { game } = this;
    this.now = time;
    this.after(dt);
    const eye = game.camera.position;
    const on = this.here(eye);
    if (this.root.visible !== on) (this.root.visible = on), (this.t = 0);
    if (!on) return false;
    const m = (!game.obs && game.leaper?.vd ? game.leaper : null) ?? Object.values(game.lastView ?? {}).find((q) => q?.vd);
    const t = (this.t = m ? m.vt : this.t + dt);
    const far = closing(t);
    const k = 1 - far;
    (this.uni.time.value = time), (this.uni.near.value = k);
    // (they turn quicker and quicker)
    const turn = 0.5 * t + 1.6 * LASTS * (t / LASTS) ** 4;
    const r = mix(TIGHT, WIDE, far);
    const level = ease((k - 0.25) / 0.45);
    const one = ease((k - 0.62) / 0.26); // (and then they're all the one circle)
    for (let i = 0; i < RINGS; i++) {
      const lean = (1 - level) * (0.35 + 0.95 * some(i, 1));
      _q.setFromEuler(_e.set(lean * Math.sin(i * 2.4 + t * 0.3), 0, lean * Math.cos(i * 2.4 + t * 0.3)));
      const c = _c.copy(eye).setY(eye.y + ((i - (RINGS - 1) / 2) * mix(0.5, 3.2, far) * (1 - one)));
      this.ring(this.marks, i * EACH, EACH, c, r * (1 + 0.16 * (i % 2) * far), (i % 2 ? -1 : 1) * turn * (1 - level) + turn * level + i * (0.7 * (1 - one) + (6.2832 / EACH / RINGS) * one), _q, (0.2 * r + 0.05) * (1 + 0.35 * one), 0.4 * far);
    }
    this.marks[0].material.opacity = Math.min(1, t * 1.6);
    this.marks[1].material.color.setScalar((0.25 + 0.9 * k) * (0.75 + 0.25 * Math.sin(time * 9)) * Math.min(1, t));
    this.marks[2].material.color.setScalar(0.9 * k * k);
    for (let i = 0; i < STARS; i++) {
      const [a, d] = [some(i, 11) * 6.2832, 3 + 50 * some(i, 12)];
      const fast = 16 + 26 * some(i, 13);
      const y = mod(some(i, 14) * 90 + time * fast, 90) - 45;
      this.stars.setMatrixAt(i, _m.makeScale(1 + d * 0.05, 0.6 + fast * 0.05 * (1 + k), 1 + d * 0.05).setPosition(eye.x + d * Math.cos(a), eye.y + y, eye.z + d * Math.sin(a)));
    }
    for (const o of [this.stars, ...this.marks]) o.instanceMatrix.needsUpdate = true;
    if (k > 0.9) this.look.plunge.flash = Math.max(this.look.plunge.flash, ((k - 0.9) / 0.1) ** 2);
    game.shake = Math.max(game.shake ?? 0, 0.28 * ease((k - 0.5) * 2));
    chant(game.sound, 0.25 + 0.75 * k, 1200 + 6000 * k, t);
    roar(game.sound, 0.2 + 0.5 * k, 500 + 900 * k);
    return true;
  }
  // over the platform, once it's let you out: it opens, and it's gone
  after(dt) {
    if (this.gone > LEFT) return void (this.over.visible = false);
    this.gone += dt;
    const u = this.gone / LEFT;
    this.over.visible = true;
    for (let i = 0; i < 2; i++) this.ring([this.over], i * EACH, EACH, _c.set(148.5, -41.4 + i * 1.2, 46), 1.6 + 5 * ease(u), this.now * (i ? -5 : 5), _q.identity(), 0.7 + 0.8 * u);
    this.over.material.color.setScalar(1.3 * (1 - u) ** 1.5);
    this.over.instanceMatrix.needsUpdate = true;
  }
}
const [_p, _s, _n, _u, _x, _c, _q, _e, _m] = [...Array.from({ length: 6 }, () => V(0, 0, 0)), new THREE.Quaternion(), new THREE.Euler(), new THREE.Matrix4()];
