// Deterministic Chromium smoke test. Step the real animation clock without waiting
// for wall time. Skip intermediate GPU draws, but exercise poses, hit tests and audio.
const { chromium } = require('playwright');
const fs = require('node:fs');
process.chdir(__dirname);
async function main() {
  const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 690 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    const source = fs
      .readFileSync('lab.js', 'utf8')
      .replace('R.render(scene, cam);', 'if(window.paint)R.render(scene,cam);')
      .replace('const arena = group(scene)', 'const arena = window.rangeArena = group(scene)');
    // Expose the live pool to the test bundle only. Check its actual draw passes,
    // not just the HUD kill count, so a replacement fade fails this test.
    const code = require('esbuild').buildSync({
      stdin: { contents: source, resolveDir: process.cwd() },
      bundle: true,
      loader: { '.bin': 'binary' },
      write: false,
    }).outputFiles[0].text;
    await page.setContent(fs.readFileSync('layout.html', 'utf8'));
    await page.evaluate(() => {
      window.requestAnimationFrame = (fn) => (window.step = fn);
    });
    await page.addScriptTag({ content: 'const portraits=Array(14).fill("");' + code });
    const result = await page.evaluate(() => {
      let time = performance.now(),
        reloads = 0,
        casts = 0;
      const q = (s) => document.querySelector(s),
        key = (code) => {
          for (const type of ['keydown', 'keyup']) window.dispatchEvent(new KeyboardEvent(type, { code }));
        };
      function step(frames = 1, paint = false) {
        for (let j = 0; j < frames; j++) {
          window.paint = paint && j === frames - 1;
          window.step((time += 125));
        }
      }
      function check(condition, label) {
        if (!condition) throw new Error(q('h1').textContent + ' / ' + label);
      }
      const kills = () => parseInt(q('#tip').textContent.split('/')[1]);
      for (const mode of ['#inspect', '#range']) {
        q(mode).click();
        for (const btn of document.querySelectorAll('nav button')) {
          btn.click();
          step(4);
          const cap = q('#ammo').textContent;
          key('Space');
          step();
          check(q('#ammo').textContent !== cap, 'shot');
          key('KeyR');
          step(3);
          check(q('#ammo').textContent === '···', 'reload started');
          step(18);
          check(q('#ammo').textContent === cap, 'reload finished');
          reloads++;
          if (mode === '#range') {
            for (let j = 0; j < 3; j++) {
              const before = kills();
              key('KeyF');
              step(2, j === 1);
              check(q('#ammo').textContent === cap, 'melee consumed ammo');
              if (j === 0) check(kills() > before, 'palm did not connect');
              step(5);
              casts++;
            }
          }
        }
      }
      check(reloads === 28 && casts === 42, 'roster size');
      q('nav button').click();
      step(4);
      const c = q('canvas'),
        rect = c.getBoundingClientRect();
      c.setPointerCapture = () => {}; // Synthetic events do not have a browser pointer ID.
      c.dispatchEvent(new PointerEvent('pointermove', { clientX: rect.left + 1, clientY: rect.top + 1 }));
      // Use a synthetic drag for a deliberate miss, then re-enable target assist.
      c.dispatchEvent(
        new PointerEvent('pointerdown', {
          clientX: rect.left + 1,
          clientY: rect.top + 1,
          button: 0,
          pointerId: 1,
        }),
      );
      window.dispatchEvent(new PointerEvent('pointerup'));
      step(3);
      check(q('#tip').textContent.includes('Cursor') && kills() === 0, 'manual miss');
      key('KeyT');
      step(2);
      key('Space');
      step(3);
      key('Space');
      step(2);
      check(kills() > 0, 'precision hits');
      // The runner's eye quad stays visible throughout the pull. When it flashes,
      // the body is already gone. No new target should appear in that slot yet.
      const dying = window.rangeArena.children.find((o) => o.visible && o.userData.moves && o.isGroup);
      check(dying, 'missing implosion');
      const parts = dying.children,
        eye = parts.at(-2),
        flash = parts.at(-1);
      let pulled = false,
        flashed = false;
      for (let j = 0; j < 26 && dying.visible; j++) {
        const pull = eye.material.uniforms.t.value;
        if (pull > 0.1 && pull < 1) {
          check(eye.visible && !flash.visible && parts[0].visible, 'eye pull');
          pulled = true;
        }
        if (flash.visible) {
          check(pulled && !eye.visible && !parts[0].visible, 'flash before collapse');
          flashed = true;
        }
        step(1, !flashed && pull > 0.72);
      }
      check(flashed && !dying.visible, 'missing final flash or disappearance');
      return { reloads, casts, pulled, flashed };
    });
    if (errors.length) throw Error(errors.join('\n'));
    console.log(result);
  } finally {
    await browser.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
