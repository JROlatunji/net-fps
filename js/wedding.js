// Dr Quench's wedding decorations, all over level 2 (the Groom, Dec 24: "Where
// are the wedding decorations?"). He made and hung every one himself, out of what
// was lying about a laboratory: bedsheets, ribbon, lab paper, flowers in beakers.
// Nothing here's solid, and nothing hangs on it: lab.js draws it with the rest.

import * as THREE from 'three';
import { picture } from './lab.js';
import { CAGE, CAGES, CAR, DOOR, DOORS, FRONT, GLASS, GRID, GRIDS, MEET, PASSAGE, UP, WARD } from './level2.js';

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
  const cloth = (s, w, h, x, y, z, turn = 0, tilt = 0) => {
    const m = lab.sheet(w, h, s.map, x, y, z, turn, { emissive: 0x8a8078, emissiveMap: s.map, side: THREE.DoubleSide });
    m.rotation.z = tilt;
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
  // over the walkway as you step off the train
  for (const x of [-2.75, 3.15]) lab.bar(V(x, 0, -8.1), V(x, 3.95, -8.1), 0.06, '#5a3a30');
  cloth(sheet(256, 52, (g) => {
    brush(g, 'WEDDING', 100, 40, 38, 160);
    g.fillStyle = PAINT;
    g.fillRect(190, 23, 34, 7);
    g.beginPath();
    for (const [x, y] of [[220, 12], [244, 26], [220, 41]]) g.lineTo(x, y);
    g.fill();
    heart(g, 14, 27, 9, '#d9536f');
  }), 5.2, 1.06, 0.2, 3.05, -8.05, 0, -0.035);
  bunting(V(-4.9, 1.15, -0.2), V(-4.9, 1.15, -7.9), 14, 0.12, 0.26, true);
  bunting(V(4.9, 1.15, -0.2), V(4.9, 1.15, -7.9), 14, 0.12, 0.26, true);
  bunting(V(CAR.x0 + 0.4, 2.62, 2.1), V(CAR.x1 - 0.4, 2.62, 2.1), 26, 0.12, 0.2, true);

  // --- the front ----------------------------------------------------------------------------
  // what he's got to say, right across it; and the happy couple, either side of his window
  cloth(sheet(384, 88, (g) => {
    brush(g, 'DR QUENCH IS', 192, 42, 38, 250);
    brush(g, 'GETTING MARRIED!', 192, 80, 38, 330);
    heart(g, 34, 30, 14, '#d9536f');
    heart(g, 352, 28, 14, '#d9536f');
  }), 11.6, 2.66, 16.6, UP + 8.2, F + 0.24, 0, 0.03);
  const portrait = (who, named) => {
    const [w, h] = who === 'bride' ? [100, 110] : [128, 96];
    const img = new Image();
    const tall = named ? 150 : 122;
    const s = sheet(112, tall, (g) => {
      heart(g, 56, 60, 52, '#d9536f');
      if (img.complete && img.width) g.drawImage(img, 56 - w / 2 + (who === 'quench' ? -8 : 0), 120 - h, w, h);
      if (!named) return;
      g.fillStyle = CLOTH;
      g.fillRect(0, 119, 112, 40);
      brush(g, who === 'bride' ? 'THE BRIDE' : 'THE GROOM', 56, 142, 23, 104);
    });
    img.onload = s.redraw;
    img.src = `images/wedding/${who}.png`;
    return s;
  };
  cloth(portrait('bride'), 3.4, 3.7, 11.8, 15.3, F + 0.24, 0, 0.02);
  cloth(portrait('quench'), 3.4, 3.7, 22.1, 15.3, F + 0.24, 0, -0.03);
  // and by the path as you step off the train, where you can see who they are
  cloth(portrait('bride', true), 2.1, 2.81, -3.95, 2.5, -8.16, 0, 0.02);
  cloth(portrait('quench', true), 2.1, 2.81, 4.35, 2.5, -8.16, 0, -0.02);
  for (const x of [-5.05, 5.45]) lab.bar(V(x, 0, -8.2), V(x, 3.95, -8.2), 0.06, '#5a3a30');
  for (const [a, b] of [[-5.05, -2.75], [3.15, 5.45]]) lab.bar(V(a, 3.92, -8.2), V(b, 3.92, -8.2), 0.04, '#5a3a30');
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
  const M = (DOORS[0] + DOORS[1]) / 2;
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
  petals(9.8, 17.2, F + 0.2, F + 5, UP, 70);
  for (const x of [10.0, 13.5]) flowers(x, UP, F + 0.75);
  bunting(V(8.2, UP + 5.2, F + 0.3), V(8.2 - 8.6, UP + 6.9, F + 0.3), 18, 0.7, 0.5);
  bunting(V(20.4, UP + 5.2, F + 0.3), V(25.6, UP + 7.6, F + 0.3), 12, 0.6, 0.5);

  // --- the airlocks ----------------------------------------------------------------------------
  for (const c of DOORS) {
    petals(c - 1.1, c + 1.1, -45.4, -38.6, UP, 60);
    for (const e of [-1, 1]) bunting(V(c + e * (PASSAGE.w / 2 - 0.12), UP + 2.4, -38.9), V(c + e * (PASSAGE.w / 2 - 0.12), UP + 2.4, -45.3), 13, 0.14, 0.24, true);
  }

  // --- the wards ----------------------------------------------------------------------------------
  for (const s of [0, 1]) {
    const out = WARD.x[s][s];
    const d = s ? -1 : 1;
    // from wall to wall, above your head
    for (const [z0, z1, y] of [[-48.2, -50, 3.5], [-54.2, -52.6, 3.7], [-61.4, -62.6, 3.4], [-71.4, -70, 3.7], [-76.4, -77.6, 3.4]]) bunting(V(out + d * 0.2, UP + y + 0.5, z0), V(GLASS - d * 0.25, UP + y + 0.5, z1), 24, 0.75, 0.46, true);
    // a row of chairs along the front wall, for guests, and a few that never stayed up
    for (let k = 0; k < 6; k++) chair(out + d * (1.2 + k * 1.02), WARD.z1 - 0.62, Math.PI + (rnd() - 0.5) * 0.4, k + s, k === 3);
    for (let k = 0; k < 4; k++) chair(out + d * (3 + k * 1.02), WARD.z0 + 0.62, (rnd() - 0.5) * 0.4, k + s * 2, k === 1);
    // ribbon round the bars, a bow on every cage, and flowers by them
    for (const z of CAGES) {
      const x = out + d * (CAGE.deep + 0.1);
      bow(x, UP + 2.95, z, 0.5, Math.PI / 2);
      for (const e of [-1, 1]) {
        lab.bar(V(x, UP + 2.95, z), V(x, UP + 3.15, z + e * CAGE.half), 0.04, '#f2eee6');
        bow(x, UP + 1.5, z + e * (CAGE.half - 0.05), 0.22, Math.PI / 2, '#f0b8c6');
      }
      flowers(x + d * 0.15, UP, z + CAGE.half + 0.35);
    }
    // paper hearts on the glass, and petals down the middle
    for (let k = 0; k < 16; k++) {
      const z = WARD.z1 - 2.5 - k * 1.95;
      if (Math.abs(z - GRIDS[s].z) < 2.6) continue; // (the screen's there)
      lab.paint(both(new THREE.ShapeGeometry(heartShape(0.16 + rnd() * 0.12)).rotateZ((rnd() - 0.5) * 0.6).rotateY(Math.PI / 2)).translate(GLASS - d * 0.05, UP + 1.5 + rnd() * 1.6, z), PINKS[(k * 3) % 4]);
    }
    petals(out + d * 4, GLASS - d * 1, WARD.z1 - 6, WARD.z1 - 0.8, UP, 50);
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
}
