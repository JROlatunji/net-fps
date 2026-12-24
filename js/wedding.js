// Dr Quench's wedding decorations, all over level 2 (the Groom, Dec 24: "Where
// are the wedding decorations?"). He made and hung every one himself, out of what
// was lying about a laboratory: bedsheets, ribbon, lab paper, flowers in beakers.
// Nothing here's solid, and nothing hangs on it: lab.js draws it with the rest.

import * as THREE from 'three';
import { picture } from './lab.js';
import { merge } from './scenery.js';
import { CAR, DOOR, DOORS, FRONT, GLASS, HALL, HOLE, MEET, PASSAGE, STAIRS, TABLE, TABLES, UP, WARD, WELCOME, inFrom } from './level2.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const CLOTH = '#e9dfd2';
const PAINT = '#a3202c';
const PINKS = ['#e88aa4', '#f0b8c6', '#f4efe6', '#d9536f'];

// A bedsheet: hung by its top edge, stained and torn along the bottom, with something painted on it
function sheet(w, h, draw) {
  const map = picture(w, h, (g) => {
    g.fillStyle = CLOTH;
    g.fillRect(0, 0, w, h);
    for (let k = 0; k < (w * h) / 260; k++) {
      g.fillStyle = `rgba(110,86,60,${0.04 + rnd() * 0.1})`;
      g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 14, 1 + rnd() * 5);
    }
    g.fillStyle = 'rgba(70,60,60,0.16)';
    for (let x = 6; x < w; x += 14 + rnd() * 18) g.fillRect(x, 0, 2, h * (0.3 + rnd() * 0.7)); // (folds)
  });
  const redraw = () => {
    const g = map.image.getContext('2d');
    g.imageSmoothingEnabled = false;
    draw(g);
    seed = 5;
    for (let x = 0; x < w; x += 3) g.clearRect(x, h - (rnd() < 0.18 ? 9 : 2) * rnd() - 1, 3, 12);
    map.needsUpdate = true;
  };
  redraw();
  return { map, redraw };
}
// Something printed, not painted: smooth from a long way off
function canvasSign(w, h, draw) {
  const map = picture(w, h, (g) => draw(g, w, h));
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.anisotropy = 8;
  return map;
}
// Big brush letters, a bit up and down, running where he put too much on
function brush(g, text, x, y, size, wide, color = PAINT) {
  g.font = `900 ${size}px Impact, "Arial Black", Arial, sans-serif`;
  g.textAlign = 'left';
  g.fillStyle = color;
  const long = g.measureText(text).width;
  const k = Math.min(1, wide / long);
  let at = x - (long * k) / 2;
  let n = 0;
  for (const c of text) {
    const cw = g.measureText(c).width * k;
    g.save();
    g.translate(at + cw / 2, y + Math.sin(n * 2.3) * size * 0.05);
    g.rotate(Math.sin(n * 1.7) * 0.06);
    g.scale(k, 1);
    g.fillText(c, -cw / k / 2, 0);
    g.restore();
    if (c !== ' ' && n % 4 === 1) g.fillRect(at + cw * 0.3, y - 2, Math.max(1, size * 0.05), size * (0.12 + 0.2 * ((n * 7) % 5) / 5));
    at += cw;
    n++;
  }
}
function heart(g, x, y, r, color) {
  g.fillStyle = color;
  g.beginPath();
  for (let k = 0; k < 24; k++) {
    const t = (k / 24) * Math.PI * 2;
    g.lineTo(x + (r * 16 * Math.sin(t) ** 3) / 16, y - (r * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))) / 16);
  }
  g.fill();
}
const heartShape = (r) => {
  const s = new THREE.Shape();
  for (let k = 0; k <= 16; k++) {
    const t = (k / 16) * Math.PI * 2;
    s[k ? 'lineTo' : 'moveTo']((r * 16 * Math.sin(t) ** 3) / 16, (r * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))) / 16);
  }
  return s;
};
// A flat shape seen from both sides
const both = (geo) => {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const p = [...g.attributes.position.array];
  const q = [];
  for (let i = 0; i < p.length; i += 9) q.push(...p.slice(i, i + 3), ...p.slice(i + 6, i + 9), ...p.slice(i + 3, i + 6));
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute([...p, ...q], 3));
  out.setAttribute('uv', new THREE.Float32BufferAttribute(new Array((p.length / 3) * 4).fill(0), 2));
  return out;
};

export function decorate(lab) {
  seed = 11;
  const F = FRONT;
  // (NOT the game's own PS1 material: that bends a picture as you move, and on one this big it wrecked it. And
  // it's smoothed when it's small, or from the walkway it was a mess of dots)
  const cloth = (s, w, h, x, y, z, turn = 0, tilt = 0) => {
    s.map.generateMipmaps = true;
    s.map.minFilter = THREE.LinearMipmapLinearFilter;
    s.map.anisotropy = 4;
    const m = lab.add(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: s.map, emissive: 0x8a8078, emissiveMap: s.map, side: THREE.DoubleSide, transparent: true, alphaTest: 0.4 }), x, y, z);
    m.rotation.set(0, turn, tilt);
    return m;
  };
  // paper triangles (and hearts) on a string from a to b
  const bunting = (a, b, n, sag, size = 0.34, hearts = false) => {
    const at = (t) => a.clone().lerp(b, t).add(V(0, -sag * Math.sin(t * Math.PI), 0));
    const turn = Math.atan2(-(b.z - a.z), b.x - a.x);
    for (let k = 0; k < n; k++) {
      lab.bar(at(k / n), at((k + 1) / n), 0.014, '#c9c3b8');
      if (rnd() < 0.1) continue; // (one's come off)
      const p = at((k + 0.5) / n);
      const flag = hearts && k % 2 ? new THREE.ShapeGeometry(heartShape(size * 0.62)).translate(0, -size * 0.6, 0) : new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-size / 2, 0), new THREE.Vector2(size / 2, 0), new THREE.Vector2(0, -size * 1.25)]));
      lab.paint(both(flag).rotateZ((rnd() - 0.5) * 0.35).rotateY(turn).translate(p.x, p.y, p.z), PINKS[k % 4]);
    }
  };
  const bow = (x, y, z, size, turn = 0, color = '#f2eee6') => {
    const put = (g) => lab.paint(g.rotateY(turn).translate(x, y, z), color);
    for (const s of [-1, 1]) {
      put(new THREE.ConeGeometry(size * 0.5, size, 4).rotateZ((s * Math.PI) / 2).scale(1, 1, 0.35).translate(s * size * 0.48, 0, 0));
      put(new THREE.BoxGeometry(size * 0.24, size * 1.3, 0.02).rotateZ(s * 0.28).translate(s * size * 0.24, -size * 0.75, 0));
    }
    put(new THREE.BoxGeometry(size * 0.3, size * 0.32, size * 0.3));
  };
  const petals = (x0, x1, z0, z1, y, n) => {
    for (let k = 0; k < n; k++) lab.paint(both(new THREE.PlaneGeometry(0.09 + rnd() * 0.06, 0.07 + rnd() * 0.05).rotateX(-Math.PI / 2)).rotateY(rnd() * 6).translate(x0 + (x1 - x0) * rnd(), y + 0.016 + rnd() * 0.004, z0 + (z1 - z0) * rnd()), ['#a81e3c', '#c8385a', '#7c1630', '#e88aa4'][k % 4]);
  };
  // dead flowers, in whatever glass he had
  const flowers = (x, y, z) => {
    lab.paint(new THREE.CylinderGeometry(0.09, 0.13, 0.26, 7).translate(x, y + 0.13, z), '#a9cfc6');
    for (let k = 0; k < 5; k++) {
      const top = V(x + (rnd() - 0.5) * 0.34, y + 0.42 + rnd() * 0.2, z + (rnd() - 0.5) * 0.34);
      lab.bar(V(x, y + 0.15, z), top, 0.012, '#4f5a34');
      lab.paint(new THREE.IcosahedronGeometry(0.07 + rnd() * 0.03, 0).translate(top.x, top.y, top.z), ['#8a5a34', '#a8703a', '#7c3040'][k % 3]);
    }
  };
  // an office chair out of whichever room, with a bow on its back
  const chair = (x, z, turn, k, over = false) => {
    const c = ['#3d4a58', '#5a3a34', '#4a4f46', '#2f3336'][k % 4];
    const put = (g, col) => lab.paint((over ? g.rotateZ(1.5).translate(0.45, 0.3, 0) : g).rotateY(turn).translate(x, UP, z), col);
    put(new THREE.BoxGeometry(0.52, 0.09, 0.5).translate(0, 0.48, 0), c);
    put(new THREE.BoxGeometry(0.5, 0.56, 0.08).translate(0, 0.9, -0.24), c);
    put(new THREE.CylinderGeometry(0.035, 0.035, 0.44, 5).translate(0, 0.25, 0), '#8a8f90');
    for (let n = 0; n < 5; n++) put(new THREE.BoxGeometry(0.3, 0.04, 0.05).translate(0.15, 0.05, 0).rotateY(n * 1.257), '#22262a');
    if (over) return;
    for (const s of [-1, 1]) put(new THREE.ConeGeometry(0.11, 0.22, 4).rotateZ((s * Math.PI) / 2).scale(1, 1, 0.4).translate(s * 0.11, 1.02, -0.17), '#f2eee6');
    put(new THREE.BoxGeometry(0.4, 0.05, 0.1).translate(0, 1.02, -0.24), '#f2eee6');
  };

  // --- the way up ------------------------------------------------------------------------
  // (no banners out here: the Groom wants them on the building only)
  bunting(V(-4.9, 1.15, -0.2), V(-4.9, 1.15, -7.9), 14, 0.12, 0.26, true);
  bunting(V(4.9, 1.15, -0.2), V(4.9, 1.15, -7.9), 14, 0.12, 0.26, true);
  bunting(V(CAR.x0 + 0.4, 2.62, 2.1), V(CAR.x1 - 0.4, 2.62, 2.1), 26, 0.12, 0.2, true);

  // --- the front ----------------------------------------------------------------------------
  // One welcome sign, stood on the ground between the two doors, like the Groom's picture of a real one (Dec 25): a
  // length of white cloth on a wooden frame, a basket of white flowers one side, candles and a lantern the other.
  // Nothing hung on the wall but whose side's whose. (That the bride's a zombie is a SURPRISE, for the reactor
  // hall, so nothing before then may show or say it)
  const M = (DOORS[0] + DOORS[1]) / 2;
  const { w: sw, h: sh, z: sz } = WELCOME;
  // (the picture's the Groom's. It's how Dr Quench sees her)
  const img = new Image();
  const words = (g, W, H) => {
    g.fillStyle = '#f7f5f0';
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(120,112,100,0.10)';
    for (const [x, w] of [[40, 16], [118, 9], [205, 22], [300, 12], [352, 8]]) g.fillRect(x, 0, w, H); // (how it hangs)
    const line = (text, y, font, gap, color = '#0c0a09') => {
      g.font = font;
      g.fillStyle = color;
      g.textAlign = 'left';
      const wide = [...text].reduce((a, c) => a + g.measureText(c).width + gap, -gap);
      let x = W / 2 - wide / 2;
      for (const c of text) {
        g.fillText(c, x, y);
        x += g.measureText(c).width + gap;
      }
    };
    // the two of them, and the words under it
    if (img.complete && img.width) g.drawImage(img, 0, 0, W, W * (361 / 384));
    const serif = 'Georgia, "Times New Roman", "Noto Serif", serif';
    line('WELCOME TO THE WEDDING OF', H * 0.605, '900 20px Arial, sans-serif', 0.5);
    line('DR QUENCH', H * 0.71, `700 61px ${serif}`, 1);
    g.textAlign = 'center';
    g.font = `italic 700 52px "Snell Roundhand", "Dancing Script", "Segoe Script", ${serif}`;
    g.fillText('and', W / 2, H * 0.78);
    g.fillRect(W / 2 - 122, H * 0.764, 58, 3);
    g.fillRect(W / 2 + 62, H * 0.764, 58, 3);
    line('HIS BRIDE', H * 0.86, `700 61px ${serif}`, 1);
  };
  const said = canvasSign(384, Math.round((384 * sh) / sw), words);
  img.onload = () => {
    const c = said.image;
    words(c.getContext('2d'), c.width, c.height);
    said.needsUpdate = true;
  };
  img.src = 'images/wedding/couple.png';
  // (it hangs a bit: in at the middle, and out at the bottom)
  const hang = new THREE.PlaneGeometry(sw, sh, 8, 12);
  for (let k = 0, p = hang.attributes.position; k < p.count; k++) p.setZ(k, 0.035 * Math.sin(p.getX(k) * 7) * (0.5 - p.getY(k) / sh) + 0.05 * (0.5 - p.getY(k) / sh) ** 2);
  hang.computeVertexNormals();
  lab.add(hang, new THREE.MeshLambertMaterial({ map: said, emissive: 0xc8c4bc, emissiveMap: said, side: THREE.DoubleSide }), M, UP + 0.12 + sh / 2, sz);
  const oak = '#7a5434';
  for (const e of [-1, 1]) lab.bar(V(M + e * (sw / 2 + 0.09), UP, sz), V(M + e * (sw / 2 + 0.09), UP + sh + 0.18, sz), 0.035, oak);
  lab.bar(V(M - sw / 2 - 0.2, UP + sh + 0.13, sz), V(M + sw / 2 + 0.2, UP + sh + 0.13, sz), 0.035, oak);
  for (const e of [-1, 1]) lab.bar(V(M + e * (sw / 2 + 0.09), UP + 1.5, sz), V(M + e * (sw / 2 + 0.09), UP, sz - 0.6), 0.025, oak); // (propped up from behind)
  // white flowers, a big loose bunch of them
  const bunch = (x, y, z, r, n) => {
    for (let k = 0; k < n; k++) {
      const a = rnd() * 6.28;
      const d = r * Math.sqrt(rnd());
      const p = V(x + Math.cos(a) * d, y + 0.08 + rnd() * r * 1.1 * (1.15 - d / r), z + Math.sin(a) * d * 0.8);
      if (k % 3 === 2) lab.paint(new THREE.ConeGeometry(0.05, 0.26, 4).rotateZ((rnd() - 0.5) * 1.6).rotateX((rnd() - 0.5) * 1.6).translate(p.x, p.y + 0.04, p.z), ['#4a6a3c', '#5d7d48', '#3d5834'][k % 9 / 3 | 0]);
      else lab.paint(new THREE.IcosahedronGeometry(0.055 + rnd() * 0.06, 0).rotateX(rnd() * 3).translate(p.x, p.y, p.z), ['#ffffff', '#f6f2e6', '#fbeee6', '#efe9da'][k % 4]);
    }
  };
  const left = M - sw / 2 - 0.32;
  lab.paint(new THREE.CylinderGeometry(0.27, 0.22, 0.44, 10).translate(left, UP + 0.22, sz + 0.3), '#8a5e38');
  for (const y of [0.1, 0.22, 0.34]) lab.paint(new THREE.CylinderGeometry(0.283, 0.275, 0.03, 10).translate(left, UP + y, sz + 0.3), '#6a4528');
  bunch(left, UP + 0.42, sz + 0.3, 0.42, 58);
  const right = M + sw / 2 + 0.2;
  lab.paint(new THREE.CylinderGeometry(0.15, 0.13, 0.32, 8).translate(right + 0.2, UP + 0.16, sz + 0.12), '#c8d4cc');
  bunch(right + 0.2, UP + 0.3, sz + 0.12, 0.32, 38);
  for (const [x, z, h, r] of [[-0.36, 0.42, 0.42, 0.075], [-0.16, 0.5, 0.26, 0.085], [-0.5, 0.56, 0.2, 0.085], [0.02, 0.62, 0.15, 0.08]]) {
    lab.paint(new THREE.CylinderGeometry(r, r, h, 9).translate(right + x, UP + h / 2, sz + z), '#f4efe2');
    lab.paint(new THREE.ConeGeometry(0.028, 0.12, 5).translate(right + x, UP + h + 0.08, sz + z), '#ffd070', false);
  }
  // the lantern: four posts, a lid, and a candle in it
  const [lx, lz] = [right + 0.22, sz + 0.5];
  for (const a of [-0.13, 0.13]) for (const b of [-0.13, 0.13]) lab.block(lx + a - 0.018, lx + a + 0.018, UP, UP + 0.4, lz + b - 0.018, lz + b + 0.018, '#8a5a34');
  for (const y of [0, 0.4]) lab.block(lx - 0.16, lx + 0.16, UP + y, UP + y + 0.03, lz - 0.16, lz + 0.16, '#8a5a34');
  lab.paint(new THREE.CylinderGeometry(0.06, 0.06, 0.18, 8).translate(lx, UP + 0.12, lz), '#f4efe2');
  lab.paint(new THREE.ConeGeometry(0.026, 0.11, 5).translate(lx, UP + 0.27, lz), '#ffd070', false);
  // bulbs on a wire: along the top, and out over the terrace to posts on its rail
  const bulbs = (a, b, n, sag) => {
    const at = (t) => a.clone().lerp(b, t).add(V(0, -sag * Math.sin(t * Math.PI), 0));
    for (let k = 0; k < n; k++) {
      lab.bar(at(k / n), at((k + 1) / n), 0.018, '#14181c');
      const p = at((k + 0.5) / n);
      lab.paint(new THREE.IcosahedronGeometry(0.1, 0).translate(p.x, p.y - 0.1, p.z), rnd() < 0.14 ? '#4a4436' : '#ffdc92', false);
    }
  };
  const posts = [3.6, 17.8, 24.6]; // (none between you and the sign, coming up the walkway)
  for (const x of posts) {
    lab.bar(V(x, UP, -30.25), V(x, UP + 3.7, -30.25), 0.05, '#4d3a30');
    bow(x, UP + 1.5, -30.16, 0.42);
  }
  bulbs(V(posts[0], UP + 3.6, -30.25), V(HOLE.x0 - 1.2, UP + 5.6, F + 0.2), 9, 0.7);
  bulbs(V(posts[0], UP + 3.6, -30.25), V(HOLE.x1 + 0.4, UP + 4.6, F + 0.2), 9, 0.6);
  bulbs(V(posts[1], UP + 3.6, -30.25), V(18.8, UP + 4.6, F + 0.2), 9, 0.6);
  bulbs(V(posts[2], UP + 3.6, -30.25), V(26.5, UP + 5.8, F + 0.2), 9, 0.7);
  bulbs(V(HOLE.x1 + 3, 18.7, F + 0.25), V(25.6, 18.7, F + 0.25), 22, 0.25);
  // a runner from the top of the steps, and across to both doors
  // (in short lengths, and clear of the floor, or it flickers through)
  const carpet = (x0, x1, z0, z1) => {
    const [nx, nz] = [Math.max(1, Math.round(x1 - x0)), Math.max(1, Math.round(z1 - z0))];
    for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) lab.paint(new THREE.PlaneGeometry((x1 - x0) / nx, (z1 - z0) / nz).rotateX(-Math.PI / 2).translate(x0 + ((a + 0.5) * (x1 - x0)) / nx, UP + 0.045, z0 + ((b + 0.5) * (z1 - z0)) / nz), (a * 3 + b) % 5 ? '#8c2334' : '#7c1f2e');
  };
  carpet(5.9, 7.6, -32.9, STAIRS.z0 - 0.1);
  carpet(5.9, DOORS[1] + 0.75, -34.4, -32.9);
  for (const x of DOORS) carpet(x - 0.75, x + 0.75, F, -34.4);
  // seats for the people he asked, in the rain. Nobody came
  for (let a = 0; a < 3; a++) for (let k = 0; k < 4; k++) chair(20.2 + k * 1.05 + (rnd() - 0.5) * 0.15, -31.6 - a * 1.35, Math.PI + (rnd() - 0.5) * 0.4, a + k, rnd() < 0.28);
  // whose side's whose
  // (their own colours, not the lamp's under them: it bleached them out)
  DOORS.forEach((x, s) => {
    const sign = sheet(192, 44, (g) => {
      g.fillStyle = CLOTH;
      g.fillRect(0, 0, 192, 44);
      g.font = '900 32px Impact, "Arial Black", Arial, sans-serif';
      g.textAlign = 'center';
      g.fillStyle = PAINT;
      g.fillText(s ? 'GROOM’S SIDE' : 'BRIDE’S SIDE', 96, 34, 178);
    });
    const m = lab.add(new THREE.PlaneGeometry(2.4, 0.55), new THREE.MeshBasicMaterial({ map: sign.map, color: 0xc4bcb2, transparent: true, alphaTest: 0.5 }), x, UP + DOOR.h + 0.82, F + 0.3);
    m.rotation.z = s ? -0.03 : 0.04;
  });
  // balloons round both doors, half of them burst
  for (let k = 0; k < 46; k++) {
    const t = -1 + (2 * k) / 45;
    // (up one side, over the top, and down the other)
    const a = (1 - t) * Math.PI * 0.5;
    const e = 0.36;
    const x = M + 3.75 * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** e;
    const y = UP + 0.3 + 4.25 * Math.sin(a) ** e;
    if (x > 17.2 && y < UP + 2.1) continue; // (the speakerphone)
    const z = F + 0.42 + (rnd() - 0.5) * 0.2;
    const col = ['#f4efe6', '#f0b8c6', '#e88aa4', '#e4e0ea'][k % 4];
    if (rnd() < 0.36) {
      for (const s of [-1, 1]) lab.paint(both(new THREE.PlaneGeometry(0.1, 0.34).rotateZ(s * 0.4)).translate(x + s * 0.06, y - 0.12, z), col); // (popped)
    } else lab.paint(new THREE.IcosahedronGeometry(0.25 + rnd() * 0.09, 1).scale(0.92, 1.12, 0.92).translate(x + (rnd() - 0.5) * 0.12, y, z), col);
  }
  petals(9.8, 17.2, F + 0.2, F + 5, UP + 0.04, 70);
  for (const x of [9.6, 10.0]) flowers(x, UP, F + 0.75);
  for (const z of [-30.8, -32.2]) for (const x of [5.6, 7.9]) flowers(x, UP, z);
  // paper hearts, up the wall
  for (const [x, y, k] of [[19.6, 11.4, 0], [20.9, 12.3, 1], [22.2, 11.7, 2], [23.6, 12.5, 3], [25, 11.8, 0], [21.4, 7.9, 3], [26.6, 8.6, 1], [-1.6, 8.4, 0], [-0.8, 6.9, 3]]) lab.paint(both(new THREE.ShapeGeometry(heartShape(0.42)).rotateZ((rnd() - 0.5) * 0.5)).translate(x, y, F + 0.09), PINKS[k]);

  // --- the airlocks ----------------------------------------------------------------------------
  for (const c of DOORS) {
    petals(c - 1.1, c + 1.1, -45.4, -38.6, UP, 60);
    for (const e of [-1, 1]) bunting(V(c + e * (PASSAGE.w / 2 - 0.12), UP + 2.4, -38.9), V(c + e * (PASSAGE.w / 2 - 0.12), UP + 2.4, -45.3), 13, 0.14, 0.24, true);
  }

  // --- the wards ----------------------------------------------------------------------------------
  for (const s of [0, 1]) {
    const out = WARD.x[s][s];
    const d = s ? -1 : 1;
    const X = (x) => inFrom(s, x);
    // from wall to wall, above your head
    for (const [z0, z1, y] of [[-48.2, -50.4, 4.9], [-54.6, -53, 5.2], [-70, -71.4, 5.2], [-75.8, -74.4, 4.9]]) bunting(V(out + d * 0.2, UP + y + 0.5, z0), V(GLASS - d * 0.25, UP + y + 0.5, z1), 24, 0.75, 0.46, true);

    // the reception: round every table, chairs; and lights strung across
    TABLES.forEach(([x0, z], k) => {
      const x = X(x0);
      const T = TABLE;
      lab.block(x - T, x + T, UP + 0.1, UP + 0.86, z - T, z + T, '#ece5da');
      lab.block(x - 0.32, x + 0.32, UP + 0.86, UP + 0.872, z - T, z + T, '#e0909f');
      flowers(x, UP + 0.87, z);
      for (const [a, b] of [[-0.5, -0.45], [0.5, 0.4], [-0.45, 0.5], [0.5, -0.5]]) {
        lab.paint(new THREE.CylinderGeometry(0.19, 0.19, 0.02, 9).translate(x + a, UP + 0.88, z + b), '#f8f6f0');
        lab.paint(new THREE.ConeGeometry(0.07, 0.2, 6).translate(x + a * 0.55, UP + 0.97, z + b * 0.55), ['#8fe05a', '#e0709a', '#7ac8ff'][k % 3], false); // (whatever that is, in the glasses)
      }
      [[0, 1.35, Math.PI], [0, -1.35, 0], [1.35, 0, -Math.PI / 2], [-1.35, 0, Math.PI / 2]].forEach(([a, b, t], n) => chair(x + a, z + b, t + (rnd() - 0.5) * 0.5, k + n, rnd() < 0.3));
    });
    for (const [z0, z1] of [[-47.5, -58], [-57.6, -50], [-66.6, -76], [-76.5, -67]]) {
      const [a, b] = [V(out + d * 0.2, UP + 6.3, z0), V(GLASS - d * 0.6, UP + 6.3, z1)];
      const at = (t) => a.clone().lerp(b, t).add(V(0, -0.8 * Math.sin(t * Math.PI), 0));
      for (let k = 0; k < 14; k++) {
        lab.bar(at(k / 14), at((k + 1) / 14), 0.015, '#20242a');
        const p = at((k + 0.5) / 14);
        lab.paint(new THREE.IcosahedronGeometry(0.09, 0).translate(p.x, p.y - 0.1, p.z), rnd() < 0.15 ? '#4a4436' : '#ffdf9a', false);
      }
    }
    for (let k = 0; k < 26; k++) {
      // (balloons that got away)
      const col = PINKS[k % 4];
      const [x, z] = [X(1.5 + rnd() * 11.5), WARD.z1 - 1 - rnd() * 30];
      lab.bar(V(x, WARD.top - 1.5, z), V(x, WARD.top - 0.55, z), 0.008, '#cfcac0');
      lab.paint(new THREE.IcosahedronGeometry(0.25, 1).scale(0.92, 1.12, 0.92).translate(x, WARD.top - 0.3, z), col);
    }

    // and chairs shoved against the far wall
    for (let k = 0; k < 4; k++) chair(out + d * (3 + k * 1.02), WARD.z0 + 0.62, (rnd() - 0.5) * 0.4, k + s * 2, k === 1);
    // flowers round the way out to the rooms, and bows on it
    for (let k = 0; k < 70; k++) {
      const u = k / 69;
      const [y, z] = u < 0.3 ? [(u / 0.3) * HALL.h, -1] : u > 0.7 ? [((1 - u) / 0.3) * HALL.h, 1] : [HALL.h + 0.1, ((u - 0.5) / 0.2) * 1];
      const p = V(out + d * (0.22 + rnd() * 0.2), UP + y + (rnd() - 0.5) * 0.3, HALL.z + z * (HALL.open + 0.1) + (rnd() - 0.5) * 0.34);
      lab.paint(new THREE.IcosahedronGeometry(0.14 + rnd() * 0.12, 0).rotateX(rnd() * 3).translate(p.x, p.y, p.z), k % 3 === 0 ? ['#3f5a34', '#4f6a3a'][k % 2] : ['#d9728c', '#efe4d8', '#e8a0b2', '#8a5a40'][Math.floor(rnd() * 4)]);
    }
    for (const e of [-1, 1]) bow(out + d * 0.4, UP + HALL.h + 0.2, HALL.z + e * (HALL.open + 0.1), 0.8, Math.PI / 2);
    petals(Math.min(X(4), X(12)), Math.max(X(4), X(12)), WARD.z1 - 1, WARD.z1 - 8, UP, 60);
  }

  // --- where you meet ------------------------------------------------------------------------------
  // a table with a cloth on it, the guest book open, and the one present
  const tx = MEET.x0 + 1.5;
  const tz = MEET.z0 + 2.6;
  lab.block(tx - 0.62, tx + 0.62, UP, UP + 0.86, tz - 1, tz + 1, '#e4ddd2');
  lab.block(tx - 0.24, tx + 0.24, UP + 0.86, UP + 0.89, tz - 0.62, tz + 0.06, '#fbf8ee');
  lab.block(tx - 0.24, tx + 0.24, UP + 0.89, UP + 0.895, tz - 0.29, tz - 0.27, '#8a8478');
  lab.block(tx - 0.2, tx + 0.2, UP + 0.86, UP + 1.18, tz + 0.36, tz + 0.78, '#d9536f');
  lab.block(tx - 0.21, tx + 0.21, UP + 0.86, UP + 1.19, tz + 0.53, tz + 0.61, '#f2eee6');
  bow(tx, UP + 1.3, tz + 0.57, 0.2);
  flowers(tx + 0.35, UP + 0.86, tz - 0.85);
  bunting(V(MEET.x0 + 0.1, UP + 4, MEET.z0 + 0.4), V(MEET.x1 - 0.1, UP + 4, MEET.z0 + 0.4), 20, 0.5, 0.42, true);
  petals(GLASS - 2.5, GLASS + 2.5, MEET.z0 + 0.5, WARD.z0 - 0.8, UP, 60);

  // --- what moves: the dance floor, and the mirror ball over it ----------------------------------------
  const tiles = [0, 1, 2, 3].map(() => new THREE.MeshBasicMaterial({ fog: false }));
  const ball = lab.game.lambert({ color: 0xdfe8ee, flatShading: true, emissive: 0x30383c });
  const balls = [];
  {
    const [w, l] = [6, 4.2];
    const sets = [[], [], [], []];
    const [nx, nz] = [12, 8];
    for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) sets[(i * 3 + k * 2 + (i & k)) % 4].push(new THREE.PlaneGeometry((w * 2) / nx - 0.08, (l * 2) / nz - 0.08).rotateX(-Math.PI / 2).translate(GLASS - w + ((i + 0.5) * w * 2) / nx, UP + 0.055, HALL.z - l + ((k + 0.5) * l * 2) / nz));
    sets.forEach((g, n) => lab.add(merge(g), tiles[n]));
    lab.block(GLASS - w - 0.1, GLASS + w + 0.1, UP, UP + 0.035, HALL.z - l - 0.1, HALL.z + l + 0.1, '#15181c');
    for (const s of [0, 1]) {
      const cx = GLASS + (s ? 4.2 : -4.2);
      lab.bar(V(cx, WARD.top - 1.3, HALL.z), V(cx, WARD.top, HALL.z), 0.02, '#8a8f90');
      balls.push(lab.add(new THREE.IcosahedronGeometry(0.7, 2), ball, cx, WARD.top - 1.9, HALL.z));
    }
  }
  return (q, time, zone) => {
    if (!zone) return;
    const beat = Math.floor(time * 2.2);
    tiles.forEach((m, n) => m.color.setHSL(((n + beat) * 0.27) % 1, 0.75, (n + beat) % 2 ? (q?.t === 3 ? 0.5 : 0.24) : q?.t === 3 ? 0.18 : 0.08));
    for (const b of balls) b.rotation.y = time * 0.7;
  };
}
