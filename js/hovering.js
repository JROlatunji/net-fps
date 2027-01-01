// The space magnet, floating: over Jamal's hand on your way to the module (tooeasy.js); and by whoever's got it, all through the last fight, till it's in (tiersview.js). The Groom, Jan 1. How it looks is Claude's, NOT approved.
import * as THREE from 'three';
import { castModel } from './cast.js';

const VIOLET = new THREE.Color(0xb65cff), GOLD = new THREE.Color(0xffd98a);
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

export class Hovering {
  // view: decksview.js's, for its sprites
  constructor(game, view, root) {
    this.own = [];
    const keep = (o) => (this.own.push(o), o);
    const g = (this.root = new THREE.Group());
    const model = castModel('magnet');
    if (model) {
      const o = model.scene.clone(true);
      const box = new THREE.Box3();
      o.updateMatrixWorld(true);
      o.traverse((q) => { q.userData.shared = true; if (!q.isMesh) return; if (/Line|Field/.test(q.name) || q.parent?.name === 'Field') return void (q.visible = false); q.material = keep(game.lambert({ map: q.material.map ?? null, color: q.material.color ?? 0xffffff, side: THREE.DoubleSide, emissive: 0x3a1650 })); box.union(new THREE.Box3().setFromObject(q)); });
      const size = box.getSize(V()), k = 1 / Math.max(size.x, size.y, size.z);
      o.scale.multiplyScalar(k), o.position.sub(box.getCenter(V()).multiplyScalar(k)), g.add(o);
    }
    // (its field: hoops of it)
    const hoop = keep(new THREE.TorusGeometry(1, 0.018, 4, 36));
    this.hoops = [0, 1, 2, 3, 4].map(() => { const m = new THREE.Mesh(hoop, keep(new THREE.MeshBasicMaterial({ color: VIOLET, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }))); m.userData.moves = true, (m.renderOrder = 4), g.add(m); return m; });
    this.halo = view.sprite(0xb65cff, 5);
    g.userData.moves = true, root.add(g), this.hide();
  }
  // at: where; size: m across; live: 0, it's dead, to 1; call: how much it wants to be somewhere, 0 to 1; glow: m across the light of it; gold: how much of that's hers
  put(at, size, time, { live = 1, call = 0, glow = 1.5, bright = 0.55, gold = 0, tip = 0, spin = 0 } = {}) {
    const { root: g, halo } = this;
    (g.visible = true), (halo.visible = live > 0.01);
    g.position.copy(at), g.scale.setScalar(size), g.rotation.set(0.25 * Math.sin(time * 1.3) * live + tip, time * 1.4 * live + spin, 0.2 * Math.sin(time * 1.7) * live);
    this.hoops.forEach((h, n) => { const u = (time * (0.5 + 0.8 * call) + n / 5) % 1; h.rotation.set(n * 1.3 + time * 0.7, n * 2.1, 0), h.scale.setScalar(0.5 + 0.75 * u), (h.material.opacity = 0.6 * (1 - u) * Math.min(1, u * 5) * live), h.material.color.lerpColors(VIOLET, GOLD, gold); });
    halo.position.copy(at), halo.scale.setScalar(glow * (1 + 0.08 * Math.sin(time * 11))), (halo.material.opacity = bright * live), halo.material.color.lerpColors(VIOLET, GOLD, gold);
  }
  hide() {
    this.root.visible = this.halo.visible = false;
  }
  dispose() {
    this.root.removeFromParent();
    for (const o of this.own) o.dispose();
  }
}
