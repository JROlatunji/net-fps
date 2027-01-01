// Whoever's playing, in what the cake gave them, for a scene to put where it likes: won (rescue.js) and lost (brink.js). board() makes them, one at a time or all at once, and spin() turns a bone.
import * as THREE from 'three';
import { castModel } from './cast.js';
import { guestRole } from './party.js';
import { outfit } from './party-view.js';
import { ARMS } from './guns.js';
import { dress } from './regalia.js';
import { suitUp } from './spacesuit.js';

const clean = (s) => s.replace(/\W/g, '');
const [_q, _e] = [new THREE.Quaternion(), new THREE.Euler()];

export class GotCake {
  // Everybody, as they've been since the cake chose them. (Whoever asked for them has view, game, root and crew: Object.create)
  // (only: just the one of them, by number. Gives how many there are)
  board(only) {
    const { game } = this;
    const all = Object.values(game.net?.roster?.() ?? {}).map((o) => guestRole(o?.char)).filter((c) => ARMS.some((a) => a.who === c)).slice(0, 16);
    if (!all.length) all.push('groom');
    if (!game.bridal) all.sort((a, b) => (b === 'groom') - (a === 'groom'));
    all.forEach((char, n) => {
      if (only !== undefined && n !== only) return;
      const a = castModel(char);
      if (!a) return;
      const f = game.crewFigure(a);
      f.root.traverse((o) => ((o.userData.shared = true), o.name === 'Rage' && (o.visible = false)));
      f.update(0.01), outfit(f, char);
      for (const o of [f.guest?.prop, f.basket]) if (o) o.visible = false;
      const suit = suitUp(f, game, char);
      let skin, cloth;
      f.root.traverse((o) => o.isSkinnedMesh && (o.userData.suit ? (cloth = o) : (skin ??= o)));
      const kit = suit && cloth ? dress(f, game, char) : null;
      if (kit) { (suit.hat.visible = cloth.visible = false), kit.show(true); for (const { o, p, q } of kit.pieces) o.position.copy(p), o.quaternion.copy(q); }
      const bones = {};
      const { bones: list, boneInverses } = skin.skeleton;
      const qs = boneInverses.map((m) => new THREE.Quaternion().setFromRotationMatrix(m.clone().invert()));
      list.forEach((b, i) => { const up = list.indexOf(b.parent); if (up >= 0) bones[clean(b.name)] = { b, q: qs[i], back: qs[i].clone().invert(), rest: qs[up].clone().invert().multiply(qs[i]) }; });
      f.root.traverse((o) => (o.userData.shared = true));
      this.root.add(f.root), this.crew.push({ f, bones, n, char, kit, suit, cloth });
    });
    return all.length;
  }
  spin(o, name, x, y, z) {
    const a = o.bones[name];
    if (a) a.b.quaternion.copy(a.rest).multiply(a.back).multiply(_q.setFromEuler(_e.set(x, y, z, 'YXZ'))).multiply(a.q);
  }
}
