// The end of the transformation (the Groom, Dec 28: “specifically highlighting the weapons they used to hold glowing and transforming into their new guns, with the gun name flashing on screen
// stylistically”). Once they've got their armour on, what they were carrying (oldarms.js) comes up between their hands; it heats up till it's white all over, turns on its side, stretches out the
// way the gun goes, and it's the gun; they take hold of it, and there's its name. Everybody does theirs; it's yours the camera's on, and only yours that's named.
// How it goes is Claude's, NOT approved. ceremony.js has it.
import * as THREE from 'three';
import { ARMING, ARMS } from './guns.js';
import { oldArm } from './oldarms.js';
import { handsTo } from './party-view.js';
import { heldArm } from './sidearm.js';

const { sin, cos, exp, PI, max, min, floor } = Math;
const V = (...a) => new THREE.Vector3(...a);
const sat = (x) => max(0, min(1, x));
const s = (a, b, x) => { const u = sat((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const bell = (x) => exp(-x * x);
const rnd = (i) => { const x = sin(i * 34.676 + 78.25) * 27632.813; return x - floor(x); };
const hex = (c) => '#' + c.toString(16).padStart(6, '0');
// s in that it's a gun: the first beat of a bar of the song that's on (levelsong.js: two seconds a bar, and this is six in)
export const REVEAL = 2.05;
const OUT = ARMING - REVEAL - 0.32; // s after that that the name goes

export class Arming {
  constructor(game, figure, who, kit) {
    Object.assign(this, { game, figure, i: kit.id - 1, own: [] });
    const { colours, name, type } = ARMS[this.i];
    (this.fx = colours[4]), (this.colours = colours), (this.name = name), (this.type = type);
    // (in front of their chest)
    this.at = V(0, (kit.slim < 1 ? 0.87 : 1) * 1.2, 0.5);
    const glow = (o) => {
      // (on the very same pixels as what it's over, or bits of that show through)
      const m = new THREE.Mesh(o.geometry, this.keep(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 })));
      game.ps1.patch(m.material), (m.renderOrder = 6);
      return o.add(m), m.material;
    };
    const old = oldArm(who);
    this.old = new THREE.Mesh(old?.geometry ?? new THREE.BoxGeometry(0.1, 0.5, 0.1), this.keep(game.lambert({ map: old?.map ?? null, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: old?.map ?? null })));
    (this.wide = Boolean(old?.wide)), this.old.material.emissive.setScalar(0.8);
    this.hot = glow(this.old);
    this.gun = heldArm(game, this.i), this.keep(this.gun.material);
    this.cool = glow(this.gun);
    for (const o of [this.old, this.gun]) o.traverse((q) => ((q.userData.shared = q.userData.suit = true), (q.frustumCulled = false))), (o.visible = false), figure.root.add(o);
  }
  keep(o) {
    return this.own.push(o), o;
  }
  // u: s since they had it all on. After ceremony.js has stood them there
  pose(u) {
    const { old, gun, at, i } = this;
    (old.visible = u > 0 && u < REVEAL), (gun.visible = u >= REVEAL);
    if (u <= 0) return;
    const a = s(0, 0.5, u), heat = s(0.75, 1.9, u), w = s(1.3, REVEAL, u), v = u - REVEAL;
    if (old.visible) {
      const shake = 0.012 * heat * heat;
      old.position.set(at.x + shake * sin(u * 97), at.y - 0.3 * (1 - a) + 0.02 * sin(u * 4) + shake * sin(u * 131), at.z);
      old.rotation.set(0, (1 - a) * -4 + 0.42 * sin(u * 2.6 + i) * (1 - w), (this.wide ? 0 : -w * PI * 0.5) + 0.06 * sin(u * 3), 'ZYX');
      // (along itself, and thinner: about how long the gun is)
      const long = 1 + w * w * 0.55, k = a * (1.22 - 0.1 * w), thin = 1 - 0.45 * w;
      if (this.wide) old.scale.set(k * long, k * thin, k * thin);
      else old.scale.set(k * thin, k * long, k * thin);
      old.material.emissive.setScalar(0.8 + 0.6 * heat);
      this.hot.color.set(this.fx).lerp(_c.set(0xffffff), s(0.35, 0.85, heat)), (this.hot.opacity = heat * heat);
    }
    // the gun: out of the same light, side on, and it cools; then up across them
    const held = s(0.55, 1.15, v);
    if (gun.visible) {
      const pop = 1 + 0.3 * exp(-9 * v) * cos(v * 24), grow = 0.55 + 0.45 * s(0, 0.12, v);
      gun.position.set(at.x, at.y - 0.05 * held + 0.012 * sin(u * 3), at.z - 0.06 * held);
      gun.rotation.set(0, -PI / 2 + 0.34 * held, 0.3 * held, 'ZYX');
      gun.scale.set(pop, pop, pop * grow);
      gun.material.emissive.setScalar(2.5 + 2.5 * exp(-2.4 * v));
      this.cool.color.set(0xffffff).lerp(_c.set(this.fx), s(0, 0.35, v)), (this.cool.opacity = exp(-3.4 * v));
    }
    // their hands: either side of it, and then round it
    const grip = s(REVEAL + 0.12, REVEAL + 0.5, u);
    const spread = 0.2 + 0.05 * heat + 0.1 * exp(-6 * max(0, v)) * (v > 0);
    for (const [k, o] of _hands.entries()) {
      o.set((k ? 1 : -1) * spread, at.y - 0.13, at.z - 0.08);
      if (grip) gun.updateMatrix(), o.lerp(_v.set(0, k ? -0.09 : -0.14, k ? -0.17 : 0.14).applyMatrix4(gun.matrix), grip);
      _fingers[k].set(k ? -0.5 : 0.5, 0.45, 0.75).lerp(_v.set(k ? -0.6 : 0.3, 0.2, 1), grip);
    }
    handsTo(this.figure, _hands, _fingers, a);
  }
  // The light off it. main: it's yours, so there's more
  light(u, { flare, mote, inside, main }) {
    if (u <= 0) return;
    const { fx } = this;
    const at = inside(u < REVEAL ? this.old : this.gun);
    const heat = s(0.5, REVEAL, u), v = u - REVEAL, flash = bell(v / 0.11);
    const back = at.clone().setZ(at.z - 0.12);
    flare(back, fx, 0.9 + 0.7 * heat, v < 0 ? 0.25 * s(0, 0.4, u) + 0.9 * heat : 0.35 * exp(-1.6 * v));
    flare(at, 0xffffff, 1.7, flash * 1.5), flare(at, fx, 3.6, flash * 1.4), flare(at, 0xfff3d8, 4.4, flash * 2 + (v > 0 ? 0.6 * exp(-3 * v) : 0), 0.05);
    if (!main) return;
    // what's drawn into it, quicker and quicker
    if (v < 0) for (let j = 0; j < 130; j++) {
      const p = (rnd(j) + u * (0.5 + 0.9 * heat)) % 1, r = (1 - p) ** 1.4 * (0.45 + 0.75 * rnd(j + 7)), a = j * 2.39996 + p * 4.5;
      mote(_p.copy(at).add(_v.set(r * cos(a), r * sin(a), 0.25 * r * sin(j))), j % 3 ? fx : 0xffe6a8, 0.0022 + 0.004 * rnd(j + 3), s(0.1, 0.6, u) * p * (0.4 + 0.9 * heat));
    }
    // and what's thrown off it
    else for (let j = 0; j < 190; j++) {
      const k = rnd(j + 5), r = (1 - exp(-3.2 * v)) * (0.3 + 1.3 * k), a = j * 2.39996;
      mote(_p.copy(at).add(_v.set(r * 1.25 * cos(a), r * 0.8 * sin(a) - 0.5 * v * v, 0.5 * r * (rnd(j * 3) - 0.3))), j % 4 ? fx : 0xffffff, 0.0025 + 0.005 * rnd(j), 1 - s(0.1, 0.5 + 0.9 * k, v));
    }
  }
  // In close on it, once ceremony.js has put the camera where it goes. from: where all this is
  close(cam, u, from) {
    const k = s(0, 0.75, u), v = u - REVEAL, tall = cam.aspect < 1;
    const push = v < 0 ? 0.35 * s(0.6, REVEAL, u) : 0.35 - 0.5 * s(0, 0.25, v) + 0.12 * s(0.25, 2, v);
    const side = -0.5 + 0.35 * s(0, REVEAL, u) + 0.5 * s(0, 1.9, max(0, v)) + 0.09 * max(0, v - 0.8);
    const shake = 0.03 * exp(-7 * max(0, v)) * (v > 0);
    const d = (tall ? 2.6 : 2.55) - push;
    const mid = _v.copy(this.at).add(from), eye = _p.set(side + shake * sin(u * 90), 0.1, d).add(mid);
    mid.y -= tall ? 0.06 : 0.03;
    _m.lookAt(eye, mid, cam.up), _q.setFromRotationMatrix(_m);
    cam.position.lerp(eye, k), cam.quaternion.slerp(_q, k);
    cam.updateMatrixWorld(true);
  }
  // Its name, on the screen; and what it all sounds like
  show(u) {
    const was = this.last ?? 0;
    this.last = u;
    const { sound } = this.game;
    const at = (when, ...list) => { if (was < when && u >= when) for (const [n, l, d, r] of list) sound.sfx(n, l * 0.45, d ?? 0, r ?? 1); }; // (under the music)
    at(0.05, ['bell', 0.4, 0, 1.2], ['bell', 0.3, 0.12, 1.8]);
    at(0.9, ['sdRumble', 0.45, 0, 1.7]);
    at(REVEAL - 0.02, ['thunder', 0.9, 0, 1.1], ['clang', 0.8, 0, 0.7], ['ready', 0.6, 0.05, 0.8], ['bell', 0.5, 0.02, 2.2]);
    at(REVEAL + 0.42, ['clang', 0.45, 0, 1.4]);
    const v = u - REVEAL;
    if (v < 0 || v > OUT + 0.3) return void this.el?.remove(), (this.el = null);
    if (!this.el) {
      this.el = Object.assign(document.createElement('canvas'), { className: 'gun-name' });
      this.el.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated;z-index:6';
      document.body.append(this.el);
    }
    this.write(v);
  }
  // Its name; and what sort of gun it is under that, smaller, a moment after (his). As coarse as everything else on the screen
  write(v) {
    const { x: W, y: H } = this.game.ps1.res.value;
    const { el, name, type } = this;
    if (el.width !== W || el.height !== H) (el.width = W), (el.height = H);
    const c = el.getContext('2d');
    c.setTransform(1, 0, 0, 1, 0, 0), c.clearRect(0, 0, W, H);
    const tall = W < H;
    const lines = tall ? name.toUpperCase().split(' ') : [name.toUpperCase()];
    const face = (px) => `700 ${px}px Rajdhani, "Arial Narrow", Arial, sans-serif`;
    c.font = face(100);
    const wide = max(...lines.map((l) => c.measureText(l).width));
    const px = floor(min(H * (tall ? 0.12 : 0.23), (W * 0.86 * 100) / wide));
    (c.textBaseline = 'middle'), (c.textAlign = 'center');
    // (clear of the black bars, top and bottom)
    c.font = face(100);
    const small = floor(min(max(16, px * 0.44), (W * 0.74 * 100) / (c.measureText(type.toUpperCase()).width + 20 * type.length))), long = lines.length * px * 0.82;
    const y0 = H * (tall ? 0.8 : 0.85) - small * 0.75 - long + px * 0.36;
    this.line(c, W, H, face, lines, px, y0, v);
    if (v > 0.32) this.line(c, W, H, face, [type.toUpperCase()], small, y0 + (lines.length - 1) * px * 0.82 + px * 0.46 + small * 0.62, v - 0.32, true);
  }
  // v: s since this bit of it began; under: it's the smaller one
  line(c, W, H, face, lines, px, y0, v, under = false) {
    const { colours, fx } = this;
    c.setTransform(1, 0, 0, 1, 0, 0), (c.globalAlpha = 1), (c.font = face(px));
    // (spaced out, the smaller one)
    const gap = under ? px * 0.2 : 0;
    const from = under ? OUT - 0.32 : OUT;
    const out = sat((v - from) / 0.22);
    // (on and off as it lands, and a stutter or two after)
    const flick = (v > 0.2 && v < 0.5 && floor(v * 30) % 3 === 0) || (v > 0.86 && v < 0.92) || (v > 2.3 && v < 2.36);
    const tear = (under ? 4 : 7) * exp(-5 * v) + (v > 0.5 && v < 0.58 ? 5 : 0) + (v > 0.84 && v < 0.93 ? 4 : 0) + (v > 2.27 && v < 2.38 ? 5 : 0) + out * 26;
    // two lines shot out from the middle, over and under it
    const reach = W * 0.5 * (1 - exp(-9 * v)) * (1 - out);
    const h = px * 0.46;
    if (!under) for (const [y, dir] of [[y0 - h, 1], [y0 + (lines.length - 1) * px * 0.82 + h, -1]]) {
      const g = c.createLinearGradient(W / 2 - reach, 0, W / 2 + reach, 0);
      g.addColorStop(0, hex(fx) + '00'), g.addColorStop(0.5 - 0.2 * dir, hex(fx)), g.addColorStop(0.5, '#ffffff'), g.addColorStop(1, hex(fx) + '00');
      (c.fillStyle = g), c.fillRect(floor(W / 2 - reach), floor(y), floor(2 * reach), max(1, floor(H / 160)));
    }
    let n = 0;
    lines.forEach((line, row) => {
      const total = [...line].reduce((a, ch) => a + c.measureText(ch).width + gap, -gap);
      let x = W / 2 - total / 2;
      const y = y0 + row * px * 0.82;
      for (const ch of line) {
        const w = c.measureText(ch).width, q = sat((v - 0.035 * n++) / 0.14);
        if (q > 0 && ch !== ' ') {
          const k = 1 + 1.9 * (1 - q) ** 2;
          const put = (dx, dy, fill, alpha) => { c.setTransform(k, 0, -0.2 * k, k, floor(x + w / 2 + dx), floor(y + dy)), (c.globalAlpha = alpha * q), (c.fillStyle = fill), c.fillText(ch, 0, 0); };
          c.globalCompositeOperation = 'source-over';
          put(under ? 1 : 2, under ? 1 : 2, '#050310', 0.85 * (1 - out));
          c.globalCompositeOperation = 'lighter';
          put(-tear - 1, 0, hex(fx), 0.8 * (1 - out)), put(tear + 1, 0, hex(colours[3]), 0.7 * (1 - out));
          c.globalCompositeOperation = 'source-over';
          const g = c.createLinearGradient(0, -px * 0.36, 0, px * 0.34);
          g.addColorStop(0, '#ffffff'), g.addColorStop(0.49, under ? '#ffffff' : hex(colours[2])), g.addColorStop(under ? 0.62 : 0.5, hex(fx)), g.addColorStop(1, '#ffffff');
          if (!flick) put(0, 0, v < 0.09 + 0.035 * n ? '#ffffff' : g, 1 - out);
        }
        x += w + gap;
      }
    });
    c.setTransform(1, 0, 0, 1, 0, 0), (c.globalAlpha = 1);
    // a gleam along it
    const gleam = ((v > 2 ? v - 1.95 : v) - 0.62) / 0.45;
    if (!under && gleam > 0 && gleam < 1) {
      c.globalCompositeOperation = 'source-atop';
      const x = W * (-0.1 + 1.2 * gleam);
      (c.fillStyle = '#ffffffcc'), c.beginPath(), c.moveTo(x, 0), c.lineTo(x + W * 0.05, 0), c.lineTo(x - W * 0.03, H), c.lineTo(x - W * 0.08, H), c.fill();
      c.globalCompositeOperation = 'source-over';
    }
    // torn across, in strips
    if (tear > 1.5) for (let k = 0; k < 7; k++) {
      const y = floor(y0 - h + ((lines.length * px * 0.9 + 2) * k) / 7), tall = floor((lines.length * px * 0.9) / 7) + 1;
      const dx = floor((rnd(k + floor(v * 30) * 7) - 0.5) * tear * 3);
      if (!dx || y < 0) continue;
      const strip = c.getImageData(0, y, W, tall);
      c.clearRect(0, y, W, tall), c.putImageData(strip, dx, y);
    }
  }
  dispose() {
    this.el?.remove(), (this.el = null);
    for (const o of [this.old, this.gun]) o.removeFromParent();
    for (const o of this.own) o.dispose();
  }
}
const [_v, _p] = [V(), V()];
const _hands = [V(), V()], _fingers = [V(), V()];
const [_m, _q, _c] = [new THREE.Matrix4(), new THREE.Quaternion(), new THREE.Color()];
