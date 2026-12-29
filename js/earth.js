// The Earth, everywhere there's one: the real one (images/earth.png, made by scripts/earth.py), and always turned so you can see New Zealand. Both his (the Groom, Dec 29).
// Whoever shows it has a globe of their own, and puts what's here on it. How it's turned and where the clouds are is Claude's, NOT approved.
import * as THREE from 'three';

// Which way somewhere is from the middle of the Earth, whose +y is the north pole, and +x is off the coast of Africa
export const place = (lat, long) => { const [a, b] = [lat, long].map(THREE.MathUtils.degToRad); return new THREE.Vector3(Math.cos(a) * Math.cos(b), Math.sin(a), -Math.cos(a) * Math.sin(b)); };
export const NZ = place(-41.2, 173);
export const NEW_YORK = place(40.7, -74);

let map; // (one for everybody. It's never let go of)
export function earthMap() {
  if (map) return map;
  map = new THREE.TextureLoader().load('images/earth.png');
  map.colorSpace = THREE.SRGBColorSpace;
  map.generateMipmaps = false;
  map.magFilter = map.minFilter = THREE.NearestFilter;
  return map;
}

const glsl = (v) => v.toArray().map((n) => n.toFixed(4));
// d: which way it is from the middle of the globe. ground: what's there; clouds: how thick, 0 to 1 (and none over New Zealand)
export const EARTH = `uniform sampler2D earthMap; uniform mat3 earthTurn;
  vec3 ground(vec3 d) { vec3 e = normalize(earthTurn * d); return texture2D(earthMap, vec2(atan(-e.z, e.x) / 6.2831853 + .5, asin(clamp(e.y, -1., 1.)) / 3.1415927 + .5)).rgb; }
  float eh(vec3 p) { return fract(sin(dot(p, vec3(12.98, 78.23, 37.72))) * 43758.54); }
  float en(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(eh(i), eh(i + vec3(1,0,0)), f.x), mix(eh(i + vec3(0,1,0)), eh(i + vec3(1,1,0)), f.x), f.y), mix(mix(eh(i + vec3(0,0,1)), eh(i + vec3(1,0,1)), f.x), mix(eh(i + vec3(0,1,1)), eh(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float clouds(vec3 d) { vec3 e = floor(normalize(earthTurn * d) * 170. + .5) / 170.; float n = en(e * vec3(5., 11., 5.)) * .4 + en(e * vec3(16., 34., 16.) + 5.) * .36 + en(e * vec3(47., 90., 47.)) * .24;
    vec3 a = vec3(${glsl(place(-35, 173.5))}), l = vec3(${glsl(place(-46.6, 168.5))}) - a; float off = length(e - a - l * clamp(dot(e - a, l) / dot(l, l), 0., 1.)); // (how far from New Zealand, end to end)
    return floor(smoothstep(.43, .62, n) * smoothstep(.036, .076, off) * 3. + .5) / 3.; }`;

// Where something is at t, going from one to the next: [[t, x, y], ...]
export function along(keys, t) {
  const n = Math.max(0, keys.findLastIndex((k) => t >= k[0]));
  const [a, b] = [keys[n], keys[n + 1] ?? keys[n]];
  const k = THREE.MathUtils.smoothstep(t, a[0], b[0] + 1e-6);
  return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}
const SPOTS = [-0.3, -0.55, -0.1, -0.8, 0.15].flatMap((y) => [0, -0.35, 0.35, -0.65, 0.65].map((x) => [x, y])).sort((a, b) => Math.hypot(a[0], a[1] + 0.35) - Math.hypot(b[0], b[1] + 0.35));

// Which way round it is. The globe itself never turns: this does
export class Facing {
  // drift: how fast it goes by underneath, rad/s
  constructor({ drift = 0 } = {}) {
    this.drift = drift;
    this.q = null;
    this.speed = 0;
    this.uniforms = { earthMap: { value: earthMap() }, earthTurn: { value: new THREE.Matrix3() } };
  }

  // The turn that puts New Zealand in front of you. cam; centre, R: the globe, in the world; spot: where in the picture, -1 to 1 across and up it (or straight ahead, as near the middle as it can be); lean: how
  // far it's tipped over from the right way up, to the right (rad)
  want(cam, centre, R, spot, lean = 0) {
    _up.copy(cam.position).sub(centre);
    const far = _up.length();
    const edge = Math.acos(Math.min(1, R / far)); // (as far round it as you can see)
    _up.divideScalar(far);
    _ahead.set(0, 0, -1).applyQuaternion(cam.quaternion), _top.set(0, 1, 0).applyQuaternion(cam.quaternion);
    if (spot) {
      const e = cam.projectionMatrix.elements;
      _p.set(spot[0] / e[0], spot[1] / e[5], -1).applyQuaternion(cam.quaternion).normalize();
      const b = -_p.dot(_up) * far; // (how far along that way it's nearest the middle of the Earth)
      const in_ = R * R - (far * far - b * b);
      _at.copy(_p).multiplyScalar(b - Math.sqrt(Math.max(0, in_))).addScaledVector(_up, far).normalize();
      const a = _at.angleTo(_up);
      if (a > edge * 0.8) _way.copy(_at).projectOnPlane(_up).normalize(), _at.copy(_up).multiplyScalar(Math.cos(edge * 0.8)).addScaledVector(_way, Math.sin(edge * 0.8));
    } else {
      _way.copy(_ahead).addScaledVector(_top, 0.05).projectOnPlane(_up).normalize();
      let best = Infinity;
      for (let k = 0; k <= 12; k++) {
        const a = edge * (k / 12) * 0.62;
        _p.copy(_up).multiplyScalar(Math.cos(a)).addScaledVector(_way, Math.sin(a));
        _s.copy(_p).multiplyScalar(R).add(centre).applyMatrix4(cam.matrixWorldInverse);
        const off = _s.z < 0 ? Math.abs((_s.y / -_s.z) * cam.projectionMatrix.elements[5] + 0.25) : 99;
        if (off < best) (best = off), _at.copy(_p);
      }
    }
    return turn(_at, _s.copy(_top).addScaledVector(_ahead, 2).projectOnPlane(_at).normalize().applyAxisAngle(_at, -lean));
  }

  seen(cam, centre, R) {
    _p.copy(NZ).applyQuaternion(_q.copy(this.q).invert());
    _up.copy(cam.position).sub(centre);
    const far = _up.length();
    if (_p.angleTo(_up) > Math.acos(Math.min(1, R / far)) * 0.85) return false;
    _s.copy(_p).multiplyScalar(R).add(centre).applyMatrix4(cam.matrixWorldInverse);
    const e = cam.projectionMatrix.elements;
    return _s.z < 0 && Math.abs((_s.x / _s.z) * e[0]) < 0.95 && Math.abs((_s.y / _s.z) * e[5]) < 0.95;
  }

  // Somewhere in the picture you could see it, nearest the middle first, or nothing. blocked(from, way): whether there's something there
  clear(cam, centre, R, blocked) {
    if (this.q && this.seen(cam, centre, R) && !blocked(cam.position, _s.copy(_p.copy(NZ).applyQuaternion(_q.copy(this.q).invert())).multiplyScalar(R).add(centre).sub(cam.position).normalize())) return null;
    const e = cam.projectionMatrix.elements;
    return SPOTS.find(([x, y]) => {
      const open = (u, v) => {
        _s.set(u / e[0], v / e[5], -1).applyQuaternion(cam.quaternion).normalize();
        const b = _s.dot(_up.copy(centre).sub(cam.position));
        return b > 0 && _up.lengthSq() - b * b < (R * 0.985) ** 2 && !blocked(cam.position, _s);
      };
      return open(x, y) && open(x - 0.1, y - 0.12) && open(x + 0.1, y + 0.12);
    });
  }

  // Every frame, once the camera's where it's going to be. cut: it's a new shot, so it can be anywhere. track: it comes round after you, as fast as that (a scene's camera). hold: it goes round with you. None of
  // them: it only ever slides round while New Zealand's out of sight, or `go`
  update(cam, centre, R, dt, { cut = false, hold = false, track = 0, go = false, spot, lean } = {}) {
    cam.updateMatrixWorld();
    if (cut || hold || !this.q) (this.q ??= new THREE.Quaternion()).copy(this.want(cam, centre, R, spot, lean)), (this.speed = 0);
    else if (track) this.q.slerp(this.want(cam, centre, R, spot, lean), 1 - Math.exp(-track * dt));
    else if (!go && this.seen(cam, centre, R)) {
      this.speed *= Math.max(0, 1 - dt * 3);
      if (this.drift) this.q.multiply(_q.setFromAxisAngle(_x, -this.drift * dt)).normalize();
      if (this.speed > 0.002) this.q.rotateTowards(this.want(cam, centre, R, spot, lean), this.speed * dt);
    } else {
      this.speed += (0.3 - this.speed) * Math.min(1, dt * 1.5);
      this.q.rotateTowards(this.want(cam, centre, R, spot, lean), this.speed * dt);
    }
    this.uniforms.earthTurn.value.setFromMatrix4(_m.makeRotationFromQuaternion(this.q));
  }
}

// From the globe's own directions to the Earth's: New Zealand at `at`, and `north` the way north is from there
function turn(at, north) {
  _m.makeBasis(_a.crossVectors(north, at), north, at).transpose();
  _b.set(0, 1, 0).projectOnPlane(NZ).normalize();
  return _t.setFromRotationMatrix(_n.makeBasis(_a.crossVectors(_b, NZ), _b, NZ).multiply(_m));
}
// The same, for one that's got to have New Zealand at `at`, and New York round towards `to`
export function towardsNewYork(at, to) {
  const basis = (y, z) => { const [n, x] = [z.clone().projectOnPlane(y).normalize(), new THREE.Vector3()]; return new THREE.Matrix4().makeBasis(x.crossVectors(y, n), y.clone(), n); };
  return new THREE.Matrix3().setFromMatrix4(basis(NZ, NEW_YORK).multiply(basis(at, to).transpose()));
}

// What a globe of it's made of. light: what it's multiplied by
export function earthMaterial(facing) {
  return new THREE.ShaderMaterial({
    fog: false,
    uniforms: { ...facing.uniforms, light: { value: new THREE.Color(1, 1, 1) } },
    vertexShader: 'varying vec3 vD; void main() { vD = mat3(modelMatrix) * position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform vec3 light; varying vec3 vD; ${EARTH} void main() { vec3 d = normalize(vD); gl_FragColor = vec4(mix(ground(d), vec3(.88, .93, 1.), clouds(d) * .8) * light, 1.); }`,
  });
}

const [_up, _ahead, _top, _way, _p, _s, _at, _a, _b] = Array.from({ length: 9 }, () => new THREE.Vector3());
const _x = new THREE.Vector3(1, 0, 0);
const [_q, _t] = [new THREE.Quaternion(), new THREE.Quaternion()];
const [_m, _n] = [new THREE.Matrix4(), new THREE.Matrix4()];
