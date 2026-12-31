// Layered, pleated panels hinged behind the belt. The split follows the
// stride so both knees and the leading edge of each boot stay in sight.
import * as T from 'three';
import {group} from './covenant.js';

const ease=T.MathUtils.smoothstep;
export function bridalTrain(core,pilots,build){
  const root=group(core.frame,0,-1.48,-.02);
  const panels=[];
  for(const side of [-1,1])for(let i=0;i<6;i++){
    const az=.49+i*.478;
    const section=group(root);
    const len=3.91+i*.88;
    build(section,b=>{
      for(const layer of [0,1]){
        const edge=layer?.61:1;
        const point=(u,v)=>{
          const a=side*(az+u*.272);
          const radius=1.46+4.39*Math.pow(v,.81)+(.16+.21*v)*Math.cos(u*6.28)+layer*(.13+.71*v);
          return [Math.sin(a)*radius,-len*v-.49*v*(1-u*u),radius*.83*Math.cos(a)-1.65*v];
        };
        const stops=[0,.48,.77,.8,.88,.93,.972,1];
        const tones=[0xffefd9,0xfffafe,0xf1b65c,0xfff2dc,0xf094aa,0xfffbf9,0xffb635];
        for(let k=0;k<10;k++){
          const u=k/5-1;
          for(let j=0;j<tones.length;j++){
            const v=stops[j]*edge,w=stops[j+1]*edge;
            const a=point(u,v),d=point(u+.2,v),c=point(u+.2,w),f=point(u,w);
            const color=k===0||k===9?0xffcc7c:tones[j];
            b.tri(a,d,c,color);b.tri(a,c,f,color);
          }
        }
      }
    });
    panels.push({side,i,section,thigh:pilots.find(u=>u.station===(side<0?6:7))});
  }
  return (t,time)=>{
    const open=ease(t,9.48,10.94);
    const split=ease(t,11.38,12.76);

    for(const {side,i,section,thigh} of panels){
      const f=ease(open,0,.72+i*.048);
      // Stow behind the torso like overlapping fan leaves, then swing
      // the full-length panels outwards in sequence around the waist.
      const stowed=(2.36-.39*i)*(1-f);
      const sweep=split*Math.max(0,1-i/5);
      const stride=Math.max(0,-thigh.travel.rotation.x+core.travel.rotation.x);
      section.rotation.y=side*(stowed+sweep*(.78+.14*stride)+.022*Math.sin(2*time-.4*i));
      section.rotation.x=.08*Math.sin(2.5*time-.6*i)*sweep+.94*(1-f);
      section.rotation.z=side*(.035*Math.sin(2*time-i)+.09*sweep);
    }
  };
}
