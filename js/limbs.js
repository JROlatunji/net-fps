// Same order as the eight incoming suits. Upper and lower segments have
// separate players; each lower segment also operates its wrist or ankle.
export const seats = ['Right shoulder','Right elbow','Left elbow','Right knee','Left knee','Left shoulder','Right hip','Left hip'];
export const chains = [[0,1],[5,2],[6,3],[7,4]];
export const order = [6,3,7,4,0,1,5,2];
export const axis = (mask,shift=0) => ((mask >> (shift+1)) & 1) - ((mask >> shift) & 1);

// Two axes from Level 1's movement stick. Push up to swing forward, curl
// the forearm or bend the knee. Left/right tilts the hand or foot.
export function movement(seat,forward,side) {
  const sign=seat===3 || seat===4 ? -1 : 1;
  const bits=v=>v>0.2 ? 2 : v< -0.2 ? 1 : 0;
  return bits(sign*forward) | (bits(side)<<2);
}

// Vacant stations have the same limited inputs as a guest. No navigation
// forces or automatic steps on an occupied limb, even if it goes idle.
export function helpers(tick) {
  const n=Math.floor(tick/31)%4;
  const hip=[2,0,1,1], knee=[1|8,0,2,2|8];
  const other=(n+2)%4;
  return [0,0,0,knee[n],knee[other],0,hip[n],hip[other]];
}
