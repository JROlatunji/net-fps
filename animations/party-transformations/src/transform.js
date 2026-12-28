import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { suitUp } from '../../../js/spacesuit.js';
const R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }),
  scene = new T.Scene(),
  cam = new T.PerspectiveCamera(34, 4 / 5, 0.02, 90);
R.setSize(480, 600);
import sets from '../sets.json';
import { CAST_FILES } from '../../../js/cast.js';
const id = window.number,
  [role, , , palette] = sets[id - 1],
  hunter = id >= 6 && id <= 9,
  robe = id >= 10;
const [main, accent, trim, foil, fx] = palette.split(' ').map((v) => parseInt(v, 16));
const { sin, cos, PI, exp, sqrt, abs, min, max, floor } = Math,
  tau = PI * 2,
  V = (...a) => new T.Vector3(...a),
  Y = V(0, 1, 0),
  Z = V(0, 0, 1),
  X = V(1, 0, 0),
  C = (c) => new T.Color(c),
  mix = (a, b, t) => a + (b - a) * t,
  sat = (x) => max(0, min(1, x)),
  s = (a, b, x) => {
    let u = sat((x - a) / (b - a));
    return u * u * (3 - 2 * u);
  },
  frac = (x) => x - floor(x),
  rnd = (i) => frac(sin(i * 34.676 + 78.25) * 27632.813);
window.ready = (async () => {
  let gl = await new GLTFLoader().loadAsync('models/roster/' + CAST_FILES[role] + '.glb'),
    root = gl.scene;
  scene.add(root);
  root.traverse((o) => {
    if (o.name === 'Rage') o.visible = false;
  });
  root.updateMatrixWorld(true);
  let actor;
  root.traverse((o) => {
    if (o.isSkinnedMesh && !actor) actor = o;
    if (o.material?.map) o.material.map.magFilter = T.NearestFilter;
  });
  const B = {},
    rest = {},
    orig = {};
  actor.skeleton.bones.forEach((b) => {
    B[b.name] = b;
    rest[b.name] = b.getWorldPosition(V());
    orig[b.name] = b.getWorldQuaternion(new T.Quaternion());
  });
  const short = rest.Head.y < 1.54;
  const slim = short ? 0.83 : 1;
  // Both of the Mother's forms share the same skeleton. Tailor the suit to the selected mesh.
  if (id === 11) {
    const rage = root.getObjectByName('Rage'),
      calm = root.getObjectByName('Calm');
    calm.geometry = rage.geometry;
    calm.material = rage.material;
  }
  const load = new Promise((resolve) => (T.DefaultLoadingManager.onLoad = resolve));
  let suit = suitUp({ root }, { lambert: (o) => new T.MeshLambertMaterial(o) }, role);
  let body;
  root.traverse((o) => {
    if (o.isSkinnedMesh && o.userData.suit) body = o;
  });
  await load;
  const group = (p, x = 0, y = 0, z = 0) => {
    let g = new T.Group();
    p.add(g);
    g.position.set(x, y, z);
    return g;
  };
  const basic = (c) => new T.MeshBasicMaterial({ color: c, side: T.DoubleSide });
  const shine = { value: 0 };
  function metal(c, k = 1) {
    return new T.ShaderMaterial({
      side: T.DoubleSide,
      uniforms: { tone: { value: C(c) }, k: { value: k }, shine },
      vertexShader: `varying vec3 P,N;void main(){vec4 p=modelViewMatrix*vec4(position,1.);P=p.xyz;N=normalMatrix*normal;gl_Position=projectionMatrix*p;}`,
      fragmentShader: `uniform vec3 tone;uniform float k,shine;varying vec3 P,N;
float beam(float x,float c,float w){return exp(-pow(abs((x-c)/w),2.));}
void main(){
vec3 n=normalize(N),v=normalize(-P);if(dot(n,v)<0.)n=-n;
vec3 r=reflect(-v,n);float f=pow(1.-abs(dot(n,v)),2.6);
float top=clamp(.48+.58*n.y-.26*n.x,.07,1.);
float band=beam(r.y+.32*r.x,.48,.21)+.65*beam(r.x,-.69,.13)+.44*beam(r.y-.42*r.x,-.32,.05);
vec3 spec=vec3(.68,.86,1.)*(beam(r.x,-.65,.035)*.7+beam(r.y+.34*r.x,.69,.04)*.5)+vec3(.95,.42,.89)*beam(r.x,.84,.09);
vec3 color=tone*(.13+top*.94+1.33*band*k)+k*(spec*(tone+.15)+f*vec3(.47,.67,1.)+.55*pow(max(dot(r,normalize(vec3(.56,.5,.66))),0.),38.));
gl_FragColor=vec4(color+shine*vec3(.8,.54,1.),1.);
#include <colorspace_fragment>
}`,
    });
  }
  let plum = metal(main),
    purple = metal(accent),
    steel = metal(trim),
    gold = metal(foil),
    edge = metal(0xfbd688),
    deep = metal(0x201236, 0.75),
    black = metal(0x141729, 0.35),
    cloth = metal(main, 0.38),
    glint = basic(0xffebad),
    dark = metal(0x08091c, 0.26);
  function mesh(p, g, m, x = 0, y = 0, z = 0) {
    let o = new T.Mesh(g, m);
    p.add(o);
    o.position.set(x, y, z);
    return o;
  }
  const box = (p, m, x, y, z, a, b, d) => mesh(p, new T.BoxGeometry(a, b, d), m, x, y, z);
  const orb = (p, m, x, y, z, a, b = a, c = a) => {
    let o = mesh(p, new T.SphereGeometry(1, 16, 12), m, x, y, z);
    o.scale.set(a, b, c);
    return o;
  };
  function line(p, m, points, r, loop = false) {
    return mesh(
      p,
      new T.TubeGeometry(
        new T.CatmullRomCurve3(
          points.map((a) => V(...a)),
          loop,
        ),
        points.length * 4,
        r,
        6,
        loop,
      ),
      m,
    );
  }
  function shape(p, m, pts, z, d = 0.008, bev = 0.003) {
    let f = new T.Shape(pts.map(([x, y]) => new T.Vector2(x, y)));
    f.closePath();
    return mesh(p, new T.ExtrudeGeometry(f, { depth: d, bevelSize: bev, bevelThickness: bev, bevelSegments: 1 }), m, 0, 0, z);
  }
  function loft(p, m, rings, n = 12) {
    let pts = [],
      faces = [];
    rings.forEach(([y, w, d, x = 0, z = 0, peak = 0], j) => {
      for (let i = 0; i < n; i++) {
        let a = (i * tau) / n,
          u = sin(a),
          v = cos(a);
        pts.push(x + w * u, y + peak * u, z + d * v);
        if (j) {
          let k = (j - 1) * n + i,
            l = (j - 1) * n + ((i + 1) % n);
          faces.push(k, l, k + n, l, l + n, k + n);
        }
      }
    });
    for (let i = 1, j = pts.length / 3 - n; i < n - 1; i++) faces.push(0, i + 1, i, j, j + i, j + i + 1);
    let g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pts, 3));
    g.setIndex(faces);
    g.computeVertexNormals();
    return mesh(p, g, m);
  }
  const anchors = {},
    mat0 = {};
  for (let [name, b] of Object.entries(B)) {
    let a = (anchors[name] = group(b));
    a.quaternion.copy(orig[name]).invert();
    mat0[name] = b.quaternion.clone();
  }
  function spin(name, x, y, z) {
    let b = B[name],
      a = orig[name];
    b.quaternion
      .copy(mat0[name])
      .multiply(a.clone().invert())
      .multiply(new T.Quaternion().setFromEuler(new T.Euler(x, y, z, 'YXZ')))
      .multiply(a);
  }
  const pieces = [],
    base = [];
  function bit(name, at, delay, drift, side = 1) {
    let o = group(anchors[name], ...at);
    pieces.push({ o, delay, drift: V(...drift), side, at: o.position.clone() });
    return o;
  }
  function lining(name) {
    let o = group(anchors[name]);
    base.push(o);
    return o;
  }
  const trunk = lining('Spine');
  loft(trunk, black, [
    [-0.24, 0.156, 0.128],
    [-0.1, 0.174, 0.133],
    [0.04, 0.163, 0.123],
    [0.24, 0.238, 0.16],
    [0.33, 0.2, 0.122],
    [0.35, 0.107, 0.098],
    [0.5, 0.062, 0.057],
  ]);
  for (let j = 0; j < 4; j++)
    loft(trunk, j === 3 ? steel : deep, [
      [0.312 + j * 0.03, 0.126 - j * 0.006, 0.117 - j * 0.006],
      [0.335 + j * 0.03, 0.124 - j * 0.006, 0.115 - j * 0.006],
    ]);
  let waist = bit('Hips', [0, 0.04, 0], 3.02, [0, -0.4, 0.45]);
  loft(waist, deep, [
    [-0.14, 0.14, 0.134],
    [-0.05, 0.192, 0.15],
    [0.05, 0.2, 0.146],
    [0.11, 0.165, 0.13],
  ]);
  loft(waist, black, [
    [-0.006, 0.206, 0.16],
    [0.069, 0.207, 0.158],
  ]);
  for (let j = -3; j <= 3; j++) box(waist, steel, 0.04 * j, 0.03, 0.162 - 0.0029 * j * j, 0.022, 0.059, 0.015);
  box(waist, black, 0, 0.025, 0.171, 0.117, 0.075, 0.022);
  shape(
    waist,
    steel,
    [
      [-0.05, 0.067],
      [0.05, -0.013],
      [-0.05, -0.013],
    ],
    0.185,
  );
  shape(
    waist,
    steel,
    [
      [0.05, 0.067],
      [0.05, 0.005],
      [-0.022, 0.067],
    ],
    0.185,
  );
  const sash = group(waist, 0, -0.026, 0.16);
  shape(
    sash,
    cloth,
    [
      [-0.079, 0],
      [0.079, 0],
      [0.041, -0.67],
      [-0.041, -0.67],
    ],
    0,
  );
  for (let j = 0; j < 9; j++) {
    let w = 0.069 - 0.0036 * j,
      h = -0.052 - j * 0.067;
    shape(
      sash,
      j % 2 ? plum : deep,
      [
        [-w, h],
        [0, h - 0.035],
        [w, h],
        [w, h - 0.009],
        [0, h - 0.046],
        [-w, h - 0.009],
      ],
      0.011,
      0.001,
      0.0008,
    );
  }
  for (let i of [-1, 1])
    line(
      sash,
      plum,
      [
        [i * 0.079, 0, 0.01],
        [i * 0.058, -0.35, 0.01],
        [i * 0.042, -0.67, 0.01],
      ],
      0.003,
    );
  let chest = bit('Spine', [0, 0.178, 0], 3.68, [0, -0.59, 0.83]);
  loft(chest, deep, [
    [-0.159, 0.134, 0.126],
    [-0.083, 0.21, 0.16],
    [0.087, 0.245, 0.181],
    [0.167, 0.186, 0.137],
  ]);
  loft(chest, plum, [
    [-0.137, 0.132, 0.136],
    [-0.068, 0.198, 0.17],
    [0.092, 0.224, 0.19],
    [0.154, 0.18, 0.155],
  ]);
  for (let j = 0; j < 3; j++)
    loft(chest, j === 2 ? steel : purple, [
      [-0.208 + 0.037 * j, 0.165, 0.148],
      [-0.177 + 0.037 * j, 0.178, 0.157],
    ]);
  chest.scale.x = 1.12;
  let plate = [
    [-0.166, 0.108],
    [-0.098, 0.138],
    [0.098, 0.138],
    [0.166, 0.108],
    [0.138, -0.055],
    [0, -0.145],
    [-0.138, -0.055],
  ];
  shape(chest, steel, plate, 0.165, 0.023, 0.008);
  shape(
    chest,
    plum,
    plate.map(([x, y]) => [0.935 * x, 0.93 * y]),
    0.196,
  );
  shape(
    chest,
    purple,
    [
      [-0.129, 0.092],
      [0, 0.121],
      [0.129, 0.092],
      [0.107, -0.045],
      [0, -0.118],
      [-0.107, -0.045],
    ],
    0.205,
  );
  let crest = group(chest, 0, 0.02, 0.22);
  if (id === 1) {
    for (let i of [-1, 1]) {
      line(
        crest,
        gold,
        [
          [i * 0.1, 0.076, 0],
          [i * 0.108, 0.015, 0],
          [i * 0.073, -0.047, 0],
          [i * 0.01, -0.086, 0],
        ],
        0.006,
      );
      for (let j = 0; j < 7; j++) {
        let a = j * 0.3,
          x = i * (0.105 * cos(a - 0.26)),
          y = 0.055 - 0.133 * sin(a * 0.82);
        let leaf = orb(crest, j % 2 ? edge : gold, x, y, 0.003, 0.008, 0.021, 0.004);
        leaf.rotation.z = i * (-0.56 + j * 0.25);
      }
      shape(
        crest,
        gold,
        [
          [i * 0.005, -0.073],
          [i * 0.118, -0.042],
          [i * 0.137, -0.064],
          [i * 0.097, -0.06],
          [i * 0.04, -0.085],
          [i * 0.091, -0.109],
          [i * 0.03, -0.098],
        ],
        0.008,
        0.003,
        0.001,
      );
    }
    shape(
      crest,
      gold,
      [
        [-0.066, 0.052],
        [-0.034, 0.041],
        [0, 0.069],
        [0.034, 0.041],
        [0.066, 0.052],
        [0.052, -0.006],
        [0.031, -0.036],
        [0, -0.067],
        [-0.031, -0.036],
        [-0.052, -0.006],
      ],
      0.009,
    );
    for (let i of [-1, 1]) {
      shape(
        crest,
        edge,
        [
          [0, 0.041],
          [i * 0.042, 0.032],
          [i * 0.03, 0.008],
          [i * 0.014, -0.013],
          [0, -0.023],
        ],
        0.019,
        0.005,
        0.001,
      );
      line(
        crest,
        deep,
        [
          [i * 0.011, 0.012, 0.029],
          [i * 0.029, 0.019, 0.029],
        ],
        0.003,
      );
      orb(crest, gold, i * 0.012, -0.013, 0.03, 0.015, 0.012, 0.01);
    }
    shape(
      crest,
      deep,
      [
        [-0.011, -0.001],
        [0.011, -0.001],
        [0, -0.012],
      ],
      0.04,
      0.001,
      0.001,
    );
  }
  const lightMat = basic(fx),
    ivory = basic(0xffebc5);
  const animateParts = [];
  function spike(parent, mat, start, end, r) {
    const a = V(...start),
      b = V(...end),
      m = a.clone().lerp(b, 0.5);
    const o = mesh(parent, new T.ConeGeometry(r, a.distanceTo(b), 6), mat, ...m.toArray());
    o.quaternion.setFromUnitVectors(Y, b.sub(a).normalize());
    return o;
  }
  if (id !== 1) {
    trunk.scale.x = slim;
    chest.children.slice(5, 8).forEach((o) => (o.visible = false));
    for (let i of [-1, 1]) {
      const x = i * 0.177;
      line(
        chest,
        steel,
        [
          [x, 0.112, 0.118],
          [x * 0.71, 0.069, 0.158],
          [x * 0.72, -0.046, 0.15],
          [x * 0.22, -0.125, 0.136],
        ],
        0.009,
      );
    }
  }
  for (let i of [-1, 1]) {
    let side = i === 1 ? 'L' : 'R';
    let hip = bit('Hips', [i * 0.201, 0.06, 0], 3.16, [i * 0.89, 0.22, -0.4], i);
    loft(hip, plum, [
      [-0.079, 0.05, 0.105],
      [-0.05, 0.067, 0.11],
      [0.044, 0.068, 0.113],
      [0.078, 0.051, 0.09],
    ]);
    box(hip, steel, 0, 0, 0.109, 0.082, 0.018, 0.012);
    for (let [a, b, r] of [
      ['Thigh', 'Shin', 0.093],
      ['Shin', 'Foot', 0.078],
      ['UpperArm', 'Forearm', 0.078],
      ['Forearm', 'Hand', 0.065],
    ]) {
      let bone = a + side,
        d = rest[b + side].clone().sub(rest[bone]),
        len = d.length();
      let inr = lining(bone);
      inr.quaternion.setFromUnitVectors(Y.clone().negate(), d.normalize());
      loft(inr, black, [
        [-len, r * 0.87, r * 0.84],
        [-len * 0.56, r, r],
        [0.003, r * 1.03, r * 1.03],
      ]);
      orb(inr, black, 0, -len, 0, r * 0.93);
      for (let j = 1; j <= 3; j++)
        loft(inr, dark, [
          [-len + 0.028 * j, r * 0.97, r * 0.97],
          [-len + 0.028 * j + 0.009, r * 0.98, r * 0.98],
        ]);
    }
    let leg = bit('Thigh' + side, [0, 0, 0], 2.99 + i * 0.068, [i * 1.06, -0.1, 0.41], i);
    loft(leg, deep, [
      [-0.361, 0.088, 0.101, 0.027 * i, 0.02],
      [-0.16, 0.114, 0.118, 0.014 * i],
      [-0.055, 0.107, 0.102],
    ]);
    loft(leg, plum, [
      [-0.33, 0.098, 0.113, 0.029 * i, 0.025],
      [-0.22, 0.111, 0.128, 0.018 * i, 0.012],
      [-0.078, 0.116, 0.111, 0.012 * i],
    ]);
    let quad = group(leg, i * 0.024, 0, 0.142);
    quad.rotation.x = -0.04;
    shape(
      quad,
      steel,
      [
        [-0.079, -0.114],
        [0, -0.067],
        [0.079, -0.104],
        [0.069, -0.289],
        [0, -0.353],
        [-0.067, -0.274],
      ],
      -0.017,
      0.012,
    );
    shape(
      quad,
      purple,
      [
        [-0.075, -0.122],
        [0, -0.077],
        [0.072, -0.117],
        [0.062, -0.28],
        [0, -0.344],
        [-0.062, -0.27],
      ],
      0,
    );
    shape(
      quad,
      plum,
      [
        [-0.065, -0.24],
        [0, -0.275],
        [0.065, -0.24],
        [0.059, -0.284],
        [0, -0.338],
        [-0.059, -0.28],
      ],
      0.009,
      0.003,
      0.001,
    );
    let shin = bit('Shin' + side, [0, 0, 0], 2.61 + i * 0.1, [i * 0.77, -0.76, -0.44], i);
    loft(shin, plum, [
      [-0.393, 0.076, 0.085, i * 0.02, -0.026],
      [-0.28, 0.079, 0.087, i * 0.014, -0.02],
      [-0.165, 0.105, 0.119, 0, -0.015],
      [-0.045, 0.097, 0.101],
    ]);
    for (let j of [-0.358, -0.166])
      loft(shin, steel, [
        [j, 0.096, 0.106, 0.013 * i, -0.02],
        [j + 0.013, 0.098, 0.109, 0.013 * i, -0.02],
      ]);
    orb(shin, deep, 0, -0.017, 0.036, 0.117, 0.137, 0.127);
    shape(
      shin,
      plum,
      [
        [0, 0.101],
        [-0.089, 0.025],
        [-0.082, -0.065],
        [0, -0.134],
        [0.082, -0.065],
        [0.089, 0.025],
      ],
      0.144,
      0.02,
      0.008,
    );
    shape(
      shin,
      purple,
      [
        [0, 0.084],
        [-0.078, 0.021],
        [0, -0.075],
        [0.077, 0.021],
      ],
      0.172,
      0.002,
    );
    shape(
      shin,
      deep,
      [
        [-0.079, -0.119],
        [0, -0.149],
        [0.079, -0.119],
        [0.026, -0.356],
        [0, -0.376],
        [-0.026, -0.356],
      ],
      0.082,
    );
    let foot = bit('Foot' + side, [0, 0, 0], 2.48 + i * 0.07, [i * 0.6, -0.47, 0.52], i);
    loft(foot, deep, [
      [-0.092, 0.088, 0.171, 0, 0.052],
      [-0.058, 0.093, 0.175, 0, 0.05],
      [-0.012, 0.087, 0.155, 0, 0.048],
      [0.086, 0.072, 0.089],
    ]);
    loft(foot, plum, [
      [-0.059, 0.091, 0.171, 0, 0.052],
      [-0.018, 0.09, 0.17, 0, 0.05],
      [0.017, 0.081, 0.131, 0, 0.017],
      [0.1, 0.075, 0.091],
    ]);
    for (let j = 0; j < 3; j++)
      box(foot, j === 2 ? steel : purple, 0, 0.058 - 0.023 * j, 0.074 + 0.04 * j, 0.15, 0.025, 0.046).rotation.x = 0.44;
    let bracer = bit('Forearm' + side, [0, 0, 0], 3.44 + i * 0.12, [i * 1.04, 0.36, 0.24], i);
    let g = group(bracer);
    g.quaternion.setFromUnitVectors(
      Y.clone().negate(),
      rest['Hand' + side]
        .clone()
        .sub(rest['Forearm' + side])
        .normalize(),
    );
    loft(g, steel, [
      [-0.248, 0.066, 0.066],
      [-0.21, 0.076, 0.074],
      [-0.061, 0.09, 0.089],
      [-0.028, 0.073, 0.077],
    ]);
    for (let j = 0; j < 4; j++)
      loft(g, j === 3 ? plum : deep, [
        [-0.23 + j * 0.052, 0.077 + j * 0.005, 0.077 + j * 0.005],
        [-0.217 + j * 0.052, 0.077 + j * 0.005, 0.077 + j * 0.005],
      ]);
    let liningHand = lining('Hand' + side);
    orb(liningHand, black, 0.034 * i, -0.048, 0.024, 0.067, 0.08, 0.076);
    let fist = bit('Hand' + side, [0, 0, 0], 3.6 + i * 0.08, [i * 1.28, -0.23, 0.41], i);
    orb(fist, deep, 0.034 * i, -0.048, 0.024, 0.074, 0.087, 0.084);
    orb(fist, plum, 0.054 * i, -0.046, 0.057, 0.058, 0.066, 0.067);
    for (let j = 0; j < 4; j++)
      orb(fist, j % 2 ? steel : purple, i * (0.04 + (j - 1.5) * 0.031), -0.096, 0.067, 0.017, 0.032, 0.026);
    let pauldron = bit('Spine', [i * 0.283, 0.324, 0], 4.15 + i * 0.065, [i * 1.37, 1.12, -0.48], i);
    pauldron.scale.x = i;
    let cap = group(pauldron);
    if (id === 1) {
      loft(cap, steel, [
        [-0.168, 0.124, 0.14, 0.056],
        [-0.141, 0.15, 0.163, 0.042],
        [-0.105, 0.145, 0.16, 0.026],
      ]);
      loft(cap, deep, [
        [-0.137, 0.148, 0.156, 0.042],
        [-0.065, 0.17, 0.179, 0.035],
        [0.038, 0.166, 0.181, 0.028],
        [0.086, 0.103, 0.112, 0.038],
      ]);
      loft(cap, purple, [
        [-0.109, 0.148, 0.172, 0.048, 0, 0.015],
        [-0.026, 0.176, 0.193, 0.04, 0, 0.027],
        [0.055, 0.169, 0.192, 0.041, 0, 0.049],
        [0.14, 0.127, 0.142, 0.065, 0, 0.066],
        [0.208, 0.076, 0.092, 0.113, 0, 0.053],
        [0.304, 0.008, 0.013, 0.184],
      ]);
      loft(cap, plum, [
        [0.028, 0.176, 0.182, 0.043, 0, 0.077],
        [0.129, 0.14, 0.155, 0.068, 0, 0.063],
        [0.221, 0.065, 0.078, 0.123, 0, 0.054],
        [0.304, 0.01, 0.015, 0.184],
      ]);
      for (let sign of [1, -1]) {
        line(
          cap,
          steel,
          [
            [-0.112, -0.109, 0.056 * sign],
            [-0.138, 0.007, 0.077 * sign],
            [-0.103, 0.082, 0.078 * sign],
            [0.0, 0.163, 0.075 * sign],
            [0.099, 0.237, 0.058 * sign],
            [0.187, 0.307, 0],
          ],
          0.013,
        );
        line(
          cap,
          deep,
          [
            [0.015, -0.097, 0.178 * sign],
            [0.048, 0.038, 0.191 * sign],
            [0.11, 0.18, 0.125 * sign],
            [0.187, 0.307, 0],
          ],
          0.005,
        );
        line(
          cap,
          steel,
          [
            [-0.09, -0.11, 0.103 * sign],
            [0.064, -0.095, 0.172 * sign],
            [0.188, -0.053, 0.108 * sign],
            [0.212, 0.012, 0],
          ],
          0.011,
        );
      }
      orb(cap, gold, -0.112, 0.012, 0.121, 0.018);
    } else {
      shoulder(cap, i);
    }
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
      signature(hat, chestMark);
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
  // Open-front mantles keep the character's face and hands in view.
  function signature(hat, mark) {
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
        let skirt = group(waist);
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
    animateParts.push((t, f) => {
      cloak.rotation.x = 0.11 + f * 0.55 + 0.069 * sin(4 * t);
      cloak.rotation.z = 0.065 * sin(3 * t + id);
    });
    if (hunter) {
      sash.visible = false;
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

  let dome = mesh(
    scene,
    new T.SphereGeometry(65, 32, 20),
    new T.ShaderMaterial({
      side: T.BackSide,
      vertexShader: `varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 d;void main(){vec3 v=normalize(d);float y=v.y+.26+.42*v.x*v.x;float n=.5+.5*sin(16.*v.x+7.*v.y+sin(34.*v.y+v.x*14.));float b=exp(-abs(v.y-.07+.32*v.x)*7.);vec3 color=vec3(.004,.004,.026)+vec3(.052,.031,.13)*b*(.34+.66*n)+vec3(.014,.023,.07)*exp(-abs(y)*5.);color+=vec3(.09,.46,1.)*exp(-abs(y)*42.)+vec3(.88,.93,1.)*exp(-abs(y)*210.);if(y<0.)color+=vec3(.019,.032,.092)*(1.+.4*n);gl_FragColor=vec4(color,1.);
#include <colorspace_fragment>
}`,
    }),
  );
  let pts = [];
  for (let i = 0; i < 5400; i++) {
    let a = tau * rnd(i),
      h = rnd(i + 13451) * 1.24 - 0.34;
    pts.push(29 * cos(a), 29 * h, 29 * sin(a));
  }
  scene.add(
    new T.Points(
      new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pts, 3)),
      new T.PointsMaterial({ size: 0.044, color: 0xcee6ff }),
    ),
  );
  let platform = group(scene);
  mesh(platform, new T.CylinderGeometry(1.37, 1.5, 0.19, 72), metal(0x292847, 0.54), 0, -0.105, 0);
  function ring(p, r, t, m) {
    let o = mesh(p, new T.TorusGeometry(r, t, 6, 112), m);
    o.rotation.x = -PI * 0.5;
    return o;
  }
  for (let r of [0.66, 0.74, 1.09, 1.19, 1.33]) ring(platform, r, 0.006, r === 1.19 ? glint : gold);
  for (let i = 0; i < 48; i++) {
    let a = (i * tau) / 48;
    box(platform, i % 4 ? steel : glint, 1.27 * cos(a), -0.003, 1.27 * sin(a), i % 4 ? 0.046 : 0.112, 0.009, 0.009).rotation.y =
      -a;
  }
  scene.add(new T.HemisphereLight(0xffefff, 0x989acb, 1.55));
  let light = new T.DirectionalLight(0xffe1be, 2);
  light.position.set(2, 3, 4);
  scene.add(light);
  let fill = new T.DirectionalLight(0x95c1ff, 2.6);
  fill.position.set(-2, 1, -3);
  scene.add(fill);

  let floorLift = 0;
  function animate(t) {
    let flight = s(1, 2.7, t) * (1 - s(5.38, 6.52, t)),
      power = s(1.42, 2.55, t) * (1 - s(4.85, 6.51, t)),
      dress = s(2.08, 2.36, t),
      land = s(6.32, 6.52, t) * (1 - s(6.52, 6.98, t));
    floorLift = 0.53 * flight + 0.043 * flight * sin(t * 4);
    root.position.y = floorLift + mix(0.004, 0.017, dress) - 0.012 * land + 0.002 * sin(t * 3);
    spin('Spine', 0.03 * sin(3 * t) - 0.13 * power + 0.16 * land, 0.12 * (1 - power), 0);
    spin(
      'Head',
      0.36 * s(0.3, 0.93, t) * (1 - s(1.23, 2.33, t)) - 0.24 * power + 0.23 * land + 0.01,
      -0.39 * s(0.32, 0.87, t) * (1 - s(1.4, 2.09, t)) + 0.07 * sin(2 * t),
      0.06 * sin(2 * t),
    );
    for (let i of [-1, 1]) {
      let side = i > 0 ? 'L' : 'R',
        look = i > 0 ? 0 : s(0.25, 0.88, t) * (1 - s(1.33, 2.1, t));
      spin(
        'UpperArm' + side,
        0.16 - 0.35 * look - 0.11 * power,
        0,
        i * ((short ? -0.19 : -0.42) + (0.76 + 0.165 * sin(id * 4 + i)) * power + 0.08 * land),
      );
      spin('Forearm' + side, -0.26 - 1.14 * look - 0.23 * power, 0.05 * i, i * (-0.14 + 0.18 * power));
      spin(
        'Thigh' + side,
        -0.04 - (0.23 + 0.19 * i) * power - 0.16 * land,
        0,
        i * ((short ? 0.15 : 0.069) + 0.091 * dress + 0.04 * power),
      );
      spin('Shin' + side, 0.063 + (0.22 + 0.18 * i) * flight + 0.33 * land, 0, -i * 0.038);
      spin('Foot' + side, 0.36 * flight - 0.036 - 0.17 * land, -i * 0.07, 0);
    }
    for (let name of [
      'Bottle',
      'Speech',
      'Cheque',
      'Flail',
      'Tray',
      'Grenade',
      'Bag',
      'Mixer',
      'Camera',
      'Flash',
      'Speaker',
      'Lead',
      'Cable',
      'Coil',
      'Tip',
    ])
      if (B[name]) B[name].scale.setScalar(max(0.0001, 1 - s(1.7, 2.2, t)));
    suit.hat.visible = t < 2.23;
    body.visible = t < 2.24;
    for (let o of base) o.visible = !body.visible;
    for (let { o, delay, drift, side, at } of pieces) {
      let a = s(delay - 0.72, delay + 0.17, t),
        r = 1 - a;
      o.visible = a > 0.001;
      o.position.copy(at).addScaledVector(drift, r);
      o.rotation.set(r * 1.44, side * r * 3.3, side * r * 0.72);
      o.scale.setScalar(0.16 + 0.84 * s(0, 0.73, a));
      if (delay > 4 && delay < 4.25) o.scale.x *= side;
      if (short && o.parent === anchors.Spine) {
        o.scale.x *= 0.86;
        o.position.x *= 0.85;
        o.position.y *= 0.93;
      }
      if (short && o.parent === anchors.Hips) o.scale.x *= 0.87;
    }
    sash.rotation.set(-0.16 - 0.44 * flight + 0.071 * sin(t * 6), 0.11 * sin(t * 5), 0.092 * sin(t * 4) * flight);
    shine.value = 0.018 * power;
    for (const fn of animateParts) fn(t, flight, power);
    let a = (id % 2 ? 1 : -1) * 0.34 * cos(t * 0.94) + 0.08 + 0.32 * sin(id) * power;
    let d = 4.19 + 1.32 * flight - 0.29 * s(6.58, 8, t);
    cam.position.set(d * sin(a), 1.14 + 0.58 * sin(t * 0.89 + 0.48), d * cos(a));
    cam.lookAt(0, (short ? 0.946 : 1) + floorLift * 0.82, 0);
    dome.position.copy(cam.position);
  }
  function radial(stops) {
    let c = document.createElement('canvas');
    c.width = c.height = 128;
    let g = c.getContext('2d'),
      r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (let [t, h] of stops) r.addColorStop(t, h);
    g.fillStyle = r;
    g.fillRect(0, 0, 128, 128);
    return new T.CanvasTexture(c);
  }
  let glow = radial([
    [0, '#fff'],
    [0.09, '#ffffffe0'],
    [0.24, '#ffffff69'],
    [0.56, '#ffffff21'],
    [1, '#ffffff00'],
  ]);
  let shade = mesh(
    scene,
    new T.PlaneGeometry(1, 1),
    new T.MeshBasicMaterial({
      transparent: true,
      map: radial([
        [0, '#020114fa'],
        [0.35, '#04021bc0'],
        [1, '#05031400'],
      ]),
      depthWrite: false,
    }),
    0,
    0.006,
    0,
  );
  shade.rotation.x = -PI / 2;
  let additive = { blending: T.AdditiveBlending, transparent: true, depthWrite: false, side: T.DoubleSide };
  let halos = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ ...additive, map: glow }), 3000);
  let flecks = new T.InstancedMesh(new T.OctahedronGeometry(1), new T.MeshBasicMaterial({ ...additive }), 1600);
  scene.add(halos, flecks);
  halos.frustumCulled = flecks.frustumCulled = false;
  halos.renderOrder = 7;
  let M = new T.Matrix4(),
    D = new T.Quaternion(),
    scale = V();
  function flare(at, col, w, strength, h = w) {
    if (strength < 0.002 || w < 0.0002) return;
    halos.setColorAt(halos.count, C(col).multiplyScalar(strength));
    halos.setMatrixAt(halos.count++, M.compose(at, cam.quaternion, scale.set(w, h, 1)));
  }
  function mote(at, col, r, power) {
    if (power < 0.003 || r < 0.0001) return;
    flecks.setColorAt(flecks.count, C(col).multiplyScalar(power * 2));
    flecks.setMatrixAt(flecks.count++, M.compose(at, D, scale.set(r, r * 2.27, r)));
    flare(at, col, r * 13, power * 0.76);
  }
  let arcs = [];
  for (let j = 0; j < 6; j++) {
    let g = new T.BufferGeometry(),
      arr = new T.BufferAttribute(new Float32Array(129 * 6), 3);
    g.setAttribute('position', arr);
    let ids = [];
    for (let i = 0; i < 256; i += 2) ids.push(i, i + 1, i + 2, i + 2, i + 1, i + 3);
    g.setIndex(ids);
    let o = mesh(scene, g, new T.MeshBasicMaterial({ ...additive, color: j % 2 ? 0xffdf82 : fx }));
    o.frustumCulled = false;
    arcs.push(o);
  }
  let circles = [];
  for (let j = 0; j < 3; j++) {
    let g = group(scene),
      m = new T.MeshBasicMaterial({ ...additive, color: j === 1 ? 0xffcd6d : 0xc89aff });
    ring(g, 1, 0.005, m);
    ring(g, 0.965, 0.002, m);
    for (let k = 0; k < 24; k++) {
      let a = (tau * k) / 24;
      box(g, m, 0.925 * sin(a), 0, 0.925 * cos(a), 0.008, 0.006, k % 3 ? 0.034 : 0.095).rotation.y = a;
    }
    circles.push([g, m]);
  }
  let burst = mesh(
    cam,
    new T.PlaneGeometry(2, 2),
    new T.MeshBasicMaterial({ ...additive, color: 0xfff1ff, depthTest: false }),
    0,
    0,
    -1,
  );
  burst.renderOrder = 15;
  scene.add(cam);
  const wave = (t, a, b, c, d) => s(a, b, t) * (1 - s(c, d, t)),
    bell = (x) => exp(-x * x);
  let goldLight = 0xffce59,
    pink = fx,
    blue = 0x76dcff;
  function magic(t) {
    scene.updateMatrixWorld(true);
    halos.count = flecks.count = 0;
    let a = wave(t, 0.45, 1.74, 4.81, 5.94),
      b = bell((t - 2.24) / 0.149),
      c = bell((t - 4.52) / 0.16),
      shock = bell((t - 6.52) / 0.16);
    let mid = V(0, 1.26 + floorLift, 0.24),
      hand = anchors.HandR.getWorldPosition(V());
    shade.scale.set(1 + floorLift, 0.59 + floorLift, 1);
    shade.material.opacity = 1 - floorLift * 1.4;
    burst.material.opacity = 0.68 * b + 0.39 * c + 0.07 * shock;
    shine.value += 0.32 * b + 0.21 * c;
    let focus = wave(t, 0.34, 1.56, 1.84, 2.41);
    flare(hand, goldLight, 0.91, focus * 1.8);
    flare(hand, 0xfff1b9, 1.9, focus, 0.026);
    for (let j = 0; j < 100; j++) {
      let f = frac(rnd(j) + t * 0.85),
        theta = j * 2.39 + f * 3;
      mote(hand.clone().add(V(cos(theta) * 0.23 * f, f * 0.38, sin(theta) * 0.22 * f)), goldLight, 0.0052, focus * (1 - f));
    }
    for (let j = 0; j < 220; j++) {
      let f = frac(rnd(j + 43) + t * (0.25 + 0.39 * rnd(j + 5))),
        theta = 2.4 * j + t * 1.89,
        r = 0.43 + 1.1 * rnd(j + 8) * (0.45 + 0.51 * f);
      mote(
        V(r * sin(theta), f * 3.37, r * cos(theta)),
        j % 3 ? pink : goldLight,
        0.002 + 0.006 * rnd(2 * j),
        sin(f * PI) * (0.009 + 0.53 * a),
      );
    }
    arcs.forEach((o, j) => {
      let q = t - 0.59 - j * 0.104,
        life = wave(q, 0, 0.61, 3.86, 4.67),
        att = o.geometry.attributes.position;
      o.visible = life > 0.001;
      if (!o.visible) return;
      o.material.opacity = life * (j < 2 ? 0.89 : 0.51);
      for (let i = 0; i <= 128; i++) {
        let f = i / 128,
          theta = (q - 0.68 * f) * (j < 3 ? 6.15 : 4.37) + (j * tau) / 3;
        let h = 0.04 + 2.89 * s(0, 4.42, q - 0.89 * f) + 0.16 * sin(theta + j);
        let d = (0.64 + 0.16 * sin(j * 3 + q * 4) + 0.14 * f) * (0.25 + 0.75 * s(0, 0.7, q)) + 0.42 * s(3.74, 4.6, q);
        let x = d * cos(theta),
          z = d * sin(theta);
        for (let k = 0; k < 2; k++) att.setXYZ(i * 2 + k, x, h + (k - 0.5) * 0.019 * (1 - f), z);
        if (!(i % 4)) flare(V(x, h, z), j % 2 ? goldLight : pink, 0.114, life * 0.48 * (1 - f));
      }
      att.needsUpdate = true;
    });
    circles.forEach(([o, m], j) => {
      let f = s(0.75 + j * 0.28, 4.72 + j * 0.14, t);
      o.position.y = 0.027 + (j === 1 ? f * 2.82 : j === 2 ? 0.46 + 0.48 * sin(f * 3) : 0);
      let k = 0.73 + j * 0.158 + 0.19 * sin(PI * f) + s(4.48, 5.6, t) * 0.48;
      o.scale.setScalar(k);
      o.rotation.y = t * (j === 1 ? -1 : 1);
      m.opacity = a * 0.89 * (1 - s(4.43, 5.3, t));
      if (!j) {
        o.scale.setScalar(k * (1 - shock) + 1.1 * shock);
        m.opacity += shock;
      }
    });
    for (let { o, delay, side } of pieces) {
      let g = wave(t, delay - 0.62, delay - 0.31, delay + 0.04, delay + 0.35);
      if (!g) continue;
      let pos = o.getWorldPosition(V());
      pos.z += 0.099;
      flare(pos, pink, 0.75, g * 1.31);
      flare(pos, 0xffe4ff, 0.19, g);
    }
    for (let [when, col] of [
      [2.22, goldLight],
      [4.52, pink],
      [6.52, goldLight],
    ]) {
      let u = t - when,
        env = bell(u / 0.17),
        at = when === 6.52 ? V(0, 0.066, 0.19) : mid;
      flare(at, col, 4.2, env * 1.9);
      flare(at, 0xfff0c4, 4.8, env * 2, 0.104);
      if (u < 0 || u > 1.29) continue;
      for (let i = 0; i < 144; i++) {
        let f = rnd(i + 14),
          r = (1 - exp(-3 * u)) * (0.42 + 1.61 * f),
          ang = i * 2.4;
        let pos = at
          .clone()
          .add(
            V(
              r * cos(ang),
              when === 6.52 ? max(0, (f * 2.9 - 4 * u) * u) : r * sin(ang) - 0.48 * u * u,
              r * (rnd(i * 4) - 0.5) * 1.3,
            ),
          );
        mote(pos, i % 3 ? col : 0xffeab0, 0.002 + 0.007 * rnd(i), 1 - s(0.08, 0.5 + 0.78 * f, u));
      }
    }
    let gem = crest.getWorldPosition(V());
    gem.z += 0.035;
    let star = bell((t - 5.37) / 0.16) + bell((t - 7.21) / 0.17);
    flare(gem, 0xffed96, 0.52, star);
    flare(gem, glint.color, 0.92, star * 1.9, 0.017);
    for (let o of [halos, flecks]) {
      o.instanceMatrix.needsUpdate = true;
      if (o.instanceColor) o.instanceColor.needsUpdate = true;
    }
  }
  window.draw = (t) => {
    animate(t);
    magic(t);
    R.render(scene, cam);
    return R.domElement.toDataURL('image/jpeg', 0.965);
  };
})();
