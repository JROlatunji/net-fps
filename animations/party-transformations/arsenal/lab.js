import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import sets from '../sets.json';
import { Swarm } from '../../../js/leapsswarm.js';
import { Cult } from '../../../js/cultists.js';
const data = [
  [
    'Royal Vows',
    'Auto rifle',
    'I choose you, in every orbit',
    'A crowned lion guards a bubbling champagne cell. Reload to pop the cork.',
    42,
    9,
    0,
  ],
  [
    'The Toast',
    'Pulse rifle',
    'Stand by my side',
    'A sunburst of gilded flutes splits the toast into three bright shots.',
    30,
    13,
    1,
  ],
  [
    'First Dance',
    'Heavy rifle',
    'One last waltz',
    'A shield and two sweeping wings guard the slow, heavy barrel.',
    18,
    4,
    2,
  ],
  [
    'Uninvited',
    'Scattergun',
    'No invitation required',
    'Bone hooks and a broken gate frame a five-shot spread.',
    8,
    2,
    3,
  ],
  [
    'À la Flamme',
    'Auto rifle',
    'Serve while hot',
    'Copper gas pipes feed a burner that spits showers of embers.',
    48,
    12,
    4,
  ],
  [
    'Parting Gift',
    'Burst carbine',
    'Return to sender',
    'Two halves of a fractured heart send paired crimson bolts.',
    24,
    15,
    5,
  ],
  [
    'Perfect Orbit',
    'Pulse rifle',
    'Never let go',
    'Three spinning wedding bands focus a train of blue pulses.',
    36,
    16,
    6,
  ],
  [
    'Last Call',
    'Hand cannon',
    'Make it a double',
    'A brass cylinder turns under a pearl sight with every shot.',
    6,
    2.6,
    7,
  ],
  [
    'Long Exposure',
    'Precision rifle',
    'Hold that smile',
    'A telescopic lens and iris frame a single flash of starlight.',
    7,
    1.6,
    8,
  ],
  [
    'Floor Filler',
    'Auto rifle',
    'Until the last beat',
    'Twin speaker cones and a moving equaliser follow the beat.',
    54,
    14,
    9,
  ],
  [
    'Objection',
    'Scattergun',
    'I have something to say',
    'A jagged crystal crown flares into a fan of seven shards.',
    9,
    2.8,
    10,
  ],
  [
    'Silk Oath',
    'Pulse rifle',
    'Something borrowed',
    'Two intertwined ribbons turn around a pearl-white barrel.',
    33,
    12,
    11,
  ],
  [
    'Home Fire',
    'Lever rifle',
    'Always come home',
    'A copper hearth and flame-shaped fins cradle a single burning round.',
    12,
    3,
    12,
  ],
  [
    'Winter Bouquet',
    'Auto rifle',
    'Love in full bloom',
    'An iris of frosted petals sheds a trail of ice crystals.',
    40,
    10,
    13,
  ],
];
const $ = (s) => document.querySelector(s),
  canvas = $('canvas'),
  R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }),
  scene = new T.Scene(),
  cam = new T.PerspectiveCamera(42, 1, 0.025, 150);
const V = (...v) => new T.Vector3(...v),
  PI = Math.PI,
  { sin, cos } = Math;
scene.environment = new T.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 1.35;
const sun = new T.DirectionalLight(0xfff1d4, 2.3);
sun.position.set(-4, 7, 3);
scene.add(sun);
const edge = new T.DirectionalLight(0xb5caff, 3);
edge.position.set(1, 2, -3);
scene.add(edge);
function group(parent) {
  let g = new T.Group();
  parent.add(g);
  return g;
}
function mesh(parent, geo, m, x, y, z) {
  const a = new T.Mesh(geo, m);
  a.position.set(x, y, z);
  parent.add(a);
  return a;
}
const metal = (c, m = 0.72, r = 0.27) => new T.MeshStandardMaterial({ color: c, metalness: m, roughness: r });
const flat = (c) => new T.MeshBasicMaterial({ color: c });
const cache = [];
function build(i) {
  const [, , inscription] = data[i],
    colors = sets[i][3].split(' ').map((c) => '#' + c),
    [dark, body, white, gold] = colors.map((c) => metal(c)),
    light = flat(colors[4]),
    core = flat('#fff6cf'),
    black = metal(0x161621),
    root = group(scene),
    moving = [],
    barrel = group(root);
  const L = [3.65, 3.35, 3.85, 2.82, 3.1, 3.25, 3.55, 2.05, 4.18, 3.28, 2.91, 3.7, 3.98, 3.42][i],
    pistol = i === 7,
    heavy = [2, 3, 4, 10].includes(i),
    radius = heavy ? 0.285 : 0.19;
  const box = (x, y, z, w, h, d, m, a = 0, parent = root) => {
    let o = mesh(parent, new RoundedBoxGeometry(w, h, d, 2, Math.min(0.055, h / 4)), m, x, y, z);
    o.rotation.z = a;
    return o;
  };
  const rod = (x, y, z, r, l, m, parent = root, r2 = r) => {
    let o = mesh(parent, new T.CylinderGeometry(r, r2, l, 32), m, x, y, z);
    o.rotation.z = -PI / 2;
    return o;
  };
  const hoop = (x, y, z, r, d, m, parent = root) =>
    mesh(parent, new T.TorusGeometry(r, d, 8, 48), m, x, y, z);
  const gem = (x, y, z, r, m, parent = root) => mesh(parent, new T.IcosahedronGeometry(r, 1), m, x, y, z);
  function plate(coords, z, d, m, parent = root) {
    const path = new T.Shape(coords.map(([x, y]) => new T.Vector2(x, y)));
    return mesh(
      parent,
      new T.ExtrudeGeometry(path, { depth: d, bevelSegments: 2, bevelSize: 0.022, bevelThickness: 0.02 }),
      m,
      0,
      0,
      z - d / 2,
    );
  }
  function wire(points, m, r = 0.024, parent = root) {
    return mesh(
      parent,
      new T.TubeGeometry(new T.CatmullRomCurve3(points.map((p) => V(...p))), 40, r, 7, false),
      m,
      0,
      0,
      0,
    );
  }
  function label(text, x, y, z, w, h, m) {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 128;
    let ctx = c.getContext('2d');
    ctx.textAlign = 'center';
    ctx.font = 'italic bold 78px Georgia';
    ctx.fillStyle = 'white';
    ctx.fillText(text, 512, 89, 985);
    const map = new T.CanvasTexture(c);
    map.anisotropy = 4;
    for (let side of [-1, 1])
      mesh(
        root,
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({ map, color: m, transparent: true, depthWrite: false }),
        x,
        y,
        z * side,
      ).rotation.y = side === 1 ? 0 : PI;
  }
  // Stock, grip, trigger, receiver and machined barrel.
  if (!pistol) {
    plate(
      [
        [0.67, 0.26],
        [2.65, 0.29],
        [2.83, 0.12],
        [2.83, -0.71],
        [2.5, -0.7],
        [1.81, -0.25],
        [0.83, -0.23],
      ],
      0,
      0.47,
      dark,
    );
    box(2.79, -0.21, 0, 0.16, 1.1, 0.61, black);
    for (let side of [-1, 1]) {
      plate(
        [
          [1, 0.19],
          [2.57, 0.2],
          [2.57, -0.49],
          [2, -0.13],
          [1.18, -0.12],
        ],
        side * 0.255,
        0.05,
        body,
      );
      box(2.3, -0.28, side * 0.31, 0.73, 0.047, 0.046, gold, -0.55);
      for (let j = 0; j < 5; j++) box(1.53 + j * 0.18, 0.041, side * 0.31, 0.07, 0.185, 0.05, gold, -0.34);
    }
  }
  box(0.91, -0.78, 0, 0.48, 1.13, 0.46, black, 0.32);
  box(1.08, -1.27, 0, 0.56, 0.15, 0.52, gold, 0.32);
  for (let j = 0; j < 5; j++) box(0.85 + j * 0.045, -0.58 - j * 0.137, 0, 0.485, 0.062, 0.47, body, 0.32);
  hoop(0.29, -0.38, 0, 0.36, 0.048, gold).scale.x = 1.32;
  wire(
    [
      [0.38, -0.32, 0],
      [0.28, -0.51, 0],
      [0.39, -0.63, 0],
    ],
    black,
    0.058,
  );
  if (!pistol) {
    box(-0.49, -0.73, 0, 0.52, 0.96, 0.46, dark, -0.22);
    for (let j = 0; j < 4; j++)
      box(-0.48 - 0.042 * j, -0.69 - 0.17 * j, 0, 0.535, 0.06, 0.48, j === 3 ? gold : body, -0.22);
  }
  rod((-L - 0.25) / 2, 0, 0, radius, L - 0.25, black);
  rod(-L + 0.36, 0, 0, radius * 1.29, 0.7, body);
  for (let j = 0; j < 4; j++) rod(-L + 0.07 + 0.16 * j, 0, 0, radius * 1.38, 0.065, j === 1 ? light : gold);
  rod(-L - 0.01, 0, 0, radius * 0.8, 0.035, light);
  box(0.02, 0, 0, 2.4, 0.82, 0.72, dark);
  plate(
    [
      [-1.35, 0.23],
      [-0.97, 0.49],
      [1.01, 0.49],
      [1.36, 0.17],
      [1.13, -0.38],
      [-1.03, -0.38],
    ],
    0,
    0.76,
    body,
  );
  box(0, 0.5, 0, 1.94, 0.087, 0.49, gold);
  for (let j = 0; j < 10; j++) box(-0.9 + j * 0.2, 0.577, 0, 0.119, 0.073, 0.41, black);
  for (let side of [-1, 1]) {
    box(0.065, -0.268, 0.409 * side, 2.02, 0.16, 0.039, dark);
    box(0.04, -0.374, 0.416 * side, 2.08, 0.028, 0.04, gold);
    for (let x of [-0.97, 1.03]) gem(x, 0.16, 0.4 * side, 0.067, gold);
  }
  label(inscription, -0.01, -0.263, 0.435, 1.8, 0.16, '#fff2bf');
  // Role-specific stock changes.
  if ([1, 2, 8, 11, 13].includes(i))
    for (let sign of [-1, 1]) {
      plate(
        [
          [1.08, 0.31],
          [1.7, 0.54],
          [2.68, 0.6],
          [2.39, 0.34],
          [1.65, 0.21],
        ],
        sign * 0.28,
        0.091,
        white,
      );
      wire(
        [
          [1.13, 0.25, sign * 0.345],
          [1.8, 0.45, sign * 0.345],
          [2.47, 0.49, sign * 0.345],
        ],
        gold,
      );
    }
  if ([3, 4, 9, 10].includes(i))
    for (let n = 0; n < 5; n++) {
      box(1.72 + n * 0.22, 0.08 - n * 0.033, 0, 0.108, 0.73 + n * 0.11, 0.721, n === 0 ? gold : black, -0.22);
    }
  const mid = -(L + 1) / 2,
    span = L - 1.5;
  if (!pistol) {
    box(mid, -0.26, 0, span, 0.164, 0.45, dark);
    box(mid, -0.34, 0, span, 0.04, 0.41, gold);
    for (let j = 0; j < 9; j++) box(mid + span * (j / 10 - 0.4), -0.36, 0, 0.045, 0.11, 0.47, black);
  }
  barrel.position.x = mid;
  const wheel = (x, y, z, r, m) => {
    const a = hoop(x, y, z, r, 0.04, m, barrel);
    a.rotation.y = PI / 2;
    return a;
  };
  function fins(count, len, width, tint, tilt = 0) {
    for (let j = 0; j < count; j++) {
      let g = group(barrel);
      g.rotation.x = (2 * PI * j) / count;
      plate(
        [
          [0.45, 0.16],
          [0.07, 0.26 + width],
          [-len, 0.32 + width + tilt],
          [-0.22, 0.18],
        ],
        0,
        0.075,
        j % 2 ? tint : gold,
        g,
      );
      gem(0.06, 0.25 + width, 0, 0.056, light, g);
    }
  }
  function disc(x, y, z, r, m) {
    let a = rod(x, y, z, r, 0.09, m);
    a.rotation.set(PI / 2, 0, 0);
    return a;
  }
  function clock(x, y, z, r, n) {
    disc(x, y, z, r, dark);
    hoop(x, y, z, r, 0.039, gold);
    const g = group(root);
    g.position.set(x, y, z + 0.07);
    for (let j = 0; j < n; j++) {
      let a = (j * 2 * PI) / n;
      box(r * 0.7 * cos(a), r * 0.7 * sin(a), 0, r * 0.38, 0.041, 0.04, j % 2 ? gold : light, a, g);
    }
    gem(x, y, z + 0.11, r * 0.32, light);
    moving.push((t, k) => (g.rotation.z = t * 0.47 + k * 0.24));
  }
  let cork;
  switch (i) {
    case 0: {
      for (let side of [-1, 1]) {
        for (let j of [-1, 1]) hoop(0.51 + j * 0.137, 0.092, side * 0.452, 0.184, 0.033, gold);
        for (let j = 0; j < 6; j++)
          gem(-0.89 + j * 0.163, 0.09 + 0.096 * sin(j * 2), side * 0.437, 0.026, core);
        wire(
          Array.from({ length: 6 }, (_, j) => [-0.89 + j * 0.163, 0.09 + 0.096 * sin(j * 2), side * 0.428]),
          gold,
          0.009,
        );
      }
      rod(mid + 0.15, 0, 0, 0.287, 1.13, light);
      rod(mid - 0.535, 0, 0, 0.17, 0.29, gold, root, 0.3);
      rod(mid - 0.83, 0, 0, 0.135, 0.4, gold);
      let glass = metal(0xb46fff, 0.18, 0.09);
      glass.transparent = true;
      glass.opacity = 0.38;
      rod(mid + 0.15, 0, 0, 0.37, 1.18, glass);
      for (let j = 0; j < 34; j++) {
        let a = j * 4.3,
          b = gem(mid + 0.18 + sin(j * 8) * 0.51, 0, 0.32 * cos(a), 0.015 + (j % 4) * 0.006, core);
        moving.push((t) => {
          b.position.y = ((t * 0.23 + j * 0.157) % 0.48) - 0.24;
          b.position.z = (j % 2 ? -1 : 1) * Math.sqrt(0.323 ** 2 - b.position.y ** 2);
        });
      }
      for (let x of [mid - 0.445, mid + 0.74]) rod(x, 0, 0, 0.382, 0.084, gold);
      for (let j = 0; j < 12; j++) {
        let g = group(root);
        g.position.x = -L + 0.38;
        g.rotation.x = (j * PI) / 6;
        plate(
          [
            [-0.28, 0.18],
            [0.04, 0.41],
            [0.61, 0.49],
            [0.32, 0.18],
          ],
          0,
          0.12,
          j % 2 ? gold : metal(0xad5b16),
          g,
        );
      }
      for (let a of [-1, 1]) {
        gem(-L + 0.29, 0.12, 0.32 * a, 0.144, gold);
        gem(-L + 0.165, 0.143, 0.404 * a, 0.052, light);
        gem(-L + 0.12, -0.033, 0.286 * a, 0.155, gold);
        for (let j = -1; j <= 1; j++)
          box(-L + 0.39 + j * 0.12, 0.43, 0.09 * a, 0.085, j ? 0.19 : 0.33, 0.083, gold, -j * 0.28);
      }
      // Lion brow, cheeks and muzzle on the front of the champagne cell.
      for (const side of [-1, 1]) {
        const cheek = gem(-L + 0.08, -0.07, 0.217 * side, 0.161, gold);
        cheek.scale.set(1.3, 0.91, 1.21);
        const brow = box(-L + 0.048, 0.192, 0.211 * side, 0.24, 0.075, 0.26, gold);
        brow.rotation.x = -side * 0.32;
        gem(-L - 0.057, 0.127, 0.245 * side, 0.071, black);
        gem(-L - 0.101, 0.124, 0.245 * side, 0.043, core);
        const fang = gem(-L + 0.026, -0.19, 0.272 * side, 0.071, white);
        fang.scale.y = 1.8;
      }
      cork = rod(-L, 0, 0, 0.15, 0.23, metal(0xc68040));
      break;
    }
    case 1:
      fins(12, 0.9, 0.34, white, 0.23);
      clock(0, 0.12, 0.475, 0.39, 16);
      break;
    case 2:
      for (let side of [-1, 1]) {
        plate(
          [
            [-0.49, 0.38],
            [0.49, 0.38],
            [0.39, -0.07],
            [0, -0.41],
            [-0.39, -0.07],
          ],
          side * 0.49,
          0.09,
          gold,
        );
        for (let j = 0; j < 4; j++)
          plate(
            [
              [-0.36, 0.22 - j * 0.1],
              [-1.3, 0.59 - j * 0.156],
              [-2.85 + j * 0.41, 1.06 - j * 0.27],
              [-1.79 + j * 0.26, 0.39 - j * 0.17],
            ],
            side * 0.47,
            0.05,
            j % 2 ? gold : white,
          );
      }
      gem(0, 0.08, 0.57, 0.2, light);
      break;
    case 3:
      for (let j = -1; j <= 1; j++) rod(mid, j * 0.25, 0, 0.145, 1.73, gold);
      for (let j = 0; j < 5; j++)
        wire(
          [
            [-0.93 + j * 0.42, 0.43, 0],
            [-1.12 + j * 0.42, 0.73, 0.1],
            [-1.58 + j * 0.42, 0.97, 0.17],
          ],
          white,
          0.088,
        );
      fins(5, 0.9, 0.24, white, 0.41);
      break;
    case 4:
      for (let j = 0; j < 6; j++) {
        let u = group(barrel);
        u.rotation.x = (j * PI) / 3;
        rod(0, 0.32, 0, 0.093, 1.72, gold, u);
      }
      for (let j = 0; j < 7; j++) box(-0.76 + j * 0.251, 0.09, 0.417, 0.127, 0.36, 0.047, light, -0.35);
      moving.push((t) => (barrel.rotation.x = t * 2));
      break;
    case 5:
      for (let a of [-1, 1]) {
        plate(
          [
            [0.05 * a, 0.31],
            [0.33 * a, 0.56],
            [0.64 * a, 0.33],
            [0.56 * a, 0.1],
            [0.04 * a, -0.33],
            [0.18 * a, 0.014],
          ],
          0.51,
          0.07,
          gold,
        );
        wire(
          [
            [0.02, 0.38, 0.58],
            [-0.05, 0.16, 0.58],
            [0.1, -0.02, 0.58],
            [0, -0.32, 0.58],
          ],
          light,
        );
        plate(
          [
            [-1, 0.24],
            [-2.78, a * 0.81],
            [-2.43, a * 0.31],
            [-1.17, -0.19],
          ],
          0,
          0.28,
          body,
        );
      }
      break;
    case 6:
      for (let j = 0; j < 3; j++) {
        let a = wheel((j - 1) * 0.5, 0, 0, 0.59, j === 0 ? white : gold);
        a.rotation.x = j;
        moving.push((t) => (a.rotation.z = t * (j + 1) * 0.8));
      }
      clock(0, 0.1, 0.47, 0.37, 12);
      break;
    case 7:
      rod(-0.28, 0.08, 0, 0.586, 1.24, black);
      barrel.position.set(-0.28, 0.08, 0);
      for (let j = 0; j < 6; j++) {
        let g = group(barrel);
        g.rotation.x = (j * PI) / 3;
        rod(0, 0.54, 0, 0.16, 0.91, gold, g);
      }
      gem(-1.7, 0.26, 0, 0.096, white);
      moving.push((t, k, n) => (barrel.rotation.x = ((n - k) * PI) / 3));
      break;
    case 8:
      rod(-0.16, 0.96, 0, 0.265, 2.41, black);
      for (let x of [-1.41, -1.24, 0.76, 1.02]) rod(x, 0.96, 0, 0.36, 0.14, gold);
      rod(-1.51, 0.96, 0, 0.299, 0.06, light);
      box(0, 0.69, 0, 1.17, 0.23, 0.35, white);
      clock(0, 0.065, 0.45, 0.45, 9);
      break;
    case 9:
      for (let x of [-0.79, 0.79]) clock(x, 0.094, 0.46, 0.326, 9);
      for (let j = 0; j < 9; j++) {
        let b = box(-0.38 + j * 0.093, 0.09, 0.45, 0.063, 0.36, 0.04, light);
        moving.push((t) => (b.scale.y = 0.61 + 0.46 * sin(t * 10 + j)));
      }
      for (let j = 0; j < 6; j++) wheel((j - 3) * 0.22, 0, 0, 0.34, j % 2 ? gold : light);
      break;
    case 10:
      fins(9, 1.18, 0.2, white, 0.39);
      for (let j = -3; j <= 3; j++) {
        let a = gem(j * 0.32, 0.61, 0.14, 0.2, j % 2 ? gold : light);
        a.scale.y = 2.9 - 0.55 * Math.abs(j);
        a.rotation.z = -j * 0.175;
      }
      break;
    case 11:
      for (let n = 0; n < 2; n++)
        wire(
          Array.from({ length: 42 }, (_, j) => [
            j * 0.052 - 1,
            0.319 * cos(j * 0.28 + n * PI),
            0.319 * sin(j * 0.28 + n * PI),
          ]),
          n ? white : gold,
          0.083,
          barrel,
        );
      moving.push((t) => (barrel.rotation.x = t * 3));
      for (let j = -3; j <= 3; j++) gem(j * 0.24, 0.1 + 0.13 * cos(j), 0.456, 0.125, white);
      break;
    case 12:
      hoop(1.53, -0.63, 0, 0.41, 0.058, gold).scale.x = 1.55;
      for (let j = 0; j < 8; j++)
        plate(
          [
            [-1.3 + j * 0.3, 0.04],
            [-1.58 + j * 0.3, 0.83 + 0.22 * sin(j)],
            [-0.99 + j * 0.3, 0.41],
          ],
          0.45,
          0.09,
          j % 2 ? gold : body,
        );
      clock(0, 0.059, 0.54, 0.28, 9);
      break;
    case 13:
      fins(9, 1.045, 0.29, white, 0.18);
      for (let j = 0; j < 9; j++) {
        let a = (j * PI) / 4.5,
          b = gem(0.29 * cos(a), 0.11 + 0.29 * sin(a), 0.48, 0.112, white);
        b.scale.x = 1.85;
        b.rotation.z = a;
      }
      gem(0, 0.1, 0.5, 0.156, light);
      moving.push((t) => (barrel.rotation.x = t * 0.66));
      break;
  }
  // The support arm stays in camera space while the wrist follows recoil.
  const arm = group(root),
    wrist = V(-1.44, -0.57, 0.09),
    elbow = V(-0.1, -0.97, 3.24);
  function cuff(a, b, r, m) {
    const u = wrist.clone().lerp(elbow, a),
      v = wrist.clone().lerp(elbow, b);
    const o = mesh(arm, new T.CylinderGeometry(r * 1.1, r, u.distanceTo(v), 10), m, 0, 0, 0);
    o.position.lerpVectors(u, v, 0.5);
    o.quaternion.setFromUnitVectors(V(0, 1, 0), v.sub(u).normalize());
  }
  for (const args of [
    [0, 1.85, 0.39, black],
    [0.15, 0.23, 0.44, gold],
    [0.24, 0.28, 0.44, light],
    [0.29, 0.63, 0.465, body],
    [0.64, 0.68, 0.49, white],
    [0.69, 0.73, 0.5, gold],
    [0.74, 1.85, 0.5, dark],
  ])
    cuff(...args);
  for (let n = 0; n < 4; n++)
    box(-1.89 + n * 0.17, -0.31, 0.255, 0.16, 0.45, 0.22, n === 2 ? gold : black, 0, arm);
  box(-1.62, -0.53, 0, 0.77, 0.31, 0.68, black, 0, arm);
  moving.push(() => (arm.visible = range && !pistol));
  const spark = gem(0, 0, 0, 0.036, light);
  moving.push((t) => spark.position.set(-0.9 + 1.8 * ((t * 0.48) % 1), -0.365, 0.453));
  return { root, L, moving, cork, colors, pistol };
}
const arena = group(scene),
  game = { ps1: { res: { value: new T.Vector2(1100, 640) } } },
  cult = new Cult(game);
const swarm = new Swarm(game, cult, 21, {
  uniforms: {},
  glsl: 'vec3 mist(vec3 c,vec3 w,float a){return mix(c,vec3(.12,.12,.21),smoothstep(6.,24.,length(w))*.65);}',
});
arena.add(swarm.root);
const floor = mesh(arena, new T.PlaneGeometry(60, 60), metal(0x12172d, 0.23, 0.71), 0, -1.55, -8);
floor.rotation.x = -PI / 2;
const grid = new T.GridHelper(60, 30, 0xf5d294, 0x858bbe);
grid.position.y = -1.54;
grid.position.y = -1.54;
arena.add(grid);
for (let j = 0; j < 15; j++)
  for (let a of [-1, 1]) {
    mesh(arena, new T.BoxGeometry(1, 3, 1), metal(0x303854), a * 7, 0, -2 * j);
    mesh(arena, new T.BoxGeometry(0.06, 2.1, 0.06), flat(0x53cdff), a * 6.49, 0.1, -2 * j);
  }
const stars = new T.BufferGeometry().setFromPoints(
  Array.from({ length: 2000 }, () =>
    V(Math.random() * 80 - 40, Math.random() * 25 - 2, -25 - Math.random() * 12),
  ),
);
scene.add(new T.Points(stars, new T.PointsMaterial({ size: 0.047, color: 0x999aba })));
const enemy = Array.from({ length: 21 }, (_, j) => ({
  x: ((j % 7) - 3) * 1.71,
  z: -6 - 4 * Math.floor(j / 7),
  hit: 0,
  hp: 3,
}));
let i = 0,
  item,
  range = false,
  ammo = 0,
  t = 0,
  held = false,
  burst = 0,
  due = 0,
  shot = -5,
  reloadAt = -5,
  yaw = -0.29,
  pitch = 0.19,
  zoom = 1,
  drag = null,
  audio,
  kills = 0,
  hit = -5,
  impact = V();
const muzzle = group(scene),
  lens = new T.PointLight(0xffdd99, 0, 5);
muzzle.add(lens);
const rays = [],
  bits = [];
for (let j = 0; j < 7; j++)
  rays.push(mesh(scene, new T.CylinderGeometry(0.009, 0.019, 1, 6), flat(0xffffff), 0, 0, 0));
for (let j = 0; j < 32; j++) bits.push(mesh(scene, new T.OctahedronGeometry(0.027), flat(0xffffff), 0, 0, 0));
for (let j = 0; j < 10; j++) {
  const g = mesh(muzzle, new T.OctahedronGeometry(1), flat(j % 2 ? 0xffedd1 : 0xffffff), 0, 0, 0);
  g.scale.set(0.35 + 0.19 * sin(j * 6), 0.034, 0.035);
  g.rotation.z = (j * PI) / 10;
}
function sound(type) {
  if (!audio) return;
  let a = audio.currentTime;
  for (let j = 0; j < 3; j++) {
    const osc = audio.createOscillator(),
      env = audio.createGain(),
      n = a + j * 0.008;
    osc.type = ['sine', 'triangle', 'sawtooth'][j];
    let freq = type === 'pop' ? 640 : type === 'load' ? 210 : type === 'hit' ? 1180 : 235 + i * 19;
    osc.frequency.setValueAtTime(freq * [1, 2, 4][j], n);
    osc.frequency.exponentialRampToValueAtTime(type === 'load' ? 980 : 54 + j * 39, n + 0.115);
    env.gain.setValueAtTime((type === 'hit' ? 0.025 : 0.16) / (j + 1), n);
    env.gain.exponentialRampToValueAtTime(0.0001, n + 0.21);
    osc.connect(env).connect(audio.destination);
    osc.start(n);
    osc.stop(n + 0.23);
  }
}
function unlock() {
  if (!audio && window.AudioContext) audio = new AudioContext();
  audio?.resume();
}
function reload() {
  if (t - reloadAt < 1.05) return;
  reloadAt = t;
  burst = 0;
  sound(i === 0 ? 'pop' : 'load');
}
function choose(j) {
  if (item) item.root.visible = false;
  i = (j + 14) % 14;
  item = cache[i] ??= build(i);
  item.root.visible = true;
  const [name, type, , desc, capacity, rate] = data[i];
  ammo = capacity;
  shot = reloadAt = hit = -5;
  burst = 0;
  held = false;
  due = t;
  kills = 0;
  zoom = 1;
  yaw = -0.27;
  pitch = 0.19;
  $('#app').style.setProperty('--ink', item.colors[4]);
  $('#role').textContent = String(i + 1).padStart(2, '0') + '   /   ' + sets[i][4];
  $('h1').textContent = name;
  $('#spec').textContent = type + '   ·   ' + capacity + ' rounds   ·   ' + rate * 60 + ' RPM';
  $('#style').textContent = sets[i][2] + '   /   Signature';
  $('#detail').textContent = desc;
  const btns = [...document.querySelectorAll('nav button')];
  btns.forEach((b, n) => b.classList.toggle('on', n === i));
  btns[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
sets.forEach((s, n) => {
  let b = document.createElement('button');
  b.title = s[4] + ' — ' + data[n][0];
  b.setAttribute('aria-label', b.title);
  b.innerHTML = '<img draggable="false" alt="" src="' + portraits[n] + '">';
  b.onclick = () => choose(n);
  $('nav').append(b);
});
function mode(r) {
  scene.background = r ? new T.Color(0x171833) : null;
  range = r;
  arena.visible = r;
  $('#mark').hidden = !r;
  $('aside').hidden = r;
  $('#range').classList.toggle('on', r);
  $('#inspect').classList.toggle('on', !r);
  canvas.style.cursor = r ? 'crosshair' : 'grab';
  $('#tip').textContent = 'Drag to rotate · Scroll to zoom';
  shot = -5;
  burst = 0;
  held = false;
  hit = -5;
}
$('#inspect').onclick = () => mode(false);
$('#range').onclick = () => mode(true);
$('#prev').onclick = () => choose(i - 1);
$('#next').onclick = () => choose(i + 1);
$('#reload').onclick = () => {
  unlock();
  reload();
};
function fire() {
  unlock();
  held = true;
  if (!ammo) reload();
  else if (t - reloadAt >= 1.05 && t >= due) shoot();
}
$('#fire').onpointerdown = (e) => {
  e.preventDefault();
  $('#fire').setPointerCapture(e.pointerId);
  fire();
};
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  if (range) fire();
  else drag = [e.clientX, e.clientY];
};
canvas.onpointermove = (e) => {
  if (drag) {
    yaw += (e.clientX - drag[0]) * 0.012;
    pitch = Math.max(-1.48, Math.min(1.48, pitch + (e.clientY - drag[1]) * 0.012));
    drag = [e.clientX, e.clientY];
  }
};
canvas.onwheel = (e) => {
  if (!range) zoom = Math.min(1.8, Math.max(0.6, zoom * Math.exp(-e.deltaY * 0.001)));
};
window.onblur =
  window.onpointercancel =
  window.onpointerup =
    () => {
      held = false;
      drag = null;
    };
window.onkeydown = (e) => {
  if (e.code === 'Space') e.preventDefault();
  if (e.repeat) return;
  if (e.code === 'Space') fire();
  if (e.code === 'KeyR') {
    unlock();
    reload();
  }
  if (e.key === 'ArrowLeft') choose(i - 1);
  if (e.key === 'ArrowRight') choose(i + 1);
};
window.onkeyup = (e) => {
  if (e.code === 'Space') held = false;
};
function shoot() {
  const pulse = [1, 6, 11].includes(i) ? 3 : i === 5 ? 2 : 1;
  if (!burst) burst = pulse;
  burst--;
  ammo--;
  shot = t;
  due = t + (pulse > 1 && !burst ? 0.29 : 1 / data[i][5]);
  sound('shot');
  if (range) {
    const e = enemy.filter((e) => e.x === 0).sort((a, b) => b.z - a.z)[0];
    impact.set(0, -0.37, e.z + 0.3);
    e.hit = 1;
    hit = t;
    e.hp -= data[i][5] < 5 ? 3 : 1;
    if (e.hp <= 0) {
      kills++;
      e.hp = 3;
      e.z = Math.min(...enemy.filter((o) => o.x === 0).map((o) => o.z)) - 3.4;
      e.z = Math.max(-19, e.z);
      sound('hit');
    }
  }
}
choose(0);
mode(false);
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.15, (now - last) / 1000);
  last = now;
  t += dt;
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  if (w && h && (canvas.width !== w || canvas.height !== h)) {
    R.setSize(w, h, false);
    cam.aspect = w / h;
  }
  let age = t - reloadAt;
  if (age >= 1.05 && reloadAt >= 0) {
    ammo = data[i][4];
    reloadAt = -5;
    sound('load');
  }
  if (age >= 1.05 && (held || burst) && t >= due) {
    if (ammo) shoot();
    else reload();
  }
  let u = t - shot,
    k = Math.exp(-u * 20),
    loading = age < 1.05 ? sin((age * PI) / 1.05) : 0;
  $('#ammo').textContent = loading ? '···' : String(ammo).padStart(2, '0') + ' / ' + data[i][4];
  const { root, L, cork, colors, moving, pistol } = item;
  cam.fov = range ? 62 : 40;
  cam.updateProjectionMatrix();
  if (range) {
    cam.position.set(0, 0, 0);
    cam.rotation.x = -0.067 + 0.016 * k;
    root.scale.setScalar(0.153);
    root.rotation.set(
      0.025 + 0.55 * loading,
      -PI / 2 + 0.201 * Math.min(1, cam.aspect) + 0.53 * loading,
      -0.093 - 0.055 * k,
      'YXZ',
    );
    root.position.set(
      0.276 * Math.min(1, cam.aspect),
      -0.257 + 0.005 * sin(5 * t) - 0.06 * loading,
      -0.72 + 0.042 * k,
    );
    cult.time.value = t * 1.7;
    swarm.begin();
    for (let [j, e] of enemy.entries()) {
      e.z += dt * (2.9 + sin(j) * 0.45);
      if (e.z > -3.45) e.z = -15;
      e.hit *= Math.exp(-dt * 7);
      const a = e.hit * 0.69;
      swarm.put(
        V(
          e.x + (e.x ? 0.29 * sin(4 * t + j) : 0),
          -1.53 + Math.max(0, sin(t * 5 + j)) * 0.14,
          e.z - 0.85 * e.hit,
        ),
        V(0, sin(a), cos(a)),
        V(0, cos(a), -sin(a)),
        1,
        1,
        j * 0.073,
        true,
      );
    }
    swarm.end();
    $('#tip').textContent = 'Auto aim   ·   ' + kills + ' down';
    $('#mark').textContent = t - hit < 0.09 ? '×' : '+';
  } else {
    cam.position.set(0, 0, Math.max(6.6, ((L + (pistol ? 2 : 3.35)) * 1.8) / cam.aspect) / zoom);
    cam.rotation.x = 0;
    root.scale.setScalar(1);
    root.rotation.set(pitch + loading * 0.34, yaw + 0.05 * sin(t * 0.7), -0.04 * k + 0.2 * loading, 'YXZ');
    root.position.set((L - (pistol ? 1.55 : 2.8)) * 0.44 + 0.17 * k, -0.02 + 0.042 * sin(1.7 * t), 0);
  }
  for (const fn of moving) fn(t, k, data[i][4] - ammo);
  if (cork) {
    cork.visible = age < 0.87;
    cork.position.set(-L - age * 2, age * 2.8 - 3.7 * age ** 2, 0);
    cork.rotation.z = age * 9;
  }
  const from = root.localToWorld(V(-L - 0.08, 0, 0)),
    end = range ? impact : root.localToWorld(V(-L - 3.5, 0, 0));
  muzzle.position.copy(from);
  muzzle.rotation.z = i * 0.413 + t * 1.5;
  muzzle.children.slice(1).forEach((star, n) => {
    star.material.color.set(i === 0 ? '#fff2bb' : n % 2 ? '#ffffff' : colors[4]);
    star.scale.x = 0.26 + (i % 4) * 0.064 + 0.13 * sin(n * 3 + i);
  });
  muzzle.visible = u < 0.092;
  muzzle.scale.setScalar((range ? 0.32 : 1) * (0.46 + 1.32 * k));
  lens.intensity = (range ? 0.32 : 4) * k;
  lens.color.set(i === 0 ? '#ffdd88' : colors[4]);
  const pellet = i === 3 ? 5 : i === 10 ? 7 : 1;
  rays.forEach((a, n) => {
    a.visible = n < pellet && u < 0.093;
    if (!a.visible) return;
    const b = end.clone();
    if (n) {
      b.x += range ? sin(n * 4) * 0.52 : 0;
      b.y += cos(n * 4) * 0.54;
    }
    a.position.lerpVectors(from, b, 0.5);
    a.scale.set(i === 8 ? 3 : 1, b.distanceTo(from), i === 8 ? 3 : 1);
    a.quaternion.setFromUnitVectors(V(0, 1, 0), b.sub(from).normalize());
    a.material.color.set(colors[4]);
  });
  bits.forEach((a, j) => {
    const pop = i === 0 && age < 0.61,
      d = pop ? age : u;
    a.visible = d < 0.44;
    if (!a.visible) return;
    const b = range && !pop ? end : from;
    a.position
      .copy(b)
      .addScaledVector(
        V(
          sin(j * 17) * (range ? 2 : -2) - (!range ? 1.7 : 0),
          cos(j * 6.6) * 2 + (pop ? 1.6 : 0),
          sin(j * 15) * 2,
        ),
        d,
      );
    if ([6, 9, 13].includes(i) && !pop) {
      const angle = (j * PI) / 16,
        radius = d * (i === 9 ? 3 : 1.9);
      a.position.set(b.x + cos(angle) * radius, b.y + sin(angle) * radius, b.z + 0.2 * sin(i * angle));
    }
    if (i === 4 || i === 12) a.position.y += d * 2.5;
    a.position.y -= d * d * 3;
    a.material.color.set(j % 4 ? colors[4] : '#fff8de');
    a.scale.setScalar((1 - d / 0.45) * (range ? 0.83 : 1.2));
    a.scale.y *= 1 + (i % 4);
    a.rotation.z = t * 6 + j;
  });
  R.render(scene, cam);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
