// Something of the bride's is coming at you, and you can't see it: purple round the edge of your screen, and an arrow to it; white, and it's now. (Half
// the time you're at the buttons, with your back to her.) If it's right there in front of you, you're on your own. For church.js: whatever draws a thing says
// when it's you it's after, and this shows whichever's soonest.

import * as THREE from 'three';

const _a = new THREE.Vector3();
const _q = new THREE.Quaternion();

export class Alarm {
  constructor(game) {
    this.game = game;
    this.list = [];
    this.el = document.createElement('div');
    this.el.className = 'magnet-warn';
    this.arrow = document.createElement('i');
    this.word = document.createElement('b');
    this.el.append(this.arrow, this.word);
    document.body.append(this.el);
  }
  // s: how long you've got. at: [x, y, z] to point at. word: what to do about it, once there's no time left. go: it's where to go, not what's coming. now: it's locked on.
  // mine: it's after you and nobody else, so you're told even if you're looking right at it
  add(s, at, { word = '', go = false, now = false, mine = false } = {}) {
    this.list.push({ s, at, word, go, now, mine });
  }
  update(time) {
    const { camera } = this.game;
    _q.copy(camera.quaternion).invert();
    const look = (o) => _a.set(...o.at).sub(camera.position).applyQuaternion(_q);
    const sees = (o) => look(o).z < 0 && Math.abs(_a.x) < -_a.z * (o.go ? 0.5 : 1.2);
    const o = this.list.filter((q) => q.mine || !sees(q)).sort((a, b) => a.s - b.s)[0];
    this.list = [];
    const { style } = this.el;
    const on = Boolean(o) && !this.game.filmed && !this.game.obs;
    if (!on) return void (style.opacity = 0);
    const seen = sees(o);
    style.opacity = o.now ? 1 : 0.6 + 0.2 * Math.sin(time * 9);
    // (paused, or gone back to the menu: nobody'd be here to take it off)
    clearTimeout(this.fade);
    this.fade = setTimeout(() => (style.opacity = 0), 400);
    this.el.classList.toggle('locked', o.now);
    this.arrow.style.display = seen ? 'none' : '';
    this.arrow.style.transform = `rotate(${Math.atan2(_a.x, -_a.z)}rad)`;
    const say = !seen && (o.now || o.go) ? o.word : '';
    if (this.word.textContent !== say) this.word.textContent = say;
  }
}
