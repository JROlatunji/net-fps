// Being turned into a hotdog, when it's one of you (ambushview.js; the Groom, Dec 28: “more body horror, not us flickering back and forth between models”). It's your own body all the way through, in your own suit, and it
// changes: what's scratched into you spreads, and what it's been over isn't suit any more, it's skin, tight and wet; there are lumps going along under it; your arms and legs swell and pinch into links; your head swells
// till your face is up against the glass; a bun comes up out of your back on both sides; and you split down the front, and more of you comes out, and it's moving. And then the cake has all of it back in again.
// Everything's worked out where they'd be stood to have their suit made (spacesuit.js), so it bends with them. How it looks is Claude's, NOT approved. (gore.js is the astronauts'.)
import * as THREE from 'three';
import { FrankFace } from './frankface.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const clean = (n) => n.replace(/\W/g, '');
// (in jerks: each of these, s in, is a bit more of it)
const jerks = (s, at, quick = 0.16) => at.reduce((a, t) => a + soft((s - t) / quick), 0) / at.length;
const [STRINGS, LINKS, DROPS] = [4, 9, 70];
// s into it: when each thing happens
export const C = { creep: 0.2, swell: 1.2, limbs: [2.8, 3.5, 4.1], face: 4.6, bun: [5.6, 6.6, 7.4, 8.2], split: 6.9, out: 7.2, long: 9.6 };

// For each corner of a suit: [how far along a limb it is (0 to 1, and past it for a hand or a foot; -1: it's the middle of them), which one, how far it's from being a joint], and which way's out, with no seams in it
const measured = new Map();
function measure(mesh) {
  const { geometry: g, skeleton } = mesh;
  if (measured.has(g.uuid)) return measured.get(g.uuid);
  const names = skeleton.bones.map((b) => clean(b.name));
  const at = skeleton.boneInverses.map((m) => V().setFromMatrixPosition(m.clone().invert()));
  const J = (n) => at[names.indexOf(n)];
  const { position: p, skinIndex: si, skinWeight: sw } = g.attributes;
  const sum = new Map();
  const key = (i) => [p.getX(i), p.getY(i), p.getZ(i)].map((v) => Math.round(v * 500)).join();
  const n = V();
  for (let i = 0; i < p.count; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => V().fromBufferAttribute(p, i + k));
    n.crossVectors(b.sub(a), c.sub(a));
    for (let k = 0; k < 3; k++) { const q = key(i + k); sum.set(q, (sum.get(q) ?? V()).add(n)); }
  }
  const [limb, out] = [new Float32Array(p.count * 2), new Float32Array(p.count * 3)];
  const v = V();
  for (let i = 0; i < p.count; i++) {
    let [bone, most] = [0, -1];
    for (let k = 0; k < 4; k++) if (sw.getComponent(i, k) > most) (most = sw.getComponent(i, k)), (bone = si.getComponent(i, k));
    const [, part, e] = names[bone].match(/^(UpperArm|Forearm|Hand|Thigh|Shin|Foot)([LR])$/) ?? [];
    let along = -1;
    if (part) {
      const [a, b, c] = (/Arm|arm|Hand/.test(part) ? ['UpperArm', 'Forearm', 'Hand'] : ['Thigh', 'Shin', 'Foot']).map((q) => J(q + e));
      const [from, to, k] = /^(UpperArm|Thigh)$/.test(part) ? [a, b, 0] : [b, c, 0.5];
      v.fromBufferAttribute(p, i).sub(from);
      const d = to.clone().sub(from);
      along = Math.max(0, k + (0.5 * v.dot(d)) / d.lengthSq());
    }
    limb.set([along, part ? (e === 'L' ? 1 : 2) + (/Thigh|Shin|Foot/.test(part) ? 2 : 0) : 0], i * 2);
    out.set(sum.get(key(i)).clone().normalize().toArray(), i * 3);
  }
  g.setAttribute('limb', new THREE.BufferAttribute(limb, 2)), g.setAttribute('outw', new THREE.BufferAttribute(out, 3));
  const chest = names.includes('Chest') ? 'Chest' : 'Spine';
  const s = J('Head').y / 1.55;
  const made = { chest, s, mid: mix(J('Spine').y, J('UpperArmL').y, 0.36), hips: J('Hips').y, neck: J('Neck').y, inv: skeleton.boneInverses[names.indexOf(chest)].clone() };
  measured.set(g.uuid, made);
  return made;
}
const NOISE = `float ch(vec3 p) { return fract(sin(dot(p, vec3(12.98, 78.23, 37.72))) * 43758.54); }
  float cn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(ch(i), ch(i + vec3(1,0,0)), f.x), mix(ch(i + vec3(0,1,0)), ch(i + vec3(1,1,0)), f.x), f.y), mix(mix(ch(i + vec3(0,0,1)), ch(i + vec3(1,0,1)), f.x), mix(ch(i + vec3(0,1,1)), ch(i + vec3(1,1,1)), f.x), f.y), f.z); }`;

export class Changing {
  // f: a figure in its suit (spacesuit.js suitUp gave back `suit`); to: what the rest of it goes in, out in the world; n: which of you
  constructor(game, f, suit, to, n) {
    Object.assign(this, { f, suit, n, own: [], root: new THREE.Group() });
    to.add(this.root);
    this.skins = [];
    f.root.traverse((o) => { if (!o.isSkinnedMesh || o.name === 'Rage') return; if (o.userData.suit) this.mesh = o; else this.skins.push(o); });
    const M = (this.M = measure(this.mesh));
    this.bone = f.bones.get(M.chest);
    // --- what the suit turns into: it's still the suit, with some more done to it
    this.u = { cFront: { value: 0 }, cSwell: { value: 0 }, cLimbs: { value: 0 }, cSplit: { value: 0 }, cCure: { value: 0 }, cTime: { value: 0 }, cAt: { value: V(0, M.mid, 0.12 * M.s) }, cS: { value: M.s }, cN: { value: n } };
    const m = this.mesh.material;
    const was = m.onBeforeCompile;
    const name = m.customProgramCacheKey?.() ?? '';
    m.onBeforeCompile = (sh, r) => {
      was?.call(m, sh, r);
      Object.assign(sh.uniforms, this.u);
      const head = `uniform float cFront, cSwell, cLimbs, cSplit, cCure, cTime, cS, cN; uniform vec3 cAt; varying vec3 vBind; varying vec2 vLimb; ${NOISE}
        // how far past here it's got: m
        float gone(vec3 p) { return cFront - distance(p, cAt) + .16 * (cn(p * 9. + cN * 3.) - .5) + .07 * (cn(p * 27.) - .5); }`;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nattribute vec2 limb; attribute vec3 outw; ${head}`).replace('#include <begin_vertex>', `#include <begin_vertex>
        vBind = position; vLimb = limb;
        {
          float g = smoothstep(-.02, .22, gone(position));
          float a = limb.x, d;
          if (a >= 0.) {
            // (a link, a pinch, a link)
            float b = abs(sin(min(a, 1.) * 6.2832));
            d = cLimbs * mix(-.034, .062, b) * step(a, 1.02) + cLimbs * .022 * step(1.02, a);
            d += cSwell * .042 * pow(max(0., sin(a * 8. - cTime * 5.5 + limb.y * 2.1 + cN)), 5.);
          } else {
            float y = (position.y - cAt.y) / (.3 * cS);
            d = cSwell * (.075 * exp(-y * y * 1.1) + .012 * sin(cTime * 9. + cN));
            // (something in there, going round)
            for (int i = 0; i < 3; i++) { float k = float(i); vec3 q = cAt + cS * vec3(.17 * sin(cTime * (1.7 + .4 * k) + k * 2.4 + cN), .24 * sin(cTime * (1.1 + .5 * k) + k * 1.7), .06); d += cSwell * .075 * exp(-dot(position - q, position - q) * 190.); }
          }
          transformed += outw * d * g * cS;
        }`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\n${head}\nfloat cSkin; vec3 cLit;`).replace('#include <color_fragment>', `#include <color_fragment>
        {
          float g = gone(vBind);
          cSkin = step(0., g);
          float q = cn(vBind * 21.), q2 = cn(vBind * 60. + 7.);
          // tight, and red-brown, with the fat showing through it, and darker where it's pinched
          vec3 c = mix(vec3(.2, .02, .012), vec3(.46, .075, .03), q);
          c = mix(c, vec3(.6, .25, .16), smoothstep(.83, .87, q2) * .5);
          if (vLimb.x >= 0.) c *= mix(1., .28 + .72 * smoothstep(.04, .3, abs(sin(vLimb.x * 6.2832))), cLimbs);
          // (veins, going out from it, ahead of the rest)
          float vein = abs(cn(vBind * 15. + 3.) - .5) + .35 * abs(cn(vBind * 38.) - .5);
          float ahead = step(vein, .036) * step(-.3, g) * (1. - cSkin);
          // where it's split: down the front, and it's dark in there, and wet
          float y = (vBind.y - cAt.y + .07 * cS) / (.27 * cS);
          float wide = cSplit * .085 * cS * sqrt(max(0., 1. - y * y)) * (.75 + .5 * cn(vec3(vBind.y * 40., cN, 1.)));
          float slit = step(abs(vBind.x), wide) * step(.02, vBind.z);
          float lip = step(abs(vBind.x), wide + .022 * cSplit) * step(.02, vBind.z) * step(.001, wide);
          c = mix(c, vec3(.72, .2, .16), lip), c = mix(c, vec3(.09, .002, .004) * (.6 + .8 * q), slit);
          float edge = smoothstep(.045, .0, abs(g));
          vec3 suit = mix(diffuseColor.rgb * (1. - .55 * smoothstep(-.1, 0., g)), vec3(.35, .02, .03), ahead);
          diffuseColor.rgb = mix(suit, c, cSkin);
          vec3 burn = mix(vec3(.12, .62, .95), vec3(1.6, .95, .3), step(.01, cCure));
          cLit = burn * edge * step(.01, cFront) * (.8 + .6 * sin(cTime * 13.)) + burn * ahead * .5 + cSkin * c * .16;
        }`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        {
          // (and it's wet)
          float wet = pow(max(0., dot(normalize(vNormal), normalize(vViewPosition + vec3(.5, 1.2, 0.)))), 14.);
          totalEmissiveRadiance = mix(totalEmissiveRadiance, vec3(.55, .42, .38) * wet, cSkin) + cLit;
        }`);
    };
    m.customProgramCacheKey = () => name + '-changing', (m.needsUpdate = true);
    // --- their head: whatever isn't suit
    this.heads = this.skins.flatMap((o) => [o.material].flat()).map((q) => ({ q, c: q.color.clone() }));
    this.head = f.bones.get('Head');
    this.frank = new FrankFace(game, { char: f.char, skins: this.skins, head: this.head, at: C.face, n }); // (and whose face it is by the end: frankface.js)
    this.bowl = suit?.hat?.children[0]?.material;
    if (this.bowl) this.glass = { c: this.bowl.color.clone(), o: this.bowl.opacity };
    // --- the bun: a side of it, twice, with what it tore on its way out along the inside of it
    const b = new THREE.SphereGeometry(1, 10, 12).toNonIndexed();
    const [p, col, k] = [b.attributes.position, [], new THREE.Color()];
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const id = Math.round(x * 9) * 7 + Math.round(y * 9) * 13 + Math.round(z * 9);
      const j = 1 + 0.12 * (some(id, 3) - 0.5);
      p.setXYZ(i, x * j, y * j, (z > 0.35 ? 0.35 + (z - 0.35) * 0.3 : z) * j);
      const face = Math.floor(i / 3);
      k.set(z > 0.3 ? (some(face, 4) > 0.9 ? '#b5563c' : some(face, 5) > 0.5 ? '#f3dfae' : '#ecd29a') : ['#d99a45', '#c9822f', '#e2ab58', '#b87328'][face % 4]), col.push(k.r, k.g, k.b);
    }
    b.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)), b.computeVertexNormals();
    const bread = this.keep(game.lambert({ vertexColors: true, emissive: 0x2a1408 }));
    this.buns = [1, -1].map((e) => { const o = new THREE.Mesh(this.keep(b), bread); (o.matrixAutoUpdate = false), (o.userData.e = e), this.root.add(o); return o; });
    // --- and what comes out of them
    const link = this.keep(new THREE.CapsuleGeometry(0.05, 0.075, 2, 7).toNonIndexed());
    link.computeVertexNormals();
    this.guts = new THREE.InstancedMesh(link, this.keep(game.lambert({ emissive: 0x3a0a06 })), STRINGS * LINKS);
    for (let i = 0; i < STRINGS * LINKS; i++) this.guts.setColorAt(i, k.set(['#b8402c', '#9a2a20', '#cf5c42', '#84211c'][i % 4]));
    this.drops = new THREE.InstancedMesh(this.keep(new THREE.BoxGeometry(1, 1, 1)), this.keep(new THREE.MeshBasicMaterial({ fog: false })), DROPS);
    for (let i = 0; i < DROPS; i++) this.drops.setColorAt(i, k.set(['#8a0608', '#b00c0e', '#5e0306', '#d8a21c'][i % 4])); // (one in four's mustard)
    for (const o of [this.guts, this.drops]) (o.frustumCulled = false), (o.matrixAutoUpdate = false), this.root.add(o);
  }
  keep(o) {
    return this.own.push(o), o;
  }
  // s: into it (under 0: not yet); cured: 0 to 1, how much of it she's had back. Call it once they've been posed. Gives back how bad it is, 0 to 1
  update(s, cured, time) {
    const { u, M, f, n } = this;
    s -= n ? 0.35 * some(n, 71) : 0;
    const k = 1 - soft(cured);
    const on = s > 0 && k > 0.001;
    const jerk = (list) => jerks(s, list);
    const creep = 0.17 * soft((s - C.creep) / 0.9) + 0.2 * soft((s - 1.1) / 1.9) + 0.42 * soft((s - 2.7) / 1.8) + 0.65 * soft((s - 4.4) / 4);
    u.cFront.value = on ? creep * M.s * k * 1.05 + 0.02 * Math.sin(time * 7) * (k < 1 ? 0 : 1) : 0;
    u.cSwell.value = on ? soft((s - C.swell) / 5) * k : 0;
    u.cLimbs.value = on ? jerk(C.limbs) * k * (1 + 0.08 * Math.sin(time * 6 + n)) : 0;
    u.cSplit.value = on ? soft((s - C.split) / 0.22) * k * (1 + 0.12 * Math.sin(time * 9 + n)) : 0;
    (u.cCure.value = cured), (u.cTime.value = time);
    // the face: bigger, and redder, and it's run out of room; and what's on the inside of the glass (not so much that you can't see what's happened to it)
    const face = on ? soft((s - C.face) / 3.2) * k : 0;
    if (this.head) {
      this.size ??= this.head.scale.clone();
      const big = 1 + face * (0.52 + 0.04 * Math.sin(time * 11 + n));
      this.head.scale.copy(this.size).multiplyScalar(big);
      if (this.suit?.hat) (this.k ??= this.suit.hat.scale.clone()), this.suit.hat.scale.copy(this.k).divideScalar(big), (this.at ??= this.suit.hat.position.clone()), this.suit.hat.position.copy(this.at).divideScalar(big);
    }
    this.frank.update(on ? s : -1, k, time);
    for (const { q, c } of this.heads) q.color.copy(c).multiply(_c.setRGB(1, mix(1, 0.4, face), mix(1, 0.3, face)));
    if (this.bowl) this.bowl.color.copy(this.glass.c).lerp(_c.set(0x9a0a08), Math.min(1, face * 1.6)), (this.bowl.opacity = mix(this.glass.o, 0.13, face));
    // (everything else is where their chest is, as if they were stood up straight in it)
    this.root.visible = on;
    if (!on || !this.bone) return 0;
    this.bone.updateWorldMatrix(true, false);
    const to = _m.copy(this.bone.matrixWorld).multiply(M.inv).multiply(this.mesh.bindMatrix);
    const bun = jerk(C.bun) * k;
    for (const o of this.buns) {
      const { e } = o.userData;
      o.visible = bun > 0.01;
      const wob = 1 + 0.05 * Math.sin(time * 8 + e + n) * k;
      _q.setFromEuler(_e.set(0, e * (0.95 - 0.3 * bun), e * 0.05 * (1 - bun)));
      _v.set(e * mix(0.06, 0.32, bun), mix(M.mid - 0.02, (M.hips + M.neck) / 2 + 0.02, bun), mix(-0.1, -0.03, bun)).multiplyScalar(1);
      o.matrix.copy(to).multiply(_n.compose(_v, _q, _s.set(0.16 * bun * wob, mix(0.2, 0.62, bun) * M.s * Math.min(1, bun * 4), 0.24 * bun * wob)));
      o.matrixWorldNeedsUpdate = true;
    }
    // strings of it, feeling about
    const run = soft((s - C.out) / 1.7) * k;
    this.guts.visible = run > 0.01;
    this.guts.matrix.copy(to), (this.guts.matrixWorldNeedsUpdate = true);
    for (let j = 0; j < STRINGS; j++) for (let i = 0; i < LINKS; i++) {
      const at = (w, o) => {
        const side = j - (STRINGS - 1) / 2;
        const up = 0.5 * (1 - Math.exp(-2.4 * w));
        return o.set(side * 0.035 + side * 0.34 * w * w + 0.17 * w * Math.sin(time * 3.4 + w * 5 + j * 2.2 + n), M.mid - 0.07 + (0.05 * side) + (j % 2 ? -0.42 : 0.2) * w * w + 0.13 * w * Math.cos(time * 2.7 + w * 6 + j * 1.3), 0.12 + up - 0.36 * w * w + 0.05 * w * Math.sin(time * 5 + j));
      };
      const w = (i + 0.2) * 0.128 * run;
      at(w, _v), at(w + 0.03, _u);
      _q.setFromUnitVectors(_y, _u.sub(_v).normalize());
      const fat = run * (1.1 - 0.035 * i) * (1 + 0.14 * Math.sin(time * 9 - i * 1.1 + j));
      this.guts.setMatrixAt(j * LINKS + i, _n.compose(_v, _q, _s.set(fat, fat, fat)));
    }
    this.guts.instanceMatrix.needsUpdate = true;
    // and it goes everywhere
    this.drops.visible = s > C.split && k > 0.4;
    this.drops.matrix.copy(to), (this.drops.matrixWorldNeedsUpdate = true);
    for (let i = 0; i < DROPS; i++) {
      const t = s - [C.split, C.split, C.bun[2], C.bun[3], C.out + 0.5][i % 5] - 0.1 * some(i, 81);
      const a = some(i, 82) * 6.283;
      const v = 0.3 + 1.5 * some(i, 83);
      const z = 0.14 + (1.2 + 2.6 * some(i, 84)) * t - 4.4 * t * t;
      const low = z < -0.12;
      const size = t > 0 ? 0.012 + 0.03 * some(i, 85) ** 2 : 0;
      const far = low ? Math.min(t, 0.35 + 0.5 * some(i, 84)) : t;
      this.drops.setMatrixAt(i, _n.compose(_v.set(Math.cos(a) * v * far, M.mid - 0.05 + Math.sin(a) * v * far, Math.max(-0.12, z)), _q.identity(), _s.set(low ? size * 1.7 : size, low ? size * 1.7 : size, low ? size * 0.2 : size * 1.5)));
    }
    this.drops.instanceMatrix.needsUpdate = true;
    return clamp(s / 8) * k;
  }
  // m it's pushed the front of them out
  get fat() {
    return this.u.cSwell.value * 0.085 * this.M.s;
  }
  dispose() {
    this.root.removeFromParent();
    if (this.head && this.size) this.head.scale.copy(this.size);
    this.guts.dispose(), this.drops.dispose(), this.frank.dispose();
    for (const o of this.own) o.dispose();
  }
}
const [_v, _u, _s, _y] = [V(), V(), V(), V(0, 1, 0)];
const [_m, _n] = [new THREE.Matrix4(), new THREE.Matrix4()];
const [_q, _e, _c] = [new THREE.Quaternion(), new THREE.Euler(), new THREE.Color()];
