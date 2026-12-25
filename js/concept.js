import * as THREE from 'three';
import { BRIDE as K, GLASS, UP, WARD } from './level2.js';
import { picture } from './lab.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const [X0, X1] = [WARD.x[0][0], WARD.x[1][1]];
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
export const C = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('concept') : null;
const cyl = (r0, r1, h, n = 12, open = false) => new THREE.CylinderGeometry(r0, r1, h, n, 1, open);
const PINKS = ['#e88aa4', '#f0b8c6', '#f4efe6', '#d9536f'];
const POSTS = []; for (let z = K.z1 - 5; z > K.z0 + 2; z -= 8.2) POSTS.push(z);
const CU = ['#c8743a', '#b5622e', '#d98a4c', '#a5562a'];
const SIDES = [[X0, 1], [X1, -1]];
const cx = GLASS, cy = UP + 6.2, cz = K.z0 + 0.1;
// a curved run of something, as a string of bars
const path = (b, pts, r, col) => { for (let i = 0; i < pts.length - 1; i++) b.bar(pts[i], pts[i + 1], r, typeof col === 'function' ? col(i) : col); };
const arch = (z, y0, y1, n = 22, inset = 0.5) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (i / n); return V(cx - (14.1 - inset) * Math.cos(a), y0 + (y1 - y0) * Math.sin(a) ** 0.75, z); });
const sign = (ch, w, h, x, y, z, turn, draw, W = 256, H = 128) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: picture(W, H, draw), side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.y = turn; ch.root.add(m); return m; };
const text = (g, s, x, y, size, col, font = 'Rajdhani, sans-serif') => { g.font = `700 ${size}px ${font}`; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const flowersRound = (b, R, r, n, z, a0 = 0, a1 = Math.PI * 2) => { for (let k = 0; k < n; k++) { const a = a0 + ((a1 - a0) * k) / n; b.add(new THREE.OctahedronGeometry(0.13 + 0.15 * rnd(), 0).translate(cx + (R + (rnd() - 0.5) * r) * Math.cos(a), cy + (R + (rnd() - 0.5) * r) * Math.sin(a), z + rnd() * 0.3), k % 6 === 5 ? '#4d6a35' : PINKS[k % 4]); } };

// --- A: copper ---
function copper(ch, b, lit, T) {
  // columns: a stack of copper plates with insulation between, bolted down, and hoses for the water
  for (const [x, s] of SIDES) for (const z of POSTS) {
    b.box(x, x + s * 0.5, UP, K.top, z - 0.35, z + 0.35, '#3c3436');
    for (let k = 0; k < 15; k++) b.add(cyl(0.62, 0.62, 0.3, 14).translate(x + s * 0.12, UP + 0.75 + k * 0.4, z), CU[k % 4]).add(cyl(0.55, 0.55, 0.1, 14).translate(x + s * 0.12, UP + 0.95 + k * 0.4, z), '#2a2224');
    b.add(cyl(0.8, 0.8, 0.5, 14).translate(x + s * 0.12, UP + 0.25, z), '#6e6a70').add(cyl(0.85, 0.7, 0.35, 14).translate(x + s * 0.12, UP + 6.75, z), '#8a868e');
    for (const e of [-1, 1]) path(b, [V(x + s * 0.2, UP + 0.3, z + e * 0.85), V(x + s * 0.35, UP + 1.5, z + e * 0.8), V(x + s * 0.2, UP + 6.2, z + e * 0.75), V(x + s * 0.2, UP + 6.9, z + e * 0.4)], 0.07, e > 0 ? '#8c2430' : '#2d4a78');
    T.bow(x + s * 0.8, UP + 4.1, z, 0.75, (s * Math.PI) / 2);
    lit.add(new THREE.OctahedronGeometry(0.17, 0).translate(x + s * 0.95, UP + 2.7, z), '#ffd9a0');
  }
  // the vault: copper busbars, three at a time, from one column over to the other
  for (const z of POSTS) for (const d of [-0.34, 0, 0.34]) path(b, arch(z + d, UP + 6.9, UP + 10.6), 0.13, (i) => (i % 6 === 3 ? '#e9e2d4' : CU[(i + (d > 0 ? 1 : 0)) % 4]));
  for (const y of [UP + 9.4]) for (const x of [6.4, 20.6]) b.box(x - 0.16, x + 0.16, y, y + 0.1, K.z0, K.z1, CU[1]).box(x - 0.16, x + 0.16, y + 0.2, y + 0.3, K.z0, K.z1, CU[0]);
  // between them: the magnets' power supplies, grey cabinets behind drapes, meters lit up
  for (const [x, s] of SIDES) for (let n = 0; n < POSTS.length - 1; n++) {
    const z = POSTS[n] - 4.1;
    for (let k = 0; k < 10; k++) b.add(new THREE.PlaneGeometry(0.72, 1.5 + 0.5 * Math.sin((k / 9) * Math.PI)).rotateY((s * Math.PI) / 2).translate(x + s * 0.1, UP + 6.2 - 0.6 * Math.sin((k / 9) * Math.PI), z + 3.0 - k * 0.67), k % 2 ? '#7a1a28' : '#93232f');
    for (const e of [-1, 0, 1]) { b.add(new THREE.TorusGeometry(0.42, 0.06, 5, 16).rotateY(Math.PI / 2).translate(x + s * 0.12, UP + 4.0, z + e * 1.5), '#b98a3a'); lit.add(new THREE.CircleGeometry(0.38, 16).rotateY((s * Math.PI) / 2).translate(x + s * 0.13, UP + 4.0, z + e * 1.5), '#ffe9b8'); b.bar(V(x + s * 0.17, UP + 4, z + e * 1.5), V(x + s * 0.17, UP + 4.28, z + e * 1.5 + 0.12), 0.02, '#a3202c'); }
  }
  // organ: the cooling water, up and down in pairs, each with a wheel and a gauge
  for (const s of [-1, 1]) for (let k = 0; k < 8; k++) {
    const [x, h] = [cx + s * (5.2 + k * 0.98), 8.4 - Math.abs(k - 2) * 0.75];
    b.add(cyl(0.36, 0.36, h, 10).translate(x, UP + 1 + h / 2, cz + 0.4), ['#c8743a', '#b98a3a', '#c8743a', '#8f9a9e'][k % 4]);
    for (const y of [1.2, h * 0.5 + 1, h + 0.8]) b.add(cyl(0.46, 0.46, 0.18, 10).translate(x, UP + y, cz + 0.4), '#7a6a4a');
    b.add(new THREE.TorusGeometry(0.34, 0.05, 5, 12).translate(x, UP + 2.4, cz + 0.95), '#a3202c').bar(V(x - 0.3, UP + 2.4, cz + 0.95), V(x + 0.3, UP + 2.4, cz + 0.95), 0.03, '#a3202c').bar(V(x, UP + 2.1, cz + 0.95), V(x, UP + 2.7, cz + 0.95), 0.03, '#a3202c');
    lit.add(new THREE.CircleGeometry(0.17, 10).translate(x, UP + 3.4, cz + 0.79), '#fff0c8');
  }
  // chandeliers: a coil on a crane hook, with candles round it
  for (const z of [-245.4, -253.6, -261.8]) for (const x of [6.4, 20.6]) {
    b.bar(V(x, K.top, z), V(x, UP + 7.4, z), 0.04, '#39363c').add(new THREE.TorusGeometry(0.22, 0.06, 5, 10, 4.4).translate(x, UP + 7.2, z), '#e0b030');
    for (let q = 0; q < 5; q++) b.add(new THREE.TorusGeometry(1.25 - q * 0.02, 0.085, 6, 22).rotateX(Math.PI / 2).translate(x, UP + 5.9 + q * 0.17, z), CU[q % 4]);
    for (let k = 0; k < 4; k++) { const a = k * 1.571; b.bar(V(x, UP + 7, z), V(x + 1.2 * Math.cos(a), UP + 6.6, z + 1.2 * Math.sin(a)), 0.025, '#39363c'); }
    for (let k = 0; k < 12; k++) { const a = k * 0.524; b.add(cyl(0.06, 0.06, 0.26, 6).translate(x + 1.25 * Math.cos(a), UP + 6.85, z + 1.25 * Math.sin(a)), '#f4efe6'); lit.add(new THREE.ConeGeometry(0.06, 0.22, 5).translate(x + 1.25 * Math.cos(a), UP + 7.08, z + 1.25 * Math.sin(a)), '#ffdc9a'); }
  }
}
function copperRose(w, wl, T) {
  // a plate out of the magnet, as big as a house: every hole's for water, and he's put coloured glass in them
  w.add(new THREE.TorusGeometry(4.35, 0.42, 8, 36).translate(cx, cy, cz + 0.1), '#7a767e');
  for (let k = 0; k < 24; k++) { const a = (k / 24) * 6.283; w.add(cyl(0.17, 0.17, 0.3, 6).rotateX(Math.PI / 2).translate(cx + 4.35 * Math.cos(a), cy + 4.35 * Math.sin(a), cz + 0.55), '#c9c4cc'); }
  w.add(new THREE.CircleGeometry(4.1, 48).translate(cx, cy, cz + 0.02), '#a5562a');
  const G = ['#ff5a78', '#ffb040', '#c04ad0', '#ffe08a', '#5ac8e8'];
  [[3.6, 34, 0.2, 0.36], [2.98, 28, 0.17, 0.32], [2.4, 24, 0.15, 0.28], [1.88, 18, 0.14, 0.24]].forEach(([R, n, rw, rl], q) => { for (let k = 0; k < n; k++) { const a = ((k + (q % 2) * 0.5) / n) * 6.283; wl.add(new THREE.CircleGeometry(1, 8).scale(rl, rw, 1).rotateZ(a).translate(cx + R * Math.cos(a), cy + R * Math.sin(a), cz + 0.08), G[(k + q * 2) % 5]); } });
  w.add(new THREE.BoxGeometry(3, 0.09, 0.06).translate(cx + 2.7, cy, cz + 0.1), '#2a2224');
  w.add(new THREE.TorusGeometry(1.35, 0.2, 6, 26).translate(cx, cy, cz + 0.12), '#d98a4c');
  wl.add(new THREE.CircleGeometry(1.25, 24).translate(cx, cy, cz + 0.06), '#7a1a30').add(T.heart(1).translate(cx, cy, cz + 0.12), '#ffdf9a');
}

// --- B: cold ---
function cold(ch, b, lit, T) {
  const ST = ['#dfe7ea', '#cdd8dd', '#eef3f5'];
  // columns: cryostats, tall and white, domed, frosted, and a ribbon round each
  for (const [x, s] of SIDES) for (const z of POSTS) {
    b.box(x, x + s * 0.5, UP, K.top, z - 0.35, z + 0.35, '#8fa0a8');
    b.add(cyl(0.74, 0.74, 5.2, 16).translate(x + s * 0.1, UP + 3, z), '#e6edf0').add(new THREE.SphereGeometry(0.74, 16, 6, 0, 6.3, 0, 1.57).translate(x + s * 0.1, UP + 5.6, z), '#f4f8fa').add(cyl(0.85, 0.85, 0.35, 16).translate(x + s * 0.1, UP + 0.2, z), '#93a4ac');
    for (const y of [1.2, 3, 4.8]) b.add(cyl(0.79, 0.79, 0.12, 16).translate(x + s * 0.1, UP + y, z), '#a9bac2');
    b.add(cyl(0.12, 0.12, 5, 8).translate(x + s * 0.1, UP + 8.6, z), '#cdd8dd');
    b.add(cyl(0.77, 0.77, 0.3, 16).translate(x + s * 0.1, UP + 3.9, z), '#e88aa4'); T.bow(x + s * 0.95, UP + 3.9, z, 0.8, (s * Math.PI) / 2, '#e88aa4');
    lit.add(new THREE.CircleGeometry(0.16, 10).rotateY((s * Math.PI) / 2).translate(x + s * 0.86, UP + 2.1, z), '#7ae8ff');
    for (let k = 0; k < 7; k++) b.add(new THREE.ConeGeometry(0.05, 0.3 + 0.35 * rnd(), 5).rotateX(Math.PI).translate(x + s * (0.1 + 0.7 * Math.cos(k * 0.5 - 1.5)), UP + 4.55, z + 0.76 * Math.sin(k * 0.5 - 1.5)), '#dff6ff');
  }
  // the vault: helium lines in silver bellows, dripping icicles; and white cloth between
  for (const z of POSTS) {
    const p = arch(z, UP + 7.6, UP + 10.4, 34);
    p.slice(0, -1).forEach((q, i) => { const n = p[i + 1]; const d = n.clone().sub(q); b.add(cyl(i % 2 ? 0.3 : 0.24, i % 2 ? 0.24 : 0.3, d.length(), 9).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())).translate((q.x + n.x) / 2, (q.y + n.y) / 2, z), i % 2 ? '#c4ced4' : '#eef3f5'); if (rnd() < 0.8) b.add(new THREE.ConeGeometry(0.06, 0.3 + 0.7 * rnd(), 5).rotateX(Math.PI).translate(q.x, q.y - 0.5, z + (rnd() - 0.5) * 0.3), '#dff6ff'); });
  }
  // (four big swags of cloth, from the middle of the roof out to the walls: strips, joined up)
  for (let n = 0; n < POSTS.length - 1; n++) for (const s of [-1, 1]) {
    const N = 14; const at = (t) => [cx + s * (0.3 + t * 13.2), UP + 10.3 - 2.6 * t - 1.5 * Math.sin(t * Math.PI)];
    const [z0, z1] = [POSTS[n] - 1.2, POSTS[n] - 7.0];
    for (let i = 0; i < N; i++) for (let q = 0; q < 4; q++) {
      const [[xa, ya], [xb, yb]] = [at(i / N), at((i + 1) / N)]; const [za, zb] = [z0 + ((z1 - z0) * q) / 4, z0 + ((z1 - z0) * (q + 1)) / 4]; const [da, db] = [0.35 * Math.sin((q / 4) * Math.PI), 0.35 * Math.sin(((q + 1) / 4) * Math.PI)];
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([xa, ya - da, za, xb, yb - da, za, xb, yb - db, zb, xa, ya - da, za, xb, yb - db, zb, xa, ya - db, zb], 3)); b.add(g, ['#cfdbe2', '#e4ecf0', '#dbe5ea', '#c6d4dc'][(q + i) % 4]);
    }
  }
  // chandeliers: what's inside a dilution fridge. Everybody calls them that anyway
  for (const z of [-245.4, -253.6, -261.8]) for (const x of [6.4, 20.6]) {
    const G = ['#e8c25a', '#d8a83e', '#f4d884'];
    b.bar(V(x, K.top, z), V(x, UP + 8, z), 0.08, '#cdd8dd');
    [[1.25, 8], [1.12, 7.2], [0.96, 6.45], [0.76, 5.8], [0.52, 5.25]].forEach(([r, y], q, all) => {
      b.add(cyl(r, r, 0.1, 18).translate(x, UP + y, z), G[q % 3]);
      const next = all[q + 1]; if (next) for (let k = 0; k < 9; k++) { const a = k * 0.698 + q; const rr = next[0] * 0.85; b.bar(V(x + rr * Math.cos(a), UP + y, z + rr * Math.sin(a)), V(x + rr * Math.cos(a), UP + next[1], z + rr * Math.sin(a)), k % 3 ? 0.022 : 0.045, k % 3 ? '#c8743a' : '#e8c25a'); }
      for (let k = 0; k < 8; k++) { const a = k * 0.785 + q * 0.4; lit.add(new THREE.OctahedronGeometry(0.06, 0).translate(x + r * Math.cos(a), UP + y - 0.1, z + r * Math.sin(a)), '#d8f6ff'); }
    });
    b.add(cyl(0.22, 0.2, 0.8, 10).translate(x, UP + 4.8, z), '#e8c25a'); lit.add(new THREE.OctahedronGeometry(0.13, 0).translate(x, UP + 4.3, z), '#8aeaff');
  }
  // the walls between: portholes with blue light behind, as in a vacuum chamber
  for (const [x, s] of SIDES) for (let n = 0; n < POSTS.length - 1; n++) for (const e of [-1, 0, 1]) {
    const z = POSTS[n] - 4.1 + e * 2;
    b.add(new THREE.TorusGeometry(e ? 0.62 : 0.85, 0.12, 6, 20).rotateY(Math.PI / 2).translate(x + s * 0.06, UP + 4.2, z), '#aebcc4');
    lit.add(new THREE.CircleGeometry(e ? 0.56 : 0.78, 20).rotateY((s * Math.PI) / 2).translate(x + s * 0.05, UP + 4.2, z), e ? '#4ab8e0' : '#f08ab0');
    for (let k = 0; k < 10; k++) b.add(cyl(0.05, 0.05, 0.1, 5).rotateZ(Math.PI / 2).translate(x + s * 0.18, UP + 4.2 + (e ? 0.62 : 0.85) * Math.sin(k * 0.628), z + (e ? 0.62 : 0.85) * Math.cos(k * 0.628)), '#6a7a82');
  }
  // organ: gas bottles, by height, with their caps on
  for (const s of [-1, 1]) for (let k = 0; k < 9; k++) {
    const [x, h] = [cx + s * (5.4 + k * 0.92), 7.4 - Math.abs(k - 2) * 0.6];
    b.add(cyl(0.38, 0.38, h, 12).translate(x, UP + 0.6 + h / 2, cz + 0.45), ST[k % 3]).add(new THREE.SphereGeometry(0.38, 12, 5, 0, 6.3, 0, 1.57).translate(x, UP + 0.6 + h, cz + 0.45), ['#e88aa4', '#7ac0d8', '#e8c25a'][k % 3]).add(cyl(0.1, 0.12, 0.35, 8).translate(x, UP + 1.1 + h, cz + 0.45), '#b98a3a').add(cyl(0.4, 0.4, 0.28, 12).translate(x, UP + 1.8, cz + 0.45), ['#e88aa4', '#7ac0d8', '#e8c25a'][k % 3]);
  }
  // cold air, along the floor
  const fog = new THREE.MeshBasicMaterial({ map: ch.lab.puff, color: 0xcfe8f4, transparent: true, opacity: 0.2, depthWrite: false });
  for (let k = 0; k < 70; k++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(4 + 3 * rnd(), 1.3 + 0.6 * rnd()), fog); const e = k % 2 ? 1 : -1; m.position.set(cx + e * (3 + 10.5 * Math.sqrt(rnd())), UP + 0.35, K.z1 - 3 - rnd() * 44); ch.root.add(m); }
}
function coldRose(w, wl, T) {
  // the end of the big magnet: white, and round, and you can see right down the middle of it
  w.add(new THREE.CircleGeometry(4.7, 48).translate(cx, cy, cz + 0.02), '#e6edf0').add(new THREE.TorusGeometry(4.55, 0.36, 8, 40).translate(cx, cy, cz + 0.15), '#f6fafb').add(new THREE.TorusGeometry(2.5, 0.42, 8, 32).translate(cx, cy, cz + 0.3), '#f6fafb');
  for (let k = 0; k < 16; k++) { const a = (k / 16) * 6.283; w.add(cyl(0.24, 0.24, 0.24, 8).rotateX(Math.PI / 2).translate(cx + 3.85 * Math.cos(a), cy + 3.85 * Math.sin(a), cz + 0.16), '#93a4ac'); wl.add(new THREE.CircleGeometry(0.15, 10).translate(cx + 3.3 * Math.cos(a + 0.196), cy + 3.3 * Math.sin(a + 0.196), cz + 0.08), k % 2 ? '#f08ab0' : '#6ad8f4'); }
  ['#1a4a78', '#2a78b0', '#4ab8e0', '#a8ecff', '#ffffff'].forEach((c, q) => wl.add(new THREE.RingGeometry(q === 4 ? 0 : 2.2 - (q + 1) * 0.42, 2.2 - q * 0.42, 32).translate(cx, cy, cz + 0.06 + q * 0.01), c));
  wl.add(T.heart(0.95).translate(cx, cy, cz + 0.16), '#f0608c');
  flowersRound(w, 4.95, 0.5, 130, cz + 0.4);
}

// --- C: voltage ---
function volts(ch, b, lit, T) {
  const CER = ['#7a3a22', '#8f4a2c'];
  // columns: insulators, brown and ribbed, with a polished ball on top
  for (const [x, s] of SIDES) for (const z of POSTS) {
    b.box(x, x + s * 0.5, UP, K.top, z - 0.35, z + 0.35, '#26242c').add(cyl(0.7, 0.85, 0.7, 12).translate(x + s * 0.12, UP + 0.35, z), '#4a4852');
    for (let k = 0; k < 12; k++) b.add(cyl(0.38, 0.72, 0.24, 14).translate(x + s * 0.12, UP + 0.95 + k * 0.42, z), CER[k % 2]).add(cyl(0.38, 0.38, 0.2, 10).translate(x + s * 0.12, UP + 1.15 + k * 0.42, z), '#5a2a1a');
    b.add(new THREE.SphereGeometry(0.75, 14, 9).translate(x + s * 0.2, UP + 6.7, z), '#b8bcc8').add(cyl(0.77, 0.77, 0.16, 14).translate(x + s * 0.2, UP + 6.7, z), '#a3202c');
    T.bow(x + s * 1.0, UP + 6.6, z, 0.6, (s * Math.PI) / 2);
  }
  // the banks: capacitors on racks between them, floor to over your head, each with a light on
  const FAIRY = ['#ff4a6a', '#ffd060', '#6affa0', '#ff8ac8'];
  for (const [x, s] of SIDES) for (let n = 0; n < POSTS.length - 1; n++) {
    const z0 = POSTS[n] - 1.2;
    for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) {
      const [y, z] = [UP + 3.15 + r * 1.2, z0 - k * 0.95];
      b.box(x, x + s * 0.34, y, y + 0.8, z - 0.38, z + 0.38, r % 2 ? '#5a6a78' : '#4c5a68');
      for (const e of [-0.18, 0.18]) b.add(cyl(0.05, 0.08, 0.26, 7).translate(x + s * 0.17, y + 0.92, z + e), '#d8cfc0');
      lit.add(new THREE.OctahedronGeometry(0.055, 0).translate(x + s * 0.38, y + 0.6, z), FAIRY[(k + r) % 4]);
      if ((k + r + n) % 5 === 0) lit.add(T.heart(0.17).rotateY((s * Math.PI) / 2).translate(x + s * 0.36, y + 0.3, z), '#ff4a6a');
    }
    for (let r = 0; r < 4; r++) b.box(x, x + s * 0.4, UP + 3.02 + r * 1.2, UP + 3.12 + r * 1.2, z0 - 6.2, z0 + 0.5, '#e0b030');
  }
  // the vault: power cables as thick as your leg, and bulbs all the way along
  for (const z of POSTS) for (let q = 0; q < 4; q++) { const p = arch(z + (q - 1.5) * 0.3, UP + 7.4, UP + 10.7 - 0.25 * q, 24); path(b, p, 0.14, q === 1 ? '#7a1a28' : '#1c1a22'); if (q === 0) p.forEach((o, i) => lit.add(new THREE.OctahedronGeometry(0.09, 0).translate(o.x, o.y - 0.32, z), FAIRY[i % 4])); }
  for (const z of [-243.3, -249, -255.5, -262]) for (const e of [-1, 1]) { const at = (t) => V(cx + e * (0.5 + 13 * t), UP + 7.6 - 1.6 * Math.sin(t * Math.PI), z); for (let k = 0; k < 16; k++) { b.bar(at(k / 16), at((k + 1) / 16), 0.03, '#1c1a22'); lit.add(new THREE.OctahedronGeometry(0.1, 0).translate(at(k / 16).x, at(k / 16).y - 0.14, z), FAIRY[k % 4]); } }
  // organ: old oscilloscopes and tellies stacked up, all of them on her heartbeat
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) for (let r = 0; r < 4 - (k > 2 ? 1 : 0); r++) {
    const [x, y] = [cx + s * (6.1 + k * 1.95), UP + 0.95 + r * 1.62];
    b.box(x - 0.9, x + 0.9, y - 0.72, y + 0.72, cz, cz + 0.9, ['#8a8878', '#6a6e78', '#9a9484'][(k + r) % 3]);
    sign(ch, 1.25, 1.0, x - 0.18, y, cz + 0.92, 0, (g, w, h) => { const c = (k * 3 + r) % 4; g.fillStyle = c === 3 ? '#2a0814' : '#061a10'; g.fillRect(0, 0, w, h); g.strokeStyle = c === 3 ? '#5a1a30' : '#0e3a22'; for (let q = 1; q < 6; q++) { g.beginPath(), g.moveTo((q * w) / 6, 0), g.lineTo((q * w) / 6, h), g.moveTo(0, (q * h) / 6), g.lineTo(w, (q * h) / 6), g.stroke(); } g.strokeStyle = c === 3 ? '#ff5a88' : '#5affa0'; g.lineWidth = 5; g.beginPath(); if (c === 3) for (let t = 0; t <= 6.3; t += 0.1) g.lineTo(w / 2 + 3.2 * 1 * 16 * Math.sin(t) ** 3 * 0.8, h / 2 - 2.6 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.9); else for (let q = 0; q <= w; q += 2) { const u = ((q / w) * 2 + r * 0.3) % 1; g.lineTo(q, h / 2 - (u > 0.4 && u < 0.46 ? 44 : u > 0.46 && u < 0.52 ? -26 : 5 * Math.sin(q * 0.1))); } g.stroke(); }, 128, 104);
    for (const e of [-0.3, 0, 0.3]) b.add(cyl(0.08, 0.08, 0.08, 8).rotateX(Math.PI / 2).translate(x + 0.68, y + e, cz + 0.94), '#24222a');
  }
  // chandeliers: field coils with a spark across the middle of them
  for (const z of [-245.4, -253.6, -261.8]) for (const x of [6.4, 20.6]) {
    b.bar(V(x, K.top, z), V(x, UP + 7, z), 0.05, '#1c1a22');
    for (const [r, y] of [[1.1, 7], [1.1, 5.9]]) b.add(new THREE.TorusGeometry(r, 0.16, 7, 22).rotateX(Math.PI / 2).translate(x, UP + y, z), '#b5622e').add(new THREE.TorusGeometry(r, 0.18, 4, 22).rotateX(Math.PI / 2).translate(x, UP + y, z), '#a3202c');
    for (let k = 0; k < 5; k++) { let p = V(x + 1.05 * Math.cos(k * 1.26), UP + 6.95, z + 1.05 * Math.sin(k * 1.26)); for (let q = 1; q < 6; q++) { const o = V(x + 1.05 * Math.cos(k * 1.26 + 0.3 * q) + (rnd() - 0.5) * 0.35, UP + 6.95 - q * 0.21, z + 1.05 * Math.sin(k * 1.26 + 0.3 * q) + (rnd() - 0.5) * 0.35); lit.bar(p, o, 0.028, q % 2 ? '#f0b0ff' : '#c86aff'); p = o; } }
  }
  // the floor: hazard tape up the aisle, and the line you don't take a watch across
  for (const e of [-1, 1]) for (let k = 0; k < 90; k++) b.add(new THREE.PlaneGeometry(0.3, 0.44).rotateX(-Math.PI / 2).translate(cx + e * 1.55, UP + 0.035, K.z1 - 1 - k * 0.44), k % 2 ? '#1c1a22' : '#e0b030');
  for (let k = 0; k < 60; k++) { const a = (k / 60) * 6.283; if (k % 2) b.add(new THREE.PlaneGeometry(0.16, 0.62).rotateX(-Math.PI / 2).rotateY(-a).translate(K.home.x + 7 * Math.cos(a), UP + 0.04, K.home.z + 7 * Math.sin(a)), '#d8283a'); }
  for (const s of [-1, 1]) { b.bar(V(cx + s * 5.6, K.top, -266), V(cx + s * 5.6, UP + 9, -266), 0.03, '#1c1a22'); sign(ch, 3.4, 1.9, cx + s * 5.6, UP + 8, -266, 0, (g, w, h) => { g.fillStyle = s < 0 ? '#e0b030' : '#a3202c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1c1a22'; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16); text(g, s < 0 ? 'STRONG' : 'DANGER', w / 2, 42, 52, s < 0 ? '#1c1a22' : '#fff'); text(g, s < 0 ? 'ATTRACTION' : 'JUST MARRIED', w / 2, 92, s < 0 ? 40 : 36, s < 0 ? '#1c1a22' : '#fff'); }); }
}
function voltsRose(w, wl, T) {
  // the pulsed one: a coil in a steel cage, and it's never quite off
  w.add(new THREE.CircleGeometry(4.6, 40).translate(cx, cy, cz + 0.01), '#1a1822').add(new THREE.TorusGeometry(4.5, 0.4, 6, 12).translate(cx, cy, cz + 0.15), '#e0b030');
  for (let q = 0; q < 7; q++) w.add(new THREE.TorusGeometry(1.75 + q * 0.27, 0.11, 6, 34).translate(cx, cy, cz + 0.2 + 0.03 * (q % 2)), CU[q % 4]);
  for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283 + 0.52; w.bar(V(cx + 1.7 * Math.cos(a), cy + 1.7 * Math.sin(a), cz + 0.35), V(cx + 4.4 * Math.cos(a), cy + 4.4 * Math.sin(a), cz + 0.35), 0.17, '#5a5862'); w.add(new THREE.SphereGeometry(0.34, 9, 6).translate(cx + 4.4 * Math.cos(a), cy + 4.4 * Math.sin(a), cz + 0.5), '#c8ccd8'); }
  wl.add(new THREE.CircleGeometry(1.62, 28).translate(cx, cy, cz + 0.1), '#5a1a90').add(new THREE.CircleGeometry(1.2, 28).translate(cx, cy, cz + 0.12), '#c040e0').add(T.heart(1).translate(cx, cy, cz + 0.16), '#ffe0ff');
  for (let k = 0; k < 11; k++) { const a = k * 0.571; let p = V(cx + 1.2 * Math.cos(a), cy + 1.2 * Math.sin(a), cz + 0.6); for (let q = 1; q < 9; q++) { const r = 1.2 + q * 0.42; const c = a + (rnd() - 0.5) * 0.34; const o = V(cx + r * Math.cos(c), cy + r * Math.sin(c), cz + 0.6 + 0.2 * rnd()); wl.bar(p, o, 0.045 - q * 0.003, q % 3 ? '#e89aff' : '#ffffff'); p = o; } }
}
export const dress = (ch, b, lit, T) => ({ a: copper, b: cold, c: volts })[C](ch, b, lit, T);
export const rose = (w, wl, T) => ({ a: copperRose, b: coldRose, c: voltsRose })[C](w, wl, T);
export const wallOf = (name) => name;
export function relight(L) {
  const set = ([l, c, p]) => (l.color.set(c), (l.intensity *= p));
  const P = { a: [['#ffb870', 1.5], ['#ffb870', 1.5], ['#ffa060', 1.4], ['#ff8a50', 1.7], ['#ffd0a0', 1]], b: [['#d8f0ff', 1.15], ['#d8f0ff', 1.15], ['#ffd8e8', 1.4], ['#7ad0ff', 1.8], ['#e8f4ff', 1.2]], c: [['#ff7ab0', 1.1], ['#ffb060', 1.0], ['#c070ff', 1.3], ['#c050ff', 2.0], ['#ff9ad0', 1.1]] }[C];
  P.forEach(([c, p], n) => set([L[n], c, p]));
}
