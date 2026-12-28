// The cult's hotdog, and the cake that takes its place, as you see them in level 3's scene before the last fight (ambushview.js) and as you transform (ceremony.js): at the screen's own pixels, and not the game's 240 lines
// (the Groom, Dec 28: they were “barely legible”). ps1.js FINE draws them. Bolder than hotdogmark.js's, with something dark behind, so they show on anybody's suit; and they're drawn a line at a time, as smoothly as you like:
// one picture has what it looks like, and the other when each bit of it's drawn.
// And the cakes that go round you, closing in: the wrong portal's rings of hotdogs (ringedview.js), with hers instead (his too). How they look is Claude's, NOT approved.
import * as THREE from 'three';
import { FINE } from './ps1.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const { PI, sin, cos, abs, hypot } = Math;

const arc = (x, y, rx, ry, a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => [x + rx * cos(mix(a, b, i / n)), y + ry * sin(mix(a, b, i / n))]);
// On a square of 512 or half of one: [lines, in the order they're drawn: points, how thick], and what's filled in behind them
const HOTDOG = {
  size: [1024, 512], ink: ['#0b4f80', '#35b4ec', '#dff8ff'], glow: '#1d9be0', back: 'rgba(0,6,14,0.86)',
  under: (g) => { g.beginPath(), g.ellipse(512, 256, 452, 214, 0, 0, 7), g.fill(); },
  lines: [
    [[...arc(250, 250, 62, 108, PI * 0.93, PI * 1.5), ...arc(774, 250, 62, 108, PI * 1.5, PI * 2.07)], 15], // the bun, over
    [[[190, 278], [190, 278], ...arc(250, 262, 62, 108, PI * 0.95, PI * 0.5), ...arc(774, 262, 62, 108, PI * 0.5, PI * 0.05)], 15], // and under
    [[...arc(158, 256, 44, 47, PI * 1.5, PI * 0.5), ...arc(866, 256, 44, 47, PI * 0.5, -PI * 0.5), [158, 209]], 15], // and what's in it, out of both ends
    [Array.from({ length: 61 }, (_, i) => [222 + i * 9.7, 256 + 27 * sin((i / 60) * PI * 11)]), 17], // the mustard
    ...[[-250, 1], [-90, 1], [90, 1], [250, 1], [250, -1], [90, -1], [-90, -1], [-250, -1]].map(([x, s]) => [[[512 + x, 256 - s * 142], [512 + x * 1.16, 256 - s * 200]], 13]),
  ],
};
const tier = (w, y0, y1) => [[[256 - w, y0], [256 - w, y1], [256 + w, y1], [256 + w, y0], [256 - w, y0]], 11];
const icing = (w, y, n) => [Array.from({ length: n * 10 + 1 }, (_, i) => [256 - w + (2 * w * i) / (n * 10), y + 21 * abs(sin((i / 10) * PI))]), 9];
const CAKE = {
  size: [512, 512], ink: ['#a34a00', '#ffb52e', '#fffbe2'], glow: '#ff9a1e', back: 'rgba(34,12,0,0.8)',
  under: (g) => { g.beginPath(), g.arc(256, 262, 236, 0, 7), g.fill(); },
  lines: [
    [[[84, 446], [428, 446]], 15], tier(142, 346, 438), icing(142, 351, 7), tier(99, 252, 346), icing(99, 257, 5), tier(58, 168, 252), icing(58, 173, 3),
    // two of them on the top, holding hands
    [arc(236, 118, 12, 12, 0, PI * 2, 20), 8], [[[236, 131], [236, 163]], 11], [arc(276, 118, 12, 12, 0, PI * 2, 20), 8], [[[276, 131], [276, 163]], 11], [[[238, 144], [256, 152], [274, 144]], 7],
    ...[[-1.02, 178, 226], [-0.68, 176, 226], [-0.33, 178, 230], [0.33, 178, 230], [0.68, 176, 226], [1.02, 178, 226]].map(([a, r0, r1]) => [[[256 + r0 * sin(a), 262 - r0 * cos(a)], [256 + r1 * sin(a), 262 - r1 * cos(a)]], 11]),
  ],
};
const made = new Map();
function pictures(kind) {
  if (made.has(kind)) return made.get(kind);
  const { size: [w, h], ink, glow, back, under, lines } = kind;
  const board = () => { const c = Object.assign(document.createElement('canvas'), { width: w, height: h }); const g = c.getContext('2d'); (g.lineCap = g.lineJoin = 'round'); return [c, g]; };
  const [look, g] = board();
  const [when, o] = board();
  const path = (g, pts) => { g.beginPath(), pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))), g.stroke(); };
  g.filter = 'blur(16px)', (g.fillStyle = back), under(g), (g.filter = 'none');
  (g.shadowColor = glow), (g.shadowBlur = 26);
  for (const [k, c] of [[1.9, ink[0]], [1.15, ink[1]]]) { g.strokeStyle = c; for (const [pts, thick] of lines) (g.lineWidth = thick * k), path(g, pts); }
  g.shadowBlur = 0, (g.strokeStyle = ink[2]);
  for (const [pts, thick] of lines) (g.lineWidth = thick * 0.5), path(g, pts);
  // (when: how far through it each bit is, from black to white. The last of it first, so that where two cross it's the first that counts)
  const far = lines.map(([p]) => p.slice(1).reduce((a, q, i) => a + hypot(q[0] - p[i][0], q[1] - p[i][1]), 0));
  const all = far.reduce((a, b) => a + b, 0);
  const at = []; // [how far through, x, y]: where the end of it's got to
  let from = 0;
  (o.fillStyle = '#fff'), o.fillRect(0, 0, w, h);
  lines.map(([pts, thick], n) => {
    let s = from;
    from += far[n];
    return pts.slice(1).map((q, i) => { const p = pts[i]; const a = s / all; (s += hypot(q[0] - p[0], q[1] - p[1])), at.push([a, p[0] / w, p[1] / h]); return [p, q, a, thick]; });
  }).flat().reverse().forEach(([p, q, a, thick]) => { const v = Math.round(250 * a); (o.strokeStyle = `rgb(${v},${v},${v})`), (o.lineWidth = thick * 4), path(o, [p, q]); });
  const tex = (c, color) => { const t = new THREE.CanvasTexture(c); (t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace), (t.anisotropy = 8), (t.minFilter = THREE.LinearMipmapLinearFilter), (t.premultiplyAlpha = color); return t; };
  const out = { map: tex(look, true), when: tex(when, false), at, wide: w / h };
  made.set(kind, out);
  return out;
}
// Where the end of the line's got to: across and up, from the middle, in parts of how wide it is
export function tipOf(what, go) {
  const { at, wide } = pictures(what === 'cake' ? CAKE : HOTDOG);
  const p = at.findLast((q) => q[0] <= go) ?? at[0];
  return [p[1] - 0.5, (0.5 - p[2]) / wide];
}

// what: hotdog or cake; light: only the light of it (it's in the air, and not on somebody). go: how much of it's drawn; k: how much of it there is; hot: how bright
export function fineMaterial(game, what, { light = false } = {}) {
  const { map, when } = pictures(what === 'cake' ? CAKE : HOTDOG);
  const { depth, size, clip } = game.ps1.fineU;
  const m = new THREE.ShaderMaterial({
    uniforms: { map: { value: map }, when: { value: when }, depth, size, clip, go: { value: 1 }, k: { value: 1 }, hot: { value: 1 }, over: { value: 0.07 }, close: { value: 0 } },
    transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: light ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor,
    vertexShader: `varying vec2 vU; varying float vZ;
      void main() {
        vec4 p = vec4(position, 1.);
        #ifdef USE_INSTANCING
          p = instanceMatrix * p;
        #endif
        p = modelViewMatrix * p;
        vU = uv, vZ = -p.z, gl_Position = projectionMatrix * p;
      }`,
    fragmentShader: `uniform sampler2D map, when, depth; uniform vec2 size, clip; uniform float go, k, hot, over, close; varying vec2 vU; varying float vZ;
      void main() {
        // (is anything in front of it? over: m that doesn't count)
        float d = texture2D(depth, gl_FragCoord.xy / size).r;
        float there = clip.x * clip.y / (clip.y - d * (clip.y - clip.x));
        if (vZ > there + over) discard;
        vec4 c = texture2D(map, vU);
        float w = texture2D(when, vU).r * 1.02;
        // (what's behind it comes with the first of it; and the end of it's white hot)
        float drawn = smoothstep(0., .012, go - w) * step(.001, go);
        float ink = max(max(c.r, c.g), c.b);
        c *= mix(clamp(go * 6., 0., 1.) * (1. - smoothstep(.03, .2, ink)), 1., go >= 1. ? 1. : drawn);
        c.rgb *= hot * (1. + 2.5 * step(go, .999) * drawn * (1. - smoothstep(0., .05, go - w)));
        ${light ? 'c.rgb *= smoothstep(.03, .3, ink); c.a = 0.;' : ''}
        // (close: m off the camera it's all there from. Nearer than that, it goes)
        gl_FragColor = c * k * smoothstep(close * .5, close, vZ + .0001);
        #include <colorspace_fragment>
      }`,
  });
  return m;
}
// One of them, on somebody: w m across, and bent round them
export function fineMark(game, what, w, bend = 0.9) {
  const h = w / (what === 'cake' ? 1 : 2);
  const g = new THREE.PlaneGeometry(w, h, 12, 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, -bend * p.getX(i) ** 2);
  const m = new THREE.Mesh(g, fineMaterial(game, what));
  m.layers.set(FINE), (m.frustumCulled = false), (m.userData.shared = true);
  return m;
}

const [RINGS, EACH] = [2, 8]; // (his, Dec 28: it was five rings of twelve, “tone down the number”)
// Rings of cakes, leaning every which way, that close in, come level, and are one tight circle. to: what it goes in
export class CakeRings {
  constructor(game, to, rings = RINGS, each = EACH) {
    Object.assign(this, { game, rings, each, turned: 0 });
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), fineMaterial(game, 'cake', { light: true }), rings * each);
    this.mesh.layers.set(FINE), (this.mesh.frustumCulled = false), (this.mesh.visible = false), (this.mesh.renderOrder = 8);
    to.add(this.mesh);
  }
  // c: the middle of it; r: [how far out they start, and end up]; near: 0 to 1, how far in they've come; size: m, each, at each end; tall: m, how spread out up and down, to begin with; k: how much of it there is
  // turn: how far round it's gone (work it out from the time, so it's the same on every screen)
  update({ c, r: [wide, tight], near, size: [big, small], tall = 1.6, k = 1, hot = 1, turn = 0, over = 0.03, close = 0.9 }) {
    const { mesh, rings, each } = this;
    mesh.visible = k > 0.004;
    if (!mesh.visible) return;
    const u = mesh.material.uniforms;
    (u.k.value = k), (u.hot.value = hot), (u.over.value = over), (u.close.value = close);
    const r = mix(wide, tight, near);
    const level = soft((near - 0.25) / 0.45);
    const one = soft((near - 0.62) / 0.26);
    const s = mix(big, small, near);
    for (let i = 0; i < rings; i++) {
      const lean = (1 - level) * (0.3 + 0.75 * some(i, 1));
      _q.setFromEuler(_e.set(lean * sin(i * 2.4 + turn * 0.4), 0, lean * cos(i * 2.4 + turn * 0.4)));
      // (one circle, at the end of it, that you can make every one of them out in: the rest go into it)
      const y = (i - (rings - 1) / 2) * (tall / Math.max(1, rings - 1)) * (1 - one);
      const go = (i % 2 ? -1 : 1) * turn * (1 - level) + turn * level + i * (0.7 * (1 - one) + ((PI * 2) / each / rings) * one);
      for (let j = 0; j < each; j++) {
        const a = go + (j / each) * PI * 2;
        _n.set(cos(a), 0, sin(a)).applyQuaternion(_q), _u.set(0, 1, 0).applyQuaternion(_q), _x.crossVectors(_u, _n);
        _m.makeBasis(_x, _u, _n).scale(_s.setScalar(s * (i ? 1 - one : 1) * (1 + 0.08 * sin(turn * 3 + j)))).setPosition(_p.copy(c).addScaledVector(_n, r * (1 + 0.14 * (i % 2) * (1 - near))).addScaledVector(_u, y));
        mesh.setMatrixAt(i * each + j, _m);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  hide() {
    this.mesh.visible = false;
  }
  dispose() {
    this.mesh.removeFromParent(), this.mesh.geometry.dispose(), this.mesh.material.dispose(), this.mesh.dispose();
  }
}
const [_p, _s, _n, _u, _x] = [V(), V(), V(), V(), V()];
const [_q, _e, _m] = [new THREE.Quaternion(), new THREE.Euler(), new THREE.Matrix4()];
