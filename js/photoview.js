// What's on the back of the Photographer's camera, first person: a drawing for every phase of every part of the game (the Groom, Dec 26;
// it was one hotdog throughout). The drawings are scripts/guests/camera-photos.py; which one's up, and when, is photoOf here.
//
// Your own hands are put away for a scene, camera and all, so the photo of a scene is the first thing on it afterwards.

import * as THREE from 'three';
import { COLS, PHOTOS, ROWS, SIZE } from './photos.js';
import { MASS } from './horde.js';
import { ACTS as WARD_ACTS } from './ward.js';
import { ACTS as BRIDE_ACTS } from './bride.js';
import { CAR as LAB_CAR } from './level2.js';
import { tierCount } from './team.js';

const SCENES = new Set(['spill', 'emerge', 'burp', 'wedding', 'fall']);
const KEEP = 6; // s the photo of a scene stays up, after it
const SETTLE = 0.6; // s something's been going on before there's a photo of it (the cart's let go of and picked up again, over and over)
const HOT = 3.1; // s left, and the concoction's lost its temper (goo.js mood)
const FLASKS = ['mix', 'ready', 'held', 'fly', 'floor']; // chem.js ACTS
const MASSES = { [MASS.EMERGE]: 'emerge', [MASS.BRAWL]: 'brawl', [MASS.REAR]: 'rear', [MASS.CHASE]: 'chase', [MASS.HUNGRY]: 'hungry', [MASS.SICK]: 'sick', [MASS.DYING]: 'burp' };
const ROOMS = ['office', 'stores', 'rehearsal']; // (in the order of level2.js HALLS)

const ward = (q) => {
  const room = ROOMS[q.r ?? 0];
  const act = WARD_ACTS[q.t];
  if (act === 'tell' || act === 'out') return room + act;
  if (act === 'pit') return room === 'stores' ? 'storespit' : 'officepit';
  if (room === 'rehearsal') return 'rehearsal';
  if (room === 'stores') return act === 'walk' ? 'maze' : 'buttons';
  return act === 'hunt' && q.w >= 0 ? 'wave' + Math.min(3, q.w + 1) : 'office';
};
const bar = (c) => {
  const act = FLASKS[c.a];
  if (c.o) return 'melted';
  if (act === 'mix') return 'mix' + Math.min(4, c.p + 1);
  return act === 'held' && c.f < HOT ? 'hot' : act;
};
const church = (b, c, inside) => {
  const act = BRIDE_ACTS[b.a];
  if (['fall', 'loot', 'go'].includes(act)) return act;
  if (act === 'show') return 'wedding';
  if (act === 'launch') return 'rocket';
  if (inside) return act === 'vortex' ? 'pump' : act === 'ray' ? 'ray' : 'belly';
  if (act === 'belly') return 'gullet';
  if (b.bd && ['ready', 'held', 'fly', 'floor'].includes(act)) return 'bad';
  if (act === 'held' && c?.f < HOT) return 'hot';
  return { ready: 'punch', held: 'carried', fly: 'thrown', floor: 'jilted', open: 'hurt' }[act] ?? act;
};

// Which it is. d: how the game's going (director.js packDirector); me: you (sim.js, your c:); pos: where you are
export function photoOf(d, me, pos) {
  switch (d.st) {
    case 'block':
      return d.cart && tierCount(d.cart[4]) <= 3 ? 'cakehurt' : d.op ? 'push' : 'block';
    case 'franken':
      return MASSES[d.boss?.[3]] ?? 'brawl';
    case 'leave':
      return d.go !== undefined ? 'aboard' : 'leave';
    case 'lab':
      return d.lk && d.lk[0] + d.lk[1] > 0 ? 'doors' : pos.z < LAB_CAR.z0 - 0.6 ? 'quench' : 'lab';
    case 'ward':
      return d.q ? ward(d.q) : 'office';
    case 'chem':
      return d.cm ? bar(d.cm) : 'mix1';
    case 'bride':
      return d.br ? church(d.br, d.cm, me?.st) : 'wedding';
    case 'space':
    case 'leaps':
    case 'ambush':
    case 'nearly':
    case 'decks':
      return 'cultist'; // (one for all of level 3 till it's done: the Groom, Dec 27. Nobody's anything in their hands there yet)
    case 'descent':
      return 'rocket'; // (level 4's start: two there already are)
    case 'beehive':
      return 'brawl';
    default:
      return d.st; // (level 1's other stages: each has one by its own name)
  }
}

export class PhotoView {
  // rig: the Photographer's hands (CastViewmodel), what glows on them already on its own material
  constructor(rig) {
    this.shown = null;
    this.t = 0;
    let glow = null;
    rig.root.traverse((o) => {
      if (o.isSkinnedMesh && o.material.isMeshBasicMaterial) glow = o;
    });
    if (!glow) return;
    this.map = new THREE.TextureLoader().load('images/photos/camera.png');
    this.map.colorSpace = THREE.SRGBColorSpace;
    this.map.magFilter = THREE.NearestFilter;
    this.map.minFilter = THREE.LinearFilter; // (it's a bit smaller than it's drawn, on the PS1's 240 lines)
    this.map.generateMipmaps = false;
    this.map.repeat.set(1 / COLS, 1 / ROWS);
    // The screen's the first two triangles of what glows on the model (scripts/guests/trio.py): those get the photo, and the flash keeps the rest
    const geo = glow.geometry.clone();
    const uv = new Float32Array(geo.attributes.uv.count * 2);
    const [x, y] = SIZE.map((n) => 0.5 / n); // (not the very edge: next door's would show)
    uv.set([x, y, 1 - x, y, 1 - x, 1 - y, x, 1 - y]);
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setDrawRange(0, 6);
    const screen = new THREE.SkinnedMesh(geo, new THREE.MeshBasicMaterial({ map: this.map, side: THREE.DoubleSide, fog: false }));
    screen.frustumCulled = false;
    screen.position.copy(glow.position);
    screen.quaternion.copy(glow.quaternion);
    screen.scale.copy(glow.scale);
    glow.parent.add(screen);
    screen.bind(glow.skeleton, glow.bindMatrix);
    glow.geometry = glow.geometry.clone();
    glow.geometry.setDrawRange(6, Infinity);
  }

  // Each frame
  step(d, me, pos, dt) {
    if (!d || !this.map) return;
    const now = photoOf(d, me, pos);
    this.t = now === this.shown ? 0 : this.t + dt;
    if (now === this.shown || (this.shown && this.t < (SCENES.has(this.shown) ? KEEP : SETTLE))) return;
    const n = PHOTOS.indexOf(now);
    if (n < 0) return;
    this.shown = now;
    this.t = 0;
    this.map.offset.set((n % COLS) / COLS, 1 - (Math.floor(n / COLS) + 1) / ROWS);
  }
}
