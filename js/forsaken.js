// When the Earth's gone, so's whatever the cake put on you: the armour twinkles, goes out, and comes away in bits of light, down to the spacesuit that was under it; and everybody goes down on their knees. His (the Groom, Dec 29: the cake's light is lost).
// brink.js has it, on whoever's stood on the deck; when's in doomed.js. How it's done is Claude's, NOT approved.
import * as THREE from 'three';
import { clamp, soft, some } from './doomkit.js';
import { D } from './doomed.js';
import { ARMS, gunOf } from './guns.js';

const LONG = 1.5; // s it takes to go
const MOTES = 110; // each
const _p = new THREE.Vector3();

// o: one of GotCake's crew (gotcake.js board); n: which. Gives what's to be done each frame
export class Forsaken {
  constructor(o, n, doom) {
    Object.assign(this, { o, n, late: 0.35 * some(n, 31) });
    const tint = new THREE.Color(ARMS[gunOf(o.char) - 1]?.colours[4] ?? 0xcd72ff);
    this.u = { fGone: { value: 0 }, fLight: { value: 1 }, fWink: { value: 0 }, fTime: { value: 0 }, fTint: { value: tint } };
    if (o.kit) this.crumble(o.kit.material);
    const g = new THREE.BufferGeometry();
    // (from all over them, and most from the shoulders, where there's most of it)
    g.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: MOTES }, (_, k) => { const y = 0.15 + 1.75 * some(k, 32) ** 0.75; const a = 6.283 * some(k, 33); const r = 0.16 + (y > 1.2 ? 0.34 : 0.14) * some(k, 34); return [Math.sin(a) * r, y, Math.cos(a) * r * 0.7]; }).flat(), 3));
    g.setAttribute('id', new THREE.Float32BufferAttribute(Array.from({ length: MOTES }, (_, k) => some(k, 35)), 1));
    this.motes = new THREE.Points(doom.keep(g), doom.shade({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { age: { value: -1 }, tint: { value: tint } }, vertexShader: `uniform float T, age; uniform vec2 res; attribute float id; varying float k; varying float big; void main() {
      bool early = id < .22; float t = early ? age + .7 - id * 3. : age - ${(LONG * 0.8).toFixed(2)} * (1. - position.y / 2.1) - .35 * id; float life = 1.1 + 1.1 * fract(id * 7.3); float u = t / life; k = step(0., t) * step(u, 1.) * (1. - u) * (.35 + .65 * step(.45, fract(T * (3. + 4. * id) + id * 9.)));
      vec3 p = position + vec3(.22 * sin(id * 40. + t * 1.6), t * (.22 + .5 * fract(id * 3.1)), .25 * t * sin(id * 71.)); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
      big = floor(clamp((.06 + .07 * fract(id * 5.7)) * res.y * projectionMatrix[1][1] * .5 / gl_Position.w, 1., 9.)); gl_PointSize = k > 0. ? big : 0.; }`,
    fragmentShader: `uniform vec3 tint; varying float k; varying float big; void main() { if (k <= 0.) discard; vec2 q = abs(gl_PointCoord - .5) * 2.; float star = big < 3. ? 1. : max(step(q.x, 1.2 / big) * (1. - q.y * .6), step(q.y, 1.2 / big) * (1. - q.x * .6)); if (star < .05) discard; gl_FragColor = vec4(mix(tint, vec3(1.), .45 + .4 * k) * star * (.3 + k), 1.); }` }));
    Object.assign(this.motes.userData, { moves: true, shared: true }), (this.motes.frustumCulled = false), (this.motes.renderOrder = 9);
    o.f.root.parent.add(this.motes);
  }
  // The armour's own stuff, but it can go: a block at a time, from the top
  crumble(m) {
    const was = m.onBeforeCompile;
    const key = m.customProgramCacheKey();
    m.onBeforeCompile = (s, r) => {
      was.call(m, s, r);
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 fAt;').replace('#include <project_vertex>', '#include <project_vertex>\nfAt = (modelMatrix * vec4(transformed, 1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 fAt; uniform float fGone, fLight, fWink, fTime; uniform vec3 fTint; float fH(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          vec3 fC = floor(fAt * 26.); float fL = fH(fC) * .55 + (1. - clamp(fAt.y / 2.1, 0., 1.)) * .45 - fGone * 1.12 + .02; if (fGone > 0. && fL < 0.) discard;
          totalEmissiveRadiance *= fLight; diffuseColor.rgb *= .45 + .55 * min(fLight, 1.);
          totalEmissiveRadiance += (fTint * .6 + .5) * (step(1. - .035 * fWink, fH(floor(fAt * 38.) + floor(fTime * 8.) * 3.)) * 1.8 + (fGone > 0. ? 1.5 * smoothstep(.09, 0., fL) : 0.));`);
    };
    m.customProgramCacheKey = () => `${key} forsaken`;
    m.needsUpdate = true;
  }
  // How far down they are, 0 to 1 (and they drop: they don't kneel)
  down(T) { return clamp((T - D.knees - this.late * 1.6) / 0.55); }
  at(T) {
    const { o, u } = this;
    const t = T - D.lost - this.late;
    const gone = clamp((t - 0.75) / LONG);
    u.fTime.value = T, (u.fGone.value = gone);
    u.fWink.value = soft(t / 0.35) * (1 - gone * 0.5);
    // (it catches, once or twice, like a bulb; and then there's nothing in it)
    u.fLight.value = t < 0 ? 1 : Math.max(0.06, (1 - soft((t - 0.1) / 0.8)) * (0.6 + 1.5 * (some(Math.floor(T * 14), this.n + 40) > 0.5)));
    if (o.kit) o.kit.show(gone < 1);
    const suit = !o.kit || gone > 0;
    if (o.cloth) o.cloth.visible = suit;
    if (o.suit) { o.suit.hat.visible = suit; o.suit.hat.children.forEach((m, i) => (m.material.opacity = (i ? 0.75 : 0.1) * (o.kit ? soft((gone - 0.25) / 0.5) : 1))); }
    (this.motes.visible = t > 0.6 && t < 6), (this.motes.material.uniforms.age.value = t - 0.75), this.motes.position.copy(o.f.root.position).setY(0), this.motes.quaternion.copy(o.f.root.quaternion);
  }
  // On to the floor, however they're built: so that it's their knees that are on it
  land(k) {
    if (!k) return;
    const { root } = this.o.f;
    root.position.y = 0, root.updateMatrixWorld(true);
    const low = Math.min(...['L', 'R'].map((e) => this.o.bones[`Shin${e}`]?.b.getWorldPosition(_p).y ?? 0.1));
    root.position.y = -(low - root.parent.getWorldPosition(_p).y - 0.09) * k;
  }
  dispose() { this.motes.removeFromParent(), this.o.kit?.material.dispose(); }
}
