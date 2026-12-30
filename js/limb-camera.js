import {Color,OrthographicCamera,Vector3} from 'three';
import {order,seats} from './limbs.js';

// Draw only the selected assembly into a corner of the existing WebGL canvas.
// The other arm can't obscure the wrist, even when both are raised.
export function limbCamera({scene,renderer,pilots}){
  const panel=document.createElement('div');
  panel.className='limb-camera';
  panel.hidden=true;
  document.body.append(panel);
  const layer=29,cam=new OrthographicCamera(-1,1,1,-1,.1,100);
  cam.layers.set(layer);
  scene.traverse(o=>{if(o.isLight)o.layers.enable(layer);});
  const navy=new Color(0x102139),center=new Vector3(),end=new Vector3();
  let current;
  return (mine,shared=false)=>{
    const unit=pilots.find(u=>u.station===mine);
    if(current!==unit){
      current?.travel.traverse(o=>o.layers.disable(layer));
      current=unit;
      panel.hidden=!unit;
      if(unit){
        unit.travel.traverse(o=>o.layers.enable(layer));
        panel.textContent=order.indexOf(mine)+1+'  /  '+seats[mine];
      }
    }
    if(!unit)return;
    const {width,height}=renderer.domElement;
    const h=Math.round(Math.min(height*(shared ? .29 : .34),width*.215)),w=Math.round(h*1.35);
    const x=width-w-Math.round(width*.015),y=Math.round(shared?Math.max(60,height*.17):height*.035);
    Object.assign(panel.style,{width:w+'px',height:h+'px',left:x+'px',bottom:y+'px'});
    const {travel,blade,face,tool,hand}=unit;
    travel.getWorldPosition(center);
    let span;
    if(tool==='shield'){
      face.getWorldPosition(center);
      span=10;
    }else{
      if(blade){
        blade.localToWorld(end.set(0,5.48,0));
        travel.localToWorld(center.set(0,-2.5,0));
      }else if(hand)hand.localToWorld(end.set(0,-1.3,0));
      else travel.localToWorld(end.set(0,unit.end?-5.15:-3.8,0));
      const margin=blade?2:hand?4:3;
      span=Math.max(7,(Math.abs(end.x-center.x)+margin)*h/w,Math.abs(end.y-center.y)+margin);
      center.lerp(end,.5);
    }
    // Leave a strip above the assembly for the pilot label.
    center.y+=span*.06;
    span*=1.12;
    cam.position.copy(center);
    cam.position.z+=40;
    cam.top=span*.5;cam.bottom=-cam.top;
    cam.right=cam.top*w/h;cam.left=-cam.right;
    cam.updateProjectionMatrix();
    const background=scene.background;
    scene.background=navy;
    renderer.setViewport(x,y,w,h);
    renderer.setScissor(x,y,w,h);
    renderer.setScissorTest(true);
    renderer.render(scene,cam);
    renderer.setScissorTest(false);
    renderer.setViewport(0,0,width,height);
    scene.background=background;
  };
}
