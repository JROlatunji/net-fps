// The cult, crawling over the station in level 3's jumps: the ones on their hands and feet (cultists.js), any number of them drawn in three goes, any way up. Nearly all of
// them only to look at; the ones that come for you are creepers.js.
import * as THREE from 'three';
import { NOISE, SNAP } from './devoted.js';

const VARY = 'uniform float time; uniform float pace; varying vec3 vN; varying vec3 vP; varying vec3 vL; varying float vF; varying vec3 vW;';
const VERT = (out) => `
  attribute vec3 sm; attribute float fade; attribute vec2 who; attribute vec2 hit; attribute vec4 limb; uniform vec2 res; ${VARY}
  void main() {
    vec3 p = position;
    float low = clamp((.86 - p.y) / .86, 0., 1.) * who.x;
    float ph = time * pace + who.y * 50. + (p.z > 0. ? 0. : 2.6) + sign(p.x) * .5;
    p.z += low * .42 * sin(ph);
    p.y += low * .3 * max(0., cos(ph));
    // (it's been shot: its arms fly out and up, the one on that side most, and its legs go from under it. hit: how much, and from which side)
    if (hit.x > .01 && limb.w > .5) {
      float l = length(p - limb.xyz), s = sign(limb.x);
      if (limb.w < 1.5) p += hit.x * l * vec3(.5 * s, s * hit.y > 0. ? 1.15 : .5, -.35);
      else p += hit.x * l * vec3(.25 * s, .1, .55);
    }
    vL = p + who.y * 9.;
    mat4 m = modelMatrix * instanceMatrix;
    vec3 n = length(sm) > .0001 ? normalize(mat3(m) * sm) : vec3(0., 1., 0.);
    vec4 w = m * vec4(p, 1.);
    w.xyz += n * length(m[0].xyz) * ${out};
    vW = w.xyz;
    vec4 v = viewMatrix * w;
    vP = v.xyz; vN = mat3(viewMatrix) * n; vF = fade;
    gl_Position = projectionMatrix * v;
    ${SNAP}
  }`;

export class Swarm {
  // cult: a Cult; air: { uniforms, glsl } of the mist (leapslook.js), so the far ones sink into it
  constructor(game, cult, n, air) {
    this.n = n;
    this.root = new THREE.Group();
    const { geo, lights } = cult.shape('runner');
    this.who = new THREE.InstancedBufferAttribute(new Float32Array(n * 2), 2);
    this.hit = new THREE.InstancedBufferAttribute(new Float32Array(n * 2), 2);
    this.pace = { value: 13 }; // (how fast they run)
    const uniforms = { res: game.ps1.res, time: cult.time, pace: this.pace, ...air.uniforms };
    const add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
    const dark = new THREE.ShaderMaterial({ uniforms, side: THREE.DoubleSide, vertexShader: VERT('0.'), fragmentShader: `${VARY}${NOISE}${air.glsl}
      vec3 glow(float a) { return a < .34 ? vec3(0.) : a < .5 ? vec3(.006,.06,.13) : a < .66 ? vec3(.04,.25,.42) : a < .86 ? vec3(.1,.42,.6) : vec3(.24,.66,.82); }
      void main() {
        float f = 1. - abs(dot(normalize(vN), normalize(-vP)));
        float q = drift(vL);
        if (q < (vF - .35) * .78) discard;
        vec3 g = normalize(cross(dFdx(vP), dFdy(vP)));
        float edge = smoothstep(.55, 1., f) * .8 + (q - .5) * .5;
        float gone = vF * (.62 + .5 * abs(g.y) + .25 * abs(g.x)) + (q - .5) * .95 * min(1., vF * 3.);
        gl_FragColor = vec4(mist(glow(max(f > .6 ? edge : 0., vF > .01 ? gone : 0.)), vW, .6), 1.);
      }` });
    const shell = new THREE.ShaderMaterial({ uniforms, side: THREE.BackSide, ...add, vertexShader: VERT('(.03 + .1 * fract(sin(dot(floor(position * 9.), vec3(12.9, 78.2, 37.7))) * 43758.5))'), fragmentShader: `${VARY}${NOISE}
      void main() {
        float q = drift(vL + 3.);
        float t = .5 + .13 * sin(vL.y * 4. + vL.x * 3.);
        if (q < t) discard;
        gl_FragColor = vec4(q > t + .22 ? vec3(.16,.5,.66) : q > t + .09 ? vec3(.05,.24,.36) : vec3(.01,.06,.11), 1.);
      }` });
    const [at] = lights[0];
    // (its light: from in front and from the side, and not from behind. It never gets smaller than you can see)
    const face = new THREE.ShaderMaterial({ uniforms: { map: { value: cult.flare } }, ...add, vertexShader: `
      varying vec2 vU;
      void main() {
        mat4 m = modelViewMatrix * instanceMatrix;
        vec4 c = m * vec4(${at.toArray().map((v) => v.toFixed(3)).join(',')}, 1.);
        float on = smoothstep(-.35, .3, dot(normalize(mat3(m) * vec3(0., 0., 1.)), normalize(-c.xyz)));
        c.xy += position.xy * max(1.25 * length(m[0].xyz), -c.z * .022) * on;
        c.xyz += normalize(-c.xyz) * .15;
        vU = uv; gl_Position = projectionMatrix * c;
      }`, fragmentShader: 'uniform sampler2D map; varying vec2 vU; void main() { gl_FragColor = vec4(texture2D(map, vU).rgb, 1.); }' });
    const make = (g, m) => {
      const o = new THREE.InstancedMesh(g, m, n);
      o.frustumCulled = false, (o.count = 0);
      o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      this.root.add(o);
      return o;
    };
    const own = (g) => g.clone().setAttribute('who', this.who).setAttribute('hit', this.hit);
    this.parts = [make(own(geo.dark), dark), make(own(geo.shell), shell), make(new THREE.PlaneGeometry(1, 1), face)];
    this.parts[1].renderOrder = 2, (this.parts[2].renderOrder = 5);
    this.count = 0;
  }
  begin() {
    this.count = 0;
  }
  pose(at, way, up, size) {
    _z.copy(way).addScaledVector(up, -way.dot(up)).normalize();
    _x.crossVectors(up, _z);
    return _m.makeBasis(_x, up, _z).scale(_s.setScalar(size)).setPosition(at);
  }
  // One of them: where it is, which way it's going, what's up (what it's holding on to is under it), how big, how hard it's running, and a number of its own
  put(at, way, up, size = 1, gait = 0.6, id = 0.5, near = false, hit = 0, side = 0) {
    if (this.count >= this.n) return;
    // (the ones there's no hitting stay where nobody can get to: outofreach.js. near: it's one that can be hit, or it's gone before you could)
    if (!near && this.safe && !this.safe(at.x, at.y, at.z)) return void (this.kept = (this.kept ?? 0) + 1);
    this.pose(at, way, up, size);
    this.who.setXY(this.count, gait, id), this.hit.setXY(this.count, hit, side);
    for (const p of this.parts) p.setMatrixAt(this.count, _m);
    this.count++;
  }
  end() {
    this.who.needsUpdate = this.hit.needsUpdate = true;
    for (const p of this.parts) (p.count = this.count), (p.instanceMatrix.needsUpdate = true);
  }
  dispose() {
    for (const p of this.parts) p.geometry.dispose(), p.material.dispose(), p.dispose();
  }
}
const [_x, _z, _s, _m] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Matrix4()];
