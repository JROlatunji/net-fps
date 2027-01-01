// The board in the room at the bottom of level 3's jumps (the Groom, Jan 1): everybody's face (his), their time, and how many times they fell. Whoever's in is in order, quickest first; whoever isn't yet is
// after them, dim, with their clock still going and their falls going up as you watch. leapstimes.js has the numbers. How it looks is Claude's, NOT approved.
import * as THREE from 'three';
import { crackedScreen } from './crackedscreen.js';
import { guestRole } from './party.js';

const AT = { x: 358, y: -85.05, z: -105.5, w: 11.3, h: 4.1 }; // (the long wall with no window in it: leaps.js, section 11)
const [W, H] = [1240, 450];
const HEAD = [41, 26, 112]; // (the bit of each picture that's their head: x, y, and how big)
const FONT = 'Rajdhani, "Arial Narrow", system-ui, sans-serif';
const INK = { back: '#04101a', line: '#123a52', first: '#ffd75a', in: '#e8f6ff', out: '#4c88a8', falls: '#ff6a5a' };
export const clock = (s) => { const n = Math.max(0, Math.floor(s)); return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`; };

export class LeapsBoard {
  constructor(game, to) {
    this.game = game;
    this.faces = new Map();
    const c = (this.canvas = Object.assign(document.createElement('canvas'), { width: W, height: H }));
    this.ink = c.getContext('2d');
    this.map = new THREE.CanvasTexture(c);
    (this.map.colorSpace = THREE.SRGBColorSpace), (this.map.anisotropy = 4);
    this.screen = crackedScreen(game, this.map, AT.w, AT.h);
    this.all = this.screen.group;
    this.all.position.set(AT.x, AT.y, AT.z);
    to.add(this.all);
  }

  // Whoever they're playing: the picture, once it's here (and then it's drawn again)
  face_(who) {
    if (!this.faces.has(who)) {
      const i = new Image();
      (i.onload = () => (this.key = '')), (i.src = `images/faces/${who}.jpg`), this.faces.set(who, i);
    }
    const i = this.faces.get(who);
    return i.complete && i.naturalWidth ? i : null;
  }

  // list: leapstimes.js packTimes; T: the level's clock
  update(list, T) {
    const near = this.game.camera.position.distanceTo(this.all.position) < 60;
    if (this.all.visible !== near) this.all.visible = near;
    if (!near) return;
    this.screen.update(this.game.time);
    const names = this.game.net?.roster() ?? {};
    const rows = (list ?? []).map(([id, v, falls]) => ({ name: (names[id]?.name ?? '').replace('Bot · ', ''), who: guestRole(names[id]?.char ?? 'groom'), in: v >= 0, time: clock(v >= 0 ? v : T + v), falls }));
    const key = JSON.stringify(rows);
    if (key === this.key) return;
    (this.key = key), this.draw(rows), (this.map.needsUpdate = true);
  }

  draw(rows) {
    const g = this.ink;
    (g.fillStyle = INK.back), g.fillRect(0, 0, W, H);
    // A card each: their face, and next to it their name, over their time and their falls. Four of them down the middle, or two fours: there's never more than eight of you (his)
    const two = rows.length > 4;
    const wide = 560; // (and a bit left over at the end, where it's broken: crackedscreen.js)
    const tall = (H - 24) / 4;
    (g.fillStyle = INK.line), two && g.fillRect(wide + 8, 24, 3, H - 48);
    g.textBaseline = 'middle';
    rows.forEach((r, n) => {
      const x = two ? Math.floor(n / 4) * wide : (W - wide) / 2;
      const y = 12 + ((two ? n % 4 : n) + 0.5) * tall;
      const ink = !r.in ? INK.out : n === 0 ? INK.first : INK.in;
      const f = tall - 8;
      const [face, name] = [x + 84, x + 84 + f + 18];
      (g.fillStyle = ink), (g.textAlign = 'right'), (g.font = `700 64px ${FONT}`), r.in && g.fillText(n + 1, x + 68, y + 4);
      // (dim till they're in. Then it's drawn over itself as well: it's dark in there, and they're small)
      const pic = this.face_(r.who);
      const put = (a) => ((g.globalAlpha = a), pic && g.drawImage(pic, HEAD[0], HEAD[1], HEAD[2], HEAD[2], face, y - f / 2, f, f));
      put(r.in ? 1 : 0.6);
      if (r.in) (g.globalCompositeOperation = 'lighter'), put(0.45), (g.globalCompositeOperation = 'source-over');
      g.globalAlpha = 1;
      (g.textAlign = 'left'), (g.font = `700 52px ${FONT}`);
      let s = r.name;
      while (s.length > 1 && g.measureText(s).width > x + wide - 16 - name) s = s.slice(0, -1);
      g.fillText(s, name, y - tall * 0.2);
      g.globalAlpha = r.in ? 1 : 0.6;
      this.watch(name + 18, y + tall * 0.25), (g.fillStyle = ink), (g.font = `700 50px ${FONT}`), g.fillText(r.time, name + 46, y + tall * 0.27);
      this.tumble(name + 204, y + tall * 0.25), (g.fillStyle = INK.falls), g.fillText(r.falls, name + 236, y + tall * 0.27);
      g.globalAlpha = 1;
    });
  }
  // what each number is: a stopwatch, and somebody upside down
  watch(x, y) {
    const g = this.ink;
    (g.strokeStyle = g.fillStyle = INK.in), (g.lineWidth = 4);
    g.beginPath(), g.arc(x, y + 3, 15, 0, 6.2832), g.stroke();
    g.fillRect(x - 5, y - 21, 10, 6);
    g.beginPath(), g.moveTo(x, y - 6), g.lineTo(x, y + 3), g.lineTo(x + 7, y + 7), g.stroke();
  }
  tumble(x, y) {
    const g = this.ink;
    (g.strokeStyle = g.fillStyle = INK.falls), (g.lineWidth = 5), (g.lineCap = 'round');
    g.save(), g.translate(x, y), g.rotate(2.6), g.scale(1.3, 1.3);
    g.beginPath(), g.arc(0, -15, 6.5, 0, 6.2832), g.fill();
    for (const l of [[0, -8, 0, 6], [0, -4, -12, -12], [0, -4, 12, -12], [0, 6, -9, 18], [0, 6, 10, 16]]) g.beginPath(), g.moveTo(l[0], l[1]), g.lineTo(l[2], l[3]), g.stroke();
    g.restore();
  }

  dispose() {
    this.screen.dispose();
    this.map.dispose();
  }
}
