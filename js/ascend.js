// What the cake's magic does to you (the Groom, Dec 27: “bursts of light transform each player character into space armour”): the suit lights up with the angel's gold, the armour comes on over it
// from the feet up (battlesuit.js), and what you were holding is gone, with a rifle in its place. From the scene before the fight (nearly.js) on, and on everybody else out there (decksview.js).
// How it looks is Claude's, NOT approved.
import * as THREE from 'three';

const GOLD = new THREE.Color(0xffd98a);
// suit: what spacesuit.js suitUp gave back. k: 0, as it was, to 1, in armour
export function armour(suit, k, time) {
  const m = suit?.body?.material;
  if (!m || !m.emissive) return;
  k = Math.max(0, Math.min(1, k));
  const was = (m.userData.was ??= { emissive: m.emissive.clone(), color: m.color.clone(), intensity: m.emissiveIntensity ?? 1 });
  // (the suit itself: lit up as the light hits it, and then a little gold under the plates)
  const flash = k > 0 && k < 1 ? Math.sin(Math.PI * k) : 0;
  m.emissive.copy(was.emissive).lerp(GOLD, Math.min(0.9, 0.35 * k + 0.6 * flash));
  m.color.copy(was.color);
  m.emissiveIntensity = was.intensity + 0.4 * k + 2.2 * flash;
  const P = suit.plates;
  if (!P) return;
  P.visible = k > 0;
  const { form, flare } = P.material.userData;
  form.value = k * 1.12;
  flare.value = 0.06 + 0.04 * Math.sin(time * 3.1) + 1.6 * flash;
  P.material.emissiveIntensity = 1 + 0.18 * Math.sin(time * 2.3);
  suit.arm?.(k > 0.6);
}
