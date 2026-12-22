import { landmarks } from './landmarks.js';
// Visual layer for the walk-up. The shared simulation still owns every solid.
import * as T from 'three';
import { BOXES } from './level1.js';

export function buildBlock(scene) {
  const block = new T.Group();
  scene.add(block); block.add(landmarks());
  let seed = 381;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const parts = [];
  function box(x,y,z,w,h,d,color,tilt=0,roll=0) {
    parts.push([new T.Matrix4().compose(new T.Vector3(x,y,z),
      new T.Quaternion().setFromEuler(new T.Euler(tilt,0,roll)),new T.Vector3(w,h,d)), color]);
  }
  const iron='#1b1923', stone='#856354', gold='#ffd183';
  // One shared pixel atlas for shop fascias, display windows and street signs.
  const atlas=document.createElement('canvas');
  atlas.width=1024; atlas.height=2048;
  const g=atlas.getContext('2d');
  const positions=[],uv=[];
  let tile=0;
  function panel(x,y,z,w,h,side,text,bg,ink) {
    const u=tile%4*256,v=Math.floor(tile++/4)*64;
    g.save();g.translate(u,v);
    g.fillStyle=bg;g.fillRect(0,0,256,64);
    if(text){
      g.strokeStyle=ink;g.lineWidth=2;g.strokeRect(4,4,248,56);
      g.fillStyle=ink;g.textAlign='center';g.font='900 39px sans-serif';
      if(text.length===1){g.translate(128,0);g.scale(4,1);g.fillText(text,0,46);}else g.fillText(text,128,46,230);
    }else{
      g.fillStyle='#d4a066';g.fillRect(0,2,256,4);
      for(let j=0;j<3;j++){
        for(let k=0;k<45;k++){
          g.fillStyle=['#805045','#ac7b47','#784548','#576052','#d19454'][Math.floor(rand()*5)];
          g.fillRect(k*6,13+j*17+rand()*6,4,12);
        }
        g.fillStyle=iron;g.fillRect(0,24+j*17,256,3);
      }
      for(let k=0;k<6;k++){g.fillStyle=iron;g.fillRect(k*50,0,5,64)}
    }
    g.restore();
    for(const [a,b] of [[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){
      positions.push(x+(side?0:(a-.5)*w),y+(.5-b)*h,z+side*(a-.5)*w);
      uv.push((u+1+a*254)/1024,1-(v+1+b*62)/atlas.height);
    }
  }
  const shops=[['STAGE DELI','#144b43','#ffe192'],['LUCKY  8','#972638','#ffcf83'],
    ['VINYL  NYC','#3c284c','#ff98c5'],['CITY DRUGS','#1b494c','#79ffe2'],
    ['RAYS PIZZA','#882e23','#ffda94'],['EAST  MARKET','#114441','#b5eed7'],
    ['BAGELS','#343344','#ffbd70'],['BARBER','#5d2030','#fff1c9']];
  let index=0;
  for(const {kind,min,max,sign} of BOXES){
    if(kind!=='building'||min.z< -44||max.z>44||!(min.x===7||max.x===-7))continue;
    const s=min.x===7?1:-1,z=(min.z+max.z)/2,len=max.z-min.z,top=max.y;
    const trim=(a,y,b,w,h,d,c,t=0)=>box(s*(7-a),y,z+b,w,h,d,c,t);
    trim(.12,top-.35,0,.32,.23,len,iron);
    trim(.09,top-.65,0,.22,.14,len,stone);
    if(min.y===0){
      const [name,bg,ink]=shops[index++%shops.length];
      trim(.06,1.63,0,.16,3.26,len-.1,iron);
      panel(6.84*s,1.34,z,len-.75,2.25,s,'','#392938');
      trim(.28,2.76,0,.68,.24,len-.35,bg);
      panel(6.36*s,2.78,z,Math.min(len-.4,6),.83,s,name,bg,ink);
      for(const edge of [-1,1])trim(.12,1.62,edge*(len/2-.19),.26,3.25,.33,stone);
      trim(.16,1.16,-s*len*.29,.12,2.32,1.26,iron);
      trim(.23,1.45,-s*len*.29,.05,1.52,.98,'#36404a');
      trim(.27,1,-s*(len*.29-.39),.08,.34,.05,gold);
      if(len>6){
        const b=len*.33;
        trim(.8,3.94,b,1.65,1.05,.13,iron);
        panel(s*6.18,3.94,z+b+.08,1.56,.94,0,name.split(' ')[0],bg,ink);
      }
    }
    // the tattoo place's shut front (its sign is scenery.js's, over it)
    if(sign==='tattoo'){
      const was=seed; // (the rest of the street stays as it was)
      trim(.06,1.7,0,.16,3.4,len-.1,iron);
      panel(6.84*s,1.5,z,len-.75,2.5,s,'','#392938');
      for(const edge of [-1,1])trim(.12,1.7,edge*(len/2-.19),.26,3.4,.33,stone);
      trim(.16,1.2,-s*len*.29,.12,2.4,1.26,iron);
      seed=was;
    }
    // Align lit panes to the existing four-metre facade UV grid.
    const bays=[];
    for(let t=Math.floor(min.z/4)*4+2;t<max.z-.7;t+=4){
      if(t<min.z+.7)continue;
      bays.push(t-z);
      for(let y=5.36;y<top-.94;y+=3.5){
        if(sign&&y<6){rand()<.38&&rand();continue;} // (a shop's sign is there)
        trim(.07,y-.91,t-z,.22,.13,1.91,stone);
        trim(.035,y,t-z,.08,1.65,1.49,rand()<.38?['#ffbd69','#e38955','#ffda96'][Math.floor(rand()*3)]:'#232332');
        trim(.09,y,t-z,.05,.1,1.5,iron);trim(.09,y,t-z,.05,1.65,.09,iron);
      }
    }
    if(bays.length&&len>6){
      const b=bays[0]+.6;
      for(let y=sign?7.83:4.33;y<top-1;y+=3.5){
        trim(.63,y,b,1.26,.12,3.5,iron);
        for(let i=0;i<12;i++)trim(1.2,y+.47,b-1.65+i*.3,.046,1,.046,iron);
        trim(1.2,y+.96,b,.07,.075,3.5,iron);
        if(y+3.5<top-1) for(const a of [.3,.95])trim(a,y+1.75,b,.07,.12,4.5,iron,-.89);
      }
    }
  }
  // Road markings, overhead festoon lighting and street-name blades.
  // Blade signs and illuminated theatre marquees on both sides of Broadway.
  for(const [s,z,word,bg,ink] of [
    [-1,34,'PALACE','#a61138','#ffe5a0'],[1,33,'BROADWAY','#202568','#5ef7ff'],
    [-1,26,'NYC','#00799b','#effffe'],[1,23,'MUSICAL','#ae1758','#ffcd43'],
    [-1,14,'HOTEL','#641651','#ff94b9'],[1,9,'SHOWS','#a61527','#ffcc72']
  ]){
    const n=word.length, h=n*1.02+.38;
    box(s*6.5,4.3+h/2,z,1.5,.13,.14,iron);
    box(s*5.16,4+h/2,z,1.62,h,.44,bg);
    for(const a of [-1,1]){
      box(s*5.16+a*.77,4+h/2,z+.235,.065,h,.06,ink);
      if(a===1)for(let i=0;i<n;i++)panel(s*5.16,4+h-.72-i*1.02,z+.26,1.2,.99,0,word[i],bg,ink);
    }
    if(z>30){
      box(s*5.47,3.62,z,3.25,.9,4.8,'#47182b');
      panel(s*5.47,3.62,z+2.42,3.18,.72,0,s<0?'JUST MARRIED':'TONIGHT  8PM','#ffda89','#451125');
      for(let i=0;i<16;i++)for(const y of [3.2,4.04])box(s*5.47-1.5+.2*i,y,z+2.44,.108,.12,.09,'#fff6c5');
    }
  }
  for(const s of [-1,1]){
    box(s*4.51,.038,0,.13,.08,87,'#837467');
    box(s*.1,.014,0,.073,.01,86,'#b37f36');
    for(let z=-39;z<40;z+=5)box(s*4.2,.018,z,.11,.01,2.6,'#b8ad93');
  }
  for(const z of [10,-5,-19,-32]){
    for(let i=-8;i<=8;i++){
      const x=i*.82,y=4.8+.026*x*x;
      box(x,y,z,.86,.033,.033,iron,0,x*.052);
      box(x,y-.1,z,.036,.19,.036,iron);
      box(x,y-.24,z,.112,.155,.112,i%3?'#ffcf76':'#fff3c8');
      if(i%2)box(x+.33,y-.29,z,.26,.45,.036,i%4===1?'#ce4643':'#e4ae5b');
    }
  }
  for(const [z,name] of [[29,'BROADWAY'],[3,'W 42 ST'],[-33,'TIMES SQ']]){
    box(6.35,1.75,z,.08,3.5,.08,iron);
    panel(5.68,3.26,z+.06,2.2,.52,0,name,'#135445','#f9f0d5');
    panel(5.68,2.72,z+.06,1.75,.42,0,'ONE WAY  >','#161820','#f2eddd');
  }
  // Manhattan silhouettes and timber roof tanks outside playable space.
  for(let i=0;i<48;i++){
    if(i>=5&&i<=11)continue;
    const x=i<16?i*9-70:(i%2?1:-1)*(37+rand()*22),z=i<16?-87-rand()*14:48-rand()*117,h=16+rand()*43;
    if(x>3&&x<49&&z>-57&&z<8){for(let j=0;j<14;j++)rand();continue;} // (Shub-Dogoth's arena; the rest stay as they were)
    box(x,h/2,z,8,h,9,'#141929');
    box(x,h+1,z,5,3,6,'#19192a');
    for(let j=0;j<14;j++)box(x+(j%3-1)*2,h-2-3*Math.floor(j/3),z+4.52,1,.72,.03,rand()<.45?gold:'#495373');
  }
  for(const z of [36,5,-30]){
    const x=12,base=Math.max(...BOXES.filter(b=>b.kind==='building'&&b.min.x===7&&b.min.z<=z&&b.max.z>=z).map(b=>b.max.y));
    if(!Number.isFinite(base))continue;
    for(const a of [-1,1])for(const b of [-1,1])box(x+a,base+1,z+b,.13,2,.13,iron);
    for(const [rt,rb,h,y,c] of [[1.8,1.8,3.5,3.7,'#80513c'],[0,2,1.18,6,'#372f36'],...[2.2,3.7,5.2].map(v=>[1.83,1.83,.13,v,iron])]){
      const m=new T.Mesh(new T.CylinderGeometry(rt,rb,h,10),new T.MeshLambertMaterial({color:c,flatShading:true}));
      m.position.set(x,base+y,z);block.add(m);
    }
  }
  // What sticks out of the buildings that the sim knows nothing about (awnings,
  // marquees, hanging signs, fire escapes), as boxes, for the TV's camera to
  // keep out of (game.js observe). Not the bulbs, rails and wires.
  const unit=new T.Box3(new T.Vector3(-.5,-.5,-.5),new T.Vector3(.5,.5,.5));
  block.userData.trim=parts.map(([m])=>unit.clone().applyMatrix4(m)).filter((b)=>{
    const d=[b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z].sort((a,c)=>a-c);
    return d[1]>.25&&Math.abs(b.min.x)<12;
  });
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),parts.length);
  parts.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(c))});
  block.add(mesh);
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  const map=new T.CanvasTexture(atlas);map.colorSpace=T.SRGBColorSpace;map.magFilter=T.NearestFilter;
  block.add(new T.Mesh(geo,new T.MeshBasicMaterial({map,side:T.DoubleSide})));
  return block;
}
