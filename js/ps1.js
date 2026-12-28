// The PS1 look, added to net-fps's three.js renderer (game.js uses it):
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
// One thing can be let off all that (level 2's sign, `sharp`): it's drawn at the screen's own pixels as the frame's scaled up. In the
// low-res frame it only leaves a mark, no alpha, wherever it isn't behind something.
//
// And whatever's on the FINE layer (finemark.js: the marks in ambushview.js and ceremony.js) isn't in that frame at all: it's drawn over it once it's scaled up, at the screen's own pixels, and goes
// by the frame's own depth, so what's in front of it still is. Only while `fine` is on.
//
// patch(material) adds the snapping and warping to any built-in material;
// begin() / end() wrap the frame's render passes.

import * as THREE from 'three';

export const PS1_HEIGHT = 240;
export const FINE = 7; // (a layer)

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
uniform vec2 wine; // active drinks, time
uniform sampler2D sharpMap;
uniform float sharp;
uniform mat3 sharpAt; // from a place on the screen to one on it: (across, up, 1) / how far off it is
uniform vec3 fogColor;
uniform vec2 fogRange;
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
  vec3 scene;
  vec2 seen = vUv;
  if (wine.x > 0.0) {
    float t=wine.y;
    float level=clamp(wine.x*.25,0.,1.);
    float sway=level*level;
    float roll=.18*sway*sin(1.76*t);
    vec2 p=vUv-.5;
    p.x*=res.x/res.y;
    p=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*p;
    p.x*=res.y/res.x;
    // Compensate for roll at the frame edges. Leave the HUD unwarped.
    vec2 uv=.5+p*(1.-sway*(.23+.045*sin(2.4*t)));
    uv+=sway*vec2(.065*sin(10.*p.y+2.8*t)+.031*sin(1.33*t),
                   .054*sin(13.*p.x-2.2*t)+.024*cos(17.*p.y+3.6*t));
    seen=uv;
    vec2 split=sway*vec2(.048+.025*cos(2.1*t),.032*sin(2.7*t));
    scene=texture2D(tColor,uv).rgb;
    scene=mix(scene,texture2D(tColor,uv+split).rgb,.42*smoothstep(.25,1.,level));
  } else scene=texture2D(tColor,vUv).rgb;
  vec3 c = toSrgb(scene + flash);
  if (dither > 0.5) {
    vec2 pixel = floor(vUv * res);
    c += bayer4(pixel) / 31.0;
    c = floor(c * 31.0 + 0.5) / 31.0;
  }
  if (sharp > 0.5) {
    vec3 at = sharpAt * vec3(seen * 2.0 - 1.0, 1.0);
    vec4 s = texture2D(sharpMap, at.xy / at.z);
    float there = (1.0 - clamp(texture2D(tColor, seen).a, 0.0, 1.0)) * s.a;
    vec3 col = mix(s.rgb, fogColor, smoothstep(fogRange.x, fogRange.y, 1.0 / at.z));
    c = mix(c, toSrgb(col + flash), there);
  }
  gl_FragColor = vec4(c, 1.0);
}`;

const _mvp = new THREE.Matrix4();

export class Ps1 {
  constructor(renderer) {
    this.renderer = renderer;
    // Shared by every patched material: the pixel grid vertices snap to
    this.res = { value: new THREE.Vector2(427, PS1_HEIGHT) };
    // How much affine warping (0 off, 1 on): the Settings toggle
    this.warpAmount = { value: 1 };
    // Half-float, so the dark night scene doesn't band before dithering
    this.target = new THREE.WebGLRenderTarget(427, PS1_HEIGHT, {
      type: THREE.HalfFloatType,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      depthBuffer: true,
      stencilBuffer: true, // (teammates' through-walls echo: Game.addEcho)
      generateMipmaps: false,
    });
    this.quad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        uniforms: { wine: { value: new THREE.Vector2() }, tColor: { value: this.target.texture }, res: this.res, dither: { value: 1 }, flash: { value: new THREE.Vector3() }, sharp: { value: 0 }, sharpMap: { value: null }, sharpAt: { value: new THREE.Matrix3() }, fogColor: { value: new THREE.Color() }, fogRange: { value: new THREE.Vector2(1e5, 1e6) } },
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
    this.fineU = { depth: { value: null }, size: { value: new THREE.Vector2(1, 1) }, clip: { value: new THREE.Vector2(0.03, 400) } };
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

  // The screen's shape → the low-res size: PS1_HEIGHT tall, or with short,
  // that many pixels along the screen's short side (the title screen, drawn
  // finer: see Game.resize)
  resize(width, height, short = 0) {
    const along = (n, a, b) => Math.max(1, Math.round((n * a) / Math.max(1, b)));
    let w, h;
    if (!short) [w, h] = [along(PS1_HEIGHT, width, height), PS1_HEIGHT];
    else if (width < height) [w, h] = [short, along(short, height, width)];
    else [w, h] = [along(short, width, height), short];
    this.target.setSize(w, h);
    this.res.value.set(w, h);
  }

  // Is there anything on the FINE layer to draw? (While there is, how far off everything is gets kept, for it to go by)
  get fine() {
    return Boolean(this.fine_);
  }
  set fine(on) {
    if (this.fine === Boolean(on)) return;
    this.fine_ = Boolean(on);
    const t = this.target;
    t.dispose(), t.depthTexture?.dispose();
    t.depthTexture = on ? Object.assign(new THREE.DepthTexture(t.width, t.height, THREE.UnsignedInt248Type), { format: THREE.DepthStencilFormat }) : null;
    this.fineU.depth.value = t.depthTexture;
  }
  drawFine(scene, camera) {
    if (!this.fine_) return;
    const r = this.renderer;
    r.getDrawingBufferSize(this.fineU.size.value), this.fineU.clip.value.set(camera.near, camera.far);
    const { background } = scene;
    (scene.background = null), (r.autoClear = false), camera.layers.set(FINE);
    r.render(scene, camera);
    camera.layers.set(0), (r.autoClear = true), (scene.background = background);
  }

  // A picture w by h m across, kept at the screen's own pixels: add what this gives back to the scene, in its place
  sharpen(map, w, h) {
    const mark = new THREE.MeshBasicMaterial({
      map, transparent: true, depthWrite: false, fog: false,
      // (the colour that's there stays; the alpha goes)
      blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.ZeroFactor,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mark);
    this.sharp = { mesh, map, w, h };
    return mesh;
  }

  // Is it anywhere to be seen? (up the scene from it, everything's showing)
  get sharpOn() {
    let o = this.sharp?.mesh;
    if (!o) return false;
    for (; o.parent; o = o.parent) if (!o.visible) return false;
    return o.isScene === true && o.visible;
  }

  aimSharp(camera, fog) {
    const u = this.quad.material.uniforms;
    const on = Boolean(camera) && this.sharpOn;
    u.sharp.value = on ? 1 : 0;
    if (!on) return;
    const { mesh, map, w, h } = this.sharp;
    const m = _mvp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(mesh.matrixWorld).elements;
    // (where its corner and its two sides land: columns x, y, w)
    const col = (k, s) => [m[k] * s, m[k + 1] * s, m[k + 3] * s];
    const [a, b] = [col(0, w), col(4, h)];
    const c = [0, 1, 3].map((i) => m[12 + i] - (m[i] * w + m[4 + i] * h) / 2);
    u.sharpAt.value.set(a[0], b[0], c[0], a[1], b[1], c[1], a[2], b[2], c[2]).invert();
    u.sharpMap.value = map;
    if (fog) u.fogColor.value.copy(fog.color), u.fogRange.value.set(fog.near, fog.far);
    else u.fogRange.value.set(1e5, 1e6);
  }

  begin() {
    this.renderer.setRenderTarget(this.target);
  }

  // Scale the low-res frame up to the screen with hard pixels
  end(drinks=0, time=0, camera=null, fog=null) {
    this.aimSharp(camera, fog);
    this.quad.material.uniforms.wine.value.set(drinks,time);
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.quadScene, this.quadCamera);
  }

  // Snapping and warping for a built-in material (Lambert, Basic, ...).
  // Every patched material shares one program per material type.
  patch(material, { warp = true } = {}) {
    const res = this.res;
    const warpAmount = this.warpAmount;
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uPs1Res = res;
      shader.uniforms.uPs1Warp = warpAmount;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform vec2 uPs1Res;\nvarying vec3 vPs1Uv;')
        .replace(
          '#include <project_vertex>',
          `#include <project_vertex>
          #ifdef USE_MAP
            vPs1Uv = vec3(vMapUv * gl_Position.w, gl_Position.w);
          #endif
          if (gl_Position.w > 0.0) {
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
