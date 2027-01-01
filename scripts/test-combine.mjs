// npm run build && node scripts/test-combine.mjs
// Set CHROMIUM to a local browser executable if Playwright hasn't installed one.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({ executablePath:process.env.CHROMIUM, args:['--enable-unsafe-swiftshader'] });
const full = 'maid,bestman,dj,ex,ring,groom,photo,manager,caterer,flower,mother,bartender,crasher,dj,ex,ring';

try {
  for (const [count, crew] of [[8,''],[1,'flower'],[5,'groom,bestman,dj,ex,ring'],[16,full]]) {
    const errors = [];
    const page = await browser.newPage({ viewport:count===1 ? {width:360,height:740} : {width:800,height:450} });
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type()==='error') errors.push(m.text()); });
    // Use only local build outputs, including the game's actual .glb files.
    await page.route('http://game.test/**', route => {
      const path = new URL(route.request().url()).pathname;
      return route.fulfill({ path:fileURLToPath(new URL('../dist'+path,import.meta.url)) });
    });
    await page.goto('http://game.test/combine.html?t=0&crew='+crew);
    await page.waitForSelector('#load',{ state:'detached' });
    const result = await page.evaluate(async () => {
      const { show } = await import(document.querySelector('script[type=module][src]').src);
      const { units, eyes, mask, wings, clasp } = show.rig;
      const pilots = units.filter(u=>u.pilot);
      function sample(t) {
        show.at(t);
        show.root.updateMatrixWorld(true);
        for (const u of pilots) {
          const p = u.pilot.bones.Head.b.getWorldPosition(u.seat.position.clone());
          const q = u.seat.getWorldPosition(p.clone());
          if (!(p.distanceTo(q)<0.36)) throw Error('Lost pilot '+u.n+' at '+t);
        }
        return units.map(u=>[u.frame.visible,...u.seat.matrixWorld.elements,
          ...(u.feathers ?? u.latches ?? []).flatMap(m=>m.matrixWorld.elements)]);
      }
      const start = sample(0);
      for (let i=1;i<=show.duration*4;i++) sample(i/4);
      const end = sample(show.duration);
      if (pilots.length===8) {
        if (units.length!==8 || wings.length!==2 || !clasp.pilot) throw Error('Expected eight occupied parts');
        for (const u of [...wings,clasp]) {
          if (u.travel.position.distanceTo(u.dock)>1e-5) throw Error('Missed dock '+u.n);
        }
        for (const {feathers} of wings) {
          if (Math.abs(feathers[0].rotation.z-feathers.at(-1).rotation.z)<1.4) throw Error('Wing did not spread');
        }
      }
      if (!eyes.visible || !mask.visible) throw Error('Visor did not close');
      if (JSON.stringify(start)!==JSON.stringify(sample(0)) || mask.visible) throw Error('Failed to rewind');
      if (JSON.stringify(end)!==JSON.stringify(sample(show.duration))) throw Error('Failed to seek');
      return { crew:pilots.map(u=>u.pilot.char), ready:end.every(([on,...m])=>on && m.every(Number.isFinite)) };
    });
    assert.equal(result.crew.length,count);
    assert.equal(result.crew[0],count===1 ? 'flower' : 'groom');
    if (count===8) assert.deepEqual(result.crew.slice(5),['maid','flower','ring']);
    assert.ok(result.ready);
    await page.keyboard.press('ArrowRight');
    await page.mouse.click(150,200);
    await page.waitForTimeout(300);
    assert.deepEqual(errors,[]);
    await page.close();
    console.log(count+' pilots, formation through visor, rewind and seek OK');
  }
} finally {
  await browser.close();
}
