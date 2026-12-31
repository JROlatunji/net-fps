import {IS_TOUCH} from './touch.js';

// Each thumb owns one axis until release, even if it crosses the screen.
export function kneePad(root,stick){
  if(!IS_TOUCH)return;
  const pad=document.createElement('div');
  pad.className='knee-pad';
  pad.hidden=true;
  pad.innerHTML=`<div data-axis="y"><button data-value="1">↑ Lift</button><button data-value="-1">↓ Plant</button></div>
    <div data-axis="x"><button data-value="-1">Toe ↓</button><button data-value="1">Toe ↑</button></div>`;
  root.append(pad);
  const held=new Map();
  const pending={};
  function press(axis,button){
    const value=Number(button.dataset.value);
    pending[axis]=stick.move[axis]=value;
    for(const b of button.parentElement.children)b.classList.toggle('down',b===button);
  }
  pad.onpointerdown=e=>{
    const button=e.target.closest('button');
    if(!button)return;
    e.preventDefault();
    const axis=button.parentElement.dataset.axis;
    if(held.has(axis))return;
    held.set(axis,e.pointerId);
    button.setPointerCapture(e.pointerId);
    press(axis,button);
  };
  pad.onpointermove=e=>{
    const button=document.elementFromPoint(e.clientX,e.clientY)?.closest('.knee-pad button');
    const axis=button?.parentElement.dataset.axis;
    if(axis && held.get(axis)===e.pointerId && !button.classList.contains('down'))press(axis,button);
  };
  pad.onlostpointercapture=e=>{
    for(const [axis,id] of held)if(id===e.pointerId){
      held.delete(axis);
      stick.move[axis]=0;
      pad.querySelector('[data-axis="'+axis+'"] .down')?.classList.remove('down');
    }
  };
  function clear(){
    held.clear();
    pending.x=pending.y=0;
    stick.release();
  }
  pad.onpointercancel=clear;
  addEventListener('blur',clear);
  document.addEventListener('visibilitychange',clear);
  return {
    clear,
    select(seat){
      clear();
      pad.hidden=seat!==3 && seat!==4;
      root.querySelector('.touch-move').hidden=!pad.hidden;
    },
    // Preserve quick taps that begin and end between physics ticks.
    read(){
      if(pad.hidden)return stick.move;
      const move={x:stick.move.x||pending.x||0,y:stick.move.y||pending.y||0};
      pending.x=pending.y=0;
      return move;
    }
  };
}
