// What's behind you, once you've got the cake back and you're on your way home (rescue.js has the rest of it, and the ship). His (the Groom, Dec 29): the station, in the dark, over you; the cult all over it, and their hotdogs growing;
// and it changes, and it's Dogithuluru (dogithuluru.js), and that's how level 3 ends. How it's shot is Claude's, NOT approved.
import * as THREE from 'three';
import { Dogithuluru, SPINE } from './dogithuluru.js';
import { NOISE, V, clamp, mix, soft, some } from './doomkit.js';
import { W } from './homeward.js';

const WORLD = 1000; // m: how big the Earth is, for the end of it
const CLOSE = 6.9; // s into the last of it: right in front of its mouth
const LIGHTS = 2600; // how many of them you can see, by their faces

export class Birth {
  constructor(set) {
    this.set = set;
    this.beast = new Dogithuluru(set);
    set.root.add(this.beast.root);
    this.turn = { value: 0 }, (this.dark = { value: 1 });
    this.melt(), this.swarm(), this.signs(), this.bits();
  }
  // The station's own stuff, so that it can go: every plate of it's pulled in on to what's growing inside it, from the middle out, and stays there
  melt() {
    const seen = new Set();
    this.set.place.station.traverse((o) => {
      if (!o.isMesh || seen.has(o.material)) return;
      // (its paint's everybody else's, too: the ship, and the room in it)
      const m = o.material === this.set.paint ? (o.material = this.set.keep(this.set.game.lambert({ vertexColors: true, side: THREE.DoubleSide }))) : o.material;
      seen.add(m);
      const was = m.onBeforeCompile, key = m.customProgramCacheKey();
      m.onBeforeCompile = (s, r) => {
        was.call(m, s, r);
        Object.assign(s.uniforms, { mTurn: this.turn, mDark: this.dark, C: this.beast.u.C, mT: this.set.u.T });
        s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform float mTurn, mT; varying float vM; ${NOISE} ${SPINE}`).replace('#include <begin_vertex>', `#include <begin_vertex>
          { vec3 o = transformed; vec2 off = vec2(o.z + 33., o.y + 5.6); float s = clamp(o.x / 200. + .5, 0., 1.); s = clamp(s + (n3(o * .05) - .5) * .1, .02, .97); float far = length(vec2(o.x * .6, off.x)); float m = smoothstep(0., 1., clamp(mTurn * 2.4 - far / 62. - .35 * n3(o * .09), 0., 1.)); vM = m;
            if (m > 0.) { float a = atan(off.y, off.x); float k = 1.02 + min(1.5, length(off) * .022) * .55 + .12 * n3(o * .4); vec3 to = around(s, a, k); vec3 mid = mix(o, to, m); mid += sin(m * 3.14159) * (vec3(n3(o * .13 + 3.), n3(o * .13 + 9.), n3(o * .13 + 17.)) - .5) * 26.; transformed = mid; }
            transformed += (vec3(n3(o * .3 + mT * 3.), n3(o * .3 + 7. - mT * 3.), n3(o * .3 + 13. + mT * 2.)) - .5) * 1.6 * smoothstep(0., .12, mTurn) * (1. - m); }`);
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float mDark; varying float vM;').replace('#include <dithering_fragment>', '#include <dithering_fragment>\n gl_FragColor.rgb *= mix(mDark, .55, vM);');
      };
      m.customProgramCacheKey = () => `${key} melt`;
      m.needsUpdate = true;
    });
  }
  // All of them: from here they're only lights, and they're all over it, going the same way
  swarm() {
    const g = new THREE.BufferGeometry();
    const on = [], go = [];
    for (let k = 0; k < LIGHTS; k++) {
      const w = some(k, 91);
      // [along the two long arms of it; down the middle of it; and over the deck]
      const p = w < 0.4 ? [(some(k, 92) - 0.5) * 168, -4.4 + 0.5 * some(k, 93), some(k, 94) < 0.5 ? -15 : -52] : w < 0.7 ? [(some(k, 92) - 0.5) * 5, -0.5 - 5 * some(k, 93), mix(-60, 13, some(k, 94))] : w < 0.85 ? [(some(k, 92) - 0.5) * 27, 0.8 * some(k, 93), mix(-46, -20, some(k, 94))] : [(some(k, 92) < 0.5 ? -18 : 18) + 5 * (some(k, 95) - 0.5), -7 - 5 * some(k, 93), mix(-56, -4, some(k, 94))];
      on.push(...p), go.push(some(k, 96), some(k, 97));
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(on, 3)), g.setAttribute('go', new THREE.Float32BufferAttribute(go, 2));
    this.many = { value: 0 };
    this.faces = new THREE.Points(this.set.keep(g), this.set.shade({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { many: this.many, mTurn: this.turn, C: this.beast.u.C }, vertexShader: `uniform float T, many, mTurn; attribute vec2 go; varying float k; ${NOISE} ${SPINE}
      void main() { vec3 o = position; float t = T * (.5 + .9 * go.y); o += vec3(sin(t + go.x * 50.), .5 * sin(t * 2.3 + go.x * 90.), cos(t * .9 + go.x * 70.)) * vec3(2.2, .5, 1.6); o.x -= o.x * .25 * smoothstep(.2, 1., many) * go.y; float m = smoothstep(0., 1., clamp(mTurn * 2. - length(o.xz * vec2(.6, 1.) - vec2(0., -33.)) / 70., 0., 1.));
        if (m > 0.) { float s = clamp(o.x / 200. + .5 + .06 * sin(T * .3 + go.x * 30.), .03, .95); o = mix(o, around(s, go.x * 6.283 + T * .12 * (go.y - .5), 1.06), m); }
        k = step(go.y, many) * (.5 + .5 * sin(T * 3. + go.x * 60.) * .6 + .2); gl_Position = projectionMatrix * modelViewMatrix * vec4(o, 1.); gl_PointSize = k > 0. ? 1. + step(.78, go.x) : 0.; }`, fragmentShader: 'varying float k; void main() { if (k <= 0.) discard; gl_FragColor = vec4(vec3(.62, .9, 1.) * k, 1.); }' }));
    this.set.root.add(this.faces);
  }
  // Their mark: scratched all over it, coming up, and getting bigger; and the last of them's as big as it is
  signs() {
    const g = this.set.keep(new THREE.PlaneGeometry(2, 1));
    // [x, y, z, how big, when, tipped, turned]
    const at = [[0, 1.4, -33, 9, 0.1, -1.2, 0], [-34, -3.2, -14, 7, 0.5, 0, 0], [30, -3.4, -14, 7, 0.75, 0, 0], [-60, -3.2, -14, 6, 1.05, 0, 0.1], [58, -3, -14, 6, 1.2, 0, -0.1], [-14, -8.6, -3, 7, 0.9, 0, 0.2], [17, -8, -3, 7, 1.4, 0, -0.2], [0, -7.2, 12, 6, 0.3, 0, 0], [-79, -3, -14, 5, 1.7, 0, 0], [78, -3, -14, 5, 1.6, 0, 0], [-45, 8, -14, 8, 1.9, 0, 0.35], [46, 8, -14, 8, 2.1, 0, 0.35], [0, 6, -60, 62, 1.9, 0, 0]];
    this.marks = at.map(([x, y, z, big, when, tip, turn], n) => {
      const m = new THREE.Mesh(g, this.set.keep(new THREE.MeshBasicMaterial({ map: this.set.mark, transparent: true, opacity: 0, depthWrite: false, depthTest: n === at.length - 1, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })));
      m.position.set(x, y, z), m.rotation.set(tip, turn, 0), (m.renderOrder = 6), (m.userData.sign = { big, when }), this.set.root.add(m);
      return m;
    });
  }
  // What comes off it
  bits() {
    const b = new THREE.BoxGeometry(1, 0.12, 0.7).toNonIndexed();
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', b.attributes.position);
    const N = 420;
    g.setAttribute('go', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: N }, (_, k) => [(some(k, 101) - 0.5) * 160, some(k, 102) * 6.283, some(k, 103), some(k, 104)]).flat()), 4)), (g.instanceCount = N);
    this.shed = this.set.put(g, this.set.shade({ side: THREE.DoubleSide, uniforms: { mTurn: this.turn }, vertexShader: `uniform float T, mTurn; attribute vec4 go; varying vec3 w; varying float id; void main() { id = go.w; float t = max(0., mTurn - .12 - .3 * go.z) * 9.; float a = t * (1. + 3. * go.w); vec3 p = position * (.5 + 3. * go.w * go.w) * step(.001, t); p.xy = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xy; p.yz = mat2(cos(a * .7), -sin(a * .7), sin(a * .7), cos(a * .7)) * p.yz; p += vec3(go.x * (1. + .03 * t), -5.6 + sin(go.y) * (6. + t * (5. + 9. * go.z)), -33. + cos(go.y) * (10. + t * (5. + 9. * go.w))); vec4 m = modelMatrix * vec4(p, 1.); w = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }`,
      fragmentShader: 'varying vec3 w; varying float id; void main() { vec3 n = normalize(cross(dFdx(w), dFdy(w))); float d = abs(dot(n, normalize(vec3(.7, .5, .5)))); gl_FragColor = vec4(mix(vec3(.3, .32, .37), vec3(.6, .36, .1), step(.75, id)) * (.12 + .8 * d), 1.); }' }), this.set.root);
  }
  // T: s since you won; which shot, and s into it
  film(T, shot, s) {
    const after = shot === 'change' || shot === 'born';
    this.beast.root.visible = after, (this.shed.visible = shot === 'change'), (this.faces.visible = ['aboard', 'out', 'loom', 'change'].includes(shot));
    this.many.value = shot === 'aboard' ? mix(0.25, 0.55, soft(s / 5)) : shot === 'out' ? mix(0.55, 1, soft(s / 4)) : 1;
    this.turn.value = shot === 'change' ? this.k : 0;
    this.dark.value = shot === 'aboard' ? 0.3 : shot === 'out' ? mix(0.3, 0.5, soft(s / 4)) : shot === 'loom' ? 0.24 : shot === 'change' ? 0.32 : 1;
    // (not till you've seen how many of them there are: and the first of all's on the deck, right in the middle of them)
    const signs = shot === 'loom' ? s + 1 : shot === 'out' ? Math.min(0.45, s - (W.loom - W.out) + 1.3) : shot === 'change' ? 9 : -9;
    for (const m of this.marks) {
      const { big, when } = m.userData.sign;
      const k = clamp((signs - when) / 0.7);
      const gone = shot === 'change' ? 1 - soft((s - 1.2 - when * 0.5) / 1.3) : 1;
      m.visible = k > 0 && gone > 0;
      m.scale.setScalar(big * mix(0.25, 1, soft(k)) * (1 + 0.16 * Math.max(0, signs - when) * (big > 20 ? 0.2 : 1) + 0.05 * Math.sin(T * 5 + when * 9))), (m.material.opacity = (big > 20 ? 0.8 : 1) * soft(k) * gone * (0.8 + 0.2 * Math.sin(T * 6 + when * 7)));
    }
  }
  // The ship's a long way under it, going home; and there's all of that over the top of it
  loom({ T, s, cam, lens, shake, tall }) {
    const { set } = this;
    set.earth(-1500, -2700, 1900);
    const k = s / (W.change - W.loom);
    // (away from it, and towards you)
    set.ship.quaternion.setFromUnitVectors(_up, _d.set(-0.2, -0.45, 0.87).normalize()), set.ship.scale.setScalar(0.17), (set.flameU.much.value = 0.9 + 0.1 * Math.sin(T * 40));
    cam.position.set(mix(10, 5, k), mix(-36, -43, soft(k)), mix(40, 58, k) * (tall ? 1.3 : 1)), cam.lookAt(0, mix(-14, -4, soft(k)), -22), lens(mix(64, 74, soft(k))), shake(0.1 + 0.25 * k * k);
    cam.updateMatrixWorld(), set.ship.position.copy(cam.localToWorld(_p.set(mix(-3, 5.5, k), mix(-2.2, -5.6, k), mix(-34, -17, k))));
    set.lights[0].intensity = 0.8, (set.lights[1].intensity = 1.1);
    return 0;
  }
  // And it changes
  change({ T, s, cam, lens, shake, tall }) {
    const { set } = this;
    const k = clamp(s / (W.born - W.change - 0.3));
    this.k = k;
    set.earth(-2600, -2300, -2400);
    const grown = soft((k - 0.12) / 0.8);
    this.beast.set_({ T, grown, open: 0.75 * soft((k - 0.8) / 0.18), spread: soft((k - 0.55) / 0.35) * 0.85, wake: soft((k - 0.66) / 0.3), lamp: mix(0.35, 0.95, soft((k - 0.3) / 0.5)), glow: 0.7 + 0.5 * grown, much: 0 });
    set.ship.position.set(mix(-20, -64, k), mix(-62, -86, k), mix(120, 190, k)), set.ship.quaternion.setFromUnitVectors(_up, _d.set(-0.6, -0.35, 0.7).normalize()), set.ship.scale.setScalar(0.3), (set.flameU.much.value = 1);
    // (round from under it to the front end of it)
    const a = mix(0.05, 0.62, soft(k)), d = mix(74, 330, soft(k) ** 1.7) * (tall ? 1.35 : 1);
    cam.position.set(Math.sin(a) * d, mix(-30, 14, soft(k)), Math.cos(a) * d - 20), cam.lookAt(mix(0, 62, soft((k - 0.3) / 0.6)), mix(-6, 22, soft(k)), -20), lens(mix(60, 52, k)), shake(0.35 + 1.5 * Math.exp(-s * 2.5) + 1.2 * soft((k - 0.78) / 0.1));
    set.lights[0].intensity = 0.9, (set.lights[1].intensity = 1.3);
    return s < 0.2 ? ['#bfeaff', 0.8 * (1 - s / 0.2)] : clamp((s - (W.born - W.change) + 0.22) / 0.2);
  }
  // It's born. And that's the Earth
  born({ T, s, cam, lens, shake, tall }) {
    const { set } = this;
    set.earth(0, 0, 0, WORLD);
    const roar = soft((s - 2.4) / 0.6), end = W.end - W.born;
    this.beast.set_({ T, grown: 1, coil: 1, big: WORLD * 1.13, open: 0.28 * soft(s / 2) + 0.72 * roar - 0.3 * soft((s - 5) / 1.2) + 0.34 * soft((s - CLOSE - 0.4) / 0.5), spread: mix(0.35, 0.8, soft((s - 1) / 3)), wake: soft((s - 0.6) / 2.4), lamp: mix(0.25, 1.05, soft(s / 2.6)), glow: 1 + 0.35 * roar, much: soft((s - 2.6) / 1.6) });
    const k = s / end;
    // (one spark, going the wrong way)
    set.ship.visible = true, set.ship.scale.setScalar(7), set.ship.position.set(mix(1050, 1850, k), mix(-150, -720, k), mix(1500, 2600, k)), set.ship.quaternion.setFromUnitVectors(_up, _d.set(0.55, -0.4, 0.75).normalize()), (set.flameU.much.value = 1.2);
    if (s > CLOSE) {
      // and all of it at once: down its throat; and the ship, just ahead of it
      const t = s - CLOSE, j = t / (end - CLOSE);
      const h = this.beast.u;
      const from = _p.copy(h.headAt.value).addScaledVector(h.headZ.value, h.headR.value * mix(6.4, 3.4, soft(j) * 0.5 + j * 0.5)).addScaledVector(h.headY.value, h.headR.value * mix(-1.5, -0.4, j)).addScaledVector(h.headX.value, h.headR.value * mix(1, 0.1, j));
      cam.position.copy(from), cam.lookAt(h.headAt.value), lens(tall ? 74 : 62), cam.updateMatrixWorld();
      set.ship.position.copy(cam.localToWorld(_d.set(mix(-60, 130, j), mix(-40, -105, j), mix(-900, -260, j)))), set.ship.quaternion.setFromUnitVectors(_up, _d.copy(h.headZ.value).addScaledVector(h.headY.value, -0.4).normalize()), set.ship.scale.setScalar(1.6);
      shake(8 + 26 * soft((t - 0.5) / 0.4) * (1 - 0.5 * j));
      return Math.max(clamp(1 - t / 0.12) * 0.9, t > end - CLOSE - 0.16 ? 1 : 0);
    }
    const d = mix(4700, 5900, soft(k * 1.4)) - 800 * soft((s - 6.6) / 3.6);
    cam.position.set(mix(-1250, 420, soft(k * 1.3)), mix(350, 700, soft(k)), d * (tall ? 1.7 : 1)), cam.lookAt(mix(0, 200, soft(k)), mix(720, 960, soft(k)), 0), lens(48), shake(5 + 90 * Math.exp(-Math.max(0, s - 2.5) * 1.3) * (s > 2.5) + 22 * soft((s - 6.2) / 0.4) * (1 - soft((s - 8) / 1)));
    return Math.max(clamp(1 - s / 0.5), s > end - 0.75 ? clamp((s - end + 0.75) / 0.12) : 0);
  }
}
const [_p, _d, _up] = [V(), V(), V(0, 1, 0)];
