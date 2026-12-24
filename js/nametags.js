// The names over people's heads, and the icon on them: ordinary text on the page, over the picture and under everything
// else, so they're sharp at any resolution (the Groom, Dec 25: “at native resolution no matter what”) and cost next to
// nothing. (Drawn by the game instead, the whole picture had to be at the screen's own resolution: half the frame rate.)
//
// Where they go: game.js keeps a sprite over each person that's never drawn (setAvatarName, showStatus, stackNames), and
// this puts the text where it'd have been.

import * as THREE from 'three';

const SIZE = 80 / 512; // the letters' height, of the sprite's
const _at = new THREE.Vector3();
const urls = new Map(); // an icon's texture → its picture

const picture = (map) => {
  if (!urls.has(map)) urls.set(map, map.image.toDataURL());
  return urls.get(map);
};

export class NameTags {
  constructor() {
    this.root = document.createElement('div');
    this.root.id = 'names';
    document.getElementById('game').after(this.root);
  }

  // picked: the one level 2's concoction would go to
  update(people, camera, on, picked = null) {
    this.root.classList.toggle('hidden', !on);
    if (!on) return;
    const [w, h] = [window.innerWidth, window.innerHeight];
    const tall = 2 * Math.tan((camera.fov * Math.PI) / 360);
    for (const av of people) {
      const { label } = av;
      if (!label) continue;
      if (!av.tag) {
        av.tag = document.createElement('div');
        av.tag.append(document.createElement('img'), document.createElement('span'));
        this.root.append(av.tag);
      }
      const [img, span] = av.tag.children;
      label.getWorldPosition(_at);
      _at.applyMatrix4(camera.matrixWorldInverse);
      const far = -_at.z;
      const seen = av.group.visible && label.visible && far > 0.2;
      av.tag.style.display = seen ? '' : 'none';
      if (!seen) continue;
      _at.applyMatrix4(camera.projectionMatrix);
      const size = (label.scale.y / (far * tall)) * h; // (the sprite, in px)
      const [x, y] = [((_at.x + 1) / 2) * w, ((1 - _at.y) / 2) * h];
      if (span.textContent !== av.name) span.textContent = av.name;
      av.tag.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      av.tag.style.fontSize = `${(size * SIZE).toFixed(1)}px`;
      av.tag.style.zIndex = String(Math.max(0, 1000 - Math.round(far * 4))); // (the nearest in front)
      av.tag.classList.toggle('picked', av === picked);
      span.style.color = `#${label.material.color.getHexString()}`;
      img.style.display = av.icon ? '' : 'none';
      if (!av.icon) continue;
      const src = picture(av.icon.material.map);
      if (img.getAttribute('src') !== src) img.src = src;
      const big = av.icon.scale.y * size;
      const c = av.icon.center;
      Object.assign(img.style, { width: `${big}px`, height: `${big}px`, left: `${-c.x * big}px`, top: `${(c.y - 1) * big}px` });
    }
  }
}
