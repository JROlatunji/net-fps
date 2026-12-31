// node scripts/build-practice.mjs boss Bridezilla.html && node scripts/test-bridezilla.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--enable-unsafe-swiftshader']});
try {
  const page=await browser.newPage({offline:true,hasTouch:true,viewport:{width:780,height:390}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(/Grace could not be loaded/.test(m.text()))errors.push(m.text());}); // (her model: js/grace-figure.js)
  page.on('request',r=>{if(!/^(blob|data):/.test(r.url()))errors.push(r.url());});
  await page.evaluate(()=>{
    let pending=[];
    window.requestAnimationFrame=f=>pending.push(f);
    window.frame=t=>{
      const batch=pending;
      pending=[];
      for(const f of batch)f(t);
    };
  });
  await page.setContent(readFileSync(process.argv[2]??'Bridezilla.html','utf8'));
  await page.waitForFunction(()=>document.querySelector('.bride-title')!==null,null,{polling:100});
  const tap=async selector=>{
    const box=await page.locator(selector).boundingBox();
    await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
  };
  const choose=mode=>tap('[data-mode="'+mode+'"]');
  await page.evaluate(()=>window.frame(0));
  assert.equal(await page.locator('#bride-modes nav button').count(),3);
  if(process.env.SHOTS)await page.screenshot({path:'/tmp/bride-menu.jpg'});
  await choose('lesson');
  await page.evaluate(()=>window.frame(10));
  assert.match(await page.locator('.lesson').textContent(),/Walk/);
  assert.match(await page.locator('.limb-camera').textContent(),/Left knee/);
  if(process.env.SHOTS)await page.screenshot({path:'/tmp/bride-lesson.jpg'});
  await tap('#retry');
  await page.evaluate(()=>window.frame(20));
  assert.match(await page.locator('.lesson').textContent(),/Walk/);
  await choose('menu');
  assert.ok(await page.locator('.mode-tools').isHidden());
  await choose('combine');
  for(let i=0;i<=78;i++){
    await page.evaluate(t=>window.frame(t),i*200);
    if(i===22||i===61){
      assert.equal(await page.locator('.bride-title').textContent(),i===22?'Grace':'Bridezilla');
      assert.equal(await page.locator('#brawl').isVisible(),false);
      assert.equal(await page.locator('.yog-status').isVisible(),false);
    }
  }
  assert.equal(await page.locator('.bride-title').isVisible(),false);
  assert.ok(await page.locator('#retry').isVisible());
  await tap('#retry');
  await page.evaluate(()=>window.frame(15610));
  assert.ok(await page.locator('#retry').isHidden());
  await page.keyboard.press('Escape');
  await choose('fight');
  await page.evaluate(()=>window.frame(15620));
  if(process.env.SHOTS)await page.screenshot({path:'/tmp/bride-boss.jpg'});
  assert.match(await page.locator('.yog-status').innerText(),/Hull 6\/6/i);
  const sword=await page.locator('.crew-panel [data-seat="1"]').boundingBox();
  await page.touchscreen.tap(sword.x+5,sword.y+5);
  await page.keyboard.down('w');
  await page.evaluate(()=>window.frame(15700));
  assert.equal(await page.locator('.crew-panel .pilot b').textContent(),'90°');
  assert.match(await page.locator('.limb-camera').innerText(),/sword/i);
  await page.keyboard.up('w');
  await page.evaluate(()=>window.frame(15800));
  const row=await page.locator('.crew-panel [data-seat="5"]').boundingBox();
  await page.touchscreen.tap(row.x+5,row.y+5);
  await page.evaluate(()=>window.frame(16000));
  assert.match(await page.locator('.limb-camera').innerText(),/left arm/i);
  await page.keyboard.down('w');
  await page.evaluate(()=>window.frame(16100));
  assert.equal(await page.locator('.crew-panel .pilot b').textContent(),'90°');
  await page.keyboard.up('w');
  const touch=await page.context().newCDPSession(page);
  const drag=(type,x,y)=>touch.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y}]:[]});
  await drag('touchStart',110,264);
  await drag('touchMove',165,209);
  await page.evaluate(()=>window.frame(16200));
  assert.equal(await page.locator('.crew-panel .pilot b').textContent(),'45°');
  await drag('touchEnd');
  await page.evaluate(()=>window.frame(16300));
  assert.equal(await page.locator('.crew-panel .pilot b').textContent(),'Rest');
  let time=16300;
  const frame=()=>page.evaluate(t=>window.frame(t),time+=80);
  for(const seat of [6,3,7,4]){
    const row=await page.locator('.crew-panel [data-seat="'+seat+'"]').boundingBox();
    await page.touchscreen.tap(row.x+5,row.y+5);
    await frame();
    assert.match(await page.locator('.limb-camera').innerText(),seat>=6?/hip/i:/knee/i);
    assert.match(await page.locator('.knee-keys').innerText(),seat>=6?/Forward/i:/Lift/i);
    await page.keyboard.down('s');
    await page.keyboard.down('d');
    await frame();
    assert.equal(await page.locator('.crew-panel .pilot b').textContent(),seat>=6?'Back':'Extend');
    await page.keyboard.up('s');
    await page.keyboard.up('d');
    if(seat>=6){
      await drag('touchStart',110,264);
      await drag('touchMove',55,209);
    }else{
      const center=async selector=>{
        const b=await page.locator(selector).boundingBox();
        return {x:b.x+b.width/2,y:b.y+b.height/2};
      };
      const lift=await center('[data-axis=y] [data-value="1"]');
      const toe=await center('[data-axis=x] [data-value="-1"]');
      const send=(type,points)=>touch.send('Input.dispatchTouchEvent',{type,touchPoints:points});
      await send('touchStart',[{...lift,id:1}]);
      await send('touchMove',[{x:lift.x+100,y:lift.y,id:1}]);
      await frame();
      assert.equal(await page.locator('.knee-pad .down').count(),1);
      assert.equal(await page.locator('.crew-panel .pilot b').textContent(),'Bend');
      await send('touchStart',[{...lift,id:1},{...toe,id:2}]);
      await frame();
      assert.equal(await page.locator('.knee-pad .down').count(),2);
      await send('touchEnd',[]);
      await frame();
      await drag('touchStart',toe.x,toe.y);
      await frame();
      assert.equal(await page.locator('.crew-panel .pilot b').textContent(),'Toe down');
      await drag('touchEnd');
      await drag('touchStart',lift.x,lift.y);
    }
    await frame();
    assert.equal(await page.locator('.crew-panel .pilot b').textContent(),seat>=6?'Forward':'Bend');
    await drag('touchEnd');
    await frame();
    assert.equal(await page.locator('.crew-panel .pilot b').textContent(),'Rest');
  }
  await tap('#retry');
  await page.evaluate(()=>window.frame(19000));
  assert.match(await page.locator('.yog-status').innerText(),/Move to start/i);
  await choose('menu');
  await page.evaluate(()=>window.frame(19100));
  assert.ok(await page.locator('.yog-status').isHidden());
  assert.ok(await page.locator('#brawl').isHidden());
  assert.deepEqual(errors,[]);
  console.log('Offline Grace (her model) reveal, Bridezilla assembly, full hull, seat switching, keyboard and touch aim OK.');
}finally{
  await browser.close();
}
