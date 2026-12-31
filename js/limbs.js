export const seats = ['Right arm','Sword','Shield','Right knee','Left knee','Left arm','Right hip','Left hip'];
// Pivot-to-pivot lengths in metres, shared by the shells and the solver.
export const armSpan = [3.45,3.75];
export const legSpan = [3.75,3.95];
export const shieldHeight=8.25;
export const shieldOffset=2.05;
// Aim in the arena plane. A forward diagonal splits the difference
// between a vertical guard and covering the head or feet.
export const shieldPitch=(pitch,reach)=>pitch*(reach>0 ? Math.PI/4 : 1.28);
export const standingHeight = 2.14 + legSpan[0] + legSpan[1] + 1.38;

// Arm pairs own the whole arm and its equipment. Legs split at the knee.
export const chains = [[0,1],[5,2],[6,3],[7,4]];
export const order = [6,3,7,4,0,1,5,2];
export const soloSeat=name=>seats.findIndex(s=>s.toLowerCase().replace(' ','-')===name);
export const axis = (mask,shift=0) => ((mask >> (shift+1)) & 1) - ((mask >> shift) & 1);

// Level 1 movement stick. Positive knee input bends the shin backwards.
export function movement(seat,forward,side) {
  const sign=seat===3 || seat===4 ? -1 : 1;
  const bits=v=>v>0.2 ? 2 : v< -0.2 ? 1 : 0;
  return bits(sign*forward) | (bits(side)<<2);
}

// Vacant stations have the same limited inputs as a guest. No navigation
// forces or automatic steps on an occupied limb, even if it goes idle.
export const beatTicks=81;
export function helpers(tick) {
  const n=Math.floor(tick/beatTicks)%4;
  const hip=[2,0,1,1], knee=[1|8,0,2,2|8];
  const other=(n+2)%4;
  return [0,0,0,knee[n],knee[other],0,hip[n],hip[other]];
}

// Reserve 0..15 for the original joint masks. Boss aim is a screen-space
// heading in degrees, with zero degrees pointing right.
export const aims=seat=>Number.isInteger(seat) && seat>=0 && seat<seats.length;
export const heading=degrees=>16+((Math.round(degrees)%360+360)%360);
export const radians=code=>(code-16)*Math.PI/180;
export function pilotMovement(seat,forward,side,paired=false,boss=false){
  if(boss && aims(seat))
    return Math.hypot(forward,side)<.2?0:heading(Math.atan2(forward,side)*180/Math.PI);
  if((seat===3 || seat===4) && Math.abs(side)<=.2){
    if(forward>.2)side=1;
    else if(paired && forward<-.2)side=-1;
  }
  return movement(seat,forward,side);
}

// Only fill vacant seats. The player's shin sets the rhythm of the
// opposite leg and its hip, without changing any occupied joint.
export function followKnee(inputs,occupied,seat,paired=false){
  const knee=inputs[seat];
  const bend=knee&1, extend=knee&2;
  const opposite=seat===4?3:4;
  const set=(i,v)=>{if(!(occupied & (1<<i)))inputs[i]=v;};
  set(seat+3,bend?2:extend&&!paired?1:0);
  if(!(occupied & (1<<opposite)))set(opposite+3,paired?(bend?2:0):bend?1:extend?2:0);
  set(opposite,paired?knee:bend?2:extend?9:0);
  if(paired)set(5,knee?2:0);
}

// In the boss arena each leg has two independent pointers. A vacant
// joint can help take a step, but a human owns their joint even at rest.
export function assistLegs(inputs,occupied){
  const held=i=>!!(occupied & (1<<i));
  for(const [hip,knee] of [chains[2],chains[3]]){
    // Keep the other boot supporting the body. The spare joint on the
    // pointing leg folds as it rises and straightens on the downstroke.
    if(held(hip) && !held(knee) && inputs[hip]>=16){
      const swing=Math.cos(radians(inputs[hip]));
      inputs[knee]=heading(-83-(swing>0?60:40)*swing);
    }
    if(held(knee) && !held(hip) && inputs[knee]>=16){
      const swing=Math.cos(radians(inputs[knee]));
      inputs[hip]=heading(-78+(swing>0?70:50)*Math.abs(swing));
    }
  }
}

// Give the sword room to swing below horizontal. Preserve a human
// shoulder, a bot's eye-strike pose, and the ground brace during recovery.
export function clearSword(inputs,occupied){
  if((occupied & 2) && !(occupied & 1) && inputs[1]>=16 && !inputs[0]){
    inputs[0]=heading(0);
  }
}
