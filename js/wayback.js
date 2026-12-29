// The way back to the ship, once you've got the cake (rescue.js run): in off the deck, through the station, and out by the airlock you came in by at the start of level 3 (his, the Groom, Dec 29). It's the real one: airlock.js, rounddoors.js and
// the hall behind its window (pandemonium.js), borrowed for as long as it takes. The great round door's open now; you're straight across, and into the rocket; and that rolls shut. How it's shot is Claude's, NOT approved.
import * as THREE from 'three';
import { V, clamp, mix, soft, some } from './doomkit.js';
import { ROCKET, DOOR } from './rounddoors.js';

const FROM = -15.5, GO = 5.7; // m: where they come out of the dark, in there; and m/s
const IN = 4.4; // and where you can't see them any more, in the rocket
const LAMPS = 14; // (leapslook.js)

export class WayBack {
  constructor(set) {
    Object.assign(this, { set, L: set.view.L, on: false });
    this.lamp = { p: V(), c: new THREE.Color(0xffc877).multiplyScalar(2.6), r: 11, k: 1 };
  }
  // Out of the way of whatever's normally going on in there; and back how it was
  open(on) {
    const { L } = this;
    if (on === this.on || !L?.airlock) return;
    this.on = on;
    const { doors, hall } = L.airlock;
    if (on) {
      this.was = [L.root.visible, hall.root.visible, doors.station.position.clone(), doors.station.rotation.z, doors.pane.visible, L.hull?.visible];
      L.root.visible = hall.root.visible = true, L.hull && (L.hull.visible = true), (doors.pane.visible = false);
      this.gone = [hall.devoted.root, hall.men.root, hall.drops, hall.fire, hall.sparks, hall.glass, hall.carver.root, hall.watcher.root, ...hall.bearers.map((o) => o.root), ...hall.runners.map((o) => o.root), ...(hall.franks ?? []).map((f) => f.root), ...L.airlock.crew.map((f) => f.root)].filter((o) => o?.visible);
      for (const o of this.gone) o.visible = false;
    } else {
      const [root, room, at, turn, pane, hull] = this.was;
      (L.root.visible = root), (hall.root.visible = room), doors.station.position.copy(at), (doors.station.rotation.z = turn), (doors.pane.visible = pane), L.hull && (L.hull.visible = hull);
      for (const o of this.gone) o.visible = true;
      doors.update(undefined, -1, 0);
    }
  }
  // s: since they came in at the far end of it. tail: m from her to the last of them
  long(tail) { return (IN - FROM + tail) / GO; }
  film({ T, s, cam, lens, shake, tall, tail }) {
    const { set, L } = this;
    this.open(true);
    if (!L?.airlock) return 1;
    // (the jumps' own view turns itself off, every frame, when it's not the jumps)
    (L.root.visible = L.airlock.hall.root.visible = true), L.hull && (L.hull.visible = true), (L.airlock.doors.pane.visible = false);
    const { doors } = L.airlock;
    const x = FROM + GO * s;
    set.dash({ T, at: (side, back) => V(x + back, 0, DOOR - side), yaw: Math.PI / 2, narrow: (q) => 1 - 0.4 * Math.exp(-(((q.x - 3.3) / 1.5) ** 2)) - 0.12 * Math.exp(-(((q.x + 3.2) / 1.2) ** 2)), lift: (q) => 0.24 * (Math.exp(-(((q.x + 3.2) / 0.5) ** 2)) + Math.exp(-(((q.x - 3.3) / 0.55) ** 2)) + 0.8 * clamp((q.x - 3.3) * 4)), gone: (q) => q.x > IN });
    set.her(x, 1.02 + 0.05 * Math.abs(Math.sin(T * 9.6)) + 0.2 * soft((x - 2.4) / 1), DOOR, 0.4 * Math.sin(T * 2), x > IN ? 0 : 0.3, 0.05 * Math.sin(T * 9.6)), (set.cake.visible = x < IN);
    // (down on both sides of you, in there. There's never been one in the airlock, and there isn't now)
    set.flock.forEach((q, k) => {
      const e = k % 2 ? 1 : -1, i = k >> 1;
      if (i >= 40) return void (q.y = -60);
      const row = i % 3;
      Object.assign(q, { x: -4.9 - Math.floor(i / 3) * 1.35 - 0.5 * q.id, y: 0.08, z: DOOR + e * (2.15 + row * 1.15 + 0.4 * some(k, 151)), tilt: 0 }), (q.yaw = Math.atan2(x + 1 - q.x, DOOR - q.z));
      const by = Math.exp(-(((q.x - x) / 4) ** 2));
      (q.bow = 0.9 * (1 - by)), (q.reach = 1.1 * by), q.look.setFromEuler(_e.set(mix(-0.25, 1.25, soft(q.bow * 1.2)), q.yaw, 0, 'YXZ'));
    });
    set.devoted.root.visible = true, (set.devoted.blaze.value = 1), set.devoted.draw(set.flock, T, cam.position);
    // the doors: that one's rolled right out of the way; and the rocket's, once you're all in
    doors.update(undefined, -1, T);
    doors.station.position.z = DOOR + 3.75, (doors.station.rotation.z = -2);
    const shut = soft((s - this.long(tail) - 0.05) / 0.75);
    doors.rocketLeaf.position.x = -(1 - shut) * 2.7, (doors.rocketLeaf.rotation.z = ((1 - shut) * 2.7) / ROCKET.r);
    if (x < -2.2) { const k = soft((x - FROM) / 12); cam.position.set(mix(1.2, 2.5, k), mix(1.75, 1.45, k), DOOR + mix(0.5, -1.15, k)), cam.lookAt(-9, 1.35, DOOR), lens(tall ? 74 : 60); }
    else { const k = soft((s - (-2.2 - FROM) / GO) / 2.2); cam.position.set(mix(-2.5, -1.5, k), mix(2.3, 1.9, k), mix(14.9, 15.5, k)), cam.lookAt(mix(2, 3.2, k), 1.35, DOOR), lens(tall ? 82 : 66); }
    shake(0.045 + 0.12 * Math.exp(-Math.max(0, s - this.long(tail) - 0.78) * 7) * (shut >= 1));
    // whatever lights there are near you, and hers
    this.lamp.p.copy(set.cake.position).setY(1.9), (this.lamp.k = x < IN ? 1 : 0.15);
    const near = L.lamps.map((o) => [o, cam.position.distanceTo(o.p) - o.r * 1.5]).sort((a, b) => a[1] - b[1]).slice(0, LAMPS - 1).map(([o]) => o);
    L.lampP.value.forEach((v, i) => { const o = i ? near[i - 1] : this.lamp; if (o) v.set(o.p.x, o.p.y, o.p.z, o.r); });
    L.lampC.value.forEach((c, i) => { const o = i ? near[i - 1] : this.lamp; o ? c.copy(i && o.c.r > 1.5 * (o.c.g + o.c.b) ? _k.setRGB(0.3, 0.45, 0.7) : o.c).multiplyScalar(i ? 1 : o.k) : c.setRGB(0, 0, 0); });
    set.lights[0].intensity = 1.25, (set.lights[1].intensity = 0.7);
    return 0;
  }
}
const [_e, _k] = [new THREE.Euler(), new THREE.Color()];
