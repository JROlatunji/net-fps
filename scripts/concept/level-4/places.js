// Where they're stood: the beach at Eastbourne with the wedding on it, and Wellington's waterfront
import * as THREE from 'three';
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const kit = (scene, game) => {
  const mats = new Map();
  const mat = (color, glow = 0) => { const k = color + '/' + glow; if (!mats.has(k)) mats.set(k, game.lambert({ color, emissive: color, emissiveIntensity: glow, flatShading: true, side: THREE.DoubleSide })); return mats.get(k); };
  const add = (geo, color, x, y, z, glow = 0, ry = 0) => { const m = new THREE.Mesh(geo, mat(color, glow)); m.position.set(x, y, z), (m.rotation.y = ry), scene.add(m); return m; };
  return { add, box: (c, x, y, z, w, h, d, glow, ry) => add(new THREE.BoxGeometry(w, h, d), c, x, y, z, glow, ry) };
};
function sky(scene, low, high, sunAt, sun) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(6000, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { low: { value: new THREE.Color(low) }, high: { value: new THREE.Color(high) }, s: { value: new THREE.Vector3(...sunAt).normalize() }, sc: { value: new THREE.Color(sun) } }, vertexShader: 'varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform vec3 low,high,s,sc; varying vec3 p; float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);} float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);} float fb(vec2 q){return .5*n(q)+.3*n(q*2.1+7.)+.2*n(q*4.3+3.);}
    void main(){ vec3 d=normalize(p); float y=max(d.y,0.); vec3 c=mix(low,high,smoothstep(0.,.55,y)); float k=max(dot(d,s),0.); c+=sc*(pow(k,18.)*.5+pow(k,4.)*.18); vec2 q=d.xz/(y+.16)*1.6; float f=smoothstep(.5,.72,fb(q*vec2(.8,1.7)))*smoothstep(.02,.2,y); c=mix(c,mix(sc,vec3(1.),.35),f*.55); gl_FragColor=vec4(floor(c*40.+.5)/40.,1.);} ` }));
  m.renderOrder = -10, scene.add(m);
}
function sea(scene, y, a, b, shine) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(5000, 5000).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: { a: { value: new THREE.Color(a) }, b: { value: new THREE.Color(b) }, s: { value: new THREE.Color(shine) } }, vertexShader: 'varying vec3 w; void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
    fragmentShader: `uniform vec3 a,b,s; varying vec3 w; float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);} float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    void main(){float d=length(w-cameraPosition); float z=1.+d*.012; float k=n(w.xz*vec2(.22,.75)/z)*.6+n(w.xz*vec2(.6,1.9)/z+9.)*.4; vec3 c=mix(a,b,smoothstep(60.,700.,d)); c=mix(c,s,step(.68,k)*.55); c=mix(c,a*.6,step(k,.3)*.4); gl_FragColor=vec4(c,1.);}` }));
  m.position.y = y, scene.add(m);
}
function lights(scene, up, down, much, sun, at, k) { scene.add(new THREE.HemisphereLight(up, down, much)); const l = new THREE.DirectionalLight(sun, k); l.position.set(...at), scene.add(l); return l; }
function hills(scene, game, z, h, color, seed, wide = 1500, x0 = 0) {
  const N = 60, pos = [], line = (i) => h * (0.45 + 0.35 * Math.sin(i * 0.31 + seed) + 0.25 * Math.sin(i * 0.83 + seed * 2) + 0.12 * some(i, seed));
  for (let i = 0; i < N; i++) { const [x, X] = [i, i + 1].map((j) => x0 + (j / N - 0.5) * wide), [a, b] = [Math.max(2, line(i)), Math.max(2, line(i + 1))]; const m = [x + wide / N / 2, Math.min(a, b) * 0.5, z + h * 0.35]; pos.push(x, -2, z + h * 0.7, X, -2, z + h * 0.7, ...m, X, -2, z + h * 0.7, X, b, z, ...m, X, b, z, x, a, z, ...m, x, a, z, x, -2, z + h * 0.7, ...m); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)), g.computeVertexNormals();
  scene.add(new THREE.Mesh(g, game.lambert({ color, flatShading: true, side: THREE.DoubleSide })));
}
function city(K, x0, z, glow, big = 1, n = 60, wide = 330) {
  const tones = [0x8f9db3, 0xb9b2a6, 0x6e7f98, 0xc9c4ba, 0x55667f, 0xa8876e];
  for (let i = 0; i < n; i++) { const x = x0 + (some(i, 2) - 0.5) * wide, mid = Math.exp(-(((x - x0) / (wide * 0.27)) ** 2)), h = big * (7 + 40 * mid * some(i, 3) ** 1.2 + 8 * some(i, 4)), w = big * (7 + 9 * some(i, 5)), d = z - 45 * some(i, 6); K.box(tones[i % 6], x, h / 2, d, w, h, w, 0.08); for (let r = 0; r < h / (3.4 * big) - 1; r++) K.box(some(i * 31 + r, 7) < 0.45 ? 0xffe2a0 : 0x34445c, x, (r + 0.8) * 3.4 * big, d + w / 2 + 0.1, w * 0.84, 1.2 * big, 0.2, glow); }
}
export function eastbourne({ scene, game }) {
  const K = kit(scene, game);
  scene.fog = new THREE.Fog(0xf2b98e, 260, 1500);
  sky(scene, 0xffb072, 0x2f62b8, [0.55, 0.16, -0.8], 0xffc27a), sea(scene, -0.25, 0x1f6a86, 0xc98f7c, 0xffd9a8);
  lights(scene, 0xcfe0ff, 0xb08a66, 1.35, 0xfff0d8, [-0.7, 0.8, 0.9], 2.2); const rim = new THREE.DirectionalLight(0xff9a50, 1.6); rim.position.set(0.6, 0.4, -0.9), scene.add(rim);
  hills(scene, game, -620, 78, 0x4c6f62, 3), hills(scene, game, -780, 130, 0x5d7488, 8), city(K, -90, -560, 0.7, 1, 60, 300);
  // Matiu / Somes Island, out in the middle
  const isle = K.add(new THREE.IcosahedronGeometry(1, 1), 0x4a7350, 118, -2, -300); isle.scale.set(48, 16, 20);
  // the sand, going down into the water behind it
  const sand = new THREE.PlaneGeometry(420, 90, 42, 9).rotateX(-Math.PI / 2), p = sand.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, Math.min(0.02, -0.1 * Math.max(0, -p.getZ(i) - 28)) + 0.3 * (some(i) - 0.5) * (Math.abs(p.getX(i)) > 8 ? 1 : 0.3));
  const ground = K.add(sand, 0xd9bd8c, 0, 0, 14); void ground;
  for (let i = 0; i < 90; i++) K.add(new THREE.IcosahedronGeometry(0.2 + 0.7 * some(i, 9) ** 3, 0), i % 3 ? 0x8d8577 : 0xb5a78e, (some(i, 10) - 0.5) * 90, 0, -12 + 40 * some(i, 11));
  // the wedding: the aisle, chairs, the arch, the marquee, and lights on strings. Everybody's 1.75 m, so it's all tiny
  for (let r = 0; r < 7; r++) for (let c = 0; c < 8; c++) { const x = 11 + c * 0.95 + (c > 3 ? 1.6 : 0), z = 7 - r * 1.35, over = some(r * 9 + c, 12) < 0.22; const s = K.box(0xfff8ec, x, over ? 0.25 : 0.48, z, 0.55, 0.09, 0.5, 0.15), b = K.box(0xfff8ec, x, over ? 0.15 : 0.82, z + (over ? 0.5 : 0.24), 0.55, over ? 0.08 : 0.65, over ? 0.65 : 0.08, 0.15); void s, void b; for (const [a, d] of [[-0.23, -0.2], [0.23, -0.2], [-0.23, 0.2], [0.23, 0.2]]) if (!over) K.box(0xe8dcc4, x + a, 0.24, z + d, 0.06, 0.48, 0.06, 0.1); }
  K.box(0xf7e8ee, 15.1, 0.05, 1.5, 1.5, 0.06, 15, 0.2);
  for (const e of [-1, 1]) K.box(0xfff6e6, 15.1 + e * 1.5, 1.7, -5, 0.2, 3.4, 0.2, 0.2); K.box(0xfff6e6, 15.1, 3.4, -5, 3.4, 0.2, 0.2, 0.2);
  for (let i = 0; i < 30; i++) K.add(new THREE.IcosahedronGeometry(0.18 + 0.16 * some(i, 13), 0), [0xff7fa5, 0xffffff, 0xd8324a, 0x5f9a52][i % 4], 13.5 + 3.2 * some(i, 14), 3.35 + 0.35 * (some(i, 15) - 0.4), -5 + 0.4 * (some(i, 16) - 0.5), 0.2);
  for (let k = 0; k < 3; k++) { const x = 21 + 6.5 * k; K.box(0xfffaf0, x, 1.7, -9, 6.4, 3.4, 7, 0.16, 0), K.box(0xffc978, x, 1.3, -5.45, 3.4, 2.6, 0.1, 0.8); const roof = K.add(new THREE.ConeGeometry(4.9, 3.2, 4), k % 2 ? 0xfffaf0 : 0xf3dfe6, x, 5, -9, 0.16, Math.PI / 4); void roof; }
  for (let i = 0; i < 26; i++) { const u = i / 25; K.add(new THREE.IcosahedronGeometry(0.16, 0), [0xffe08a, 0xffa0c0, 0xa0e8ff][i % 3], 10 + 13 * u, 6 - 9 * u * (1 - u), 8 - 13 * u, 1); }
  for (const [x, z] of [[10, 8], [23, -5]]) K.box(0x7a5a3a, x, 3, z, 0.18, 6, 0.18);
  // the guests: running
  const cloth = [0x3a4c7a, 0xc0446a, 0x3f7f6a, 0xe0a040, 0x7a4a9a, 0x222230];
  for (let i = 0; i < 22; i++) { const x = 10 + 17 * some(i, 17), z = 2 + 12 * some(i, 18), up = some(i, 19) * 1; K.box(cloth[i % 6], x, 0.95, z, 0.42, 0.9, 0.28, 0.1), K.add(new THREE.IcosahedronGeometry(0.17, 1), [0xe2b08c, 0x8a5a3c, 0xc88a62][i % 3], x, 1.58, z, 0.1); for (const e of [-1, 1]) { K.box(0x20202c, x + e * 0.12, 0.28, z + e * 0.2, 0.15, 0.56, 0.17), (K.box(cloth[i % 6], x + e * 0.34, 1.62 + 0.1 * up, z, 0.12, 0.62, 0.13, 0.1).rotation.z = -e * 0.35); } }
  // what's left of the ship, smoking
  const nose = K.add(new THREE.ConeGeometry(2.2, 6, 8), 0xe8e8f0, -19, 1.6, -9); nose.rotation.set(0.5, 0, 2.1); const tube = K.add(new THREE.CylinderGeometry(2.2, 2.2, 7, 8, 1, true), 0xcfd3e0, -24, 2.2, -11); tube.rotation.set(0.5, 0, 1.75);
  const fin = K.box(0xd8324a, -27.5, 4, -11, 3, 3.6, 0.3); fin.rotation.z = 0.5;
  for (let i = 0; i < 14; i++) { const m = K.add(new THREE.IcosahedronGeometry(0.8 + 0.16 * i, 0), i % 2 ? 0x5a5560 : 0x77707a, -17.5 - 0.5 * i + 1.5 * some(i, 20), 3 + 1.5 * i, -13 - i * 0.5); m.rotation.set(i, i * 2, 0); }
}
export function wellington({ scene, game }) {
  const K = kit(scene, game);
  scene.fog = new THREE.Fog(0x8f7a9c, 160, 900);
  sky(scene, 0xe58a6a, 0x232a5e, [-0.6, 0.12, -0.8], 0xff9a60), sea(scene, 0, 0x1a4a66, 0x93657a, 0xffc79a);
  lights(scene, 0xb8c8ff, 0x7a5a62, 1.25, 0xffe6cc, [-0.3, 0.7, 1], 2.1); const rim = new THREE.DirectionalLight(0xff8a4a, 1.8); rim.position.set(-0.6, 0.4, -0.9), scene.add(rim);
  hills(scene, game, -300, 62, 0x3f5a55, 5, 1100), hills(scene, game, -380, 95, 0x51587a, 2, 1300);
  for (let i = 0; i < 150; i++) K.box(some(i, 30) < 0.6 ? 0xffe2a0 : 0xe8ddd0, (some(i, 31) - 0.5) * 420, 6 + 20 * some(i, 32), -262 + 6 * some(i, 33), 2.4, 1.8, 1, 0.8);
  city(K, 10, -118, 0.75, 0.95, 54, 230);
  // the wharf, and the Beehive: rings of it, one on another, like a cake
  K.box(0x5d5560, 0, 0.6, -72, 400, 2.6, 12);
  const hive = (x, z, s) => { [[15, 4], [14, 3.4], [13.6, 3.4], [13, 3.4], [12.2, 3.4], [11, 3.4], [8.6, 3], [5, 2.4]].reduce((y, [r, h], i) => { K.add(new THREE.CylinderGeometry(r * s * 0.95, r * s, h * s * 0.55, 20), 0xd9c9b2, x, y + h * s * 0.28, z, 0.12), K.add(new THREE.CylinderGeometry(r * s * 0.88, r * s * 0.88, h * s * 0.45, 20), i % 2 ? 0xffd890 : 0x5a4a4a, x, y + h * s * 0.77, z, i % 2 ? 0.8 : 0.1); return y + h * s; }, 1.8); K.add(new THREE.CylinderGeometry(0.3 * s, 0.3 * s, 7 * s, 5), 0xd9c9b2, x, 29 * s, z); };
  hive(9, -84, 0.95);
  // a ferry, going the other way
  K.box(0xf4f4f8, -52, 2, -34, 17, 3, 5), K.box(0x2f6fb0, -52, 0.6, -34, 18, 1.4, 5.4), K.box(0xf4f4f8, -53, 4.6, -34, 11, 2.4, 4.4), K.box(0x3a4a60, -53, 4.7, -31.7, 10, 0.8, 0.2, 0.2), K.box(0xd8324a, -55, 7, -34, 2, 2.6, 2);
  // splashes round its legs
  for (let i = 0; i < 70; i++) { const a = some(i, 40) * 6.283, r = 3.2 + 5 * some(i, 41), m = K.add(new THREE.IcosahedronGeometry(0.25 + 0.75 * some(i, 42), 0), i % 3 ? 0xd9f0f8 : 0x9fd0e0, -13 + Math.cos(a) * r, 0.2 + 3 * some(i, 43) ** 2, Math.sin(a) * r * 0.8, 0.35); m.rotation.set(i, i, 0); }
}
