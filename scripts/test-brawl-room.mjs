// Run after npm run build. Two full clients plus six real socket controllers.
// The host and guest use Level 1 movement only, including its touch stick.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { once } from 'node:events';
import { WebSocket } from 'ws';
import { partyServer } from './lan-party.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=partyServer().listen(0,'127.0.0.1');
await once(server,'listening');
const url='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:[
  '--enable-unsafe-swiftshader','--disable-background-timer-throttling',
  '--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows'
]});
const errors=[], extras=[];
async function open(touch) {
  const page=await browser.newPage({viewport:{width:510,height:300},hasTouch:touch});
  page.on('pageerror',e=>{console.error(e);errors.push(String(e));});
  await page.goto(url);
  await page.waitForSelector('[data-action=solo]');
  await page.evaluate(async()=>{window.testGame=await import(document.querySelector('script[type=module][src]').src);});
  return page;
}
try {
  const host=await open(false);
  // No actions beyond the Level 1 menu, join form and touch controls.
  const levelOne=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  const actions=await host.locator('button').evaluateAll(buttons=>buttons.map(b=>
    b.dataset.action ? 'data-action="'+b.dataset.action+'"' :
    b.dataset.touch ? 'data-touch="'+b.dataset.touch+'"' : '>'+b.textContent+'</button>'));
  for (const action of actions) assert.ok(levelOne.includes(action),action);
  await host.click('[data-action=roomHost]');
  await host.waitForSelector('[data-phase="lobby"]');
  const code=await host.locator('#room').innerText();
  const guest=await open(true);
  await guest.fill('#code',code);
  await guest.click('form button');
  await guest.waitForSelector('.guest[data-phase="lobby"]');
  assert.equal(await guest.evaluate(()=>testGame.fight.room.mine),3);
  const claims=[6,3];
  for (let i=0;i<6;i++) {
    const c=new WebSocket(url.replace('http','ws')+'/limbs',{origin:url});
    extras.push(c);
    await once(c,'open');
    c.send(JSON.stringify({join:'tddup-limbs-v4-'+code}));
    const [msg]=await once(c,'message');
    assert.ok(JSON.parse(msg).joined);
    const [snapshot]=await once(c,'message');
    claims.push(JSON.parse(snapshot).data.mine);
  }
  assert.equal(new Set(claims).size,8);
  console.log('Eight distinct seats',claims);
  await host.click('[data-action=play]');
  await host.waitForSelector('[data-phase="link"]');
  // Both cameras must see the complete separated formation, then the
  // hips, knees, arms and equipment lock in that order.
  await Promise.all([host,guest].map(async page=>{
    await page.waitForFunction(()=>{
      const units=testGame.show.rig.units.filter(u=>u.pilot);
      return units.length===8 && units.every(u=>u.travel.visible && !u.locked && u.dock===0) &&
        units.every(u=>Math.abs(u.travel.position.x)>2) &&
        units.filter(u=>u.tool).every(u=>Math.abs(u.travel.position.x)>11) &&
        units.filter(u=>u.forearm).every(u=>u.travel.position.y>18);
    },null,{timeout:90000});
    assert.equal(await page.locator('header:visible,footer:visible').count(),0);
    for (const count of [2,4,6]) {
      await page.waitForFunction(n=>{
        const units=testGame.show.rig.units.filter(u=>u.pilot);
        const order=[6,7,3,4,0,5,1,2].slice(0,n);
        return units.every(u=>u.locked===order.includes(u.station));
      },count,{timeout:60000});
    }
  }));
  await guest.waitForSelector('[data-phase="fight"]',{timeout:90000});
  assert.equal(await guest.locator('button:visible').count(),1);
  assert.equal(await host.locator('button:visible').count(),0);
  const units=await host.evaluate(()=>testGame.show.rig.units.filter(u=>u.pilot)
    .map(u=>[u.station,u.body,u.pilot.char,u.locked]));
  for (const col of [0,1,2]) assert.equal(new Set(units.map(u=>u[col])).size,8);
  assert.ok(units.every(u=>u[3]));
  // Check the actual elbow, knee, wrist and ankle meshes against the
  // simulated pivot positions after the camera swings around to play.
  const gaps=await host.evaluate(()=>{
    const {parts}=testGame.fight.sim.snapshot();
    const errors=[];
    for (const u of testGame.show.rig.units) {
      if (!u.axle) continue;
      const check=(node,index)=>{
        const {x,y}=node.getWorldPosition(node.position.clone());
        errors.push(Math.hypot(x-parts[index][0],y-parts[index][1]));
      };
      check(u.axle,u.body+1);
      if (u.hand) check(u.hand,u.body+2);
    }
    return errors;
  });
  assert.equal(gaps.length,8);
  assert.ok(Math.max(...gaps)<.15,JSON.stringify(gaps));
  const touch=await guest.context().newCDPSession(guest);
  const drag=(type,y)=>touch.send('Input.dispatchTouchEvent',{type,touchPoints:y?[{x:102,y}]:[]});
  await drag('touchStart',181);
  await drag('touchMove',119);
  await host.waitForFunction(()=>testGame.fight.sim.motors[7].j.getJointAngle() < -0.65);
  // The planted foot resists a hip swing. Keep the knee folded while
  // the other player swings the thigh, then let the foot land.
  await host.keyboard.down('w');
  await host.waitForFunction(()=>{
    const {motors}=testGame.fight.sim;
    return motors[6].j.getJointAngle()>.72 && motors[7].j.getJointAngle()<-.65;
  });
  await host.keyboard.up('w');
  await drag('touchEnd');
  await host.waitForFunction(()=>testGame.fight.sim.motors[7].j.getJointAngle() > -0.55);
  // Four simultaneous controllers. Curl the sword arm and lift the shield
  // arm while their partners thrust at opposite pitch angles.
  const sendGear=held=>extras.slice(2).forEach((c,k)=>{
    c.send(JSON.stringify({n:0,data:{from:claims[k+4],keys:held ? [8,10,2,9][k] : 0}}));
  });
  const keepAlive=setInterval(()=>sendGear(true),100);
  try {
    await host.waitForFunction(()=>{
      const {motors,grips}=testGame.fight.sim;
      const angle=n=>motors[n].j.getJointAngle();
      return angle(1)>.8 && angle(3)>.5 && angle(12)>.2 && testGame.fight.sim.parts[16].getAngle()<-.5 &&
        grips.every(j=>j.getJointTranslation()>1);
    });
  } finally {
    clearInterval(keepAlive);
    sendGear(false);
  }
  await host.waitForFunction(()=>testGame.fight.sim.grips.every(j=>Math.abs(j.getJointTranslation())<.1));
  console.log('Both arms, sword and shield received separate inputs and released');
  extras[0].close();
  await host.waitForFunction(()=>testGame.fight.room.members.size===6);
  await host.keyboard.press('Escape');
  await guest.waitForSelector('[data-phase="paused"]');
  assert.deepEqual(errors,[]);
  console.log('Touch knee, release, keyboard hip, disconnect and shared pause OK');
} finally {
  for (const c of extras) c.close();
  await browser.close();
  server.close();
}
