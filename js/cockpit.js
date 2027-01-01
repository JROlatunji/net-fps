import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Grace's cockpit, inside Bridezilla's helmet (bridezilla.js), a war machine's
// dressed for a wedding: her chair with a pearl stick under each hand, and
// round her, banks of rose and champagne screens in gold frames with hearts
// and rings on them, ruby and pearl buttons, consoles edged in lace, a light
// bar of hearts and pearls over the open front, tulle tied back at its sides,
// ribbons, a bouquet, gold and pearl pipes over the ceiling, and a status board showing
// Bridezilla herself.
// Everything that doesn't move is merged into a few meshes; update() moves
// the rest (radar sweeps, bars, blinking buttons, and warning lamps that come
// on when she's hit or losing).
const F=-.72;                       // the cockpit floor, where her feet are
const R0=-.12;                      // the helmet's centre line, front to back
const GLOW={rose:0xff8fb8,champagne:0xffd98a,ruby:0xff3f72,ivory:0xfff4e2};

// The pieces every cockpit is made of (Grace's here, and the pilots', in
// pilot-cockpits.js): the materials, a seeded shuffle, screens and button
// banks, hearts, rings, lace and pearls; and finish(), which merges all that
// stays put into one mesh per material, leaving out what's in live. Only
// Grace's is dressed for the wedding: plain gives a working mech cockpit's,
// green and amber screens on gunmetal, with squares for the hearts and rings
// and no lace or pearls.
const PLAIN={rose:0x7dffa4,champagne:0xffb53d,ruby:0xff4a3d,ivory:0xe8fff0};
export function cockpitKit(root,{armour,gold,ruby},seed=7,plain=false){
  const ink=new T.MeshLambertMaterial({color:plain?0x25242f:0x3d1736,flatShading:true});
  const pearl=new T.MeshLambertMaterial({color:0xfff6ea});
  const lace=new T.MeshLambertMaterial({color:0xfffaf3,side:T.DoubleSide});
  const tulle=new T.MeshLambertMaterial({color:0xfff8f4,side:T.DoubleSide,transparent:true,opacity:.55,depthWrite:false});
  const satin=new T.MeshLambertMaterial({color:0xf26a96,side:T.DoubleSide});
  const leaf=new T.MeshLambertMaterial({color:0x4f9a5c,flatShading:true});
  const steel=new T.MeshLambertMaterial({color:plain?0x4c4d5c:0x7a4a66,flatShading:true});
  const glass=new T.MeshBasicMaterial({color:plain?0x07140f:0x1e0718});
  const glow={};
  for(const k in GLOW)glow[k]=new T.MeshBasicMaterial({color:(plain?PLAIN:GLOW)[k],side:T.DoubleSide});
  const dim={rose:new T.MeshBasicMaterial({color:plain?0x1f6b3c:0x7a2b4c}),champagne:new T.MeshBasicMaterial({color:plain?0x7a4a10:0x7a5a26})};
  const live=[];
  const rand=()=>(seed=(seed*16807)%2147483647)/2147483647;

  function put(at,geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0){
    const m=new T.Mesh(geo,mat);
    m.position.set(x,y,z);
    m.rotation.set(rx,ry,rz);
    at.add(m);
    return m;
  }
  const box=(at,w,h,d,mat,x,y,z,rx,ry,rz)=>put(at,new T.BoxGeometry(w,h,d),mat,x,y,z,rx,ry,rz);
  const flat=(at,w,h,mat,x,y,z=.004)=>put(at,new T.PlaneGeometry(w,h),mat,x,y,z);
  const frame=(x,y,z,ry=0,rx=0)=>{
    const g=new T.Group();
    g.position.set(x,y,z);
    g.rotation.set(rx,ry,0,'YXZ');
    root.add(g);
    return g;
  };

  // a heart, a ring with its diamond, a scallop of lace, a string of pearls
  const heartShape=new T.Shape();
  heartShape.moveTo(0,-.5);
  heartShape.bezierCurveTo(-.15,-.3,-.5,-.1,-.5,.18);
  heartShape.bezierCurveTo(-.5,.42,-.22,.55,0,.3);
  heartShape.bezierCurveTo(.22,.55,.5,.42,.5,.18);
  heartShape.bezierCurveTo(.5,-.1,.15,-.3,0,-.5);
  const heartGeo=new T.ShapeGeometry(heartShape,4);
  const square=new T.PlaneGeometry(.7,.7);
  const heart=(at,size,mat,x,y,z=.005)=>{const m=put(at,plain?square:heartGeo,mat,x,y,z);m.scale.setScalar(size);return m;};
  const wedding=(at,size,mat,x,y,z=.005)=>{
    if(plain)return put(at,new T.PlaneGeometry(size*.6,size*.4),mat,x,y,z);
    put(at,new T.RingGeometry(size*.32,size*.42,16),mat,x,y-size*.1,z);
    put(at,new T.CircleGeometry(size*.16,4),glow.ivory,x,y+size*.38,z);
  };
  const scallops=(at,w,x,y,z,n=Math.round(w/.035))=>{
    if(plain)return;
    for(let i=0;i<n;i++)put(at,new T.CircleGeometry(w/n*.6,6,Math.PI,Math.PI),lace,x-w/2+w*(i+.5)/n,y,z);
  };
  const pearls=(at,w,x,y,z,n=Math.round(w/.03),r=.011)=>{
    if(plain)return;
    for(let i=0;i<n;i++)put(at,new T.IcosahedronGeometry(r,0),pearl,x-w/2+w*(i+.5)/n,y,z);
  };

  // A screen: a plum casing in a gold frame, pearls along the top, lace
  // along the bottom, the glass, and what's on it.
  function screen(at,w,h,kind,colour='rose'){
    box(at,w+.05,h+.05,.05,ink,0,0,-.026);
    for(const s of [-1,1]){
      box(at,w+.07,.016,.03,gold,0,s*(h+.05)/2,-.01);
      box(at,.016,h+.07,.03,gold,s*(w+.05)/2,0,-.01);
      put(at,new T.IcosahedronGeometry(.016,0),gold,s*(w+.05)/2,(h+.05)/2,.008);
      put(at,new T.IcosahedronGeometry(.016,0),gold,s*(w+.05)/2,-(h+.05)/2,.008);
    }
    pearls(at,w*.8,0,(h+.05)/2+.018,0);
    scallops(at,w,0,-(h+.05)/2-.008,.004);
    flat(at,w,h,glass,0,0,.001);
    const c=glow[colour],d=dim[colour]||dim.rose;
    const pad=.08*Math.min(w,h);
    const iw=w-2*pad,ih=h-2*pad;
    if(kind==='bars'){
      const n=Math.max(4,Math.round(iw/.035));
      for(let i=0;i<n;i++){
        const bh=ih*(.2+.8*rand());
        flat(at,iw/n*.6,bh,i%5===3?glow.ruby:c,-iw/2+iw*(i+.5)/n,-ih/2+bh/2);
      }
    }else if(kind==='grid'){
      const cols=Math.max(3,Math.round(iw/.04)),rows=Math.max(2,Math.round(ih/.04));
      for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
        const r=rand();
        flat(at,iw/cols*.7,ih/rows*.62,r<.12?glow.ruby:r<.6?c:d,-iw/2+iw*(i+.5)/cols,-ih/2+ih*(j+.5)/rows);
      }
    }else if(kind==='lines'){
      const rows=Math.max(3,Math.round(ih/.03));
      for(let j=0;j<rows;j++){
        let x=-iw/2;
        while(x<iw/2-.02){
          const lw=Math.min(iw/2-x,.02+.07*rand());
          flat(at,lw,ih/rows*.42,rand()<.15?glow.champagne:c,x+lw/2,ih/2-ih*(j+.5)/rows);
          x+=lw+.015;
        }
      }
    }else if(kind==='wave'){
      const n=24;
      for(let i=0;i<n;i++){
        const x=-iw/2+iw*(i+.5)/n;
        flat(at,iw/n*.8,.012,c,x,ih*.3*Math.sin(i*.7)*Math.cos(i*.21));
      }
      flat(at,iw,.004,d,0,0);
    }else if(kind==='radar'){
      const r=Math.min(iw,ih)/2;
      put(at,new T.RingGeometry(r*.94,r,24),c,0,0,.004);
      put(at,new T.RingGeometry(r*.48,r*.53,24),d,0,0,.004);
      flat(at,2*r,.006,d,0,0);
      flat(at,.006,2*r,d,0,0);
      for(let i=0;i<5;i++){
        const a=rand()*6.28,b=r*(.25+.6*rand());
        heart(at,.03,i<2?glow.ruby:glow.champagne,b*Math.cos(a),b*Math.sin(a),.006);
      }
      // (the sweep turns: see update)
      const sweep=put(at,new T.PlaneGeometry(r*.96,.012).translate(r*.48,0,0),c,0,0,.008);
      sweep.userData.spin=1.6+rand();
      live.push(sweep);
    }else if(kind==='hearts'){
      // a heart monitor: her heart, its beat, and three rings
      heart(at,ih*.55,c,-iw*.22,ih*.08);
      heart(at,ih*.36,glass,-iw*.22,ih*.1,.007);
      heart(at,ih*.2,glow.ruby,-iw*.22,ih*.1,.009);
      const beat=[0,0,.1,-.25,.45,-.1,0,0];
      beat.forEach((b,i)=>flat(at,iw*.06,.01,c,iw*(.06+i*.055),ih*(b*.6-.3)));
      for(let i=0;i<3;i++)wedding(at,ih*.22,glow.champagne,iw*(.12+i*.13),ih*.3);
    }else if(kind==='status'){
      // Bridezilla herself, in outline, her parts in green and two in pink
      const u=ih/10;
      const part=(pw,ph,x,y,hurt)=>{
        flat(at,pw,ph,hurt?glow.ruby:c,x,y);
        flat(at,pw*.7,ph*.7,glass,x,y,.006);
      };
      part(u*1.6,u*1.4,0,u*3.6);
      part(u*2.8,u*2.4,0,u*1.6);
      part(u*4.4,u*3.4,0,-u*1.6,true);
      part(u*.9,u*3,-u*2.2,u*1.4);
      part(u*.9,u*3,u*2.2,u*1.4,true);
      for(let j=0;j<4;j++)flat(at,u*2.2,u*.35,j===1?glow.ruby:c,iw/2-u*1.2,ih/2-u*(1+j*.9));
      for(let j=0;j<4;j++)(j%2?heart:wedding)(at,u*.6,j===2?glow.ruby:glow.champagne,-iw/2+u*.45,ih/2-u*(1+j*.9));
    }
    return at;
  }

  // A bank of lit buttons and switches on a plate.
  function buttons(at,w,h,cols,rows){
    box(at,w,h,.03,steel,0,0,-.015);
    box(at,w+.02,h+.02,.02,gold,0,0,-.025);
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const x=-w/2+w*(i+.5)/cols,y=-h/2+h*(j+.5)/rows,r=rand();
      if(r<.14){
        box(at,.016,.035,.02,gold,x,y,.012,.5);
      }else if(r<.26&&!plain){
        put(at,new T.SphereGeometry(Math.min(w/cols,h/rows)*.3,8,5,0,Math.PI*2,0,Math.PI/2),pearl,x,y,0,Math.PI/2);
      }else if(r<.34&&!plain){
        put(at,new T.OctahedronGeometry(Math.min(w/cols,h/rows)*.28),ruby,x,y,.01);
      }else{
        const lit=r<.55?glow.champagne:r<.8?glow.rose:r<.88?glow.ruby:dim.rose;
        if(r>.7&&r<.8&&!plain)heart(at,Math.min(w/cols,h/rows)*.7,lit,x,y,.012);
        else box(at,w/cols*.55,h/rows*.5,.016,lit,x,y,.004);
      }
    }
    return at;
  }

  function finish(){
    root.updateMatrixWorld(true);
    const inverse=new T.Matrix4().copy(root.matrixWorld).invert();
    const lots=new Map();
    const statics=[];
    root.traverse(o=>{
      if(!o.isMesh||live.includes(o)||live.some(l=>isUnder(o,l)))return;
      statics.push(o);
    });
    for(const o of statics){
      const g=o.geometry.clone();
      g.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld));
      for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);
      if(!lots.has(o.material))lots.set(o.material,[]);
      lots.get(o.material).push(g);
      o.parent.remove(o);
    }
    for(const [mat,geos] of lots){
      const indexed=geos.filter(g=>g.index),loose=geos.filter(g=>!g.index);
      for(const set of [indexed,loose])if(set.length)root.add(new T.Mesh(mergeGeometries(set),mat));
    }
    for(const o of [...root.children])if(o.isGroup&&!hasLive(o))root.remove(o);
    function isUnder(o,l){for(let p=o.parent;p;p=p.parent)if(p===l)return true;return false;}
    function hasLive(o){let any=false;o.traverse(c=>{if(live.includes(c))any=true;});return any;}

  }
  return {ink,pearl,lace,tulle,satin,leaf,steel,glass,glow,dim,live,rand,put,box,flat,frame,heartGeo,heart,wedding,scallops,pearls,screen,buttons,finish};
}

export function cockpit(parent,{armour,gold,ruby}){
  const root=new T.Group();
  parent.add(root);
  const {ink,pearl,lace,tulle,satin,leaf,steel,glass,glow,dim,live,rand,put,box,flat,frame,heartGeo,heart,wedding,scallops,pearls,screen,buttons,finish}=cockpitKit(root,{armour,gold,ruby});

  // a dark lining inside the helmet's dome and back, so it reads as a cabin
  const lining=new T.MeshLambertMaterial({color:0x2c1028,side:T.BackSide});
  put(root,new T.SphereGeometry(.985,10,7,Math.PI*.86,Math.PI*1.28,0,Math.PI*.64),lining,0,.18,-.12);
  put(root,new T.CylinderGeometry(.97,1.08,.95,10,1,true,Math.PI*.36,Math.PI*1.28),lining,0,-.55,-.15);

  // Her chair: a seat, a high back, arms, and a gold and ruby headrest, edged in lace and pearls.
  box(root,1.3,.06,1.2,ink,0,F-.03,-.05);
  box(root,.58,.1,.52,armour,0,F+.36,-.2);
  box(root,.62,1.0,.1,armour,0,F+.88,-.47,-.14);
  box(root,.66,.08,.14,gold,0,F+1.38,-.53,-.14);
  box(root,.4,.2,.08,ruby,0,F+1.5,-.53,-.14);
  box(root,.16,.36,.16,steel,0,F+.16,-.22);
  scallops(root,.58,0,F+.3,.065);
  pearls(root,.56,0,F+.415,.065);
  for(const side of [-1,1]){
    box(root,.1,.08,.52,gold,side*.34,F+.56,-.17);
    box(root,.08,.22,.08,armour,side*.34,F+.45,-.4);
    // her sticks: a pedestal by each knee, a gaiter, a thick grip, a trigger
    // and a ruby thumb button, set where her hands close on them
    box(root,.1,.34,.12,steel,side*.22,F+.17,.08);
    box(root,.14,.05,.16,gold,side*.22,F+.36,.08);
    put(root,new T.CylinderGeometry(.04,.055,.06,8),ink,side*.2,F+.41,.06);
    put(root,new T.CylinderGeometry(.034,.03,.17,8),pearl,side*.2,F+.51,.06,.12);
    put(root,new T.TorusGeometry(.036,.009,5,12),gold,side*.2,F+.47,.055,Math.PI/2+.12);
    put(root,new T.SphereGeometry(.042,8,6),pearl,side*.2,F+.6,.07);
    put(root,new T.TorusGeometry(.043,.01,5,12),gold,side*.2,F+.6,.07,Math.PI/2);
    box(root,.018,.05,.02,gold,side*.2,F+.53,.1,.3);
    put(root,new T.OctahedronGeometry(.024),glow.ivory,side*.2+side*.01,F+.65,.08);
  }

  // Consoles at her sides, sloping up to her, with keypads and a screen each.
  for(const side of [-1,1]){
    const s=frame(side*.6,F+.27,-.06);
    box(s,.32,.54,.42,ink,0,0,0);
    scallops(s,.32,0,.25,.212);
    pearls(s,.3,0,.2,.215);
    put(s,new T.TorusGeometry(.07,.01,5,14),gold,0,0,.212);
    heart(s,.08,glow.rose,0,0,.214);
    const top=frame(side*.6,F+.56,-.06);
    top.rotation.set(0,0,side*.5);
    box(top,.34,.04,.46,steel,0,0,0);
    const kp=new T.Group();kp.rotation.x=-Math.PI/2;kp.position.set(0,.025,-.1);top.add(kp);
    buttons(kp,.28,.18,5,3);
    const sc=new T.Group();sc.rotation.x=-Math.PI/2;sc.position.set(0,.026,.12);top.add(sc);
    screen(sc,.26,.16,side<0?'wave':'bars',side<0?'rose':'champagne');
    // and a low pod by each foot, its top tipped up toward her
    const pod=frame(side*.42,F+.12,.4,0);
    box(pod,.24,.24,.26,ink,0,0,0);
    scallops(pod,.24,0,.1,.132);
    const pt=frame(side*.42,F+.26,.4,0,-.9);
    buttons(pt,.22,.2,4,3);
  }

  // Screens round the walls, on a ring inside the helmet, each turned to her.
  const wall=(deg,r,y,w,h,kind,colour,tilt=0)=>{
    const a=deg*Math.PI/180;
    const g=frame(r*Math.sin(a),y,R0+r*Math.cos(a),a+Math.PI,tilt);
    return screen(g,w,h,kind,colour);
  };
  for(const side of [-1,1]){
    // either side of the open front, framing it
    wall(side*58,.86,.18,.26,.34,'lines',side<0?'rose':'champagne',-.1);
    wall(side*60,.84,-.32,.24,.3,'radar','rose');
    // further round
    wall(side*92,.88,.2,.36,.3,side<0?'grid':'hearts','rose',-.12);
    wall(side*90,.9,-.3,.34,.36,side<0?'bars':'wave',side<0?'champagne':'rose');
    wall(side*122,.88,-.06,.4,.32,'hearts',side<0?'champagne':'rose');
    wall(side*118,.8,.42,.3,.2,'bars','rose',-.5);
    // behind her shoulders: the big ones, the status board on her right
    wall(side*152,.8,.05,.42,.38,side>0?'status':'radar',side>0?'rose':'champagne');
    wall(side*150,.84,-.42,.4,.24,'grid','champagne');
    // button banks between them
    for(const [deg,y] of [[75,-.05],[106,.02],[136,.32],[106,-.62]]){
      const a=side*deg*Math.PI/180;
      const g=frame(.92*Math.sin(a),y,R0+.92*Math.cos(a),a+Math.PI);
      buttons(g,.16,.2,3,4);
    }
  }
  // overhead: a panel of switches tipped down to her, and pipes over the top
  const over=frame(0,.74,-.25,0,Math.PI/2+.55);
  buttons(over,.6,.3,10,4);
  const lamp=frame(0,.7,.05,0,Math.PI/2+.3);
  screen(lamp,.4,.12,'lines','champagne');
  for(const [z,r,mat] of [[-.4,.95,gold],[-.62,.9,pearl],[-.2,.96,gold]]){
    put(root,new T.TorusGeometry(r,.022,6,20,Math.PI*1.1),mat,0,.0,z,0,0,-Math.PI*.05);
  }
  for(const side of [-1,1])put(root,new T.CylinderGeometry(.02,.02,1.4,6),gold,side*.95,-.35,-.55,Math.PI/2,0,0);

  // The front opening's frame: struts at its sides and a light bar under the
  // brow, lit both ways.
  for(const side of [-1,1]){
    const a=side*64*Math.PI/180;
    box(root,.06,1.45,.08,ink,.97*Math.sin(a),-.2,R0+.97*Math.cos(a),0,a);
  }
  const bar=frame(0,.675,.76,0,-.35);
  box(bar,1.22,.06,.05,ink,0,0,-.026);
  for(let i=0;i<12;i++){
    const x=-.55+i*.1;
    if(i%2)heart(bar,.05,i===5||i===7?glow.ruby:glow.rose,x,0,.003);
    else put(bar,new T.IcosahedronGeometry(.018,0),pearl,x,0,.008);
  }
  scallops(bar,1.22,0,-.03,.002);
  // tulle tied back at either side of the open front, and satin ribbons
  for(const side of [-1,1]){
    const a=side*61*Math.PI/180;
    const g=frame(.9*Math.sin(a),-.1,R0+.9*Math.cos(a),a+Math.PI);
    const drape=new T.PlaneGeometry(.26,1.3,3,6);
    const p=drape.attributes.position;
    for(let i=0;i<p.count;i++){
      const y=p.getY(i),x=p.getX(i);
      const pinch=1-.75*Math.exp(-((y+.15)**2)/.02);
      p.setXYZ(i,x*pinch,y,.03*Math.sin(x*40+y*6));
    }
    drape.computeVertexNormals();
    put(g,drape,tulle,0,0,0);
    put(g,new T.TorusGeometry(.04,.012,5,10),satin,0,-.15,.03);
    for(const k of [-1,1])put(g,new T.PlaneGeometry(.03,.22),satin,k*.03,-.28,.035,0,0,k*.18);
    // two ribbons hanging from each end of the light bar
    for(const k of [0,1])put(root,new T.PlaneGeometry(.035,.36),satin,side*(.6-k*.06),.48,.66,-.3,0,side*(.08+k*.1));
  }
  // a bouquet on her left console: roses in pinks and ivory, leaves, a bow
  {
    const b=frame(-.62,F+.6,.08,0,0);
    const roses=[0xff6f9c,0xfff6ea,0xffb3c9,0xd81e5b].map(c=>new T.MeshLambertMaterial({color:c,flatShading:true}));
    for(let i=0;i<9;i++){
      const a=i*2.4,r=i?.045:0;
      put(b,new T.IcosahedronGeometry(.03,0),roses[i%4],r*Math.cos(a),.1+(i?0:.02),r*Math.sin(a));
    }
    for(let i=0;i<5;i++)put(b,new T.ConeGeometry(.014,.08,4),leaf,.06*Math.cos(i*1.3),.08,.06*Math.sin(i*1.3),Math.cos(i*1.3)*1.1,0,Math.sin(i*1.3)*1.1);
    put(b,new T.CylinderGeometry(.02,.012,.1,6),satin,0,.03,0);
    put(b,new T.TorusGeometry(.025,.008,5,10),satin,0,.04,.02);
  }

  // Blinking buttons and warning lamps, left out of the merge.
  const blinks=[];
  for(let i=0;i<10;i++){
    const a=(i%2?1:-1)*(70+rand()*80)*Math.PI/180;
    const m=put(root,i%2?heartGeo:new T.CircleGeometry(.5,8),i%3?glow.rose:glow.champagne,
      .9*Math.sin(a),-.7+rand()*1.1,R0+.9*Math.cos(a),0,a+Math.PI);
    m.scale.setScalar(.035);
    m.userData.blink=[1.5+rand()*3,rand()*6];
    blinks.push(m);
  }
  const warn=[];
  for(const [x,y,z] of [[-.5,.6,.38],[.5,.6,.38],[0,.72,.6],[-.3,F+.27,.53],[.3,F+.27,.53]]){
    const m=put(root,new T.OctahedronGeometry(.035),glow.ruby,x,y,z);
    warn.push(m);
  }
  // the bars on the big screen behind her left shoulder go up and down
  const meter=[];
  {
    const a=-124*Math.PI/180;
    const g=frame(.86*Math.sin(a),.42,R0+.86*Math.cos(a),a+Math.PI,-.5);
    for(let i=0;i<6;i++){
      const m=put(g,new T.PlaneGeometry(.03,.14).translate(0,.07,0),glow.champagne,-.1+i*.04,-.08,.012);
      meter.push(m);
    }
  }
  live.push(...blinks,...warn,...meter);

  finish();

  const ALARM={hurt:1,strike:1,lost:1,wind:1};
  const off=new T.MeshBasicMaterial({color:0x4d1733});
  blinks.forEach(m=>m.userData.lit=m.material);
  function update(time,phase){
    for(const m of live)if(m.userData.spin)m.rotation.z=-time*m.userData.spin;
    for(const m of blinks){
      const [rate,at]=m.userData.blink;
      m.material=Math.sin(time*rate+at)>-.2?m.userData.lit:off;
    }
    const alarm=!!ALARM[phase];
    warn.forEach((m,i)=>m.material=alarm&&Math.sin(time*9+i)>0?glow.ruby:off);
    meter.forEach((m,i)=>m.scale.y=.3+.7*Math.abs(Math.sin(time*(1.3+i*.37)+i)));
  }
  return {root,update};
}
