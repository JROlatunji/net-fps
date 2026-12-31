import {aims,axis,seats,order} from './limbs.js';
import {IS_TOUCH} from './touch.js';

function action(i,mask){
  if(mask>=16){
    const deg=mask-16;
    if(i>=3 && i!==5 && document.body.classList.contains('boss-game')){
      if(deg>40 && deg<140)return '↑';
      return Math.abs(Math.cos(deg*Math.PI/180))>.6?(deg<90 || deg>270?'→':'←'):'Stop';
    }
    return (deg>180?deg-360:deg)+'°';
  }
  if(document.body.classList.contains('boss-game')){
    if(!mask)return 'Rest';
    if(i>=6)return mask===1?'Tuck':'Drive';
  }
  const a=axis(mask),b=axis(mask,2);
  if(i>=6)return a>0?'Forward':a<0?'Back':'Center';
  if(i===3||i===4){
    if(a<0)return 'Bend';
    if(a>0)return b<0?'Push':'Extend';
    return b>0?'Toe up':b<0?'Toe down':'Rest';
  }
  if(i===0||i===5)return a>0?'Raise':a<0?'Lower':b>0?'Curl':b<0?'Extend':'Rest';
  return a>0?'Tilt up':a<0?'Tilt down':b>0?'Reach':b<0?'Retract':'Hold';
}

export function crewDisplay(hud,room=false){
  const layer=document.createElement('section');
  layer.className='crew'+(room?' in-room':'');
  const rows=[],feet=[];
  for(const [side,roles] of [['Left',[7,4,5,2]],['Right',[6,3,0,1]]]){
    const panel=document.createElement('aside');
    panel.className='crew-panel';
    panel.innerHTML='<strong>'+side+'<em></em></strong>';
    feet.push(panel.querySelector('em'));
    for(const i of roles){
      const row=document.createElement('div');
      const label=seats[i].replace(side+' ','').replace(/^./,c=>c.toUpperCase());
      row.innerHTML='<span><i>'+(order.indexOf(i)+1)+'</i>'+label+'</span><b></b>';
      if(!room){
        row.dataset.seat=i;
        row.tabIndex=0;
        row.title='Control '+seats[i].toLowerCase();
      }
      rows[i]=row;
      panel.append(row);
    }
    layer.append(panel);
  }
  const mode=document.createElement('div');
  const legend=document.createElement('div');
  mode.className='crew-mode';
  legend.className='knee-keys';
  if(!room)layer.append(mode,legend);
  hud.append(layer);
  let last='';
  return (inputs,contacts,mine,paired,occupied=1<<mine)=>{
    const state=[...inputs??[],...contacts??[],mine,paired,occupied].join('/');
    if(last===state)return;
    last=state;
    rows.forEach((row,i)=>{
      const mask=inputs?.[i]??0;
      row.classList.toggle('pilot',i===mine);
      row.classList.toggle('active',!!mask);
      if(document.body.classList.contains('boss-game')){
        row.classList.toggle('bot-move',!!mask && !(occupied & (1<<i)));
        row.classList.toggle('teammate',i!==mine && !!(occupied & (1<<i)));
      }
      const status=row.lastElementChild;
      status.textContent=action(i,mask);
      if(aims(i) && mask>=16)status.style.setProperty('--heading',(16-mask)+'deg');
      else status.style.removeProperty('--heading');
    });
    feet.forEach((foot,i)=>{
      const planted=contacts?.[1-i];
      foot.classList.toggle('planted',!!planted);
      foot.textContent=planted?'Planted':'Air';
    });
    if(room)return;
    const leg=mine>=3 && mine!==5;
    const boss=document.body.classList.contains('boss-game');
    mode.textContent=leg && !boss?(paired?'Legs together':'Alternating legs'):seats[mine];

    if(boss){
      legend.innerHTML=leg?'<span><b>← →</b>Walk</span><span><b>↑</b>Jump on cue</span>':
        '<span><b>→</b>'+ (IS_TOUCH?'Stick':'Drag or WASD')+' · Aim '+seats[mine]+'</span>';
      return;
    }
    const key=IS_TOUCH?['↑','↓','← →']:['W','S','A D'];
    const actions=mine>=6?['Forward','Back']:
      leg?(paired?['Crouch','Push','Ankle']:['Lift','Plant','Ankle']):
      mine===0||mine===5?['Raise','Lower','Elbow']:['Tilt up','Tilt down','Reach'];
    legend.innerHTML=actions.map((s,i)=>'<span><b>'+key[i]+'</b>'+s+'</span>').join('');
  };
}
