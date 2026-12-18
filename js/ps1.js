// The frame's look, added to net-fps's three.js renderer (game.js uses it).
// Midnight neon (the Groom's pick, Dec 18): drawn 480 pixels tall (360 on
// phones), then a soft glow off the bright parts (lit windows, neon, lamps),
// a teal-shadow, orange-light grade and a vignette. The old PS1 look stays
// behind the Retro pixels setting:
//
// - Low resolution: the scene is drawn 240 pixels tall, as wide as the
//   screen's shape needs (about 427×240 on 16:9), then scaled up with hard
//   pixels.
// - Vertex snapping: every vertex lands on that pixel grid, so geometry
//   wobbles as it moves.
// - Warping textures: affine texture mapping (no perspective correction),
//   the PS1's swimming textures. Only from a few metres out: up close (a
//   wall beside you in a stairwell or a train) full warping smears the
//   texture across the screen's edges, so near surfaces fade to normal
//   mapping. A Settings toggle turns the warping off.
// - 15-bit colour with ordered dithering (a Settings toggle), as the PS1's
//   5 bits per channel.
//
// patch(material) adds the snapping and warping to any built-in material;
// begin() / end() wrap the frame's render passes.

import * as THREE from 'three';

export const PS1_HEIGHT = 240; // the Retro pixels setting
export const NEON_HEIGHT = 480;
export const NEON_HEIGHT_TOUCH = 360;

const QUAD_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

// Linear colour in, sRGB out (written directly: no three.js conversion after),
// quantised to 5 bits a channel with a 4×4 Bayer dither when it's on.
// flash: light added over the whole frame for a moment (game.js screenFlash)
const QUAD_FRAG = /* glsl */ `
uniform sampler2D tColor;
uniform vec2 res;
uniform float dither;
uniform vec3 flash;
uniform float glowOn;
varying vec2 vUv;

float bayer4(vec2 p) {
  int x = int(mod(p.x, 4.0));
  int y = int(mod(p.y, 4.0));
  int i = x + y * 4;
  int m[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
  return (float(m[i]) + 0.5) / 16.0 - 0.5;
}

vec3 toSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
  vec3 c = texture2D(tColor, vUv).rgb + flash;
  if (glowOn > 0.5) {
    // glow: GLOW_ANGLES directions at two radii, the parts brighter than
    // 0.45 added back softly (the radius follows the frame's height)
    vec3 glow = vec3(0.0);
    vec2 px = (res.y / 720.0) / res;
    for (int i = 0; i < GLOW_ANGLES; i++) {
      float a = float(i) * 6.2832 / float(GLOW_ANGLES);
      vec2 dir = vec2(cos(a), sin(a)) * px;
      glow += max(texture2D(tColor, vUv + dir * 3.5).rgb - 0.45, 0.0);
      glow += max(texture2D(tColor, vUv + dir * 7.0).rgb - 0.45, 0.0);
    }
    c += glow * (0.72 / float(GLOW_ANGLES));
    // shadows toward teal, lights toward orange
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(c * vec3(0.85, 1.0, 1.15), c * vec3(1.15, 1.0, 0.85), smoothstep(0.05, 0.4, l));
    // the corners darker
    vec2 q = vUv - 0.5;
    c *= 1.0 - 0.45 * smoothstep(0.35, 0.85, length(q * vec2(1.6, 1.0)));
  }
  c = toSrgb(c);
  if (dither > 0.5) {
    vec2 pixel = floor(vUv * res);
    c += bayer4(pixel) / 31.0;
    c = floor(c * 31.0 + 0.5) / 31.0;
  }
  gl_FragColor = vec4(c, 1.0);
}`;

export class Ps1 {
  // touch: a phone (a lower resolution and half the glow's samples)
  constructor(renderer, { touch = false } = {}) {
    this.renderer = renderer;
    this.neonHeight = touch ? NEON_HEIGHT_TOUCH : NEON_HEIGHT;
    this.height = this.neonHeight;
    this.size = [427, 240]; // (the screen's, for resize)
    // Shared by every patched material: the pixel grid vertices snap to
    this.res = { value: new THREE.Vector2(427, PS1_HEIGHT) };
    // How much affine warping (0 off, 1 on): the Settings toggle
    this.warpAmount = { value: 0 };
    // Whether vertices snap to the pixel grid (the Retro pixels setting)
    this.snapAmount = { value: 0 };
    // Half-float, so the dark night scene doesn't band before dithering
    this.target = new THREE.WebGLRenderTarget(427, PS1_HEIGHT, {
      type: THREE.HalfFloatType,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      depthBuffer: true,
      generateMipmaps: false,
    });
    this.quad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        uniforms: { tColor: { value: this.target.texture }, res: this.res, dither: { value: 0 }, flash: { value: new THREE.Vector3() }, glowOn: { value: 1 } },
        defines: { GLOW_ANGLES: touch ? 6 : 12 },
        vertexShader: QUAD_VERT,
        fragmentShader: QUAD_FRAG,
        depthTest: false,
        depthWrite: false,
      }),
    );
    this.quad.frustumCulled = false;
    this.quadScene = new THREE.Scene();
    this.quadScene.add(this.quad);
    this.quadCamera = new THREE.Camera();
  }

  set dither(on) {
    this.quad.material.uniforms.dither.value = on ? 1 : 0;
  }

  // A flash over the whole frame (linear light added; 0 for none)
  setFlash(r, g, b) {
    this.quad.material.uniforms.flash.value.set(r, g, b);
  }

  set warp(on) {
    this.warpAmount.value = on ? 1 : 0;
  }

  // Retro pixels: the old PS1 look (240 tall, snapping, warping, dithering,
  // no glow), or midnight neon
  set retro(on) {
    this.height = on ? PS1_HEIGHT : this.neonHeight;
    this.snapAmount.value = on ? 1 : 0;
    this.warp = on;
    this.dither = on;
    this.quad.material.uniforms.glowOn.value = on ? 0 : 1;
    this.resize(...this.size);
  }

  // A step down in resolution (a phone falling behind: game.js), to 240 at least
  lower() {
    if (this.neonHeight <= PS1_HEIGHT) return;
    this.neonHeight = Math.max(PS1_HEIGHT, this.neonHeight - 60);
    if (this.snapAmount.value === 0) this.height = this.neonHeight;
    this.resize(...this.size);
  }

  // The screen's shape → the drawn size (never more than the screen)
  resize(width, height) {
    this.size = [width, height];
    const h = Math.max(1, Math.min(this.height, Math.round(height)));
    const w = Math.max(1, Math.round((h * width) / Math.max(1, height)));
    this.target.setSize(w, h);
    this.res.value.set(w, h);
  }

  begin() {
    this.renderer.setRenderTarget(this.target);
  }

  // Scale the low-res frame up to the screen with hard pixels
  end() {
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.quadScene, this.quadCamera);
  }

  // Snapping and warping for a built-in material (Lambert, Basic, ...).
  // Every patched material shares one program per material type.
  patch(material, { warp = true } = {}) {
    const res = this.res;
    const warpAmount = this.warpAmount;
    const snapAmount = this.snapAmount;
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uPs1Res = res;
      shader.uniforms.uPs1Warp = warpAmount;
      shader.uniforms.uPs1Snap = snapAmount;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform vec2 uPs1Res;\nuniform float uPs1Snap;\nvarying vec3 vPs1Uv;')
        .replace(
          '#include <project_vertex>',
          `#include <project_vertex>
          #ifdef USE_MAP
            vPs1Uv = vec3(vMapUv * gl_Position.w, gl_Position.w);
          #endif
          if (uPs1Snap > 0.5 && gl_Position.w > 0.0) {
            // snap to the low-res pixel grid: the PS1's wobbling vertices
            vec2 ps1Grid = uPs1Res * 0.5;
            gl_Position.xy = floor(gl_Position.xy / gl_Position.w * ps1Grid + 0.5) / ps1Grid * gl_Position.w;
          }`,
        );
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPs1Uv;\nuniform float uPs1Warp;');
      if (warp) {
        // affine texturing: undo the perspective correction (the PS1 had
        // none). vPs1Uv.z is this fragment's depth: no warping within 1.5 m,
        // full warping from 6 m, so a wall right beside you doesn't smear.
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <map_fragment>',
          `#ifdef USE_MAP
            float ps1Warp = uPs1Warp * smoothstep(1.5, 6.0, vPs1Uv.z);
            diffuseColor *= texture2D(map, mix(vMapUv, vPs1Uv.xy / vPs1Uv.z, ps1Warp));
          #endif`,
        );
      }
    };
    material.customProgramCacheKey = () => (warp ? 'ps1' : 'ps1-flat');
    return material;
  }
}

// A low-res texture drawn on a canvas, sampled with hard pixels (no mipmaps:
// the PS1 had none either)
export function pixelTexture(size, draw, repeat = false) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  draw(canvas.getContext('2d'), size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  if (repeat) texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  return texture;
}
