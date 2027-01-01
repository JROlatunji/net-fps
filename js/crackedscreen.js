// A big old monitor with a broken screen, for the board at the bottom of level 3's jumps (leapsboard.js; the cracked CRT's the Groom's, Jan 1; how it looks is Claude's, NOT approved).
// The glass bulges, with lines across it, the colours pulling apart towards the edges, and a bar that rolls up it. Something's hit it in the bottom corner: it's in pieces, the picture doesn't
// quite meet from one to the next, and there's nothing on the ones round the hole.
import * as THREE from 'three';

const HIT = [0.965, 0.22]; // where: across, and up. (Nobody's name or numbers get that far)
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;

// The pieces. Red and green: how far the picture's slipped on it; blue: a crack; and no green or red at all, it's dead
function pieces(w = 1024, h = 372) {
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const g = c.getContext('2d');
  const [x, y] = [HIT[0] * w, (1 - HIT[1]) * h];
  const N = 15;
  const R = [0, 20, 52, 130, 290, 560, 1300];
  // (round it, and out from it, neither of them straight)
  const at = (i, k) => { const a = ((i % N) / N) * 6.2832 + 0.5 * (some(i % N, 3) - 0.5) + 0.16 * (some((i % N) * 7 + k, 4) - 0.5); const r = R[k] * (0.72 + 0.56 * some((i % N) * 5 + k, 5)); return [x + Math.cos(a) * r, y + Math.sin(a) * r]; };
  for (let k = 0; k < R.length - 1; k++) for (let i = 0; i < N; i++) {
    const n = i + k * N;
    // (some are still in one piece with the next one along)
    const m = k > 2 ? n - (some(n, 6) > 0.5 ? 1 : 0) : n;
    const dead = k === 0 || (k === 1 && some(n, 7) > 0.35);
    const s = k < 3 ? 60 : 34;
    g.fillStyle = dead ? '#000000' : `rgb(${Math.round(128 + s * (some(m, 8) - 0.5) * 2)}, ${Math.round(128 + s * (some(m, 9) - 0.5) * 2)}, 0)`;
    g.beginPath();
    for (const [a, b] of [[i, k], [i + 1, k], [i + 1, k + 1], [i, k + 1]]) g.lineTo(...at(a, b));
    g.closePath(), g.fill();
  }
  // the cracks: thinner the further they get, and not all of them get there. (Only the blue)
  g.globalCompositeOperation = 'lighter';
  g.lineCap = 'round';
  const line = (p, q, wide, k) => { (g.strokeStyle = `rgb(0, 0, ${Math.round(255 * k)})`), (g.lineWidth = wide), g.beginPath(), g.moveTo(...p), g.lineTo(...q), g.stroke(); };
  for (let i = 0; i < N; i++) {
    const far = 3 + Math.floor(some(i, 10) * 4);
    for (let k = 0; k < Math.min(far, R.length - 1); k++) line(at(i, k), at(i, k + 1), [4, 4, 3.4, 2.8, 2.4, 2][k], [1, 1, 1, 0.9, 0.75, 0.6][k]);
    for (let k = 1; k < 4; k++) if (some(i + k * 20, 11) > [0, 0, 0.25, 0.6][k]) line(at(i, k), at(i + 1, k), 2.6, 0.85);
  }
  const t = new THREE.CanvasTexture(c);
  (t.colorSpace = THREE.NoColorSpace), (t.generateMipmaps = false), (t.minFilter = THREE.LinearFilter);
  return t;
}

const FRAG = `
  uniform sampler2D map, broken; uniform float time; varying vec2 vU;
  vec3 tube(vec2 u) { u = clamp(u, 0., 1.); return texture2D(map, u).rgb; }
  void main() {
    // (the glass bulges: and past the edge of it there's only black)
    vec2 c = vU * 2. - 1.;
    vec2 u = (c * (1. + .035 * c.yx * c.yx)) * .5 + .5;
    vec2 e = smoothstep(vec2(0.), vec2(.012, .03), u) * smoothstep(vec2(0.), vec2(.012, .03), 1. - u);
    vec3 b = texture2D(broken, vU).rgb;
    float dead = step(b.r + b.g, .25);
    u += (b.rg - .502) * vec2(.022, .05) * (1. - dead);
    // (a tear in it, now and then, for a moment)
    float beat = floor(time * 9.), go = step(.965, fract(sin(beat * 12.9898) * 43758.5453)), band = fract(sin(beat * 78.233) * 43758.5453);
    u.x += go * .012 * step(abs(u.y - band), .07);
    float split = .0007 + .0016 * dot(c, c);
    vec3 a = vec3(tube(u + vec2(split, 0.)).r, tube(u).g, tube(u - vec2(split, 0.)).b);
    // what's bright runs into what's round it
    vec3 glow = tube(u + vec2(.005, .006)) + tube(u + vec2(-.005, .006)) + tube(u + vec2(.005, -.006)) + tube(u - vec2(.005, .006));
    a = a * 1.1 + glow * .1 + vec3(.004, .016, .02);
    // the lines: but not once they'd be too fine to see, or they'd crawl
    float lines = 52., fine = clamp(1.6 - fwidth(vU.y * lines) * 2.4, 0., 1.);
    a *= 1. - .52 * fine * (.5 + .5 * cos(vU.y * lines * 6.28319));
    a *= 1. + .16 * smoothstep(.12, 0., abs(fract(vU.y - time * .11) - .5)) + .025 * sin(time * 21.);
    a *= 1.15 - .42 * dot(c * vec2(.75, .8), c * vec2(.75, .8));
    // broken: nothing on it but a bit of colour leaking in, and the light caught in the cracks
    float leak = fract(vU.x * 9. + vU.y * 3.);
    a = mix(a, .05 * vec3(smoothstep(.6, 1., leak), .15, smoothstep(.4, 0., leak)) + .006, dead);
    a = mix(a, vec3(.34, .52, .6), b.b * .8);
    a += vec3(.02, .035, .045) * smoothstep(.45, 1., dot(c, normalize(vec2(-.5, .9))));
    gl_FragColor = vec4(a * e.x * e.y, 1.);
    #include <colorspace_fragment>
  }`;

// The screen, w by h, showing map; and what it's in. Gives back { group, update(time), dispose() }
export function crackedScreen(game, map, w, h) {
  const own = [];
  const keep = (o) => (own.push(o), o);
  const group = new THREE.Group();
  const uniforms = { map: { value: map }, broken: { value: keep(pieces()) }, time: { value: 0 } };
  const glass = new THREE.Mesh(keep(new THREE.PlaneGeometry(w, h)), keep(new THREE.ShaderMaterial({ uniforms, vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: FRAG })));
  glass.position.z = 0.14, group.add(glass);
  // (a fat plastic surround, that the glass is set back in; its knobs, and one small light)
  const cube = keep(new THREE.BoxGeometry(1, 1, 1));
  const paint = (color, k = 0.5) => keep(game.lambert({ color, emissive: new THREE.Color(color).multiplyScalar(k * 0.3) }));
  const [shell, lip, dark] = [paint(0x6f6a5c), paint(0x2c2a26), paint(0x17171a)];
  const box = (x, y, z, a, b, d, mat) => { const m = new THREE.Mesh(cube, mat); m.position.set(x, y, z), m.scale.set(a, b, d), group.add(m); return m; };
  const F = 0.36;
  for (const s of [-1, 1]) {
    box(0, s * (h / 2 + F / 2), 0.2, w + F * 2, F, 0.56, shell), box(s * (w / 2 + F / 2), 0, 0.2, F, h, 0.56, shell);
    box(0, s * (h / 2 - 0.03), 0.22, w, 0.06, 0.3, lip), box(s * (w / 2 - 0.03), 0, 0.22, 0.06, h, 0.3, lip);
  }
  box(0, 0, 0, w, h, 0.2, dark);
  for (const k of [0, 1, 2]) box(w / 2 - 0.5 - k * 0.42, -h / 2 - F / 2, 0.52, 0.2, 0.2, 0.14, dark);
  const lamp = box(w / 2 - 1.9, -h / 2 - F / 2, 0.49, 0.1, 0.1, 0.06, keep(new THREE.MeshBasicMaterial({ color: 0xff3b2a, fog: false })));
  return {
    group,
    update(time) { (uniforms.time.value = time % 1000), (lamp.visible = time % 1.6 < 1.1); },
    dispose() { group.removeFromParent(); for (const o of own) o.dispose(); },
  };
}
