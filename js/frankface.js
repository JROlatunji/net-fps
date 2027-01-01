// Your face, turning into a Frank's (changing.js; the Groom, Jan 1: “googly” eyes, and the mouth, “the same as how the franks look”). It's the Frank's own picture of a face, off his own model, coming through yours: out from
// your eyes and your mouth, over the same bit of you, whichever of you it is. Your mouth tears open till it's his. And then your eyes go, one and then the other, and they're his as well: great white balls with a square
// black pupil that rolls about. It all goes back in again when she cures you. How it goes is Claude's, NOT approved.
import * as THREE from 'three';
import { castModel } from './cast.js';
import { guestRole } from './party.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
// (out, too far, and back)
const pop = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : 1 + 2.2 * (v - 1) ** 3 + 1.2 * (v - 1) ** 2);
// Where each of their faces is, on their own picture, which are all 128 across: the middle of it, how far out each eye is, how far down the eyes are, and the mouth; and where the face stops
const FACE = { groom: [24, 9.3, 20.5, 35, 53], maid: [24.5, 12.5, 19, 36], bestman: [24.3, 9, 20.5, 34], bartender: [24.6, 8.8, 19.3, 36], caterer: [24.3, 9, 20.5, 35.6], ex: [24, 12, 20, 36.6], manager: [24.2, 9.8, 25, 38], flower: [24, 13, 20, 36.3], mother: [24, 9, 19, 35], photo: [24.3, 9, 20.5, 34], ring: [24.6, 8.8, 19.5, 35.2], crasher: [24.3, 9, 20.5, 35.4], dj: [24.3, 9, 20.5, 35.6] };

// What a mesh is at a spot on its picture: where that is on it, stood as it was made
function spot(mesh, u, v) {
  const { position: p, uv, } = mesh.geometry.attributes;
  const ix = mesh.geometry.index;
  const n = ix ? ix.count : p.count;
  let best = null;
  for (let i = 0; i < n; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => (ix ? ix.getX(i + k) : i + k));
    const [ax, ay, bx, by, cx, cy] = [uv.getX(a), uv.getY(a), uv.getX(b), uv.getY(b), uv.getX(c), uv.getY(c)];
    const d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
    if (Math.abs(d) < 1e-9) continue;
    const s = ((by - cy) * (u - cx) + (cx - bx) * (v - cy)) / d;
    const t = ((cy - ay) * (u - cx) + (ax - cx) * (v - cy)) / d;
    if (s < -0.01 || t < -0.01 || s + t > 1.01) continue;
    const at = V().fromBufferAttribute(p, a).multiplyScalar(s).addScaledVector(V().fromBufferAttribute(p, b), t).addScaledVector(V().fromBufferAttribute(p, c), 1 - s - t);
    if (!best || at.z > best.z) best = at;
  }
  return best;
}

export class FrankFace {
  // f: the figure; skins: what there is of it that isn't suit; head: its head's bone; at: when it starts, s in
  constructor(game, { char, skins, head, at, n }) {
    Object.assign(this, { at, n, own: [], eyes: [] });
    const map = castModel('frank')?.meshes?.[0]?.material?.map;
    const face = FACE[guestRole(char ?? 'groom')] ?? FACE.groom;
    const mesh = skins.find((o) => [o.material].flat()[0].map);
    if (!map || !mesh || !head) return;
    const [mid, half, ey, my, end = 47.6] = face;
    this.u = { fMap: { value: map }, fOn: { value: 0 }, fOpen: { value: 0.1 }, fAt: { value: new THREE.Vector4(mid, half, ey, my) }, fEnd: { value: end }, fN: { value: n } };
    const m = [mesh.material].flat()[0];
    const [was, name] = [m.onBeforeCompile, m.customProgramCacheKey?.() ?? ''];
    m.onBeforeCompile = (sh, r) => {
      was?.call(m, sh, r);
      Object.assign(sh.uniforms, this.u);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        uniform sampler2D fMap; uniform float fOn, fOpen, fEnd, fN; uniform vec4 fAt;
        float fh(vec2 p) { return fract(sin(dot(p, vec2(12.98, 78.23)) + fN) * 43758.54); }
        vec3 frank(vec2 p) { return texture2D(fMap, (floor(p) + .5) / 128.).rgb; }
        float fEdge = 0.;`).replace('#include <color_fragment>', `#include <color_fragment>
        vec2 fp = vMapUv * 128.;
        if (fOn > 0. && fp.x < 48.2 && fp.y < fEnd) {
          // (how far it's got: out from each eye, and the mouth)
          float d = min(distance(fp, vec2(fAt.x, fAt.w)), min(distance(fp, fAt.xz - vec2(fAt.y, 0.)), distance(fp, fAt.xz + vec2(fAt.y, 0.))));
          float g = fOn * 36. - d + 5. * (fh(floor(fp * .5)) - .5) + 2. * (fh(floor(fp)) - .5);
          if (g > 0.) {
            // (from yours to his: his eyes are at 8 and 25 across and 31 down, and his mouth's at 53)
            vec2 q = vec2(16.5 + (fp.x - fAt.x) * 8.5 / fAt.y, 31. + (fp.y - fAt.z) * 22. / (fAt.w - fAt.z));
            vec3 c = frank(vec2(35. + abs(mod(q.x, 30.) - 15.), 60. + mod(q.y, 50.)));
            if (q.x > .5 && q.x < 32.5 && q.y > 1. && q.y < 38.5) c = frank(q);
            // (his mouth's the same size on everybody, or it goes off the end of some of your chins)
            vec2 w = vec2(16.5 + (fp.x - fAt.x) * .8, 53. + (fp.y - fAt.w + 1.2) * 1.34 / max(.06, fOpen));
            if (w.x > 2. && w.x < 31. && w.y > 39.5 && w.y < 66.) c = frank(w);
            diffuseColor.rgb = c;
          }
          fEdge = step(0., g + 1.5) * step(g, 1.2) * step(fOn, .97);
        }`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += fEdge * vec3(.5, .05, .03) + step(0., fOn - .001) * diffuseColor.rgb * .12;');
    };
    m.customProgramCacheKey = () => name + '-frank', (m.needsUpdate = true);
    // --- his eyes
    const i = mesh.skeleton.bones.indexOf(head);
    const into = mesh.skeleton.boneInverses[i].clone().multiply(mesh.bindMatrix);
    const [a, b] = [-1, 1].map((e) => spot(mesh, (mid + e * half) / 128, ey / 128));
    if (!a || !b) return;
    const r = a.distanceTo(b) * 0.5;
    const ball = this.keep(new THREE.SphereGeometry(r, 12, 9));
    const col = [];
    for (let k = 0; k < ball.attributes.position.count; k++) { const y = ball.attributes.position.getY(k) / r; const v = 0.82 + 0.18 * clamp(y + 0.7); col.push(v, v * 0.98, v * 0.92); }
    ball.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const white = this.keep(game.lambert({ vertexColors: true, emissive: 0x55524a }));
    const [black, glint] = [0x0b0608, 0xe8f2f4].map((color) => this.keep(new THREE.MeshBasicMaterial({ color, fog: false })));
    const cube = this.keep(new THREE.BoxGeometry(1, 1, 1));
    const turn = new THREE.Quaternion().setFromRotationMatrix(into);
    for (const [e, p] of [[0, a], [1, b]]) {
      const o = new THREE.Group();
      o.position.copy(p).add(V(0, r * 0.16, r * 0.3)).applyMatrix4(into), o.quaternion.copy(turn);
      const roll = new THREE.Group();
      const pupil = new THREE.Mesh(cube, black), spark = new THREE.Mesh(cube, glint);
      pupil.scale.set(r * 0.62, r * 0.66, r * 0.16), pupil.position.z = r * 0.96, spark.scale.set(r * 0.16, r * 0.16, r * 0.06), spark.position.set(-r * 0.15, r * 0.17, r * 1.04);
      roll.add(pupil, spark), o.add(new THREE.Mesh(ball, white), roll), (o.visible = false);
      o.traverse((q) => (q.userData.shared = true)), head.add(o), this.eyes.push({ o, roll, e });
    }
  }
  keep(o) {
    return this.own.push(o), o;
  }
  // s: into it; k: how much of it's left (1, till she cures you)
  update(s, k, time) {
    if (!this.u) return;
    const { u, at, n } = this;
    const t = s - at;
    u.fOn.value = k > 0.001 && t > 0 ? soft(t / 1.5) * k : 0;
    // (it goes in tugs; and then he's yelling)
    const tug = (from, quick) => soft((t - from) / quick);
    u.fOpen.value = Math.max(0.06, (0.1 + 0.25 * tug(0.35, 0.12) + 0.3 * tug(0.8, 0.12) + 0.35 * tug(1.3, 0.15)) * k * (1 + tug(1.5, 0.3) * (0.1 * Math.sin(time * 17 + n) + 0.07 * Math.sin(time * 7.3 + n * 2))));
    for (const { o, roll, e } of this.eyes) {
      const big = pop((t - 0.55 - 0.5 * (e ? 1 : 0)) / 0.3) * k;
      (o.visible = big > 0.01), o.scale.setScalar(Math.max(0.01, big * (1 + 0.04 * Math.sin(time * 13 + e * 2 + n))));
      // (each its own way: they swing, and every so often they're flung somewhere else)
      const beat = time * 1.7 + e * 0.43 + n * 0.31, step = Math.floor(beat), since = beat - step;
      const r = (q) => { const v = Math.sin(step * 12.9898 + q * 78.233 + e * 37.7 + n * 9.1) * 43758.5453; return 2 * (v - Math.floor(v)) - 1; };
      const spring = Math.exp(-since * 5) * Math.cos(since * 24);
      roll.rotation.set(0.42 * r(1) + 0.5 * spring * r(2) + 0.06 * Math.sin(time * 9), 0.5 * r(3) + 0.6 * spring * r(4), 0);
    }
  }
  dispose() {
    for (const { o } of this.eyes) o.removeFromParent();
    for (const o of this.own) o.dispose();
  }
}
