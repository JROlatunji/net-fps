// Yog-Sausoth (names.js; it was Dogithuluru to begin with. The Groom, Dec 29: “an even more Eldritch version of Shub-Dogoth… a cosmic horror hotdog the likes of which we've never seen, a world consuming leviathan”). What the station turns into. birth.js has it.
// A sausage as long as you like, split down its side, with light in it; a bun made out of what was the station, open like a pair of wings, and the seeds on it are eyes; arms that are strings of links; and a front end that peels back
// into a mouth. All of it hangs off one line (path), worked out here and handed to every shader: SPINE. The look's Claude's, NOT approved.
import * as THREE from 'three';
import { NOISE, V, clamp, mix, soft, some } from './doomkit.js';

const N = 40; // how many places along it the shaders are told about
const PETALS = 9;
export const ARMS = 18, LINKS = 15;
// Wound round a world: [x, y, z], where the world's 1 from its middle to its edge, at 0
const COIL = [[4.6, 0.4, -3.4], [3, -0.9, -2.3], [1.5, -1.5, -1.15], [-0.15, -1.62, -0.3], [-1.45, -0.98, 0.05], [-1.78, 0.25, -0.25], [-1.4, 1.35, -0.5], [-0.55, 1.95, -0.3], [0.3, 1.86, 0.3], [0.55, 1.42, 1.15]].map((p) => V(...p));
const curve = new THREE.CatmullRomCurve3(COIL, false, 'centripetal');

// Where any of it is, for every shader here (and the station's own: birth.js). s: along it, 0 the tail, 1 the mouth; a: round it, 0 is towards you and a quarter turn is up; k: how far out, 1 its skin
export const SPINE = `uniform vec4 C[${N}];
  vec4 at4(float s) { float f = clamp(s, 0., 1.) * ${(N - 1).toFixed(1)}; int i = int(min(floor(f), ${(N - 2).toFixed(1)})); float u = f - float(i); vec4 a = C[max(i - 1, 0)], b = C[i], c = C[i + 1], d = C[min(i + 2, ${N - 1})]; return b + .5 * u * (c - a + u * (2. * a - 5. * b + 4. * c - d + u * (3. * (b - c) + d - a))); }
  void frame(float s, out vec3 t, out vec3 n, out vec3 b) { t = normalize(at4(min(s + .012, 1.)).xyz - at4(max(s - .012, 0.)).xyz); n = normalize(vec3(0., 0., 1.) - t * t.z); b = cross(n, t); }
  vec3 around(float s, float a, float k) { vec3 t, n, b; frame(s, t, n, b); vec4 c = at4(s); return c.xyz + (n * cos(a) + b * sin(a)) * c.w * k; }`;
const LIT = `uniform float T, lamp, glow, hurt; uniform vec3 sun; ${NOISE}
  // three lights and no more: the sun, off to one side; something blue, behind it; and whatever it's got in it. In steps
  vec3 lit(vec3 c, vec3 w, float wet) { vec3 n = normalize(cross(dFdx(w), dFdy(w))); vec3 v = normalize(cameraPosition - w); if (dot(n, v) < 0.) n = -n; float d = max(dot(n, sun), 0.); float r = pow(1. - max(dot(n, v), 0.), 2.6); float s = pow(max(dot(reflect(-sun, n), v), 0.), 14.) * wet; float up = max(-n.y, 0.);
    vec3 o = c * (.1 + 1.35 * d * lamp + .16 * up) + vec3(1., .78, .55) * s * .5 * lamp + vec3(.1, .42, .85) * r * .55; o = mix(o, vec3(1., .85, .6), hurt * (.12 + .5 * r)); return floor(o * 24. + .5) / 24.; }`;

// The bun: where any of it is. s along it, b round it; how far it's open: spread
const BUN = `uniform float spread; uniform vec2 sa; float SA(float s) { return mix(sa.x, sa.y, s); }
    vec3 shell(float s, float b, float up, float thick) { float a = up * mix(.42, 2.72, b); float mid = abs(b - .5) * 2.; float ends = sqrt(max(0., 1. - pow(abs(s * 2. - 1.), 3.5))); float k = 1.16 + .2 * (1. - mid) + thick * .26 * (1. - .6 * mid) + spread * (.35 + 1.25 * mid * mid) * ends; float back = smoothstep(.45, 1., b); a += up * spread * (.12 - .4 * back); return around(SA(s), a, mix(.92, k, ends)); }`;

export const SEED = `uniform float wake, grown; varying vec3 o; varying vec3 w; varying float id; varying vec3 e1; ${LIT}
      void main() { vec3 c = lit(mix(vec3(.85, .72, .45), vec3(.6, .42, .2), id), w, .4); float lid = smoothstep(id * .75, id * .75 + .16, wake) * (1. - .96 * step(.985, fract(T * .13 + id * 5.))); vec2 p = o.xy - vec2(sin(T * .5 + id * 9.), cos(T * .4 + id * 7.)) * .12;
        if (o.z > 0. && abs(o.y) < .74 * lid * sqrt(max(0., 1. - o.x * o.x))) { float r = length(p); c = mix(vec3(.9, .86, .6), vec3(.75, .1, .06), smoothstep(.55, .95, length(o.xy)) + .25 * step(.8, n3(vec3(o.xy * 9., id)))); if (r < .5) c = mix(vec3(1., .82, .1), vec3(.95, .3, .02), r * 2.) * (1. + .5 * glow); if (abs(p.x) < .11 * (1. - pow(min(1., abs(p.y) / .5), 2.))) c = vec3(.01, 0., .02); c *= .8 + .3 * glow; }
        gl_FragColor = vec4(floor(c * 24. + .5) / 24., 1.); }`;
export class YogSausoth {
  // doom: whoever's got keep, shade and put (rescue.js)
  constructor(set) {
    this.set = set;
    this.root = new THREE.Group();
    this.C = Array.from({ length: N }, () => new THREE.Vector4());
    this.u = { C: { value: this.C }, grown: { value: 0 }, open: { value: 0 }, spread: { value: 0 }, sa: { value: new THREE.Vector2(0.3, 0.94) }, hurt: { value: 0 }, inner: { value: 0 }, wake: { value: 0 }, lamp: { value: 1 }, glow: { value: 1 }, sun: { value: V(0.75, 0.35, 0.55).normalize() }, headAt: { value: V() }, headX: { value: V(1, 0, 0) }, headY: { value: V(0, 1, 0) }, headZ: { value: V(0, 0, 1) }, headR: { value: 1 } };
    this.body(), this.bun(), this.eyes(), this.mouth(), this.arms(), this.marks();
  }
  put(geo, o, order = 0) {
    const m = this.set.put(geo, this.set.shade({ ...o, uniforms: { ...this.u, ...o.uniforms } }), this.root, order);
    return m;
  }
  sheet(nu, nv, more) {
    const g = new THREE.BufferGeometry();
    const at = [], ix = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) at.push(i / nu, j / nv, 0);
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; ix.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)), g.setIndex(ix);
    void more;
    return g;
  }
  // The sausage. It's been cooked too long: split along the side you can see, in a ragged line, and there's light in there; and mustard down the back of it, that's writing
  body() {
    this.put(this.sheet(210, 44), { side: THREE.DoubleSide, vertexShader: `uniform float T, grown; varying vec2 q; varying vec3 w; varying float cut; ${NOISE} ${SPINE}
      void main() { q = position.xy; float s = q.x, a = q.y * 6.28318; float side = atan(sin(a + .42), cos(a + .42)); float wander = .22 * sin(s * 26.) + .16 * (n3(vec3(s * 60., 1., 1.)) - .5) * 2.;
        float gape = (.1 + .2 * smoothstep(.12, .5, s) * (.6 + .4 * sin(s * 17. + T * .9))) * smoothstep(.25, .8, grown) * smoothstep(.99, .9, s); cut = abs(side - wander) / max(gape, .001);
        // (links, towards the tail of it; and it breathes)
        float link = pow(abs(cos(s * 3.14159 * 13.)), 14.) * smoothstep(.52, .34, s); float k = 1. - .5 * link + .05 * sin(s * 30. - T * 2.2) + .1 * (n3(vec3(s * 40., sin(a) * 2., cos(a) * 2.)) - .5) + .035 * n3(vec3(s * 170., a * 6., 3.));
        k += .1 * exp(-pow(cut - 1.15, 2.) * 14.) * step(.002, gape); if (cut < 1.) k -= .34 * sqrt(1. - cut * cut) ;
        vec4 m = modelMatrix * vec4(around(s, a, k), 1.); w = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }`,
    fragmentShader: `uniform float grown; varying vec2 q; varying vec3 w; varying float cut; ${LIT}
      void main() { float s = q.x, a = q.y * 6.28318; vec3 p = vec3(s * 34., sin(a) * 2.4, cos(a) * 2.4); float m = fbm(p * 1.3), v = 1. - abs(n3(p * vec3(2.4, 2., 2.)) * 2. - 1.);
        vec3 c = mix(vec3(.17, .035, .03), vec3(.42, .1, .06), m); c = mix(c, vec3(.05, .012, .02), smoothstep(.45, .8, fbm(p * .6 + 9.))); c += vec3(.3, .05, .1) * smoothstep(.9, 1., v) * .5;
        c = lit(c, w, 1.);
        // what's in it
        if (cut < 1.) { float f = fbm(vec3(s * 90., cut * 2., T * .7)); float rib = pow(abs(sin(s * 260. + 2. * n3(vec3(s * 30., 1., T * .3)))), 6.); c = mix(vec3(.55, .02, .06), mix(vec3(.12, .5, 1.), vec3(.85, .97, 1.), f), smoothstep(.95, .1, cut)) * (.35 + .9 * f) * (1. - .55 * rib) * glow * (.8 + .2 * sin(T * 2.6 - s * 20.)); }
        else c += vec3(.1, .45, .95) * exp(-(cut - 1.) * 2.2) * .5 * glow * smoothstep(.3, .8, grown);
        // the mustard: a line that goes from side to side, and it's lit
        float y = atan(sin(a - 1.02), cos(a - 1.02)); float z = abs(fract(s * 21.) * 2. - 1.) * 1.1 - .55; float d = abs(y - z * .55) ; float must = smoothstep(.17, .1, d) * smoothstep(.1, .2, s) * smoothstep(.97, .93, s) * step(s, smoothstep(.35, .9, grown) * 1.1); c = mix(c, vec3(1., .7, .08) * (.55 + .55 * glow * (.6 + .4 * sin(T * 3. + s * 40.))), must);
        gl_FragColor = vec4(c, 1.); }` });
  }
  // The bun: half over it and half under. q.x along, q.y round
  bun() {
    const g = this.sheet(90, 22);
    for (const up of [1, -1]) for (const thick of [1, 0]) this.put(g, { side: THREE.DoubleSide, uniforms: { up: { value: up }, thick: { value: thick } }, vertexShader: `uniform float T, grown, up, thick; varying vec2 q; varying vec3 w; ${NOISE} ${SPINE} ${BUN}
      void main() { q = position.xy; float torn = .1 * (n3(vec3(q.x * 26., up * 3., 1.)) - .5) * step(.5, abs(q.y * 2. - 1.)); float g = smoothstep(.12, .75, grown); vec3 o = shell(q.x, clamp(q.y + torn, 0., 1.), up, thick * (.8 + .35 * n3(vec3(q * vec2(20., 7.), up)))); o = mix(around(SA(q.x), up * mix(.42, 2.72, q.y), .6), o, g); vec4 m = modelMatrix * vec4(o, 1.); w = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }`,
    fragmentShader: `uniform float up, thick, spread, grown; varying vec2 q; varying vec3 w; ${LIT}
      void main() { vec2 p = q * vec2(46., 9.); float n = fbm(vec3(p * .5, up));
        // (toasted on the outside, and it's still got the station's plates in it, and its lights)
        vec2 f = abs(fract(p) - .5); float seam = step(.44, max(f.x, f.y)); float id = h1(vec3(floor(p), up + 2.)); vec3 crust = mix(vec3(.3, .13, .05), vec3(.62, .34, .13), n); crust = mix(crust, vec3(.1, .035, .02), smoothstep(.55, .8, fbm(vec3(p * .23, 4. + up))));
        vec3 plate = mix(vec3(.2, .22, .27), vec3(.38, .4, .46), id) * (1. - .7 * seam); vec3 c = mix(crust, plate, step(.6, id) * .75); if (thick < .5) c = mix(vec3(.34, .22, .19), vec3(.16, .06, .08), n) * (1. - .4 * step(.8, fract(q.x * 60.)));
        c = lit(c, w, .25); c += vec3(.12, .55, 1.) * seam * step(.72, id) * glow * .8 * (.5 + .5 * sin(T * 2. + id * 20.)); float edge = smoothstep(.1, .0, min(q.y, 1. - q.y)); c += vec3(.1, .5, 1.) * edge * glow * .45 * spread;
        gl_FragColor = vec4(c, 1.); }` });
  }
  // The seeds. They open; and they look at you
  eyes() {
    const M = 190;
    const g = new THREE.InstancedBufferGeometry();
    const b = new THREE.SphereGeometry(1, 12, 9);
    (g.index = b.index), g.setAttribute('position', b.attributes.position);
    g.setAttribute('on', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: M }, (_, n) => [0.04 + 0.92 * some(n, 61), 0.07 + 0.86 * some(n, 62), n % 5 < 3 ? 1 : -1, some(n, 63)]).flat()), 4)), (g.instanceCount = M);
    this.look = { value: V(0, 0, 999) };
    this.put(g, { uniforms: { look: this.look }, vertexShader: `uniform float T, grown, wake, inner; attribute vec4 on; varying vec3 o; varying vec3 w; varying float id; varying vec3 e1; ${NOISE} ${SPINE} ${BUN}
      void main() { id = on.w; o = position; float s = on.x, b = on.y; vec3 c = shell(s, b, on.z, 1.), x = normalize(shell(s + .01, b, on.z, 1.) - shell(s - .01, b, on.z, 1.)), y = normalize(shell(s, b + .02, on.z, 1.) - shell(s, b - .02, on.z, 1.)); vec3 z = normalize(cross(x, y)) * on.z; if (dot(z, c - at4(SA(s)).xyz) < 0.) z = -z; if (inner > .5) { c = shell(s, b, on.z, 0.); z = -z; }
        float big = at4(SA(s)).w * (.15 + .36 * pow(on.w, 3.5)) * smoothstep(.3, .8, grown); e1 = vec3(dot(normalize(-c), x), dot(normalize(-c), y), 1.);
        vec4 m = modelMatrix * vec4(c + (x * position.x * 1.5 + y * position.y + z * position.z * .8) * big, 1.); w = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }`,
    fragmentShader: SEED });
  }
  // The end of it: a sausage's end, and then it peels back, in strips, with teeth all the way up the insides of them; and there's no bottom to it
  mouth() {
    const PET = `uniform float open, headR; uniform vec3 headAt, headX, headY, headZ; const float PI = 3.14159;
      vec3 petal(float u, float v, float k) { float f = (k + .5) / ${PETALS.toFixed(1)} * 6.28318; float wave = .12 * sin(T * 1.7 + k * 2.3) * open * u; float bend = max(.05, open * (2.05 + .3 * sin(k * 5.)) + wave); float far = headR * (2.3 + .55 * sin(k * 3.7 + 1.));
        vec2 shut = vec2(cos(u * PI * .5), 1.15 * sin(u * PI * .5)) * headR, wide = vec2(headR + far * (1. - cos(bend * u)) / bend, far * sin(bend * u) / bend); vec2 p = mix(shut, wide, smoothstep(0., .3, open));
        float half_ = tan(PI / ${PETALS.toFixed(1)}) * (open < .3 ? mix(p.x, headR, open * 3.3) : headR) * mix(1., (1. - pow(u, 2.2)) * (1. + .5 * u), smoothstep(0., .3, open)); vec2 q = vec2(p.x, v * half_); float c = cos(f), s = sin(f); return headAt + headX * (q.x * c - q.y * s) + headY * (q.x * s + q.y * c) + headZ * p.y; }`;
    const g = new THREE.InstancedBufferGeometry().copy(this.sheet(16, 10));
    g.setAttribute('which', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: PETALS }, (_, n) => n)), 1)), (g.instanceCount = PETALS);
    this.put(g, { side: THREE.DoubleSide, vertexShader: `uniform float T, grown; attribute float which; varying vec2 q; varying vec3 w; varying float id; varying float inside; ${NOISE} ${PET}
      void main() { q = position.xy; id = which; float v = q.y * 2. - 1.; vec3 a = petal(q.x, v, which); vec3 n = cross(petal(q.x + .02, v, which) - petal(q.x - .02, v, which), petal(q.x, v + .05, which) - petal(q.x, v - .05, which)); vec4 m = modelMatrix * vec4(a, 1.); w = m.xyz; inside = dot(normalize(mat3(modelMatrix) * n), normalize(cameraPosition - w)); gl_Position = projectionMatrix * viewMatrix * m; }`,
    fragmentShader: `uniform float open; varying vec2 q; varying vec3 w; varying float id; varying float inside; ${LIT}
      void main() { vec3 p = vec3(q.x * 6., q.y * 3., id); float m = fbm(p * 1.4); vec3 c; if (inside > 0.) { c = mix(vec3(.17, .035, .03), vec3(.42, .1, .06), m); c = lit(c, w, 1.); } else { float v = 1. - abs(n3(p * 1.7) * 2. - 1.); c = mix(vec3(.5, .05, .1), vec3(.85, .25, .28), m); c = lit(c, w, 1.4) + c * .16; c += vec3(.12, .5, 1.) * smoothstep(.88, 1., v) * glow * .8; c = mix(c, vec3(.35, .75, 1.), smoothstep(.22, 0., q.x) * .7 * glow * open); }
        gl_FragColor = vec4(c, 1.); }` });
    // teeth
    const cone = new THREE.ConeGeometry(1, 1, 5).translate(0, 0.5, 0);
    const t = new THREE.InstancedBufferGeometry();
    (t.index = cone.index), t.setAttribute('position', cone.attributes.position);
    const list = [];
    for (let k = 0; k < PETALS; k++) for (let r = 0; r < 7; r++) for (let j = 0; j < 7 - Math.floor(r / 2); j++) { const wide = 7 - Math.floor(r / 2); list.push(0.08 + r * 0.125 + 0.04 * some(k * 50 + r * 7 + j, 71), ((j + 0.5) / wide) * 1.7 - 0.85, k, some(k * 90 + r * 9 + j, 72)); }
    t.setAttribute('on', new THREE.InstancedBufferAttribute(new Float32Array(list), 4)), (t.instanceCount = list.length / 4);
    this.put(t, { side: THREE.DoubleSide, vertexShader: `uniform float T; attribute vec4 on; varying vec3 w; varying float y; ${PET}
      void main() { y = position.y; float u = on.x, v = on.y, k = on.z; vec3 a = petal(u, v, k), x = normalize(petal(u + .02, v, k) - petal(u - .02, v, k)), z = normalize(petal(u, v + .06, k) - petal(u, v - .06, k)); vec3 n = normalize(cross(x, z)); if (dot(n, headAt + headZ * headR * 1.6 - a) < 0.) n = -n; float big = headR * (.1 + .15 * on.w) * smoothstep(.1, .5, open); n = normalize(n - x * .55);
        vec4 m = modelMatrix * vec4(a + (x * position.x * .24 + z * position.z * .24 + n * position.y * 1.7) * big, 1.); w = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }`, fragmentShader: `varying vec3 w; varying float y; ${LIT} void main() { gl_FragColor = vec4(lit(mix(vec3(.5, .34, .2), vec3(.98, .94, .82), smoothstep(0., .5, y)), w, 1.) + .06, 1.); }` });
    // and down it: rings of them, going round, and a sky at the bottom that isn't this one
    this.put(new THREE.CircleGeometry(1, 48), { side: THREE.DoubleSide, vertexShader: `uniform float T; varying vec2 q; ${PET} void main() { q = position.xy; vec4 m = modelMatrix * vec4(headAt + (headX * q.x + headY * q.y) * headR * 1.02 - headZ * headR * .1, 1.); gl_Position = projectionMatrix * viewMatrix * m; }`,
      fragmentShader: `uniform float open; varying vec2 q; ${LIT}
      void main() { float r = length(q), a = atan(q.y, q.x); float deep = -log(max(r, .02)); float k = deep * 3.2 - T * .35; float ring = floor(k), f = fract(k); float turn = a / 6.28318 * (14. + mod(ring, 3.) * 3.) + ring * .37 + T * .12 * (mod(ring, 2.) * 2. - 1.); float th = abs(fract(turn) - .5) * 2.; vec3 c = mix(vec3(.5, .04, .1), vec3(.12, .0, .05), f) * (.4 + .6 * n3(vec3(q * 9., ring))); if (th < 1. - f * 1.35) c = mix(vec3(.95, .9, .74), vec3(.45, .25, .16), f);
        c *= smoothstep(2.4, .2, deep); float eye = smoothstep(.42, .12, r); float sw = fbm(vec3(cos(a + deep * 3. - T * .6) * r * 9., sin(a + deep * 3. - T * .6) * r * 9., T * .2)); c = mix(c, mix(vec3(.02, .05, .16), vec3(.25, .7, 1.), smoothstep(.45, .75, sw)) + step(.93, n3(vec3(q * 60., 1.))) * .8, eye); c += vec3(.75, .93, 1.) * smoothstep(.13, .03, r) * glow * (.8 + .2 * sin(T * 9.)); gl_FragColor = vec4(floor(c * 24. + .5) / 24., 1.); }` });
  }
  // Strings of links
  arms() {
    const b = new THREE.CapsuleGeometry(1, 1.5, 3, 8);
    const g = new THREE.InstancedBufferGeometry();
    (g.index = b.index), g.setAttribute('position', b.attributes.position), (g.instanceCount = ARMS * LINKS);
    this.mats = ['m0', 'm1', 'm2', 'm3'].map((n) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(ARMS * LINKS * 4), 4); a.setUsage(THREE.DynamicDrawUsage), g.setAttribute(n, a); return a; });
    this.put(g, { vertexShader: 'attribute vec4 m0, m1, m2, m3; varying vec3 w; varying vec3 p; varying float tip; void main() { mat4 i = mat4(vec4(m0.xyz, 0.), vec4(m1.xyz, 0.), vec4(m2.xyz, 0.), vec4(m3.xyz, 1.)); tip = m3.w; p = position + m0.w * 7.; vec4 m = modelMatrix * i * vec4(position, 1.); w = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }',
      fragmentShader: `varying vec3 w; varying vec3 p; varying float tip; ${LIT} void main() { float n = fbm(p * 1.6), v = 1. - abs(n3(p * 2.4) * 2. - 1.); vec3 c = lit(mix(vec3(.15, .03, .03), vec3(.4, .1, .06), n), w, 1.); c += vec3(.12, .5, 1.) * smoothstep(.9, 1., v) * glow * (.25 + tip); gl_FragColor = vec4(c, 1.); }` });
  }
  // The cult's mark, over and over, in rings round behind its head
  marks() {
    const map = this.set.mark;
    const M = 34;
    const g = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2, 1));
    g.setAttribute('on', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: M }, (_, n) => (n < 12 ? [n / 12, 2.7, 0.62, 1] : [(n - 12) / 22, 4.3, 0.82, -1])).flat()), 4)), (g.instanceCount = M);
    this.halo = this.put(g, { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { map: { value: map }, much: (this.much = { value: 0 }) }, vertexShader: `uniform float T, headR, much; uniform vec3 headAt, headX, headY, headZ; attribute vec4 on; varying vec2 at; void main() { at = uv; float a = on.x * 6.28318 + T * .16 * on.w; float r = headR * on.y * mix(.6, 1., much); vec3 o = headX * cos(a) + headY * sin(a), t = headY * cos(a) - headX * sin(a); vec3 p = headAt - headZ * headR * 1.1 + o * r + (t * position.x + o * position.y) * headR * on.z * much; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
      fragmentShader: 'uniform sampler2D map; uniform float T, much; varying vec2 at; void main() { vec4 c = texture2D(map, at); gl_FragColor = vec4(c.rgb * c.a * much * (.75 + .25 * sin(T * 4.)), 1.); }' }, 3);
  }

  // Where the line of it goes, and how fat it is there. grown: 0 it's still a station, 1 it isn't; coil: wound round a world, big from its middle to its edge
  path(s, grown, coil, big, T, to) {
    const h = clamp((s - 0.7) / 0.3) ** 2;
    const fat = (0.16 + 0.84 * soft(s / 0.42)) * (1 + 0.16 * Math.sin(s * 9 + 1)) * (1 - 0.16 * soft((s - 0.8) / 0.1) + 0.2 * soft((s - 0.9) / 0.1));
    if (coil) {
      curve.getPoint(s, _a).multiplyScalar(big);
      _a.x += big * 0.045 * Math.sin(s * 9 + T * 0.55), (_a.y += big * 0.05 * Math.sin(s * 7 - T * 0.5)), (_a.z += big * 0.05 * h * Math.sin(T * 0.7));
      return to.set(_a.x, _a.y, _a.z, fat * big * 0.33 * grown);
    }
    const long = mix(88, 178, grown);
    const y = -5.6 + grown * (15 * Math.sin(s * 8 + T * 0.8) + 44 * h), z = -30 + grown * (16 * Math.cos(s * 6 + T * 0.6) + 62 * h);
    return to.set((s - 0.5) * 2 * long - 26 * h * grown, y, z, fat * mix(1.5, 27, grown ** 1.4));
  }
  // One of its arms: where it comes off it, how thick, and what it's after, if it is. (front: from behind its mouth)
  arm(k) {
    const front = k < 8;
    return { front, s: front ? 0.955 : 0.36 + 0.55 * ((k - 8) / (ARMS - 9)), a: front ? (k / 8) * 6.283 + 0.3 : -1.1 - 1.3 * some(k, 81) + (k % 2) * 0.5, thick: (front ? 0.17 : 0.14) * (0.8 + 0.5 * some(k, 82)) };
  }
  frame(s) {
    const f = (v) => { const i = clamp(v) * (N - 1); const n = Math.min(N - 2, Math.floor(i)); return _c.copy(this.C[n]).lerp(this.C[n + 1], i - n); };
    f(s + 0.02), _t.set(_c.x, _c.y, _c.z), f(s - 0.02), _t.sub(_a.set(_c.x, _c.y, _c.z)).normalize();
    _n.set(0, 0, 1).addScaledVector(_t, -_t.z).normalize(), _b.crossVectors(_n, _t);
    const c = f(s);
    return c;
  }
  // T: the clock; open: its mouth; spread: the bun; wake: its eyes
  set_({ T, grown, coil = 0, big = 1, open = 0, spread = 0, wake = 0, lamp = 1, glow = 1, much = 0, hurt = 0 }) {
    const { u } = this;
    for (let i = 0; i < N; i++) this.path(i / (N - 1), grown, coil, big, T, this.C[i]);
    (u.grown.value = grown), (u.open.value = open), (u.spread.value = spread), (u.wake.value = wake), (u.lamp.value = lamp), (u.glow.value = glow), (u.hurt.value = hurt), (this.much.value = much), (this.halo.visible = much > 0);
    const c = this.frame(1);
    u.headAt.value.set(c.x, c.y, c.z), (u.headR.value = c.w), u.headZ.value.copy(_t), u.headX.value.copy(_n), u.headY.value.copy(_b);
    const R = c.w;
    // the arms: some of them from behind its mouth, and the rest from underneath
    for (let k = 0; k < ARMS; k++) {
      const { front, s, a, thick, to } = this.arm(k);
      const o = this.frame(s);
      const fat = thick * o.w * soft((grown - 0.35) / 0.45);
      _at.set(o.x, o.y, o.z), _out.copy(_n).multiplyScalar(Math.cos(a)).addScaledVector(_b, Math.sin(a));
      _at.addScaledVector(_out, o.w * 0.8), _dir.copy(_out).addScaledVector(_t, front ? 0.5 : 0.1).normalize();
      _axis.copy(_t);
      for (let j = 0; j < LINKS; j++) {
        const f = j / (LINKS - 1);
        if (to) {
          // (one that's going for something: bent over in the middle, and out to it)
          const g = (j + 0.5) / LINKS;
          _axis.copy(_at0.set(o.x, o.y, o.z)).lerp(to, 0.45).addScaledVector(_b, o.w * 1.6), _axis.x += 0;
          const pt = (q, v) => v.copy(_at0).multiplyScalar((1 - q) ** 2).addScaledVector(_axis, 2 * q * (1 - q)).addScaledVector(to, q * q);
          pt(g, _at), pt(Math.min(1, g + 0.03), _s).sub(_at).normalize(), _q.setFromUnitVectors(_up, _s);
          const r = fat * (1 - 0.45 * f);
          _m.compose(_at, _q, _s.set(r, (_at0.distanceTo(_axis) + _axis.distanceTo(to)) / LINKS / 3.3, r));
          const e = _m.elements, i = k * LINKS + j;
          this.mats[0].setXYZW(i, e[0], e[1], e[2], some(i, 83)), this.mats[1].setXYZW(i, e[4], e[5], e[6], 0), this.mats[2].setXYZW(i, e[8], e[9], e[10], 0), this.mats[3].setXYZW(i, e[12], e[13], e[14], f);
          continue;
        }
        const w = Math.sin(T * 1.1 + k * 1.9 - j * 0.42), v = Math.cos(T * 0.8 + k * 2.7 - j * 0.33);
        _dir.addScaledVector(_t, 0.2 * w + (front ? 0.05 : 0.04)).addScaledVector(_b, 0.17 * v).addScaledVector(_n, 0.1 * w * v).normalize();
        const r = fat * (1 - 0.72 * f) + 1e-4;
        const step = r * 3.1;
        _at.addScaledVector(_dir, step / 2);
        _q.setFromUnitVectors(_up, _dir), _m.compose(_at, _q, _s.setScalar(r)), _at.addScaledVector(_dir, step / 2);
        const e = _m.elements, i = k * LINKS + j;
        this.mats[0].setXYZW(i, e[0], e[1], e[2], some(i, 83)), this.mats[1].setXYZW(i, e[4], e[5], e[6], 0), this.mats[2].setXYZW(i, e[8], e[9], e[10], 0), this.mats[3].setXYZW(i, e[12], e[13], e[14], f);
      }
    }
    for (const a of this.mats) a.needsUpdate = true;
    void R;
  }
}
const [_a, _t, _n, _b, _at, _out, _dir, _axis, _s, _at0] = Array.from({ length: 10 }, () => V());
const _up = V(0, 1, 0);
const [_c, _q, _m] = [new THREE.Vector4(), new THREE.Quaternion(), new THREE.Matrix4()];
