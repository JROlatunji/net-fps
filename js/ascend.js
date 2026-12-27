// What the cake's magic makes of your space suit (the Groom, Dec 27: “bursts of light transform each player character into space armour”): a battlesuit, lit from inside with the angel's
// gold, and each one's own picture still on it (spacesuit.js), so you can tell whose it is. From the scene before the decks (nearly.js) on, and on everybody else out there (decksview.js).
// How it looks is Claude's, NOT approved.
import * as THREE from 'three';

const GOLD = new THREE.Color(0xffd98a);
// suit: what spacesuit.js suitUp gave back. k: 0, as it was, to 1, armour
export function armour(suit, k, time) {
  const m = suit?.body?.material;
  if (!m || !m.emissive) return;
  const was = (m.userData.was ??= { emissive: m.emissive.clone(), color: m.color.clone(), intensity: m.emissiveIntensity ?? 1 });
  k = Math.max(0, Math.min(1, k));
  if (k === (m.userData.k ?? 0) && k === 0) return;
  m.userData.k = k;
  m.emissive.copy(was.emissive).lerp(GOLD, 0.65 * k);
  m.color.copy(was.color).lerp(_w.setRGB(1.15, 1.1, 1.05), 0.35 * k);
  m.emissiveIntensity = was.intensity + k * (1.1 + 0.25 * Math.sin(time * 3.1));
}
const _w = new THREE.Color();
