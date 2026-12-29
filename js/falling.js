// Where level 4's fight is: in the air, on the way back down to Earth (his, the Groom, Dec 29). You're falling the whole time, both of you: it's black over you to begin with, and burning; and then it's blue, and there are clouds, coming up.
// down: how far you've got, 0 the top of the air, 1 just over the ground. Nothing uses it yet: it's for level 4 (docs/level-4.md). How it looks is Claude's, NOT approved.
import * as THREE from 'three';
import { NOISE, V, clamp, mix, soft, some } from './doomkit.js';

const R = 5200; // m: how big the Earth is, from here. (It isn't)
const HIGH = [330, 46]; // m over it, to begin with and in the end

export class Falling {
  // set: whoever's got keep, shade, put, earth and u (rescue.js)
  constructor(set) {
    this.set = set;
    this.u = { edge: { value: -0.3 }, down: { value: 0 } };
    this.dome = set.put(new THREE.SphereGeometry(9000, 40, 28), set.shade({ side: THREE.BackSide, depthWrite: false, uniforms: this.u, vertexShader: 'varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float T, edge, down; varying vec3 p; ${NOISE}
      void main() { vec3 d = normalize(p); float e = max(0., d.y - edge); float sun = max(dot(d, normalize(vec3(.62, .16, -.78))), 0.);
        vec3 top = mix(vec3(.012, .02, .06), vec3(.1, .3, .68), down), low = mix(vec3(.2, .5, .95), vec3(.72, .86, .98), down); vec3 c = mix(low, top, smoothstep(0., mix(.24, .85, down), e)); c = mix(vec3(.85, .95, 1.), c, smoothstep(0., mix(.02, .07, down), e));
        vec3 cell = floor(d * 170.); c += step(.9965, h1(cell)) * smoothstep(.12, .4, e) * (1. - smoothstep(.1, .55, down)) * (.4 + .6 * h1(cell + 3.));
        c += vec3(1., .62, .28) * (pow(sun, 26.) * .55 + pow(sun, 5.) * .22) + vec3(1., .96, .82) * smoothstep(.9965, .998, sun);
        gl_FragColor = vec4(floor(c * 30. + .5) / 30., 1.); }` }), set.root, -5);
    // clouds, on their way past; and the wind
    const quad = new THREE.PlaneGeometry(1, 1);
    const many = (n, f) => { const g = new THREE.InstancedBufferGeometry(); (g.index = quad.index), g.setAttribute('position', quad.attributes.position), g.setAttribute('uv', quad.attributes.uv); g.setAttribute('at', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: n }, (_, k) => f(k)).flat()), 4)), (g.instanceCount = n); return g; };
    this.clouds = set.put(many(110, (k) => { const a = some(k, 121) * 6.283, r = 70 + 420 * some(k, 122) ** 1.4; return [Math.cos(a) * r, some(k, 123), Math.sin(a) * r, some(k, 124)]; }), set.shade({ transparent: true, depthWrite: false, uniforms: this.u, vertexShader: `uniform float T, down; attribute vec4 at; varying vec2 q; varying float id; varying float a; void main() { q = uv; id = at.w; float r = length(at.xz); float t = fract(at.y + T * (.16 + .5 * (1. - smoothstep(70., 490., r))) * (.7 + .5 * at.w)); vec3 c = vec3(at.x, mix(-190., 190., t), at.z); a = smoothstep(0., .16, t) * smoothstep(1., .82, t) * smoothstep(.02 + .5 * at.w, .2 + .5 * at.w, down); vec4 v = viewMatrix * modelMatrix * vec4(c, 1.); v.xy += position.xy * vec2(150., 62.) * (.5 + at.w) * (.45 + r / 420.); gl_Position = projectionMatrix * v; }`,
      fragmentShader: `uniform float T; varying vec2 q; varying float id; varying float a; ${NOISE} void main() { vec2 p = q * 2. - 1.; float f = fbm(vec3(q * vec2(3.4, 2.1), id * 20.)) * 1.7 - .38 - dot(p, p) * .85; if (f < .04) discard; vec3 c = mix(vec3(.62, .74, .92), vec3(1., .98, .94), smoothstep(-.7, .6, p.y + (f - .3))); gl_FragColor = vec4(floor(c * 14. + .5) / 14., min(.92, floor(f * 7. + .5) / 5.) * a); }` }), set.root, 1);
    this.wind = set.put(many(150, (k) => { const a = some(k, 131) * 6.283, r = 14 + 90 * some(k, 132); return [Math.cos(a) * r, some(k, 133), Math.sin(a) * r, some(k, 134)]; }), set.shade({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.u, vertexShader: 'uniform float T, down; attribute vec4 at; varying float a; void main() { float t = fract(at.y + T * (1.3 + at.w)); vec4 v = viewMatrix * modelMatrix * vec4(at.x, mix(-70., 90., t), at.z, 1.); vec4 w = viewMatrix * modelMatrix * vec4(at.x, mix(-70., 90., t) + (uv.y - .5) * (16. + 22. * at.w), at.z, 1.); w.x += position.x * .16; a = smoothstep(0., .2, t) * smoothstep(1., .7, t) * (1. - abs(uv.y * 2. - 1.)); gl_Position = projectionMatrix * w; }', fragmentShader: 'uniform float down; varying float a; void main() { gl_FragColor = vec4(mix(vec3(1., .5, .18), vec3(.8, .92, 1.), down) * a * .34, 1.); }' }), set.root, 2);
    // what they're pushing in front of them, and what comes off them: hot, till the air's thick enough to slow them down
    this.heat = { value: 1 };
    this.shell = () => set.put(new THREE.SphereGeometry(1, 30, 20), set.shade({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { heat: this.heat }, vertexShader: 'varying vec3 p; varying vec3 n; varying vec3 v; void main() { p = position; vec4 q = modelViewMatrix * vec4(position, 1.); v = q.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * q; }', fragmentShader: `uniform float T, heat; varying vec3 p; varying vec3 n; varying vec3 v; ${NOISE} void main() { float f = 1. - abs(dot(normalize(n), normalize(v))); float q = fbm(vec3(p.xz * 5., p.y * 2.2 - T * 6.)); float k = smoothstep(.35, -1., p.y) * (.05 + .9 * f * f) * (.35 + 1.1 * q) * heat; if (k < .04) discard; gl_FragColor = vec4(hot(k * 1.1) * (.1 + k), 1.); }` }), set.root, 6);
    this.shells = [this.shell(), this.shell()];
    const N = 700;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: N }, (_, k) => [some(k, 141) * 2 - 1, some(k, 142), some(k, 143) * 2 - 1]).flat(), 3)), g.setAttribute('id', new THREE.Float32BufferAttribute(Array.from({ length: N }, (_, k) => [k % 5 < 2 ? 0 : 1, some(k, 144)]).flat(), 2));
    this.from = [V(), V()];
    this.embers = new THREE.Points(set.keep(g), set.shade({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { heat: this.heat, A: { value: this.from[0] }, B: { value: this.from[1] } }, vertexShader: 'uniform float T, heat; uniform vec3 A, B; attribute vec2 id; varying float k; void main() { float t = fract(position.y + T * (.5 + .6 * id.y)); vec3 o = mix(A, B, id.x) + vec3(position.x, 0., position.z) * mix(5., 15., id.x) * (1. + t) + vec3(sin(T * 5. + id.y * 60.), mix(-9., 62., t), cos(T * 4. + id.y * 40.)); k = (1. - t) * step(id.y, heat); gl_Position = projectionMatrix * modelViewMatrix * vec4(o, 1.); gl_PointSize = k > 0. ? 1. + step(.7, id.y) + step(.93, id.y) : 0.; }', fragmentShader: 'varying float k; void main() { if (k <= 0.) discard; gl_FragColor = vec4(mix(vec3(1., .25, .04), vec3(1., .85, .5), k) * k, 1.); }' })), set.root.add(this.embers);
  }
  // Every frame, once the camera's where it's going. one, two: where each of them is, and there's somebody there
  at(cam, down, one, two) {
    const { set, u } = this;
    const high = mix(HIGH[0], HIGH[1], soft(down));
    set.earth(0, -R - high, 0, R);
    (u.down.value = clamp(down)), (u.edge.value = -Math.sin(Math.acos(R / (R + high + cam.position.y)))), this.dome.position.copy(cam.position);
    (this.clouds.visible = down > 0.02), (this.heat.value = 1 - soft((down - 0.3) / 0.5));
    [[one, 9, 12], [two, 15, 15]].forEach(([o, wide, tall], n) => { const m = this.shells[n]; m.visible = Boolean(o) && this.heat.value > 0.02; if (o) m.position.copy(o), m.scale.set(wide, tall, wide), this.from[n].copy(o); });
    if (!two) this.from[1].copy(one ?? V());
    this.embers.visible = Boolean(one) && this.heat.value > 0.02;
  }
}
