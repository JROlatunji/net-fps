// A crowd of any of the cult (cultists.js, foeshapes.js) that can move: hips, a chest, a head, and every arm and leg with an elbow or a knee in it, however many it's got. All of one kind are drawn in a few goes, each of them in
// a pose of its own: where each bone is goes up in a texture, a row for each of them, as the hotdogs' do (cast.js CastCrowd). Made for level 3's last fight (foesview.js); foeposes.js is how they move.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MAKE } from './cultists.js';
import { NOISE, SNAP } from './devoted.js';
import { JOINTS } from './foeshapes.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const rigs = new Map();
export const [HIPS, CHEST, HEAD] = [0, 1, 2];

// One of a kind, taken apart: { bones: [[pivot, parent]], limbs: { arms: [[shoulder, elbow, side]], legs }, geo: { dark, ice... }, lights }
export function rigOf(kind) {
  if (rigs.has(kind)) return rigs.get(kind);
  const g = MAKE[kind]();
  g.updateMatrixWorld(true);
  const [hip, neck] = JOINTS[kind];
  const bones = [[V(0, 0, 0), -1], [V(0, Math.max(0, hip), 0), HIPS], [V(0, Math.min(neck, 9), 0), CHEST]];
  const [arms, legs, of] = [[], [], new Map()];
  g.traverse((o) => {
    const l = o.userData.limb;
    if (!l || l[2] > 2 || !l[3]) return;
    const [a, c, b] = [l[0], l[1], l[3]].map((v) => v.clone().applyMatrix4(o.matrixWorld));
    const n = bones.length;
    bones.push([a, l[2] === 1 ? CHEST : HIPS], [b, n]);
    const along = c.clone().sub(b).normalize().sub(a.clone().sub(b).normalize()).normalize();
    of.set(o, { n, b, along, soft: 0.16 * a.distanceTo(b) });
    (l[2] === 1 ? arms : legs).push([n, n + 1, Math.sign(a.x) || 1]);
  });
  const lists = {};
  const lights = [];
  const part = (y) => (y > neck - 0.05 ? [CHEST, HEAD, clamp((y - neck + 0.05) / 0.1)] : [HIPS, CHEST, clamp((y - hip + 0.12) / 0.3)]);
  g.traverse((o) => {
    if (o.userData.light) { const at = V().setFromMatrixPosition(o.matrixWorld); const [a, b, w] = part(at.y); lights.push({ at, size: o.userData.light[0], dim: o.userData.light[1], bone: w > 0.5 ? b : a }); return; }
    if (!o.isMesh) return;
    const q = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld);
    const n = q.attributes.position.count;
    const turn = new THREE.Matrix3().setFromMatrix4(o.matrixWorld);
    const { sm } = q.attributes;
    if (sm) for (let i = 0; i < n; i++) sm.setXYZ(i, ..._v.fromBufferAttribute(sm, i).applyMatrix3(turn));
    else q.setAttribute('sm', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    let p = o;
    while (p && !of.has(p)) p = p.parent;
    const l = p && of.get(p);
    const w = [];
    for (let i = 0; i < n; i++) {
      _v.fromBufferAttribute(q.attributes.position, i);
      if (l) w.push(l.n, l.n + 1, clamp(0.5 + _v.sub(l.b).dot(l.along) / (2 * l.soft)));
      else w.push(...part(_v.y));
    }
    q.setAttribute('bone', new THREE.Float32BufferAttribute(w, 3));
    if (!q.attributes.fade) q.setAttribute('fade', new THREE.Float32BufferAttribute(new Float32Array(n), 1));
    if (!q.attributes.uv) q.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2));
    q.deleteAttribute('uv1');
    const k = o.material.name === 'wax' ? 'ghost' : o.material.name;
    (lists[k] ??= []).push(q);
    if (o.userData.glow) (lists.shell ??= []).push(q);
  });
  const made = { bones, arms, legs, lights, geo: Object.fromEntries(Object.entries(lists).map(([k, l]) => [k, mergeGeometries(l)])) };
  rigs.set(kind, made);
  return made;
}

const VARY = 'varying vec3 vN; varying vec3 vP; varying vec3 vL; varying float vF; varying vec2 vU; varying vec3 vW; varying vec4 vT; varying float vFlash;';
const FETCH = (J) => `uniform highp sampler2D joints;
  mat4 bone(float j) { int x = int(j + .5) * 4, y = gl_InstanceID; return mat4(texelFetch(joints, ivec2(x, y), 0), texelFetch(joints, ivec2(x + 1, y), 0), texelFetch(joints, ivec2(x + 2, y), 0), texelFetch(joints, ivec2(x + 3, y), 0)); }
  vec4 more(int k) { return texelFetch(joints, ivec2(${J * 4} + k, gl_InstanceID), 0); }`;
const VERT = (out, J) => `
  attribute vec3 sm; attribute float fade; attribute vec3 bone_; uniform vec2 res; uniform float time; ${VARY} ${FETCH(J)}
  void main() {
    mat4 m = bone(bone_.x) * (1. - bone_.z) + bone(bone_.y) * bone_.z;
    vec4 a = more(0);
    vL = position + a.x * 9.; vU = uv; vT = more(1); vFlash = a.y;
    vec3 n = length(sm) > .0001 ? normalize(mat3(m) * sm) : normalize(mat3(m) * normal);
    vec4 w = m * vec4(position, 1.);
    w.xyz += n * length(m[0].xyz) * ${out};
    vW = w.xyz;
    vec4 v = viewMatrix * w;
    vP = v.xyz; vN = mat3(viewMatrix) * n; vF = fade;
    gl_Position = projectionMatrix * v;
    ${SNAP}
  }`;

export class Troupe {
  // cult: a Cult; air: { uniforms, glsl } of the mist (leapslook.js); max: how many at once
  constructor(game, cult, air, kind, max) {
    this.rig = rigOf(kind);
    this.kind = kind, (this.max = max), (this.count = 0);
    const J = (this.J = this.rig.bones.length);
    this.root = new THREE.Group();
    this.width = J * 4 + 2;
    this.data = new Float32Array(this.width * 4 * max);
    this.tex = new THREE.DataTexture(this.data, this.width, max, THREE.RGBAFormat, THREE.FloatType);
    this.tex.magFilter = this.tex.minFilter = THREE.NearestFilter;
    this.tex.generateMipmaps = false;
    const uniforms = { res: game.ps1.res, time: cult.time, joints: { value: this.tex }, map: { value: cult.flare }, ...air.uniforms };
    const add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
    this.parts = [];
    const make = (geo, material, order) => {
      const o = new THREE.InstancedMesh(geo, material, max);
      (o.frustumCulled = false), (o.count = 0), (o.renderOrder = order), (o.visible = false);
      this.root.add(o), this.parts.push(o);
    };
    const mat = (o, out, fragmentShader) => new THREE.ShaderMaterial({ ...o, uniforms, vertexShader: VERT(out, J).replaceAll('bone_', 'joint'), fragmentShader });
    for (const [k, g0] of Object.entries(this.rig.geo)) {
      const g = g0.clone();
      g.setAttribute('joint', g.attributes.bone), g.deleteAttribute('bone');
      if (k === 'dark') {
        make(g, mat({ side: THREE.DoubleSide }, '0.', `uniform float time; ${VARY}${NOISE}${air.glsl}
          vec3 glow(float a) { return a < .34 ? vec3(0.) : a < .5 ? vec3(.006,.06,.13) : a < .66 ? vec3(.04,.25,.42) : a < .86 ? vec3(.1,.42,.6) : vec3(.24,.66,.82); }
          void main() {
            float f = 1. - abs(dot(normalize(vN), normalize(-vP)));
            float q = drift(vL);
            if (q < (vF - .35) * .78) discard;
            vec3 g = normalize(cross(dFdx(vP), dFdy(vP)));
            float edge = smoothstep(.55, 1., f) * .8 + (q - .5) * .5;
            float gone = vF * (.62 + .5 * abs(g.y) + .25 * abs(g.x)) + (q - .5) * .95 * min(1., vF * 3.);
            float a = max(f > .6 ? edge : 0., vF > .01 ? gone : 0.);
            vec3 c = glow(a);
            // (with something all over it: mustard, or the concoction)
            c = mix(c, vT.rgb * (.24 + .3 * floor(3. * (.5 + .5 * g.y)) / 3. + .5 * step(.5, a) + .22 * step(.62, q)), vT.a);
            c += vFlash * vec3(.3, .55, .7) * (.35 + .65 * f);
            gl_FragColor = vec4(mist(c, vW, .6), 1.);
          }`), 0);
      } else {
        const [o, out, frag] = cult.frag[k] ?? cult.frag.ice;
        // (cultists.js's own, with what's all over them over it)
        make(g, mat(o, out, frag.replace(/uniform float time;.*?varying vec2 vU;/s, `uniform float time; ${VARY}`).replace(/\}\s*$/, ' gl_FragColor.rgb = mix(gl_FragColor.rgb, vT.rgb * dot(gl_FragColor.rgb, vec3(.8)), vT.a) + vFlash * vec3(.05, .1, .12); }')), 2);
      }
    }
    // their lights, all of one of them's in one go
    if (this.rig.lights.length) {
      const g = mergeGeometries(this.rig.lights.map(({ at, size, dim, bone }) => {
        const q = new THREE.PlaneGeometry(1, 1);
        q.setAttribute('at', new THREE.Float32BufferAttribute([0, 1, 2, 3].flatMap(() => [...at, bone]), 4));
        q.setAttribute('big', new THREE.Float32BufferAttribute([0, 1, 2, 3].flatMap(() => [size * 0.55, dim ? 0.35 : 1]), 2));
        return q;
      }));
      make(g, new THREE.ShaderMaterial({ ...add, uniforms, vertexShader: `attribute vec4 at; attribute vec2 big; varying vec2 vU; varying vec3 vC; ${FETCH(J)}
        void main() {
          mat4 m = bone(at.w); vec4 a = more(0), t = more(1);
          vec4 c = viewMatrix * m * vec4(at.xyz, 1.);
          float on = smoothstep(-.4, .25, dot(normalize(mat3(viewMatrix) * mat3(m) * vec3(0., 0., 1.)), normalize(-c.xyz))) * a.z;
          c.xy += position.xy * max(big.x * length(m[0].xyz) * 1.7, -c.z * .02) * min(on, 3.);
          c.xyz += normalize(-c.xyz) * .18;
          vC = mix(vec3(1.), t.rgb * 1.3, t.a * .7) * big.y * (on > .02 ? 1. : 0.);
          vU = uv; gl_Position = projectionMatrix * c;
        }`, fragmentShader: 'uniform sampler2D map; varying vec2 vU; varying vec3 vC; void main() { gl_FragColor = vec4(texture2D(map, vU).rgb * vC, 1.); }' }), 5);
    }
  }
  begin() {
    this.count = 0;
  }
  // One of them. world: where it is; pose: a Pose; seed: a number of its own; flash: just been hit; eye: how bright its light is; tint: [r, g, b, how much], or none
  put(world, pose, { seed = 0.5, flash = 0, eye = 1, tint = null } = {}) {
    if (this.count >= this.max) return -1;
    const row = this.count++;
    const o = row * this.width * 4;
    pose.solve(this.rig.bones, world, this.data, o);
    this.data.set([seed, flash, eye, 0, ...(tint ?? NONE)], o + this.J * 16);
    return row;
  }
  // Where one of its bones has got to: a point in it, out in the world
  at(row, bone, p) {
    return p.applyMatrix4(_m.fromArray(this.data, row * this.width * 4 + bone * 16));
  }
  end() {
    for (const o of this.parts) (o.count = this.count), (o.visible = this.count > 0);
    if (this.count) this.tex.needsUpdate = true;
  }
  dispose() {
    for (const o of this.parts) o.geometry.dispose(), o.material.dispose(), o.dispose();
    this.tex.dispose(), this.root.removeFromParent();
  }
}
const NONE = [0, 0, 0, 0];

// How one of them's standing: a turn for each bone (about where it hangs from; x tips it forward, y turns it to its left, z leans it to its right), how big each is, and where the whole of it's moved to. `ease` is
// towards another, so that it never snaps from one thing to the next
export class Pose {
  constructor(n) {
    this.q = Array.from({ length: n }, () => new THREE.Quaternion());
    this.s = new Float32Array(n).fill(1);
    this.at = V();
  }
  clear() {
    for (const q of this.q) q.identity();
    this.s.fill(1), this.at.set(0, 0, 0);
    return this;
  }
  turn(b, x, y = 0, z = 0) {
    if (this.q[b]) this.q[b].multiply(_q.setFromEuler(_e.set(x, y, z, 'YXZ')));
    return this;
  }
  ease(to, k) {
    for (let i = 0; i < this.q.length; i++) this.q[i].slerp(to.q[i], k), (this.s[i] += (to.s[i] - this.s[i]) * k);
    this.at.lerp(to.at, k);
    return this;
  }
  solve(bones, world, out, o) {
    for (let i = 0; i < bones.length; i++) {
      const [p, up] = bones[i];
      const m = (_all[i] ??= new THREE.Matrix4());
      const s = this.s[i];
      _m.compose(p, this.q[i], _s.set(s, s, s));
      // (turned about where it hangs from)
      const e = _m.elements;
      e[12] -= e[0] * p.x + e[4] * p.y + e[8] * p.z, (e[13] -= e[1] * p.x + e[5] * p.y + e[9] * p.z), (e[14] -= e[2] * p.x + e[6] * p.y + e[10] * p.z);
      if (up < 0) m.copy(world).multiply(_t.makeTranslation(this.at.x, this.at.y, this.at.z)).multiply(_m);
      else m.multiplyMatrices(_all[up], _m);
      m.toArray(out, o + i * 16);
    }
  }
}
const _all = [];
const [_v, _s, _q, _e, _m, _t] = [V(), V(), new THREE.Quaternion(), new THREE.Euler(), new THREE.Matrix4(), new THREE.Matrix4()];
