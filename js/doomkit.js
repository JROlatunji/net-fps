// What doom.js, liberty.js and brink.js all use.
import * as THREE from 'three';

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
export const mix = (a, b, k) => a + (b - a) * k;
export const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
// (and for shaders. hot: from black, up through red, to nearly white. k: 0 to 1)
export const NOISE = `float h1(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h1(i), h1(i + vec3(1,0,0)), f.x), mix(h1(i + vec3(0,1,0)), h1(i + vec3(1,1,0)), f.x), f.y), mix(mix(h1(i + vec3(0,0,1)), h1(i + vec3(1,0,1)), f.x), mix(h1(i + vec3(0,1,1)), h1(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p) { return .5 * n3(p) + .3 * n3(p * 2.1 + 7.) + .2 * n3(p * 4.3 + 3.); }
  vec3 hot(float k) { k = floor(clamp(k, 0., 1.) * 9. + .5) / 9.; return k < .3 ? mix(vec3(.05, .01, .01), vec3(.55, .06, .01), k / .3) : k < .65 ? mix(vec3(.55, .06, .01), vec3(1., .42, .05), (k - .3) / .35) : mix(vec3(1., .42, .05), vec3(1., .95, .7), (k - .65) / .35); }`;
