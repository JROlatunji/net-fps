// Where something's about to land, drawn on the deck before it does (the Groom, Dec 28, of Vurst: “bad attacks that aren't telegraphed”). Orange, like everything that's coming at you; its edge is where it'll reach, and it fills up: when
// it's full, it's now. No words. What it looks like is Claude's, NOT approved.
import * as THREE from 'three';

const HOT = 0xff8a1c;
const FRAG = `uniform vec3 color; uniform float u, kind, arc, time, done; uniform vec2 size; varying vec2 p;
  void main() {
    float edge, fill;
    if (kind < .5) { // a lane: it runs away from him
      vec2 d = vec2(size.x - abs(p.x), min(p.y, size.y - p.y)); if (min(d.x, d.y) < 0.) discard;
      edge = 1. - step(.14, min(d.x, d.y)); fill = step(p.y / size.y, u) * (.55 + .45 * step(.5, fract(p.y * .45 - time * 2.2 - abs(p.x) * .3)));
    } else { // a circle, or a slice of one
      float r = length(p), a = abs(atan(p.x, p.y)); if (r > size.x || a > arc) discard;
      edge = 1. - step(.16, min(size.x - r, arc > 3. ? 9. : (arc - a) * r)); fill = step(r / size.x, u) * (.6 + .4 * step(.5, fract(r * .8 - time * 2.)));
    }
    float k = edge * (.75 + .25 * sin(time * 24.)) + fill * (.16 + .3 * u);
    k = mix(k, 1.5 * (1. - done), step(.001, done));
    gl_FragColor = vec4(color * floor(k * 8. + .5) / 8., 1.);
  }`;
export class Warnings {
  constructor(root, most = 14) {
    this.geo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    this.all = Array.from({ length: most }, () => {
      const uniforms = { color: { value: new THREE.Color(HOT) }, u: { value: 0 }, kind: { value: 0 }, arc: { value: 9 }, time: { value: 0 }, done: { value: 0 }, size: { value: new THREE.Vector2(1, 1) } };
      // (p: m across, and m out from where it starts)
      const m = new THREE.Mesh(this.geo, new THREE.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: 'uniform float kind; uniform vec2 size; varying vec2 p; void main() { p = kind < .5 ? vec2(position.x * 2. * size.x, (.5 - position.z) * size.y) : vec2(position.x, -position.z) * 2. * size.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, 0., -p.y, 1.); }', fragmentShader: FRAG }));
      (m.visible = false), (m.frustumCulled = false), (m.renderOrder = 3), (m.userData.moves = true), root.add(m);
      return Object.assign(m, { t: 9, long: 0 });
    });
    this.next = 0;
  }
  // what: 'lane' (wide: m either side; far), 'disc' (far), 'slice' (far; arc: rad either side). a: which way; long: s till it lands; with: () => [x, y, z, a], if it's still being aimed
  add(what, { x, y = 0, z, a = 0, far, wide = 1, arc = 9, long, follow = null, lock = 0 }) {
    const m = this.all[(this.next = (this.next + 1) % this.all.length)];
    const u = m.material.uniforms;
    (u.kind.value = what === 'lane' ? 0 : 1), (u.arc.value = what === 'slice' ? arc : 9), u.size.value.set(what === 'lane' ? wide : far, far);
    m.position.set(x, y + 0.05 + 0.004 * this.next, z), (m.rotation.y = a);
    return Object.assign(m, { t: 0, long, follow, lock, visible: true });
  }
  // (he's been stopped)
  clear() {
    for (const m of this.all) (m.t = 9), (m.long = 0), (m.visible = false);
  }
  update(dt, time) {
    for (const m of this.all) {
      if (!m.visible) continue;
      m.t += dt;
      const u = m.material.uniforms;
      if (m.follow && m.t < m.long - m.lock) { const at = m.follow(); if (at) m.position.set(at[0], m.position.y, at[1]), (m.rotation.y = at[2]); }
      (u.time.value = time), (u.u.value = Math.min(1, m.t / m.long)), (u.done.value = m.t > m.long ? Math.min(1, (m.t - m.long) / 0.22) : 0);
      if (m.t > m.long + 0.22) m.visible = false;
    }
  }
  dispose() {
    for (const m of this.all) m.material.dispose(), m.removeFromParent();
    this.geo.dispose();
  }
}
