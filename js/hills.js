// The renderer and the chain collider use the same one-metre cross section.
export const LIMIT=90;
const knots=[[-90,3],[-69,9],[-46,0],[-25,5],[-7,0],[6,0],[23,3.4],[41,0],[63,7],[85,1],[90,1]];
export const profile=Array.from({length:2*LIMIT+1},(_,i)=>{
  const x=i-LIMIT;
  const j=knots.findIndex(([end],n)=>n>0 && end>=x);
  const [a,h]=knots[j-1], [b,k]=knots[j];
  return h+(k-h)*(1-Math.cos(Math.PI*(x-a)/(b-a)))/2;
});
export function ground(x) {
  const u=Math.max(0,Math.min(2*LIMIT,x+LIMIT));
  const i=Math.min(Math.floor(u),2*LIMIT-1);
  return profile[i]+(u-i)*(profile[i+1]-profile[i]);
}
