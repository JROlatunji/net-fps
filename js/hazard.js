// The sign for something that'll kill you if you drink it (three.js): a skull and crossbones in a red diamond, as on any chemical (the Groom, Dec 30: make it
// more obvious the drinks are dangerous). For the bottles in the wedding's bar: weddingbar.js. All of them in one room, or on one table, are one mesh.

import * as THREE from 'three';

let map = null;
function sign() {
  if (map) return map;
  const c = Object.assign(document.createElement('canvas'), { width: 128, height: 128 });
  const g = c.getContext('2d');
  const diamond = (r, color) => {
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(64, 64 - r), g.lineTo(64 + r, 64), g.lineTo(64, 64 + r), g.lineTo(64 - r, 64);
    g.fill();
  };
  diamond(64, '#e0141c');
  diamond(48, '#ffffff');
  const dot = (x, y, r, color, tall = r) => {
    g.fillStyle = color;
    g.beginPath();
    g.ellipse(x, y, r, tall, 0, 0, Math.PI * 2);
    g.fill();
  };
  // the bones, crossed under it
  g.strokeStyle = '#000';
  g.lineWidth = 7;
  for (const e of [-1, 1]) {
    g.beginPath();
    g.moveTo(64 - 24 * e, 70), g.lineTo(64 + 24 * e, 88);
    g.stroke();
    for (const s of [-1, 1]) for (const o of [-1, 1]) dot(64 + s * 25 * e, 79 + s * 9 + o * 3.6, 4.6, '#000');
  }
  // the skull
  dot(64, 50, 18, '#000', 17);
  g.fillStyle = '#000';
  g.fillRect(54, 60, 20, 14);
  for (const e of [-1, 1]) dot(64 + e * 7.5, 52, 5, '#fff', 5.6);
  g.fillStyle = '#fff';
  g.beginPath();
  g.moveTo(64, 57), g.lineTo(67, 63), g.lineTo(61, 63);
  g.fill();
  for (const x of [59, 64, 69]) g.fillRect(x - 0.8, 67, 1.6, 7);
  map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

export class Hazards {
  constructor() {
    this.at = [];
  }
  // Its middle, how far across from there to a corner, and which way it faces along z
  add(x, y, z, r, face = 1) {
    this.at.push([x, y, z, r, face]);
  }
  mesh() {
    const [pos, uv] = [[], []];
    for (const [x, y, z, r, f] of this.at) {
      const corner = { n: [0, r, 0.5, 1], s: [0, -r, 0.5, 0], w: [-r * f, 0, 0, 0.5], e: [r * f, 0, 1, 0.5] };
      for (const k of ['n', 'w', 's', 'n', 's', 'e']) pos.push(x + corner[k][0], y + corner[k][1], z), uv.push(corner[k][2], corner[k][3]);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: sign(), color: 0xe4ddd4 }));
  }
}
