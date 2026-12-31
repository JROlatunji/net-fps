import * as T from 'three';
import {cockpitKit} from './cockpit.js';
import {soft,clamp,mix} from './doomkit.js';
import {saurian} from './saurian.js';

// Bridezilla's eight pilots, each the whole of them, sitting in a cockpit of
// their own where their head used to poke out of their part of her: a shell
// in their own suit's colours, open at the front, lined dark, with a chair, a
// stick under each hand, and round them green and amber screens, banks of lit
// buttons and switches, consoles, cables and a striped bar over the opening.
// Theirs are working mech cockpits; only Grace's is dressed for the wedding
// (cockpit.js). The cockpit closes round them as they fold in (combine.js),
// and from then on they sit at the controls, look about, and flinch when
// she's hit.
const SIT=.78;                       // how big they sit, against the suit
const HIP=new T.Vector3(0,-.56,-.04);// where their hips go, in the cockpit
const FLOOR=-.98;
const ALARM={hurt:1,strike:1,lost:1,wind:1};
// Each comes in their dinotank (saurian.js, from dino-film.js), sitting in
// its cockpit from the start, the tank then folding away round them as their
// part of her unfolds.
const HATCH=new T.Vector3(0,3.45,-.9);    // where they sit on the tank, its floor on the hull
const TANK=.6;
const fade=(t,a,b)=>soft((t-a)/(b-a));
// sitting: [bone, x, y, z], as GotCake's spin() takes them
const SEATED=[['Spine',.08,0,0],['Chest',.04,0,0],['Neck',0,0,0],['Head',-.05,0,0],
  ['ThighL',-1.45,0,.12],['ThighR',-1.45,0,-.12],['ShinL',1.5,0,0],['ShinR',1.5,0,0],
  ['FootL',-.15,0,0],['FootR',-.15,0,0],
  ['UpperArmL',-.75,0,-1.0],['UpperArmR',-.75,0,1.0],['ForearmL',-1.25,0,.35],['ForearmR',-1.25,0,-.35]];
const _q=new T.Quaternion(),_e=new T.Euler(),_v=new T.Vector3(),_w=new T.Vector3();
function aim(o,name,x,y,z){
  const a=o.bones[name];
  if(!a)return null;
  return _q.copy(a.rest).multiply(a.back).multiply(new T.Quaternion().setFromEuler(_e.set(x,y,z,'YXZ'))).multiply(a.q).clone();
}

export function pilotCockpits(pilots,{ruby}){
  const cabs=[];
  for(const u of pilots){
    if(!u.pilot||!u.rider)continue;
    const [shade,paint,bright,foil,beam]=u.colors;
    const cab=new T.Group();
    u.rider.add(cab);
    const armour=new T.MeshLambertMaterial({color:paint,flatShading:true,side:T.DoubleSide});
    const trim=new T.MeshLambertMaterial({color:foil,emissive:new T.Color(foil).multiplyScalar(.25)});
    const k=cockpitKit(cab,{armour,gold:trim,ruby},11+u.n*97,true);
    const {put,box,frame,screen,buttons,flat,glow,steel,ink,live}=k;
    glow.own=new T.MeshBasicMaterial({color:beam,side:T.DoubleSide});
    const pad=new T.MeshLambertMaterial({color:shade,flatShading:true});
    // the shell, round the back and over the top, open at the front, lined
    const lining=new T.MeshLambertMaterial({color:0x2c1028,side:T.BackSide});
    put(cab,new T.SphereGeometry(.74,10,7,Math.PI*.86,Math.PI*1.28,0,Math.PI*.6),armour,0,-.3,-.12);
    put(cab,new T.SphereGeometry(.71,10,7,Math.PI*.86,Math.PI*1.28,0,Math.PI*.6),lining,0,-.3,-.12);
    put(cab,new T.CylinderGeometry(.66,.62,.55,10,1,true,Math.PI*.36,Math.PI*1.28),armour,0,-.7,-.12);
    put(cab,new T.CylinderGeometry(.63,.59,.55,10,1,true,Math.PI*.36,Math.PI*1.28),lining,0,-.7,-.12);
    box(cab,1.2,.06,1.0,ink,0,FLOOR,-.08);
    // a rim of their suit's trim round the opening
    const rim=new T.TorusGeometry(.73,.035,5,16,Math.PI*.78);
    put(cab,rim,trim,0,-.33,.1,0,0,Math.PI*.11);
    // the chair: a padded seat and back on a post, a headrest, harness straps
    box(cab,.42,.08,.4,pad,0,HIP.y-.07,-.06);
    box(cab,.44,.62,.07,pad,0,HIP.y+.27,-.3,-.1);
    box(cab,.48,.66,.04,steel,0,HIP.y+.27,-.34,-.1);
    box(cab,.26,.14,.08,pad,0,HIP.y+.64,-.33,-.1);
    for(const s of [-1,1])box(cab,.04,.5,.02,trim,s*.11,HIP.y+.27,-.26,-.1);
    box(cab,.12,.36,.12,steel,0,FLOOR+.18,-.08);
    for(const s of [-1,1]){
      box(cab,.07,.06,.36,trim,s*.25,HIP.y+.12,-.08);
      // a console at each side, edged in lace, with a keypad on its top
      const side=frame(s*.43,FLOOR+.2,.08);
      box(side,.18,.4,.34,ink,0,0,0);
      box(side,.19,.03,.35,trim,0,.19,0);
      buttons(frame(s*.43,FLOOR+.12,.252),.14,.16,3,3);
      const top=frame(s*.43,FLOOR+.41,.08,0,-Math.PI/2);
      top.rotation.set(-Math.PI/2,0,0);
      buttons(top,.16,.28,3,5);
    }
    // screens round the inside, turned to them
    const wall=(deg,r,y,w,h,kind,colour,tilt=0)=>{
      const a=deg*Math.PI/180;
      return screen(frame(r*Math.sin(a),y,-.12+r*Math.cos(a),a+Math.PI,tilt),w,h,kind,colour);
    };
    const kinds=['status','radar','bars','lines','grid','wave'];
    for(const s of [-1,1]){
      wall(s*68,.6,-.3,.24,.2,kinds[(u.n+(s>0?1:3))%6],s<0?'own':'rose',-.1);
      wall(s*112,.6,-.1,.26,.22,kinds[(u.n+(s>0?2:5))%6],s<0?'champagne':'own',-.2);
      wall(s*150,.6,-.42,.26,.2,s<0?'bars':'grid',s<0?'rose':'champagne');
      const a=s*95*Math.PI/180;
      buttons(frame(.62*Math.sin(a),-.62,-.12+.62*Math.cos(a),a+Math.PI),.14,.14,3,3);
    }
    wall(180,.62,-.02,.34,.2,u.n%2?'status':'radar','own',-.25);
    // a striped bar over the opening with a row of readouts in it, an
    // overhead switch panel, and cables and pipes run round the walls
    const bar=frame(0,.23,.5,0,-.5);
    box(bar,.72,.07,.04,ink,0,0,-.02);
    for(let i=0;i<9;i++)box(bar,.04,.075,.045,i%2?ink:glow.champagne,-.34+i*.085,0,-.018,0,0,.5);
    for(let i=0;i<5;i++)flat(bar,.05,.025,i===2?glow.ruby:glow.rose,-.2+i*.1,-.06,.004);
    buttons(frame(0,.3,-.05,0,Math.PI/2+.4),.4,.18,7,3);
    for(const [z,r,mat] of [[-.25,.66,steel],[-.4,.62,trim],[.05,.68,ink]])
      put(cab,new T.TorusGeometry(r,.015,5,14,Math.PI),mat,0,-.3,z);
    for(const s of [-1,1])put(cab,new T.CylinderGeometry(.018,.018,.7,6),steel,s*.58,-.62,-.25,Math.PI/2,0,0);
    // their sticks: a rubber grip with a band of their trim and a red button, put
    // under their hands each frame (see pose), on a stem from the console
    const sticks=[-1,1].map(s=>{
      const g=new T.Group();
      cab.add(g);
      put(g,new T.CylinderGeometry(.032,.027,.15,8),ink,0,-.07,0);
      put(g,new T.TorusGeometry(.033,.009,5,12),trim,0,-.12,0,Math.PI/2);
      put(g,new T.SphereGeometry(.036,8,5,0,Math.PI*2,0,Math.PI/2),steel,0,.0,0);
      put(g,new T.CylinderGeometry(.012,.012,.015,6),glow.ruby,0,.035,.012);
      box(g,.014,.045,.02,trim,0,-.05,.035,.3);
      const stem=put(g,new T.CylinderGeometry(.012,.012,1,6).translate(0,-.5,0),steel,0,-.14,0);
      live.push(g);
      return {g,stem,s};
    });
    // lamps that flash red when she's hit
    const warn=[-1,1].map(s=>{
      const m=put(cab,new T.OctahedronGeometry(.03),glow.ruby,s*.3,.25,.45);
      m.visible=false;
      live.push(m);
      return m;
    });
    k.finish();
    cab.visible=false;
    cab.position.z=.22;
    const tank={move:saurian(u),root:u.travel.children.at(-1)};
    cabs.push({u,cab,sticks,warn,tank});
  }

  function pose(t,time,enemy){
    const k=clamp((t-1.14)/2.73);
    const closing=soft((k-.32)/(.6-.32));
    const alarm=!!ALARM[enemy?.phase];
    for(const {u,cab,sticks,warn,tank} of cabs){
      const o=u.pilot,f=o.f.root,n=u.n;
      // in a tank, they're sat in the cockpit already; the tank folds away
      // from round it as their part grows
      const close=tank?1:closing;
      if(tank){
        const change=fade(t,1.38,3.2);
        tank.root.visible=change<1;
        for(const {m} of u.jets)m.visible=false;
        if(tank.root.visible){
          tank.move(.8,change,1,1-fade(t,0,.4));
          // (smaller than in the short, so each player's camera, close on
          // them at the start, sits outside their tank)
          tank.root.scale.multiplyScalar(TANK);
          // the tank's hatch is where they are
          tank.root.position.set(0,0,0);
          tank.root.updateMatrixWorld(true);
          const at=u.travel.worldToLocal(tank.root.localToWorld(_v.copy(HATCH)));
          tank.root.position.copy(u.rider.position).sub(at);
        }
      }
      cab.visible=close>0;
      // (the cockpit takes the place of the old socket: its gasket and collar,
      // and the jaws that closed over the folded suit)
      for(const g of u.seat.children)g.visible=close<.35;
      if(!cab.visible)continue;
      cab.scale.setScalar(u.size*mix(.3,1,soft(close*1.5)));
      // sitting, the whole of them, and looking about
      const look=.35*Math.sin(time*.6+n*1.7)*Math.sin(time*.23+n);
      const flinch=alarm?.25*Math.max(0,Math.sin(time*9+n)):0;
      for(const [name,x,y,z] of SEATED){
        let q;
        if(name==='Head')q=aim(o,name,x-flinch*.6,look,0);
        else if(name.startsWith('Forearm'))q=aim(o,name,x+.12*Math.sin(time*1.3+n+(name.endsWith('L')?0:1.6)),y,z);
        else if(name==='Spine')q=aim(o,name,x+flinch*.3,y,z);
        else q=aim(o,name,x,y,z);
        if(q)o.bones[name].b.quaternion.slerp(q,close<1?close:1);
      }
      o.bones.Head.b.scale.setScalar(mix(o.bones.Head.b.scale.x,1,close));
      // in their flying suit, not just their head
      o.kit?.show(true);
      o.kit?.move(time,0);
      const from=f.position.clone();
      f.scale.setScalar(mix(f.scale.x,SIT*u.size,close));
      f.position.set(0,0,0);
      f.updateMatrixWorld(true);
      const hips=u.rider.worldToLocal((o.bones.Hips||o.bones.Spine).b.getWorldPosition(_v));
      cab.updateMatrixWorld(true);
      _w.copy(u.rider.worldToLocal(cab.localToWorld(_w.copy(HIP)))).sub(hips);
      f.position.lerpVectors(from,_w,close);
      f.updateMatrixWorld(true);
      // each stick goes where that hand is, standing on a stem from the floor
      for(const {g,stem,s} of sticks){
        const hand=o.bones[s<0?'HandR':'HandL']?.b;
        if(!hand)continue;
        cab.worldToLocal(hand.getWorldPosition(_v));
        g.position.copy(_v);
        stem.scale.y=Math.max(.05,_v.y-FLOOR-.14);
      }
      warn.forEach((m,i)=>m.visible=alarm&&Math.sin(time*9+i+n)>0);
    }
  }
  // Each player's camera starts close on their own pilot (brawl-view.js),
  // framed for a head. Pull it back and up over their tank till it's changed,
  // so the tank fits and they're seen in its cockpit.
  const look=new T.Vector3(),away=new T.Vector3();
  function shot(t,camera,target){
    const back=1-fade(t,2.2,3.6);
    if(back<=0||!cabs.length)return;
    away.copy(camera.position).sub(target).multiplyScalar(1+1.3*back);
    away.y+=5.5*back;
    look.copy(target);
    look.y+=.75*back;
    camera.position.copy(look).add(away);
    camera.lookAt(look);
  }
  return {pose,shot};
}
