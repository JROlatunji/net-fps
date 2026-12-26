// The screens in the bride's stomach (three.js), for belly.js: what everybody else is up to out in the church, by the TV's own camera (game.js observe), so whoever's in
// there can see how it's going (the Groom, Dec 26). One picture on all of them. Where they are and what they look like are Claude's, NOT approved.
//
// It's the whole scene drawn over again, small, and only so many times a second: that's what a phone can spare.

import * as THREE from 'three';
import { BELLY as B, UP } from './level2.js';
import { newShot } from './downcam.js';
import { canvas, words } from './belly.js';
import { Bits } from './office.js';

const EVERY = 1 / 12; // s between one picture and the next
const [WIDE, HIGH] = [320, 180];
// [x, y, z, which way it faces, how wide]: the corner across from the way out, either side of you, and over the way you came
const AT = [[B.x + 5.5, UP + 2.7, B.z - 5.5, -Math.PI / 4, 4], [B.x - 7.2, UP + 3.4, B.z + 1.6, Math.PI / 2, 5], [B.x + 7.2, UP + 3.4, B.z + 1.6, -Math.PI / 2, 5], [B.x, UP + 3.5, B.z + 7.25, Math.PI, 5.4]];

export class OutsideTv {
  constructor(belly) {
    this.game = belly.game;
    this.belly = belly;
    this.root = belly.root;
    this.shot = Object.assign(newShot(), { pos: new THREE.Vector3(), yaw: 0 });
    this.cam = new THREE.PerspectiveCamera(60, WIDE / HIGH, 0.1, 200);
    this.target = new THREE.WebGLRenderTarget(WIDE, HIGH, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.NearestFilter, generateMipmaps: false });
    this.picture = new THREE.MeshBasicMaterial({ map: this.target.texture, fog: false });
    this.none = new THREE.MeshBasicMaterial({ fog: false, map: canvas(256, 144, (g, w, h) => {
      for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) (g.fillStyle = `hsl(280 20% ${8 + 34 * Math.random()}%)`), g.fillRect(x, y, 4, 4);
      words(g, 'NOBODY OUT THERE', w / 2, h / 2, w - 30, 40, '#fff');
    }) });
    const on = canvas(256, 40, (g, w, h) => ((g.fillStyle = '#1c1418'), g.fillRect(0, 0, w, h), (g.fillStyle = '#ff3a3a'), g.beginPath(), g.arc(24, h / 2, 9, 0, 7), g.fill(), words(g, 'LIVE FROM THE CHURCH', w / 2 + 16, h / 2 + 2, w - 60, 30, '#fff')));
    this.faces = AT.map(([x, y, z, turn, wide]) => {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.rotation.y = turn;
      const high = (wide * HIGH) / WIDE;
      const b = new Bits();
      const [hw, hh] = [wide / 2, high / 2];
      b.box(-hw - 0.16, hw + 0.16, -hh - 0.42, hh + 0.16, -0.5, -0.03, '#2c2a33').box(-hw - 0.2, hw + 0.2, hh + 0.1, hh + 0.2, -0.55, 0.05, '#c9a03a').box(-hw - 0.2, hw + 0.2, -hh - 0.48, -hh - 0.38, -0.55, 0.05, '#c9a03a');
      // (and what's holding it up: her)
      for (const e of [-1, 1]) for (const v of [-1, 1]) b.bar(new THREE.Vector3(e * hw * 0.8, v * hh * 0.7, -0.4), new THREE.Vector3(e * (hw + 0.5), v * (hh + 0.7), -1.4), 0.11, '#a83a48');
      g.add(b.mesh(belly.paint));
      const face = new THREE.Mesh(new THREE.PlaneGeometry(wide, high), this.picture);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(wide * 0.62, wide * 0.097), new THREE.MeshBasicMaterial({ map: on, fog: false }));
      sign.position.set(0, -hh - 0.19, 0);
      g.add(face, sign);
      this.root.add(g);
      return face;
    });
    this.next = 0;
  }

  // After your own picture's drawn. view: net's, as it was
  draw(view) {
    const { game, belly } = this;
    if (!this.root.visible || belly.down.visible || !view?.['d:0']?.br) return void (this.last = undefined);
    if (game.time < this.next) return;
    this.next = game.time + EVERY;
    const me = game.net?.myId;
    const any = [...game.remote.keys()].some((id) => id !== me && view['c:' + id] && !view['c:' + id].st);
    for (const m of this.faces) m.material = any ? this.picture : this.none;
    if (!any) return;
    const dt = Math.min(0.2, game.time - (this.last ?? game.time - EVERY));
    this.last = game.time;
    const church = game.scenery.bride;
    const r = game.renderer;
    const { fog } = game.scene;
    // (everything it's about to borrow)
    const kept = Object.fromEntries(['obs', 'watch', 'pos', 'yaw', 'camera', 'shake', 'cutT', 'cutOut'].map((k) => [k, game[k]]));
    const lights = game.scenery.lights.map((l) => [l, l.color.getHex(), l.intensity, l.distance, l.position.clone()]);
    const air = [fog.color.getHex(), fog.near, fog.far];
    const back = game.scene.background;
    const outside = church.outside;
    try {
      Object.assign(game, { obs: this.shot, watch: this.shot, pos: this.shot.pos, yaw: this.shot.yaw, camera: this.cam, cutT: undefined, cutOut: undefined, shake: 0 });
      game.observe(view, dt);
      this.shot.yaw = game.yaw;
      this.cam.updateMatrixWorld();
      this.root.visible = church.outside = false;
      church.light(game.scenery.lights, view['d:0'], game.time);
      const [color, near, far] = game.scenery.air();
      fog.color.set(color), (fog.near = near), (fog.far = far);
      if (back?.isColor) game.scene.background = fog.color;
      r.setRenderTarget(this.target);
      r.render(game.scene, this.cam);
    } finally {
      r.setRenderTarget(null);
      game.scene.background = back;
      this.root.visible = true;
      church.outside = outside;
      Object.assign(game, kept);
      for (const [l, c, p, d, at] of lights) l.color.setHex(c), (l.intensity = p), (l.distance = d), l.position.copy(at);
      fog.color.setHex(air[0]), (fog.near = air[1]), (fog.far = air[2]);
    }
  }
}
