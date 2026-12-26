// The concoction (level 2's chemistry lab; the Groom, Dec 25: “Larger, held with both hands, bubbling, with a face with a personality
// depending on its state”): a great round jar of green goo, boiling over, with somebody in it. chemlab.js draws it in the room
// and game.js in your hands.
//
//   asleep    on the stand, till you come near; then it opens one eye
//   smug      just picked up: this is where it belongs
//   giggly    it's starting to tickle
//   worried   it's noticed
//   angry     you're STILL holding it
//   screaming about to go off
//   whee      in the air. Its favourite bit

import * as THREE from 'three';

export const GREEN = 0x9dff3a;
const HOT = new THREE.Color(0xffffff);
const SICK = new THREE.Color(0xffe23a);
const RAGE = new THREE.Color(0xff6a1e);

// a: chem.js ACTS (1 on the stand, 2 held, 3 in the air); left: s till it blows; near: somebody's by the stand
export const mood = (a, left, near) => (a === 3 ? 'whee' : a === 1 ? (near ? 'peek' : 'asleep') : left > 6.3 ? 'smug' : left > 4.7 ? 'giggly' : left > 3.1 ? 'worried' : left > 1.5 ? 'angry' : 'screaming');

// The face, on 32 squares by 24: drawn again whenever it changes, or blinks
const D = '#17300a';
const W = '#f6ffe0';
const R = '#b0202c';
const P = '#ff8fa8';
function draw(g, how, beat) {
  g.clearRect(0, 0, 32, 24);
  const box = (x, y, w, h, c = D) => ((g.fillStyle = c), g.fillRect(x, y, w, h));
  const eye = (x, y, w, h, px, py, pw = 2, ph = 3) => (box(x, y, w, h), box(x + 1, y + 1, w - 2, h - 2, W), box(x + px, y + py, pw, ph));
  const both = (f) => (f(4, 1), f(20, -1));
  const blink = beat % 9 === 0;
  if (how === 'asleep') {
    both((x) => (box(x, 8, 8, 1), box(x + 1, 9, 1, 1), box(x + 6, 9, 1, 1)));
    box(14, 16, 4, beat % 4 < 2 ? 2 : 3);
    if (beat % 4 < 2) box(26, 2, 4, 1, W), box(28, 3, 1, 1, W), box(27, 4, 1, 1, W), box(26, 5, 4, 1, W); // (z)
  } else if (how === 'peek') {
    box(4, 8, 8, 1), box(5, 9, 1, 1), box(10, 9, 1, 1);
    eye(20, 5, 8, 6, 3, 2);
    box(13, 16, 6, 1);
  } else if (how === 'smug') {
    both((x, s) => (blink ? box(x, 8, 8, 1) : (eye(x, 6, 8, 5, s > 0 ? 4 : 4, 2, 2, 2), box(x, 5, 8, 2))));
    box(9, 16, 13, 1), box(21, 15, 2, 1), box(22, 14, 2, 1); // (up at one side)
  } else if (how === 'giggly') {
    both((x) => (box(x, 8, 2, 1), box(x + 1, 7, 2, 1), box(x + 2, 6, 4, 1), box(x + 5, 7, 2, 1), box(x + 6, 8, 2, 1)));
    box(9, 13, 14, 6), box(10, 14, 12, 2, W), box(12, 17, 8, 2, P);
    box(3, 11, 3, 2, P), box(26, 11, 3, 2, P);
  } else if (how === 'worried') {
    both((x, s) => (eye(x, 5, 8, 8, beat % 2 ? 2 : 4, 3), box(s > 0 ? x + 4 : x, 2, 4, 1), box(s > 0 ? x : x + 4, 3, 4, 1)));
    for (let k = 0; k < 6; k++) box(10 + k * 2, 17 + (k % 2), 2, 1);
    box(29, 4 + (beat % 4), 2, 3, '#bfe8ff'); // (sweat)
  } else if (how === 'angry') {
    both((x, s) => (eye(x, 6, 8, 6, 3, 2), box(s > 0 ? x : x + 5, 4, 3, 2), box(s > 0 ? x + 3 : x + 2, 5, 3, 2), box(s > 0 ? x + 6 : x, 6, 2, 2)));
    box(8, 15, 16, 5), box(9, 16, 14, 3, W);
    for (let k = 0; k < 5; k++) box(11 + k * 3, 16, 1, 3);
  } else if (how === 'screaming') {
    both((x) => (eye(x, 3, 8, 9, 3, 3 + (beat % 2), 2, 2), box(x + 1, 11, 6, 1, R)));
    const o = beat % 2;
    box(9, 13, 14, 10 + o), box(10, 14, 12, 2, W), box(11, 18, 10, 4 + o, R), box(15, 16, 2, 3, P);
  } else {
    // whee
    both((x) => (box(x + 1, 5, 6, 1), box(x, 6, 1, 6), box(x + 7, 6, 1, 6), box(x + 1, 6, 6, 6, W), box(x + 2, 7, 4, 4), box(x + 3, 8, 1, 1, W)));
    box(8, 14, 16, 1), box(9, 15, 14, 6), box(11, 18, 10, 3, P), box(3, 12, 3, 2, P), box(26, 12, 3, 2, P);
  }
}

// One that's gone wrong (the Groom, Dec 25: a deviant colour, a deviant face). Whoever's in there, there's more than one of them, and they've not settled whose face it is
export const WRONG = 0xe0145c;
const SCAB = new THREE.Color(0x7a12c8);
const BILE = new THREE.Color(0xe89a10);
function drawWrong(g, how, beat) {
  g.clearRect(0, 0, 32, 24);
  const [K, W, Y, R] = ['#26061c', '#f4e6c8', '#ffd23a', '#7a0f22'];
  const box = (x, y, w, h, c = K) => ((g.fillStyle = c), g.fillRect(x, y, w, h));
  const loud = how === 'screaming' || how === 'angry';
  const jig = loud ? beat % 2 : 0;
  // three eyes, no two of them the same, and none of them looking where the others are
  const eye = (x, y, w, h, px, py, iris = K) => (box(x, y, w, h), box(x + 1, y + 1, w - 2, h - 2, W), box(x + px, y + py, 2, 2, iris));
  if (how === 'asleep') box(2, 9, 9, 1), box(4, 10, 1, 2), box(8, 10, 1, 2);
  else eye(2, 4 + jig, 10, 9, 2 + ((beat * 3) % 6), 3 + (beat % 3));
  if (beat % 5 === 0) box(20, 7, 6, 1);
  else eye(20, 5 - jig, 6, 5, beat % 2 ? 1 : 3, 2, R);
  if (beat % 7 > 1) eye(14, 0, 5, 5, 2, 1 + (beat % 2), R);
  else box(14, 3, 5, 1);
  // (stitches, where one of them stops and the next one starts)
  for (let k = 0; k < 6; k++) box(12 + (k % 2), 5 + k * 3, 2, 1, Y);
  // a mouth that goes up one side of its face, with too many teeth; and a little one of its own, talking at the same time
  const o = how === 'asleep' ? 1 : loud ? 6 : 2 + (beat % 3);
  for (let k = 0; k < 9; k++) {
    const y = 19 - Math.floor(k * 0.8);
    box(3 + k * 2, y - (o >> 1), 2, o + 2);
    if (o > 1) box(3 + k * 2, y - (o >> 1) + (k % 2 ? 0 : o), 1, 2, W);
    if (o > 3 && k > 1 && k < 7) box(4 + k * 2, y, 1, 2, R);
  }
  const p = beat % 2;
  box(24, 15, 6, 3 + p), box(25, 16, 4, 1 + p, R), box(25, 15, 1, 1, W), box(28, 15, 1, 1, W);
}

export class Goo {
  constructor(size = 1) {
    const g = (this.root = new THREE.Group());
    this.body = new THREE.Group();
    g.add(this.body);
    const add = (geo, m, y = 0, to = this.body) => {
      const o = new THREE.Mesh(geo, m);
      o.position.y = y;
      to.add(o);
      return o;
    };
    this.stuff = new THREE.MeshBasicMaterial({ color: GREEN, fog: false });
    this.dark = new THREE.MeshBasicMaterial({ color: 0x5fae1c, fog: false });
    const glass = new THREE.MeshBasicMaterial({ color: 0xd8ffe6, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide });
    const iron = new THREE.MeshBasicMaterial({ color: 0x56636a });
    const ribbon = new THREE.MeshBasicMaterial({ color: 0xc8324e });
    // a round flask, as big as a pumpkin, on a stubby neck; an iron collar and two handles to hold it by; and a bow, of course
    this.goo = add(new THREE.SphereGeometry(0.27, 14, 9), this.stuff, 0.3);
    add(new THREE.SphereGeometry(0.31, 14, 9), glass, 0.3);
    add(new THREE.CylinderGeometry(0.13, 0.15, 0.13, 12, 1, true), glass, 0.62);
    add(new THREE.CylinderGeometry(0.17, 0.17, 0.035, 12), iron, 0.57);
    add(new THREE.CylinderGeometry(0.2, 0.16, 0.05, 12), iron, 0.02);
    for (const e of [-1, 1]) {
      const h = add(new THREE.TorusGeometry(0.09, 0.022, 5, 9), iron, 0.32);
      h.position.x = e * 0.36;
      const loop = add(new THREE.ConeGeometry(0.05, 0.12, 4).rotateZ((e * Math.PI) / 2), ribbon, 0.57);
      loop.position.set(e * 0.07, 0.57, 0.18);
    }
    // (it's a cocktail: a paper umbrella in it, and a slice of lemon on the rim)
    const paper = [0xff6f9a, 0xfff0d8].map((color) => new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
    const brolly = new THREE.Group();
    for (let k = 0; k < 8; k++) brolly.add(new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.08, 3, 1, true, (k * Math.PI) / 4, Math.PI / 4), paper[k % 2]));
    brolly.add(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.34, 4).translate(0, -0.13, 0), new THREE.MeshBasicMaterial({ color: 0xc9a56a })));
    brolly.position.set(-0.17, 0.86, 0);
    brolly.rotation.z = 0.55;
    const lemon = new THREE.Group();
    lemon.add(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.022, 12).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xf2c91e })), new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.028, 12).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xfff27a })));
    lemon.position.set(0.18, 0.7, 0.03);
    this.body.add(brolly, lemon);
    this.garnish = [brolly, lemon]; // (pourview.js drops them in last)
    // it's boiling over: froth round the neck, bubbles going up inside, and some that get out
    this.froth = Array.from({ length: 9 }, (_, n) => {
      const o = add(new THREE.IcosahedronGeometry(0.055, 0), n % 3 ? this.stuff : this.dark, 0.67);
      o.userData.a = n * 2.4;
      return o;
    });
    this.drips = Array.from({ length: 4 }, (_, n) => {
      const o = add(new THREE.CylinderGeometry(0.018, 0.028, 0.2, 5), this.stuff, 0.5);
      o.userData.a = n * 1.7 + 0.8;
      return o;
    });
    this.bubbles = Array.from({ length: 10 }, () => add(new THREE.IcosahedronGeometry(0.03, 0), new THREE.MeshBasicMaterial({ color: 0xe8ffc0, fog: false, transparent: true, opacity: 0.85 })));
    // the face, pressed up against the glass
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 24;
    this.g = canvas.getContext('2d');
    this.map = new THREE.CanvasTexture(canvas);
    this.map.colorSpace = THREE.SRGBColorSpace;
    this.map.magFilter = this.map.minFilter = THREE.NearestFilter;
    this.map.generateMipmaps = false;
    this.face = new THREE.Mesh(new THREE.SphereGeometry(0.318, 12, 8, Math.PI / 2 - 0.86, 1.72, Math.PI / 2 - 0.62, 1.2), new THREE.MeshBasicMaterial({ map: this.map, transparent: true, alphaTest: 0.4, fog: false }));
    this.face.position.y = 0.3;
    this.turn = new THREE.Group(); // (it looks round, inside)
    this.turn.add(this.face);
    this.body.add(this.turn);
    g.scale.setScalar(size);
    this.how = '';
    this.was = 1;
  }

  // how: its mood; left: s till it blows (Infinity: it won't). True when its mood's just changed
  // talks: it's saying something (goochat.js)
  // wrong: it's one of those
  update(how, left, time, talks = false, wrong = false) {
    const k = left > 8 ? 0 : 1 - left / 8;
    const beat = Math.floor(time * (how === 'screaming' ? 14 : wrong ? 6 : how === 'worried' ? 5 : 3));
    const changed = how !== this.how || wrong !== this.wrong;
    this.wrong = wrong;
    if (changed || beat !== this.beat) {
      (wrong ? drawWrong : draw)(this.g, how, beat);
      this.map.needsUpdate = true;
      if (changed) this.pop = time;
      this.how = how;
      this.beat = beat;
    }
    // green, then a nasty yellow, then orange; flashing white at the very end
    const c = this.stuff.color.setHex(wrong ? WRONG : GREEN);
    // (curdled: it can't make its mind up what colour it is, either)
    if (wrong) c.lerp(SCAB, 0.4 + 0.4 * Math.sin(time * 1.7)).lerp(BILE, 0.3 * Math.max(0, Math.sin(time * 4.3)));
    if (k > 0.4) c.lerp(SICK, Math.min(1, (k - 0.4) / 0.25));
    if (k > 0.65) c.lerp(RAGE, Math.min(1, (k - 0.65) / 0.2));
    if (how === 'screaming' && beat % 2) c.lerp(HOT, 0.6);
    if (wrong) this.dark.color.copy(BILE).lerp(SCAB, 0.5 + 0.5 * Math.sin(time * 2.6));
    else this.dark.color.copy(c).multiplyScalar(0.6);
    // it breathes; it swells; it shakes
    const heave = how === 'asleep' ? 0.03 * Math.sin(time * 1.6) : how === 'giggly' ? 0.035 * Math.abs(Math.sin(time * 9)) : 0.02 * Math.sin(time * 4);
    const pop = this.pop !== undefined && time - this.pop < 0.25 ? 0.12 * Math.sin(((time - this.pop) / 0.25) * Math.PI) : 0;
    this.body.scale.set(1 - heave + pop + 0.14 * k * k, 1 + heave + pop + 0.1 * k * k, 1 - heave + pop + 0.14 * k * k);
    const shake = how === 'screaming' ? 0.028 : how === 'angry' ? 0.012 : how === 'worried' ? 0.005 : 0;
    // (nodding along to itself, and squashing up and down)
    const say = talks ? Math.abs(Math.sin(time * 13)) * (0.6 + 0.4 * Math.sin(time * 5.1)) : 0;
    this.body.scale.y *= 1 + 0.13 * say;
    this.body.scale.x *= 1 - 0.06 * say;
    this.body.position.set(shake * Math.sin(time * 71), shake * Math.sin(time * 83) + 0.02 * say, 0);
    this.body.rotation.z = how === 'smug' ? 0.08 * Math.sin(time * 2) : how === 'giggly' ? 0.1 * Math.sin(time * 9) : 0;
    this.turn.rotation.y = how === 'smug' ? 0.12 * Math.sin(time * 0.9) : how === 'worried' ? 0.3 * Math.sin(time * 3.5) : 0;
    if (wrong) {
      // one of them wants to go one way, and one the other: it lurches, and stops, and something pushes at the glass from inside
      const u = time * 1.3;
      const lurch = Math.sin(u * 2.1) * Math.sin(u * 5.7) + (Math.sin(u * 0.9) > 0.86 ? 0.8 * Math.sin(time * 38) : 0);
      const push = Math.max(0, Math.sin(time * 2.3)) ** 6;
      this.body.scale.x *= 1.07 + 0.16 * push;
      this.body.scale.y *= 0.93 + 0.1 * Math.max(0, Math.sin(time * 2.3 + 2)) ** 6;
      this.body.rotation.z = 0.2 * lurch;
      this.body.position.x += 0.03 * lurch;
      this.turn.rotation.y = 0.35 * Math.sin(u) + 0.12 * Math.sin(time * 9) * push;
      this.turn.rotation.z = 0.28 + 0.12 * Math.sin(u * 1.4);
    } else (this.turn.rotation.z = 0), (this.body.rotation.x = 0);
    const boil = 0.5 + 2.6 * k + (how === 'whee' ? 1 : 0);
    this.froth.forEach((o, n) => {
      const t = (time * boil * 0.7 + n / 9) % 1;
      o.position.set(Math.cos(o.userData.a) * 0.1, 0.64 + 0.07 * Math.sin(t * Math.PI) + 0.05 * k, Math.sin(o.userData.a) * 0.1);
      o.scale.setScalar(0.6 + 0.9 * Math.sin(t * Math.PI) + 0.5 * k);
    });
    this.drips.forEach((o, n) => {
      const t = (time * (0.18 + 0.3 * k) + n / 4) % 1;
      o.position.set(Math.cos(o.userData.a) * (0.17 + 0.14 * Math.sin(t * 1.7)), 0.6 - 0.34 * t, Math.sin(o.userData.a) * (0.17 + 0.14 * Math.sin(t * 1.7)));
      o.scale.y = 0.3 + 1.2 * t;
    });
    this.bubbles.forEach((o, n) => {
      const t = (time * (0.35 + 0.05 * (n % 4)) * (1 + boil * 0.6) + n / 10) % 1;
      const a = n * 2.4 + time;
      const out = n % 2; // (half of them float off out of the top)
      o.position.set(Math.cos(a) * (out ? 0.05 + 0.16 * t : 0.292), out ? 0.7 + 0.5 * t : 0.14 + 0.3 * t, Math.sin(a) * (out ? 0.05 + 0.16 * t : 0.292));
      o.scale.setScalar((out ? 1 - t : 0.5 + 0.6 * t) * (1 + 0.6 * k));
    });
    return changed;
  }
}
