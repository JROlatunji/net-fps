export function stickPoint(e){
  return document.body.classList.contains('boss-game') && innerHeight>innerWidth
    ? [e.clientY,innerWidth-e.clientX] : [e.clientX,e.clientY];
}

// Phone controls (imported by main.js, read by game.sampleInput). Twin-stick, landscape:
// a move stick that appears wherever the left thumb lands (pushed all the way
// = sprint), drag on the right half to look, and buttons under the right
// thumb. Attack works like the mouse: tap = light, hold 0.6 s = heavy;
// Special is R, Use is E. Dragging from Attack also turns the view, so you
// can aim while swinging.
//
// It only fills in state; game.sampleInput reads it alongside the keys, so
// solo and co-op take phone input the same way they take keyboard input.
// The markup is #touch in index.html, styles under "Phone controls" in style.css.

// A phone or tablet: a coarse pointer that can touch
export const IS_TOUCH = typeof window !== 'undefined' &&
  matchMedia('(pointer: coarse)').matches && navigator.maxTouchPoints > 0;

const STICK_RADIUS = 56; // px the thumb travels for full tilt
const DEAD_ZONE = 0.2; // tilt below this doesn't move you
const SPRINT_TILT = 0.92; // tilt above this, pushing forward, sprints

// An iPhone takes quick taps, or two thumbs at once, for a zoom, whatever the
// viewport and touch-action say: only refusing the touches themselves stops it.
// (In a game, any that aren't on a button of the page's own: the controls work
// on pointer events, which still come. Two-finger zooming is off everywhere,
// or you could start a game zoomed in, with no way back out.)
function noZoom() {
  const refuse = (e) => e.cancelable && e.preventDefault();
  for (const type of ['gesturestart', 'gesturechange', 'gestureend', 'dblclick']) document.addEventListener(type, refuse, { passive: false });
  const inPlay = (e) => {
    if (!document.body.classList.contains('touch-playing')) return e.touches.length > 1 && refuse(e);
    if (e.target.closest?.('#touch') || !e.target.closest?.('button, a, input, select, label')) refuse(e);
  };
  for (const type of ['touchstart', 'touchmove', 'touchend']) document.addEventListener(type, inPlay, { passive: false });
}

export class TouchControls {
  constructor(game, { onPause }) {
    this.game = game;
    // Two simultaneous fingers on the look area pause without a fourth button.
    this.el = document.getElementById('touch');
    this.el.querySelector('.touch-look').addEventListener('touchstart', e => {
      if (game.combat?.role && !game.explore && e.targetTouches.length === 2) onPause();
    });

    this.knob = this.el.querySelector('.stick-knob');
    this.base = this.el.querySelector('.stick-base');
    this.move = { x: 0, y: 0 }; // stick tilt, y forward
    this.held = { atk: false, jump: false, use: false };
    this.stickId = null;
    this.lookIds = new Map(); // pointerId → last {x, y}: the look zone and the Attack button

    this.bindStick(this.el.querySelector('[data-touch="move"]'));
    this.bindLook(this.el.querySelector('[data-touch="look"]'));
    for (const btn of this.el.querySelectorAll('[data-hold]')) this.bindHold(btn, btn.dataset.hold);
    // Use cart: a tap takes the cart and a second tap lets go, so the right
    // thumb is free to look while the stick steers it
    this.held.cart = false;
    this.tap(this.el.querySelector('[data-touch="cart"]'), () => (this.held.cart = !this.held.cart));
    this.tap(this.el.querySelector('[data-touch="swap"]'), () => game.swapCount++);
    // (the gauntlet: guns.js)
    this.tap(this.el.querySelector('[data-touch="cast"]'), () => game.castCount++);
    this.tap(this.el.querySelector('[data-touch="pause"]'), onPause);
    // no long-press menus, text selection or page zoom on the controls
    this.el.addEventListener('contextmenu', (e) => e.preventDefault());
    noZoom();
  }

  show() {
    document.body.classList.add('touch-playing');
  }

  hide() {
    document.body.classList.remove('touch-playing');
    this.release();
  }

  release() {
    this.move.x = this.move.y = 0;
    this.stickId = null;
    this.base.classList.remove('on');
    this.lookIds.clear();
    for (const k in this.held) this.held[k] = false;
    for (const b of this.el.querySelectorAll('.down')) b.classList.remove('down');
  }

  // Turn rate: a swipe across the right half turns about 90° at 1.0×
  // sensitivity (the Groom's choice), whatever the screen's width
  look(dx, dy) {
    const g = this.game;
    const rate = (Math.PI / Math.max(window.innerWidth, 1)) * (g.sensitivity / 0.0022);
    const fine = rate * (g.sidearm?.steady ?? 1);
    g.yaw -= dx * fine;
    g.pitch = Math.max(-1.56, Math.min(1.56, g.pitch - dy * fine));
  }

  bindStick(zone,verticalOnly) {
    // Invert the portrait fallback rotation before measuring stick travel.
    let ox = 0;
    let oy = 0;
    zone.addEventListener('pointerdown', (e) => {
      if (this.stickId !== null) return;
      e.preventDefault();
      zone.setPointerCapture(e.pointerId);
      this.stickId = e.pointerId;
      [ox,oy]=stickPoint(e);
      this.base.style.transform = `translate(${ox}px, ${oy}px)`;
      this.knob.style.transform = 'translate(0px, 0px)';
      this.base.style.removeProperty('--throw');
      this.base.classList.add('on');
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.stickId) return;
      const [x,y]=stickPoint(e);
      // Project before clamping so sideways drift cannot reduce the lift.
      let dx=verticalOnly?.()?0:x-ox,dy=y-oy;
      const len = Math.hypot(dx, dy);
      if (len > STICK_RADIUS) {
        dx *= STICK_RADIUS / len;
        dy *= STICK_RADIUS / len;
      }
      this.knob.style.transform = `translate(${dx}px, ${dy}px)`;
      if(document.body.classList.contains('boss-game')){
        this.base.style.setProperty('--bearing',Math.atan2(dy,dx)+'rad');
        this.base.style.setProperty('--throw',Math.hypot(dx,dy)+'px');
      }
      this.move.x = dx / STICK_RADIUS;
      this.move.y = -dy / STICK_RADIUS;
    });
    const end = (e) => {
      if (e.pointerId !== this.stickId) return;
      this.stickId = null;
      this.move.x = this.move.y = 0;
      this.base.classList.remove('on');
    };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
  }

  // Dragging on an element turns the view (the look zone and Attack)
  dragLook(el) {
    el.addEventListener('pointerdown', (e) => this.lookIds.set(e.pointerId, { x: e.clientX, y: e.clientY }));
    el.addEventListener('pointermove', (e) => {
      const last = this.lookIds.get(e.pointerId);
      if (!last) return;
      this.look(e.clientX - last.x, e.clientY - last.y);
      last.x = e.clientX;
      last.y = e.clientY;
    });
    const end = (e) => this.lookIds.delete(e.pointerId);
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }

  bindLook(zone) {
    zone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      zone.setPointerCapture(e.pointerId);
    });
    this.dragLook(zone);
  }

  // A button that's on while a finger is on it
  bindHold(btn, key) {
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      btn.setPointerCapture(e.pointerId);
      this.held[key] = true;
      btn.classList.add('down');
    });
    const end = () => {
      this.held[key] = false;
      btn.classList.remove('down');
    };
    btn.addEventListener('pointerup', end);
    btn.addEventListener('pointercancel', end);
    if (key === 'atk') this.dragLook(btn);
  }

  tap(btn, fn) {
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      btn.classList.add('down');
      fn();
    });
    const end = () => btn.classList.remove('down');
    btn.addEventListener('pointerup', end);
    btn.addEventListener('pointercancel', end);
  }

  // The stick as movement: direction from the tilt, full speed past the dead
  // zone (same speed as the keyboard), sprint when pushed all the way forward
  moveInput() {
    const { x, y } = this.move;
    const tilt = Math.hypot(x, y);
    if (tilt < DEAD_ZONE) return { f: 0, s: 0, sprint: false };
    return { f: y / tilt, s: x / tilt, sprint: tilt > SPRINT_TILT && y > 0.5 * tilt };
  }
}
