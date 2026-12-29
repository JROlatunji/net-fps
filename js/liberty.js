// The harbour, when the clock runs out (doom.js): the Statue of Liberty, what the cake does to it, and the tall ones you'd know behind it. His (the Groom, Dec 29): it goes through her, and then into the city. How is Claude's, NOT approved.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { NOISE, V, clamp, mix, soft } from './doomkit.js';
import { D, SAYS } from './doomed.js';
import { landmarks } from './landmarks.js';
import { CAKE } from './opening.js';

const AT = V(40, 0, -1700); // where she is; and she's got her back to the city
const FORT = 9; // m: what she's stood on's stood on
const CHEST = V(-0.5, FORT + 44 + 24.5, 0); // (hers)
const IN = V(6, 4.5, -40).normalize(); // the way it comes in, from there
const FROM = V(4200, 2500, 950); // and before that, from a very long way off
const HALF = 2.35; // m: how far from the middle of it to the edge of the hole
const chest = CHEST.clone().add(AT);
// How loud the cake is, about, as it says its line: two halves, and a breath between (scripts/cake-voice.py)
const SAID = SAYS.find(([, id]) => id === 'doom2')[0];
const spoken = (T) => { const t = T - SAID; const on = (a, b) => soft((t - a) / 0.25) * (1 - soft((t - b) / 0.7)); return Math.max(on(0, 1.4), on(2, 4.4)) * (0.72 + 0.28 * Math.sin(t * 13)); };

export class Liberty {
  constructor(doom) {
    this.doom = doom;
    const u = { cut: { value: -99 }, since: { value: -1 }, mid: { value: CHEST }, way: { value: IN } };
    this.u = u;
    // her: the same one as on the title screen, only as big as she is
    const one = landmarks(true).geometry;
    const her = one.clone().translate(-400, -16, -290).scale(1 / 0.48, 1 / 0.48, 1 / 0.48).translate(0, 44 + FORT, 0).rotateY(Math.PI);
    const paint = (g, c) => { g = g.index ? g.toNonIndexed() : g; const k = new THREE.Color(c); g.deleteAttribute('uv'), g.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: g.attributes.position.count }, () => k.toArray()).flat(), 3)); return g; };
    const box = (x, y, z, w, h, d, c, turn = 0) => paint(new THREE.BoxGeometry(w, h, d).rotateY(turn).translate(x, y, z), c);
    const isle = [paint(new THREE.CylinderGeometry(74, 82, 4, 22).scale(1, 1, 1.25).translate(0, 0, 14), 0x1f3324)];
    for (const t of [0, Math.PI / 4]) isle.push(box(0, FORT / 2, 0, 46, FORT, 46, 0x6d5f56, t), box(0, FORT - 0.6, 0, 48, 1.2, 48, 0x8f7d6b, t));
    for (let n = 0; n < 40; n++) { const a = n * 2.399; const r = 42 + 26 * ((n * 0.618) % 1); isle.push(paint(new THREE.IcosahedronGeometry(3 + (n % 4), 0).translate(Math.sin(a) * r, 4.5, 14 + Math.cos(a) * r * 1.2), n % 3 ? 0x1a3a22 : 0x25482a)); }
    const strip = (g) => { g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k); return g; };
    const NIGHT = `uniform float T, heat, wave; uniform vec3 fire; varying vec3 c; varying vec3 p; varying vec3 w; varying vec3 n; ${NOISE}
      vec3 night(vec3 b) { float lit = max(dot(normalize(n), normalize(fire - w)), 0.); return b * .3 + b * heat * vec3(3.6, 1.35, .4) * (lit * 1.2 + .1); }`;
    const vert = 'attribute vec3 color; varying vec3 c; varying vec3 p; varying vec3 w; varying vec3 n; void main() { c = color; p = position; n = normal; vec4 q = modelMatrix * vec4(position, 1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }';
    // (cut: how far along its way it's got, m from the middle of her. since: s since it went in)
    this.her = doom.put(mergeGeometries([her, ...isle].map(strip)), doom.shade({ side: THREE.DoubleSide, uniforms: u, vertexShader: vert, fragmentShader: `uniform float cut, since; uniform vec3 mid, way; ${NIGHT}
      void main() { vec3 q = p - mid; float along = -dot(q, way); vec3 off = q + way * along; float r = length(off); float a = atan(off.x, off.y);
        float e = ${HALF.toFixed(2)} * (1. + .5 * (n3(vec3(sin(a) * 2.6, cos(a) * 2.6, along * .25)) - .5) + .04 * smoothstep(0., 1.5, since) * sin(a * 7.)); bool been = cut > along && abs(along) < 22.;
        if (been && r < e) discard;
        // (what lights her from underneath, of a night)
        vec3 col = night(c) + c * vec3(.75, .9, .8) * (1. - .75 * smoothstep(20., 95., p.y)) * step(${FORT.toFixed(1)}, p.y) * (.7 + .6 * max(-n.z, 0.) + .3 * max(-n.x, 0.)) * (1. - .7 * heat);
        if (!gl_FrontFacing) col = c * .05 + (been ? hot(.62 + .3 * n3(p * .9 + T)) * exp(-(r - e) * .3) : vec3(0.));
        if (been) { float k = exp(-(r - e) * .42); float drip = smoothstep(.55, .8, n3(vec3(off.x * 1.5, off.y * .22 + since * .7, 3.))) * step(off.y, 0.) * exp(-abs(off.x) * .35) * smoothstep(9. * since + 2., 1., -off.y); col += hot(max(k * (1.15 - .13 * since), drip * .85)) * max(k, drip) * 1.15; }
        float near = -dot(q, way) - cut; col += c * vec3(5., 1.5, .3) * exp(-r * .13) * exp(-abs(near) * .05) * step(near, 40.) * step(cut, 40.);
        col = mix(col, hot(.35 + .75 * n3(p * .12 + vec3(0., -T * 2., 0.))), clamp((wave - (length(w.xz) - 40.)) / 60., 0., 1.));
        gl_FragColor = vec4(floor(col * 28. + .5) / 28., 1.); }` }));
    this.her.position.copy(AT);
    this.shards = doom.lumps(doom.city, { t0: D.pierce + 0.02, k: 0.036, fall: 0.25, out: 0.62, n: 260 });
    this.shards.position.copy(chest).addScaledVector(IN, -5), this.shards.quaternion.setFromUnitVectors(V(0, 1, 0), IN.clone().negate());
    this.spit = doom.lumps(doom.city, { t0: D.pierce - 0.12, k: 0.02, fall: 0.5, out: 1.3, n: 120 }); // (and back out of the front)
    this.spit.position.copy(chest).addScaledVector(IN, 7), this.spit.quaternion.setFromUnitVectors(V(0, 1, 0), IN);
    // the Empire State; the Chrysler; and the one that's downtown
    const both = landmarks(false).geometry;
    const from = one.attributes.position.count * 3;
    const tower = new THREE.BufferGeometry();
    for (const k of ['position', 'normal', 'color']) tower.setAttribute(k, new THREE.BufferAttribute(both.attributes[k].array.slice(from), 3));
    tower.translate(-15, 0, 151).scale(3.35, 3.5, 3.35).translate(118, 0, -300);
    const chrysler = [box(0, 90, 0, 34, 180, 34, 0x6f6a72), box(0, 200, 0, 25, 60, 25, 0x7d7780)];
    for (let k = 0; k < 5; k++) chrysler.push(paint(new THREE.CylinderGeometry(15.5 - 3 * k, 17 - 3 * k, 13, 8).translate(0, 236 + 12 * k, 0), k % 2 ? 0xfff0c0 : 0xaeb6c2));
    chrysler.push(paint(new THREE.ConeGeometry(3.4, 44, 6).translate(0, 312, 0), 0xc8d0dc));
    for (let y = 10; y < 225; y += 9) for (const s of [-1, 1]) if ((y * 7 + s * 3) % 5) chrysler.push(box(s * 6, y, 0, 4, 3, y > 170 ? 25.6 : 34.6, 0xffd890), box(0, y, s * 6, y > 170 ? 25.6 : 34.6, 3, 4, 0xffd890));
    const one_ = [paint(new THREE.CylinderGeometry(22, 34, 400, 4).rotateY(Math.PI / 4).translate(0, 200, 0), 0x44586c), paint(new THREE.CylinderGeometry(33, 23, 400, 4).translate(0, 200, 0), 0x35485c), paint(new THREE.CylinderGeometry(0.8, 2.6, 120, 6).translate(0, 460, 0), 0xe8f0ff), box(0, 401, 0, 32, 5, 32, 0xdff0ff, Math.PI / 4)];
    for (let y = 14; y < 390; y += 11) for (let s = 0; s < 4; s++) if ((y * 3 + s * 5) % 7 > 1) one_.push(box(((y * 13 + s * 7) % 20) - 10, y, 0, 6, 3, mix(49, 33, y / 400), 0xcfe6ff));
    const tall = mergeGeometries([tower, ...chrysler.map((g) => g.translate(-150, 0, -420)), ...one_.map((g) => g.translate(-120, 0, -850))].map(strip));
    this.tall = doom.put(tall, doom.shade({ side: THREE.DoubleSide, vertexShader: `uniform float wave; ${vert.replace('w = q.xyz;', 'float r = length(vec2(q.x, q.z)); float o = max(0., min(1., (wave - r) / 420.)); q.z -= q.y * o * o * .9; q.y *= max(.2, 1. - .5 * o * o); w = q.xyz;')}`, fragmentShader: `${NIGHT}
      void main() { float lamp = smoothstep(.62, .8, min(c.r, max(c.g, c.b))); vec3 col = mix(night(c), c * .85, lamp * (1. - .6 * heat)); float burnt = clamp((wave - length(w.xz) + 20.) / 60., 0., 1.); col = mix(col, vec3(.02, .012, .01) + hot(.7 * smoothstep(.4, .85, fbm(vec3(p.x, p.y - T * 40., p.z) * .035))), burnt); gl_FragColor = vec4(floor(col * 26. + .5) / 26., 1.); }` }));
    // what it goes down through
    this.clouds = new THREE.Group(), doom.city.add(this.clouds);
    const wisp = doom.shade({ transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'varying vec2 at; varying float id; void main() { at = uv; vec4 q = modelMatrix * vec4(position, 1.); id = modelMatrix[3].x * .013 + modelMatrix[3].z * .07; gl_Position = projectionMatrix * viewMatrix * q; }', fragmentShader: `uniform float T; varying vec2 at; varying float id; ${NOISE} void main() { vec2 q = at * 2. - 1.; float a = fbm(vec3(at * vec2(3., 7.), id)) * 1.5 - .3 - dot(q, q) * .75; if (a < .05) discard; gl_FragColor = vec4(mix(vec3(.2, .16, .22), vec3(.95, .38, .14), smoothstep(.1, .7, a)), min(.62, a)); }` });
    const sheet = doom.keep(new THREE.PlaneGeometry(1, 1));
    this.wisps = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(sheet, wisp); (m.renderOrder = 3), this.clouds.add(m); return m; });
  }
  // (s: m from the middle of her; less than nothing's before)
  on(s) { return chest.clone().addScaledVector(IN, -s); }
  film(T) {
    const s = this.along(T);
    (this.u.cut.value = T >= D.street ? 999 : T >= D.liberty ? s : -999), (this.u.since.value = Math.max(0, T - D.pierce));
    this.her.visible = this.tall.visible = true;
    this.shards.visible = this.spit.visible = T >= D.liberty && T < D.street, (this.clouds.visible = false);
  }
  along(T) { const t = T - D.pierce; return 26 * t + 620 * t ** 3 + (t > 0 ? 620 * t ** 3 : 0); }
  // From the water, and alongside it; and from the water again, once it's gone up. Gives how white it is
  shoot(T, cam, lens, shake) {
    const { doom } = this;
    const { u } = doom;
    if (T < D.sky) {
      // next to it, all the way down: it's a wedding cake, and then it's on fire; and it's got something to say
      const t = T - D.ride;
      const k = t / (D.sky - D.ride);
      const p = V(AT.x + 230 - 40 * t, mix(5400, 760, k ** 0.9), mix(AT.z - 4300, AT.z - 1000, k));
      const back = V(0.16, 0.6, -0.8).normalize();
      const fire = soft((t - 1.1) / 3.2);
      (u.cool.value = 1 - fire), (u.voice.value = spoken(T));
      doom.throw_(p, CAKE, back, T * 0.34, 0.75 * mix(0.6, 1, fire), 0.6 * mix(0.4, 1.1, fire));
      // (round the front of it, slowly, and in)
      const a = mix(0.35, -0.72, soft(k));
      const far = mix(7.4, 5.2, soft(k));
      cam.position.copy(p).add(V(Math.cos(a) * far, mix(0.5, 1.9, k), Math.sin(a) * far)), cam.lookAt(p.clone().add(V(-0.9, mix(0.1, -0.5, k), mix(0.2, 1.3, k)))), lens(58), shake(0.02 + 0.12 * fire + 0.12 * k ** 4);
      (u.heat.value = 0.02 + 0.09 * fire), u.fire.value.copy(p);
      doom.dome.position.copy(cam.position);
      this.clouds.visible = k > 0.25;
      this.wisps.forEach((m, n) => {
        const f = (((n * 0.618 + t * (0.9 + 0.5 * ((n * 0.37) % 1))) % 1) + 1) % 1;
        const a = n * 2.4;
        m.visible = n / 16 < (k - 0.25) * 2.2;
        m.position.copy(p).addScaledVector(back, mix(-150, 60, f)).add(V(Math.cos(a) * (13 + 3 * (n % 6)), Math.sin(a) * (8 + 2 * (n % 5)), 0)), m.scale.set(34, 13, 1), m.lookAt(cam.position);
      });
      return 0;
    }
    if (T < D.liberty) {
      const t = (T - D.sky) / (D.liberty - D.sky);
      cam.position.set(AT.x - 150, 7, AT.z - 112 + 8 * t), cam.lookAt(AT.x + 60, 82, AT.z + 90), lens(mix(64, 58, soft(t)));
      const p = FROM.clone().multiplyScalar(1 - 0.93 * t ** 0.8).add(chest);
      doom.throw_(p, CAKE, FROM, T, 20 - 12 * t, 40 - 14 * t), doom.shine(cam, 1, 1 + 0.9 * t ** 2);
      (u.heat.value = 0.05 + 0.3 * t ** 2), u.fire.value.copy(p);
      return 0;
    }
    // it's gone up. She's between you and it, with a hole in her
    const t = T - D.wave;
    cam.position.set(AT.x - 34 - 2 * t, 26 - 1.5 * t, AT.z - 132 - 8 * t), cam.lookAt(AT.x + 14, 92 + 8 * t, AT.z + 60), lens(58), shake(0.5 + 1.6 * Math.exp(-t * 2));
    doom.column.material.uniforms.up.value = clamp((t + 0.35) / 1.9) ** 0.6, doom.column.scale.set(3.9, 2, 3.9), (doom.column.material.uniforms.fury.value = 1);
    (u.heat.value = 1), u.fire.value.set(0, 420, 0);
    return 0;
  }
  // Through her
  pierced(T, cam, lens, shake) {
    const { doom } = this;
    const { u } = doom;
    const s = this.along(T);
    const after = T - D.pierce;
    const p = this.on(s);
    // (once it's out of the back of her it's off to the city, and down)
    if (s > 40) p.y += 60 * soft((s - 40) / 500) - 130 * soft((s - 500) / 900);
    doom.throw_(p, CAKE, IN, T, 1 + 4 * soft((s - 60) / 500), 1 + 5 * soft((s - 60) / 500));
    doom.shine(cam, s > 0 ? soft((s - 60) / 300) : 0, 0.7), (doom.cake.visible = s < 1350);
    const k = soft((T - D.liberty) / 2.4);
    cam.position.copy(chest).add(V(mix(-13, 2.6, k), mix(-7.5, 2.1, k), mix(-25, -20, k))), cam.lookAt(chest.x + mix(1.5, 0, k), chest.y + mix(4.4, 0.7, k), chest.z), lens(56);
    shake(after > -0.02 ? 1.6 * Math.exp(-after * 5) + 0.05 : 0.04);
    (u.heat.value = 0.05 + 0.5 * Math.exp(-Math.abs(after) * 2.5)), u.fire.value.copy(p);
  }
}
