// Test the shipped bytes without relying on a web server or asset cache.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { seats } from '../js/limbs.js';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--enable-unsafe-swiftshader']});
const html=readFileSync(process.argv[2] ?? 'dist/Shield.html','utf8');
try {
  for (const touch of [false,true]) {
    const errors=[];
    const page=await browser.newPage({offline:true,hasTouch:touch,viewport:{width:720,height:400}});
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>{ if (!/^(blob|data):/.test(r.url())) errors.push(r.url()); });
    await page.setContent(html);
    await page.waitForSelector('[data-phase="fight"]',{timeout:120000});
    await page.waitForFunction(()=>[...document.images].filter(img=>img.naturalWidth).length===8);
    const role=()=>page.locator('#status').evaluate(el=>el.textContent.split(' ·')[0]);
    const initial=await role();
    assert.equal(initial.toLowerCase().replace(' ','-'),await page.locator('html').getAttribute('data-solo'));
    assert.equal(await page.locator('button:visible').count(),touch?1:0);
    if (touch) {
      const cdp=await page.context().newCDPSession(page);
      const drag=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y}]:[]});
      await drag('touchStart',102,210);
      await drag('touchMove',150,163);
      await page.waitForSelector('#roster .mine.on');
      await drag('touchEnd');
      await page.tap('[data-touch="pause"]');
      await page.waitForSelector('[data-phase="paused"]');
      await drag('touchStart',150,210);
      await drag('touchMove',280,210);
      await drag('touchEnd');
      await page.waitForFunction(n=>!document.getElementById('status').textContent.startsWith(n),initial);
      await page.tap('[data-action="resume"]');
    } else {
      await page.keyboard.down('w');
      await page.waitForSelector('#roster .mine.on');
      await page.keyboard.up('w');
      await page.keyboard.press('Escape');
      await page.waitForSelector('[data-phase="paused"]');
      const seen=new Set();
      for (let i=0;i<8;i++) {
        const last=await role();
        seen.add(last);
        await page.keyboard.press('ArrowRight');
        await page.waitForFunction(n=>!document.getElementById('status').textContent.startsWith(n),last);
      }
      assert.deepEqual(seen,new Set(seats));
      await page.keyboard.press('Escape');
    }
    await page.waitForSelector('[data-phase="fight"]');
    assert.deepEqual(errors,[]);
    console.log(initial,touch?'touch':'keyboard','offline input and role switching OK');
    await page.close();
  }
} finally {
  await browser.close();
}
