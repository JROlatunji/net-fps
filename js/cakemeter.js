// How near you are to winning, on the screen, in level 3's last fight (the Groom, Dec 29: “there is not even a charging up meter anywhere on the screen, so no one knows how close we are to winning!”). No words on it: a magnet at one
// end, and the cake, coming along it to the magnet as it fills. It goes orange, and slips, when they're undoing it; and it dims when there's nobody in the ring. What it looks like is Claude's, NOT approved.
const INKS = { r: '#e0343c', d: '#a01c2c', w: '#f6f1ff', g: '#b9b3cc', y: '#ffd75a', o: '#ff8a1c', c: '#ffe9c9', p: '#ff9fc0', b: '#8a4b2c', k: '#1a0b26' };
const MAGNET = ['..rrrrrr..', '.rrrrrrrr.', 'rrrddddrrr', 'rrd....drr', 'rr......rr', 'rr......rr', 'rr......rr', 'ww......ww', 'ww......ww', 'gg......gg'];
const CAKE = ['.....y.....', '.....o.....', '.....w.....', '...ccccc...', '...pcpcp...', '..ccccccc..', '..bbbbbbb..', '.ccccccccc.', '.pcpcpcpcp.', 'ccccccccccc', 'bbbbbbbbbbb', 'ccccccccccc'];
function draw(rows, to, css) {
  const e = document.createElement('canvas');
  (e.width = rows[0].length), (e.height = rows.length), (e.style.cssText = `image-rendering:pixelated;${css}`);
  const g = e.getContext('2d');
  rows.forEach((row, y) => [...row].forEach((c, x) => INKS[c] && ((g.fillStyle = INKS[c]), g.fillRect(x, y, 1, 1))));
  return to.append(e), e;
}

export class CakeMeter {
  constructor(to) {
    const make = (css, parent) => { const e = document.createElement('div'); e.style.cssText = css; parent.append(e); return e; };
    this.el = make('position:absolute;left:50%;top:calc(106px + env(safe-area-inset-top));width:min(520px,50vw);height:clamp(16px,2.4vw,24px);transform:translateX(-50%);display:none', to);
    this.el.setAttribute('role', 'progressbar'), this.el.setAttribute('aria-label', 'Magnet');
    this.track = make('position:absolute;inset:0;border:2px solid #e6d2ff;border-radius:6px;overflow:hidden;background:#0d0616d9;box-shadow:0 0 14px #a838ff66', this.el);
    this.fill = make('height:100%;width:0;background:repeating-linear-gradient(115deg,#7a1fd0 0 10px,#b14bff 10px 20px)', this.track);
    for (const n of [33.3, 66.7, 95]) make(`position:absolute;left:${n}%;top:0;bottom:0;width:2px;margin-left:-1px;background:#e6d2ff88`, this.track);
    draw(MAGNET, this.el, 'position:absolute;left:-14px;top:50%;height:230%;transform:translate(-60%,-50%) rotate(90deg)');
    this.cake = draw(CAKE, this.el, 'position:absolute;top:50%;height:250%;transform:translate(-50%,-56%);left:100%');
    this.k = 0;
  }
  // k: how far on, 0 to 1 (nothing: put it away); on: there's somebody in the ring; back: it's being undone
  // stuck: Ghrill's jamming it, and it's orange, like the lines she's got hold of: haul.js (gunfight.js stops)
  update(k, on, back, dt, time, stuck = 0) {
    const show = k !== undefined;
    if (this.shown !== show) (this.shown = show), (this.el.style.display = show ? '' : 'none');
    if (!show) return void (this.k = 0);
    this.k += (k - this.k) * (1 - Math.exp(-9 * dt));
    // (she's let go of it: it jumps)
    if (this.was_ && !stuck) this.hop = 1;
    this.was_ = stuck;
    this.hop = Math.max(0, (this.hop ?? 0) - dt * 2.2);
    this.fill.style.width = `${100 * this.k}%`;
    this.fill.style.backgroundImage = stuck ? 'repeating-linear-gradient(115deg,#c23a08 0 10px,#ff7a1c 10px 20px)' : back ? 'repeating-linear-gradient(65deg,#0e4fa8 0 10px,#3c9cff 10px 20px)' : 'repeating-linear-gradient(115deg,#7a1fd0 0 10px,#b14bff 10px 20px)';
    this.fill.style.backgroundPosition = `${(-time * (stuck ? 0 : back ? 60 : on ? -34 : 0)) % 200}px 0`;
    this.track.style.borderColor = stuck ? '#ffb070' : back ? '#9fd0ff' : '#e6d2ff';
    this.el.style.opacity = on || back || stuck ? 1 : 0.55 + 0.2 * Math.sin(time * 6);
    this.cake.style.left = `${100 - 93 * this.k}%`;
    const jig = stuck ? 1.6 * Math.sin(time * 60) : back ? 2.4 * Math.sin(time * 44) : 0;
    this.cake.style.transform = `translate(calc(-50% + ${jig}px),${-56 - 26 * Math.sin(this.hop * Math.PI)}%) rotate(${on ? 5 * Math.sin(time * 7) : 0}deg)`;
    this.el.setAttribute('aria-valuenow', Math.round(k * 100));
  }
}
