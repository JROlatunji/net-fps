// What makes each guest's armour theirs: shoulders, hat, what's on the chest, and a cloak or a robe. The other agent's (animations/party-transformations/src/transform.js, on
// claude/party-transformations), shape for shape and number for number; what the shapes are made of is ours (whittle.js). So don't tidy it: that way what they change can be brought over
// again. regalia.js puts it on, with the rest. id: which one, counted from 1, in the order of guns.js ARMS. Jamal's (1) are regalia.js's own.
/* eslint-disable */
import * as T from 'three';
import { STUFF, V, ball, box as boxShape, cone, group, hoop, mesh, rings, slab, tube } from './whittle.js';

const { sin, cos, abs, PI, floor } = Math;
const tau = PI * 2;
const Y = V(0, 1, 0);
const rnd = (i) => { const x = sin(i * 34.676 + 78.25) * 27632.813; return x - floor(x); };

// bit(bone, where, s in that it's on, where from, which side): somewhere to put a piece; belt: the front of the waist; crest: the middle of the chest. Gives back what moves in it, by itself
export function signature(id, { bit, belt, crest }) {
  const { dark: plum, body: purple, white: steel, gold, trim: edge, cloth, light: lightMat, core: ivory, black } = STUFF;
  const deep = black;
  const hunter = id >= 6 && id <= 9,
    robe = id >= 10;
  const animateParts = [];
  const orb = (p, m, x, y, z, a, b = a, c = a) => { const o = mesh(p, ball(Math.max(a, b, c) > 0.05 ? 7 : 5), m, x, y, z); o.scale.set(a, b, c); return o; };
  const box = (p, m, x, y, z, a, b, d) => mesh(p, boxShape(a, b, d), m, x, y, z);
  // (nothing thinner than you can see: there are only 240 lines of it)
  const line = (p, m, points, r) => mesh(p, tube(points, Math.max(0.009, r)), m);
  const shape = (p, m, pts, z, d = 0.008) => mesh(p, slab(pts, Math.max(d, 0.012)), m, 0, 0, z);
  const loft = (p, m, list) => mesh(p, rings(list), m);
  const ring = (p, r, d, m) => { const o = mesh(p, hoop(r, Math.max(0.008, d)), m); o.rotation.x = -PI * 0.5; return o; };
  function spike(parent, mat, start, end, r) {
    const a = V(...start), b = V(...end);
    const o = mesh(parent, cone(r, a.distanceTo(b)), mat, ...a.clone().lerp(b, 0.5).toArray());
    o.quaternion.setFromUnitVectors(Y, b.sub(a).normalize());
    return o;
  }
  for (const i of [-1, 1]) {
    const pauldron = bit('Spine', [i * 0.283, 0.324, 0], 4.15 + i * 0.065, [i * 1.37, 1.12, -0.48], i);
    pauldron.scale.x = i;
    shoulder(group(pauldron), i);
  }
  // Each shoulder uses a mirrored local frame. Extra pieces travel in on their own paths.
  function shoulder(g, i) {
    if (id === 2) {
      for (let j = 0; j < 4; j++) {
        let f = group(g, 0.044 * j, 0.095 - 0.056 * j, -0.008 * j);
        f.rotation.z = -0.13 * j;
        loft(f, j % 2 ? gold : edge, [
          [-0.064, 0.102, 0.139],
          [0, 0.152, 0.182],
          [0.042, 0.111, 0.121, 0.012],
          [0.114, 0.008, 0.012, 0.126],
        ]);
        orb(f, deep, 0.066, 0.009, 0.167, 0.034, 0.021, 0.01);
        orb(f, lightMat, 0.066, 0.009, 0.178, 0.018, 0.008, 0.007);
      }
    } else if (id === 3) {
      orb(g, steel, 0.028, 0, 0, 0.174, 0.199, 0.187);
      for (let j = 0; j < 5; j++)
        spike(
          g,
          j % 2 ? steel : gold,
          [0.07, 0.046, 0.01 + j * 0.029],
          [0.207 - 0.02 * j, -0.15 - 0.024 * j, 0.036 + j * 0.03],
          0.064,
        );
      orb(g, deep, 0.009, 0.008, 0.16, 0.092, 0.107, 0.037);
      orb(g, gold, 0.01, 0.007, 0.19, 0.068, 0.081, 0.017);
      orb(g, lightMat, 0.01, 0.012, 0.205, 0.044, 0.013, 0.008);
    } else if (id === 4) {
      loft(g, deep, [
        [-0.165, 0.119, 0.128],
        [0.027, 0.17, 0.191],
        [0.124, 0.093, 0.127],
      ]);
      for (let j = 0; j < 6; j++) {
        let z = j * 0.061 - 0.151;
        spike(g, steel, [0.012, -0.055, z], [0.076 + 0.055 * sin(j * 1.42), 0.17 + 0.135 * rnd(j), z - 0.037], 0.081);
        spike(g, gold, [0.055, -0.011, z], [0.186, -0.114 - 0.052 * rnd(j), z], 0.056);
      }
    } else if (id === 5) {
      for (let j = 0; j < 3; j++) {
        let f = group(g, 0.016 * j, 0.12 - 0.094 * j, 0);
        loft(f, black, [
          [-0.08, 0.159, 0.172],
          [0.012, 0.171, 0.187],
          [0.056, 0.133, 0.134],
        ]);
        loft(f, lightMat, [
          [-0.078, 0.164, 0.177],
          [-0.067, 0.165, 0.177],
        ]);
        box(f, steel, 0.08, 0.01, 0.17, 0.091, 0.046, 0.023);
      }
    } else {
      otherShoulder(g, i);
    }
  }
  function gem(p, m, x, y, z, w, h) {
    shape(
      p,
      m,
      [
        [x - w, y],
        [x, y + h],
        [x + w, y],
        [x, y - h],
      ],
      z,
      0.003,
      0.001,
    );
  }
  if (id > 1) {
    const hat = bit('Head', [0, 0.112, 0], 4.32, [0, 1.12, -0.4]);
    const chestMark = group(crest, 0, 0, -0.013);
    if (id === 2) {
      for (let i of [-1, 1]) {
        spike(hat, gold, [0.109 * i, 0.071, 0], [0.214 * i, 0.248, -0.094], 0.064);
        spike(hat, edge, [0.091 * i, 0.099, 0.086], [0.078 * i, 0.219, 0.073], 0.043);
        shape(
          chestMark,
          edge,
          [
            [0, -0.085],
            [i * 0.174, 0.087],
            [i * 0.041, 0.034],
            [0, 0.054],
          ],
          0,
        );
      }
      gem(hat, lightMat, 0, 0.137, 0.12, 0.021, 0.045);
      gem(chestMark, plum, 0, 0, 0.014, 0.045, 0.069);
      gem(chestMark, lightMat, 0, 0, 0.021, 0.023, 0.045);
    } else if (id === 3) {
      for (let i of [-1, 1]) {
        spike(hat, plum, [i * 0.114, 0.04, 0], [i * 0.135, 0.204, 0.033], 0.056);
        for (let j = 0; j < 4; j++)
          spike(
            chestMark,
            j % 2 ? steel : gold,
            [0.028 * i, 0.021, 0.001],
            [i * (0.151 - j * 0.024), 0.069 - j * 0.058, 0.011],
            0.034,
          );
      }
      gem(chestMark, gold, 0, -0.011, 0.034, 0.062, 0.092);
      orb(chestMark, lightMat, 0, 0.004, 0.05, 0.039, 0.011, 0.01);
    } else if (id === 4) {
      for (let i of [-1, 1]) {
        line(
          hat,
          steel,
          [
            [i * 0.11, 0.023, 0],
            [i * 0.216, 0.092, 0],
            [i * 0.211, 0.204, -0.027],
            [i * 0.183, 0.264, 0],
          ],
          0.022,
        );
        for (let j = 0; j < 4; j++)
          line(
            chestMark,
            steel,
            [
              [i * (0.158 - j * 0.009), 0.091 - j * 0.042, -0.064],
              [i * 0.098, 0.057 - j * 0.04, -0.012],
              [i * 0.024, 0.021 - j * 0.037, 0.005],
            ],
            0.013,
          );
      }
      gem(chestMark, lightMat, 0, 0, 0, 0.013, 0.11);
    } else if (id === 5) {
      shape(
        chestMark,
        lightMat,
        [
          [-0.127, 0.075],
          [0.127, 0.075],
          [0.107, 0.03],
          [0.046, 0.03],
          [0, -0.114],
          [-0.046, 0.03],
          [-0.103, 0.03],
        ],
        0,
      );
      for (let j = 0; j < 9; j++) {
        let f = spike(
          hat,
          j % 2 ? lightMat : gold,
          [(rnd(j) - 0.5) * 0.13, 0.217, -0.036],
          [(rnd(j) - 0.5) * 0.11, 0.297 + rnd(23 + j) * 0.104, -0.075],
          0.026,
        );
        let y = f.position.y;
        animateParts.push((t) => {
          f.position.y = y + 0.022 * sin(11 * t + j);
          f.scale.y = 1 + 0.24 * cos(t * 16 + j);
        });
      }
    } else {
      mantles(hat, chestMark);
    }
    if (id < 6) {
      let h = loft(hat, gold, [
        [0.073, 0.131, 0.129],
        [0.092, 0.137, 0.128],
        [0.104, 0.119, 0.125],
      ]);
    }
  }
  function otherShoulder(g, i) {
    if (id === 6) {
      for (let j = 0; j < 3; j++) {
        loft(g, j % 2 ? steel : deep, [
          [-0.124 + j * 0.063, 0.103, 0.146, 0.063 - j * 0.02],
          [-0.06 + j * 0.063, 0.14, 0.16, 0.034 - j * 0.015],
          [0.006 + j * 0.063, 0.089, 0.125],
        ]);
        spike(g, steel, [0.118, -0.028 + j * 0.054, 0], [0.234 - j * 0.02, 0.021 + j * 0.094, -0.048], 0.04);
      }
    } else if (id === 7) {
      orb(g, plum, 0.008, 0, 0, 0.134, 0.122, 0.144);
      let orbit = ring(g, 0.178, 0.009, lightMat);
      orbit.rotation.z = 0.59;
      animateParts.push((t) => {
        orbit.rotation.y = t * 1.5;
      });
    } else if (id === 8) {
      for (let j = 0; j < 4; j++)
        loft(g, j === 0 ? gold : cloth, [
          [-0.144 + j * 0.07, 0.142 - j * 0.009, 0.162, 0.021],
          [-0.065 + j * 0.07, 0.109 - j * 0.012, 0.141],
        ]);
      for (let j = 0; j < 3; j++) orb(g, edge, 0.042 * j - 0.042, 0.05, 0.15, 0.01);
    } else if (id === 9) {
      for (let j = 0; j < 3; j++) {
        const wing = group(g, 0.042 * j, 0.074 - 0.054 * j, 0);
        loft(wing, j === 1 ? gold : steel, [
          [-0.085, 0.08, 0.111],
          [0, 0.137, 0.156],
          [0.069, 0.05, 0.092, 0.064],
          [0.103, 0.003, 0.005, 0.137],
        ]);
      }
    } else if (id === 10) {
      orb(g, plum, -0.021, 0, 0, 0.142, 0.122, 0.15);
      for (let j = 0; j < 4; j++)
        line(
          g,
          gold,
          [
            [0.129, 0.07 - j * 0.044, 0],
            [0.02, 0.093 - j * 0.044, 0.152],
            [-0.106, 0.046 - j * 0.044, 0.122],
          ],
          0.012,
        );
    } else if (id === 11) {
      for (let j = 0; j < 4; j++)
        spike(g, j % 2 ? steel : purple, [0, -0.06, 0.015], [0.27 - 0.024 * j, 0.096 + j * 0.059, -0.09 + j * 0.062], 0.076);
      orb(g, lightMat, 0.038, 0.02, 0.129, 0.049, 0.039, 0.014);
    } else if (id === 12) {
      orb(g, steel, 0.008, 0.012, 0, 0.11, 0.161, 0.131);
      for (let j = 0; j < 3; j++)
        line(
          g,
          gold,
          [
            [-0.09, 0.08 - 0.021 * j, 0.109],
            [0.058, 0.065 - 0.03 * j, 0.135],
            [0.157, 0.111 - 0.027 * j, 0.02],
          ],
          0.009,
        );
    } else if (id === 13) {
      orb(g, deep, 0, 0, 0, 0.14, 0.121, 0.151);
      for (let j = 0; j < 5; j++)
        spike(
          g,
          j % 2 ? gold : steel,
          [0.055, -0.061, -0.104 + j * 0.05],
          [0.212, 0.153 + 0.052 * sin(j * 9), -0.125 + j * 0.064],
          0.05,
        );
    } else {
      for (let j = 0; j < 13; j++)
        orb(g, steel, 0.163 * sin(j * 0.33) - 0.033, 0.081 + 0.04 * cos(j * 4), 0.15 * cos(j * 0.33), 0.067, 0.108, 0.066);
    }
  }
  function mantles(hat, mark) {
    const mantle = bit('Spine', [0, 0.294, -0.146], 3.18, [0.3, 0.54, -0.66]);
    const cloak = group(mantle);
    for (let side of [-1, 1]) {
      let panel = group(cloak);
      panel.scale.x = side;
      let hem = robe ? 1.2 : id === 8 ? 1.19 : 0.85;
      let m = id === 14 || id === 12 ? steel : cloth;
      shape(
        panel,
        m,
        [
          [0, 0.014],
          [0.157, 0.027],
          [0.302, -hem * 0.66],
          [0.337, -hem],
          [0.152, -hem + 0.094],
          [-0.008, -hem + 0.03],
        ],
        -0.067,
        0.008,
      );
      line(
        panel,
        gold,
        [
          [0.149, 0, -0.084],
          [0.29, -hem * 0.67, -0.084],
          [0.329, -hem, -0.084],
        ],
        0.009,
      );
      if (robe) {
        let skirt = group(belt);
        skirt.scale.x = side;
        shape(
          skirt,
          m,
          [
            [0.02, 0],
            [0.153, 0],
            [0.342, -0.728],
            [0.159, -0.797],
            [0.075, -0.472],
          ],
          0.155,
          0.011,
        );
        line(
          skirt,
          gold,
          [
            [0.018, 0, 0.18],
            [0.062, -0.346, 0.18],
            [0.16, -0.798, 0.18],
          ],
          0.008,
        );
        for (let j = 0; j < 4; j++) gem(skirt, j % 2 ? gold : purple, 0.102 + j * 0.026, -0.22 - j * 0.13, 0.172, 0.023, 0.048);
      }
    }
    animateParts.push((t, f = 0) => {
      cloak.rotation.x = 0.11 + f * 0.55 + 0.069 * sin(4 * t);
      cloak.rotation.z = 0.065 * sin(3 * t + id);
    });
    if (hunter) {
      loft(hat, deep, [
        [-0.164, 0.175, 0.134, 0, -0.1],
        [0.018, 0.151, 0.135, 0, -0.077],
        [0.154, 0.149, 0.155, 0, -0.048],
        [0.207, 0.043, 0.061, 0, -0.02],
      ]);
      if (id !== 8) {
        let path = [
          [-0.138, -0.109, 0.045],
          [-0.157, 0.064, 0.059],
          [-0.093, 0.153, 0.096],
          [0, 0.184, 0.122],
          [0.093, 0.153, 0.096],
          [0.157, 0.064, 0.059],
          [0.138, -0.109, 0.045],
        ];
        line(hat, cloth, path, 0.035);
        line(
          hat,
          id === 7 ? lightMat : steel,
          path.map(([x, y, z]) => [x, y, z + 0.035]),
          0.007,
        );
      }
    }
    if (id === 6) {
      // A skull at the collar, with a broken red halo behind the hood.
      orb(mark, steel, 0, 0.013, 0, 0.072, 0.074, 0.031);
      for (let i of [-1, 1]) orb(mark, lightMat, i * 0.032, 0.015, 0.032, 0.022, 0.014, 0.006);
      for (let i = -2; i <= 2; i++) box(mark, steel, i * 0.016, -0.047, 0.016, 0.012, 0.046, 0.016);
      for (let i of [-1, 1])
        line(
          hat,
          lightMat,
          [
            [i * 0.202, -0.038, -0.072],
            [i * 0.194, 0.105, -0.072],
            [i * 0.122, 0.191, -0.072],
            [i * 0.04, 0.221, -0.072],
          ],
          0.006,
        );
    } else if (id === 7) {
      let orbit = group(mark);
      for (let j = 0; j < 3; j++) {
        let band = ring(orbit, 0.112, 0.004, j === 0 ? gold : lightMat);
        band.rotation.set(0.53, 0.17, (j * PI) / 3);
        band.scale.z = 0.46;
      }
      orb(mark, ivory, 0, 0, 0.028, 0.037);
      animateParts.push((t) => (orbit.rotation.z = t * 0.7));
      for (let j = 0; j < 10; j++) orb(hat, ivory, 0.174 * cos(0.35 * j), 0.193 * sin(j * 0.35), 0.08, 0.009);
    } else if (id === 8) {
      loft(hat, cloth, [
        [0.1, 0.255, 0.226],
        [0.119, 0.249, 0.212],
        [0.128, 0.144, 0.129],
        [0.25, 0.135, 0.12],
        [0.277, 0.097, 0.101],
      ]);
      loft(hat, gold, [
        [0.132, 0.148, 0.133],
        [0.153, 0.145, 0.131],
      ]);
      gem(hat, steel, 0, 0.148, 0.132, 0.027, 0.032);
      for (let i = -2; i <= 2; i++) {
        box(mark, cloth, i * 0.05, -i * 0.028, 0.001, 0.065, 0.112, 0.02).rotation.z = -0.51;
        box(mark, edge, i * 0.05, -i * 0.028, 0.021, 0.019, 0.073, 0.02).rotation.z = -0.51;
      }
    } else if (id === 9) {
      for (let i of [-1, 1]) {
        spike(hat, steel, [i * 0.105, 0.098, 0.015], [i * 0.24, 0.296, -0.111], 0.049);
        line(
          mark,
          gold,
          [
            [i * 0.116, 0.088, 0],
            [i * 0.058, 0.042, 0],
            [i * 0.127, -0.046, 0],
            [0, -0.089, 0],
          ],
          0.006,
        );
      }
      gem(mark, ivory, 0, 0, 0.018, 0.037, 0.094);
      for (let j = 0; j < 6; j++) orb(mark, lightMat, 0.092 * sin(j * 1.047), 0.083 * cos(j * 1.047), 0.024, 0.012);
    } else if (id === 10) {
      for (let i of [-1, 1]) {
        spike(hat, gold, [i * 0.112, 0.03, 0], [i * 0.153, 0.293, -0.039], 0.065);
        spike(hat, deep, [i * 0.126, 0.054, 0.044], [i * 0.151, 0.24, 0], 0.036);
        for (let j = 0; j < 5; j++)
          line(
            mark,
            j % 2 ? steel : gold,
            [
              [i * 0.148, 0.089 - j * 0.026, -0.055],
              [i * 0.081, 0.074 - j * 0.029, 0.004],
              [0, 0.026 - j * 0.028, 0.004],
            ],
            0.011,
          );
      }
      gem(mark, lightMat, 0, 0, 0.018, 0.017, 0.056);
    } else if (id === 11) {
      // Additional spectral arms echo the player's second form.
      for (let i of [-1, 1]) {
        let pair = bit('Spine', [i * 0.124, 0.22, -0.161], 3.91, [i * 0.82, 0.52, -0.64]);
        let g = group(pair);
        g.scale.x = i;
        line(
          g,
          plum,
          [
            [0, 0, 0],
            [0.228, -0.21, 0.042],
            [0.432, -0.132, 0.116],
          ],
          0.046,
        );
        for (let j = 1; j <= 4; j++) orb(g, steel, 0.238 + j * 0.043, -0.218 + 0.019 * j, 0.046 + 0.017 * j, 0.046);
        orb(g, lightMat, 0.48, -0.085, 0.126, 0.057);
        for (let j = 0; j < 4; j++)
          spike(g, steel, [0.468, -0.084, 0.118], [0.429 + j * 0.036, 0.03 + 0.024 * sin(j), 0.12], 0.014);
        animateParts.push((t) => (g.rotation.z = i * (0.41 + 0.23 * sin(t * 4 + i))));
      }
      for (let j = 0; j < 3; j++) gem(mark, [steel, deep, lightMat][j], 0, 0, 0.013 * j, 0.103 - 0.032 * j, 0.134 - 0.036 * j);
    } else if (id === 12) {
      for (let j = -3; j <= 3; j++) spike(hat, gold, [j * 0.035, 0.087, 0.075], [j * 0.054, 0.29 - 0.04 * abs(j), 0.017], 0.032);
      gem(hat, lightMat, 0, 0.135, 0.119, 0.022, 0.045);
      for (let j = 0; j < 8; j++) {
        let a = (j * PI) / 4;
        let petal = orb(mark, gold, 0.065 * sin(a), 0.065 * cos(a), 0.004, 0.017, 0.054, 0.011);
        petal.rotation.z = -a;
      }
      orb(mark, lightMat, 0, 0, 0.022, 0.041);
    } else if (id === 13) {
      for (let i of [-1, 1]) {
        line(
          hat,
          steel,
          [
            [0.114 * i, 0.025, 0],
            [0.192 * i, 0.13, 0],
            [0.15 * i, 0.26, 0],
          ],
          0.023,
        );
        spike(hat, gold, [i * 0.17, 0.16, 0], [i * 0.267, 0.222, 0.016], 0.017);
        for (let j = 0; j < 3; j++)
          spike(mark, steel, [i * 0.114, 0.086 - j * 0.039, -0.032], [0, -0.027 - j * 0.044, 0.019], 0.023);
      }
      gem(mark, lightMat, 0, 0.014, 0.038, 0.034, 0.068);
    } else {
      for (let j = 0; j < 14; j++) {
        let a = (j * tau) / 14;
        orb(hat, j % 2 ? steel : lightMat, 0.197 * cos(a), 0.218 * sin(a), -0.084, j % 2 ? 0.016 : 0.009);
      }
      for (let j = 0; j < 6; j++) {
        let a = (j * PI) / 3;
        let leaf = orb(mark, steel, 0.068 * sin(a), 0.068 * cos(a), 0, 0.025, 0.059, 0.018);
        leaf.rotation.z = -a;
      }
      gem(mark, lightMat, 0, 0, 0.025, 0.027, 0.058);
    }
  }
  return animateParts;
}
