// Concept pictures of the giant for level 4, out of the game's own models, armour and renderer: node scripts/concept/level-4/shot.mjs <folder>. Nothing in the game uses any of it.
import '../../../js/main.js';
import * as THREE from 'three';
import { castModel } from '../../../js/cast.js';
import { GotCake } from '../../../js/gotcake.js';
import { Rescue } from '../../../js/rescue.js';
import { Leviathan, REST } from '../../../js/leviathan.js';
import { giants } from './giants.js';
import { eastbourne, wellington } from './places.js';

const SHOTS = {
  regalia: { who: 'regalia', place: 'eastbourne', pose: 'proud', cam: [-7, 5, 38], at: [0.2, 12.4, 0], fov: 41 },
  party: { who: 'party', place: 'eastbourne', pose: 'proud', cam: [-7, 5, 34], at: [0.9, 9.9, 0], fov: 38 },
  pile: { who: 'pile', place: 'eastbourne', pose: 'proud', cam: [-6, 5, 34], at: [0.6, 9.6, 0], fov: 35 },
  heart: { who: 'party', place: 'eastbourne', pose: 'proud', cam: [-3.5, 13.4, 17.5], at: [0, 13, 0], fov: 46 },
  fight: { who: 'party', place: 'wellington', pose: 'punch', cam: [1, 8, 47], at: [4.5, 11.6, 0], fov: 40, foe: true },
};
window.concept = async (name, over = {}) => {
  const game = window.__game, o = { ...SHOTS[name], ...over };
  const scene = new THREE.Scene();
  const set = Object.assign(Object.create(Rescue.prototype), { view: game.scenery?.decks?.tiers?.view ?? {}, game, own: [], root: new THREE.Group(), u: { T: { value: 3.3 }, res: game.ps1.res }, crew: [] });
  scene.add(set.root);
  const cake = () => { const c = castModel('cake').clone(true); c.traverse((m) => (m.visible = true)); const b = new THREE.Box3().setFromObject(c), g = new THREE.Group(); const s = 1 / (b.max.x - b.min.x), mid = b.getCenter(new THREE.Vector3()); c.scale.multiplyScalar(s), c.position.set(-mid.x * s, -b.min.y * s, -mid.z * s), g.add(c), (g.high = (b.max.y - b.min.y) * s); return g; };
  const crewOf = (list) => { const p = Object.assign(Object.create(GotCake.prototype), { view: set.view, game: Object.assign(Object.create(game), { net: { roster: () => list.map((char) => ({ char })) } }), root: set.root, crew: [] }); p.board(); p.crew.forEach((c) => (c.f.root.visible = false)); return Object.fromEntries(p.crew.map((c) => [c.char, c])); };
  const cam = new THREE.PerspectiveCamera(o.fov, 16 / 9, 0.3, 14000);
  cam.position.set(...o.cam), cam.lookAt(...o.at);
  (o.place === 'eastbourne' ? eastbourne : wellington)({ scene, game, set, cam });
  const giant = giants[o.who]({ set, game, crewOf, cake, pose: o.pose });
  set.root.add(giant.root);
  if (o.foe) {
    giant.root.position.set(-13, -3.2, 0), (giant.root.rotation.y = 1.1);
    const foe = new Leviathan(set);
    set.root.add(foe.root), foe.target.set(-13, 10, 0), foe.act(3.3, 'reel', 0.12), foe.root.position.set(-26, 1.5, -4);
    void REST;
  }
  scene.traverse((m) => (m.frustumCulled = false));
  const r = game.renderer, W = 960, H = 540;
  r.setAnimationLoop(null), r.setPixelRatio(1), r.setSize(W * 2, H * 2), game.ps1.target.setSize(W, H), game.ps1.res.value.set(W, H), (game.ps1.warp = false);
  scene.updateMatrixWorld(true), cam.updateMatrixWorld();
  game.ps1.begin(), r.setClearColor(0, 1), r.clear(), r.render(scene, cam), game.ps1.end(0, 0, cam, null);
  return r.domElement.toDataURL('image/png');
};
