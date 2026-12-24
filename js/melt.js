// The bars on the chemistry lab's door, and the concoction eating through them (chemlab.js; the Groom, Dec 25: “the melting animation is
// very bad. Make it more steaming and bubbling”). It splats on the middle of one; the steel glows, blisters and boils, sags like candle
// wax and runs down the door in strings; the bow drops off; steam pours up over all of it; and it ends up in a puddle that never
// stops bubbling, bigger with every bar.

import * as THREE from 'three';
import { CHEM, UP } from './level2.js';
import { barY } from './chem.js';
import { Bits } from './office.js';

const LONG = 1.95; // m, half a bar
const [BUBBLES, DROPS, PUFFS, BLOBS] = [56, 34, 34, 22];
const noise = (n) => {
  const s = Math.sin(n * 127.1 + 3.7) * 43758.5453;
  return s - Math.floor(s);
};
const clamp = (v) => Math.max(0, Math.min(1, v));
const _m = new THREE.Matrix4();
const STEEL = new THREE.Color('#5a656b');
const LIME = new THREE.Color('#c8ff4a');
const WHITE = new THREE.Color('#fbffd8');
const _c = new THREE.Color();

export class Melt {
  constructor(room) {
    this.game = room.game;
    this.root = new THREE.Group();
    this.root.position.set(CHEM.door, 0, CHEM.z0 + 0.14);
    room.root.add(this.root);
    this.heat = 0;
    this.on = null; // { n, t }: which one's going, and since when
    this.bars = Array.from({ length: CHEM.need }, (_, n) => this.bar(n, room.paint));
    const goo = (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, ...(opacity < 1 ? { transparent: true, opacity, depthWrite: false } : {}) });
    const many = (geo, mat, n) => {
      const m = new THREE.InstancedMesh(geo, mat, n);
      m.frustumCulled = false;
      m.count = 0;
      this.root.add(m);
      return m;
    };
    this.bubbles = many(new THREE.IcosahedronGeometry(1, 1), goo(0xb9ff4e), BUBBLES);
    this.shine = many(new THREE.IcosahedronGeometry(0.28, 0), goo(0xffffff), BUBBLES);
    this.drops = many(new THREE.IcosahedronGeometry(1, 0).scale(1, 1.9, 1), goo(0x9dff3a), DROPS);
    this.blobs = many(new THREE.IcosahedronGeometry(1, 0), goo(0x9dff3a), BLOBS);
    // the puddle: a ragged round of it, brighter in the middle
    const ragged = (r) => {
      const s = new THREE.Shape();
      for (let k = 0; k <= 26; k++) {
        const a = (k / 26) * Math.PI * 2;
        const q = r * (0.8 + 0.28 * noise((k % 26) + r * 7));
        s[k ? 'lineTo' : 'moveTo'](Math.cos(a) * q * 1.55, Math.sin(a) * q);
      }
      return new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2);
    };
    this.puddle = new THREE.Group();
    [[1, 0x5f9e1c, 0.035], [0.72, 0x8fe02e, 0.05], [0.36, 0xc9ff62, 0.065]].forEach(([r, color, y]) => {
      const m = new THREE.Mesh(ragged(r), Object.assign(goo(color), { polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }));
      m.position.y = y;
      this.puddle.add(m);
    });
    this.puddle.position.set(0, UP, 0.75);
    this.puddle.visible = false;
    this.root.add(this.puddle);
    // (each its own, so each can fade)
    this.steam = Array.from({ length: PUFFS }, (_, n) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: room.lab.puff, color: n % 3 ? 0xeaf6dc : 0xc6f58e, transparent: true, opacity: 0, depthWrite: false }));
      m.visible = false;
      m.renderOrder = 3;
      this.root.add(m);
      return m;
    });
  }

  // One of them: a bar that can bend, bolts at the ends, and a bow on it
  bar(n, paint) {
    const g = new THREE.Group();
    const geo = new THREE.BoxGeometry(LONG * 2, 0.3, 0.18, 44, 3, 1);
    geo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3));
    const mat = this.game.lambert({ vertexColors: true, emissive: 0xffffff, emissiveIntensity: 0 });
    // (what glows is what's hot: the same colours again, as light)
    const patch = mat.onBeforeCompile;
    const hot = { value: 0 };
    mat.onBeforeCompile = (s, r) => {
      patch?.call(mat, s, r);
      s.uniforms.uHot = hot;
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uHot;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance = vColor.rgb * uHot * smoothstep(0.35, 0.8, vColor.g);');
    };
    const key = mat.customProgramCacheKey?.() ?? '';
    mat.customProgramCacheKey = () => key + '-melt';
    const steel = new THREE.Mesh(geo, mat);
    steel.frustumCulled = false;
    const bolts = new Bits();
    for (const x of [-1.8, -1.3, 1.3, 1.8]) bolts.add(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 6).rotateX(Math.PI / 2).translate(x, 0, 0.11), '#a8b2b4');
    const ribbon = new Bits();
    for (const e of [-1, 1]) ribbon.add(new THREE.ConeGeometry(0.16, 0.34, 4).rotateZ((e * Math.PI) / 2).translate(e * 0.16, 0, 0), '#c8324e').add(new THREE.BoxGeometry(0.07, 0.42, 0.02).rotateZ(e * 0.3).translate(e * 0.1, -0.26, -0.01), '#a3202c');
    const [bolt, bow] = [bolts.mesh(paint), ribbon.mesh(paint)];
    bow.position.z = 0.14;
    g.add(steel, bolt, bow);
    g.position.y = barY(n);
    g.rotation.z = (n % 2 ? -1 : 1) * 0.07;
    this.root.add(g);
    const o = { g, geo, base: geo.attributes.position.array.slice(), bolt, bow, hot, tilt: g.rotation.z, k: -1 };
    this.shape(o, 0, 0);
    return o;
  }

  // How far gone it is x m from the middle, k of the way through (0 to 1): from the middle out
  gone(x, k) {
    return clamp(k * 2.1 - (Math.abs(x) / LONG) * 1.05);
  }
  // and how far it's sagged there: in strings, some longer than others
  sag(x, h, n) {
    return h * h * (0.16 + 0.5 * noise(Math.round(x * 5.5) + n * 31));
  }
  shape(o, k, time, n = 0) {
    if (k === o.k) return;
    o.k = k;
    const p = o.geo.attributes.position;
    const c = o.geo.attributes.color;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [o.base[i * 3], o.base[i * 3 + 1], o.base[i * 3 + 2]];
      const h = this.gone(x, k);
      const low = 0.5 - y / 0.3; // (0 along its top, 1 along the bottom)
      const boil = h * (1 - h * 0.6) * 0.05 * Math.sin(time * 23 + x * 19 + y * 31);
      p.setXYZ(i, x, y * (1 - 0.55 * h) - this.sag(x, h, n) * (0.4 + 1.5 * low) + boil, z * (1 - 0.35 * h) + (z > 0 ? boil + 0.05 * h : 0));
      // steel, then white hot at the edge of it, then goo
      _c.copy(STEEL).lerp(WHITE, clamp(h * 4)).lerp(LIME, clamp((h - 0.3) * 2.2));
      if (low < 0.4 && h < 0.02) _c.multiplyScalar(1.12);
      c.setXYZ(i, _c.r, _c.g, _c.b);
    }
    p.needsUpdate = c.needsUpdate = true;
    o.hot.value = k > 0 ? 0.9 : 0;
    o.geo.computeVertexNormals();
  }

  hit(n) {
    this.on = { n, t: this.game.time };
  }

  update(cm, time, dt, eye) {
    const down = cm?.p ?? 0;
    // (the last one's quicker: there's a door behind it)
    const long = this.on?.n === CHEM.need - 1 ? CHEM.melt : 3.4;
    const since = this.on ? time - this.on.t : 99;
    const k = clamp(since / long);
    const going = this.on && since < long && down > this.on.n ? this.on.n : -1;
    this.heat = going < 0 ? 0 : Math.min(1, since * 5) * (1 - clamp((k - 0.8) / 0.2));
    this.bars.forEach((o, n) => {
      o.g.visible = n >= down || n === going;
      if (!o.g.visible) return;
      const q = n === going ? k : 0;
      this.shape(o, q, time, n);
      // the last of it lets go of the wall and runs down the door
      const fall = clamp((q - 0.78) / 0.22);
      o.g.position.y = barY(n) - fall * fall * (barY(n) - UP);
      o.g.scale.y = 1 + 0.9 * fall * (1 - fall) - 0.85 * fall * fall;
      o.g.rotation.z = o.tilt * (1 - q);
      o.bolt.visible = q < 0.45;
      const t = Math.max(0, since - 0.45);
      const away = n === going ? 4.9 * t * t : 0;
      o.bow.visible = barY(n) - away > UP + 0.1;
      o.bow.position.y = -away / Math.max(0.2, o.g.scale.y);
      o.bow.rotation.z = n === going ? t * 3 : 0;
    });

    // the puddle under it: a bit more every time, and it never goes quiet
    const grown = down - (going >= 0 ? 1 - clamp((k - 0.15) / 0.8) : 0);
    this.puddle.visible = grown > 0.02;
    const wide = 0.45 + 0.22 * grown;
    if (this.puddle.visible) this.puddle.children.forEach((m, n) => m.scale.setScalar(wide * Math.min(1, grown * 2) * (1 + 0.03 * Math.sin(time * (2.3 + n) + n * 2))));

    // bubbles: most of them along the bar while it's going, the rest in the puddle. Each swells, wobbles, and bursts
    const y0 = going >= 0 ? this.bars[going].g.position.y : 0;
    let count = 0;
    for (let n = 0; n < BUBBLES; n++) {
      const there = going >= 0 && k < 0.9 && n % 4 !== 3;
      if (!there && (!this.puddle.visible || (n % 4 !== 3 && n % 5 > 1))) continue;
      const beat = (0.32 + 0.5 * noise(n)) * (there ? 1 : 1.6);
      const turn = Math.floor(time / beat + noise(n + 50));
      const f = time / beat + noise(n + 50) - turn;
      const [a, b] = [noise(n * 3 + turn * 7), noise(n * 5 + turn * 11)];
      let [x, y, z] = [0, 0, 0];
      let big = 0;
      if (there) {
        x = (a * 2 - 1) * LONG * Math.min(1, k * 2.2 + 0.12);
        const h = this.gone(x, k);
        if (h < 0.04) continue;
        y = y0 + (b - 0.5) * 0.22 - this.sag(x, h, going) * (0.5 + b);
        z = 0.12;
        big = (0.05 + 0.12 * b) * Math.min(1, h * 3);
      } else {
        const r = Math.sqrt(a) * wide * 0.8;
        x = Math.cos(b * 6.3) * r * 1.5;
        z = 0.75 + Math.sin(b * 6.3) * r;
        y = UP + 0.05;
        big = 0.04 + 0.07 * a;
      }
      const s = f < 0.86 ? big * Math.sqrt(f / 0.86) : big * 1.35 * (1 - (f - 0.86) / 0.14);
      _m.makeScale(s * (1 + 0.12 * Math.sin(time * 30 + n)), s * (1 + 0.12 * Math.cos(time * 27 + n)), s).setPosition(x, y, z);
      this.bubbles.setMatrixAt(count, _m);
      _m.makeScale(s, s, s).setPosition(x - s * 0.35, y + s * 0.45, z + s * 0.8);
      this.shine.setMatrixAt(count++, _m);
    }
    this.bubbles.count = this.shine.count = count;

    // strings of it running off the bar, down to the floor
    count = 0;
    if (going >= 0) for (let n = 0; n < DROPS; n++) {
      const start = 0.25 + 0.09 * n * (long / 3.4);
      const t = since - start;
      const x = (noise(n + going * 40) * 2 - 1) * LONG * Math.min(1, (start / long) * 2 + 0.1);
      const from = barY(going) - 0.3;
      if (t < 0) continue;
      // (it hangs there, getting fatter, and then goes)
      const hang = 0.28;
      const y = from - (t < hang ? 0.14 * (t / hang) : 0.14 + 4.4 * (t - hang) ** 2);
      if (y < UP + 0.04) continue;
      const s = 0.035 + 0.045 * noise(n + 9);
      _m.makeScale(s, s * (t < hang ? 1 + t * 3 : 2.1), s).setPosition(x, y, 0.2 + 0.1 * noise(n));
      this.drops.setMatrixAt(count++, _m);
    }
    this.drops.count = count;
    // the splat, as it lands
    count = 0;
    if (since < 0.9) for (let n = 0; n < BLOBS; n++) {
      const a = noise(n + 70) * 6.3;
      const v = 1.4 + 3 * noise(n + 90);
      const y = barY(this.on.n) + Math.sin(a) * v * since + 0.8 * since - 5.5 * since * since;
      if (y < UP + 0.03) continue;
      const s = (0.04 + 0.09 * noise(n + 20)) * (1 - since * 0.5);
      _m.makeScale(s, s, s).setPosition(Math.cos(a) * v * since * 1.2, y, 0.2 + v * since * 0.5);
      this.blobs.setMatrixAt(count++, _m);
    }
    this.blobs.count = count;
    for (const m of [this.bubbles, this.shine, this.drops, this.blobs]) m.instanceMatrix.needsUpdate = true;

    // and steam: billowing off the bar, thick; a wisp or two off the puddle ever after
    const after = this.on ? clamp((since - long) / 1.6) : 1;
    this.steam.forEach((m, n) => {
      const thick = (going >= 0 || after < 1) && n % 6 !== 5;
      const wisp = !thick && this.puddle.visible && n % 6 === 5;
      m.visible = thick || wisp;
      if (!m.visible) return;
      const life = 1 + 0.9 * noise(n + 5);
      const u = time / life + noise(n + 17);
      const turn = Math.floor(u);
      const f = u - turn;
      // (none that began before it was hit)
      if (thick && since < f * life) return void (m.visible = false);
      const x = (noise(n * 7 + turn * 3) * 2 - 1) * (wisp ? 0.9 : LONG * 0.85);
      const low = wisp || k > 0.85 ? UP + 0.15 : barY(this.on.n) - 0.1;
      const up = (wisp ? 0.8 : 2.1) * f;
      // (it rolls out along the ceiling)
      const y = Math.min(CHEM.top - 0.35, low + up);
      m.position.set(x * (1 + 0.5 * f) + 0.15 * Math.sin(time * 2 + n), y, 0.35 + (wisp ? 0.4 : 0.2) + f * 1.1 + Math.max(0, low + up - y) * 0.9);
      m.scale.setScalar((wisp ? 0.25 : 0.5) + (wisp ? 0.6 : 1.7) * f);
      m.material.opacity = (wisp ? 0.22 : 0.5) * Math.sin(Math.PI * Math.min(1, f * 1.15 + 0.08)) * (wisp ? 1 : 1 - after);
      m.quaternion.copy(this.game.camera.quaternion);
    });
  }
}
