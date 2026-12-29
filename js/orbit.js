// Level 3's menu: skim the congregation, then rise above the station.
// Borrow the opening's scenery without starting its clock, audio or cutscene.
import { DECK, Opening } from './opening.js';

const LOOP = 42;
const CENTRE = DECK.mid;

export class Orbit extends Opening {
  constructor(game) {
    super(game, { title: true });
    this.T = 0;
    this.where = { hold: true, spot: [0.66, 0.6] }; // (you go right round, and New Zealand's always there: earth.js)
    this.dawn.visible = this.panel.visible = this.fresh.visible = this.wisp.visible = this.sparks.visible = false;
    this.burning.visible = this.crumbs.visible = this.streaks.visible = false;
    for (const m of this.risen) m.visible = false;
    this.cake.scale.setScalar(5);
    this.halo.scale.setScalar(9);
    this.halo.material.color.setScalar(0.3);
    game.scene.add(this.root);
  }

  dispose() {
    // The crowd also owns instance buffers and textures in shader uniforms.
    for (const mesh of this.devoted.root.children) {
      mesh.material.uniforms.map?.value.dispose();
      mesh.dispose();
    }
    super.dispose();
  }

  update(dt) {
    const t = (this.T += dt);
    const cam = this.game.camera;
    const a = 0.65 + (this.game.motion ? t * 2 * Math.PI / LOOP : 0);
    const high = (1 - Math.cos(2 * a)) / 2;
    const r = 10 + 10 * high;
    const home = this.root.position;
    cam.position.set(r * Math.sin(a), 1.65 + 10 * high, CENTRE + r * Math.cos(a)).add(home);
    cam.lookAt(home.x, home.y + 2, home.z + CENTRE);
    if (cam.aspect > 1.2) cam.rotateY(0.27);
    const fov = cam.aspect < 1 ? 84 : 58;
    if (cam.fov !== fov) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }

    this.earth(42, 0.32, 0, 0.85, [0, 0, CENTRE]);
    this.horizon(cam);
    const pulse = 0.8 + 0.2 * Math.cos(t * 3);
    this.light(0.4, [0xffcd96, 1.5, -40, 30, -50], [[0x59cfff, 160 * pulse, 26, 0, 2, CENTRE], [0xffac62, 38, 12, 0, 4, CENTRE]]);
    this.circle.material.color.setScalar(pulse);
    this.great.material.color.setScalar(pulse * 1.4);
    this.beacon.quaternion.copy(cam.quaternion);
    this.cake.position.set(0, 4.4 + 0.38 * Math.sin(t * 0.9), CENTRE);
    this.cake.rotation.set(0.18, t * 0.5, 0.14 * Math.sin(t * 0.6));
    this.halo.position.copy(this.cake.position);
    this.halo.quaternion.copy(cam.quaternion);
    // The bow travels out from the centre, leaving the next row reaching for the cake.
    this.move(t, this.cake.position, (o) => this.pray(o, t - 0.12 * Math.hypot(o.x, o.z - CENTRE)), () => 1);
  }
}
