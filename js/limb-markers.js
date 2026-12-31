import {Vector3} from 'three';
import {order,seats} from './limbs.js';

// A single screen-space overlay keeps both sides readable through the armour.
export function limbMarkers(hud,arena){
  function svg(parent,tag,attrs={}){
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    parent.append(node);
    return node;
  }
  const root=svg(hud,'svg',{class:'limb-map','aria-hidden':'true'});
  hud.prepend(root);
  const trails=svg(root,'g'),lines=svg(root,'g'),badges=svg(root,'g');
  const markers=order.map((seat,i)=>{
    const unit=arena.pilots.find(u=>u.station===seat);
    const line=svg(lines,'path');
    const badge=svg(badges,'g',{'data-seat':seat});
    svg(badge,'title').textContent=seats[seat];
    svg(badge,'circle',{r:10});
    svg(badge,'text',{y:4}).textContent=i+1;
    const arrow=svg(badge,'polygon',{points:'24,0 12,-6 14,0 12,6'});
    const trail=svg(trails,'path');
    return {unit,seat,line,badge,arrow,trail,history:[]};
  });
  const p=new Vector3();
  let width,height;
  function project(object,y=0,z=0){
    object.localToWorld(p.set(0,y,z)).project(arena.camera);
    return [(1+p.x)*width/2,(1-p.y)*height/2];
  }
  return (inputs,mine,occupied=1<<mine)=>{
    const now=performance.now();
    ({width,height}=arena.renderer.domElement);
    arena.camera.updateMatrixWorld();
    const size=Math.min(1.35,Math.max(.78,Math.min(width,height)/560));
    const gap=(arena.bride?33:24)*size;
    for(const m of markers){
      const u=m.unit;
      const [x,y]=u.blade?project(u.blade,2.6,u.tip?.38:0):u.tool?project(u.face):project(u.travel);
      m.anchor=[x,y];
      m.x=x;
      m.y=y;
    }
    // Separate projected sockets in crowded poses, tethering displaced
    // numbers to their true anchors. A fixed tie break handles full overlap.
    for(let pass=0;pass<7;pass++){
      for(const [i,a] of markers.entries()){
        for(let j=i+1;j<markers.length;j++){
          const b=markers[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
          if(d>=gap)continue;
          const shift=(gap-d)/2;
          const sx=d?shift*dx/d:shift,sy=d?shift*dy/d:0;
          a.x-=sx;a.y-=sy;b.x+=sx;b.y+=sy;
        }
        a.x=Math.max(gap/2,Math.min(width-gap/2,a.x));
        a.y=Math.max(gap/2,Math.min(height-gap/2,a.y));
      }
    }
    for(const {unit:u,seat,line,badge,x,y,anchor,arrow,trail,history} of markers){
      const own=seat===mine;
      const command=inputs?.[seat]??0;
      const cls=own?'own':command?(arena.bride && !(occupied & (1<<seat))?'bot-move':'driving'):'';
      // Pointer is the requested heading. The fading track follows the
      // real tip, which can be blocked by the floor or another mechanism.
      arrow.style.display=command>=16?'':'none';
      if(command>=16)arrow.setAttribute('transform','rotate('+(16-command)+')');
      if(arena.bride){
        const tip=u.hand??u.end??u.axle??u.tip??u.face;
        if(command && (!history.length || now-history.at(-1).t>30)){
          p.set(0,u.tip?2.68:0,u.tip?-.3:u.tool==='shield'?1:0);
          history.push({t:now,point:tip.localToWorld(p.clone())});
        }
        while(history.length && now-history[0].t>350)history.shift();
        trail.setAttribute('class','motion '+(cls||'idle'));
        const points=history.map(({point})=>{
          p.copy(point).project(arena.camera);
          return [(1+p.x)*width/2,(1-p.y)*height/2];
        });
        trail.setAttribute('d',points.length>1?'M'+points.join('L'):'');
        trail.style.opacity=history.length?Math.max(0,.8-(now-history.at(-1).t)/420):0;
      }
      badge.setAttribute('class',cls);
      line.setAttribute('class',cls);
      badge.setAttribute('transform',`translate(${x} ${y}) scale(${size})`);
      let path='M'+x+','+y+'L'+anchor;
      // Trace the upper arm to the elbow and wrist, the shin to the ankle,
      // and each weapon along its actual attack or guard direction.
      if(u.forearm)path+='L'+project(u.forearm)+'L'+project(u.hand);
      else if(u.end)path+='L'+project(u.end);
      else if(u.axle && arena.bride)path+='L'+project(u.axle);
      else if(u.blade)path+='L'+(u.tip?project(u.tip,2.68,-.3):project(u.blade,5.48));
      else if(u.tool){
        const [tx,ty]=project(u.frame,0,4.7);
        const angle=Math.atan2(ty-anchor[1],tx-anchor[0]);
        for(const offset of [-.55,.55]){
          const a=angle+offset;
          path+='L'+[tx,ty]+'L'+[tx-8*size*Math.cos(a),ty-8*size*Math.sin(a)];
        }
      }
      line.setAttribute('d',path);
    }
  };
}
