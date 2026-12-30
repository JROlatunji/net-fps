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
export function helpers(t,distance) {
  const beat=Math.floor((t*90+1e-5)/32)%4;
  const swing=beat%2 ? 2 : 1;
  const out=distance>5.6;
  const hips=[2,2,1,1], knees=[1,2,2,2], other=(beat+2)%4;
  return [swing,3-swing,3-swing,out?knees[beat]:0,out?knees[other]:0,swing,out?hips[beat]:0,out?hips[other]:0];
}
