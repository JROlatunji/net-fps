// Vurst's armour, in level 3's last fight: it's made of the bubble he's just eaten (the Groom, Dec 31: “Vurst sucks the bubble up and the bubble light flows into him to form his armour. It needs to be visually obvious he relies on the
// bubbles”). The light runs down him from his mouth, and wherever it gets to it sets, a plate at a time. How big the bubble was is how much of him it covers (vurst.js share), and it's his shield: shoot it, and that's plates coming off him,
// till there are none, and he's bare. Each plate's on a bone of his (troupe.js), so it goes wherever he does. vurstview.js has it. The look's Claude's, NOT approved.
import * as THREE from 'three';
import { CHEST, HEAD, HIPS, rigOf } from './troupe.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Y = V(0, 1, 0);
const [_m, _l, _q, _p, _s] = [new THREE.Matrix4(), new THREE.Matrix4(), new THREE.Quaternion(), V(), V()];

// Where they all go, on him stood still: { bone, at, out: which way it faces (or, round a limb, which way that goes), big: [across, thick or long, deep], kind }. In the order the light gets to them
function plan() {
  const { bones, arms, legs, geo } = rigOf('carver');
  const { position: p, bone: b } = geo.dark.attributes;
  const of = bones.map(() => []);
  for (let i = 0; i < p.count; i++) { const w = b.getZ(i); const n = w > 0.7 ? b.getY(i) : w < 0.3 ? b.getX(i) : -1; if (n >= 0) of[n].push(V().fromBufferAttribute(p, i)); }
  // (how far out he goes, from the middle of him, at this height and this way)
  const reach = (n, y, dir, high = 0.3) => { const d = of[n].filter((v) => Math.abs(v.y - y) < high).map((v) => v.x * dir.x + v.z * dir.z).sort((a, c) => a - c); return d.length ? d[Math.floor(d.length * 0.93)] : 0.3; };
  const list = [];
  const plate = (n, y, a, w, h, late) => { const dir = V(Math.sin(a), 0, Math.cos(a)); const at = dir.clone().multiplyScalar(reach(n, y, dir) + 0.05).setY(y); list.push({ bone: n, at, out: dir.clone().setY(0.18).normalize(), big: [w, 0.2, h], kind: 0, late }); };
  const [hip, neck] = [bones[CHEST][0].y, bones[HEAD][0].y];
  const tall = neck - hip;
  // his chest, front and back, and his belly
  for (const s of [-1, 1]) plate(CHEST, hip + tall * 0.74, 0.42 * s, 0.5, 0.52, 0.1);
  plate(CHEST, hip + tall * 0.4, 0, 0.46, 0.4, 0.2);
  for (const s of [-1, 1]) plate(CHEST, hip + tall * 0.72, Math.PI + 0.45 * s, 0.5, 0.56, 0.26);
  // his shoulders, with a spike on each; and down his arms
  const limb = ([up, low, e], late, wide) => {
    const [a, c] = [bones[up][0], bones[low][0]];
    const far = of[low].length ? of[low].reduce((q, v) => (v.distanceTo(c) > q.distanceTo(c) ? v : q)) : c;
    const rod = (n, from, to, k0, k1, r, when) => { const d = to.clone().sub(from); const l = d.length() || 1; list.push({ bone: n, at: from.clone().addScaledVector(d, (k0 + k1) / 2), out: d.clone().divideScalar(l), big: [r, l * (k1 - k0), r], kind: 1, late: when }); };
    if (wide) list.push({ bone: up, at: a.clone().add(V(e * 0.1, 0.12, 0)), out: V(e * 0.75, 0.75, 0).normalize(), big: [wide, 0.34, wide], kind: 0, late }, { bone: up, at: a.clone().add(V(e * 0.2, 0.26, 0)), out: V(e * 0.6, 0.9, -0.15).normalize(), big: [0.13, 0.75, 0.13], kind: 2, late: late + 0.04 });
    rod(up, a, c, 0.3, 0.8, wide ? 0.21 : 0.25, late + 0.12);
    rod(low, c, far, 0.12, 0.62, wide ? 0.19 : 0.21, late + 0.24);
  };
  arms.forEach((l, n) => limb(l, 0.3 + 0.07 * (n % 2), n % 2 ? 0.34 : 0.44));
  legs.forEach((l) => limb(l, 0.56, 0));
  // round his hips; and what goes on his head, last of all: a crown of it
  for (const a of [0.7, -0.7, 2.4, -2.4]) plate(HIPS, hip - 0.12, a, 0.36, 0.44, 0.5);
  const top = Math.max(neck + 0.3, ...of[HEAD].map((v) => v.y));
  for (const [x, z, h] of [[0, 0.1, 0.85], [0.17, 0, 0.62], [-0.17, 0, 0.62], [0.3, -0.12, 0.42], [-0.3, -0.12, 0.42]]) list.push({ bone: HEAD, at: V(x, top - 0.16, z), out: V(x * 1.5, 1, z * 0.5 - 0.1).normalize(), big: [0.1, h, 0.1], kind: 2, late: 0.86 });
  return list.sort((a, c) => a.late - c.late);
}

export class Armour {
  constructor(foes) {
    this.foes = foes;
    this.all = plan().map((o) => ({ ...o, on: 0, hot: 0, where: V() }));
    const look = { uniforms: { time: foes.view.L.clock }, vertexShader: 'attribute float hot; varying vec3 vP, vL; varying float vH; void main() { vL = position; vH = hot; vec4 v = modelViewMatrix * instanceMatrix * vec4(position, 1.); vP = v.xyz; gl_Position = projectionMatrix * v; }', fragmentShader: `uniform float time; varying vec3 vP, vL; varying float vH;
      void main() {
        vec3 n = normalize(cross(dFdx(vP), dFdy(vP)));
        float f = 1. - abs(dot(n, normalize(-vP)));
        float lit = .46 + .46 * max(0., dot(n, normalize(vec3(.35, .8, .5)))) + .5 * f * f;
        // (it's still going, in there: light, running down it)
        lit += .3 * smoothstep(.72, 1., sin(vL.y * 9. + vL.x * 5. + time * 5.)) + vH;
        lit = floor(lit * 7. + .5) / 7.;
        gl_FragColor = vec4(mix(mix(vec3(.02, .12, .26), vec3(.2, .66, 1.), smoothstep(.2, .8, lit)), vec3(.93, .99, 1.), smoothstep(.75, 1.25, lit)), 1.);
      }` };
    const mat = foes.keep(new THREE.ShaderMaterial({ ...look, side: THREE.DoubleSide }));
    // (a plate, thick, with its edges cut back; what goes round a limb; and a spike)
    this.kinds = [new THREE.CylinderGeometry(0.62, 1, 1, 6), new THREE.CylinderGeometry(1.25, 0.86, 1, 6, 1), new THREE.ConeGeometry(1, 1, 4).translate(0, 0.5, 0)].map((g) => {
      const m = new THREE.InstancedMesh(foes.keep(g), mat, this.all.length);
      g.setAttribute('hot', (m.hot = new THREE.InstancedBufferAttribute(new Float32Array(this.all.length), 1)));
      (m.frustumCulled = false), (m.count = 0), (m.renderOrder = 1), foes.root.add(m);
      return m;
    });
  }
  hide() {
    for (const m of this.kinds) m.count = 0;
    for (const o of this.all) o.on = 0;
  }
  // troupe: his; much: how much of him's covered, 0 to 1. hit: it's just been shot; flow: the light's still on its way down him
  update(troupe, much, dt, flow, hit, onOff) {
    const many = this.all.length;
    const n = [0, 0, 0];
    const show = Math.round(much * many);
    this.all.forEach((o, k) => {
      const want = k < show;
      _m.fromArray(troupe.data, o.bone * 16);
      o.where.copy(o.at).applyMatrix4(_m);
      if (want && !o.on) (o.on = 0.001), (o.hot = 1.6), onOff(true, o.where, k / many);
      if (!want && o.on) (o.on = 0), onOff(false, o.where, k / many);
      if (!o.on) return;
      o.on = Math.min(1, o.on + dt * 5), (o.hot = Math.max(0, o.hot - dt * 2.4));
      // (it goes on too big, and snaps to)
      const s = o.on < 1 ? 0.3 + 0.7 * o.on + 0.55 * Math.sin(o.on * Math.PI) : 1;
      _q.setFromUnitVectors(Y, o.out);
      _l.compose(_p.copy(o.at), _q, _s.set(o.big[0] * s * 1.2, o.big[1] * s * (o.kind ? 1.1 : 1.6), o.big[2] * s * 1.2));
      const m = this.kinds[o.kind];
      m.hot.setX(n[o.kind], o.hot + (flow ? 0.12 : 0) + 0.5 * hit), m.setMatrixAt(n[o.kind]++, _m.multiply(_l));
    });
    this.kinds.forEach((m, k) => ((m.count = n[k]), (m.instanceMatrix.needsUpdate = true), (m.hot.needsUpdate = true)));
    // (the next few of them: where the light's off to)
    return flow ? this.all.slice(show, show + 4).map((o) => o.where) : [];
  }
}
