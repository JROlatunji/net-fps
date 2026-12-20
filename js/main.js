import{$ as fo,A as gh,B as xh,C as af,D as _h,E as lf,F as cf,G as yh,H as lr,I as ti,J as co,K as Ia,L as $i,M as Pa,N as ho,O as uo,P as La,Q as hf,R as uf,S as Na,T as df,U as vh,V as ys,W as Xn,X as ei,Y as vs,Z as ni,_ as Ms,aa as ff,ba as pf,ca as Mi,d as Ea,da as mf,e as vi,ea as gf,f as jd,fa as cr,ga as bs,h as Aa,i as Qd,j as lo,k as hh,l as tf,m as uh,n as dh,o as fh,p as _s,q as ef,r as Ra,ra as xf,s as Fn,t as ph,u as nf,v as Ca,w as sf,x as rf,y as of,z as mh}from"./chunk-L53GJJAM.js";var op=0,eu=1,ap=2;var ea=1,lp=2,Wr=3,li=0,qe=1,Ee=2,Xs=0,Xr=1,qs=2,nu=3,iu=4,cp=5;var Ys=100,hp=101,up=102,dp=103,fp=104,pp=200,mp=201,gp=202,xp=203,su=204,ru=205,_p=206,yp=207,vp=208,Mp=209,bp=210,Sp=211,wp=212,Tp=213,Ep=214,hl=0,ul=1,dl=2,Cr=3,fl=4,pl=5,Ir=6,ml=7,Dl=0,Ap=1,Rp=2,ci=0,ou=1,au=2,lu=3,cu=4,hu=5,uu=6,du=7,qh="attached",Cp="detached",fu=300,$s=301,qr=302,Ul=303,Fl=304,zn=1e3,kn=1001,Pr=1002,te=1003,Ol=1004;var Ks=1005;var Ue=1006,Yr=1007;var Gn=1008;var xn=1009,pu=1010,mu=1011,$r=1012,kl=1013,jn=1014,un=1015,Tn=1016,Bl=1017,zl=1018,Zs=1020,gu=35902,xu=35899,_u=1021,yu=1022,_n=1023,Ii=1026,Hi=1027,Hl=1028,Gl=1029,as=1030,Vl=1031;var Wl=1033,na=33776,ia=33777,sa=33778,ra=33779,Xl=35840,ql=35841,Yl=35842,$l=35843,Kl=36196,Zl=37492,Jl=37496,jl=37488,Ql=37489,oa=37490,tc=37491,ec=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,hc=37817,uc=37818,dc=37819,fc=37820,pc=37821,mc=36492,gc=36494,xc=36495,_c=36283,yc=36284,aa=36285,vc=36286,la=2200,Mc=2201,Ip=2202,Is=2300,Ps=2301,ll=2302,Yh=2303,As=2400,Rs=2401,Ro=2402,bc=2500,Pp=2501,vu=0,ca=1,Kr=2,Lp=3200;var ha=0,Np=1,Gi="",_e="srgb",an="srgb-linear",Co="linear",ae="srgb";var cl=7680;var Dp=519,Up=512,Fp=513,Op=514,Mu=515,kp=516,Bp=517,bu=518,Su=519,wu=35044,ua=35048;var Tu="300 es",Bn=2e3,Lr=2001;function sg(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function rg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Nr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function zp(){let r=Nr("canvas");return r.style.display="block",r}var _f={},Dr=null;function Io(...r){let t="THREE."+r.shift();Dr?Dr("log",t,...r):console.log(t,...r)}function Hp(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function At(...r){r=Hp(r);let t="THREE."+r.shift();if(Dr)Dr("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Ft(...r){r=Hp(r);let t="THREE."+r.shift();if(Dr)Dr("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Cs(...r){let t=r.join(" ");t in _f||(_f[t]=!0,At(...r))}function Gp(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Vp={[hl]:hl,[dl]:Ir,[fl]:fl,[Cr]:pl,[ul]:ul,[Ir]:dl,[ml]:ml,[pl]:Cr},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yf=1234567,Eo=Math.PI/180,Ls=180/Math.PI;function hi(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[r&255]+Ze[r>>8&255]+Ze[r>>16&255]+Ze[r>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function qt(r,t,e){return Math.max(t,Math.min(e,r))}function Eu(r,t){return(r%t+t)%t}function og(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function ag(r,t,e){return r!==t?(e-r)/(t-r):0}function Ao(r,t,e){return(1-e)*r+e*t}function lg(r,t,e,n){return Ao(r,t,1-Math.exp(-e*n))}function cg(r,t=1){return t-Math.abs(Eu(r,t*2)-t)}function hg(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function ug(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function dg(r,t){return r+Math.floor(Math.random()*(t-r+1))}function fg(r,t){return r+Math.random()*(t-r)}function pg(r){return r*(.5-Math.random())}function mg(r){r!==void 0&&(yf=r);let t=yf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gg(r){return r*Eo}function xg(r){return r*Ls}function _g(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function yg(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Au(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function vg(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),h=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":r.set(a*u,l*h,l*d,a*c);break;case"YZY":r.set(l*d,a*u,l*h,a*c);break;case"ZXZ":r.set(l*h,l*d,a*u,a*c);break;case"XZX":r.set(a*u,l*p,l*f,a*c);break;case"YXY":r.set(l*f,a*u,l*p,a*c);break;case"ZYZ":r.set(l*p,l*f,a*u,a*c);break;default:At("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Sc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ru(r,t){if(t.constructor===Float32Array)return r;let e=Sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Cu(r,t){if(t.constructor===Float32Array)return r;let e=Sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var tn={DEG2RAD:Eo,RAD2DEG:Ls,generateUUID:hi,clamp:qt,euclideanModulo:Eu,mapLinear:og,inverseLerp:ag,lerp:Ao,damp:lg,pingpong:cg,smoothstep:hg,smootherstep:ug,randInt:dg,randFloat:fg,randFloatSpread:pg,seededRandom:mg,degToRad:gg,radToDeg:xg,isPowerOfTwo:_g,ceilPowerOfTwo:yg,floorPowerOfTwo:Au,setQuaternionFromProperEuler:vg,normalize:Cu,denormalize:Ru},It=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=s[o+0],f=s[o+1],p=s[o+2],_=s[o+3];if(h!==_||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M,l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+_*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return t[e]=a*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-a*f,t[e+2]=c*p+u*f+a*d-l*h,t[e+3]=u*p-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:At("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),h=2*(s*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mh.copy(this).projectOnVector(t),this.sub(Mh)}reflect(t){return this.sub(Mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mh=new U,vf=new Pe,kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],_=i[0],m=i[3],g=i[6],v=i[1],M=i[4],y=i[7],E=i[2],T=i[5],x=i[8];return s[0]=o*_+a*v+l*E,s[3]=o*m+a*M+l*T,s[6]=o*g+a*y+l*x,s[1]=c*_+u*v+h*E,s[4]=c*m+u*M+h*T,s[7]=c*g+u*y+h*x,s[2]=d*_+f*v+p*E,s[5]=d*m+f*M+p*T,s[8]=d*g+f*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,p=e*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=h*_,t[1]=(i*c-u*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(u*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bh.makeScale(t,e)),this}rotate(t){return Cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bh.makeRotation(-t)),this}translate(t,e){return Cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bh=new kt,Mf=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mg(){let r={enabled:!0,workingColorSpace:an,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ae&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(i.r=Rr(i.r),i.g=Rr(i.g),i.b=Rr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?Co:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[an]:{primaries:t,whitePoint:n,transfer:Co,toXYZ:Mf,fromXYZ:bf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Mf,fromXYZ:bf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}}),r}var Wt=Mg();function Ci(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Rr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var hr,gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hr===void 0&&(hr=Nr("canvas")),hr.width=t.width,hr.height=t.height;let i=hr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ci(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return At("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bg=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Sh(i[o].image)):s.push(Sh(i[o]))}else s=Sh(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Sh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?gl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(At("Texture: Unable to serialize Texture."),{})}var Sg=0,wh=new U,Fe=class r extends Zn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=kn,i=kn,s=Ue,o=Gn,a=_n,l=xn,c=r.DEFAULT_ANISOTROPY,u=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=hi(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){At(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){At(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zn:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Pr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zn:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Pr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=fu;Fe.DEFAULT_ANISOTROPY=1;var ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,E=(g+1)/2,T=(u+d)/4,x=(h+_)/4,b=(p+m)/4;return M>y&&M>E?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=T/n,s=x/n):y>E?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=T/i,s=b/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=x/s,i=b/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-p)*(m-p)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Fe({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Po=class extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=te,this.minFilter=te,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=te,this.minFilter=te,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Nt=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,o,a,l,c,u,h,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,h,d,f,p,_,m)}set(t,e,n,i,s,o,a,l,c,u,h,d,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ur.setFromMatrixColumn(t,0).length(),s=1/ur.setFromMatrixColumn(t,1).length(),o=1/ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=o*u,f=o*h,p=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,_=c*h;e[0]=d+_*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,_=c*h;e[0]=d-_*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,p=a*u,_=a*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=_-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-_*h}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=o*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wg,t,Tg)}lookAt(t,e,n){let i=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ki.crossVectors(n,bn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ki.crossVectors(n,bn)),Ki.normalize(),Da.crossVectors(bn,Ki),i[0]=Ki.x,i[4]=Da.x,i[8]=bn.x,i[1]=Ki.y,i[5]=Da.y,i[9]=bn.y,i[2]=Ki.z,i[6]=Da.z,i[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],E=n[15],T=i[0],x=i[4],b=i[8],I=i[12],R=i[1],P=i[5],D=i[9],k=i[13],C=i[2],O=i[6],G=i[10],V=i[14],tt=i[3],q=i[7],Q=i[11],Z=i[15];return s[0]=o*T+a*R+l*C+c*tt,s[4]=o*x+a*P+l*O+c*q,s[8]=o*b+a*D+l*G+c*Q,s[12]=o*I+a*k+l*V+c*Z,s[1]=u*T+h*R+d*C+f*tt,s[5]=u*x+h*P+d*O+f*q,s[9]=u*b+h*D+d*G+f*Q,s[13]=u*I+h*k+d*V+f*Z,s[2]=p*T+_*R+m*C+g*tt,s[6]=p*x+_*P+m*O+g*q,s[10]=p*b+_*D+m*G+g*Q,s[14]=p*I+_*k+m*V+g*Z,s[3]=v*T+M*R+y*C+E*tt,s[7]=v*x+M*P+y*O+E*q,s[11]=v*b+M*D+y*G+E*Q,s[15]=v*I+M*k+y*V+E*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=l*f-c*d,M=a*f-c*h,y=a*d-l*h,E=o*f-c*u,T=o*d-l*u,x=o*h-a*u;return e*(_*v-m*M+g*y)-n*(p*v-m*E+g*T)+i*(p*M-_*E+g*x)-s*(p*y-_*T+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*a-n*o,M=e*l-i*o,y=e*c-s*o,E=n*l-i*a,T=n*c-s*a,x=i*c-s*l,b=u*_-h*p,I=u*m-d*p,R=u*g-f*p,P=h*m-d*_,D=h*g-f*_,k=d*g-f*m,C=v*k-M*D+y*P+E*R-T*I+x*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/C;return t[0]=(a*k-l*D+c*P)*O,t[1]=(i*D-n*k-s*P)*O,t[2]=(_*x-m*T+g*E)*O,t[3]=(d*T-h*x-f*E)*O,t[4]=(l*R-o*k-c*I)*O,t[5]=(e*k-i*R+s*I)*O,t[6]=(m*y-p*x-g*M)*O,t[7]=(u*x-d*y+f*M)*O,t[8]=(o*D-a*R+c*b)*O,t[9]=(n*R-e*D-s*b)*O,t[10]=(p*T-_*y+g*v)*O,t[11]=(h*y-u*T-f*v)*O,t[12]=(a*I-o*P-l*b)*O,t[13]=(e*P-n*I+i*b)*O,t[14]=(_*M-p*E-m*v)*O,t[15]=(u*E-h*M+d*v)*O,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,p=s*h,_=o*u,m=o*h,g=a*h,v=l*c,M=l*u,y=l*h,E=n.x,T=n.y,x=n.z;return i[0]=(1-(_+g))*E,i[1]=(f+y)*E,i[2]=(p-M)*E,i[3]=0,i[4]=(f-y)*T,i[5]=(1-(d+g))*T,i[6]=(m+v)*T,i[7]=0,i[8]=(p+M)*x,i[9]=(m-v)*x,i[10]=(1-(d+_))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=ur.set(i[0],i[1],i[2]).length(),a=ur.set(i[4],i[5],i[6]).length(),l=ur.set(i[8],i[9],i[10]).length();s<0&&(o=-o),qn.copy(this);let c=1/o,u=1/a,h=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,e.setFromRotationMatrix(qn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=Bn,l=!1){let c=this.elements,u=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,_;if(l)p=s/(o-s),_=o*s/(o-s);else if(a===Bn)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Lr)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Bn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,_;if(l)p=1/(o-s),_=o/(o-s);else if(a===Bn)p=-2/(o-s),_=-(o+s)/(o-s);else if(a===Lr)p=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ur=new U,qn=new Nt,wg=new U(0,0,0),Tg=new U(1,1,1),Ki=new U,Da=new U,bn=new U,Sf=new Nt,wf=new Pe,je=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:At("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wf.setFromEuler(this),this.setFromQuaternion(wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};je.DEFAULT_ORDER="XYZ";var Lo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Eg=0,Tf=new U,dr=new Pe,bi=new Nt,Ua=new U,po=new U,Ag=new U,Rg=new Pe,Ef=new U(1,0,0),Af=new U(0,1,0),Rf=new U(0,0,1),Cf={type:"added"},Cg={type:"removed"},fr={type:"childadded",child:null},Th={type:"childremoved",child:null},me=class r extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new U,e=new je,n=new Pe,i=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Nt},normalMatrix:{value:new kt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(Ef,t)}rotateY(t){return this.rotateOnAxis(Af,t)}rotateZ(t){return this.rotateOnAxis(Rf,t)}translateOnAxis(t,e){return Tf.copy(t).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ef,t)}translateY(t){return this.translateOnAxis(Af,t)}translateZ(t){return this.translateOnAxis(Rf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ua.copy(t):Ua.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(po,Ua,this.up):bi.lookAt(Ua,po,this.up),this.quaternion.setFromRotationMatrix(bi),i&&(bi.extractRotation(i.matrixWorld),dr.setFromRotationMatrix(bi),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cf),fr.child=t,this.dispatchEvent(fr),fr.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cg),Th.child=t,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cf),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,t,Ag),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,Rg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};me.DEFAULT_UP=new U(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Te=class extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ig={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ig)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function Eh(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Wt.workingColorSpace){if(t=Eu(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Eh(o,s,t+1/3),this.g=Eh(o,s,t),this.b=Eh(o,s,t-1/3)}return Wt.colorSpaceToWorking(this,i),this}setStyle(t,e=_e){function n(s){s!==void 0&&parseFloat(s)<1&&At("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:At("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);At("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let n=Wp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):At("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return Wt.workingToColorSpace(Je.copy(this),t),Math.round(qt(Je.r*255,0,255))*65536+Math.round(qt(Je.g*255,0,255))*256+Math.round(qt(Je.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(Je.copy(this),e);let n=Je.r,i=Je.g,s=Je.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=_e){Wt.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,i=Je.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(Fa);let n=Ao(Zi.h,Fa.h,e),i=Ao(Zi.s,Fa.s,e),s=Ao(Zi.l,Fa.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new dt;dt.NAMES=Wp;var No=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new dt(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ns=class extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new je,this.environmentIntensity=1,this.environmentRotation=new je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yn=new U,Si=new U,Ah=new U,wi=new U,pr=new U,mr=new U,If=new U,Rh=new U,Ch=new U,Ih=new U,Ph=new ue,Lh=new ue,Nh=new ue,Ri=class r{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Yn.subVectors(t,e),i.cross(Yn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Yn.subVectors(i,e),Si.subVectors(n,e),Ah.subVectors(t,e);let o=Yn.dot(Yn),a=Yn.dot(Si),l=Yn.dot(Ah),c=Si.dot(Si),u=Si.dot(Ah),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Ph.setScalar(0),Lh.setScalar(0),Nh.setScalar(0),Ph.fromBufferAttribute(t,e),Lh.fromBufferAttribute(t,n),Nh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ph,s.x),o.addScaledVector(Lh,s.y),o.addScaledVector(Nh,s.z),o}static isFrontFacing(t,e,n,i){return Yn.subVectors(n,e),Si.subVectors(t,e),Yn.cross(Si).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Yn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;pr.subVectors(i,n),mr.subVectors(s,n),Rh.subVectors(t,n);let l=pr.dot(Rh),c=mr.dot(Rh);if(l<=0&&c<=0)return e.copy(n);Ch.subVectors(t,i);let u=pr.dot(Ch),h=mr.dot(Ch);if(u>=0&&h<=u)return e.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(pr,o);Ih.subVectors(t,s);let f=pr.dot(Ih),p=mr.dot(Ih);if(p>=0&&f<=p)return e.copy(s);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(mr,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return If.subVectors(s,i),a=(h-u)/(h-u+(f-p)),e.copy(i).addScaledVector(If,a);let g=1/(m+_+d);return o=_*g,a=d*g,e.copy(n).addScaledVector(pr,o).addScaledVector(mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(s,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(t.matrixWorld),this.union(Oa)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),ka.subVectors(this.max,mo),gr.subVectors(t.a,mo),xr.subVectors(t.b,mo),_r.subVectors(t.c,mo),Ji.subVectors(xr,gr),ji.subVectors(_r,xr),Ss.subVectors(gr,_r);let e=[0,-Ji.z,Ji.y,0,-ji.z,ji.y,0,-Ss.z,Ss.y,Ji.z,0,-Ji.x,ji.z,0,-ji.x,Ss.z,0,-Ss.x,-Ji.y,Ji.x,0,-ji.y,ji.x,0,-Ss.y,Ss.x,0];return!Dh(e,gr,xr,_r,ka)||(e=[1,0,0,0,1,0,0,0,1],!Dh(e,gr,xr,_r,ka))?!1:(Ba.crossVectors(Ji,ji),e=[Ba.x,Ba.y,Ba.z],Dh(e,gr,xr,_r,ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new U,new U,new U,new U,new U,new U,new U,new U],$n=new U,Oa=new cn,gr=new U,xr=new U,_r=new U,Ji=new U,ji=new U,Ss=new U,mo=new U,ka=new U,Ba=new U,ws=new U;function Dh(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ws.fromArray(r,s);let a=i.x*Math.abs(ws.x)+i.y*Math.abs(ws.y)+i.z*Math.abs(ws.z),l=t.dot(ws),c=e.dot(ws),u=n.dot(ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ce=new U,za=new It,Pg=0,Le=class extends Zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wu,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=t!==void 0?Sc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ru(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cu(t,this.array)}};var Do=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Uo=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ot=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lg=new cn,go=new U,Uh=new U,pn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lg.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(go,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(Uh)),this.expandByPoint(go.copy(t.center).sub(Uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ng=0,On=new Nt,Fh=new me,yr=new U,Sn=new cn,xo=new cn,Ge=new U,le=class r extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sg(t)?Uo:Do)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Fh.lookAt(t),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&At("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(Sn.min,xo.min),Sn.expandByPoint(Ge),Ge.addVectors(Sn.max,xo.max),Sn.expandByPoint(Ge)):(Sn.expandByPoint(xo.min),Sn.expandByPoint(xo.max))}Sn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ge.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ge.fromBufferAttribute(a,c),l&&(yr.fromBufferAttribute(t,c),Ge.add(yr)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new U,l[I]=new U;let u=new U,h=new U,d=new U,f=new It,p=new It,_=new It,m=new U,g=new U;function v(I,R,P){c[I]=c[R]=c[P]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,P),f.fromBufferAttribute(s,I),p.fromBufferAttribute(s,R),_.fromBufferAttribute(s,P),h.sub(u),d.sub(u),p.sub(f),_.sub(f);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(D),a[I].add(m),a[R].add(m),a[P].add(m),l[I].add(g),l[R].add(g),l[P].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,R=M.length;I<R;++I){let P=M[I],D=P.start,k=P.count;for(let C=D,O=D+k;C<O;C+=3)v(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new U,E=new U,T=new U,x=new U;function b(I){T.fromBufferAttribute(i,I),x.copy(T);let R=a[I];y.copy(R),y.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(x,R);let D=E.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,R=n.count;I<R;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new U,s=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new Le(d,u,h)}if(this.index===null)return At("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ds=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wu,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pf(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=hi()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var on=new U,es=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Sc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Io("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Io("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ru(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cu(t,this.data.array)}},Oh=new U,Dg=new U,Ug=new kt,Kn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Oh.subVectors(n,e).cross(Dg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Oh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ug.getNormalMatrix(t),i=this.coplanarPoint(Oh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fg=0,Qe=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Xr,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=su,this.blendDst=ru,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){At(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){At(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Or=class extends Qe{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vr,_o=new U,Mr=new U,br=new U,Sr=new It,yo=new It,Xp=new Nt,Ha=new U,vo=new U,Ga=new U,Lf=new It,kh=new It,Nf=new It,Fo=class extends me{constructor(t=new Or){if(super(),this.isSprite=!0,this.type="Sprite",vr===void 0){vr=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ds(e,5);vr.setIndex([0,1,2,0,2,3]),vr.setAttribute("position",new es(n,3,0,!1)),vr.setAttribute("uv",new es(n,2,3,!1))}this.geometry=vr,this.material=t,this.center=new It(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mr.setFromMatrixScale(this.matrixWorld),Xp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),br.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mr.multiplyScalar(-br.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;Va(Ha.set(-.5,-.5,0),br,o,Mr,i,s),Va(vo.set(.5,-.5,0),br,o,Mr,i,s),Va(Ga.set(.5,.5,0),br,o,Mr,i,s),Lf.set(0,0),kh.set(1,0),Nf.set(1,1);let a=t.ray.intersectTriangle(Ha,vo,Ga,!1,_o);if(a===null&&(Va(vo.set(-.5,.5,0),br,o,Mr,i,s),kh.set(0,1),a=t.ray.intersectTriangle(Ha,Ga,vo,!1,_o),a===null))return;let l=t.ray.origin.distanceTo(_o);l<t.near||l>t.far||e.push({distance:l,point:_o.clone(),uv:Ri.getInterpolation(_o,Ha,vo,Ga,Lf,kh,Nf,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Va(r,t,e,n,i,s){Sr.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(yo.x=s*Sr.x-i*Sr.y,yo.y=i*Sr.x+s*Sr.y):yo.copy(Sr),r.copy(t),r.x+=yo.x,r.y+=yo.y,r.applyMatrix4(Xp)}var Ei=new U,Bh=new U,Wa=new U,Xa=new U,Us=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Bh.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Xa.copy(this.origin).sub(Bh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Wa),a=Xa.dot(this.direction),l=-Xa.dot(Wa),c=Xa.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=s*u,h>=0)if(d>=-p)if(d<=p){let _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Bh).addScaledVector(Wa,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),i=Ei.dot(Ei)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,M=n.z-o.z,y=Math.abs(l),E=Math.abs(c),T=Math.abs(u),x,b,I,R,P,D,k,C,O,G,V,tt;if(y>=E&&y>=T?(I=l,D=h,O=p,tt=g,l>=0?(x=c,b=u,R=d,P=f,k=_,C=m,G=v,V=M):(x=u,b=c,R=f,P=d,k=m,C=_,G=M,V=v)):E>=T?(I=c,D=d,O=_,tt=v,c>=0?(x=u,b=l,R=f,P=h,k=m,C=p,G=M,V=g):(x=l,b=u,R=h,P=f,k=p,C=m,G=g,V=M)):(I=u,D=f,O=m,tt=M,u>=0?(x=l,b=c,R=h,P=d,k=p,C=_,G=g,V=v):(x=c,b=l,R=d,P=h,k=_,C=p,G=v,V=g)),I===0)return null;let q=x/I,Q=b/I,Z=1/I,mt=R-q*D,Tt=P-Q*D,X=k-q*O,it=C-Q*O,vt=G-q*tt,Pt=V-Q*tt,pt=vt*it-Pt*X,bt=mt*Pt-Tt*vt,Ae=X*Tt-it*mt;if(i){if(pt<0||bt<0||Ae<0)return null}else if((pt<0||bt<0||Ae<0)&&(pt>0||bt>0||Ae>0))return null;let Ut=pt+bt+Ae;if(Ut===0)return null;let ce=Z*(pt*D+bt*O+Ae*tt);return(Ut>0?ce<0:ce>0)?null:this.at(ce/Ut,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class extends Qe{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Df=new Nt,Ts=new Us,qa=new pn,Uf=new U,Ya=new U,$a=new U,Ka=new U,zh=new U,Za=new U,Ff=new U,Ja=new U,Ct=class extends me{constructor(t=new le,e=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Za.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(zh.fromBufferAttribute(h,t),o?Za.addScaledVector(zh,u):Za.addScaledVector(zh.sub(e),u))}e.add(Za)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(s),Ts.copy(t.ray).recast(t.near),!(qa.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(qa,Uf)===null||Ts.origin.distanceToSquared(Uf)>(t.far-t.near)**2))&&(Df.copy(s).invert(),Ts.copy(t.ray).applyMatrix4(Df),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,E=M;y<E;y+=3){let T=a.getX(y),x=a.getX(y+1),b=a.getX(y+2);i=ja(this,g,t,n,c,u,h,T,x,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);i=ja(this,o,t,n,c,u,h,v,M,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,E=M;y<E;y+=3){let T=y,x=y+1,b=y+2;i=ja(this,g,t,n,c,u,h,T,x,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=m,M=m+1,y=m+2;i=ja(this,o,t,n,c,u,h,v,M,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Og(r,t,e,n,i,s,o,a){let l;if(t.side===qe?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===li,a),l===null)return null;Ja.copy(a),Ja.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Ja);return c<e.near||c>e.far?null:{distance:c,point:Ja.clone(),object:r}}function ja(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Ya),r.getVertexPosition(l,$a),r.getVertexPosition(c,Ka);let u=Og(r,t,e,n,Ya,$a,Ka,Ff);if(u){let h=new U;Ri.getBarycoord(Ff,Ya,$a,Ka,h),i&&(u.uv=Ri.getInterpolatedAttribute(i,a,l,c,h,new It)),s&&(u.uv1=Ri.getInterpolatedAttribute(s,a,l,c,h,new It)),o&&(u.normal=Ri.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};Ri.getNormal(Ya,$a,Ka,d.normal),u.face=d,u.barycoord=h}return u}var Mo=new ue,Of=new ue,kf=new ue,kg=new ue,Bf=new Nt,Qa=new U,Hh=new pn,zf=new Nt,Gh=new Us,Oo=class extends Ct{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new Nt,this.bindMatrixInverse=new Nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new cn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qa),this.boundingBox.expandByPoint(Qa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qa),this.boundingSphere.expandByPoint(Qa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hh.copy(this.boundingSphere),Hh.applyMatrix4(i),t.ray.intersectsSphere(Hh)!==!1&&(zf.copy(i).invert(),Gh.copy(t.ray).applyMatrix4(zf),!(this.boundingBox!==null&&Gh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Gh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ue,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():At("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Of.fromBufferAttribute(i.attributes.skinIndex,t),kf.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Mo.copy(e),e.set(0,0,0,0)):(Mo.set(e.x,e.y,e.z,1),e.set(0,0,0)),Mo.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=kf.getComponent(s);if(o!==0){let a=Of.getComponent(s);Bf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(kg.copy(Mo).applyMatrix4(Bf),o)}}return e.isVector4&&(e.w=Mo.w),e.applyMatrix4(this.bindMatrixInverse)}},kr=class extends me{constructor(){super(),this.isBone=!0,this.type="Bone"}},ns=class extends Fe{constructor(t=null,e=1,n=1,i,s,o,a,l,c=te,u=te,h,d){super(null,o,a,l,c,u,i,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hf=new Nt,Bg=new Nt,ko=class r{constructor(t=[],e=[]){this.uuid=hi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){At("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Nt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Nt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:Bg;Hf.multiplyMatrices(a,e[s]),Hf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ns(e,t,t,_n,un);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(At("Skeleton: No bone found with UUID:",s),o=new kr),this.bones.push(o),this.boneInverses.push(new Nt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Pi=class extends Le{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wr=new Nt,Gf=new Nt,tl=[],Vf=new cn,zg=new Nt,bo=new Ct,So=new pn,mn=class extends Ct{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,zg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),Vf.copy(t.boundingBox).applyMatrix4(wr),this.boundingBox.union(Vf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),So.copy(t.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(So)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),t.ray.intersectsSphere(So)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,wr),Gf.multiplyMatrices(n,wr),bo.matrixWorld=Gf,bo.raycast(t,tl);for(let o=0,a=tl.length;o<a;o++){let l=tl[o];l.instanceId=s,l.object=this,e.push(l)}tl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ns(new Float32Array(i*this.count),i,this.count,Hl,un));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Es=new pn,Hg=new It(.5,.5),el=new U,is=class{constructor(t=new Kn,e=new Kn,n=new Kn,i=new Kn,s=new Kn,o=new Kn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],p=s[8],_=s[9],m=s[10],g=s[11],v=s[12],M=s[13],y=s[14],E=s[15];if(i[0].setComponents(c-o,f-u,g-p,E-v).normalize(),i[1].setComponents(c+o,f+u,g+p,E+v).normalize(),i[2].setComponents(c+a,f+h,g+_,E+M).normalize(),i[3].setComponents(c-a,f-h,g-_,E-M).normalize(),n)i[4].setComponents(l,d,m,y).normalize(),i[5].setComponents(c-l,f-d,g-m,E-y).normalize();else if(i[4].setComponents(c-l,f-d,g-m,E-y).normalize(),e===Bn)i[5].setComponents(c+l,f+d,g+m,E+y).normalize();else if(e===Lr)i[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=Hg.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(el.x=i.normal.x>0?t.max.x:t.min.x,el.y=i.normal.y>0?t.max.y:t.min.y,el.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(el)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wf=new Nt,yl=class r{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];Wf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new is),n[i].setFromProjectionMatrix(Wf,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new is),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var ss=class extends Qe{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},vl=new U,Ml=new U,Xf=new Nt,wo=new Us,nl=new pn,Vh=new U,qf=new U,Li=class extends me{constructor(t=new le,e=new ss){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)vl.fromBufferAttribute(e,i-1),Ml.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=vl.distanceTo(Ml);t.setAttribute("lineDistance",new Ot(n,1))}else At("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(i),nl.radius+=s,t.ray.intersectsSphere(nl)===!1)return;Xf.copy(i).invert(),wo.copy(t.ray).applyMatrix4(Xf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=u.getX(_),v=u.getX(_+1),M=il(this,t,wo,l,g,v,_);M&&e.push(M)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(f),g=il(this,t,wo,l,_,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=il(this,t,wo,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=il(this,t,wo,l,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function il(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if(vl.fromBufferAttribute(a,i),Ml.fromBufferAttribute(a,s),e.distanceSqToSegment(vl,Ml,Vh,qf)>n)return;Vh.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Vh);if(!(c<t.near||c>t.far))return{distance:c,point:qf.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Yf=new U,$f=new U,Bo=class extends Li{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Yf.fromBufferAttribute(e,i),$f.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yf.distanceTo($f);t.setAttribute("lineDistance",new Ot(n,1))}else At("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zo=class extends Li{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Br=class extends Qe{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kf=new Nt,$h=new Us,sl=new pn,rl=new U,Ho=class extends me{constructor(t=new le,e=new Br){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(i),sl.radius+=s,t.ray.intersectsSphere(sl)===!1)return;Kf.copy(i).invert(),$h.copy(t.ray).applyMatrix4(Kf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);rl.fromBufferAttribute(h,m),Zf(rl,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,_=f;p<_;p++)rl.fromBufferAttribute(h,p),Zf(rl,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Zf(r,t,e,n,i,s,o){let a=$h.distanceSqToPoint(r);if(a<e){let l=new U;$h.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Go=class extends Fe{constructor(t=[],e=$s,n,i,s,o,a,l,c,u){super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jn=class extends Fe{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends Fe{constructor(t,e,n=jn,i,s,o,a=te,l=te,c,u=Ii,h=1){if(u!==Ii&&u!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vo=class extends Ni{constructor(t,e=jn,n=$s,i,s,o=te,a=te,l,c=Ii){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,i,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wo=class extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ne=class r extends le{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(h,2));function p(_,m,g,v,M,y,E,T,x,b,I){let R=y/x,P=E/b,D=y/2,k=E/2,C=T/2,O=x+1,G=b+1,V=0,tt=0,q=new U;for(let Q=0;Q<G;Q++){let Z=Q*P-k;for(let mt=0;mt<O;mt++){let Tt=mt*R-D;q[_]=Tt*v,q[m]=Z*M,q[g]=C,c.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[g]=T>0?1:-1,u.push(q.x,q.y,q.z),h.push(mt/x),h.push(1-Q/b),V+=1}}for(let Q=0;Q<b;Q++)for(let Z=0;Z<x;Z++){let mt=d+Z+O*Q,Tt=d+Z+O*(Q+1),X=d+(Z+1)+O*(Q+1),it=d+(Z+1)+O*Q;l.push(mt,Tt,it),l.push(Tt,X,it),tt+=6}a.addGroup(f,tt,I),f+=tt,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fs=class r extends le{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new U,u=new It;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yt=class r extends le{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],d=[],f=[],p=0,_=[],m=n/2,g=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function v(){let y=new U,E=new U,T=0,x=(e-t)/n;for(let b=0;b<=s;b++){let I=[],R=b/s,P=R*(e-t)+t;for(let D=0;D<=i;D++){let k=D/i,C=k*l+a,O=Math.sin(C),G=Math.cos(C);E.x=P*O,E.y=-R*n+m,E.z=P*G,h.push(E.x,E.y,E.z),y.set(O,x,G).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-R),I.push(p++)}_.push(I)}for(let b=0;b<i;b++)for(let I=0;I<s;I++){let R=_[I][b],P=_[I+1][b],D=_[I+1][b+1],k=_[I][b+1];(t>0||I!==0)&&(u.push(R,P,k),T+=3),(e>0||I!==s-1)&&(u.push(P,D,k),T+=3)}c.addGroup(g,T,0),g+=T}function M(y){let E=p,T=new It,x=new U,b=0,I=y===!0?t:e,R=y===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let P=p;for(let D=0;D<=i;D++){let C=D/i*l+a,O=Math.cos(C),G=Math.sin(C);x.x=I*G,x.y=m*R,x.z=I*O,h.push(x.x,x.y,x.z),d.push(0,R,0),T.x=O*.5+.5,T.y=G*.5*R+.5,f.push(T.x,T.y),p++}for(let D=0;D<i;D++){let k=E+D,C=P+D;y===!0?u.push(C,C+1,k):u.push(C+1,C,k),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xo=class r extends Yt{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qo=class r extends le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(s.slice(),3)),this.setAttribute("uv",new Ot(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new U,y=new U,E=new U;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],y),f(e[T+2],E),l(M,y,E,v)}function l(v,M,y,E){let T=E+1,x=[];for(let b=0;b<=T;b++){x[b]=[];let I=v.clone().lerp(y,b/T),R=M.clone().lerp(y,b/T),P=T-b;for(let D=0;D<=P;D++)D===0&&b===T?x[b][D]=I:x[b][D]=I.clone().lerp(R,D/P)}for(let b=0;b<T;b++)for(let I=0;I<2*(T-b)-1;I++){let R=Math.floor(I/2);I%2===0?(d(x[b][R+1]),d(x[b+1][R]),d(x[b][R])):(d(x[b][R+1]),d(x[b+1][R+1]),d(x[b+1][R]))}}function c(v){let M=new U;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(v),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function u(){let v=new U;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];let y=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;o.push(y,1-E)}p(),h()}function h(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],E=o[v+4],T=Math.max(M,y,E),x=Math.min(M,y,E);T>.9&&x<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let v=new U,M=new U,y=new U,E=new U,T=new It,x=new It,b=new It;for(let I=0,R=0;I<s.length;I+=9,R+=6){v.set(s[I+0],s[I+1],s[I+2]),M.set(s[I+3],s[I+4],s[I+5]),y.set(s[I+6],s[I+7],s[I+8]),T.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),E.copy(v).add(M).add(y).divideScalar(3);let P=m(E);_(T,R+0,v,P),_(x,R+2,M,P),_(b,R+4,y,P)}}function _(v,M,y,E){E<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var Di=class r extends qo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Ui=class r extends qo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},wn=class r extends le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=t/a,d=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let v=g*d-o;for(let M=0;M<c;M++){let y=M*h-s;p.push(y,-v,0),_.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let M=v+c*g,y=v+c*(g+1),E=v+1+c*(g+1),T=v+1+c*g;f.push(M,y,T),f.push(y,E,T)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(_,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},rs=class r extends le{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/i,f=new U,p=new It;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let g=s+m/n*o;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}h+=d}for(let _=0;_<i;_++){let m=_*(n+1);for(let g=0;g<n;g++){let v=g+m,M=v,y=v+n+1,E=v+n+2,T=v+1;a.push(M,y,T),a.push(y,E,T)}}this.setIndex(a),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var zr=class r extends le{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new U,d=new U,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=o+M*a,E=t*Math.cos(y),T=Math.sqrt(t*t-E*E),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let I=b/e,R=i+I*s;h.x=-T*Math.cos(R),h.y=E,h.z=T*Math.sin(R),p.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(I+x,1-M),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=u[g][v+1],y=u[g][v],E=u[g+1][v],T=u[g+1][v+1];(g!==0||o>0)&&f.push(M,y,T),(g!==n-1||l<Math.PI)&&f.push(y,E,T)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(_,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yo=class r extends le{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],h=[],d=new U,f=new U,p=new U;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=i;g++){let v=g/i*s;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=i;m++){let g=(i+1)*_+m-1,v=(i+1)*(_-1)+m-1,M=(i+1)*(_-1)+m,y=(i+1)*_+m;l.push(g,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Js(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(Jf(i))i.isRenderTargetTexture?(At("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Jf(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function en(r){let t={};for(let e=0;e<r.length;e++){let n=Js(r[e]);for(let i in n)t[i]=n[i]}return t}function Jf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Gg(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Iu(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var qp={clone:Js,merge:en},Vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends Qe{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vg,this.fragmentShader=Wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=Gg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new dt().setHex(i.value);break;case"v2":this.uniforms[n].value=new It().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ue().fromArray(i.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Nt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bl=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Os=class extends Qe{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},hn=class extends Os{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ks=class extends Qe{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=Dl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sl=class extends Qe{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends Qe{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ts(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function To(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Xg(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function jf(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function qg(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var ri=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends ri{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:As,endingEnd:As}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rs:s=t,a=2*e-n;break;case Ro:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rs:o=t,l=2*n-e;break;case Ro:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let E=0;E!==a;++E)s[E]=g*o[u+E]+v*o[c+E]+M*o[l+E]+y*o[h+E];return s}},$o=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},El=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Al=class extends ri{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(i-e),_=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*_+o[l+m]*p;return s}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*d+p*2,v=h[g],M=h[g+1],y=t*d+p*2,E=u[y],T=u[y+1],x=$g(n,e,v,E,i);s[p]=Yp(x,_,M,T,m)}return s}};function Yp(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function Yg(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function $g(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=Yp(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=Yg(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var gn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ts(e,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ts(t.times,Array),values:ts(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),To(t.settings)&&(n.settings={inTangents:ts(t.settings.inTangents,Array),outTangents:ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Is:e=this.InterpolantFactoryMethodDiscrete;break;case Ps:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break;case Yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return At("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Ps;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return Yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;To(this.settings)&&(Qf(this.settings.inTangents,t),Qf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;To(this.settings)&&(tp(this.settings.inTangents,t),tp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ft("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&rg(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ll,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let _=e[h+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,To(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Qf(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function tp(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Ps;var Fi=class extends gn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Is;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends gn{constructor(t,e,n,i){super(t,e,n,i)}};Ko.prototype.ValueTypeName="color";var Oi=class extends gn{constructor(t,e,n,i){super(t,e,n,i)}};Oi.prototype.ValueTypeName="number";var Rl=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)Pe.slerpFlat(s,0,o,c-a,o,c,l);return s}},ki=class extends gn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};ki.prototype.ValueTypeName="quaternion";ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends gn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Is;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends gn{constructor(t,e,n,i){super(t,e,n,i)}};os.prototype.ValueTypeName="vector";var Bs=class{constructor(t="",e=-1,n=[],i=bc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Zg(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(gn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=Xg(l);l=jf(l,1,u),c=jf(c,1,u),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Oi(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Kg(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Oi;case"vector":case"vector2":case"vector3":case"vector4":return os;case"color":return Ko;case"quaternion":return ki;case"bool":case"boolean":return Fi;case"string":return Bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Zg(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Kg(r.type);if(r.times===void 0){let n=[],i=[];qg(r.keys,n,i,"value"),r.times=n,r.values=i}let e;return t.parse!==void 0?e=t.parse(r):e=new t(r.name,r.times,r.values,r.interpolation),To(r.settings)&&(e.settings={inTangents:ts(r.settings.inTangents,Float32Array),outTangents:ts(r.settings.outTangents,Float32Array)}),e}var si={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(ep(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!ep(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function ep(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Cl=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$p=new Cl,oi=class{constructor(t){this.manager=t!==void 0?t:$p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ai={},Kh=class extends Error{constructor(t,e){super(t),this.response=e}},Hr=class extends oi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=si.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(Ai[t]!==void 0){Ai[t].push({onLoad:e,onProgress:n,onError:i});return}Ai[t]=[],Ai[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&At("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ai[t],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,_=0,m=new ReadableStream({start(g){v();function v(){h.read().then(({done:M,value:y})=>{if(M)g.close();else{_+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let T=0,x=u.length;T<x;T++){let b=u[T];b.onProgress&&b.onProgress(E)}g.enqueue(y),v()}},M=>{g.error(M)})}}});return new Response(m)}else throw new Kh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{si.add(`file:${t}`,c);let u=Ai[t];delete Ai[t];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Ai[t];if(u===void 0)throw this.manager.itemError(t),c;delete Ai[t];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Tr=new WeakMap,Il=class extends oi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=si.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let h=Tr.get(o);h===void 0&&(h=[],Tr.set(o,h)),h.push({onLoad:e,onError:i})}return o}let a=Nr("img");function l(){u(),e&&e(this);let h=Tr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Tr.delete(this),s.manager.itemEnd(t)}function c(h){u(),i&&i(h),si.remove(`image:${t}`);let d=Tr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Tr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),si.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Zo=class extends oi{constructor(t){super(t)}load(t,e,n,i){let s=new Fe,o=new Il(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},zs=class extends me{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Jo=class extends zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wh=new Nt,np=new U,ip=new U,Gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;np.setFromMatrixPosition(t.matrixWorld),e.position.copy(np),ip.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ip),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wh,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===Lr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ol=new U,al=new Pe,ii=new U,Hs=class extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ol,al,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ol,al,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qi=new U,sp=new It,rp=new It,Ie=class extends Hs{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,sp,rp),e.subVectors(rp,sp)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Eo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zh=class extends Gr{constructor(){super(new Ie(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ls*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},jo=class extends zs{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Zh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Jh=class extends Gr{constructor(){super(new Ie(90,1,.5,500)),this.isPointLightShadow=!0}},ai=class extends zs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Gs=class extends Hs{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jh=class extends Gr{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new jh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zi=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Xh=new WeakMap,Qo=class extends oi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&At("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&At("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=si.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{Xh.has(o)===!0?(i&&i(Xh.get(o)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(c),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return si.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Xh.set(l,c),si.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});si.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Er=-90,Ar=1,Vr=class extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ie(Er,Ar,t,e);i.layers=this.layers,this.add(i);let s=new Ie(Er,Ar,t,e);s.layers=this.layers,this.add(s);let o=new Ie(Er,Ar,t,e);o.layers=this.layers,this.add(o);let a=new Ie(Er,Ar,t,e);a.layers=this.layers,this.add(a);let l=new Ie(Er,Ar,t,e);l.layers=this.layers,this.add(l);let c=new Ie(Er,Ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Pl=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ll=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,o;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,s=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-s,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,o=i;s!==o;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){Pe.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){let o=this._workIndex*s;Pe.multiplyQuaternionsFlat(t,o,t,e,t,n),Pe.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,s){for(let o=0;o!==s;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},Pu="\\[\\]\\.:\\/",Jg=new RegExp("["+Pu+"]","g"),Lu="[^"+Pu+"]",jg="[^"+Pu.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",Lu),tx=/(WCOD+)?/.source.replace("WCOD",jg),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),ix=new RegExp("^"+Qg+tx+ex+nx+"$"),sx=["material","materials","bones","map"],Qh=class{constructor(t,e,n){let i=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jg,"")}static parseTrackName(t){let e=ix.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);sx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){At("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=Qh;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let s=e.tracks,o=s.length,a=new Array(o),l={endingStart:As,endingEnd:As};for(let c=0;c!==o;++c){let u=s[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Mc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,s=t._clip.duration,o=s/i,a=i/s;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let s=this._startTime;if(s!==null){let l=(t-s)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Pp:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case bc:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,s=this._loopCount,o=n===Ip;if(t===0)return s===-1?i:o&&(s&1)===1?e-i:i;if(n===la){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=s,this.time=i;if(o&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=Rs,i.endingEnd=Rs):(t?i.endingStart=this.zeroSlopeAtStart?Rs:As:i.endingStart=Ro,e?i.endingEnd=this.zeroSlopeAtEnd?Rs:As:i.endingEnd=Ro)}_scheduleFading(t,e,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=e,a[1]=s+t,l[1]=n,this}},rx=new Float32Array(1),Ws=class extends Zn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==s;++h){let d=i[h],f=d.name,p=u[f];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let _=e&&e._propertyBindings[h].binding.parsedPath;p=new Ll(oe.create(n,f,_),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,s=this._actionsByClip,o=s[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let s=t._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],u=t._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),t._byClipCacheIndex=null;let h=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new $o(new Float32Array(2),new Float32Array(2),1,rx),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){let i=e||this._root,s=i.uuid,o=typeof t=="string"?Bs.findByName(i,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=bc),l!==void 0){let h=l.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Nl(this,o,e,n);return this._bindAction(u,c),this._addInactiveAction(u,a,s),u}existingAction(t,e){let n=e||this._root,i=n.uuid,s=typeof t=="string"?Bs.findByName(n,t):t,o=s?s.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,e[u]=h,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var ta=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,At("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var tu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};function Nu(r,t,e,n){let i=ox(n);switch(e){case _u:return r*t;case Hl:return r*t/i.components*i.byteLength;case Gl:return r*t/i.components*i.byteLength;case as:return r*t*2/i.components*i.byteLength;case Vl:return r*t*2/i.components*i.byteLength;case yu:return r*t*3/i.components*i.byteLength;case _n:return r*t*4/i.components*i.byteLength;case Wl:return r*t*4/i.components*i.byteLength;case na:case ia:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ql:case $l:return Math.max(r,16)*Math.max(t,8)/4;case Xl:case Yl:return Math.max(r,8)*Math.max(t,8)/2;case Kl:case Zl:case jl:case Ql:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Jl:case oa:case tc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case sc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case hc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case fc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case mc:case gc:case xc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case _c:case yc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case aa:case vc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ox(r){switch(r){case xn:case pu:return{byteLength:1,components:1};case $r:case mu:case Tn:return{byteLength:2,components:1};case Bl:case zl:return{byteLength:2,components:4};case jn:case kl:case un:return{byteLength:4,components:1};case gu:case xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?At("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function gm(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function lx(r){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],_=h[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let _=h[f];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var cx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,_x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Sx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Lx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Nx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,t_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,e_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,o_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,a_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,l_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,c_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,u_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,__=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,T_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,A_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,R_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,L_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,k_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,q_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Y_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,j_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ey=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ny=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,iy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,my=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,My=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,by=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ty=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ey=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ay=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ry=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Iy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Py=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ly=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ny=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Oy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ky=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,By=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vt={alphahash_fragment:cx,alphahash_pars_fragment:hx,alphamap_fragment:ux,alphamap_pars_fragment:dx,alphatest_fragment:fx,alphatest_pars_fragment:px,aomap_fragment:mx,aomap_pars_fragment:gx,batching_pars_vertex:xx,batching_vertex:_x,begin_vertex:yx,beginnormal_vertex:vx,bsdfs:Mx,iridescence_fragment:bx,bumpmap_pars_fragment:Sx,clipping_planes_fragment:wx,clipping_planes_pars_fragment:Tx,clipping_planes_pars_vertex:Ex,clipping_planes_vertex:Ax,color_fragment:Rx,color_pars_fragment:Cx,color_pars_vertex:Ix,color_vertex:Px,common:Lx,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Dx,displacementmap_vertex:Ux,emissivemap_fragment:Fx,emissivemap_pars_fragment:Ox,colorspace_fragment:kx,colorspace_pars_fragment:Bx,envmap_fragment:zx,envmap_common_pars_fragment:Hx,envmap_pars_fragment:Gx,envmap_pars_vertex:Vx,envmap_physical_pars_fragment:t_,envmap_vertex:Wx,fog_vertex:Xx,fog_pars_vertex:qx,fog_fragment:Yx,fog_pars_fragment:$x,gradientmap_pars_fragment:Kx,lightmap_pars_fragment:Zx,lights_lambert_fragment:Jx,lights_lambert_pars_fragment:jx,lights_pars_begin:Qx,lights_toon_fragment:e_,lights_toon_pars_fragment:n_,lights_phong_fragment:i_,lights_phong_pars_fragment:s_,lights_physical_fragment:r_,lights_physical_pars_fragment:o_,lights_fragment_begin:a_,lights_fragment_maps:l_,lights_fragment_end:c_,lightprobes_pars_fragment:h_,logdepthbuf_fragment:u_,logdepthbuf_pars_fragment:d_,logdepthbuf_pars_vertex:f_,logdepthbuf_vertex:p_,map_fragment:m_,map_pars_fragment:g_,map_particle_fragment:x_,map_particle_pars_fragment:__,metalnessmap_fragment:y_,metalnessmap_pars_fragment:v_,morphinstance_vertex:M_,morphcolor_vertex:b_,morphnormal_vertex:S_,morphtarget_pars_vertex:w_,morphtarget_vertex:T_,normal_fragment_begin:E_,normal_fragment_maps:A_,normal_pars_fragment:R_,normal_pars_vertex:C_,normal_vertex:I_,normalmap_pars_fragment:P_,clearcoat_normal_fragment_begin:L_,clearcoat_normal_fragment_maps:N_,clearcoat_pars_fragment:D_,iridescence_pars_fragment:U_,opaque_fragment:F_,packing:O_,premultiplied_alpha_fragment:k_,project_vertex:B_,dithering_fragment:z_,dithering_pars_fragment:H_,roughnessmap_fragment:G_,roughnessmap_pars_fragment:V_,shadowmap_pars_fragment:W_,shadowmap_pars_vertex:X_,shadowmap_vertex:q_,shadowmask_pars_fragment:Y_,skinbase_vertex:$_,skinning_pars_vertex:K_,skinning_vertex:Z_,skinnormal_vertex:J_,specularmap_fragment:j_,specularmap_pars_fragment:Q_,tonemapping_fragment:ty,tonemapping_pars_fragment:ey,transmission_fragment:ny,transmission_pars_fragment:iy,uv_pars_fragment:sy,uv_pars_vertex:ry,uv_vertex:oy,worldpos_vertex:ay,background_vert:ly,background_frag:cy,backgroundCube_vert:hy,backgroundCube_frag:uy,cube_vert:dy,cube_frag:fy,depth_vert:py,depth_frag:my,distance_vert:gy,distance_frag:xy,equirect_vert:_y,equirect_frag:yy,linedashed_vert:vy,linedashed_frag:My,meshbasic_vert:by,meshbasic_frag:Sy,meshlambert_vert:wy,meshlambert_frag:Ty,meshmatcap_vert:Ey,meshmatcap_frag:Ay,meshnormal_vert:Ry,meshnormal_frag:Cy,meshphong_vert:Iy,meshphong_frag:Py,meshphysical_vert:Ly,meshphysical_frag:Ny,meshtoon_vert:Dy,meshtoon_frag:Uy,points_vert:Fy,points_frag:Oy,shadow_vert:ky,shadow_frag:By,sprite_vert:zy,sprite_frag:Hy},xt={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},di={basic:{uniforms:en([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:en([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new dt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:en([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:en([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:en([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new dt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:en([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:en([xt.points,xt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:en([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:en([xt.common,xt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:en([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:en([xt.sprite,xt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:en([xt.common,xt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:en([xt.lights,xt.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};di.physical={uniforms:en([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var wc={r:0,b:0,g:0},Gy=new Nt,xm=new kt;xm.set(-1,0,0,0,1,0,0,0,1);function Vy(r,t,e,n,i,s){let o=new dt(0),a=i===!0?0:1,l,c,u=null,h=0,d=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=t.get(M,y)}return M}function p(v){let M=!1,y=f(v);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(v,M){let y=f(M);y&&y.isCubeTexture?(c===void 0&&(c=new Ct(new ne(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Js(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xm),c.material.toneMapped=Wt.getTransfer(y.colorSpace)!==ae,(u!==y||h!==y.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ct(new wn(2,2),new Hn({name:"BackgroundMaterial",uniforms:Js(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(y.colorSpace)!==ae,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(wc,Iu(r)),e.buffers.color.setClear(wc.r,wc.g,wc.b,M,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:_,dispose:g}}function Wy(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(P,D,k,C,O){let G=!1,V=h(P,C,k,D);s!==V&&(s=V,c(s.object)),G=f(P,C,k,O),G&&p(P,C,k,O),O!==null&&t.update(O,r.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(P,D,k,C),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return r.createVertexArray()}function c(P){return r.bindVertexArray(P)}function u(P){return r.deleteVertexArray(P)}function h(P,D,k,C){let O=C.wireframe===!0,G=n[D.id];G===void 0&&(G={},n[D.id]=G);let V=P.isInstancedMesh===!0?P.id:0,tt=G[V];tt===void 0&&(tt={},G[V]=tt);let q=tt[k.id];q===void 0&&(q={},tt[k.id]=q);let Q=q[O];return Q===void 0&&(Q=d(l()),q[O]=Q),Q}function d(P){let D=[],k=[],C=[];for(let O=0;O<e;O++)D[O]=0,k[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:C,object:P,attributes:{},index:null}}function f(P,D,k,C){let O=s.attributes,G=D.attributes,V=0,tt=k.getAttributes();for(let q in tt)if(tt[q].location>=0){let Z=O[q],mt=G[q];if(mt===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(mt=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(mt=P.instanceColor)),Z===void 0||Z.attribute!==mt||mt&&Z.data!==mt.data)return!0;V++}return s.attributesNum!==V||s.index!==C}function p(P,D,k,C){let O={},G=D.attributes,V=0,tt=k.getAttributes();for(let q in tt)if(tt[q].location>=0){let Z=G[q];Z===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor));let mt={};mt.attribute=Z,Z&&Z.data&&(mt.data=Z.data),O[q]=mt,V++}s.attributes=O,s.attributesNum=V,s.index=C}function _(){let P=s.newAttributes;for(let D=0,k=P.length;D<k;D++)P[D]=0}function m(P){g(P,0)}function g(P,D){let k=s.newAttributes,C=s.enabledAttributes,O=s.attributeDivisors;k[P]=1,C[P]===0&&(r.enableVertexAttribArray(P),C[P]=1),O[P]!==D&&(r.vertexAttribDivisor(P,D),O[P]=D)}function v(){let P=s.newAttributes,D=s.enabledAttributes;for(let k=0,C=D.length;k<C;k++)D[k]!==P[k]&&(r.disableVertexAttribArray(k),D[k]=0)}function M(P,D,k,C,O,G,V){V===!0?r.vertexAttribIPointer(P,D,k,O,G):r.vertexAttribPointer(P,D,k,C,O,G)}function y(P,D,k,C){_();let O=C.attributes,G=k.getAttributes(),V=D.defaultAttributeValues;for(let tt in G){let q=G[tt];if(q.location>=0){let Q=O[tt];if(Q===void 0&&(tt==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),tt==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){let Z=Q.normalized,mt=Q.itemSize,Tt=t.get(Q);if(Tt===void 0)continue;let X=Tt.buffer,it=Tt.type,vt=Tt.bytesPerElement,Pt=it===r.INT||it===r.UNSIGNED_INT||Q.gpuType===kl;if(Q.isInterleavedBufferAttribute){let pt=Q.data,bt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Ae=Q.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Ut=0;Ut<q.locationSize;Ut++)g(q.location+Ut,pt.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ut=0;Ut<q.locationSize;Ut++)m(q.location+Ut);r.bindBuffer(r.ARRAY_BUFFER,X);for(let Ut=0;Ut<q.locationSize;Ut++)M(q.location+Ut,mt/q.locationSize,it,Z,bt*vt,(Ae+mt/q.locationSize*Ut)*vt,Pt)}else{if(Q.isInstancedBufferAttribute){for(let pt=0;pt<q.locationSize;pt++)g(q.location+pt,Q.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pt=0;pt<q.locationSize;pt++)m(q.location+pt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let pt=0;pt<q.locationSize;pt++)M(q.location+pt,mt/q.locationSize,it,Z,mt*vt,mt/q.locationSize*pt*vt,Pt)}}else if(V!==void 0){let Z=V[tt];if(Z!==void 0)switch(Z.length){case 2:r.vertexAttrib2fv(q.location,Z);break;case 3:r.vertexAttrib3fv(q.location,Z);break;case 4:r.vertexAttrib4fv(q.location,Z);break;default:r.vertexAttrib1fv(q.location,Z)}}}}v()}function E(){I();for(let P in n){let D=n[P];for(let k in D){let C=D[k];for(let O in C){let G=C[O];for(let V in G)u(G[V].object),delete G[V];delete C[O]}}delete n[P]}}function T(P){if(n[P.id]===void 0)return;let D=n[P.id];for(let k in D){let C=D[k];for(let O in C){let G=C[O];for(let V in G)u(G[V].object),delete G[V];delete C[O]}}delete n[P.id]}function x(P){for(let D in n){let k=n[D];for(let C in k){let O=k[C];if(O[P.id]===void 0)continue;let G=O[P.id];for(let V in G)u(G[V].object),delete G[V];delete O[P.id]}}}function b(P){for(let D in n){let k=n[D],C=P.isInstancedMesh===!0?P.id:0,O=k[C];if(O!==void 0){for(let G in O){let V=O[G];for(let tt in V)u(V[tt].object),delete V[tt];delete O[G]}delete k[C],Object.keys(k).length===0&&delete n[D]}}}function I(){R(),o=!0,s!==i&&(s=i,c(s.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Xy(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function qy(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==_n&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==xn&&x!==un&&!b&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(At("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&At("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&At("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:E,samples:T}}function Yy(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Kn,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,g=r.get(h);if(!i||p===null||p.length===0||s&&!m)s?u(null):c();else{let v=s?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=u(p,d,M,f);for(let E=0;E!==M;++E)y[E]=e[E];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==_;++M,y+=4)o.copy(h[M]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var pa=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Go(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ne(5,5,5),s=new Hn({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Xs});s.uniforms.tEquirect.value=e;let o=new Ct(i,s),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=Ue),new Vr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Kp=256,$y=3,Ky=20,_m=256,ym=16,Zy=3,Jy=new U,jy=new dt,Ec=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new Ct(new ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=Jy}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(jy));let m=new Vr(n,i,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kp,Au(t))}_fromTexture(t,e){t.mapping===$s||t.mapping===qr?this._setSize(t.image.length===0?Kp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zp(t,!1,!1),n=Math.log2(t)-$y;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===$s||t.mapping===qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=jp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qy(),this._integrationMaterial=tv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/ym);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-Zy)s.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(_m*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ev());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}};function Zp(r,t,e){return new pa(r,{minFilter:Gn,generateMipmaps:t,type:Tn,colorSpace:an,depthBuffer:e})}function ma(r,t,e){return new Hn({name:r,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:qe,blending:Xs,depthTest:!1,depthWrite:!1})}function Qy(){return ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_m}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tv(){return ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ev(){return ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ky}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Jp(){return ma("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function jp(){return ma("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nv(r){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ul||f===Fl)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new pa(p.height);return _.fromEquirectangularTexture(r,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ul||f===Fl,_=f===$s||f===qr;if(p||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ec(r)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Ec(r)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===Ul?d.mapping=$s:f===Fl&&(d.mapping=qr),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function iv(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Cs("WebGLRenderer: "+n+" extension not supported."),i}}}function sv(r,t,e,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let _=s.get(p);_&&(t.remove(_),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)t.update(_[m],r.ARRAY_BUFFER)}function h(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?Uo:Do,y=new M(Math.ceil(v/3)*6,1),E=y.array;if(_!==null){let x=_.array;g=_.version;for(let b=0,I=0;b<v;b+=3){let R=x[b+0],P=x[b+1],D=x[b+2];E[I++]=R,E[I++]=P,E[I++]=P,E[I++]=D,E[I++]=D,E[I++]=R}}else{g=m.version;for(let x=0,b=0;x<v;x+=3){let I=x+0,R=x+1,P=x+2;E[b++]=I,E[b++]=R,E[b++]=R,E[b++]=P,E[b++]=P,E[b++]=I}}y.version=g;let T=s.get(p);T&&t.remove(T),s.set(p,y)}function d(p){let _=s.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&h(p)}else h(p);return s.get(p)}function f(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function rv(r,t,e){let n;function i(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){r.drawElements(n,d,s,h*o),e.update(d,n,1)}function c(h,d,f){f!==0&&(r.drawElementsInstanced(n,d,s,h*o,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ov(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Ft("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function av(r,t,e){let n=new WeakMap,i=new ue;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*E*4*h),x=new Po(T,y,E,h);x.type=un,x.needsUpdate=!0;let b=M*4;for(let R=0;R<h;R++){let P=m[R],D=g[R],k=v[R],C=y*E*4*R;for(let O=0;O<P.count;O++){let G=O*b;f===!0&&(i.fromBufferAttribute(P,O),T[C+G+0]=i.x,T[C+G+1]=i.y,T[C+G+2]=i.z,T[C+G+3]=0),p===!0&&(i.fromBufferAttribute(D,O),T[C+G+4]=i.x,T[C+G+5]=i.y,T[C+G+6]=i.z,T[C+G+7]=0),_===!0&&(i.fromBufferAttribute(k,O),T[C+G+8]=i.x,T[C+G+9]=i.y,T[C+G+10]=i.z,T[C+G+11]=k.itemSize===4?i.w:1)}}d={count:h,texture:x,size:new It(y,E)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function lv(r,t,e,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var cv={[ou]:"LINEAR_TONE_MAPPING",[au]:"REINHARD_TONE_MAPPING",[lu]:"CINEON_TONE_MAPPING",[cu]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[du]:"NEUTRAL_TONE_MAPPING",[hu]:"CUSTOM_TONE_MAPPING"};function hv(r,t,e,n,i,s){let o=new ln(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new le;u.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let h=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ct(u,h),f=new Gs(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,M=[],y=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),l!==null&&l.setSize(E,T);for(let x=0;x<M.length;x++){let b=M[x];b.setSize&&b.setSize(E,T)}},this.setEffects=function(E){M=E,y=M.length>0&&M[0].isRenderPass===!0;let T=o.width,x=o.height;M.length>0&&a===null&&(a=new ln(T,x,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(T,x,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&M.some(I=>I.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ni(T,x),s===!0&&(c.format=Hi,c.type=Zs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let I=0;I<M.length;I++){let R=M[I];R.setSize&&R.setSize(T,x),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,T){if(m||E.toneMapping===ci&&M.length===0)return!1;if(v=T,T!==null){let x=T.width,b=T.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return y===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=ci,!0},this.hasRenderPass=function(){return y},this.end=function(E,T){E.toneMapping=g,m=!0;let x=o,b=a;for(let I=0;I<M.length;I++){let R=M[I];R.enabled!==!1&&(R.render(E,b,x,T),R.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,h.defines={},Wt.getTransfer(p)===ae&&(h.defines.SRGB_TRANSFER="");let I=cv[_];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(v),E.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var vm=new Fe,Mm=new Ni(1,1),bm=new Vo(1),Sm=new Po,wm=new _l,Tm=new Go,Qp=[],tm=[],em=new Float32Array(16),nm=new Float32Array(9),im=new Float32Array(4);function Jr(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Qp[i];if(s===void 0&&(s=new Float32Array(i),Qp[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Oe(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function ke(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Rc(r,t){let e=tm[t];e===void 0&&(e=new Int32Array(t),tm[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function uv(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function dv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;r.uniform2fv(this.addr,t),ke(e,t)}}function fv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;r.uniform3fv(this.addr,t),ke(e,t)}}function pv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;r.uniform4fv(this.addr,t),ke(e,t)}}function mv(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;im.set(n),r.uniformMatrix2fv(this.addr,!1,im),ke(e,n)}}function gv(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;nm.set(n),r.uniformMatrix3fv(this.addr,!1,nm),ke(e,n)}}function xv(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;em.set(n),r.uniformMatrix4fv(this.addr,!1,em),ke(e,n)}}function _v(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function yv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;r.uniform2iv(this.addr,t),ke(e,t)}}function vv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;r.uniform3iv(this.addr,t),ke(e,t)}}function Mv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;r.uniform4iv(this.addr,t),ke(e,t)}}function bv(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Sv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;r.uniform2uiv(this.addr,t),ke(e,t)}}function wv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;r.uniform3uiv(this.addr,t),ke(e,t)}}function Tv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;r.uniform4uiv(this.addr,t),ke(e,t)}}function Cc(r){return r.version===0&&(r.compareFunction=Su,r.needsUpdate=!0),r}function Ev(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Cc(Mm):s=vm,e.setTexture2D(t||s,i)}function Av(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||wm,i)}function Rv(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Cc(bm):s=Tm,e.setTextureCube(t||s,i)}function Cv(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Sm,i)}function Iv(r){switch(r){case 5126:return uv;case 35664:return dv;case 35665:return fv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return vv;case 35669:case 35673:return Mv;case 5125:return bv;case 36294:return Sv;case 36295:return wv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}function Pv(r,t){r.uniform1fv(this.addr,t)}function Lv(r,t){let e=Jr(t,this.size,2);r.uniform2fv(this.addr,e)}function Nv(r,t){let e=Jr(t,this.size,3);r.uniform3fv(this.addr,e)}function Dv(r,t){let e=Jr(t,this.size,4);r.uniform4fv(this.addr,e)}function Uv(r,t){let e=Jr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Fv(r,t){let e=Jr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Ov(r,t){let e=Jr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function kv(r,t){r.uniform1iv(this.addr,t)}function Bv(r,t){r.uniform2iv(this.addr,t)}function zv(r,t){r.uniform3iv(this.addr,t)}function Hv(r,t){r.uniform4iv(this.addr,t)}function Gv(r,t){r.uniform1uiv(this.addr,t)}function Vv(r,t){r.uniform2uiv(this.addr,t)}function Wv(r,t){r.uniform3uiv(this.addr,t)}function Xv(r,t){r.uniform4uiv(this.addr,t)}function qv(r,t,e){let n=this.cache,i=t.length,s=Rc(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),ke(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Cc(Mm):o=vm;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function Yv(r,t,e){let n=this.cache,i=t.length,s=Rc(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),ke(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||wm,s[o])}function $v(r,t,e){let n=this.cache,i=t.length,s=Rc(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),ke(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Cc(bm):o=Tm;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,s[a])}function Kv(r,t,e){let n=this.cache,i=t.length,s=Rc(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),ke(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Sm,s[o])}function Zv(r){switch(r){case 5126:return Pv;case 35664:return Lv;case 35665:return Nv;case 35666:return Dv;case 35674:return Uv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return kv;case 35667:case 35671:return Bv;case 35668:case 35672:return zv;case 35669:case 35673:return Hv;case 5125:return Gv;case 36294:return Vv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Kv}}var Fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iv(e.type)}},Ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zv(e.type)}},ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Du=/(\w+)(\])?(\[|\.)?/g;function sm(r,t){r.seq.push(t),r.map[t.id]=t}function Jv(r,t,e){let n=r.name,i=n.length;for(Du.lastIndex=0;;){let s=Du.exec(n),o=Du.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){sm(e,c===void 0?new Fu(a,r,t):new Ou(a,r,t));break}else{let h=e.map[a];h===void 0&&(h=new ku(a),sm(e,h)),e=h}}}var Zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Jv(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function rm(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var jv=37297,Qv=0;function tM(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var om=new kt;function eM(r){Wt._getMatrix(om,Wt.workingColorSpace,r);let t=`mat3( ${om.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(r)){case Co:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return At("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function am(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+tM(r.getShaderSource(t),a)}else return s}function nM(r,t){let e=eM(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iM={[ou]:"Linear",[au]:"Reinhard",[lu]:"Cineon",[cu]:"ACESFilmic",[uu]:"AgX",[du]:"Neutral",[hu]:"Custom"};function sM(r,t){let e=iM[t];return e===void 0?(At("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tc=new U;function rM(){Wt.getLuminanceCoefficients(Tc);let r=Tc.x.toFixed(4),t=Tc.y.toFixed(4),e=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function aM(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lM(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function fa(r){return r!==""}function lm(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cm(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bu(r){return r.replace(cM,hM)}function hM(r,t){let e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bu(e)}var uM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hm(r){return r.replace(uM,dM)}function dM(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function um(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var fM={[ea]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function pM(r){return fM[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mM={[qr]:"ENVMAP_MODE_REFRACTION"};function gM(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":mM[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xM={[Dl]:"ENVMAP_BLENDING_MULTIPLY",[Ap]:"ENVMAP_BLENDING_MIX",[Rp]:"ENVMAP_BLENDING_ADD"};function _M(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":xM[r.combine]||"ENVMAP_BLENDING_NONE"}function yM(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=pM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=gM(e),h=_M(e),d=oM(e),f=aM(s),p=i.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fa).join(`
`),m.length>0&&(m+=`
`)):(_=[um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),m=[um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Vt.tonemapping_pars_fragment:"",e.toneMapping!==ci?sM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,nM("linearToOutputTexel",e.outputColorSpace),rM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),o=Bu(o),o=lm(o,e),o=cm(o,e),a=Bu(a),a=lm(a,e),a=cm(a,e),o=hm(o),a=hm(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+o,M=g+m+a,y=rm(i,i.VERTEX_SHADER,v),E=rm(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(R){if(r.debug.checkShaderErrors){let P=i.getProgramInfoLog(p)||"",D=i.getShaderInfoLog(y)||"",k=i.getShaderInfoLog(E)||"",C=P.trim(),O=D.trim(),G=k.trim(),V=!0,tt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,y,E);else{let q=am(i,y,"vertex"),Q=am(i,E,"fragment");Ft("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+q+`
`+Q)}else C!==""?At("WebGLProgram: Program Info Log:",C):(O===""||G==="")&&(tt=!1);tt&&(R.diagnostics={runnable:V,programLog:C,vertexShader:{log:O,prefix:_},fragmentShader:{log:G,prefix:m}})}i.deleteShader(y),i.deleteShader(E),x=new Zr(i,p),b=lM(i,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,jv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}var vM=0,zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hu(t),e.set(t,n)),n}},Hu=class{constructor(t){this.id=vM++,this.code=t,this.usedTimes=0}};function MM(r){return r===as||r===oa||r===aa}function bM(r,t,e,n,i,s){let o=new Lo,a=new zu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,I,R,P,D){let k=R.fog,C=P.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||O,G),tt=d[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&At("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let Q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Z=Q!==void 0?Q.length:0,mt=0;C.morphAttributes.position!==void 0&&(mt=1),C.morphAttributes.normal!==void 0&&(mt=2),C.morphAttributes.color!==void 0&&(mt=3);let Tt,X,it,vt;if(tt){let gt=di[tt];Tt=gt.vertexShader,X=gt.fragmentShader}else{Tt=x.vertexShader,X=x.fragmentShader;let gt=a.getVertexShaderStage(x),he=a.getFragmentShaderStage(x);a.update(x,gt,he),it=gt.id,vt=he.id}let Pt=r.getRenderTarget(),pt=r.state.buffers.depth.getReversed(),bt=P.isInstancedMesh===!0,Ae=P.isBatchedMesh===!0,Ut=!!x.map,ce=!!x.matcap,fe=!!V,Kt=fe&&V.isPMREMTexture===!0,We=!!x.aoMap,Ne=!!x.lightMap,fn=!!x.bumpMap&&x.wireframe===!1,be=!!x.normalMap,Qn=!!x.displacementMap,Be=!!x.emissiveMap,Ln=!!x.metalnessMap,Nn=!!x.roughnessMap,Dn=x.anisotropy>0,F=x.clearcoat>0,Un=x.diffuseRoughness>0,ve=x.dispersion>0,Me=x.retroreflectivity>0,ft=x.iridescence>0,De=x.sheen>0,Dt=x.transmission>0,Bt=Dn&&!!x.anisotropyMap,A=F&&!!x.clearcoatMap,S=F&&!!x.clearcoatNormalMap,z=F&&!!x.clearcoatRoughnessMap,et=Un&&!!x.diffuseRoughnessMap,j=ft&&!!x.iridescenceMap,rt=ft&&!!x.iridescenceThicknessMap,ht=De&&!!x.sheenColorMap,$=De&&!!x.sheenRoughnessMap,K=!!x.specularMap,at=!!x.specularColorMap,L=!!x.specularIntensityMap,J=Dt&&!!x.transmissionMap,Y=Dt&&!!x.thicknessMap,lt=!!x.gradientMap,st=!!x.alphaMap,ot=x.alphaTest>0,Rt=!!x.alphaHash,Gt=!!x.extensions,nt=ci;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(nt=r.toneMapping);let Lt=Kt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ht={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:Tt,fragmentShader:X,defines:x.defines,customVertexShaderID:it,customFragmentShaderID:vt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Ae,batchingColor:Ae&&P._colorsTexture!==null,instancing:bt,instancingColor:bt&&P.instanceColor!==null,instancingMorph:bt&&P.morphTexture!==null,outputColorSpace:Pt===null?r.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ut,matcap:ce,envMap:fe,envMapMode:fe&&V.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Lt.length-1:null,envMapSize:Kt?Lt[0].width:null,aoMap:We,lightMap:Ne,bumpMap:fn,normalMap:be,displacementMap:Qn,emissiveMap:Be,normalMapObjectSpace:be&&x.normalMapType===Np,normalMapTangentSpace:be&&x.normalMapType===ha,packedNormalMap:be&&x.normalMapType===ha&&MM(x.normalMap.format),metalnessMap:Ln,roughnessMap:Nn,anisotropy:Dn,anisotropyMap:Bt,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:Un,diffuseRoughnessMap:et,dispersion:ve,retroreflection:Me,iridescence:ft,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:De,sheenColorMap:ht,sheenRoughnessMap:$,specularMap:K,specularColorMap:at,specularIntensityMap:L,transmission:Dt,transmissionMap:J,thicknessMap:Y,gradientMap:lt,opaque:x.transparent===!1&&x.blending===Xr&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:ot,alphaHash:Rt,combine:x.combine,mapUv:Ut&&f(x.map.channel),aoMapUv:We&&f(x.aoMap.channel),lightMapUv:Ne&&f(x.lightMap.channel),bumpMapUv:fn&&f(x.bumpMap.channel),normalMapUv:be&&f(x.normalMap.channel),displacementMapUv:Qn&&f(x.displacementMap.channel),emissiveMapUv:Be&&f(x.emissiveMap.channel),metalnessMapUv:Ln&&f(x.metalnessMap.channel),roughnessMapUv:Nn&&f(x.roughnessMap.channel),anisotropyMapUv:Bt&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:at&&f(x.specularColorMap.channel),specularIntensityMapUv:L&&f(x.specularIntensityMap.channel),transmissionMapUv:J&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:st&&f(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(be||Dn),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!C.attributes.uv&&(Ut||st),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:mt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.filter(gt=>gt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ut&&x.map.isVideoTexture===!0&&Wt.getTransfer(x.map.colorSpace)===ae,decodeVideoTextureEmissive:Be&&x.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(x.emissiveMap.colorSpace)===ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ee,flipSided:x.side===qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x),b.push(r.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let b=d[x.type],I;if(b){let R=di[b];I=qp.clone(R.uniforms)}else I=x.uniforms;return I}function M(x,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new yM(r,b,x,i),c.push(I),u.set(b,I)),I}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:T}}function SM(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function wM(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function dm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function fm(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,_,m,g){let v=r[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},r[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let M=a(d,f,p,_,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(d,f,p,_,m,g){let v=a(d,f,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function u(d,f){e.length>1&&e.sort(d||wM),n.length>1&&n.sort(f||dm),i.length>1&&i.sort(f||dm)}function h(){for(let d=t,f=r.length;d<f;d++){let p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:h,sort:u}}function TM(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new fm,r.set(n,[o])):i>=s.length?(o=new fm,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function EM(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new dt};break;case"SpotLight":e={position:new U,direction:new U,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":e={color:new dt,position:new U,halfWidth:new U,halfHeight:new U};break}return r[t.id]=e,e}}}function AM(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var RM=0;function CM(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function IM(r){let t=new EM,e=AM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,s=new Nt,o=new Nt;function a(c){let u=0,h=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,v=0,M=0,y=0,E=0,T=0,x=0,b=0,I=0,R=0;c.sort(CM);for(let D=0,k=c.length;D<k;D++){let C=c[D],O=C.color,G=C.intensity,V=C.distance,tt=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===as?tt=C.shadow.map.texture:tt=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=O.r*G,h+=O.g*G,d+=O.b*G;else if(C.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(C.sh.coefficients[q],G);R++}else if(C.isSunLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,Z=e.get(C);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=tt;let mt=Q.getViewportCount();for(let Tt=0;Tt<mt;Tt++)n.sunShadowMatrix[_+Tt]=Q.getMatrix(Tt),n.sunShadowCascade[_+Tt]=Q._cascadeData[Tt];_+=mt,p++}n.sun[f]=q,f++}else if(C.isDirectionalLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,Z=e.get(C);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=tt,n.directionalShadowMatrix[m]=C.shadow.matrix,E++}n.directional[m]=q,m++}else if(C.isSpotLight){let q=t.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(O).multiplyScalar(G),q.distance=V,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,n.spot[v]=q;let Q=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,Q.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[v]=Q.matrix,C.castShadow){let Z=e.get(C);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=tt,x++}v++}else if(C.isRectAreaLight){let q=t.get(C);q.color.copy(O).multiplyScalar(G),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=q,M++}else if(C.isPointLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){let Q=C.shadow,Z=e.get(C);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,Z.shadowCameraNear=Q.camera.near,Z.shadowCameraFar=Q.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=tt,n.pointShadowMatrix[g]=C.shadow.matrix,T++}n.point[g]=q,g++}else if(C.isHemisphereLight){let q=t.get(C);q.skyColor.copy(C.color).multiplyScalar(G),q.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[y]=q,y++}}M>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==M||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==E||P.numPointShadows!==T||P.numSpotShadows!==x||P.numSpotMaps!==b||P.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=v,P.rectAreaLength=M,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=E,P.numPointShadows=T,P.numSpotShadows=x,P.numSpotMaps=b,P.numLightProbes=R,n.version=RM++)}function l(c,u){let h=0,d=0,f=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),d++}else if(y.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function pm(r){let t=new IM(r),e=[],n=[],i=[];function s(h){u.camera=h,e.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function PM(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new pm(r),t.set(i,[a])):s>=o.length?(a=new pm(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var LM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,DM=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],UM=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],mm=new Nt,da=new U,Uu=new U;function FM(r,t,e){let n=new is,i=new It,s=new It,o=new ue,a=new Sl,l=new wl,c={},u=e.maxTextureSize,h={[li]:qe,[qe]:li,[Ee]:Ee},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:LM,fragmentShader:NM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new le;p.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ct(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let g=this.type;this.render=function(T,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===lp&&(At("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let I=r.getRenderTarget(),R=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Xs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let k=g!==this.type;k&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(O=>O.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,O=T.length;C<O;C++){let G=T[C],V=G.shadow;if(V===void 0){At("WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let tt=V.getFrameExtents();i.multiply(tt),s.copy(V.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/tt.x),i.x=s.x*tt.x,V.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/tt.y),i.y=s.y*tt.y,V.mapSize.y=s.y));let q=r.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||k===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Wr){if(G.isPointLight){At("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ln(i.x,i.y,{format:as,type:Tn,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),V.map.texture.name=G.name+".shadowMap",V.map.depthTexture=new Ni(i.x,i.y,un),V.map.depthTexture.name=G.name+".shadowMapDepth",V.map.depthTexture.format=Ii,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=te,V.map.depthTexture.magFilter=te}else G.isPointLight?(V.map=new pa(i.x),V.map.depthTexture=new Vo(i.x,jn)):(V.map=new ln(i.x,i.y),V.map.depthTexture=new Ni(i.x,i.y,jn)),V.map.depthTexture.name=G.name+".shadowMap",V.map.depthTexture.format=Ii,this.type===ea?(V.map.depthTexture.compareFunction=q?bu:Mu,V.map.depthTexture.minFilter=Ue,V.map.depthTexture.magFilter=Ue):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=te,V.map.depthTexture.magFilter=te);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();G.isPointLight!==!0&&V.updateMatrices(G,b);let Z=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let mt=0;mt<Q;mt++){let Tt=V.getCamera(mt);if(G.isPointLight){let X=V.camera,it=V.matrix,vt=G.distance||X.far;vt!==X.far&&(X.far=vt,X.updateProjectionMatrix()),da.setFromMatrixPosition(G.matrixWorld),X.position.copy(da),Uu.copy(X.position),Uu.add(DM[mt]),X.up.copy(UM[mt]),X.lookAt(Uu),X.updateMatrixWorld(),it.makeTranslation(-da.x,-da.y,-da.z),mm.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),V._frustum.setFromProjectionMatrix(mm,X.coordinateSystem,X.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)r.setRenderTarget(V.map,mt),r.clear();else{mt===0&&(r.setRenderTarget(V.map),r.clear());let X=V.getViewport(mt);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),D.viewport(o)}n=V.getFrustum(mt),y(x,b,Tt,G,Z,this.type)}V.isPointLightShadow!==!0&&this.type===Wr&&v(V,b),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(I,R,P)};function v(T,x){let b=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new ln(i.x,i.y,{format:as,type:Tn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(x,null,b,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(x,null,b,f,_,null)}function M(T,x,b,I){let R=null,P=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)R=P;else if(R=b.isPointLight===!0?l:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=R.uuid,k=x.uuid,C=c[D];C===void 0&&(C={},c[D]=C);let O=C[k];O===void 0&&(O=R.clone(),C[k]=O,x.addEventListener("dispose",E)),R=O}if(R.visible=x.visible,R.wireframe=x.wireframe,I===Wr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=r.properties.get(R);D.light=b}return R}function y(T,x,b,I,R,P){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===Wr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let C=t.update(T),O=T.material;if(Array.isArray(O)){let G=C.groups;for(let V=0,tt=G.length;V<tt;V++){let q=G[V],Q=O[q.materialIndex];if(Q&&Q.visible){let Z=M(T,Q,I,P);T.onBeforeShadow(r,T,x,b,C,Z,q),r.renderBufferDirect(b,null,C,Z,T,q),T.onAfterShadow(r,T,x,b,C,Z,q)}}}else if(O.visible){let G=M(T,O,I,P);T.onBeforeShadow(r,T,x,b,C,G,null),r.renderBufferDirect(b,null,C,G,T,null),T.onAfterShadow(r,T,x,b,C,G,null)}}let k=T.children;for(let C=0,O=k.length;C<O;C++)y(k[C],x,b,I,R,P)}function E(T){T.target.removeEventListener("dispose",E);for(let b in c){let I=c[b],R=T.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function OM(r,t){function e(){let L=!1,J=new ue,Y=null,lt=new ue(0,0,0,0);return{setMask:function(st){Y!==st&&!L&&(r.colorMask(st,st,st,st),Y=st)},setLocked:function(st){L=st},setClear:function(st,ot,Rt,Gt,nt){nt===!0&&(st*=Gt,ot*=Gt,Rt*=Gt),J.set(st,ot,Rt,Gt),lt.equals(J)===!1&&(r.clearColor(st,ot,Rt,Gt),lt.copy(J))},reset:function(){L=!1,Y=null,lt.set(-1,0,0,0)}}}function n(){let L=!1,J=!1,Y=null,lt=null,st=null;return{setReversed:function(ot){if(J!==ot){let Rt=t.get("EXT_clip_control");ot?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),J=ot;let Gt=st;st=null,this.setClear(Gt)}},getReversed:function(){return J},setTest:function(ot){ot?pt(r.DEPTH_TEST):bt(r.DEPTH_TEST)},setMask:function(ot){Y!==ot&&!L&&(r.depthMask(ot),Y=ot)},setFunc:function(ot){if(J&&(ot=Vp[ot]),lt!==ot){switch(ot){case hl:r.depthFunc(r.NEVER);break;case ul:r.depthFunc(r.ALWAYS);break;case dl:r.depthFunc(r.LESS);break;case Cr:r.depthFunc(r.LEQUAL);break;case fl:r.depthFunc(r.EQUAL);break;case pl:r.depthFunc(r.GEQUAL);break;case Ir:r.depthFunc(r.GREATER);break;case ml:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}lt=ot}},setLocked:function(ot){L=ot},setClear:function(ot){st!==ot&&(st=ot,J&&(ot=1-ot),r.clearDepth(ot))},reset:function(){L=!1,Y=null,lt=null,st=null,J=!1}}}function i(){let L=!1,J=null,Y=null,lt=null,st=null,ot=null,Rt=null,Gt=null,nt=null;return{setTest:function(Lt){L||(Lt?pt(r.STENCIL_TEST):bt(r.STENCIL_TEST))},setMask:function(Lt){J!==Lt&&!L&&(r.stencilMask(Lt),J=Lt)},setFunc:function(Lt,Ht,gt){(Y!==Lt||lt!==Ht||st!==gt)&&(r.stencilFunc(Lt,Ht,gt),Y=Lt,lt=Ht,st=gt)},setOp:function(Lt,Ht,gt){(ot!==Lt||Rt!==Ht||Gt!==gt)&&(r.stencilOp(Lt,Ht,gt),ot=Lt,Rt=Ht,Gt=gt)},setLocked:function(Lt){L=Lt},setClear:function(Lt){nt!==Lt&&(r.clearStencil(Lt),nt=Lt)},reset:function(){L=!1,J=null,Y=null,lt=null,st=null,ot=null,Rt=null,Gt=null,nt=null}}}let s=new e,o=new n,a=new i,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,E=null,T=null,x=null,b=new dt(0,0,0),I=0,R=!1,P=null,D=null,k=null,C=null,O=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,tt=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=tt>=1):q.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=tt>=2);let Q=null,Z={},mt=r.getParameter(r.SCISSOR_BOX),Tt=r.getParameter(r.VIEWPORT),X=new ue().fromArray(mt),it=new ue().fromArray(Tt);function vt(L,J,Y,lt){let st=new Uint8Array(4),ot=r.createTexture();r.bindTexture(L,ot),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Rt=0;Rt<Y;Rt++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(J,0,r.RGBA,1,1,lt,0,r.RGBA,r.UNSIGNED_BYTE,st):r.texImage2D(J+Rt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,st);return ot}let Pt={};Pt[r.TEXTURE_2D]=vt(r.TEXTURE_2D,r.TEXTURE_2D,1),Pt[r.TEXTURE_CUBE_MAP]=vt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[r.TEXTURE_2D_ARRAY]=vt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Pt[r.TEXTURE_3D]=vt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(r.DEPTH_TEST),o.setFunc(Cr),fn(!1),be(eu),pt(r.CULL_FACE),We(Xs);function pt(L){u[L]!==!0&&(r.enable(L),u[L]=!0)}function bt(L){u[L]!==!1&&(r.disable(L),u[L]=!1)}function Ae(L,J){return d[L]!==J?(r.bindFramebuffer(L,J),d[L]=J,L===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=J),L===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=J),!0):!1}function Ut(L,J){let Y=p,lt=!1;if(L){Y=f.get(J),Y===void 0&&(Y=[],f.set(J,Y));let st=L.textures;if(Y.length!==st.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let ot=0,Rt=st.length;ot<Rt;ot++)Y[ot]=r.COLOR_ATTACHMENT0+ot;Y.length=st.length,lt=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,lt=!0);lt&&r.drawBuffers(Y)}function ce(L){return _!==L?(r.useProgram(L),_=L,!0):!1}let fe={[Ys]:r.FUNC_ADD,[hp]:r.FUNC_SUBTRACT,[up]:r.FUNC_REVERSE_SUBTRACT};fe[dp]=r.MIN,fe[fp]=r.MAX;let Kt={[pp]:r.ZERO,[mp]:r.ONE,[gp]:r.SRC_COLOR,[su]:r.SRC_ALPHA,[bp]:r.SRC_ALPHA_SATURATE,[vp]:r.DST_COLOR,[_p]:r.DST_ALPHA,[xp]:r.ONE_MINUS_SRC_COLOR,[ru]:r.ONE_MINUS_SRC_ALPHA,[Mp]:r.ONE_MINUS_DST_COLOR,[yp]:r.ONE_MINUS_DST_ALPHA,[Sp]:r.CONSTANT_COLOR,[wp]:r.ONE_MINUS_CONSTANT_COLOR,[Tp]:r.CONSTANT_ALPHA,[Ep]:r.ONE_MINUS_CONSTANT_ALPHA};function We(L,J,Y,lt,st,ot,Rt,Gt,nt,Lt){if(L===Xs){m===!0&&(bt(r.BLEND),m=!1);return}if(m===!1&&(pt(r.BLEND),m=!0),L!==cp){if(L!==g||Lt!==R){if((v!==Ys||E!==Ys)&&(r.blendEquation(r.FUNC_ADD),v=Ys,E=Ys),Lt)switch(L){case Xr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case qs:r.blendFunc(r.ONE,r.ONE);break;case nu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case iu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ft("WebGLState: Invalid blending: ",L);break}else switch(L){case Xr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case qs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case nu:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",L);break}M=null,y=null,T=null,x=null,b.set(0,0,0),I=0,g=L,R=Lt}return}st=st||J,ot=ot||Y,Rt=Rt||lt,(J!==v||st!==E)&&(r.blendEquationSeparate(fe[J],fe[st]),v=J,E=st),(Y!==M||lt!==y||ot!==T||Rt!==x)&&(r.blendFuncSeparate(Kt[Y],Kt[lt],Kt[ot],Kt[Rt]),M=Y,y=lt,T=ot,x=Rt),(Gt.equals(b)===!1||nt!==I)&&(r.blendColor(Gt.r,Gt.g,Gt.b,nt),b.copy(Gt),I=nt),g=L,R=!1}function Ne(L,J){L.side===Ee?bt(r.CULL_FACE):pt(r.CULL_FACE);let Y=L.side===qe;J&&(Y=!Y),fn(Y),L.blending===Xr&&L.transparent===!1?We(Xs):We(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let lt=L.stencilWrite;a.setTest(lt),lt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Be(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?pt(r.SAMPLE_ALPHA_TO_COVERAGE):bt(r.SAMPLE_ALPHA_TO_COVERAGE)}function fn(L){P!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),P=L)}function be(L){L!==op?(pt(r.CULL_FACE),L!==D&&(L===eu?r.cullFace(r.BACK):L===ap?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):bt(r.CULL_FACE),D=L}function Qn(L){L!==k&&(V&&r.lineWidth(L),k=L)}function Be(L,J,Y){L?(pt(r.POLYGON_OFFSET_FILL),(C!==J||O!==Y)&&(C=J,O=Y,o.getReversed()&&(J=-J,Y=-Y),r.polygonOffset(J,Y))):bt(r.POLYGON_OFFSET_FILL)}function Ln(L){L?pt(r.SCISSOR_TEST):bt(r.SCISSOR_TEST)}function Nn(L){L===void 0&&(L=r.TEXTURE0+G-1),Q!==L&&(r.activeTexture(L),Q=L)}function Dn(L,J,Y){Y===void 0&&(Q===null?Y=r.TEXTURE0+G-1:Y=Q);let lt=Z[Y];lt===void 0&&(lt={type:void 0,texture:void 0},Z[Y]=lt),(lt.type!==L||lt.texture!==J)&&(Q!==Y&&(r.activeTexture(Y),Q=Y),r.bindTexture(L,J||Pt[L]),lt.type=L,lt.texture=J)}function F(){let L=Z[Q];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Un(){try{r.compressedTexImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function ve(){try{r.compressedTexImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function Me(){try{r.texSubImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function ft(){try{r.texSubImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function De(){try{r.compressedTexSubImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function Dt(){try{r.compressedTexSubImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function Bt(){try{r.texStorage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function A(){try{r.texStorage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function S(){try{r.texImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function z(){try{r.texImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function et(L){return h[L]!==void 0?h[L]:r.getParameter(L)}function j(L,J){h[L]!==J&&(r.pixelStorei(L,J),h[L]=J)}function rt(L){X.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),X.copy(L))}function ht(L){it.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),it.copy(L))}function $(L,J){let Y=c.get(J);Y===void 0&&(Y=new WeakMap,c.set(J,Y));let lt=Y.get(L);lt===void 0&&(lt=r.getUniformBlockIndex(J,L.name),r.uniformBlockBinding(J,lt,lt),Y.set(L,lt))}function K(L,J,Y){let st=c.get(J).get(L);l[st]!==Y&&(r.bindBufferBase(r.UNIFORM_BUFFER,st,Y),l[st]=Y)}function at(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,Z={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,E=null,T=null,x=null,b=new dt(0,0,0),I=0,R=!1,P=null,D=null,k=null,C=null,O=null,X.set(0,0,r.canvas.width,r.canvas.height),it.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pt,disable:bt,bindFramebuffer:Ae,drawBuffers:Ut,useProgram:ce,setBlending:We,setMaterial:Ne,setFlipSided:fn,setCullFace:be,setLineWidth:Qn,setPolygonOffset:Be,setScissorTest:Ln,activeTexture:Nn,bindTexture:Dn,unbindTexture:F,compressedTexImage2D:Un,compressedTexImage3D:ve,texImage2D:S,texImage3D:z,pixelStorei:j,getParameter:et,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:Bt,texStorage3D:A,texSubImage2D:Me,texSubImage3D:ft,compressedTexSubImage2D:De,compressedTexSubImage3D:Dt,scissor:rt,viewport:ht,reset:at}}function kM(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return m?new OffscreenCanvas(A,S):Nr("canvas")}function v(A,S,z){let et=1,j=Bt(A);if((j.width>z||j.height>z)&&(et=z/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let rt=Math.floor(et*j.width),ht=Math.floor(et*j.height);d===void 0&&(d=g(rt,ht));let $=S?g(rt,ht):d;return $.width=rt,$.height=ht,$.getContext("2d").drawImage(A,0,0,rt,ht),At("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+rt+"x"+ht+")."),$}else return"data"in A&&At("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function M(A){return A.generateMipmaps}function y(A){r.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function T(A,S,z,et,j,rt=!1){if(A!==null){if(r[A]!==void 0)return r[A];At("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||At("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===r.RED&&(z===r.FLOAT&&($=r.R32F),z===r.HALF_FLOAT&&($=r.R16F),z===r.UNSIGNED_BYTE&&($=r.R8),z===r.UNSIGNED_SHORT&&ht&&($=ht.R16_EXT),z===r.SHORT&&ht&&($=ht.R16_SNORM_EXT)),S===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&($=r.R8UI),z===r.UNSIGNED_SHORT&&($=r.R16UI),z===r.UNSIGNED_INT&&($=r.R32UI),z===r.BYTE&&($=r.R8I),z===r.SHORT&&($=r.R16I),z===r.INT&&($=r.R32I)),S===r.RG&&(z===r.FLOAT&&($=r.RG32F),z===r.HALF_FLOAT&&($=r.RG16F),z===r.UNSIGNED_BYTE&&($=r.RG8),z===r.UNSIGNED_SHORT&&ht&&($=ht.RG16_EXT),z===r.SHORT&&ht&&($=ht.RG16_SNORM_EXT)),S===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&($=r.RG8UI),z===r.UNSIGNED_SHORT&&($=r.RG16UI),z===r.UNSIGNED_INT&&($=r.RG32UI),z===r.BYTE&&($=r.RG8I),z===r.SHORT&&($=r.RG16I),z===r.INT&&($=r.RG32I)),S===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&($=r.RGB8UI),z===r.UNSIGNED_SHORT&&($=r.RGB16UI),z===r.UNSIGNED_INT&&($=r.RGB32UI),z===r.BYTE&&($=r.RGB8I),z===r.SHORT&&($=r.RGB16I),z===r.INT&&($=r.RGB32I)),S===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&($=r.RGBA8UI),z===r.UNSIGNED_SHORT&&($=r.RGBA16UI),z===r.UNSIGNED_INT&&($=r.RGBA32UI),z===r.BYTE&&($=r.RGBA8I),z===r.SHORT&&($=r.RGBA16I),z===r.INT&&($=r.RGBA32I)),S===r.RGB&&(z===r.UNSIGNED_SHORT&&ht&&($=ht.RGB16_EXT),z===r.SHORT&&ht&&($=ht.RGB16_SNORM_EXT),z===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),z===r.UNSIGNED_INT_10F_11F_11F_REV&&($=r.R11F_G11F_B10F)),S===r.RGBA){let K=rt?Co:Wt.getTransfer(j);z===r.FLOAT&&($=r.RGBA32F),z===r.HALF_FLOAT&&($=r.RGBA16F),z===r.UNSIGNED_BYTE&&($=K===ae?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT&&ht&&($=ht.RGBA16_EXT),z===r.SHORT&&ht&&($=ht.RGBA16_SNORM_EXT),z===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(A,S){let z;return A?S===null||S===jn||S===Zs?z=r.DEPTH24_STENCIL8:S===un?z=r.DEPTH32F_STENCIL8:S===$r&&(z=r.DEPTH24_STENCIL8,At("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===Zs?z=r.DEPTH_COMPONENT24:S===un?z=r.DEPTH_COMPONENT32F:S===$r&&(z=r.DEPTH_COMPONENT16),z}function b(A,S){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==te&&A.minFilter!==Ue?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function I(A){let S=new WeakRef(A);n.get(A).__ref=S,p.add(S),_.register(A,S,S)}function R(A){let S=n.get(A).__ref;S!==void 0&&(p.delete(S),_.unregister(S))}function P(A){k(A.target)}function D(A){C(A.target)}function k(A){A.removeEventListener("dispose",P),R(A),G(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function C(A){A.removeEventListener("dispose",D),R(A),tt(A)}function O(){for(let A of p){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?C(S):k(S))}p.clear(),h.clear()}function G(A){let S=n.get(A);if(S.__webglInit===void 0)return;let z=A.source,et=f.get(z);if(et){let j=et[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&V(A),Object.keys(et).length===0&&f.delete(z)}n.remove(A)}function V(A){let S=n.get(A);r.deleteTexture(S.__webglTexture);let z=A.source,et=f.get(z);delete et[S.__cacheKey],o.memory.textures--}function tt(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&k(z),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let rt=0;rt<S.__webglFramebuffer[j].length;rt++)r.deleteFramebuffer(S.__webglFramebuffer[j][rt]);else r.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)r.deleteFramebuffer(S.__webglFramebuffer[j]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let et=A.textures;for(let j=0,rt=et.length;j<rt;j++){let ht=n.get(et[j]);ht.__webglTexture&&(r.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(et[j])}n.remove(A)}let q=0;function Q(){q=0}function Z(){return q}function mt(A){q=A}function Tt(){let A=q;return A>=i.maxTextures&&At("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,A}function X(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function it(A,S){let z=n.get(A);if(A.isVideoTexture&&De(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let et=A.image;if(et===null)At("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)At("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(z,A,S);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+S)}function vt(A,S){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Ne(z,A,S);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+S)}function Pt(A,S){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Ne(z,A,S);return}e.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+S)}function pt(A,S){let z=n.get(A);if(A.version>0&&z.__version!==A.version){fn(z,A,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+S)}let bt={[zn]:r.REPEAT,[kn]:r.CLAMP_TO_EDGE,[Pr]:r.MIRRORED_REPEAT},Ae={[te]:r.NEAREST,[Ol]:r.NEAREST_MIPMAP_NEAREST,[Ks]:r.NEAREST_MIPMAP_LINEAR,[Ue]:r.LINEAR,[Yr]:r.LINEAR_MIPMAP_NEAREST,[Gn]:r.LINEAR_MIPMAP_LINEAR},Ut={[Up]:r.NEVER,[Su]:r.ALWAYS,[Fp]:r.LESS,[Mu]:r.LEQUAL,[Op]:r.EQUAL,[bu]:r.GEQUAL,[kp]:r.GREATER,[Bp]:r.NOTEQUAL};function ce(A,S){if(S.type===un&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ue||S.magFilter===Yr||S.magFilter===Ks||S.magFilter===Gn||S.minFilter===Ue||S.minFilter===Yr||S.minFilter===Ks||S.minFilter===Gn)&&At("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,bt[S.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,bt[S.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,bt[S.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,Ae[S.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,Ae[S.minFilter]),S.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,Ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===te||S.minFilter!==Ks&&S.minFilter!==Gn||S.type===un&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function fe(A,S){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",P),I(S));let et=S.source,j=f.get(et);j===void 0&&(j={},f.set(et,j));let rt=X(S);if(rt!==A.__cacheKey){j[rt]===void 0&&(j[rt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,z=!0),j[rt].usedTimes++;let ht=j[A.__cacheKey];ht!==void 0&&(j[A.__cacheKey].usedTimes--,ht.usedTimes===0&&V(S)),A.__cacheKey=rt,A.__webglTexture=j[rt].texture}return z}function Kt(A,S,z){return Math.floor(Math.floor(A/z)/S)}function We(A,S,z,et){let rt=A.updateRanges;if(rt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,z,et,S.data);else{rt.sort((L,J)=>L.start-J.start);let ht=0;for(let L=1;L<rt.length;L++){let J=rt[ht],Y=rt[L],lt=J.start+J.count,st=Kt(Y.start,S.width,4),ot=Kt(J.start,S.width,4);Y.start<=lt+1&&st===ot&&Kt(Y.start+Y.count-1,S.width,4)===st?J.count=Math.max(J.count,Y.start+Y.count-J.start):(++ht,rt[ht]=Y)}rt.length=ht+1;let $=e.getParameter(r.UNPACK_ROW_LENGTH),K=e.getParameter(r.UNPACK_SKIP_PIXELS),at=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,S.width);for(let L=0,J=rt.length;L<J;L++){let Y=rt[L],lt=Math.floor(Y.start/4),st=Math.ceil(Y.count/4),ot=lt%S.width,Rt=Math.floor(lt/S.width),Gt=st,nt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(r.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(r.TEXTURE_2D,0,ot,Rt,Gt,nt,z,et,S.data)}A.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,$),e.pixelStorei(r.UNPACK_SKIP_PIXELS,K),e.pixelStorei(r.UNPACK_SKIP_ROWS,at)}}function Ne(A,S,z){let et=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=r.TEXTURE_3D);let j=fe(A,S),rt=S.source;e.bindTexture(et,A.__webglTexture,r.TEXTURE0+z);let ht=n.get(rt);if(rt.version!==ht.__version||j===!0){if(e.activeTexture(r.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let nt=Wt.getPrimaries(Wt.workingColorSpace),Lt=S.colorSpace===Gi?null:Wt.getPrimaries(S.colorSpace),Ht=S.colorSpace===Gi||nt===Lt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment);let K=v(S.image,!1,i.maxTextureSize);K=Dt(S,K);let at=s.convert(S.format,S.colorSpace),L=s.convert(S.type),J=T(S.internalFormat,at,L,S.normalized,S.colorSpace,S.isVideoTexture);ce(et,S);let Y,lt=S.mipmaps,st=S.isVideoTexture!==!0,ot=ht.__version===void 0||j===!0,Rt=rt.dataReady,Gt=b(S,K);if(S.isDepthTexture)J=x(S.format===Hi,S.type),ot&&(st?e.texStorage2D(r.TEXTURE_2D,1,J,K.width,K.height):e.texImage2D(r.TEXTURE_2D,0,J,K.width,K.height,0,at,L,null));else if(S.isDataTexture)if(lt.length>0){st&&ot&&e.texStorage2D(r.TEXTURE_2D,Gt,J,lt[0].width,lt[0].height);for(let nt=0,Lt=lt.length;nt<Lt;nt++)Y=lt[nt],st?Rt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,L,Y.data):e.texImage2D(r.TEXTURE_2D,nt,J,Y.width,Y.height,0,at,L,Y.data);S.generateMipmaps=!1}else st?(ot&&e.texStorage2D(r.TEXTURE_2D,Gt,J,K.width,K.height),Rt&&We(S,K,at,L)):e.texImage2D(r.TEXTURE_2D,0,J,K.width,K.height,0,at,L,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){st&&ot&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Gt,J,lt[0].width,lt[0].height,K.depth);for(let nt=0,Lt=lt.length;nt<Lt;nt++)if(Y=lt[nt],S.format!==_n)if(at!==null)if(st){if(Rt)if(S.layerUpdates.size>0){let Ht=Nu(Y.width,Y.height,S.format,S.type);for(let gt of S.layerUpdates){let he=Y.data.subarray(gt*Ht/Y.data.BYTES_PER_ELEMENT,(gt+1)*Ht/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,gt,Y.width,Y.height,1,at,he)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,K.depth,at,Y.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,nt,J,Y.width,Y.height,K.depth,0,Y.data,0,0);else At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?Rt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,K.depth,at,L,Y.data):e.texImage3D(r.TEXTURE_2D_ARRAY,nt,J,Y.width,Y.height,K.depth,0,at,L,Y.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{st&&ot&&e.texStorage2D(r.TEXTURE_2D,Gt,J,lt[0].width,lt[0].height);for(let nt=0,Lt=lt.length;nt<Lt;nt++)Y=lt[nt],S.format!==_n?at!==null?st?Rt&&e.compressedTexSubImage2D(r.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Y.data):e.compressedTexImage2D(r.TEXTURE_2D,nt,J,Y.width,Y.height,0,Y.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?Rt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,L,Y.data):e.texImage2D(r.TEXTURE_2D,nt,J,Y.width,Y.height,0,at,L,Y.data)}else if(S.isDataArrayTexture)if(st){if(ot&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Gt,J,K.width,K.height,K.depth),Rt)if(S.layerUpdates.size>0){let nt=Nu(K.width,K.height,S.format,S.type);for(let Lt of S.layerUpdates){let Ht=K.data.subarray(Lt*nt/K.data.BYTES_PER_ELEMENT,(Lt+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Lt,K.width,K.height,1,at,L,Ht)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,at,L,K.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,J,K.width,K.height,K.depth,0,at,L,K.data);else if(S.isData3DTexture)st?(ot&&e.texStorage3D(r.TEXTURE_3D,Gt,J,K.width,K.height,K.depth),Rt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,at,L,K.data)):e.texImage3D(r.TEXTURE_3D,0,J,K.width,K.height,K.depth,0,at,L,K.data);else if(S.isFramebufferTexture){if(ot)if(st)e.texStorage2D(r.TEXTURE_2D,Gt,J,K.width,K.height);else{let nt=K.width,Lt=K.height;for(let Ht=0;Ht<Gt;Ht++)e.texImage2D(r.TEXTURE_2D,Ht,J,nt,Lt,0,at,L,null),nt>>=1,Lt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in r){let nt=r.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),K.parentNode!==nt){nt.appendChild(K),h.add(S),nt.onpaint=Lt=>{let Ht=Lt.changedElements;for(let gt of h)Ht.includes(gt.image)&&(gt.needsUpdate=!0)},nt.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,K);else{let Ht=r.RGBA,gt=r.RGBA,he=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ht,gt,he,K)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(lt.length>0){if(st&&ot){let nt=Bt(lt[0]);e.texStorage2D(r.TEXTURE_2D,Gt,J,nt.width,nt.height)}for(let nt=0,Lt=lt.length;nt<Lt;nt++)Y=lt[nt],st?Rt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,at,L,Y):e.texImage2D(r.TEXTURE_2D,nt,J,at,L,Y);S.generateMipmaps=!1}else if(st){if(ot){let nt=Bt(K);e.texStorage2D(r.TEXTURE_2D,Gt,J,nt.width,nt.height)}Rt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,at,L,K)}else e.texImage2D(r.TEXTURE_2D,0,J,at,L,K);M(S)&&S.mipmapsAutoUpdate===!0&&y(et),ht.__version=rt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function fn(A,S,z){if(S.image.length!==6)return;let et=fe(A,S),j=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+z);let rt=n.get(j);if(j.version!==rt.__version||et===!0){e.activeTexture(r.TEXTURE0+z);let ht=Wt.getPrimaries(Wt.workingColorSpace),$=S.colorSpace===Gi?null:Wt.getPrimaries(S.colorSpace),K=S.colorSpace===Gi||ht===$?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let at=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,J=[];for(let gt=0;gt<6;gt++)!at&&!L?J[gt]=v(S.image[gt],!0,i.maxCubemapSize):J[gt]=L?S.image[gt].image:S.image[gt],J[gt]=Dt(S,J[gt]);let Y=J[0],lt=s.convert(S.format,S.colorSpace),st=s.convert(S.type),ot=T(S.internalFormat,lt,st,S.normalized,S.colorSpace),Rt=S.isVideoTexture!==!0,Gt=rt.__version===void 0||et===!0,nt=j.dataReady,Lt=b(S,Y);ce(r.TEXTURE_CUBE_MAP,S);let Ht;if(S.isDepthTexture){if(ot=x(S.format===Hi,S.type),Gt)if(Rt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,ot,Y.width,Y.height);else for(let gt=0;gt<6;gt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,Y.width,Y.height,0,lt,st,null)}else if(at){Rt&&Gt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Lt,ot,Y.width,Y.height);for(let gt=0;gt<6;gt++){Ht=J[gt].mipmaps;for(let he=0;he<Ht.length;he++){let ze=Ht[he];S.format!==_n?lt!==null?Rt?nt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,he,0,0,ze.width,ze.height,lt,ze.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,he,ot,ze.width,ze.height,0,ze.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,he,0,0,ze.width,ze.height,lt,st,ze.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,he,ot,ze.width,ze.height,0,lt,st,ze.data)}}}else{if(Ht=S.mipmaps,Rt&&Gt){Ht.length>0&&Lt++;let gt=Bt(J[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Lt,ot,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(L){Rt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,J[gt].width,J[gt].height,lt,st,J[gt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,J[gt].width,J[gt].height,0,lt,st,J[gt].data);for(let he=0;he<Ht.length;he++){let qi=Ht[he].image[gt].image;Rt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,he+1,0,0,qi.width,qi.height,lt,st,qi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,he+1,ot,qi.width,qi.height,0,lt,st,qi.data)}}else{Rt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,lt,st,J[gt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,lt,st,J[gt]);for(let he=0;he<Ht.length;he++){let ze=Ht[he];Rt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,he+1,0,0,lt,st,ze.image[gt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,he+1,ot,lt,st,ze.image[gt])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),rt.__version=j.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function be(A,S,z,et,j,rt){let ht=s.convert(z.format,z.colorSpace),$=s.convert(z.type),K=T(z.internalFormat,ht,$,z.normalized,z.colorSpace),at=n.get(S),L=n.get(z);if(L.__renderTarget=S,!at.__hasExternalTextures){let J=Math.max(1,S.width>>rt),Y=Math.max(1,S.height>>rt);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?e.texImage3D(j,rt,K,J,Y,S.depth,0,ht,$,null):e.texImage2D(j,rt,K,J,Y,0,ht,$,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),ft(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,et,j,L.__webglTexture,0,Me(S)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,et,j,L.__webglTexture,rt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Qn(A,S,z){if(r.bindRenderbuffer(r.RENDERBUFFER,A),S.depthBuffer){let et=S.depthTexture,j=et&&et.isDepthTexture?et.type:null,rt=x(S.stencilBuffer,j),ht=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ft(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Me(S),rt,S.width,S.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Me(S),rt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,rt,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ht,r.RENDERBUFFER,A)}else{let et=S.textures;for(let j=0;j<et.length;j++){let rt=et[j],ht=s.convert(rt.format,rt.colorSpace),$=s.convert(rt.type),K=T(rt.internalFormat,ht,$,rt.normalized,rt.colorSpace);ft(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Me(S),K,S.width,S.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Me(S),K,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,K,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Be(A,S,z){let et=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(S.depthTexture);j.__renderTarget=S;let rt=et?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||rt.width!==S.width||rt.height!==S.height)&&(rt.width=S.width,rt.height=S.height,S.depthTexture.needsUpdate=!0),et?pt(S.depthTexture,0):it(S.depthTexture,0);let ht=j.__webglTexture,$=Me(S),K=et?r.TEXTURE_CUBE_MAP_POSITIVE_X+z:r.TEXTURE_2D,at=S.depthTexture.format===Hi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ii)ft(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,K,ht,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,at,K,ht,0);else if(S.depthTexture.format===Hi)ft(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,K,ht,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,at,K,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ln(A){let S=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=et}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let et=0;et<6;et++)Be(S.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?Be(S.__webglFramebuffer[0],A,0):Be(S.__webglFramebuffer,A,0);else if(z){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=r.createRenderbuffer(),Qn(S.__webglDepthbuffer[et],A,!1);else{let j=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer[et];r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,rt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),Qn(S.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,rt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Nn(A,S,z){let et=n.get(A);S!==void 0&&be(et.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&Ln(A)}function Dn(A){let S=A.texture,z=n.get(A),et=n.get(S);A.addEventListener("dispose",D),I(A);let j=A.textures,rt=A.isWebGLCubeRenderTarget===!0,ht=j.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=r.createTexture()),et.__version=S.version,o.memory.textures++),rt){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let K=0;K<S.mipmaps.length;K++)z.__webglFramebuffer[$][K]=r.createFramebuffer()}else z.__webglFramebuffer[$]=r.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)z.__webglFramebuffer[$]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(ht)for(let $=0,K=j.length;$<K;$++){let at=n.get(j[$]);at.__webglTexture===void 0&&(at.__webglTexture=r.createTexture(),o.memory.textures++)}if(A.samples>0&&ft(A)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let K=j[$];z.__webglColorRenderbuffer[$]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let at=s.convert(K.format,K.colorSpace),L=s.convert(K.type),J=T(K.internalFormat,at,L,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Y=Me(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,Y,J,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,z.__webglColorRenderbuffer[$])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),Qn(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(rt){e.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture),ce(r.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)be(z.__webglFramebuffer[$][K],A,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else be(z.__webglFramebuffer[$],A,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(S)?y(r.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let $=0,K=j.length;$<K;$++){let at=j[$],L=n.get(at),J=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(J,L.__webglTexture),ce(J,at),be(z.__webglFramebuffer,A,at,r.COLOR_ATTACHMENT0+$,J,0),M(at)&&y(J)}e.unbindTexture()}else{let $=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),ce($,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)be(z.__webglFramebuffer[K],A,S,r.COLOR_ATTACHMENT0,$,K);else be(z.__webglFramebuffer,A,S,r.COLOR_ATTACHMENT0,$,0);M(S)?y($):S.mipmaps.length>0&&r.texParameteri($,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Ln(A)}function F(A){let S=A.textures;for(let z=0,et=S.length;z<et;z++){let j=S[z];if(M(j)&&j.mipmapsAutoUpdate===!0){let rt=E(A),ht=n.get(j).__webglTexture;e.bindTexture(rt,ht),y(rt),e.unbindTexture()}}}let Un=[];function ve(A){if(A.samples>0){if(ft(A)===!1){let S=A.textures,z=A.width,et=A.height,j=r.COLOR_BUFFER_BIT,rt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=n.get(A),$=S.length>1;if($)for(let at=0;at<S.length;at++)e.bindFramebuffer(r.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,ht.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let at=0;at<S.length;at++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),$){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ht.__webglColorRenderbuffer[at]);let L=n.get(S[at]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,L,0)}r.blitFramebuffer(0,0,z,et,0,0,z,et,j,r.NEAREST),l===!0&&(Un.length=0,Un.push(r.COLOR_ATTACHMENT0+at),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Un.push(rt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Un))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),$)for(let at=0;at<S.length;at++){e.bindFramebuffer(r.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,ht.__webglColorRenderbuffer[at]);let L=n.get(S[at]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,ht.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.TEXTURE_2D,L,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function Me(A){return Math.min(i.maxSamples,A.samples)}function ft(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function De(A){let S=o.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function Dt(A,S){let z=A.colorSpace,et=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==an&&z!==Gi&&(Wt.getTransfer(z)===ae?(et!==_n||j!==xn)&&At("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",z)),S}function Bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=Q,this.getTextureUnits=Z,this.setTextureUnits=mt,this.setTexture2D=it,this.setTexture2DArray=vt,this.setTexture3D=Pt,this.setTextureCube=pt,this.rebindTextures=Nn,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Ln,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ft,this.dispose=O}function BM(r,t){function e(n,i=Gi){let s,o=Wt.getTransfer(i);if(n===xn)return r.UNSIGNED_BYTE;if(n===Bl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===pu)return r.BYTE;if(n===mu)return r.SHORT;if(n===$r)return r.UNSIGNED_SHORT;if(n===kl)return r.INT;if(n===jn)return r.UNSIGNED_INT;if(n===un)return r.FLOAT;if(n===Tn)return r.HALF_FLOAT;if(n===_u)return r.ALPHA;if(n===yu)return r.RGB;if(n===_n)return r.RGBA;if(n===Ii)return r.DEPTH_COMPONENT;if(n===Hi)return r.DEPTH_STENCIL;if(n===Hl)return r.RED;if(n===Gl)return r.RED_INTEGER;if(n===as)return r.RG;if(n===Vl)return r.RG_INTEGER;if(n===Wl)return r.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===na)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===na)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===ql||n===Yl||n===$l)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===Zl||n===Jl||n===jl||n===Ql||n===oa||n===tc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Kl||n===Zl)return o===ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Jl)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===jl)return s.COMPRESSED_R11_EAC;if(n===Ql)return s.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return s.COMPRESSED_RG11_EAC;if(n===tc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ec)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===xc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===mc)return o===ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===yc||n===aa||n===vc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===_c)return s.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var zM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,HM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:zM,fragmentShader:HM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ct(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends Zn{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Gu,g={},v=e.getContextAttributes(),M=null,y=null,E=[],T=[],x=new It,b=null,I=null,R=new Ie;R.viewport=new ue;let P=new Ie;P.viewport=new ue;let D=[R,P],k=new Pl,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let it=E[X];return it===void 0&&(it=new Fr,E[X]=it),it.getTargetRaySpace()},this.getControllerGrip=function(X){let it=E[X];return it===void 0&&(it=new Fr,E[X]=it),it.getGripSpace()},this.getHand=function(X){let it=E[X];return it===void 0&&(it=new Fr,E[X]=it),it.getHandSpace()};function G(X){let it=T.indexOf(X.inputSource);if(it===-1)return;let vt=E[it];vt!==void 0&&(vt.update(X.inputSource,X.frame,c||o),vt.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",tt);for(let X=0;X<E.length;X++){let it=T[X];it!==null&&(T[X]=null,E[X].disconnect(it))}C=null,O=null,m.reset();for(let X in g)delete g[X];if(t.setRenderTarget(M),f=null,d=null,h=null,i=null,y=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),I!==null){let X=I.camera;X.fov=I.fov,X.zoom=I.zoom,X.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&At("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&At("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",V),i.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Pt=null,pt=null;v.depth&&(pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?Hi:Ii,Pt=v.stencil?Zs:jn);let bt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(bt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ln(d.textureWidth,d.textureHeight,{format:_n,type:xn,depthTexture:new Ni(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ln(f.framebufferWidth,f.framebufferHeight,{format:_n,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Tt.setContext(i),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(X){for(let it=0;it<X.removed.length;it++){let vt=X.removed[it],Pt=T.indexOf(vt);Pt>=0&&(T[Pt]=null,E[Pt].disconnect(vt))}for(let it=0;it<X.added.length;it++){let vt=X.added[it],Pt=T.indexOf(vt);if(Pt===-1){for(let bt=0;bt<E.length;bt++)if(bt>=T.length){T.push(vt),Pt=bt;break}else if(T[bt]===null){T[bt]=vt,Pt=bt;break}if(Pt===-1)break}let pt=E[Pt];pt&&pt.connect(vt)}}function q(X,it){it===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(it.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let it=X.near,vt=X.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),k.near=P.near=R.near=it,k.far=P.far=R.far=vt,(C!==k.near||O!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),C=k.near,O=k.far),k.layers.mask=X.layers.mask|6,R.layers.mask=k.layers.mask&-5,P.layers.mask=k.layers.mask&-3;let Pt=X.parent,pt=k.cameras;q(k,Pt);for(let bt=0;bt<pt.length;bt++)q(pt[bt],Pt);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&X.isPerspectiveCamera&&(I={camera:X,fov:X.fov,zoom:X.zoom}),Q(X,k,Pt)};function Q(X,it,vt){vt===null?X.matrix.copy(it.matrixWorld):(X.matrix.copy(vt.matrixWorld),X.matrix.invert(),X.matrix.multiply(it.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ls*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(X){return g[X]};let Z=null;function mt(X,it){if(u=it.getViewerPose(c||o),p=it,u!==null){let vt=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Pt=!1;vt.length!==k.cameras.length&&(k.cameras.length=0,Pt=!0);for(let Ut=0;Ut<vt.length;Ut++){let ce=vt[Ut],fe=null;if(f!==null)fe=f.getViewport(ce);else{let We=h.getViewSubImage(d,ce);fe=We.viewport,Ut===0&&(t.setRenderTargetTextures(y,We.colorTexture,We.depthStencilTexture),t.setRenderTarget(y))}let Kt=D[Ut];Kt===void 0&&(Kt=new Ie,Kt.layers.enable(Ut),Kt.viewport=new ue,D[Ut]=Kt),Kt.matrix.fromArray(ce.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(ce.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(fe.x,fe.y,fe.width,fe.height),Ut===0&&(k.matrix.copy(Kt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Pt===!0&&k.cameras.push(Kt)}let pt=i.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Ut=h.getDepthInformation(vt[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,i.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let Ut=0;Ut<vt.length;Ut++){let ce=vt[Ut].camera;if(ce){let fe=g[ce];fe||(fe=new Wo,g[ce]=fe);let Kt=h.getCameraImage(ce);fe.sourceTexture=Kt}}}}for(let vt=0;vt<E.length;vt++){let Pt=T[vt],pt=E[vt];Pt!==null&&pt!==void 0&&pt.update(Pt,it,c||o)}Z&&Z(X,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),p=null}let Tt=new gm;Tt.setAnimationLoop(mt),this.setAnimationLoop=function(X){Z=X},this.dispose=function(){}}},GM=new Nt,Em=new kt;Em.set(-1,0,0,0,1,0,0,0,1);function VM(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Iu(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),h(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),_(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===qe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===qe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(GM.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Em),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function WM(r,t,e,n){let i={},s={};function o(v,M){let y=M.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,M){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(v,E);let T=t.render.frame;s[v.id]!==T&&(c(v),s[v.id]=T)}function l(v){let M=r.createBuffer(),y=v.__size,E=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,y,E),r.bindBuffer(r.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],y=v.uniforms,E=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let T=0,x=y.length;T<x;T++){let b=y[T];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)u(b[I],T,I,E);else u(b,T,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(v,M,y,E){if(d(v,M,y,E)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let R=x[I],P=_(R,!0);h(R,v.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,T,v.__data)}}function h(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function d(v,M,y,E){let T=v.value,x=M+"_"+y;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let b=E[x],I=!1;for(let R=0;R<T.length;R++)f(T[R],b,R)===!0&&(I=!0);return I}return f(T,E,x)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let E=M[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,E=16;for(let x=0,b=M.length;x<b;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,P=I.length;R<P;R++){let D=I[R],k=Array.isArray(D.value)?D.value:[D.value],C=Array.isArray(M[x])||Array.isArray(D.value),O=y;for(let V=0,tt=k.length;V<tt;V++){let q=k[V],Q=_(q,C),Z=y%E,mt=Z%Q.boundary,Tt=Z+mt;y+=mt,Tt!==0&&E-Tt<Q.storage&&(y+=E-Tt),V===0&&(O=y),y+=Q.storage}let G=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new G((y-O)/Float32Array.BYTES_PER_ELEMENT),D.__offset=O}}let T=y%E;return T>0&&(y+=E-T),v.__size=y,v.__cache={},this}function _(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?At("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):At("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function g(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:o,update:a,dispose:g}}var XM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function qM(){return ui===null&&(ui=new ns(XM,16,16,as,Tn),ui.name="DFG_LUT",ui.minFilter=Ue,ui.magFilter=Ue,ui.wrapS=kn,ui.wrapT=kn,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var Ac=class{constructor(t={}){let{canvas:e=zp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([Wl,Vl,Gl]),g=new Set([xn,jn,$r,Zs,Bl,zl]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,T=null,x=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,D=null,k=null,C=null,O=null;this._outputColorSpace=_e;let G=0,V=0,tt=null,q=-1,Q=null,Z=new ue,mt=new ue,Tt=null,X=new dt(0),it=0,vt=e.width,Pt=e.height,pt=1,bt=null,Ae=null,Ut=new ue(0,0,vt,Pt),ce=new ue(0,0,vt,Pt),fe=!1,Kt=new is,We=new yl,Ne=!1,fn=!1,be=new Nt,Qn=new U,Be=new ue,Ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nn=!1;function Dn(){return tt===null?pt:1}let F=n;function Un(w,N){return e.getContext(w,N)}let ve,Me,ft,De,Dt,Bt,A,S,z,et,j,rt,ht,$,K,at,L,J,Y,lt,st,ot,Rt;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",gt,!1),F===null){let N="webgl2";if(F=Un(N,w),F===null)throw Un(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(w){throw e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ft("WebGLRenderer: "+w.message),w}function Gt(){ve=new iv(F),ve.init(),st=new BM(F,ve),Me=new qy(F,ve,t,st),ft=new OM(F,ve),Me.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),k=F.createFramebuffer(),C=F.createFramebuffer(),O=F.createFramebuffer(),De=new ov(F),Dt=new SM,Bt=new kM(F,ve,ft,Dt,Me,st,De),A=new nv(R),S=new lx(F),ot=new Wy(F,S),z=new sv(F,S,De,ot),et=new lv(F,z,S,ot,De),J=new av(F,Me,Bt),K=new Yy(Dt),j=new bM(R,A,ve,Me,ot,K),rt=new VM(R,Dt),ht=new TM,$=new PM(ve),L=new Vy(R,A,ft,et,p,l),at=new FM(R,et,Me),Rt=new WM(F,De,Me,ft),Y=new Xy(F,ve,De),lt=new rv(F,ve,De),De.programs=j.programs,R.capabilities=Me,R.extensions=ve,R.properties=Dt,R.renderLists=ht,R.shadowMap=at,R.state=ft,R.info=De}_!==xn&&(I=new hv(_,e.width,e.height,a,i,s));let nt=new Vu(R,F);this.xr=nt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=ve.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ve.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(w){w!==void 0&&(pt=w,this.setSize(vt,Pt,!1))},this.getSize=function(w){return w.set(vt,Pt)},this.setSize=function(w,N,W=!0){if(nt.isPresenting){At("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=w,Pt=N,e.width=Math.floor(w*pt),e.height=Math.floor(N*pt),W===!0&&(e.style.width=w+"px",e.style.height=N+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(vt*pt,Pt*pt).floor()},this.setDrawingBufferSize=function(w,N,W){vt=w,Pt=N,pt=W,e.width=Math.floor(w*W),e.height=Math.floor(N*W),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(_===xn){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){At("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Z)},this.getViewport=function(w){return w.copy(Ut)},this.setViewport=function(w,N,W,B){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,N,W,B),ft.viewport(Z.copy(Ut).multiplyScalar(Dn()).round())},this.getScissor=function(w){return w.copy(ce)},this.setScissor=function(w,N,W,B){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,N,W,B),ft.scissor(mt.copy(ce).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(w){ft.setScissorTest(fe=w)},this.setOpaqueSort=function(w){bt=w},this.setTransparentSort=function(w){Ae=w},this.getClearColor=function(w){return w.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,W=!0){let B=0;if(w){let H=!1;if(tt!==null){let ut=tt.texture.format;H=m.has(ut)}if(H){let ut=tt.texture.type,Mt=g.has(ut),ct=L.getClearColor(),_t=L.getClearAlpha(),Et=ct.r,zt=ct.g,Zt=ct.b;Mt?(v[0]=Et,v[1]=zt,v[2]=Zt,v[3]=_t,F.clearBufferuiv(F.COLOR,0,v)):(M[0]=Et,M[1]=zt,M[2]=Zt,M[3]=_t,F.clearBufferiv(F.COLOR,0,M))}else B|=F.COLOR_BUFFER_BIT}N&&(B|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),L.dispose(),ht.dispose(),$.dispose(),Bt.dispose(),Dt.dispose(),A.dispose(),et.dispose(),z.dispose(),ot.dispose(),Rt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Gd),nt.removeEventListener("sessionend",Vd),ms.stop()};function Lt(w){w.preventDefault(),Io("WebGLRenderer: Context Lost."),P=!0}function Ht(){Io("WebGLRenderer: Context Restored."),P=!1;let w=De.autoReset,N=at.enabled,W=at.autoUpdate,B=at.needsUpdate,H=at.type;Gt(),De.autoReset=w,at.enabled=N,at.autoUpdate=W,at.needsUpdate=B,at.type=H}function gt(w){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function he(w){let N=w.target;N.removeEventListener("dispose",he),ze(N)}function ze(w){qi(w),Dt.remove(w)}function qi(w){let N=Dt.get(w).programs;N!==void 0&&(N.forEach(function(W){j.releaseProgram(W)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,W,B,H,ut){N===null&&(N=Ln);let Mt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ct=eg(w,N,W,B,H);ft.setMaterial(B,Mt);let _t=W.index,Et=1;if(B.wireframe===!0){if(_t=z.getWireframeAttribute(W),_t===void 0)return;Et=2}let zt=W.drawRange,Zt=W.attributes.position,St=zt.start*Et,Jt=(zt.start+zt.count)*Et;ut!==null&&(St=Math.max(St,ut.start*Et),Jt=Math.min(Jt,(ut.start+ut.count)*Et)),_t!==null?(St=Math.max(St,0),Jt=Math.min(Jt,_t.count)):Zt!=null&&(St=Math.max(St,0),Jt=Math.min(Jt,Zt.count));let Re=Jt-St;if(Re<0||Re===1/0)return;ot.setup(H,B,ct,W,_t);let xe,pe=Y;if(_t!==null&&(xe=S.get(_t),pe=lt,pe.setIndex(xe)),H.isMesh)B.wireframe===!0?(ft.setLineWidth(B.wireframeLinewidth*Dn()),pe.setMode(F.LINES)):pe.setMode(F.TRIANGLES);else if(H.isLine){let $e=B.linewidth;$e===void 0&&($e=1),ft.setLineWidth($e*Dn()),H.isLineSegments?pe.setMode(F.LINES):H.isLineLoop?pe.setMode(F.LINE_LOOP):pe.setMode(F.LINE_STRIP)}else H.isPoints?pe.setMode(F.POINTS):H.isSprite&&pe.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))pe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let $e=H._multiDrawStarts,wt=H._multiDrawCounts,rn=H._multiDrawCount,se=_t?S.get(_t).bytesPerElement:1,gs=Dt.get(B).currentProgram.getUniforms();for(let Ke=0;Ke<rn;Ke++)gs.setValue(F,"_gl_DrawID",Ke),pe.render($e[Ke]/se,wt[Ke])}else if(H.isInstancedMesh)pe.renderInstances(St,Re,H.count);else if(W.isInstancedBufferGeometry){let $e=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wt=Math.min(W.instanceCount,$e);pe.renderInstances(St,Re,wt)}else pe.render(St,Re)};function Hd(w,N,W,B){D!==null&&w.isNodeMaterial&&D.setObject(B,w),Ne===!0&&K.setState(w,W,!1),w.transparent===!0&&w.side===Ee&&w.forceSinglePass===!1?(w.side=qe,w.needsUpdate=!0,ao(w,N,B),w.side=li,w.needsUpdate=!0,ao(w,N,B),w.side=Ee):ao(w,N,B)}this.compile=function(w,N,W=null){W===null&&(W=w),D!==null&&D.renderStart(w,N,W),T=$.get(W),T.init(N),b.push(T),W.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),w!==W&&w.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),fn=this.localClippingEnabled,Ne=K.init(this.clippingPlanes,fn),Ne===!0&&K.setGlobalState(this.clippingPlanes,N),D!==null&&at.render(T.state.shadowsArray,W,N);let B=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ut=H.material;if(ut)if(Array.isArray(ut))for(let Mt=0;Mt<ut.length;Mt++){let ct=ut[Mt];Hd(ct,W,N,H),B.add(ct)}else Hd(ut,W,N,H),B.add(ut)}),T=b.pop(),D!==null&&D.renderEnd(),B},this.compileAsync=function(w,N,W=null){let B=this.compile(w,N,W);return new Promise(H=>{function ut(){if(B.forEach(function(Mt){let _t=Dt.get(Mt).currentProgram;(_t===void 0||_t.isReady())&&B.delete(Mt)}),B.size===0){H(w);return}setTimeout(ut,10)}ve.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let lh=null;function Q0(w){lh&&lh(w)}function Gd(){ms.stop()}function Vd(){ms.start()}let ms=new gm;ms.setAnimationLoop(Q0),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(w){lh=w,nt.setAnimationLoop(w),w===null?ms.stop():ms.start()},nt.addEventListener("sessionstart",Gd),nt.addEventListener("sessionend",Vd),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(w,N);let W=nt.enabled===!0&&nt.isPresenting===!0,B=I!==null&&(tt===null||W)&&I.begin(R,tt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,N,tt),T=$.get(w,b.length),T.init(N),T.state.textureUnits=Bt.getTextureUnits(),b.push(T),be.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?We.setFromArrayCamera(N):Kt.setFromProjectionMatrix(be,Bn,N.reversedDepth),fn=this.localClippingEnabled,Ne=K.init(this.clippingPlanes,fn),E=ht.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Mt=R.xr.getDepthSensingMesh();Mt!==null&&ch(Mt,N,-1/0,R.sortObjects)}ch(w,N,0,R.sortObjects),E.finish(),D!==null&&D.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(bt,Ae),Nn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Nn&&L.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&K.beginShadows();let H=T.state.shadowsArray;if(at.render(H,w,N),Ne===!0&&K.endShadows(),(B&&I.hasRenderPass())===!1){let Mt=E.opaque,ct=E.transmissive;if(T.setupLights(),N.isArrayCamera){let _t=N.cameras;if(ct.length>0)for(let Et=0,zt=_t.length;Et<zt;Et++){let Zt=_t[Et];Xd(Mt,ct,w,Zt)}Nn&&L.render(w);for(let Et=0,zt=_t.length;Et<zt;Et++){let Zt=_t[Et];Wd(E,w,Zt,Zt.viewport)}}else ct.length>0&&Xd(Mt,ct,w,N),Nn&&L.render(w),Wd(E,w,N)}tt!==null&&V===0&&(Bt.updateMultisampleRenderTarget(tt),Bt.updateRenderTargetMipmap(tt)),B&&I.end(R),w.isScene===!0&&w.onAfterRender(R,w,N),ot.resetDefaultState(),q=-1,Q=null,b.pop(),b.length>0?(T=b[b.length-1],Bt.setTextureUnits(T.state.textureUnits),Ne===!0&&K.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,D!==null&&D.renderEnd()};function ch(w,N,W,B){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Mt=N.isArrayCamera?We:Kt;if(!w.frustumCulled||w.intersectsFrustum(Mt)){B&&Be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(be);let ct=et.update(w),_t=w.material;_t.visible&&E.push(w,ct,_t,W,Be.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let Mt=N.isArrayCamera?We:Kt;if(!w.frustumCulled||w.intersectsFrustum(Mt)){let ct=et.update(w),_t=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Be.copy(w.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Be.copy(ct.boundingSphere.center)),Be.applyMatrix4(w.matrixWorld).applyMatrix4(be)),Array.isArray(_t)){let Et=ct.groups;for(let zt=0,Zt=Et.length;zt<Zt;zt++){let St=Et[zt],Jt=_t[St.materialIndex];Jt&&Jt.visible&&E.push(w,ct,Jt,W,Be.z,St,N)}}else _t.visible&&E.push(w,ct,_t,W,Be.z,null,N)}}}let ut=w.children;for(let Mt=0,ct=ut.length;Mt<ct;Mt++)ch(ut[Mt],N,W,B)}function Wd(w,N,W,B){let{opaque:H,transmissive:ut,transparent:Mt}=w;T.setupLightsView(W),Ne===!0&&K.setGlobalState(R.clippingPlanes,W),B&&ft.viewport(Z.copy(B)),H.length>0&&wa(H,N,W),ut.length>0&&wa(ut,N,W),Mt.length>0&&wa(Mt,N,W),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Xd(w,N,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let St=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new ln(1,1,{generateMipmaps:!0,type:St?Tn:xn,minFilter:Gn,samples:Math.max(4,Me.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let ut=T.state.transmissionRenderTarget[B.id],Mt=B.viewport||Z;ut.setSize(Mt.z*R.transmissionResolutionScale,Mt.w*R.transmissionResolutionScale);let ct=R.getRenderTarget(),_t=R.getActiveCubeFace(),Et=R.getActiveMipmapLevel();R.setRenderTarget(ut),R.getClearColor(X),it=R.getClearAlpha(),it<1&&R.setClearColor(16777215,.5),R.clear(),Nn&&L.render(W);let zt=R.toneMapping;R.toneMapping=ci;let Zt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),Ne===!0&&K.setGlobalState(R.clippingPlanes,B),wa(w,W,B),Bt.updateMultisampleRenderTarget(ut),Bt.updateRenderTargetMipmap(ut),ve.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Jt=0,Re=N.length;Jt<Re;Jt++){let xe=N[Jt],{object:pe,geometry:$e,material:wt,group:rn}=xe;if(wt.side===Ee&&pe.layers.test(B.layers)){let se=wt.side;wt.side=qe,wt.needsUpdate=!0,qd(pe,W,B,$e,wt,rn),wt.side=se,wt.needsUpdate=!0,St=!0}}St===!0&&(Bt.updateMultisampleRenderTarget(ut),Bt.updateRenderTargetMipmap(ut))}R.setRenderTarget(ct,_t,Et),R.setClearColor(X,it),Zt!==void 0&&(B.viewport=Zt),R.toneMapping=zt}function wa(w,N,W){let B=N.isScene===!0?N.overrideMaterial:null;for(let H=0,ut=w.length;H<ut;H++){let Mt=w[H],{object:ct,geometry:_t,group:Et}=Mt,zt=Mt.material;zt.allowOverride===!0&&B!==null&&(zt=B),ct.layers.test(W.layers)&&qd(ct,N,W,_t,zt,Et)}}function qd(w,N,W,B,H,ut){D!==null&&H.isNodeMaterial&&D.setObject(w,H),w.onBeforeRender(R,N,W,B,H,ut),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(R,N,W,B,w,ut),H.transparent===!0&&H.side===Ee&&H.forceSinglePass===!1?(H.side=qe,H.needsUpdate=!0,R.renderBufferDirect(W,N,B,H,w,ut),H.side=li,H.needsUpdate=!0,R.renderBufferDirect(W,N,B,H,w,ut),H.side=Ee):R.renderBufferDirect(W,N,B,H,w,ut),w.onAfterRender(R,N,W,B,H,ut)}function Yd(w){let N=0;for(let W of w)W.texture!==null&&N++;return N}function ao(w,N,W){N.isScene!==!0&&(N=Ln);let B=Dt.get(w),H=T.state.lights,ut=T.state.shadowsArray,Mt=H.state.version,ct=j.getParameters(w,H.state,ut,N,W,T.state.lightProbeGridArray),_t=j.getProgramCacheKey(ct),Et=B.programs;B.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,B.fog=N.fog;let zt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;B.envMap=A.get(w.envMap||B.environment,zt),B.envMapRotation=B.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Et===void 0&&(w.addEventListener("dispose",he),Et=new Map,B.programs=Et,B.programVariants=new Map);let Zt=Et.get(_t);if(Zt!==void 0){if(B.currentProgram===Zt&&B.lightsStateVersion===Mt)return Kd(w,ct),Zt}else ct.uniforms=j.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,W,ct),w.onBeforeCompile(ct,R),Zt=j.acquireProgram(ct,_t),Et.set(_t,Zt),B.uniforms=ct.uniforms;let St=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(St.clippingPlanes=K.uniform),Kd(w,ct),B.needsLights=ig(w),B.lightsStateVersion=Mt,B.needsLights&&(St.ambientLightColor.value=H.state.ambient,St.lightProbe.value=H.state.probe,St.sunLights.value=H.state.sun,St.sunLightShadows.value=H.state.sunShadow,St.directionalLights.value=H.state.directional,St.directionalLightShadows.value=H.state.directionalShadow,St.spotLights.value=H.state.spot,St.spotLightShadows.value=H.state.spotShadow,St.rectAreaLights.value=H.state.rectArea,St.ltc_1.value=H.state.rectAreaLTC1,St.ltc_2.value=H.state.rectAreaLTC2,St.pointLights.value=H.state.point,St.pointLightShadows.value=H.state.pointShadow,St.hemisphereLights.value=H.state.hemi,St.sunShadowMatrix.value=H.state.sunShadowMatrix,St.sunShadowCascade.value=H.state.sunShadowCascade,St.directionalShadowMatrix.value=H.state.directionalShadowMatrix,St.spotLightMatrix.value=H.state.spotLightMatrix,St.spotLightMap.value=H.state.spotLightMap,St.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=Yd(T.state.lightProbeGridArray),B.currentProgram=Zt,B.uniformsList=null,Zt}function tg(w,N,W,B,H){let ut=Dt.get(w),Mt=ut.currentProgram.id+","+B+","+H,ct=ut.programVariants.get(Mt);return ct===void 0?(ct=ao(w,N,W),ut.programVariants.set(Mt,ct)):(ut.currentProgram=ct,ut.uniformsList=null,ut.outputColorSpace=B,ut.toneMapping=H),ct}function $d(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Zr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Kd(w,N){let W=Dt.get(w);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function eg(w,N,W,B,H){N.isScene!==!0&&(N=Ln),Bt.resetTextureUnits();let ut=N.fog,Mt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?N.environment:null,ct=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Wt.workingColorSpace,_t=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Et=A.get(B.envMap||Mt,_t),zt=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Zt=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),St=!!W.morphAttributes.position,Jt=!!W.morphAttributes.normal,Re=!!W.morphAttributes.color,xe=ci;B.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(xe=R.toneMapping);let pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,$e=pe!==void 0?pe.length:0,wt=Dt.get(B),rn=T.state.lights;if(Ne===!0&&(fn===!0||w!==Q)){let Se=w===Q&&B.id===q;K.setState(B,w,Se)}let se=!1,gs=!1;B.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==rn.state.version||H.isBatchedMesh&&wt.batching===!1||!H.isBatchedMesh&&wt.batching===!0||H.isBatchedMesh&&wt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&wt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&wt.instancing===!1||!H.isInstancedMesh&&wt.instancing===!0||H.isSkinnedMesh&&wt.skinning===!1||!H.isSkinnedMesh&&wt.skinning===!0||H.isInstancedMesh&&wt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&wt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&wt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&wt.instancingMorph===!1&&H.morphTexture!==null||wt.envMap!==Et||B.fog===!0&&wt.fog!==ut||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==K.numPlanes||wt.numIntersection!==K.numIntersection)||wt.vertexAlphas!==zt||wt.vertexTangents!==Zt||wt.morphTargets!==St||wt.morphNormals!==Jt||wt.morphColors!==Re||wt.morphTargetsCount!==$e||wt.numLightProbeGrids!==Yd(T.state.lightProbeGridArray)?se=!0:(wt.outputColorSpace!==ct||wt.toneMapping!==xe)&&(gs=!0):(se=!0,wt.__version=B.version);let Ke=wt.currentProgram;(se===!0||gs===!0)&&(Ke=gs===!0?tg(B,N,H,ct,xe):ao(B,N,H),D&&B.isNodeMaterial&&D.onUpdateProgram(B,Ke,wt));let Ta=!1,Yi=!1,xs=!1,ee=Ke.getUniforms(),Xe=wt.uniforms;if(ft.useProgram(Ke.program)&&(Ta=!0,Yi=!0,xs=!0),B.id!==q&&(q=B.id,Yi=!0),Ta||Q!==w){ft.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ee.setValue(F,"projectionMatrix",w.projectionMatrix),ee.setValue(F,"viewMatrix",w.matrixWorldInverse);let He=ee.map.cameraPosition;He!==void 0&&He.setValue(F,Qn.setFromMatrixPosition(w.matrixWorld)),Me.logarithmicDepthBuffer&&ee.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ee.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,Yi=!0,xs=!0)}if(wt.needsLights&&(rn.state.sunShadowMap.length>0&&ee.setValue(F,"sunShadowMap",rn.state.sunShadowMap,Bt),rn.state.directionalShadowMap.length>0&&ee.setValue(F,"directionalShadowMap",rn.state.directionalShadowMap,Bt),rn.state.spotShadowMap.length>0&&ee.setValue(F,"spotShadowMap",rn.state.spotShadowMap,Bt),rn.state.pointShadowMap.length>0&&ee.setValue(F,"pointShadowMap",rn.state.pointShadowMap,Bt)),H.isSkinnedMesh){ee.setOptional(F,H,"bindMatrix"),ee.setOptional(F,H,"bindMatrixInverse");let Se=H.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),ee.setValue(F,"boneTexture",Se.boneTexture,Bt))}H.isBatchedMesh&&(ee.setOptional(F,H,"batchingTexture"),ee.setValue(F,"batchingTexture",H._matricesTexture,Bt),ee.setOptional(F,H,"batchingIdTexture"),ee.setValue(F,"batchingIdTexture",H._indirectTexture,Bt),ee.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&ee.setValue(F,"batchingColorTexture",H._colorsTexture,Bt));let Wn=W.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&J.update(H,W,Ke),(Yi||wt.receiveShadow!==H.receiveShadow)&&(wt.receiveShadow=H.receiveShadow,ee.setValue(F,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&N.environment!==null&&(Xe.envMapIntensity.value=N.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=qM()),Yi){if(ee.setValue(F,"toneMappingExposure",R.toneMappingExposure),wt.needsLights&&ng(Xe,xs),ut&&B.fog===!0&&rt.refreshFogUniforms(Xe,ut),rt.refreshMaterialUniforms(Xe,B,pt,Pt,T.state.transmissionRenderTarget[w.id]),wt.needsLights&&wt.numLightProbeGrids>0){let Se=y,He=0;for(let yi of T.state.lightProbeGridArray)yi.texture!==null&&(Se.textures[He]=yi.texture,Se.min[He]=yi.boundingBox.min,Se.max[He]=yi.boundingBox.max,Se.resolution[He]=yi.resolution,He++);for(let yi in Se)Se[yi].length=He;Xe.probesSH.value=Se.textures,Xe.probesMin.value=Se.min,Xe.probesMax.value=Se.max,Xe.probesResolution.value=Se.resolution}Zr.upload(F,$d(wt),Xe,Bt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Zr.upload(F,$d(wt),Xe,Bt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ee.setValue(F,"center",H.center),ee.setValue(F,"modelViewMatrix",H.modelViewMatrix),ee.setValue(F,"normalMatrix",H.normalMatrix),ee.setValue(F,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let Se=B.uniformsGroups;for(let He=0,yi=Se.length;He<yi;He++){let Jd=Se[He];Rt.update(Jd,Ke),Rt.bind(Jd,Ke)}}return Ke}function ng(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function ig(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(w,N,W){let B=Dt.get(w);B.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Dt.get(w.texture).__webglTexture=N,Dt.get(w.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let W=Dt.get(w);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,W=0){tt=w,G=N,V=W;let B=null,H=!1,ut=!1;if(w){let ct=Dt.get(w);if(ct.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(F.FRAMEBUFFER,ct.__webglFramebuffer),Z.copy(w.viewport),mt.copy(w.scissor),Tt=w.scissorTest,ft.viewport(Z),ft.scissor(mt),ft.setScissorTest(Tt),q=-1;return}else if(ct.__webglFramebuffer===void 0)Bt.setupRenderTarget(w);else if(ct.__hasExternalTextures)Bt.rebindTextures(w,Dt.get(w.texture).__webglTexture,Dt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let zt=w.depthTexture;if(ct.__boundDepthTexture!==zt){if(zt!==null&&Dt.has(zt)&&(w.width!==zt.image.width||w.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(w)}}let _t=w.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ut=!0);let Et=Dt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Et[N])?B=Et[N][W]:B=Et[N],H=!0):w.samples>0&&Bt.useMultisampledRTT(w)===!1?B=Dt.get(w).__webglMultisampledFramebuffer:Array.isArray(Et)?B=Et[W]:B=Et,Z.copy(w.viewport),mt.copy(w.scissor),Tt=w.scissorTest}else Z.copy(Ut).multiplyScalar(pt).floor(),mt.copy(ce).multiplyScalar(pt).floor(),Tt=fe;if(W!==0&&(B=k),ft.bindFramebuffer(F.FRAMEBUFFER,B)&&ft.drawBuffers(w,B),ft.viewport(Z),ft.scissor(mt),ft.setScissorTest(Tt),H){let ct=Dt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ct.__webglTexture,W)}else if(ut){let ct=N;for(let _t=0;_t<w.textures.length;_t++){let Et=Dt.get(w.textures[_t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_t,Et.__webglTexture,W,ct)}}else if(w!==null&&W!==0){let ct=Dt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ct.__webglTexture,W)}q=-1};function Zd(w){let N=Dt.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Me.textureFormatReadable(w.format),N.__typeReadable=Me.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,W,B,H,ut,Mt,ct=0){if(!(w&&w.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(_t=_t[Mt],Array.isArray(_t)&&(_t=_t[0])),_t){ft.bindFramebuffer(F.FRAMEBUFFER,_t);try{let Et=w.textures[ct],zt=Et.format,Zt=Et.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);let St=Zd(Et);if(St.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-B&&W>=0&&W<=w.height-H&&F.readPixels(N,W,B,H,st.convert(zt),st.convert(Zt),ut)}finally{let Et=tt!==null?Dt.get(tt).__webglFramebuffer:null;ft.bindFramebuffer(F.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(w,N,W,B,H,ut,Mt,ct=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(_t=_t[Mt],Array.isArray(_t)&&(_t=_t[0])),_t)if(N>=0&&N<=w.width-B&&W>=0&&W<=w.height-H){ft.bindFramebuffer(F.FRAMEBUFFER,_t);let Et=w.textures[ct],zt=Et.format,Zt=Et.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);let St=Zd(Et);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.bufferData(F.PIXEL_PACK_BUFFER,ut.byteLength,F.STREAM_READ),F.readPixels(N,W,B,H,st.convert(zt),st.convert(Zt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Re=tt!==null?Dt.get(tt).__webglFramebuffer:null;ft.bindFramebuffer(F.FRAMEBUFFER,Re);let xe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Gp(F,xe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ut),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Jt),F.deleteSync(xe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,W=0){let B=Math.pow(2,-W),H=Math.floor(w.image.width*B),ut=Math.floor(w.image.height*B),Mt=N!==null?N.x:0,ct=N!==null?N.y:0;Bt.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Mt,ct,H,ut),ft.unbindTexture()},this.copyTextureToTexture=function(w,N,W=null,B=null,H=0,ut=0){let Mt,ct,_t,Et,zt,Zt,St,Jt,Re,xe=w.isCompressedTexture?w.mipmaps[ut]:w.image;if(W!==null)Mt=W.max.x-W.min.x,ct=W.max.y-W.min.y,_t=W.isBox3?W.max.z-W.min.z:1,Et=W.min.x,zt=W.min.y,Zt=W.isBox3?W.min.z:0;else{let ee=Math.pow(2,-H);Mt=Math.floor(xe.width*ee),ct=Math.floor(xe.height*ee),w.isDataArrayTexture?_t=xe.depth:w.isData3DTexture?_t=Math.floor(xe.depth*ee):_t=1,Et=0,zt=0,Zt=0}B!==null?(St=B.x,Jt=B.y,Re=B.z):(St=0,Jt=0,Re=0);let pe=st.convert(N.format),$e=st.convert(N.type),wt;N.isData3DTexture?(Bt.setTexture3D(N,0),wt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Bt.setTexture2DArray(N,0),wt=F.TEXTURE_2D_ARRAY):(Bt.setTexture2D(N,0),wt=F.TEXTURE_2D),ft.activeTexture(F.TEXTURE0),ft.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),ft.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ft.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let rn=ft.getParameter(F.UNPACK_ROW_LENGTH),se=ft.getParameter(F.UNPACK_IMAGE_HEIGHT),gs=ft.getParameter(F.UNPACK_SKIP_PIXELS),Ke=ft.getParameter(F.UNPACK_SKIP_ROWS),Ta=ft.getParameter(F.UNPACK_SKIP_IMAGES);ft.pixelStorei(F.UNPACK_ROW_LENGTH,xe.width),ft.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe.height),ft.pixelStorei(F.UNPACK_SKIP_PIXELS,Et),ft.pixelStorei(F.UNPACK_SKIP_ROWS,zt),ft.pixelStorei(F.UNPACK_SKIP_IMAGES,Zt);let Yi=w.isDataArrayTexture||w.isData3DTexture,xs=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let ee=Dt.get(w),Xe=Dt.get(N),Wn=Dt.get(ee.__renderTarget),Se=Dt.get(Xe.__renderTarget);ft.bindFramebuffer(F.READ_FRAMEBUFFER,Wn.__webglFramebuffer),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let He=0;He<_t;He++)Yi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(w).__webglTexture,H,Zt+He),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,ut,Re+He)),F.blitFramebuffer(Et,zt,Et+Mt,zt+ct,St,Jt,St+Mt,Jt+ct,F.DEPTH_BUFFER_BIT,F.NEAREST);ft.bindFramebuffer(F.READ_FRAMEBUFFER,null),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Dt.has(w)){let ee=Dt.get(w),Xe=Dt.get(N);ft.bindFramebuffer(F.READ_FRAMEBUFFER,C),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let Wn=0;Wn<_t;Wn++)Yi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ee.__webglTexture,H,Zt+Wn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ee.__webglTexture,H),xs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.__webglTexture,ut,Re+Wn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Xe.__webglTexture,ut),H!==0?F.blitFramebuffer(Et,zt,Et+Mt,zt+ct,St,Jt,St+Mt,Jt+ct,F.COLOR_BUFFER_BIT,F.NEAREST):xs?F.copyTexSubImage3D(wt,ut,St,Jt,Re+Wn,Et,zt,Mt,ct):F.copyTexSubImage2D(wt,ut,St,Jt,Et,zt,Mt,ct);ft.bindFramebuffer(F.READ_FRAMEBUFFER,null),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else xs?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(wt,ut,St,Jt,Re,Mt,ct,_t,pe,$e,xe.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,ut,St,Jt,Re,Mt,ct,_t,pe,xe.data):F.texSubImage3D(wt,ut,St,Jt,Re,Mt,ct,_t,pe,$e,xe):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ut,St,Jt,Mt,ct,pe,$e,xe.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ut,St,Jt,xe.width,xe.height,pe,xe.data):F.texSubImage2D(F.TEXTURE_2D,ut,St,Jt,Mt,ct,pe,$e,xe);ft.pixelStorei(F.UNPACK_ROW_LENGTH,rn),ft.pixelStorei(F.UNPACK_IMAGE_HEIGHT,se),ft.pixelStorei(F.UNPACK_SKIP_PIXELS,gs),ft.pixelStorei(F.UNPACK_SKIP_ROWS,Ke),ft.pixelStorei(F.UNPACK_SKIP_IMAGES,Ta),ut===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(wt),ft.unbindTexture()},this.initRenderTarget=function(w){Dt.get(w).__webglFramebuffer===void 0&&Bt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Bt.setTextureCube(w,0):w.isData3DTexture?Bt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Bt.setTexture2DArray(w,0):Bt.setTexture2D(w,0),ft.unbindTexture()},this.resetState=function(){G=0,V=0,tt=null,ft.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};function ls(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new le;l.morphTargetsRelative=a;let c=0;for(let u=0;u<r.length;++u){let h=r[u],d=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=r[d].attributes.position.count}l.setIndex(h)}for(let u in s){let h=Am(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][d]);let p=Am(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Am(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new Le(o,e,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<e;p++){let _=u.getComponent(d,p);a.setComponent(d+h,p,_)}}else o.set(u.array,l);l+=u.count*e}return i!==void 0&&(a.gpuType=i),a}function Wu(r,t){if(t===vu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Kr||t===ca){let e=r.getIndex();if(e===null){let s=[],o=r.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);r.setIndex(s),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===Kr)for(let s=1;s<=n;s++)i.push(e.getX(0)),i.push(e.getX(s)),i.push(e.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(e.getX(s)),i.push(e.getX(s+1)),i.push(e.getX(s+2))):(i.push(e.getX(s+2)),i.push(e.getX(s+1)),i.push(e.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}var yt=1514282,re=6517893,ye=12175559,Qt=16774103,$t=12990517,ie=16760632,Wi=2381717,fi=3765083,pi=2307145,yn=9589305,cs=14062417,de=[-1,1],hs=Math.PI;function jr(){let r=[];function t(a,l,c,u,h,d=0,f=0,p=0){a.index&&(a=a.toNonIndexed()),a.deleteAttribute("uv"),a.rotateX(d).rotateY(f).rotateZ(p).translate(c,u,h),a.computeVertexNormals();let _=new dt(l),m=new Float32Array(a.attributes.position.count*3);for(let g=0;g<m.length;g+=3)_.toArray(m,g);a.setAttribute("color",new Le(m,3)),r.push(a)}let e=(a,l,c,u,h,d,f,...p)=>t(new ne(h,d,f),a,l,c,u,...p),n=(a,l,c,u,h,d,f=8,p=h,..._)=>t(new Yt(p,h,d,f),a,l,c,u,..._);return{b:e,cyl:n,disk:(a,l,c,u,h,d,f=10)=>n(a,l,c,u,h,d,f,h,hs/2),orb:(a,l,c,u,h,d=h,f=h)=>t(new Di(1,0).scale(h,d,f),a,l,c,u),ring:(a,l,c,u,h,d,f=0)=>t(new Yo(h,d,4,12),a,l,c,u,f),done:()=>ls(r)}}function YM(r="taxi"){let{b:t,cyl:e,done:n}=jr(),i=r==="taxi",s=r==="van",o=i?16757781:s?15655623:r==="sedan"?3699351:10370626;t(yt,0,.391,0,1.78,.36,4.19),t(o,0,.65,0,1.86,.57,4.29),t(o,0,.945,.42,1.82,.09,3.31),t(pi,0,1.17,.21,1.73,.49,2.08),t(3757162,0,1.17,.98,1.72,.106,.83,.636),t(2307140,0,1.17,-1.02,1.69,.095,.75,-.72),t(o,0,1.432,-.046,1.72,.082,1.88),s&&(t(o,0,1.27,-.84,1.85,.95,2.64),t(yn,0,1.29,-2.171,.022,.82,.02),t($t,0,1.63,-2.174,.46,.08,.018));for(let a of de){t(re,0,.429,a*2.147,1.84,.14,.09),t(ie,0,.492,a*2.2,.36,.16,.02),t(yt,0,.49,a*2.214,.235,.055,.01),t(yt,.935*a,.514,0,.018,.067,4.21),t(ye,.935*a,.929,0,.018,.038,4.21),t(o,.87*a,1.177,.04,.08,.5,.106),t(o,.86*a,1.181,.98,.08,.82,.08,.93),t(o,.857*a,1.18,-1.02,.083,.735,.083,-.85),t(yt,.957*a,1,.87,.18,.12,.2),t(ye,.961*a,1,.762,.134,.084,.02);for(let l of[-1.43,1.43])for(let[c,u,h,d]of[[.355,.215,.854,yt],[.215,.033,.971,ye],[.15,.035,.998,re],[.066,.034,1.016,yt]])e(d,h*a,.355,l,c,u,10,c,0,0,hs/2);if(s){t($t,.934*a,1.21,-.85,.024,.32,2.45),t(ie,.95*a,1.42,-.85,.022,.05,2.45);for(let l=0;l<4;l++)t(Qt,.951*a,1.21,-1.62+l*.42,.02,.125,.29)}else{for(let l of[-.88,.16])t(ye,.941*a,.853,l,.02,.043,.2);t(yt,.935*a,.732,.046,.014,.37,.018)}if(i){for(let l=0;l<14;l++)t(yt,.942*a,.69+.077*(l%2),-.98+l*.145,.018,.079,.145);e(yt,.96*a,.716,.46,.185,.025,10,.185,0,0,hs/2),t(ie,.98*a,.707,.46,.014,.207,.065),t(ie,.98*a,.799,.46,.014,.052,.209)}t($t,a*.693,.747,-2.17,.386,.164,.06),t(Qt,a*.66,.773,2.156,.435,.166,.034),t(ie,a*.86,.742,2.175,.08,.162,.03)}t(yt,0,.74,2.156,.83,.26,.042);for(let a=-1;a<=1;a++)t(ye,0,.74+a*.074,2.181,.79,.024,.014);if(i){t(yt,0,1.51,0,.84,.1,.38),t(16770708,0,1.62,0,.76,.18,.26);for(let a of de)for(let l=-2;l<=2;l++)t(yt,l*.118,1.61,a*.134,.074,.084,.017)}return n()}function Ic(r=!1){let{b:t,disk:e,done:n}=jr();for(let i=0;i<(r?3:1);i++){let s=r?.73-i*.1:1,o=r?.55-i*.055:1,a=r?.65-i*.087:1,l=r?[0,.55,1.045][i]:0,c=i===1?.045:0;t([12286277,13867609,11494197][i],c,l+o*.48,0,s*.988,o*.96,a*.988);for(let u of de){t(13933409,c+s*.245*u,l+o*.973,0,s*.485,o*.052,a),t(15714439,c,l+o*.83,a*.499*u,s*.147,o*.32,.009),t(Qt,c-s*.19,l+o*.36,a*.501*u,s*.355,o*.28,.012);for(let h=0;h<5;h++)t(yt,c-s*(.31-.051*h),l+o*.365,a*.515*u,s*(h%2?.025:.011),o*.14,.01);for(let h of[.17,.32]){t(yn,c+s*h,l+o*.37,a*.503*u,s*.036,o*.19,.01);for(let d of de)t(yn,c+s*(h+d*.023),l+o*.46,a*.51*u,s*.03,o*.1,.012,0,0,d*.61)}t(yn,c+s*.498*u,l+o*.64,0,.009,o*.118,a*.36)}if(t(15254922,c,l+o,0,s*.148,.01,a),r&&i===2)for(let u of de)for(let[h,d]of[[.165,$t],[.118,Qt],[.068,$t]])e(d,c,l+o*.51,(a*.51+.012+.04*(.17-h))*u,h,.009)}return n()}function Pc(r){let{b:t,cyl:e,disk:n,orb:i,ring:s,done:o}=jr(),a=(h,d,f,p,_,m)=>t(h,d,f,p,_,m,.018),l=h=>t(h,0,.5,0,1,1,1),c=(h,d)=>{for(let f of de)for(let p of de)t(h,f*.406,d/2,p*.394,.087,d,.107)},u=(h,d,f,p,_=.88,m=.503)=>{for(let g=0;g<h;g++)a(d,0,f+g*p,m,_,.023)};switch(r){case"safe":l(yt),a(re,0,.5,.509,.883,.871),n(yt,0,.5,.532,.247,.046),s(ie,0,.5,.573,.182,.026);for(let h=0;h<3;h++)t(ye,0,.5,.58,.06,.397,.041,0,0,h*hs/3);for(let h of[.21,.79])t(ie,-.42,h,.557,.12,.169,.09);break;case"lever":t(yt,0,.1,0,.044,.25,.037),t($t,0,.24,0,.056,.076,.36);break;case"mbox":return Ic();case"dummy":return Ic(!0);case"hydrant":e($t,0,.43,0,.32,.8,9),e($t,0,.852,0,.37,.126,9,.148);for(let h of[.088,.748])e(8463650,0,h,0,.41,.09,9);e(ie,0,.94,0,.103,.102,6);for(let h of de)e($t,h*.391,.5,0,.165,.24,6,.165,0,0,hs/2);n(yt,0,.5,.33,.204,.15),n($t,0,.5,.42,.16,.085,6);break;case"newsbox":t(Wi,0,.39,0,.84,.76,.76),t(Wi,0,.74,0,1,.51,1),a(yt,0,.745,.505,.83,.39),a(Qt,-.06,.738,.52,.55,.31),a($t,-.06,.821,.533,.47,.061),u(3,yt,.63,.042,.38,.539),a(ye,.323,.73,.527,.1,.22),t(ye,0,.06,0,.963,.112,.89);break;case"bin":e(re,0,.421,0,.39,.82,9,.46),e(yt,0,.862,0,.49,.079,9),e(fi,0,.93,0,.485,.073,9,.4),e(yt,0,.977,0,.25,.037,9);break;case"dumpster":t(fi,0,.493,0,.945,.77,.928),c(yt,.163);for(let h of de)t(yt,h*.249,.91,0,.49,.121,1);for(let h of[.247,.76])t(2114869,0,h,0,1,.065,.97);a(Qt,0,.531,.48,.36,.22),a($t,0,.524,.493,.28,.115);break;case"trash":for(let h=0;h<5;h++){let d=Math.cos(h*2.5)*.255,f=Math.sin(h*2.5)*.244,p=h===4?.58:.316;i(h%2?yt:3752274,d,p,f,.345,.387,.34),e(yt,d,p+.345,f,.04,.11,5,.115)}break;case"crates":case"pallet":for(let h of[-.43,0,.43])t(yn,h,.063,0,.117,.12,1);for(let h=-2;h<=2;h++)t(cs,0,.143,h*.2,1,.05,.175);if(r==="pallet")break;t(yn,0,.56,0,.9,.784,.9);for(let h of de){for(let d of[.228,.891])t(cs,0,d,.464*h,.968,.135,.055);t(cs,0,.55,.466*h,1,.086,.048,0,0,.63);for(let d of de)t(cs,.444*h,.576,.443*d,.08,.797,.085)}break;case"tank":case"boiler":e(r==="tank"?yn:re,0,.449,0,.459,.86,12);for(let h of[.1,.34,.593,.829])e(yt,0,h,0,.482,.038,12);e(re,0,.93,0,.497,.14,12,.045),r==="boiler"&&(n(Qt,0,.592,.476,.132,.052),a(yt,0,.611,.511,.025,.091),s($t,.24,.32,.457,.102,.024));break;case"vent":l(re),u(6,yt,.17,.119),e(yt,0,1,0,.39,.02,10);for(let h=0;h<3;h++)t(ye,0,1.02,0,.7,.02,.067,0,h*hs/3);break;case"couch":t(2377554,0,.25,0,.98,.425,.952),t(3894128,0,.643,-.345,.98,.714,.266,-.13);for(let h of de)t(4818311,h*.197,.484,.066,.38,.214,.746),t(3430759,h*.435,.46,0,.13,.5,1);t(ie,.232,.742,-.136,.211,.392,.154,-.18,0,.21);break;case"bed":c(yn,.248),t(yn,0,.24,0,1,.169,1),t(Qt,0,.512,0,.97,.443,.982),t(Wi,0,.66,.164,1,.283,.67),t(6588584,0,.799,-.093,1,.085,.162);for(let h of de)t(Qt,h*.229,.86,-.337,.39,.24,.23);break;case"chair":case"table":case"bench":case"seat":c(yt,r==="chair"?.5:.86);for(let h=-1;h<=1;h++)t(r==="seat"?14119973:cs,0,r==="chair"?.52:.912,h*.319,1,.143,.293);r==="chair"&&t(yn,0,.755,-.425,.97,.505,.107);break;case"counter":case"stall":t(r==="stall"?$t:yn,0,.45,0,.96,.881,.9),t(Qt,0,.902,0,1,.094,1);for(let h=-3;h<=3;h++)t(r==="stall"?h%2?ie:$t:re,h*.14,.816,0,.139,.188,.98);if(r==="stall")for(let h=-2;h<=2;h++)t([Wi,fi,yn][Math.abs(h)],h*.18,.988,0,.151,.105,.423);else t(yt,.23,1.067,0,.277,.223,.52),a(9763772,.23,1.086,.27,.167,.087);break;case"shelf":case"fridge":t(yt,0,.5,0,.98,.992,.72);for(let h=0;h<4;h++){t(ye,0,.063+h*.223,0,1,.03,1);for(let d=-4;d<=4;d++)t([$t,ie,fi,Wi,cs][(d+5+h)%5],d*.103,.16+h*.223,0,.084,.157,.915)}if(r==="fridge"){for(let h of[-.48,-.16,.16,.48])a(ye,h,.47,.488,.027,.933);a(Qt,0,.946,.48,1,.104)}break;case"dryer":case"washer":l(ye),a(Qt,0,.918,.511,.96,.134),a(r==="washer"?Wi:$t,-.229,.921,.522,.326,.04);for(let[h,d,f]of[[.374,.515,yt],[.333,.531,re],[.265,.559,pi]])n(f,0,.422,d,h,.045,12);n(yt,.33,.921,.54,.049,.041);break;case"basket":e(Wi,0,.456,0,.36,.9,8,.495),e(yt,0,.896,0,.434,.03);for(let h of de)i(Qt,.17*h,.916,.051*h,.24,.201,.294);break;case"planter":e(10060149,0,.44,0,.37,.852,8,.46),e(ye,0,.861,0,.49,.145),e(yn,0,.936,0,.44,.047);for(let h=-2;h<=2;h++)i(fi,h*.14,1.075,Math.cos(h*4)*.159,.163,.307,.156);break;case"gift":l($t),t(ie,0,.5,0,.16,1.016,1.016),t(ie,0,.5,0,1.016,1.02,.16);for(let h of de)s(ie,h*.133,1.118,0,.14,.042);break;case"flowers":e(fi,0,.282,0,.243,.562,7,.154);for(let h=0;h<7;h++)i(h%2?Qt:$t,.256*Math.cos(h*3.6),.747+.117*Math.cos(h),.256*Math.sin(h*3.6),.244);break;case"door":case"elevator":case"trainDoor":l(r==="door"?9446963:re);for(let h of de){t(yt,0,.695,h*.504,.668,.274,.044),t(pi,0,.693,h*.536,.566,.213,.03);for(let d of[.045,.351,.947])t(ye,0,d,h*.519,.965,.036,.061);t(ie,.326,.446,h*.537,.162,.049,.1),t(r==="door"?$t:7995297,0,.905,h*.53,.219,.027,.042)}break;case"gate":for(let h=-6;h<=6;h++)t(re,h*.08,.5,0,.028,.97,.416);for(let h of[.06,.51,.945])t(yt,0,h,0,1,.064,.652);a(ie,0,.543,.347,.296,.111),a(yt,0,.547,.369,.251,.048);break;case"barricade":for(let h of de)t(re,h*.369,.442,0,.045,.884,.36),t(yt,h*.369,.082,0,.116,.161,1),e(ie,h*.369,.933,0,.034,.133);for(let h of[.334,.717]){t(Qt,0,h,0,1,.208,.34);for(let d=-4;d<=4;d++)t($t,.106*d,h,0,.065,.198,.359,0,0,-.227)}break;case"breaker":case"console":case"ticket":l(re),a(yt,0,.647,.516,.825,.49),a(9764841,0,.739,.53,.717,.16);for(let h=0;h<3;h++)a([$t,ie,fi][h],-.237+h*.23,.528,.534,.112,.065);if(u(4,yt,.094,.06,.593),r==="console")for(let h=-1;h<=1;h++)e(h?yt:$t,h*.26,1.054,0,.075,.121);break;case"turnstile":t(re,0,.5,0,.39,1,.68),t(yt,0,.905,0,.417,.122,.711);for(let h=0;h<3;h++)t(ye,.246,.474,.15,.497,.053,.838,h*hs/3);break;case"rim":e(yt,0,.005,0,.61,.014,16),s(re,0,.014,0,.59,.025,hs/2);break;case"rail":for(let h of de)t(re,h*.48,.5,0,.042,1,.073);for(let h of[.4,.95])t(ye,0,h,0,1,.072,.09);break;case"lift":t(yt,0,.5,-.47,1,1,.06);for(let h of de)t(re,h*.48,.5,0,.04,1,1),t(ye,0,.5+h*.48,0,1,.04,1),t(ie,h*.46,.5,.5,.065,1,.05);a(re,.383,.484,.51,.098,.23);for(let h of de)n(h<0?$t:ie,.383,.482+h*.048,.53,.029,.027);break;case"route":t(yt,0,.5,0,1,1,.085),t(Qt,0,.889,0,.984,.095,.103),n($t,-.324,.43,.06,.139,.04),t(Qt,-.324,.43,.081,.023,.168,.014),t(Qt,.163,.43,.06,.431,.065,.041);for(let h of de)t(Qt,.301,.43+h*.101,.064,.247,.061,.044,0,0,-h*.96);break;case"manhole":e(yt,0,.11,0,.496,.223,16),e(re,0,.263,0,.455,.147,16);for(let h=-3;h<=3;h++)t(yt,0,.355,.099*h,.79-h*h*.031,.075,.041);break;case"lifebuoy":s($t,0,.5,0,.394,.1);for(let h of de)t(Qt,.39*h,.5,0,.185,.164,.164),t(Qt,0,.5+h*.394,0,.164,.187,.164);break;case"bollard":e(yt,0,.422,0,.297,.85),e(ie,0,.895,0,.458,.167),e(re,0,.1,0,.491,.195);break;case"light":e(2502977,0,.46,0,.071,.921,7),e(yt,0,.115,0,.207,.23,8,.13),e(re,0,.897,0,.105,.037),t(yt,0,.971,.209,.103,.019,.585),t(Qt,0,.948,.405,.3,.032,.212);break;case"transom":t(yt,0,.5,0,.997,.952,.78);for(let h=-2;h<=2;h++)t(pi,h*.195,.51,0,.17,.78,1),t(ye,h*.195,.83,0,.175,.055,1.05);break;case"case":case"cooler":t(r==="cooler"?$t:fi,0,.337,0,1,.673,1),t(yt,0,.675,0,.921,.017,.879);for(let h of de)t(ye,.443*h,.349,0,.08,.723,1.04);for(let h=-2;h<=2;h++)for(let d of de)e(r==="case"?cs:fi,.16*h,.756,.18*d,.068,.17,6);for(let h of de)t(re,.31*h,.684,-.49,.19,.115,.091);break;case"lid":t(Qt,0,.036,.5,1,.082,1),t(re,0,.03,.96,.236,.142,.082);break;case"champagne":e(1524273,0,.313,0,.187,.626,10),e(2646580,0,.683,0,.187,.114,10,.078),e(ie,0,.844,0,.078,.222,10,.066),e(yt,0,.954,0,.091,.053),e(Qt,0,.305,0,.192,.262,10);for(let h of[.19,.424])e(ie,0,h,0,.194,.024,10);for(let h of de)t($t,0,.312,h*.195,.136,.044,.012),t($t,0,.312,h*.195,.045,.143,.013);break;default:throw new Error("Unknown prop "+r)}return o()}function Rm(r){let{b:t,cyl:e,disk:n,orb:i,ring:s,done:o}=jr(),a=13208167;t(a,.012,0,.024,.101,.111,.088),t(Qt,.01,-.018,.086,.109,.115,.048);for(let l=0;l<4;l++)t(l%2?15511430:14325359,-.018,l*.024-.036,.061,.07,.022,.027);switch(t(a,.034,.036,.057,.033,.082,.042,0,0,.72),r){case"manager":t(re,-.029,.089,-.061,.324,.44,.037),t(Qt,-.029,.079,-.036,.293,.384,.016),t(ye,-.029,.268,-.012,.122,.058,.028),s(yt,-.029,.304,-.013,.021,.006);for(let l=0;l<7;l++)t(yt,-.091,.21-l*.033,-.022,l===0?.132:.075+.012*(l%3),l===0?.014:.005,.012),t(yt,.062,.21-l*.033,-.022,.06,.007,.009);t($t,.048,-.049,-.022,.109,.036,.009,0,0,.21);break;case"crasher":case"dj":e(yt,0,.043,0,.022,.24);for(let l=0;l<5;l++)s(r==="dj"?yt:l%2?ie:$t,-.04*Math.sin(l),.175+l*.052,0,.042,.009);if(r==="dj"){e(ie,.042,.41,0,.012,.081);break}i(ie,.039,.42,0,.052);break;case"photo":t(a,-.125,-.012,-.162,.098,.079,.136);for(let l=0;l<4;l++)t(15245434,-.171,.009,-.11-l*.03,.035,.063,.025);t(Qt,-.177,-.059,-.132,.113,.074,.099,0,0,.6),t(yt,-.237,-.111,-.12,.143,.105,.11,0,0,.67),t(yt,-.06,.072,-.065,.25,.158,.112),t(re,-.06,.146,-.06,.239,.021,.12),t(pi,-.083,.076,-.004,.144,.092,.016);for(let l=0;l<3;l++)n(l===0?$t:ye,.013,.11-l*.031,.003,.008,.01);n(yt,-.08,.076,-.18,.077,.163),n(Wi,-.08,.076,-.269,.062,.024),t(re,-.08,.191,-.085,.049,.077,.045),t(yt,-.08,.249,-.094,.12,.063,.077),t(Qt,-.08,.247,-.135,.105,.044,.014),t($t,-.08,.245,-.052,.033,.012,.01);break;case"tray":e(ye,0,.078,0,.19,.022,10);for(let l=-1;l<=1;l++)e(Qt,l*.102,.125,0,.026,.067,8,.051),e(13392675,l*.102,.16,0,.043,.005);break;case"speaker":t(yt,-.02,.023,-.131,.225,.28,.134);for(let l of[-.032,.089])n(re,-.039,l,-.056,.057,.026),n(yt,-.039,l,-.038,.042,.018),n(ye,-.039,l,-.024,.016,.019);for(let l=0;l<4;l++)t(l===3?$t:ie,.046,.078-l*.024,-.059,.031,.015,.017);break;case"caterer":i(fi,0,.068,-.035,.079,.101,.078),e($t,0,.074,-.035,.071,.039),e(ie,0,.147,-.035,.033,.04),s(ye,.033,.168,-.035,.027,.005);break;case"popgun":t(yn,0,.044,-.044,.057,.184,.072,-.34),n(re,0,.114,-.163,.032,.306),n(ie,0,.111,-.089,.062,.104),n(cs,0,.114,-.335,.034,.067),t(yt,0,.151,-.271,.013,.028,.028);break;case"bestman":case"bottle":e(ie,0,.035,0,.021,.143),e(1656621,0,.139,0,.022,.073,9,.059),e(r==="bestman"?2185526:6435609,0,.287,0,.059,.228,9),e(Qt,0,.301,0,.061,.093,9);for(let l of[.254,.348])e(ie,0,l,0,.062,.009,9);n($t,0,.304,.06,.023,.008);break;default:throw new Error(r)}return o()}function js(r,t,e,n,i=0){let s=r==="car"||r==="sedan"||r==="taxi"||r==="van"?YM(r):Pc(r);s.rotateY(i),s.computeBoundingBox();let o=s.boundingBox.getSize(new U),a=s.boundingBox.getCenter(new U);return s.translate(-a.x,-s.boundingBox.min.y,-a.z).scale(t/o.x,e/o.y,n/o.z)}function Cm(r=!1){let{b:t,disk:e,done:n}=jr();t(re,0,2.76,0,13.94,.17,3.52);for(let i of de){for(let s=-6;s<=6;s++){if(r&&i===1&&(Math.abs(s+3)<=1||Math.abs(s-3)<=1))continue;let o=i*1.62;t(ye,s,1.3,o,1.01,2.57,.23),t(yt,s,1.625,o,.9,.94,.268),t(pi,s,1.625,o,.78,.83,.28),t(Wi,s,.78,o,1.01,.27,.255);for(let a=0;a<3;a++)t(re,s,.19+a*.135,o,1.01,.046,.25)}for(let s of[-5.6,5.6])e(yt,s,-.43,i*1.62,.42,.21);e($t,-6,2.29,i*1.76,.19,.052),t(Qt,-6,2.29,i*1.79,.045,.237,.021)}return t(Qt,0,2.59,0,12,.08,.39),n()}function Im(){let{b:r,cyl:t,done:e}=jr();for(let n of de){r(yt,0,-.44,n*10,63.9,.51,.21);for(let i=-7;i<=7;i++)Math.abs(i)!==4&&(r(Qt,i*2,2.33,n*6,1.93,1.36,.16),r(pi,i*2,2.33,n*6,1.72,1.18,.21));r(ie,0,3.41,n*6,32.34,.36,.43);for(let i=-2;i<=2;i++)r(pi,i*1.12,5.29,n*2.5,.98,1.09,.23);for(let i=-3;i<=3;i++)Math.abs(i)>2&&r(pi,n*3,5.29,i*.65,.22,1.09,.56);for(let i=-4;i<=4;i++)Math.abs(i)>1&&r(pi,n*16,2.25,i*1.17,.22,1.24,1.03);t(15361319,8*n,5,0,1.37,3.4),t(yt,8*n,6.61,0,1.42,.73)}return r(Qt,0,6.25,0,6.63,.26,5.6),t(re,0,7.6,0,.11,3),r(Qt,0,8.48,0,2,.19,.32),e()}function Lc(r=!1){let t=[];function o(d,f,p,_,m,g=0,v=0){let M=d.toNonIndexed();M.rotateY(v),M.rotateZ(g),M.translate(f,p,_);let y=[],E=M.attributes.normal;for(let T=0;T<E.count;T++){let x=.69+.18*E.getY(T)+.23*E.getZ(T)-.17*E.getX(T);y.push(...new dt(m).multiplyScalar(x).toArray())}M.setAttribute("color",new Ot(y,3)),t.push(M)}let a=(d,f,p,_,m,g,v,M=0)=>o(new ne(_,m,g),d,f,p,v,M);function l(d,f,p,_,m,g,v,M=0){o(new Yt(_,m,g,9),d,f,p,v,M)}a(0,-22,0,19,44,18,7693917),a(0,-8,0,21,2,20,10847594),a(0,-19,0,23,3,22,9598298);for(let d=-2;d<=2;d++)a(d*3.5,-5,9.1,1.6,3,.6,3484728);a(0,-1,0,24,3,21,15585946),l(0,10,0,5.3,9,20,6930085),l(.3,24,0,7,5.4,9,6930085);for(let d=-3;d<=3;d++)l(d*2.1,10,6.4-d*d*.34,.2,1.18,20,d%2?3307637:10608829,d*.055);for(let d=0;d<4;d++)a(.5,19+d*2.2,5.5,12,1.2,.9,d%2?3307637:10608829,.48);l(7.3,20.8,0,2.5,3.3,12,3307637,.35),a(7.3,21.6,4,6.4,11,2.2,1590356,-.33),a(7.4,22,5.1,5.6,10,.4,6930085,-.33),l(8.5,18,6,1.2,1.45,5,10608829,-.85),l(-7,29,0,2.3,4,11,6930085,.66),l(-10.6,36,0,1.45,1.8,12,10608829,.17),l(-11.5,43,0,1.1,1,8,3307637),l(-11.6,42,0,1.7,1.45,2.6,6930085),l(-11.5,46,0,3.5,1.6,3,10608829),l(-11.5,47.6,0,3.7,3.7,.8,1590356),l(-11.5,49,0,2.2,1.2,2.6,16750371),l(-11,52,0,0,2.25,5,16768850,-.26),l(-12,51,1,0,1.3,4,16775596,.32),l(0,29,0,2.6,2.5,5,6930085),l(0,33,0,4.1,2.8,7,10608829),l(0,36,0,3.9,4.6,2.5,6930085);for(let d=-3;d<=3;d++){let f=d*.49;l(-Math.sin(f)*6.9,35.3+Math.cos(f)*6.1,0,0,.98,8,6930085,f),a(d*1.12,36,4.25-d*d*.16,.56,1.18,.6,1590356)}for(let d of[-1,1])a(d*1.5,33.9,3.47,1.65,.63,.65,3307637),l(d*3.4,31.7,0,1.25,1.8,8,3307637,d*.12);a(0,32.9,3.7,.76,2,1,6930085),a(0,31.2,3.1,1.55,.34,.6,3307637);let c=ls(t.splice(0));if(r)return new Ct(c.scale(.48,.48,.48).translate(400,16,290),new jt({vertexColors:!0}));c.scale(1.12,1.12,1.12),c.translate(-10,41,-147);let u=15;for(let[d,f,p,_]of[[0,46,23,5590628],[46,21,18,8416114],[67,11,14,10912629],[78,6,11,16732490],[84,5,9,16774091],[89,5,6,5741823]]){a(u,d+f/2,0,p,f,p,_);for(let m=-1;m<=1;m++)a(u+m*p*.34,d+f/2,p*.5,p*.11,f,.64,3486794);for(let m=1;m<f;m+=1.75)for(let g=-1;g<=1;g++)a(u+g*p*.34,d+m,p*.5+.39,p*.086,.77,.22,16768648);a(u,d+f,p*.5,p,.5,1,16772031)}l(u,98,0,1.3,2.6,9,12043998),l(u,108,0,.58,1.05,13,16773314),l(u,115,0,1,1,1.6,16729140);let h=ls(t);return h.translate(0,0,-151),new Ct(ls([c,h]),new jt({vertexColors:!0,fog:!1}))}function Pm(r){let t=new Te;r.add(t),t.add(Lc());let e=381,n=()=>(e=e*16807%2147483647)/2147483647,i=[];function s(y,E,T,x,b,I,R,P=0,D=0){i.push([new Nt().compose(new U(y,E,T),new Pe().setFromEuler(new je(P,0,D)),new U(x,b,I)),R])}let o="#1b1923",a="#856354",l="#ffd183",c=document.createElement("canvas");c.width=1024,c.height=2048;let u=c.getContext("2d"),h=[],d=[],f=0;function p(y,E,T,x,b,I,R,P,D){let k=f%4*256,C=Math.floor(f++/4)*64;if(u.save(),u.translate(k,C),u.fillStyle=P,u.fillRect(0,0,256,64),R)u.strokeStyle=D,u.lineWidth=2,u.strokeRect(4,4,248,56),u.fillStyle=D,u.textAlign="center",u.font="900 39px sans-serif",R.length===1?(u.translate(128,0),u.scale(4,1),u.fillText(R,0,46)):u.fillText(R,128,46,230);else{u.fillStyle="#d4a066",u.fillRect(0,2,256,4);for(let O=0;O<3;O++){for(let G=0;G<45;G++)u.fillStyle=["#805045","#ac7b47","#784548","#576052","#d19454"][Math.floor(n()*5)],u.fillRect(G*6,13+O*17+n()*6,4,12);u.fillStyle=o,u.fillRect(0,24+O*17,256,3)}for(let O=0;O<6;O++)u.fillStyle=o,u.fillRect(O*50,0,5,64)}u.restore();for(let[O,G]of[[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]])h.push(y+(I?0:(O-.5)*x),E+(.5-G)*b,T+I*(O-.5)*x),d.push((k+1+O*254)/1024,1-(C+1+G*62)/c.height)}let _=[["STAGE DELI","#144b43","#ffe192"],["LUCKY  8","#972638","#ffcf83"],["VINYL  NYC","#3c284c","#ff98c5"],["CITY DRUGS","#1b494c","#79ffe2"],["RAYS PIZZA","#882e23","#ffda94"],["EAST  MARKET","#114441","#b5eed7"],["BAGELS","#343344","#ffbd70"],["BARBER","#5d2030","#fff1c9"]],m=0;for(let{kind:y,min:E,max:T}of _s){if(y!=="building"||E.z<-44||T.z>44||!(E.x===7||T.x===-7))continue;let x=E.x===7?1:-1,b=(E.z+T.z)/2,I=T.z-E.z,R=T.y,P=(k,C,O,G,V,tt,q,Q=0)=>s(x*(7-k),C,b+O,G,V,tt,q,Q);if(P(.12,R-.35,0,.32,.23,I,o),P(.09,R-.65,0,.22,.14,I,a),E.y===0){let[k,C,O]=_[m++%_.length];P(.06,1.63,0,.16,3.26,I-.1,o),p(6.84*x,1.34,b,I-.75,2.25,x,"","#392938"),P(.28,2.76,0,.68,.24,I-.35,C),p(6.36*x,2.78,b,Math.min(I-.4,6),.83,x,k,C,O);for(let G of[-1,1])P(.12,1.62,G*(I/2-.19),.26,3.25,.33,a);if(P(.16,1.16,-x*I*.29,.12,2.32,1.26,o),P(.23,1.45,-x*I*.29,.05,1.52,.98,"#36404a"),P(.27,1,-x*(I*.29-.39),.08,.34,.05,l),I>6){let G=I*.33;P(.8,3.94,G,1.65,1.05,.13,o),p(x*6.18,3.94,b+G+.08,1.56,.94,0,k.split(" ")[0],C,O)}}let D=[];for(let k=Math.floor(E.z/4)*4+2;k<T.z-.7;k+=4)if(!(k<E.z+.7)){D.push(k-b);for(let C=5.36;C<R-.94;C+=3.5)P(.07,C-.91,k-b,.22,.13,1.91,a),P(.035,C,k-b,.08,1.65,1.49,n()<.38?["#ffbd69","#e38955","#ffda96"][Math.floor(n()*3)]:"#232332"),P(.09,C,k-b,.05,.1,1.5,o),P(.09,C,k-b,.05,1.65,.09,o)}if(D.length&&I>6){let k=D[0]+.6;for(let C=4.33;C<R-1;C+=3.5){P(.63,C,k,1.26,.12,3.5,o);for(let O=0;O<12;O++)P(1.2,C+.47,k-1.65+O*.3,.046,1,.046,o);if(P(1.2,C+.96,k,.07,.075,3.5,o),C+3.5<R-1)for(let O of[.3,.95])P(O,C+1.75,k,.07,.12,4.5,o,-.89)}}}for(let[y,E,T,x,b]of[[-1,34,"PALACE","#a61138","#ffe5a0"],[1,33,"BROADWAY","#202568","#5ef7ff"],[-1,26,"NYC","#00799b","#effffe"],[1,23,"MUSICAL","#ae1758","#ffcd43"],[-1,14,"HOTEL","#641651","#ff94b9"],[1,9,"SHOWS","#a61527","#ffcc72"]]){let I=T.length,R=I*1.02+.38;s(y*6.5,4.3+R/2,E,1.5,.13,.14,o),s(y*5.16,4+R/2,E,1.62,R,.44,x);for(let P of[-1,1])if(s(y*5.16+P*.77,4+R/2,E+.235,.065,R,.06,b),P===1)for(let D=0;D<I;D++)p(y*5.16,4+R-.72-D*1.02,E+.26,1.2,.99,0,T[D],x,b);if(E>30){s(y*5.47,3.62,E,3.25,.9,4.8,"#47182b"),p(y*5.47,3.62,E+2.42,3.18,.72,0,y<0?"JUST MARRIED":"TONIGHT  8PM","#ffda89","#451125");for(let P=0;P<16;P++)for(let D of[3.2,4.04])s(y*5.47-1.5+.2*P,D,E+2.44,.108,.12,.09,"#fff6c5")}}for(let y of[-1,1]){s(y*4.51,.038,0,.13,.08,87,"#837467"),s(y*.1,.014,0,.073,.01,86,"#b37f36");for(let E=-39;E<40;E+=5)s(y*4.2,.018,E,.11,.01,2.6,"#b8ad93")}for(let y of[10,-5,-19,-32])for(let E=-8;E<=8;E++){let T=E*.82,x=4.8+.026*T*T;s(T,x,y,.86,.033,.033,o,0,T*.052),s(T,x-.1,y,.036,.19,.036,o),s(T,x-.24,y,.112,.155,.112,E%3?"#ffcf76":"#fff3c8"),E%2&&s(T+.33,x-.29,y,.26,.45,.036,E%4===1?"#ce4643":"#e4ae5b")}for(let[y,E]of[[29,"BROADWAY"],[3,"W 42 ST"],[-33,"TIMES SQ"]])s(5.95,1.75,y,.08,3.5,.08,o),p(5.68,3.26,y+.06,2.2,.52,0,E,"#135445","#f9f0d5"),p(5.68,2.72,y+.06,1.75,.42,0,"ONE WAY  >","#161820","#f2eddd");for(let y=0;y<48;y++){if(y>=5&&y<=11)continue;let E=y<16?y*9-70:(y%2?1:-1)*(37+n()*22),T=y<16?-87-n()*14:48-n()*117,x=16+n()*43;s(E,x/2,T,8,x,9,"#141929"),s(E,x+1,T,5,3,6,"#19192a");for(let b=0;b<14;b++)s(E+(b%3-1)*2,x-2-3*Math.floor(b/3),T+4.52,1,.72,.03,n()<.45?l:"#495373")}for(let y of[36,5,-30]){let T=Math.max(..._s.filter(x=>x.kind==="building"&&x.min.x===7&&x.min.z<=y&&x.max.z>=y).map(x=>x.max.y));if(Number.isFinite(T)){for(let x of[-1,1])for(let b of[-1,1])s(12+x,T+1,y+b,.13,2,.13,o);for(let[x,b,I,R,P]of[[1.8,1.8,3.5,3.7,"#80513c"],[0,2,1.18,6,"#372f36"],...[2.2,3.7,5.2].map(D=>[1.83,1.83,.13,D,o])]){let D=new Ct(new Yt(x,b,I,10),new ks({color:P,flatShading:!0}));D.position.set(12,T+R,y),t.add(D)}}}let g=new mn(new ne,new jt,i.length);i.forEach(([y,E],T)=>{g.setMatrixAt(T,y),g.setColorAt(T,new dt(E))}),t.add(g);let v=new le;v.setAttribute("position",new Ot(h,3)),v.setAttribute("uv",new Ot(d,2));let M=new Jn(c);return M.colorSpace=_e,M.magFilter=te,t.add(new Ct(v,new jt({map:M,side:Ee}))),t}function Lm(r){let t=new Map,e=[],n=new Set,i=Math.PI,s=r.painted;function o(c,u,h,d,f){if(f){let _=new Ct(c,s);_.position.set(u,h,d),r.scene.add(_),e.push((...m)=>f(_,...m));return}let p=Math.floor(u/24)+","+Math.floor(d/24);t.has(p)||t.set(p,[]),t.get(p).push(c.translate(u,h,d))}let a=(c,u,h,d,f,p,_,m=0,g)=>o(js(c,f,p,_,m),u,h,d,g),l=new Set("mbox table couch shelf bed vent tank barricade dumpster trash crates counter fridge breaker boiler car newsbox hydrant stall elevator bench console seat planter door".split(" "));for(let c of _s){let{min:u,max:h,kind:d,gate:f}=c;if(!l.has(d))continue;n.add(c);let p=h.x-u.x,_=h.y-u.y,m=h.z-u.z,g=u.x+p/2,v=u.y,M=u.z+m/2,y=p<m?i/2:0;if(d==="car"&&(d=c.style===1?"taxi":u.z===-12||u.x===-115?"van":u.x>0||u.x===-70?"sedan":"car",y=p>m?i/2:g>0?i:0),(d==="breaker"||d==="fridge")&&(y=i/2),d==="mbox"&&(y=0),d==="elevator"){let T=v<0?i:0;a("lift",g,v,M,p,_,m,T);for(let x of[-1,1])a("elevator",g+x*p*.21,v+.12,M+Math.cos(T)*m*.45,p*.42,_-.24,.08,T,(b,I,R,P)=>{let D=I.leg===3||!R("subwayGate");b.position.x=tn.damp(b.position.x,g+x*p*(D?.41:.21),11,P),b.scale.x=tn.damp(b.scale.x,D?.05:1,11,P)});continue}d==="bench"&&(y=i),d==="barricade"&&f!=="barriers"&&(d="gate");let E=f==="barriers"?5:1;for(let T=0;T<E;T++)a(d,u.x+p*(T+.5)/E,v,M,p/E,_,m,y,f==="train"?(x,b,I)=>x.visible=I(f):f?(x,b,I,R)=>{let P=I(f);if(d==="barricade"){x.rotation.x=tn.damp(x.rotation.x,P?0:-1.57,10,R),x.rotation.z=(T-2)*x.rotation.x*.12,x.visible=P||x.rotation.x>-1.55;return}if(d==="door"&&x.userData.closed!==P){x.userData.closed=P;let D=x.geometry.attributes.color,k=new dt(P?12990517:7995297);for(let C=0;C<D.count;C++)x.geometry.attributes.position.getY(C)>_*.88&&x.geometry.attributes.position.getY(C)<_*.93&&D.setXYZ(C,k.r,k.g,k.b);D.needsUpdate=!0}x.position.y=tn.damp(x.position.y,P?v:v+_,18,R),x.visible=P||x.position.y<v+_*.95}:null);d==="breaker"&&o(Pc("lever"),h.x+.05,v+_*.52,M,(T,x)=>T.rotation.z=x.esb?-2.7:-.24)}for(let c of ph)o(Pc("rim"),c.x,.012,c.z);for(let c of ph)a("manhole",c.x,-.045,c.z,1.1,.065,1.1,0,(u,h,d,f,p)=>{let _=!1;for(let m of p.values())if(m.state===ti&&Math.hypot(m.x-c.x,m.z-c.z)<1){_=!0;break}u.rotation.x=tn.damp(u.rotation.x,_?1.35:0,14,f),u.position.y=-.045+.54*Math.sin(u.rotation.x)});a("flowers",-1.5,.75,60.25,.44,.52,.44);for(let c=0;c<3;c++)a("gift",-2.21+c*.29,.75,60.71,.27,.22+c*.056,.27);a("chair",-2.97,0,60,.55,.94,.59,i/2);for(let c=0;c<3;c++)a("transom",-5.6+c*1.45,1.22,44.39,1.32,1.33,.12);for(let c of[-42.95,-41.63,-40.31,-38.99,-37.67])a("washer",-14,0,c,1.02,1.34,1.24,i/2);for(let c of[-42.95,-41.63,-40.31])a("dryer",-14,1.34,c,1.02,1.21,1.24,i/2);a("table",-10.6,0,-43.08,2.54,.92,.83),a("basket",-10.27,.92,-43.08,.71,.53,.68);for(let c of[21,-17])a("bin",6.39,0,c,.7,1.07,.7);for(let c of[-190,-174,-159])a("route",c,-3.35,-70.47,2.31,.94,.12,i);for(let c of[-196,-152])a("ticket",c,-6,-70.65,1.1,1.93,.68,i),a("turnstile",c,-6,-72,.83,1.02,1.1);for(let c of[-187,-173,-159])o(Cm(c===-159),c,-6,-79.7,(u,h,d)=>u.visible=d("train"));for(let c of[-162.2,-156.2])for(let u of[-1,1])a("trainDoor",c+.4*u,-6,-77.97,.79,2.52,.13,0,(h,d,f)=>{h.visible=f("train"),h.position.x=c+u*(.4+.84*Math.min(1,d.st==="train"?d.t*2:1))});o(Im(),400,0,0);for(let c of[-1,1]){a("rail",400+5.88*c,0,369,.14,1.1,5,i/2),a("bollard",400+5*c,0,363,.76,1,.76),a("lifebuoy",400+2.82*c,1,365.84,.95,.95,.21,i),a("transom",400+2.45*c,1.1,366,2.22,1.36,.12,i);for(let u of[-1,1])a("lifebuoy",400+c*13,.64,u*6.22,1,1,.2)}r.add(Lc(!0));for(let c of t.values())r.add(new Ct(ls(c),s));return r.updateDetails=(...c)=>{for(let u of e)u(...c)},n}var ga=240,$M=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,KM=`
uniform sampler2D tColor;
uniform vec2 res;
uniform float dither;
uniform vec3 flash;
varying vec2 vUv;

float bayer4(vec2 p) {
  int x = int(mod(p.x, 4.0));
  int y = int(mod(p.y, 4.0));
  int i = x + y * 4;
  int m[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
  return (float(m[i]) + 0.5) / 16.0 - 0.5;
}

vec3 toSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
  vec3 c = toSrgb(texture2D(tColor, vUv).rgb + flash);
  if (dither > 0.5) {
    vec2 pixel = floor(vUv * res);
    c += bayer4(pixel) / 31.0;
    c = floor(c * 31.0 + 0.5) / 31.0;
  }
  gl_FragColor = vec4(c, 1.0);
}`,Nc=class{constructor(t){this.renderer=t,this.res={value:new It(427,ga)},this.warpAmount={value:1},this.target=new ln(427,ga,{type:Tn,minFilter:te,magFilter:te,depthBuffer:!0,generateMipmaps:!1}),this.quad=new Ct(new wn(2,2),new Hn({uniforms:{tColor:{value:this.target.texture},res:this.res,dither:{value:1},flash:{value:new U}},vertexShader:$M,fragmentShader:KM,depthTest:!1,depthWrite:!1})),this.quad.frustumCulled=!1,this.quadScene=new Ns,this.quadScene.add(this.quad),this.quadCamera=new Hs}set dither(t){this.quad.material.uniforms.dither.value=t?1:0}setFlash(t,e,n){this.quad.material.uniforms.flash.value.set(t,e,n)}set warp(t){this.warpAmount.value=t?1:0}resize(t,e){let n=Math.max(1,Math.round(ga*t/Math.max(1,e)));this.target.setSize(n,ga),this.res.value.set(n,ga)}begin(){this.renderer.setRenderTarget(this.target)}end(){this.renderer.setRenderTarget(null),this.renderer.render(this.quadScene,this.quadCamera)}patch(t,{warp:e=!0}={}){let n=this.res,i=this.warpAmount;return t.onBeforeCompile=s=>{s.uniforms.uPs1Res=n,s.uniforms.uPs1Warp=i,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uPs1Res;
varying vec3 vPs1Uv;`).replace("#include <project_vertex>",`#include <project_vertex>
          #ifdef USE_MAP
            vPs1Uv = vec3(vMapUv * gl_Position.w, gl_Position.w);
          #endif
          if (gl_Position.w > 0.0) {
            // snap to the low-res pixel grid: the PS1's wobbling vertices
            vec2 ps1Grid = uPs1Res * 0.5;
            gl_Position.xy = floor(gl_Position.xy / gl_Position.w * ps1Grid + 0.5) / ps1Grid * gl_Position.w;
          }`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPs1Uv;
uniform float uPs1Warp;`),e&&(s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
            float ps1Warp = uPs1Warp * smoothstep(1.5, 6.0, vPs1Uv.z);
            diffuseColor *= texture2D(map, mix(vMapUv, vPs1Uv.xy / vPs1Uv.z, ps1Warp));
          #endif`))},t.customProgramCacheKey=()=>e?"ps1":"ps1-flat",t}};function mi(r,t,e=!1){let n=document.createElement("canvas");n.width=n.height=r,t(n.getContext("2d"),r);let i=new Jn(n);return i.colorSpace=_e,i.magFilter=te,i.minFilter=te,i.generateMipmaps=!1,e&&(i.wrapS=i.wrapT=zn),i}function us(r){let t=[],e=[],n=[],i=new dt;for(let[o,a,l]of r){let c=o.index?o.toNonIndexed():o.clone();l&&c.applyMatrix4(l),i.set(a);let u=c.getAttribute("position"),h=c.getAttribute("normal");for(let d=0;d<u.count;d++)t.push(u.getX(d),u.getY(d),u.getZ(d)),e.push(h.getX(d),h.getY(d),h.getZ(d)),n.push(i.r,i.g,i.b)}let s=new le;return s.setAttribute("position",new Ot(t,3)),s.setAttribute("normal",new Ot(e,3)),s.setAttribute("color",new Ot(n,3)),s}var Xu=()=>new Nt,nn=(r,t,e)=>Xu().makeTranslation(r,t,e),Qs=(r,t,e,n=0,i=0,s=0)=>Xu().makeRotationFromEuler(new je(r,t,e)).setPosition(n,i,s),Dm=.47,Um=1.12,Fm=()=>1,Om=()=>ZM();function ZM(){let r=Ic(!0),t=()=>us([[new ne(.001,.001,.001),"#b08a5a"]]);return{body:r,leg:t(),arms:t()}}var km=["#d39a52","#b4442b","#e8b51a","#c42415","#9c6a32"];function Bm(){let r=new ne(.115,.115,.05),t=new ne(.09,.1,.11),e=new Yt(.058,.058,.24,8),n=new Yt(.022,.058,.07,8),i=new Yt(.022,.024,.12,8),s=new Yt(.06,.06,.09,8,1,!0);return us([[r,"#e9e6dc",nn(.01,-.02,.07)],[t,"#c79673",nn(0,0,0)],[i,"#d9b547",nn(0,.03,0)],[n,"#123d23",nn(0,.125,0)],[e,"#0f3a20",nn(0,.28,0)],[s,"#e8dcb5",nn(0,.27,0)]])}function zm(){return us([[new ne(.12,.12,1).translate(0,0,.5),"#16171b"]])}function Hm(){let r=new ne(.115,.115,.05),t=new ne(.09,.11,.1),e=new Yt(.05,.05,.2,8),n=new Yt(.02,.05,.06,8),i=new Yt(.02,.022,.09,8),s=new Yt(.023,.023,.05,8),o=c=>Qs(-Math.PI/2,0,0,0,.03,c),a=us([[r,"#e9e6dc",nn(.01,-.03,.08)],[t,"#c79673",nn(0,-.02,.02)],[e,"#0f3a20",o(-.06)],[n,"#123d23",o(-.19)],[i,"#0f3a20",o(-.25)],[s,"#d9b547",o(-.28)]]),l=us([[new Yt(.02,.026,.05,6),"#c9a46a",o(-.325)]]);return{gun:a,cork:l}}function Gm(r=!1){let t=new ne(.115,.115,.05),e=new ne(.09,.11,.1),n=new Yt(.06,.045,.34,8),i=new Yt(.063,.063,.04,8),s=new Yt(.066,.066,.02,8),o=a=>Qs(-Math.PI/2,0,0,0,.03,a);return us([...r?[]:[[t,"#e9e6dc",nn(.01,-.03,.08)],[e,"#c79673",nn(0,-.02,.02)]],[n,"#e8e2d4",o(-.12)],[i,"#d9b547",o(-.04)],[i,"#d94a7a",o(-.2)],[s,"#d9b547",o(-.29)],[new Yt(.052,.052,.012,8),"#312337",o(-.306)],...Array.from({length:8},(a,l)=>[new ne(.027,.026,.008),l%2?"#d94a7a":"#167779",Qs(0,0,l*Math.PI/4,.053*Math.cos(l*Math.PI/4),.03+.053*Math.sin(l*Math.PI/4),-.135)])])}function Vm(r=Xu()){let t=new Di(.05,0),e=[[new Di(.09,0),"#2f6a2a",nn(0,0,0)]],n=["#f4efe4","#f2c6cf","#f4efe4","#e89aa8","#f4efe4","#f2c6cf","#fff6d8"];return n.forEach((i,s)=>{let o=s/n.length*Math.PI*2;e.push([t,i,nn(Math.cos(o)*.07,.04,Math.sin(o)*.07)]),e.push([new Di(.017,0),"#f8b345",nn(Math.cos(o)*.07,.081,Math.sin(o)*.07)]),e.push([new Ui(.04).scale(1,1.8,.4),"#52864c",Qs(.7,o,0,Math.sin(o)*.092,0,Math.cos(o)*.092)])}),e.push([t,"#fff6d8",nn(0,.09,0)]),e.map(([i,s,o])=>[i,s,r.clone().multiply(o)])}var Wm=()=>us(Vm());function Xm(r=!1){let t=new ne(.115,.115,.05),e=new ne(.09,.11,.1),n=new Yt(.035,.025,.2,6),i=new Yt(.04,.04,.04,6);return us([...Vm(Qs(-.9,0,0,0,.1,-.08)),...r?[]:[[t,"#e9e6dc",nn(.01,-.03,.08)],[e,"#c79673",nn(0,-.02,.02)]],[n,"#3f7a34",Qs(-.9,0,0,0,.03,-.01)],[i,"#f4efe4",Qs(-.9,0,0,0,0,.01)]])}var Ve=(r,t,e,n=t*t*.25)=>{for(let i=0;i<n;i++){let s=Math.random()<.5?0:255;r.fillStyle=`rgba(${s},${s},${s},${Math.random()*e})`,r.fillRect(Math.floor(Math.random()*t),Math.floor(Math.random()*t),1,1)}},JM=[{wall:"#6e3a2c",mortar:"#4e281e",trim:"#8a7c68"},{wall:"#5b5048",mortar:"#3f3731",trim:"#9a8f7a"},{wall:"#7d5a3f",mortar:"#5a3e2a",trim:"#b0a184"}];function qm(r,t){let e=JM[r];return mi(64,(n,i)=>{n.fillStyle=e.wall,n.fillRect(0,0,i,i),n.fillStyle=e.mortar;for(let s=0;s<i;s+=4){n.fillRect(0,s,i,1);for(let o=s/4%2?0:4;o<i;o+=8)n.fillRect(o,s,1,4)}Ve(n,i,.25),n.fillStyle=e.trim,n.fillRect(18,12,28,3),n.fillRect(17,44,30,3),n.fillStyle=t?"#e6c46a":"#14161c",n.fillRect(20,15,24,29),n.fillStyle=t?"#b8913d":"#262a33",n.fillRect(31,15,2,29),n.fillRect(20,28,24,2),n.fillStyle="rgba(0,0,0,0.25)",n.fillRect(22,47,3,10),n.fillRect(38,47,2,14)},!0)}function Ym(){return mi(64,(r,t)=>{r.fillStyle="#2d2e31",r.fillRect(0,0,t,t),Ve(r,t,.35,t*t*.6),r.strokeStyle="rgba(10,10,12,0.8)",r.beginPath(),r.moveTo(5,40),r.lineTo(18,33),r.lineTo(26,37),r.lineTo(40,29),r.stroke(),r.fillStyle="rgba(0,0,0,0.3)",r.fillRect(44,8,9,6)},!0)}function $m(){return mi(64,(r,t)=>{r.fillStyle="#6d6b66",r.fillRect(0,0,t,t),Ve(r,t,.25),r.fillStyle="#4f4d49",r.fillRect(0,0,t,2),r.fillRect(0,0,2,t),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(40,20,5,4),r.fillRect(12,46,4,4)},!0)}function Km(){return mi(64,(r,t)=>{r.fillStyle="#9d7b4c",r.fillRect(0,0,t,t),Ve(r,t,.2),r.fillStyle="#6f5332";for(let e=0;e<t;e+=16)r.fillRect(e,0,1,t);for(let e=-16;e<t;e+=16)r.fillStyle="#e8e2d0",r.beginPath(),r.moveTo(e,t-4),r.lineTo(e+8,t-16),r.lineTo(e+16,t-16),r.lineTo(e+8,t-4),r.fill();r.fillStyle="rgba(30,60,140,0.9)",r.fillRect(0,t-18,t,2)},!0)}function Zm(){return mi(32,(r,t)=>{r.fillStyle="#1b1d24",r.fillRect(0,0,t,t);for(let e=1;e<t;e+=3)for(let n=1;n<t;n+=3)Math.random()<.35&&(r.fillStyle=Math.random()<.8?"#d9b86a":"#f2e6c4",r.fillRect(n,e,1,2))},!0)}function Jm(){return mi(32,(r,t)=>{r.fillStyle="#7a5530",r.fillRect(0,0,t,t),r.fillStyle="#5a3c1f";for(let e=0;e<t;e+=8)r.fillRect(0,e,t,1);r.fillRect(0,0,2,t),r.fillRect(t-2,0,2,t),r.fillStyle="#e0c27a",r.fillRect(14,9,4,14),r.fillRect(15,5,2,4)})}var Nm={brick:(r,t)=>{r.fillStyle="#7a3e2e",r.fillRect(0,0,t,t),r.fillStyle="#4e281e";for(let e=0;e<t;e+=4){r.fillRect(0,e,t,1);for(let n=e/4%2?0:4;n<t;n+=8)r.fillRect(n,e,1,4)}Ve(r,t,.25)},plaster:(r,t)=>{r.fillStyle="#b9ad94",r.fillRect(0,0,t,t),Ve(r,t,.15),r.fillStyle="rgba(0,0,0,0.15)",r.fillRect(0,t-6,t,6)},wood:(r,t)=>{r.fillStyle="#7a5532",r.fillRect(0,0,t,t),r.fillStyle="#5a3c20";for(let e=0;e<t;e+=8)r.fillRect(0,e,t,1);for(let e=0;e<t;e+=8)r.fillRect(e*7%t,e,1,8);Ve(r,t,.2)},concrete:(r,t)=>{r.fillStyle="#6a6a66",r.fillRect(0,0,t,t),Ve(r,t,.3,t*t*.5),r.fillStyle="#55554f",r.fillRect(0,0,t,1),r.fillRect(0,0,1,t)},tar:(r,t)=>{r.fillStyle="#2a2a2c",r.fillRect(0,0,t,t),Ve(r,t,.3,t*t*.5)},tile:(r,t)=>{r.fillStyle="#d8d6cc",r.fillRect(0,0,t,t),r.fillStyle="#9a988e";for(let e=0;e<t;e+=8)r.fillRect(0,e,t,1);for(let e=0;e<t;e+=16)for(let n=0;n<t;n+=8)r.fillRect(e+n/8%2*8,n,1,8);Ve(r,t,.12),r.fillStyle="#2f6a4a",r.fillRect(0,t-6,t,4)},lino:(r,t)=>{for(let e=0;e<t;e+=16)for(let n=0;n<t;n+=16)r.fillStyle=(n+e)%32?"#cfc6ae":"#7c3a2a",r.fillRect(n,e,16,16);Ve(r,t,.15)},stone:(r,t)=>{r.fillStyle="#8a8478",r.fillRect(0,0,t,t),r.fillStyle="#5e5a52";for(let e=0;e<t;e+=16){r.fillRect(0,e,t,1);for(let n=e/16%2?0:16;n<t;n+=32)r.fillRect(n,e,1,16)}Ve(r,t,.25)},deck:(r,t)=>{r.fillStyle="#8e6c44",r.fillRect(0,0,t,t),r.fillStyle="#5e4428";for(let e=0;e<t;e+=6)r.fillRect(e,0,1,t);Ve(r,t,.2)},water:(r,t)=>{r.fillStyle="#183040",r.fillRect(0,0,t,t),r.fillStyle="rgba(120,170,200,0.35)";for(let e=0;e<20;e++)r.fillRect(Math.floor(Math.random()*t),Math.floor(Math.random()*t),4+Math.floor(Math.random()*6),1)},track:(r,t)=>{r.fillStyle="#2a2622",r.fillRect(0,0,t,t),Ve(r,t,.4,t*t*.6),r.fillStyle="#4a3a2a";for(let e=0;e<t;e+=12)r.fillRect(0,e,t,4);r.fillStyle="#8a8a90",r.fillRect(0,18,t,2),r.fillRect(0,44,t,2)},steel:(r,t)=>{r.fillStyle="#9aa0a6",r.fillRect(0,0,t,t),r.fillStyle="#7a8086";for(let e=0;e<t;e+=8)r.fillRect(0,e,t,1);Ve(r,t,.12)},cardboard:(r,t)=>{r.fillStyle="#b08a5a",r.fillRect(0,0,t,t),Ve(r,t,.15),r.fillStyle="#c8b07a",r.fillRect(0,t/2-3,t,6)},orange:(r,t)=>{r.fillStyle="#d9692a",r.fillRect(0,0,t,t),Ve(r,t,.15),r.fillStyle="#efe6d2",r.fillRect(0,6,t,3)},copper:(r,t)=>{r.fillStyle="#5f9a86",r.fillRect(0,0,t,t),Ve(r,t,.3)}};function jm(r){return mi(64,Nm[r]??Nm.concrete,!0)}function Qm(r,t="#1e4d2b",e="#f2e6b8"){let n=document.createElement("canvas");n.width=128,n.height=32;let i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,128,32),i.fillStyle=e,i.font="bold 20px Rajdhani, system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(r,64,17);let s=new Jn(n);return s.colorSpace=_e,s.magFilter=s.minFilter=te,s.generateMipmaps=!1,s}function Qr(r){let t=new Map,e=new Map,n=r.clone();return e0(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=t.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return e.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function e0(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)e0(r.children[n],t.children[n],e)}var Dc=class extends oi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ju(e)}),this.register(function(e){return new Qu(e)}),this.register(function(e){return new td(e)}),this.register(function(e){return new cd(e)}),this.register(function(e){return new hd(e)}),this.register(function(e){return new ud(e)}),this.register(function(e){return new nd(e)}),this.register(function(e){return new id(e)}),this.register(function(e){return new sd(e)}),this.register(function(e){return new rd(e)}),this.register(function(e){return new Ju(e)}),this.register(function(e){return new od(e)}),this.register(function(e){return new ed(e)}),this.register(function(e){return new ld(e)}),this.register(function(e){return new ad(e)}),this.register(function(e){return new Ku(e)}),this.register(function(e){return new Uc(e,Xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Uc(e,Xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new dd(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=zi.extractUrlBase(t);o=zi.resolveURL(c,this.path)}else o=zi.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new Hr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(u){e(u),s.manager.itemEnd(t)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===o0){try{o[Xt.KHR_BINARY_GLTF]=new fd(t)}catch(h){i&&i(h);return}s=JSON.parse(o[Xt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new vd(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case Xt.KHR_MATERIALS_UNLIT:o[h]=new Zu;break;case Xt.KHR_DRACO_MESH_COMPRESSION:o[h]=new pd(s,this.dracoLoader);break;case Xt.KHR_TEXTURE_TRANSFORM:o[h]=new md;break;case Xt.KHR_MESH_QUANTIZATION:o[h]=new gd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function jM(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}function we(r,t,e){let n=r.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var Xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ku=class{constructor(t){this.parser=t,this.name=Xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],c,u=new dt(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],an);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Vs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ai(u),c.distance=h;break;case"spot":c=new jo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),gi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},Zu=class{constructor(){this.name=Xt.KHR_MATERIALS_UNLIT}getMaterialType(){return jt}extendParams(t,e,n){let i=[];t.color=new dt(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],an),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,_e))}return Promise.all(i)}},Ju=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=we(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ju=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return we(this.parser,t,this.name)!==null?hn:null}extendMaterialParams(t,e){let n=we(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new It(s,s)}return Promise.all(i)}},Qu=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return we(this.parser,t,this.name)!==null?hn:null}extendMaterialParams(t,e){let n=we(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},td=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_DISPERSION}getMaterialType(t){return we(this.parser,t,this.name)!==null?hn:null}extendMaterialParams(t,e){let n=we(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ed=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return we(this.parser,t,this.name)!==null?hn:null}extendMaterialParams(t,e){let n=we(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},nd=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_SHEEN}getMaterialType(t){return we(this.parser,t,this.name)!==null?hn:null}extendMaterialParams(t,e){let n=we(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(e.sheenColor=new dt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],an)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,_e)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},id=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return we(this.parser,t,this.name)!==null?hn:null}extendMaterialParams(t,e){let n=we(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},sd=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_VOLUME}getMaterialType(t){return we(this.parser,t,this.name)!==null?hn:null}extendMaterialParams(t,e){let n=we(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return e.attenuationColor=new dt().setRGB(s[0],s[1],s[2],an),Promise.all(i)}},rd=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_IOR}getMaterialType(t){return we(this.parser,t,this.name)!==null?hn:null}extendMaterialParams(t,e){let n=we(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},od=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_SPECULAR}getMaterialType(t){return we(this.parser,t,this.name)!==null?hn:null}extendMaterialParams(t,e){let n=we(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return e.specularColor=new dt().setRGB(s[0],s[1],s[2],an),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,_e)),Promise.all(i)}},ad=class{constructor(t){this.parser=t,this.name=Xt.EXT_MATERIALS_BUMP}getMaterialType(t){return we(this.parser,t,this.name)!==null?hn:null}extendMaterialParams(t,e){let n=we(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}},ld=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return we(this.parser,t,this.name)!==null?hn:null}extendMaterialParams(t,e){let n=we(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},cd=class{constructor(t){this.parser=t,this.name=Xt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},hd=class{constructor(t){this.parser=t,this.name=Xt.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},ud=class{constructor(t){this.parser=t,this.name=Xt.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},Uc=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},dd=class{constructor(t){this.name=Xt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Vn.TRIANGLES&&c.mode!==Vn.TRIANGLE_STRIP&&c.mode!==Vn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let _=new Nt,m=new U,g=new Pe,v=new U(1,1,1),M=new mn(p.geometry,p.material,d);for(let E=0;E<d;E++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,E),l.SCALE&&v.fromBufferAttribute(l.SCALE,E),M.setMatrixAt(E,_.compose(m,g,v));let y=null;for(let E in l)if(E==="_COLOR_0"){let T=l[E];M.instanceColor=new Pi(T.array,T.itemSize,T.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(y===null){let x=M.geometry;y=new le,y.name=x.name;for(let b in x.attributes)y.setAttribute(b,x.attributes[b]);for(let b in x.morphAttributes)y.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(let b of x.groups)y.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),M.geometry=y}let T=l[E];y.setAttribute(E,new Pi(T.array,T.itemSize,T.normalized))}me.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},o0="glTF",xa=12,n0={JSON:1313821514,BIN:5130562},fd=class{constructor(t){this.name=Xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,xa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==o0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-xa,s=new DataView(t,xa),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===n0.JSON){let c=new Uint8Array(t,xa+o,a);this.content=n.decode(c)}else if(l===n0.BIN){let c=xa+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},pd=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=_d[u]||u.toLowerCase();a[h]=o[u]}for(let u in t.attributes){let h=_d[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[t.attributes[u]],f=to[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let p in f.attributes){let _=f.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}h(f)},a,c,an,d)})})}},md=class{constructor(){this.name=Xt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},gd=class{constructor(){this.name=Xt.KHR_MESH_QUANTIZATION}},Fc=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-e,h=(n-e)/u,d=h*h,f=d*h,p=t*c,_=p-c,m=-2*f+3*d,g=f-d,v=1-m,M=g-d+h;for(let y=0;y!==a;y++){let E=o[_+y+a],T=o[_+y+l]*u,x=o[p+y+a],b=o[p+y]*u;s[y]=v*E+M*T+m*x+g*b}return s}},QM=new Pe,xd=class extends Fc{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return QM.fromArray(s).normalize().toArray(s),s}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},to={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},i0={9728:te,9729:Ue,9984:Ol,9985:Yr,9986:Ks,9987:Gn},s0={33071:kn,33648:Pr,10497:zn},qu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_d={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},t1={CUBICSPLINE:void 0,LINEAR:Ps,STEP:Is},Yu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function e1(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Os({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:li})),r.DefaultMaterial}function tr(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function gi(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function n1(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,u=t.length;c<u;c++){let h=t[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,u=t.length;c<u;c++){let h=t[c];if(n){let d=h.POSITION!==void 0?e.getDependency("accessor",h.POSITION):r.attributes.position;o.push(d)}if(i){let d=h.NORMAL!==void 0?e.getDependency("accessor",h.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=h.COLOR_0!==void 0?e.getDependency("accessor",h.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function i1(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function s1(r){let t,e=r.extensions&&r.extensions[Xt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+$u(e.attributes):t=r.indices+":"+$u(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+$u(r.targets[n]);return t}function $u(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function yd(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function r1(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var o1=new Nt,vd=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new jM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?(this.textureLoader=new Zo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Qo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return tr(s,a,i),gi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Xt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(zi.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=qu[i.type],a=to[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Le(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=qu[i.type],c=to[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,_,m;if(f&&f!==h){let g=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,M=e.cache.get(v);M||(_=new c(a,g*f,i.count*f/u),M=new Ds(_,f/u),e.cache.add(v,M)),m=new es(M,l,d%f/u,p)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),m=new Le(_,l,p);if(i.sparse!==void 0){let g=qu.SCALAR,v=to[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,E=new v(o[1],M,i.sparse.count*g),T=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new Le(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,b=E.length;x<b;x++){let I=E[x];if(m.setX(I,T[x*l]),l>=2&&m.setY(I,T[x*l+1]),l>=3&&m.setZ(I,T[x*l+2]),l>=4&&m.setW(I,T[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return u.magFilter=i0[d.magFilter]||Ue,u.minFilter=i0[d.minFilter]||Gn,u.wrapS=s0[d.wrapS]||zn,u.wrapT=s0[d.wrapT]||zn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==te&&u.minFilter!==Ue,i.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(e.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){e.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let _=f;e.isImageBitmapLoader===!0&&(_=function(m){let g=new Fe(m);g.needsUpdate=!0,f(g)}),e.load(zi.resolveURL(d,s.path),_,void 0,p)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),gi(d,o),d.userData.mimeType=o.mimeType||r1(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[Xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Br,Qe.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ss,Qe.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Os}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},l=s.extensions||{},c=[];if(l[Xt.KHR_MATERIALS_UNLIT]){let h=i[Xt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,e))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new dt(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],an),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",h.baseColorTexture,_e)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=Ee);let u=s.alphaMode||Yu.OPAQUE;if(u===Yu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Yu.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==jt&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new It(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==jt&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==jt){let h=s.emissiveFactor;a.emissive=new dt().setRGB(h[0],h[1],h[2],an)}return s.emissiveTexture!==void 0&&o!==jt&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,_e)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),gi(h,s),e.associations.set(h,{materials:t}),s.extensions&&tr(i,h,s),h})}createUniqueName(t){let e=oe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return r0(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],u=s1(c),h=i[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[Xt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=r0(new le,c,e),c.mode===Vn.TRIANGLE_STRIP?d=d.then(f=>Wu(f,ca)):c.mode===Vn.TRIANGLE_FAN&&(d=d.then(f=>Wu(f,Kr))),i[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?e1(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let _=u[f],m=o[f],g,v=c[f];if(m.mode===Vn.TRIANGLES||m.mode===Vn.TRIANGLE_STRIP||m.mode===Vn.TRIANGLE_FAN||m.mode===void 0){let M=s.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&y?new Oo(_,v):new Ct(_,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Vn.LINES)g=new Bo(_,v);else if(m.mode===Vn.LINE_STRIP)g=new Li(_,v);else if(m.mode===Vn.LINE_LOOP)g=new zo(_,v);else if(m.mode===Vn.POINTS)g=new Ho(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&i1(g,s),g.name=e.createUniqueName(s.name||"mesh_"+t),gi(g,s),m.extensions&&tr(i,g,m),e.assignFinalMaterial(g),h.push(g)}for(let f=0,p=h.length;f<p;f++)e.associations.set(h[f],{meshes:t,primitives:f});if(h.length===1)return s.extensions&&tr(i,h[0],s),h[0];let d=new Te;s.extensions&&tr(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ie(tn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Gs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),gi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Nt;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new ko(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],p=i.samplers[f.sampler],_=f.target,m=_.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],_=h[3],m=h[4],g=[];for(let M=0,y=d.length;M<y;M++){let E=d[M],T=f[M],x=p[M],b=_[M],I=m[M];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let R=n._createAnimationTracks(E,T,x,b,I);if(R)for(let P=0;P<R.length;P++)g.push(R[P])}let v=new Bs(s,void 0,g);return gi(v,i),v})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,o1)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new U().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new kr:c.length>1?u=new Te:c.length===1?u=c[0]:u=new me,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),gi(u,s),s.extensions&&tr(n,u,s),s.matrix!==void 0){let h=new Nt;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new Te;n.name&&(s.name=i.createUniqueName(n.name)),gi(s,n),n.extensions&&tr(e,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?s.add(Qr(d)):s.add(d)}let c=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof Qe||d instanceof Fe)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ds[s.path]===ds.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(a);let u;switch(ds[s.path]){case ds.weights:u=Oi;break;case ds.rotation:u=ki;break;case ds.translation:case ds.scale:u=os;break;default:n.itemSize===1?u=Oi:u=os;break}let h=i.interpolation!==void 0?t1[i.interpolation]:Ps,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let _=new u(l[f]+"."+ds[s.path],e.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=yd(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof ki?xd:Fc;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function a1(r,t,e){let n=t.attributes,i=new cn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let u=yd(to[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new U,l=new U;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let d=e.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let _=yd(to[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new pn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function r0(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=_d[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return Wt.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Wt.workingColorSpace}" not supported.`),gi(r,t),a1(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?n1(r,t.targets,e):r})}var En=24,a0={groom:"Jamal",manager:"VenueManager",crasher:"WeddingCrasher",bestman:"BestMan",photo:"Photographer",caterer:"Caterer",dj:"WeddingDJ",frank:"Frank",bruiser:"Bruiser",corndog:"Shieldbearer",lasso:"LinkLasso",wiener:"WienerDog",dogfather:"DogFather",bomber:"SauerkrautBomber",firstperson:"FirstPerson",cartguy:"CartGuy",hotdogcart:"HotdogCart"},c0=["groom","manager","crasher","bestman","photo","caterer","dj"],bd=r=>oe.sanitizeNodeName(r),Md=new Map;async function h0(r="models/roster/"){let t=new Dc,e=Object.keys(a0);return(await Promise.allSettled(e.map(i=>t.loadAsync(`${r}${a0[i]}.glb${i==="groom"?"?v=nyprops1":""}`)))).forEach((i,s)=>{i.status==="fulfilled"?Md.set(e[s],l1(e[s],i.value)):console.warn(`cast: ${e[s]} not loaded`,i.reason)}),Md.size}var er=r=>Md.get(r);function l1(r,t){let e=t.scene;e.updateMatrixWorld(!0);let n=[];e.traverse(a=>{a.isSkinnedMesh&&n.push(a)});let i=n[0].skeleton,s=new Map;for(let a of t.animations){let l=1/0,c=0;for(let u of a.tracks)u.times=u.times.slice(),l=Math.min(l,u.times[0]),c=Math.max(c,u.times[u.times.length-1]);for(let u of a.tracks)u.shift(-l);a.duration=Math.max(1/En,Math.round((c-l)*En)/En),s.set(a.name,a)}for(let a of n)for(let l of[a.material].flat())l.map&&(l.map.magFilter=te,l.map.minFilter=te,l.map.generateMipmaps=!1,l.map.needsUpdate=!0);let o=new cn().setFromObject(e);return{id:r,scene:e,meshes:n,skeleton:i,clips:s,height:o.max.y-o.min.y,baked:new Map}}function Sd(r,t){let e={map:r.map??null,color:r.color?.clone()??new dt(1,1,1),side:Ee};return(r.transparent||r.opacity<1)&&Object.assign(e,{transparent:!0,opacity:r.opacity,depthWrite:!1}),r.alphaTest&&(e.alphaTest=r.alphaTest),r.emissive&&(r.emissive.r||r.emissive.g||r.emissive.b)&&(e.emissive=r.emissive.clone(),e.emissiveIntensity=r.emissiveIntensity??1,r.emissiveMap&&(e.emissiveMap=r.emissiveMap)),t(e)}function eo(r,t){if(r.baked.has(t))return r.baked.get(t);let e=r.clips.get(t);if(!e)return null;let n=Qr(r.scene),i=null;n.traverse(_=>{!i&&_.isSkinnedMesh&&(i=_)});let s=i.skeleton.bones,o=i.skeleton.boneInverses,a=new Ws(n);a.clipAction(e).play();let l=Math.max(1,Math.round(e.duration*En))+1,c=s.length,u=new Float32Array(l*c*16),h=new Map(s.map((_,m)=>[_.name,m])),d=new Float32Array(l*c*3),f=new Nt;for(let _=0;_<l;_++){a.setTime(Math.min(_/En,e.duration-1e-4)),n.updateMatrixWorld(!0);for(let m=0;m<c;m++)f.multiplyMatrices(s[m].matrixWorld,o[m]),f.premultiply(i.bindMatrixInverse).multiply(i.bindMatrix),f.toArray(u,(_*c+m)*16),d[(_*c+m)*3]=s[m].matrixWorld.elements[12],d[(_*c+m)*3+1]=s[m].matrixWorld.elements[13],d[(_*c+m)*3+2]=s[m].matrixWorld.elements[14]}a.stopAllAction();let p={name:t,frames:u,places:d,joints:h,n:l,J:c,len:e.duration};return r.baked.set(t,p),p}function zc(r,t,e){let n=Math.floor(t*En+1e-6),i=r.n-1;return e?(n%i+i)%i:Math.max(0,Math.min(i,n))}function ya(r,t){let e=t.map(o=>r.joints.get(bd(o))).filter(o=>o!==void 0);if(!e.length)return 1;let n=(o,a,l)=>r.places[(o*r.J+a)*3+l],i=0,s=0;for(let o=0;o<r.n-1;o++){let a=e[0];for(let l of e)n(o,l,1)<n(o,a,1)&&(a=l);i+=Math.abs(n(o+1,a,2)-n(o,a,2))*En,s++}return s?i/s:1}function u0(r,t){let e=t.map(s=>r.joints.get(bd(s))).filter(s=>s!==void 0),n=0,i=0;for(let s=0;s<r.n;s++)for(let o of e){let a=r.places[(s*r.J+o)*3+2];a>n&&(n=a,i=s)}return i/En}var Oc=16,kc=class{constructor(t,e,n,i){this.a=t,this.max=e,this.J=t.skeleton.bones.length,this.rows=0,this.texture=null,this.data=null,this.uniform={value:null},this.grow(Oc),this.meshes=[];let s=this.J,o=this.uniform;for(let a of t.meshes){let l=Sd(a.material,n),c=l.onBeforeCompile;l.onBeforeCompile=(d,f)=>{c?.call(l,d,f),d.uniforms.uCastJoints=o,d.vertexShader=d.vertexShader.replace("#include <skinning_pars_vertex>",`uniform highp sampler2D uCastJoints;
            in vec4 skinIndex;
            in vec4 skinWeight;
            mat4 castJoint(float j) {
              int x = int(j) * 4;
              int y = gl_InstanceID;
              return mat4(texelFetch(uCastJoints, ivec2(x, y), 0), texelFetch(uCastJoints, ivec2(x + 1, y), 0),
                texelFetch(uCastJoints, ivec2(x + 2, y), 0), texelFetch(uCastJoints, ivec2(x + 3, y), 0));
            }`).replace("#include <skinbase_vertex>",`mat4 castSkin = skinWeight.x * castJoint(skinIndex.x) + skinWeight.y * castJoint(skinIndex.y)
              + skinWeight.z * castJoint(skinIndex.z) + skinWeight.w * castJoint(skinIndex.w);`).replace("#include <skinnormal_vertex>","objectNormal = (castSkin * vec4(objectNormal, 0.0)).xyz;").replace("#include <skinning_vertex>","transformed = (castSkin * vec4(transformed, 1.0)).xyz;")};let u=l.customProgramCacheKey?.()??"";l.customProgramCacheKey=()=>`${u}-cast${s}`;let h=new mn(a.geometry,l,e);h.count=0,h.frustumCulled=!1;for(let d=0;d<e;d++)h.setColorAt(d,new dt(1,1,1));i.add(h),this.meshes.push(h)}}grow(t){if(t=Math.min(this.max,Math.max(t,Oc)),t<=this.rows)return;let e=new Float32Array(this.J*16*t);this.data&&e.set(this.data);let n=new ns(e,this.J*4,t,_n,un);n.magFilter=n.minFilter=te,n.generateMipmaps=!1,n.needsUpdate=!0,this.texture?.dispose(),this.texture=n,this.data=e,this.rows=t,this.uniform.value=n}set(t,e,n,i,s){t>=this.rows&&this.grow(Math.ceil((t+1)/Oc)*Oc);let o=e.elements,a=n.frames,l=this.data,c=t*this.J*16,u=i*this.J*16;for(let d=0;d<this.J;d++,c+=16,u+=16)for(let f=0;f<4;f++){let p=a[u+f*4],_=a[u+f*4+1],m=a[u+f*4+2],g=a[u+f*4+3];l[c+f*4]=o[0]*p+o[4]*_+o[8]*m+o[12]*g,l[c+f*4+1]=o[1]*p+o[5]*_+o[9]*m+o[13]*g,l[c+f*4+2]=o[2]*p+o[6]*_+o[10]*m+o[14]*g,l[c+f*4+3]=o[3]*p+o[7]*_+o[11]*m+o[15]*g}let h=1+s*3;l0.setRGB(h,h,h);for(let d of this.meshes)d.setColorAt(t,l0)}finish(t){for(let e of this.meshes)e.count=t,e.visible=t>0,e.instanceColor&&(e.instanceColor.needsUpdate=!0);t>0&&(this.texture.needsUpdate=!0)}},l0=new dt,Bc=class{constructor(t,e){this.a=t,this.root=Qr(t.scene),this.root.traverse(n=>{n.isSkinnedMesh&&(n.material=[n.material].flat().map(i=>Sd(i,e)),n.material.length===1&&(n.material=n.material[0]),n.frustumCulled=!1)}),this.mixer=new Ws(this.root),this.loops={};for(let n of["Idle","Walk","Run"]){let i=t.clips.get(n);if(!i)continue;let s=this.mixer.clipAction(i);s.play(),this.loops[n]=s}this.move=null,this.blend={Idle:1,Walk:0,Run:0},this.speeds={};for(let n of["Walk","Run"]){let i=t.clips.has(n)?eo(t,n):null;this.speeds[n]=i?ya(i,["Foot.L","Foot.R"]):1}}has(t){return this.a.clips.has(t)}locomote(t,e){let n=this.loops,i=this.speeds.Walk||1,s=this.speeds.Run||i,o=Math.min(1,Math.max(0,(t-.3)/.5)),a=n.Run?Math.min(1,Math.max(0,(t-i)/Math.max(.1,s-i))):0;this.blend={Idle:1-o,Walk:o*(1-a),Run:o*a};let l=e?-1:1;n.Walk&&(n.Walk.timeScale=l*Math.min(3,Math.max(.5,t/i))),n.Run&&(n.Run.timeScale=l*Math.min(3,Math.max(.5,t/s)))}play(t,e=1,n=null){let i=this.a.clips.get(t);if(!i)return;if(this.move?.name!==t||n===null){this.move?.action.stop();let o=this.mixer.clipAction(i);o.reset(),o.setLoop(la,1),o.clampWhenFinished=!0,o.setEffectiveWeight(1),o.play(),this.move={name:t,action:o,hold:n}}let s=this.move.action;s.timeScale=e,n!==null&&s.time>=n?(s.time=n,s.paused=!0):s.paused=!1,this.move.hold=n}release(t){this.move?.name===t&&this.move.hold!==null&&(this.move.hold=null,this.move.action.paused=!1)}get moving(){let t=this.move;return!!t&&(t.hold!==null||t.action.time<t.action.getClip().duration-.001)}update(t){let e=this.move,n=this.moving;for(let[i,s]of Object.entries(this.loops))s.weight=n?0:this.blend[i]??0;e&&!n&&(e.action.stop(),this.move=null),this.mixer.update(t)}dispose(){this.mixer.stopAllAction(),this.root.traverse(t=>{if(t.isSkinnedMesh)for(let e of[t.material].flat())e.dispose()})}},_a=class{constructor(t,e){this.a=t,this.root=Qr(t.scene),this.root.traverse(n=>{n.isSkinnedMesh&&(n.material=Sd(n.material,e),n.frustumCulled=!1)}),this.mixer=new Ws(this.root),this.current=null,this.play("Idle",0,1,!0)}play(t,e=0,n=1,i=!1){let s=this.a.clips.get(t);if(!s)return;this.current?.action.stop();let o=this.mixer.clipAction(s);o.reset(),o.setLoop(i?Mc:la,i?1/0:1),o.clampWhenFinished=!0,o.timeScale=n,o.time=e,o.paused=!1,o.play(),this.current={name:t,action:o,loop:i,hold:null},this.mixer.update(0)}hold(t,e){if((this.current?.name!==t||this.current.hold===null)&&this.play(t,e,1),!this.current)return;this.current.hold=e;let n=this.current.action.time!==e;this.current.action.time=e,this.current.action.paused=!0,n&&this.mixer.update(0)}get name(){return this.current?.name}get time(){return this.current?.action.time??0}joint(t,e){let n=this.root.getObjectByName(bd(t));return n?n.getWorldPosition(e):null}update(t){let e=this.current;e&&!e.loop&&e.hold===null&&e.action.time>=e.action.getClip().duration-.001&&this.play("Idle",0,1,!0),this.mixer.update(t)}},Hc=_a;var wd={brick:{t:"brick",s:2},plaster:{t:"plaster",s:3},floorboards:{t:"wood",s:2},roof:{t:"tar",s:4},stair:{t:"concrete",s:1.5},iron:{c:"#3a3230"},rail:{c:"#26262a"},wall:{t:"concrete",s:3},mbox:{t:"cardboard",s:.8},table:{t:"wood",s:1.5},couch:{c:"#6a2a2a"},shelf:{t:"wood",s:1.5},bed:{c:"#c8c0b0"},vent:{t:"steel",s:1},tank:{t:"wood",s:2},barricade:{t:"plywood",s:4},dumpster:{c:"#2c5a35"},trash:{c:"#18181a"},crates:{t:"crate",s:.8},shopfront:{c:"#1c2a38"},cellar:{t:"brick",s:2},shopfloor:{t:"lino",s:2},counter:{c:"#c8c0b0"},fridge:{c:"#e8ece8",e:"#304030"},breaker:{c:"#6a6e70"},boiler:{c:"#7a4a2a"},newsbox:{c:"#2d5aa6"},hydrant:{c:"#b8261c"},stall:{c:"#c8342a"},elevator:{t:"steel",s:2},tile:{t:"tile",s:2},platform:{t:"concrete",s:2},ceiling:{c:"#2a2c30"},pillar:{c:"#2f5a3e"},bench:{t:"wood",s:1},trainfloor:{c:"#3a3a40"},train:{t:"steel",s:3},console:{c:"#222226"},seat:{c:"#c8782a"},hull:{t:"orange",s:4},cabin:{t:"orange",s:4},deck:{t:"deck",s:2},wheelhouse:{t:"orange",s:3},seawall:{t:"stone",s:3},stone:{t:"stone",s:3},parapet:{t:"stone",s:2},pedestal:{t:"stone",s:4},planter:{t:"stone",s:2},statue:{t:"copper",s:3},torcharm:{t:"copper",s:2},door:{c:"#9a1c14"},neon:{c:"#39ff7a",e:"#39ff7a"},pick:{c:"#d9b547",e:"#3a2a08"},booth:{t:"plaster",s:3}},c1={asphalt:"asphalt",sidewalk:"sidewalk",concrete:"concrete",floorboards:"wood",shopfloor:"lino",tile:"tile",track:"track",deck:"deck",water:"water",stone:"stone"},no=[[[0,2.9,52],[0,6.1,52],[0,9.3,52],[0,12.5,60],[-4,3,42],[5,5,30]],[[-5.3,5.1,28],[5.3,5.1,14],[-5.3,5.1,0],[5.3,5.1,-14],[-5.3,5.1,-28],[-13,-.6,-2]],[[-10,5.1,-45],[-40,5.1,-59],[-70,5.1,-45],[-100,5.1,-59],[-130,5.1,-45],[-155,5.1,-59]],[[-160,-3.6,-74],[-172,-3.6,-74],[-184,-3.6,-74],[-196,-3.6,-74],[-163,-1,-66],[-176,-3.8,-80]],[[375,4,0],[390,4,-6],[405,4,6],[420,4,0],[395,8,4],[425,3,-6]],[[370,5,330],[430,5,330],[366,5,290],[434,5,290],[400,18,300],[400,5,345]]],d0=new Set(["1","2"]),h1=45,Td=16765562,f0=2302237,p0=25,u1=6,m0=24;function Ed(r,t){return Math.sin(r*37+t*5.1)+Math.sin(r*23+t*2.3)>.3?1:0}function Gc(r,t,e=2){let n=t.x-r.x,i=t.y-r.y,s=t.z-r.z,o=new ne(n,i,s,Math.max(1,Math.ceil(n/4)),Math.max(1,Math.ceil(i/4)),Math.max(1,Math.ceil(s/4)));o.translate(r.x+n/2,r.y+i/2,r.z+s/2);let a=o.getAttribute("position"),l=o.getAttribute("normal"),c=o.getAttribute("uv");for(let u=0;u<a.count;u++){let h=a.getX(u),d=a.getY(u),f=a.getZ(u);Math.abs(l.getX(u))>.5?c.setXY(u,f/e,d/e):Math.abs(l.getZ(u))>.5?c.setXY(u,h/e,d/e):c.setXY(u,h/e,f/e)}return o}function Ad(r){let t={position:[],normal:[],uv:[]};for(let n of r){let i=n.index?n.toNonIndexed():n;for(let s of["position","normal","uv"]){let o=i.getAttribute(s);o?t[s].push(...o.array):s==="uv"&&t.uv.push(...new Array(i.getAttribute("position").count*2).fill(0))}}let e=new le;return e.setAttribute("position",new Ot(t.position,3)),e.setAttribute("normal",new Ot(t.normal,3)),e.setAttribute("uv",new Ot(t.uv,2)),e}function d1(){let r=[],t=[],e=[0];function n(o,a,l,c,u){let h=o.toNonIndexed().translate(l,c,u),d=new dt(a);for(let f=0;f<h.attributes.position.count;f++)t.push(d.r,d.g,d.b);r.push(h)}for(let o=0;o<7;o++){let a=.43-o*.048,l=.082+o*.162;n(new Yt(a,a,.15,16),16036948,0,l,0);for(let c=0;c<12;c++){let u=c*Math.PI/6;n(new zr(.07,6,4).scale(a*3,1,1).rotateY(-u),11941920,a*Math.sin(u),l,a*Math.cos(u))}n(new Yt(a+.035,a+.035,.034,16),o%2?15873059:16764708,0,l+.041,0),n(new Yt(a+.02,a+.03,.027,16),16772538,0,l+.075,0),e.push(t.length/3)}for(let o of[-1,1]){let a=.079*o;n(new Yt(.061,.076,.2,8),o<0?2236721:16773340,a,1.24,0),n(new zr(.061,8,5).scale(1,1.5,1),15101504,a,1.36,0);for(let l of[-1,1])n(new ne(.018,.02,.018),1643041,a+.024*l,1.38,.052);o>0?n(new Yt(.05,.11,.22,6),16775930,a,1.34,-.055):n(new ne(.071,.034,.03),15541817,a,1.3,.055)}e[7]=t.length/3;let i=Ad(r);i.setAttribute("color",new Ot(t,3));let s=new Ct(i,new jt({vertexColors:!0}));return s.ends=e,s}var Vc=class{constructor(t){this.game=t,this.scene=t.scene,this.textures=new Map,this.materials=new Map,this.gated=new Map,this.section=-1,this.build()}texture(t){if(!this.textures.has(t)){let e;t.startsWith("facade")?e=qm(Number(t.slice(6))):t==="asphalt"?e=Ym():t==="sidewalk"?e=$m():t==="plywood"?e=Km():t==="crate"?(e=Jm(),e.wrapS=e.wrapT=zn):e=jm(t),this.textures.set(t,e)}return this.textures.get(t)}material(t,e){if(!this.materials.has(t)){let n=e.t?{map:this.texture(e.t)}:{color:e.c};e.e&&(n.emissive=new dt(e.e)),e.side&&(n.side=e.side),this.materials.set(t,this.game.lambert(n))}return this.materials.get(t)}add(t){return t.matrixAutoUpdate=!1,t.updateMatrix(),this.scene.add(t),t}build(){let t=new Map,e=(c,u,h,d)=>{let f=d?`${c}|${d}`:c;t.has(f)||t.set(f,{key:c,look:u,geos:[],gate:d}),t.get(f).geos.push(h)};this.painted=this.game.lambert({vertexColors:!0});let n=Lm(this);for(let c of _s){if(n.has(c)||c.kind==="blockcart")continue;if(c.kind==="building"){e(`facade${c.style??0}`,{t:`facade${c.style??0}`},Gc(c.min,c.max,0),c.gate),c.sign&&this.sign(c);continue}let u=wd[c.kind]??{c:"#777777"};e(c.kind,u,Gc(c.min,c.max,u.s??2),c.gate)}for(let c of ef)c.kind==="statue"||c.kind==="torcharm"||(c.kind==="building"?e(`facade${c.style??0}`,{t:`facade${c.style??0}`},Gc(c.min,c.max,0),null):e(c.kind,wd[c.kind]??{c:"#5f9a86"},Gc(c.min,c.max,wd[c.kind]?.s??2),null));for(let{key:c,look:u,geos:h,gate:d}of t.values()){if(c.startsWith("facade"))for(let p of h)this.facadeUV(p);let f=this.add(new Ct(Ad(h),this.material(c,u)));d&&(this.gated.has(d)||this.gated.set(d,[]),this.gated.get(d).push(f))}let i=new Map;for(let c of Ra){let u=c1[c.mat]??"concrete",h=c.x1-c.x0,d=c.z1-c.z0,f=u==="asphalt"?4:u==="water"?8:2,p=new wn(h,d,Math.ceil(h/3),Math.ceil(d/3)).rotateX(-Math.PI/2);p.translate((c.x0+c.x1)/2,c.y+.001,(c.z0+c.z1)/2);let _=p.getAttribute("position"),m=p.getAttribute("uv");for(let g=0;g<_.count;g++)m.setXY(g,_.getX(g)/f,-_.getZ(g)/f);i.has(u)||i.set(u,[]),i.get(u).push(p)}for(let[c,u]of i){let h=this.add(new Ct(Ad(u),this.material(`floor:${c}`,{t:c})));c==="water"&&(this.water=h)}let s=new Ct(new Xo(.9,2.2,6),new jt({color:16756784}));s.position.set(Ca.x,Ca.y,Ca.z),this.flame=this.add(s),this.lights=Array.from({length:6},()=>{let c=new ai(16761466,45,22,1.6);return c.layers.enable(1),this.scene.add(c),c});let o=new Yt(.07,.09,5.5,5),a=new ne(.5,.18,.3),l=this.game.lambert({color:2832942});this.heads={};for(let c of d0)this.heads[c]=no[c].map(([u,h,d])=>{if(h<4)return null;let f=new Ct(o,l);f.position.set(u,2.75,d),this.add(f);let p=new Ct(a,new jt({color:Td}));return p.position.set(u,5.4,d),this.add(p),p});this.wave=null,this.buildCart(),this.taxis=Array.from({length:u1},()=>{let c=new Ct(js("taxi",1.9,1.5,4.4,Math.PI),this.painted);return c.matrixAutoUpdate=!0,c.visible=!1,this.scene.add(c),c}),this.buildHazards(),this.buildPickups(),this.marker=new Ct(new Ui(.22,0),new jt({color:15913514,depthTest:!1,transparent:!0,opacity:.85,fog:!1})),this.marker.renderOrder=10,this.marker.visible=!1,this.scene.add(this.marker),this.beam=new Ct(new Yt(.09,.22,4,8),new jt({transparent:!0,opacity:.24,fog:!1,depthTest:!1,depthWrite:!1})),this.beam.visible=!1,this.scene.add(this.beam),this.cake=d1(),this.cake.visible=!1,this.scene.add(this.cake),this.crate=new Ct(js("crates",.85,.66,.72),this.painted),this.crate.position.set(Fn.x,0,Fn.z-1.14),this.crate.visible=!1,this.scene.add(this.crate),this.rugs=jd.map(c=>{let u=document.createElement("canvas");u.width=u.height=256;let h=new Ct(new wn(2.1,2.1),new jt({map:new Jn(u)}));return h.rotation.x=-Math.PI/2,h.position.set(c,.018,51.6),h.visible=!1,this.scene.add(h),h})}facadeUV(t){let e=t.getAttribute("position"),n=t.getAttribute("normal"),i=t.getAttribute("uv");for(let s=0;s<e.count;s++){let o=e.getX(s),a=e.getY(s),l=e.getZ(s);Math.abs(n.getX(s))>.5?i.setXY(s,l/4,a/3.5):Math.abs(n.getZ(s))>.5?i.setXY(s,o/4,a/3.5):i.setXY(s,.02,.02)}}sign(t){let e=t.sign==="bodega"?"BODEGA \xB7 DELI \xB7 ATM":t.sign==="couch"?"COUCH WORLD":t.sign.toUpperCase(),n=new jt({map:Qm(e),side:Ee}),i=Math.min(8,t.max.z-t.min.z-1),s=new Ct(new wn(i,i/4),n),o=Math.abs(t.max.x)<Math.abs(t.min.x);s.position.set(o?t.max.x+.03:t.min.x-.03,t.min.y+.9,(t.min.z+t.max.z)/2),s.rotation.y=o?Math.PI/2:-Math.PI/2,this.add(s)}buildCart(){this.cartGlow=new ai(8060730,0,7,2),this.cartGlow.position.set(Fn.x,1.6,Fn.z),this.scene.add(this.cartGlow);let t=er("cartguy"),e=er("hotdogcart"),n=i=>this.game.lambert(i);t&&(this.castGuy=new Hc(t,n),this.scene.add(this.castGuy.root),this.castGuyStep=ya(eo(t,"Walk"),["Foot.L","Foot.R"])||1),e&&(this.castCart=new Hc(e,n),this.scene.add(this.castCart.root),this.castEscort=new Hc(e,n),this.castEscort.root.visible=!1,this.scene.add(this.castEscort.root)),this.castT=0,this.castLast=null}updateCastIntro(t,e){let n=this.castLast===null?0:Math.max(0,Math.min(.1,e-this.castLast));this.castLast=e;let i=t.st,s=t.t??0,o=t.explore||i==="start"||i==="walkup",a=i==="intro",l=this.castGuy,c=this.castCart,u=(h,d,f,p=1,_=!1)=>{h.name!==d?h.play(d,f,p,_):_&&(h.current.action.timeScale=p)};if(l){let h=a?Math.max(0,s-4.8):0;l.root.visible=t.sec<=1&&(o||a&&s<8),o||!a?u(l,"Idle",0,1,!0):s<2.2?u(l,"TheUsual",s):s<4.8?l.name!=="Startle"&&l.name!=="Idle"&&l.play("Startle",s-2.2):u(l,"Walk",0,Math.min(4,5/this.castGuyStep),!0);let d=Fn.z-h*5-(t.explore?1.65:0),f=t.explore?0:Math.max(0,1-((d-39.75)/.9)**2),p=a&&s>2.2?.6:0;l.root.position.set(Fn.x-1.54-p,f*1.55,d),l.root.rotation.y=t.explore?1.1:h>0?Math.PI:0}if(c)if(c.root.visible=!t.cart&&t.sec<=1,c.root.position.set(Fn.x,Fn.y,Fn.z),c.root.rotation.set(0,0,0),o||a&&s<4.2){if(u(c,"Idle",0,1,!0),a&&s>=2.2){let h=Math.min(1,(s-2.2)/2);c.root.position.x+=Math.sin(e*41)*.05*h,c.root.position.y+=Math.abs(Math.sin(e*33))*.06*h,c.root.rotation.z=Math.sin(e*27)*.04*h}}else a&&s<6.2?u(c,"Outbreak",s-4.2):(c.name!=="Outbreak"||c.current.hold===null)&&c.hold("Outbreak",c.a.clips.get("Outbreak").duration);this.castT+=n,this.castT>=1/En&&(l?.update(this.castT),c?.update(this.castT),this.castEscort?.update(this.castT),this.castT=0)}updateBlockCart(t,e){this.updateCastIntro(t,e);let i=!(t.explore||t.st==="start"||t.st==="walkup")&&!(t.st==="intro"&&(t.t??0)<4.6);this.cartGlow.intensity=i&&t.sec<=1?4+Math.sin(e*5)*1.5:0}buildHazards(){let t=(o,a,l)=>{let c=new Ct(o,new jt({color:a,transparent:!0,opacity:l,depthWrite:!1,side:Ee}));return c.visible=!1,c.frustumCulled=!1,this.scene.add(c),c},e=new Yt(1,1,1,12,1,!0).translate(0,.5,0),n=new rs(.85,1,20).rotateX(-Math.PI/2),i=new Fs(1,16).rotateX(-Math.PI/2),s=js("safe",1.46,1.55,1.32);this.hz=Array.from({length:m0},()=>({safe:new Ct(s,this.painted),cyl:t(e,15254810,.35),ring:t(n,16724e3,.8),disc:t(i,16724e3,.25)}));for(let o of this.hz)o.safe.visible=!1,this.scene.add(o.safe)}buildPickups(){let t=js("champagne",.22,.59,.22),e=new jt({vertexColors:!0});this.pickups=mh.map(n=>{let i=new Ct(t,e);return i.position.set(n.x,n.y+.4,n.z),this.scene.add(i),i})}powerOut(t){return!t.esb&&(t.sec>=1||t.st==="intro"&&t.t>=7)}powerOn(t,e,n){return this.wave={x:t,z:e,t:n},no[1].slice(0,5).map(([i,,s])=>[i,s,.15+Math.hypot(i-t,s-e)/p0])}updateLamps(t,e){let n=this.powerOut(t),i=no[t.sec]??no[0],s=this.heads[t.sec];!n&&!this.wave&&(this.wave=t.sec===1?{x:0,z:0,t:-99}:null);for(let o=0;o<this.lights.length;o++){let a=1;if(t.sec===0)o>=4&&t.st==="intro"&&(a=t.t>=7?0:t.t>=6.5?Ed(e,o):1);else if(t.sec===1){if(o===5)a=n?.8+.2*Ed(e*.3,9):1;else if(n)a=0;else if(this.wave){let[l,,c]=i[o],u=this.wave.t+.15+Math.hypot(l-this.wave.x,c-this.wave.z)/p0;a=e<u?0:e<u+.3?Ed(e,o):1}}this.lights[o].intensity=h1*a,s?.[o]&&s[o].material.color.set(a>.5?Td:f0)}for(let o of d0)if(+o!==t.sec)for(let a of this.heads[o])a?.material.color.set(n?f0:Td)}update(t,e,n,i,s,o){if(!t)return;t.sec!==this.section&&(this.section=t.sec,(no[t.sec]??no[0]).forEach(([f,p,_],m)=>this.lights[m].position.set(f,p,_)));for(let[f,p]of this.gated){let _=o(f);for(let m of p)m.visible=_}this.updateDetails(t,o,e,s),this.updateBlockCart(t,n),this.updateLamps(t,n),this.flame.scale.y=1+Math.sin(n*11)*.08,this.water&&this.water.material.map.offset.set(n*.01,n*.006);let a=this.game.net?.roster?.()??{};this.rugs.forEach((f,p)=>{if(f.visible=t.st==="start"&&p<t.tables.length,!f.visible)return;let _=Object.keys(t.seats).filter(M=>t.seats[M]===p).map(M=>Qd[a[M]?.char]),m=p+JSON.stringify(_)+t.reserved?.[p];if(f.key===m)return;f.key=m;let g=f.material.map,v=g.image.getContext("2d");v.fillStyle=t.reserved?.[p]>=4?"#8b8681":vi[p],v.fillRect(0,0,256,256),v.fillStyle="#181922",v.fillRect(7,7,242,242),v.textAlign="center",v.font="bold 58px sans-serif",v.fillStyle=t.reserved?.[p]>=4?"#999":vi[p],v.fillText("T"+(p+1),128,87),v.font="bold 30px sans-serif",["Tank","Damage","Support","Control"].forEach((M,y)=>{v.fillStyle=_.includes(M)?"#fff":"#747586",v.fillText(M,128,125+y*34)}),g.needsUpdate=!0});let l=t.cart;if(l&&this.castEscort){let f=this.castEscort,p=l[0]/100,_=l[2]/100,m=this.escortAt&&e>0?Math.hypot(p-this.escortAt.x,_-this.escortAt.z)/e:0;this.escortAt={x:p,z:_},this.escortV=(this.escortV??0)+(m-(this.escortV??0))*Math.min(1,e*5),f.root.visible=!0,f.root.position.set(p,l[1]/100,_),f.root.rotation.y=l[3]/100+Math.PI/2,l[6]&&this.escortV>.1?(f.name!=="Escort"&&f.play("Escort",0,1,!0),f.current.action.timeScale=Math.min(3,this.escortV/(Math.PI/2))):f.name!=="Idle"&&f.play("Idle",0,1,!0);let v=1-l[4]/1e3;f.root.traverse(M=>M.isSkinnedMesh&&[M.material].flat().forEach(y=>!y.transparent&&y.color.setRGB(1,1-v*.6,1-v*.6)))}else this.castEscort&&(this.castEscort.root.visible=!1,this.escortAt=null);this.crate.visible=t.sec<=1&&!t.explore&&t.st!=="start",this.crate.rotation.z=t.st==="intro"&&t.t>2.2&&t.t<5?Math.sin(n*38)*.08:0,this.cake.visible=!!l||t.st==="intro"&&t.t>2.7,this.cake.visible?((l?this.castEscort:this.castCart)?.root?.getObjectByName("Canopy")?.scale.setScalar(.001),this.cake.position.set(l?l[0]/100:Fn.x,(l?l[1]/100:0)+1.01,l?l[2]/100:Fn.z),this.cake.geometry.setDrawRange(0,this.cake.ends[l?Aa(l[4]):7])):this.castCart?.root.getObjectByName("Canopy")?.scale.setScalar(1);let c=t.tx??[];this.taxis.forEach((f,p)=>{f.visible=p*3<c.length,f.visible&&(f.position.set(c[p*3]/100,0,c[p*3+1]/100),f.rotation.y=c[p*3+2]>0?Math.PI:0)});let u=t.hz??[];for(let f=0;f<m0;f++){let p=this.hz[f],_=f*7;if(p.safe.visible=p.cyl.visible=p.ring.visible=p.disc.visible=!1,_>=u.length)continue;let[m,g,v,M,y,E,T]=u.slice(_,_+7),x=g/100,b=v/100+.03,I=M/100,R=y/100,P=T>0?E/T:0;m===1?(p.cyl.visible=!0,p.cyl.material.color.set(13160298),p.cyl.material.opacity=.18+.12*Math.min(1,P*4),p.cyl.position.set(x,b-.03,I),p.cyl.scale.set(R*(1+Math.sin(n*3+f)*.05),2.2,R)):m===3||m===4?(p.safe.visible=!0,p.safe.scale.setScalar(m===3?.35:1),p.safe.position.set(x,b+13*P*(2-P),I),p.safe.rotation.y=3*P,p.ring.visible=p.disc.visible=!0,p.ring.position.set(x,b,I),p.disc.position.set(x,b-.01,I),p.ring.scale.setScalar(R),p.disc.scale.setScalar(R*(1-P)),p.ring.material.opacity=.5+Math.sin(n*18)*.3):m===5&&(p.ring.visible=!0,p.ring.position.set(x,b,I),p.ring.scale.setScalar(Math.max(.1,R*(1-P))),p.ring.material.opacity=P)}let h=t.pk??[];this.pickups.forEach((f,p)=>{h[p]&&!f.userData.collected&&(f.userData.fade=.18),f.userData.collected=!!h[p],f.userData.fade=Math.max(0,(f.userData.fade??0)-e),f.visible=!h[p]||f.userData.fade>0,f.scale.setScalar(h[p]?f.userData.fade/.18:1),f.rotation.y=n*2,f.position.y=mh[p].y+.4+Math.sin(n*3+p)*.08});let d=t.goal;this.marker.visible=!t.explore&&!!d&&t.st!=="intro",this.beam.visible=this.marker.visible&&t.st!=="start"&&Math.hypot(d[0]-this.game.pos.x,d[2]-this.game.pos.z)>5,this.marker.visible&&l&&d[0]===l[0]/100&&!this.beam.visible&&(this.marker.visible=!1),this.marker.visible&&(this.beam.position.set(d[0],d[1]+2,d[2]),this.marker.material.color.set(t.tint??vi[0]),this.beam.material.color.copy(this.marker.material.color),this.marker.position.set(d[0],d[1]+2.4+Math.sin(n*3)*.12,d[2]),this.marker.rotation.y=n*2)}};var g0=8,x0=Math.PI/2-.01,f1={1:!0,2:!0,4:!0},Wc=class{constructor(t={}){this.routeAll=t.route?.length?t.route:null,this.route=this.routeAll?[...this.routeAll]:null,this.yaw=0,this.pitch=0,this.sw=0,this.cg=0,this.q=0,this.sk=0,this.tap=0,this.holdHeavy=0,this.mash=0,this.time=0,this.stuckT=0,this.last=null}input(t,e){let{me:n,c:i,d:s}=t,o=t.horde??[];this.time+=e;let a={f:0,s:0,yaw:this.yaw,pitch:this.pitch,sprint:!1,aim:!1,jump:!1,dt:e,atk:!1,blk:!1,sw:this.sw,use:!1,cg:this.cg,q:this.q,sk:this.sk};if(!n||!i||i.down||!s)return a;if(i.held)return this.mash=(this.mash+1)%4,a.use=this.mash<2,a;let l=null,c=1/0,u=0,h=0,d=0,f=!1,p=null,_=!1,m=-Math.sin(this.yaw),g=-Math.cos(this.yaw),v=s.cart&&s.cart[5]?{x:s.cart[0]/100,z:s.cart[2]/100}:null,M=null,y=1/0,E=0,T=0,x=0,b=null;for(let Z=0;Z<o.length;Z+=Na){let mt=o[Z+1],Tt=o[Z+2]/100,X=o[Z+3]/100,it=o[Z+4]/100,vt=o[Z+6];if(mt===10||vt===ti)continue;let Pt=Tt-n.x,pt=X-n.z,bt=Math.hypot(Pt,pt);mt===cf&&(p={x:Tt,y:it,z:X,d:bt,winding:vt===$i}),!(Math.abs(it-n.y)>1.3)&&(v&&Math.hypot(Tt-v.x,X-v.z)<2.4&&bt<y&&(y=bt,M={x:Tt,y:it,z:X,d:bt,kind:mt}),bt<8&&d++,bt<6.5&&(E++,T+=Tt,x+=X),bt>1.8&&bt<15&&(!b||bt<b.d)&&dh(n.x,n.y+1.2,n.z,Tt,it+1,X)&&(b={x:Tt,y:it,z:X,d:bt}),bt<c&&(bt<3||dh(n.x,n.y+1.2,n.z,Tt,it+1,X))&&(c=bt,l={x:Tt,y:it,z:X,d:bt,kind:mt}),bt<2.6&&u++,bt<2.6&&(Pt*m+pt*g)/(bt||1)>.5&&h++,bt<2.6&&vt===$i&&(f=!0),mt===lf&&bt<2.4&&vt!==ho&&(_=!0))}i.cgSec!==s.sec&&i.cg===0&&(d>=10||p&&p.d<8)&&(this.cg++,a.cg=this.cg),!i.ido&&(d>=18||i.hp<50&&u>=4||p&&p.d<9&&s.boss&&s.boss[0]<4e3)&&(this.q++,a.q=this.q);let I=i.alt??0,R=null;I===1&&i.pops>0&&E>=4&&(R={x:T/E,y:n.y,z:x/E}),I===2&&!i.bq&&b&&!(l&&c<1.4)&&(R=b);let P=!!R;i.act===0&&i.sw===0&&this.time-(this.swT??-9)>.45&&(P&&i.w===pf||!P&&i.w===Mi)&&(this.sw++,this.swT=this.time),a.sw=this.sw;let D=s.goal?{x:s.goal[0],y:s.goal[1],z:s.goal[2]}:null;if(this.routeAll){for(s.sf&&s.rm===1?this.route=this.routeAll.slice(1):s.st!=="block"&&s.st!=="walkup"&&s.st!=="intro"&&s.st!=="start"&&(this.route=[]);this.route.length&&Math.hypot(this.route[0].x-n.x,this.route[0].z-n.z)<1.6&&Math.abs(this.route[0].y-n.y)<1.6;)this.route.shift();this.route.length&&(s.st==="block"||s.sf&&s.rm===1)&&(D=this.route[0])}!s.sf&&s.st==="subway"&&n.z>-46&&(D={x:-164,y:0,z:-47});let k=D&&Math.hypot(D.x-n.x,D.z-n.z)<.9&&Math.abs(D.y-n.y)<1.2;s.hold&&k&&(a.use=!0);let C=null,O=s.hz??[];for(let Z=0;Z<O.length;Z+=7){if(!f1[O[Z]])continue;let mt=O[Z+1]/100,Tt=O[Z+3]/100,X=O[Z+4]/100+.8,it=Math.hypot(n.x-mt,n.z-Tt);it<X&&(C={x:n.x+(n.x-mt)/(it||1)*4,z:n.z+(n.z-Tt)/(it||1)*4})}let G=null,V=null;if(!s.sf&&s.st==="subway"&&n.z>-46?V=n.z>-43.6&&Math.abs(n.x+164)>.5?{x:-164,z:n.z}:D:C?V=C:s.st==="boss"&&p?V=p.d>2.6?this.path("boss",n,p):null:M&&y>2.2&&!(l&&c<1.6)?V=this.path("biter",n,M):(!(l&&c<2.4&&!(s.hold&&k))||this.pressOn>0)&&(V=D&&!k?this.path("goal",n,D):null),this.fightT=l&&c<2.4&&D&&!k?(this.fightT??0)+e:0,this.fightT>10&&(this.pressOn=3),this.pressOn=Math.max(0,(this.pressOn??0)-e),R&&i.w===Mi?G=R:l&&c<4?G=l:p&&p.d<6?G=p:V&&(G=V),G){let Z=Math.atan2(-(G.x-n.x),-(G.z-n.z)),mt=Math.atan2(Math.sin(Z-this.yaw),Math.cos(Z-this.yaw));this.yaw+=Math.max(-g0*e,Math.min(g0*e,mt))}let tt=G?Math.abs(Math.atan2(Math.sin(Math.atan2(-(G.x-n.x),-(G.z-n.z))-this.yaw),Math.cos(Math.atan2(-(G.x-n.x),-(G.z-n.z))-this.yaw))):0,q=G&&i.w===Mi?Math.atan2((G.y??n.y)+1-(n.y+1.6),Math.max(.5,Math.hypot(G.x-n.x,G.z-n.z))):-.05;if(this.pitch=Math.max(-x0,Math.min(x0,this.pitch+(q-this.pitch)*Math.min(1,e*8))),a.yaw=this.yaw,a.pitch=this.pitch,V){let Z=V.x-n.x,mt=V.z-n.z,Tt=Math.hypot(Z,mt)||1,X=Math.sin(this.yaw),it=Math.cos(this.yaw);a.f=(Z*-X+mt*-it)/Tt,a.s=(Z*it+mt*-X)/Tt,a.sprint=!l||c>6,V.climb&&(a.jump=!0)}if(this.last&&(a.f||a.s)&&Math.hypot(n.x-this.last.x,n.z-this.last.z)<.02?this.stuckT+=e:this.stuckT=0,this.stuckT>.6&&(a.jump=!0,this.stuckT>1.5&&(a.s=Math.sin(this.time*2)>0?1:-1)),this.last={x:n.x,z:n.z},i.w===Mi){let Z=tt<(I===1?.4:.1);return a.atk=!!R&&Z&&i.act===0&&(Math.floor(this.time*10)&1)===0,a}let Q=l&&c<2.6?l:p&&p.d<3.6?p:null;return Q&&(p&&p.winding&&p.d<4.2&&i.st>=15&&(i.act===0||i.act===2)?a.blk=!0:(u>=4||_)&&i.st>=25&&i.act===0?(a.blk=!0,this.tap=this.tap?this.tap-1:2,a.atk=this.tap>0):h>=3||this.holdHeavy>0||Q===p?(this.holdHeavy=i.act===2?0:this.holdHeavy>0?this.holdHeavy-1:50,a.atk=this.holdHeavy>0):f&&i.act===0&&i.st>40?a.blk=!0:(this.tap=(this.tap+1)%8,a.atk=this.tap<3),a.aim=a.blk||a.atk),a}path(t,e,n){let i=af(`bot:${t}`,e.x,e.y,e.z,n.x,n.y,n.z,this.time);return i?{x:i.x,y:i.y,z:i.z,climb:i.climb&&i.y>e.y+.5}:{x:n.x,y:n.y,z:n.z}}};var _0=Math.PI/2-.01,io=1,ro=1777712,y0=[[ro,8,58],[ro,8,58],[ro,8,58],[1185306,5,45],[1713206,10,75],[1778226,9,66]],Nd=[1119520,6,50],Xc={on:.7,out:1.15},p1=new dt(Nd[0]),Rd={on:1.6,out:1.25},v0=.075,Cd=256,M0=11,va=600,b0=["#f4efe4","#f2c6cf","#d9b547","#7ad1e8","#d94a7a"],m1={0:{id:"frank"},2:{id:"bruiser"},3:{id:"corndog"},4:{id:"lasso"},5:{id:"wiener"},6:{id:"bomber"},9:{id:"dogfather"}},so=["Foot.L","Foot.R"],S0={frank:{walk:"Walk",attack:"Claw",hands:["Hand.L","Hand.R"],feet:so},bruiser:{walk:"Walk",attack:"OverheadSlam",hit:1,feet:so},corndog:{walk:"Walk",attack:"Thrust",hit:.5,clang:"Block",feet:so},lasso:{walk:"Walk",attack:"CastReel",wind:"Windup",throw:.708,out:1.667,reel:2.708,feet:so},wiener:{walk:"Gallop",attack:"Leap",hit:.292,land:1.125,hold:"Pin",feet:["FrontPaw.L","FrontPaw.R","RearPaw.L","RearPaw.R"],quad:!0},dogfather:{walk:"Walk",attack:"CaneSlam",hit:1.125,windup:.8,summon:"ShotCall",feet:so,height:3.8},bomber:{walk:"Walk",attack:"Burst",hit:.75,burst:"Burst",feet:so}},g1=3,x1=new Set(["idle","walk","wind","hold"]),w0=new Nt,T0={groom:{light:"BottleSwing",heavy:"BottleSwing",push:"BottleSwing",cork:"CorkShot"},bestman:{light:"BottleSwing",heavy:"BottleSwing",push:"BottleSwing",cork:"CorkShot"},manager:{light:"ShieldBash",heavy:"ShieldBash",push:"ShieldBash",cork:"DisapprovingGlare",block:["Block",.667]},crasher:{light:"BottleSwing",heavy:"FlailStrike",push:"FlailStrike",cork:"SpinningFlail"},photo:{light:"Snapshot",heavy:"Burst",push:"Flash",cork:"Snapshot"},caterer:{light:"TrayBash",heavy:"TrayBash",push:"TrayBash",cork:"SoupThrow"},dj:{light:"CableWhip",heavy:"CableWhip",push:"SpeakerPulse",cork:"BassDrop"}},_1=["","light","heavy","push","cork","cork","cork","cork","cork"],E0={[vs]:{clip:"BottleAttack",from:.3,rate:2},[ni]:{clip:"BottleAttack",from:.22,rate:2},[Ms]:{clip:"BottleAttack",from:.3,rate:2},[fo]:{clip:"CorkSpray",from:0,rate:.583/ei.pop.at},[ff]:{clip:"PopGun",from:0,rate:.833/ei.shot.at}},Id=62,A0=["#fbf4d8","#f3e3a1","#ffffff","#e9cf78"],R0=40,y1=2.2,C0=15,ge={STEP:1.15,STEP_K:.075,BOB_Y:.03,BOB_X:.02,BOB_PITCH:.005,LAND_K:90,LAND_IMPULSE:.22,LAND_MAX:2.2,LAND_MIN:3,SPRINT_FOV:7,ROLL:.025,KICK_K:170,KICK_ZETA:.75,SHAKE_PITCH:.022,SHAKE_YAW:.018,SHAKE_ROLL:.03,SHAKE_Y:.03,CALM:.35},v1={floorboards:"wood",deck:"wood",track:"metal",roof:"hard"},M1=new Set(["floorboards","shopfloor"]),Ma={STILL:.3,MOVE:.5,HOLD:.35},vn=new U,Mn=new Nt,qc=new Nt,nr=new Pe,fs=new je,xi=new U(1,1,1),ir=new dt,Yc=new U,Pd=new U,An=(r,t,e)=>r+(t-r)*e,Ld=r=>r*r*(3-2*r),Xi=r=>Math.min(1,Math.max(0,r)),Rn={rest:{p:[.27,-.3,-.5],r:[-.5,0,.25]},charge:{p:[.36,-.06,-.4],r:[.45,0,-.65]},lightFrom:{p:[.3,-.04,-.5],r:[.15,0,.35]},lightTo:{p:[-.15,-.34,-.52],r:[-1.2,0,1.25]},heavyFrom:{p:[.46,-.14,-.5],r:[-.35,0,-1.45]},heavyTo:{p:[-.42,-.16,-.55],r:[-.35,0,1.45]},block:{p:[.06,-.2,-.5],r:[0,0,1.45]},push:{p:[.06,-.18,-.72],r:[0,0,1.45]},down:{p:[.3,-.8,-.4],r:[-1,0,.3]}},I0=new U(.36,-.62,.05),b1={p:[.2,-.2,-.4],r:[0,0,0]},$c=class{constructor(t,e,n){this.hud=e,this.sound=n,this.renderer=new Ac({canvas:t,antialias:!1}),this.renderer.setPixelRatio(1),this.ps1=new Nc(this.renderer),this.scene=new Ns,this.scene.background=new dt(ro),this.scene.fog=new No(ro,8,58),this.camera=new Ie(80,1,.03,400),this.camera.rotation.order="YXZ",this.scene.add(this.camera),this.clock=new ta,this.effects=[],this.mode="attract",this.active=!1,this.time=0,this.sensitivity=.0022,this.baseFov=80,this.keys=new Set,this.mouseDown=!1,this.blocking=!1,this.swapCount=0,this.courageCount=0,this.idoCount=0,this.skipCount=0,this.usePrev=!1,this.sprinting=!1,this.touch=null,this.pos=new U,this.vel=new U,this.yaw=0,this.pitch=0,this.onGround=!0,this.net=null,this.remote=new Map,this.stepAcc=0,this.lastSeq=0,this.combat=null,this.bot=null,this.hitstop=0,this.shake=0,this.hurtT=0,this.swings=0,this.downT=0,this.motion=1,this.initFeel(),this.stats={fps:0,frameMs:0,updateMs:0,renderMs:0,alive:0,kills:0,frames:0},this.statFrames=0,this.statAt=performance.now(),this.statUpdate=0,this.statRender=0,this.buildLights(),this.buildMap(),this.buildHorde(),this.buildChunks(),this.buildWeapon(),this.bindInput(),this.buildAttract(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.setAnimationLoop(()=>this.frame())}lambert(t){return this.ps1.patch(new ks(t))}startSolo(t={}){this.startCoop(xf({explore:this.explore,name:t.name,hordeTarget:t.hordeTarget,startCp:t.startCp??-1,seed:t.seed,readable:t.readable,char:t.char})),this.readable=!!t.readable,this.bot=t.bot?new Wc({route:nf[t.bot.route]}):null,this.hud.setMode((this.bot?"Solo \xB7 test bot":"Solo")+(this.readable?" \xB7 readable horde":""))}startCoop(t){this.leaveSession(),this.mode="play",this.net=t,this.stepAcc=0,this.yaw=sf.yaw??0,this.pitch=0,this.swapCount=this.courageCount=this.idoCount=this.skipCount=0,this.groomUse=!1,this.gift=null,this.tablesKey=null,this.tv=!1,this.replay=!1,this.stage="",this.hud.clearDrinks(),this.hitstop=this.shake=this.hurtT=this.downT=0,this.initFeel(),this.clearEffects(),this.esbOnAt=-1,this.flashFade=this.screenFlashK=this.flashLight.intensity=0,this.ring.visible=!1,this.ps1.setFlash?.(0,0,0),this.scenery.wave=null;let e=t.entities(),n=e[t.myId];n&&(this.applyState(n),this.yaw=n.yaw,this.explore&&(this.pitch=.205)),this.lastSeq=Math.max(0,...(e["ev:0"]?.l??[]).map(i=>i.seq)),this.combat=e[`c:${t.myId}`]??null,this.swings=this.combat?.swings??0,this.dogs.clear(),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.syncCamera(),this.hud.setMode(t.solo?"Solo":t.code?`Co-op \xB7 Room ${t.code}`:"Co-op"),this.hud.setKills(t.teamKills()),this.hud.setDown(!1),this.hud.prompt(null)}leaveSession(){if(this.net){this.net=null,this.bot=null;for(let t of this.remote.values())this.removeAvatar(t);this.remote.clear()}}toMenu(){this.setActive(!1),this.leaveSession(),document.body.classList.remove("groom","pop-ready","pop-danger"),this.mode="attract",this.clearEffects(),this.dogs.clear(),this.hud.setDown(!1),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix()}setActive(t){this.active=t,t||this.releaseInput()}applySettings({sensitivity:t,fov:e,volume:n,dither:i=!0,wobble:s=!0,motion:o=100}){this.sensitivity=.0022*t,this.motion=Xi(o/100),this.baseFov=e,this.camera.fov=e,this.camera.updateProjectionMatrix(),this.sound.setVolume(n/100),this.ps1.dither=i,this.ps1.warp=s}buildLights(){let t=new Jo(8753848,2827810,1.6),e=new Vs(10465496,Xc.on);e.position.set(-10,30,12),t.layers.enable(io),e.layers.enable(io),this.scene.add(t,e,e.target),this.moon=e,this.sky=t,this.air={c:new dt(ro),near:8,far:58,out:0},this._airC=new dt,this.flashLight=new ai(16769184,0,30,1.6),this.flashLight.layers.enable(io),this.scene.add(this.flashLight),this.flashFade=0,this.flashLife=1,this.flashPeak=0,this.screenFlashRGB=[0,0,0],this.screenFlashK=0,this.screenFlashLife=1,this.screenFlashPeak=0,this.esbOnAt=-1,this.ring=new Ct(new rs(.85,1,40),new jt({color:16773312,transparent:!0,blending:qs,depthWrite:!1,side:Ee,fog:!1})),this.ring.rotation.x=-Math.PI/2,this.ring.visible=!1,this.ring.userData.t=0,this.scene.add(this.ring)}buildMap(){this.scenery=new Vc(this),this.buildSkyline(),this.city=Pm(this.scene),this.esb.visible=!1}buildSkyline(){let t=Zm();t.repeat.set(2,6);let e=new jt({map:t,fog:!1});this.esbTower=e;let n=new jt({color:1316640,fog:!1}),i=new Te,s=(a,l,c,u=e)=>{let h=new Ct(new ne(a,l,a),u);h.position.y=c+l/2,i.add(h)};s(34,90,0),s(26,60,90),s(18,40,150),s(10,18,190),s(5,14,208,n);let o=new Ct(new Yt(.6,1.8,40,5),n);o.position.y=242,i.add(o),this.esbTop=new Ct(new ne(11,6,11),new jt({color:15261896,fog:!1})),this.esbTop.position.y=199,i.add(this.esbTop),i.position.set(60,-8,-330),i.scale.setScalar(.9),this.esb=i,this.scene.add(i)}buildHorde(){let t=this.lambert({vertexColors:!0}),e=(i,s,o)=>{let a=new mn(i,s,o);a.instanceMatrix.setUsage(ua),a.count=0,a.frustumCulled=!1;for(let l=0;l<o;l++)a.setColorAt(l,ir.setRGB(1,1,1));return this.scene.add(a),a};this.dogKinds=Array.from({length:M0},(i,s)=>{let o=s===0||s===_h?Cd:s===10?8:48,a=m1[s],l=a&&S0[a.id]&&er(a.id);if(l)return this.castKind(s,S0[a.id],l,o);if(s!==yh)return null;let c=Om(s);return{body:e(c.body,t,o),legs:e(c.leg,t,o*2),arms:e(c.arms,t,o),scale:Fm(s),max:o}}),this.corpses=[];let n=new Fs(.38,7).rotateX(-Math.PI/2);this.shadows=new mn(n,new jt({color:0,transparent:!0,opacity:.4,depthWrite:!1}),Cd),this.shadows.count=0,this.shadows.frustumCulled=!1,this.scene.add(this.shadows),this.dogs=new Map}castKind(t,e,n,i){let s=new kc(n,i,h=>this.lambert(h),this.scene),o={idle:eo(n,"Idle")};for(let h of["walk","attack","wind","hold","clang","summon","burst"])e[h]&&(o[h]=eo(n,e[h]));let a=e.height?e.height/n.height:1,l=ya(o.walk,e.feet)*a,c=e.hit??(e.hands?u0(o.attack,e.hands):null),u=lr[t]?lr[t].radius/.32:1;return{cast:{crowd:s,spec:e,clips:o,size:a,walkSpeed:l,hit:c},scale:Math.min(2.5,u),max:i}}updateHorde(t,e){let n=1-Math.exp(-25*e),i=this.time;for(let s=0;s<t.length;s+=Na){let o=t[s],a=t[s+2]/100,l=t[s+3]/100,c=t[s+4]/100,u=t[s+5]/100,h=this.dogs.get(o);h||(h={x:a,z:l,y:c,yaw:u,flash:0},this.dogs.set(o,h)),h.kind=t[s+1],h.state=t[s+6];let d=h.x,f=h.z;h.x=An(h.x,a,n),h.z=An(h.z,l,n);let p=h.x-d,_=h.z-f,g=(p*Math.sin(h.yaw)+_*Math.cos(h.yaw)>.3*Math.hypot(p,_)?-1:1)*Math.hypot(p,_)/Math.max(e,.001);h.gs=Math.abs(g)>20?0:(h.gs??0)+(g-(h.gs??0))*(1-Math.exp(-10*e)),h.y=An(h.y,c,n),h.yaw+=Math.atan2(Math.sin(u-h.yaw),Math.cos(u-h.yaw))*n,h.seen=i}for(let[s,o]of this.dogs)o.seen!==i&&this.dogs.delete(s);this.drawHorde(e)}drawHorde(t){let e=new Array(M0).fill(0),n=Math.floor(this.time*C0)/C0,i=0;for(let[s,o]of this.dogs){let a=this.dogKinds[o.kind];if(!a||e[o.kind]>=a.max)continue;let l=e[o.kind]++,c=s*1.7,u=.08,h=0,d=0,f=-.15;switch(o.state){case co:d=Math.sin(n*4+c)*.35,h=Math.sin(n*2+c)*.12,f=-.25+Math.sin(n*3+c)*.12;break;case Ia:d=Math.sin(n*13+c)*.9,u=.38,f=.15+Math.sin(n*13+c)*.2;break;case $i:u=-.18,f=1.9;break;case Pa:u=.3,f=-.6;break;case ho:u=-.42,h=Math.sin(n*9+c)*.2,f=.9+Math.sin(n*14+c)*.5;break;case ti:f=1.4,d=Math.sin(n*8+c)*.5;break;case uo:f=1.3+Math.sin(n*10+c)*.2,u=.2;break;case La:u=1.1,f=1.6,d=.8;break}if(o.kind===yh&&(h+=o.flash*Math.sin(n*31)*.24),fs.set(u,o.yaw,h,"YXZ"),nr.setFromEuler(fs),o.flash=Math.max(0,o.flash-t*6),a.cast){this.drawCastDog(a,l,s,o,t,n,c),o.state!==ti&&(i=this.dogShadow(i,a,o.x,o.y,o.z));continue}Mn.compose(vn.set(o.x,o.y,o.z),nr,xi.setScalar(a.scale)),a.body.setMatrixAt(l,Mn);for(let[_,m]of[[1,d],[-1,-d]])qc.makeRotationX(m).setPosition(_*.1,Dm,0),a.legs.setMatrixAt(l*2+(_>0?0:1),qc.premultiply(Mn));qc.makeRotationX(f).setPosition(0,Um,0),a.arms.setMatrixAt(l,qc.premultiply(Mn));let p=1+o.flash*3;ir.setRGB(p,p,p),a.body.setColorAt(l,ir),a.arms.setColorAt(l,ir),o.state!==ti&&(Mn.makeTranslation(o.x,o.y+.02,o.z),a.scale!==1&&Mn.scale(vn.set(a.scale,1,a.scale)),this.shadows.setMatrixAt(i++,Mn))}for(let s=this.corpses.length-1;s>=0;s--){let o=this.corpses[s];o.t+=t,o.flash=Math.max(0,o.flash-t*6);let a=this.dogKinds[o.kind],l=o.clip&&a?.cast?.clips[o.clip];if(o.t>=y1||!a?.cast||l&&o.from+o.t>=l.len){this.corpses.splice(s,1);continue}if(e[o.kind]>=a.max)continue;let c=Math.max(0,o.t-1.6)*1.6;if(l){this.placeCast(a,e[o.kind]++,l,zc(l,o.from+o.t,!1),o.x,o.y,o.z,o.yaw,0,0,0);continue}{let u=0;if(o.travel){let f=Math.min(1,o.t/.55),p=o.travel*((1-(o.progress??0))**3-(1-f)**3);o.x+=p*o.dx,o.z+=p*o.dz,o.progress=f,u=Math.min(.9,o.travel*.18)*4*f*(1-f)}let h=Math.min(1,o.t/.45)**2,d=a.cast.spec.quad;this.placeCast(a,e[o.kind]++,a.cast.clips.idle,0,o.x,o.y+u-c+.12*h*a.cast.size,o.z,o.yaw,d?0:-1.45*h,d?1.4*h:0,o.flash),c===0&&(i=this.dogShadow(i,a,o.x,o.y,o.z))}}this.dogKinds.forEach((s,o)=>{if(s){if(s.cast){s.cast.crowd.finish(e[o]);return}s.body.count=s.arms.count=e[o],s.legs.count=e[o]*2,s.body.instanceMatrix.needsUpdate=s.legs.instanceMatrix.needsUpdate=s.arms.instanceMatrix.needsUpdate=!0,s.body.instanceColor&&(s.body.instanceColor.needsUpdate=s.arms.instanceColor.needsUpdate=!0)}}),xi.setScalar(1),this.shadows.count=i,this.shadows.instanceMatrix.needsUpdate=!0,this.stats.alive=this.dogs.size}flashDog(t){let e=this.dogs.get(t);e&&(e.flash=1)}drawCastDog(t,e,n,i,s,o,a){let l=t.cast,c=l.spec,u=i.state,h="idle",d=1;if(u===co||u===Ia||u===ti?h="walk":u===$i?h=l.clips.wind?"wind":"attack":u===La?h="attack":u===uo?h=l.clips.hold?"hold":"attack":u===Pa&&(h=i.clip==="attack"||i.clip==="wind"||i.clip==="hold"?"attack":"idle"),h==="walk"&&u!==ti){let _=Math.abs(i.gs??0);i.gs>Ma.MOVE?i.dir=1:i.gs<-Ma.MOVE&&(i.dir=-1);let m=_<(i.clip==="walk"?Ma.STILL:Ma.MOVE)?0:i.dir??1;i.held=(i.held??0)+s,i.mode!==void 0&&m!==i.mode&&i.held<Ma.HOLD&&(m=i.mode),m!==i.mode&&(i.held=0),i.mode=m,m?d=Math.min(g1,_/l.walkSpeed)*m:h="idle"}else i.mode=void 0;if(h==="attack"&&l.hit&&u===$i&&(d=l.hit/(c.windup??lr[i.kind].windup)),h==="attack"&&u===La&&c.land&&(d=(c.land-l.hit)/.7),i.extra){i.extra.t+=s;let _=l.clips[i.extra.what];if(!_||i.extra.t>=_.len||h!=="idle"&&h!=="walk")i.extra=null;else{this.placeCast(t,e,_,zc(_,i.extra.t,!1),i.x,i.y,i.z,i.yaw,0,0,i.flash),i.clip=null;return}}h!==i.clip&&(i.clip=h,h==="walk"?i.ct=n*.37%1:h==="attack"&&c.throw&&u!==$i?i.ct=c.throw:i.ct=0),h==="attack"&&u===uo&&c.out&&(d=i.ct<c.out?1:.25),i.ct=(i.ct??0)+s*d,h==="attack"&&u===uo&&c.reel&&(i.ct=Math.min(i.ct,c.reel));let f=l.clips[h];h==="attack"&&u===Pa&&i.ct>=f.len&&(i.clip=null);let p=u===ho;this.placeCast(t,e,f,zc(f,i.ct,x1.has(h)),i.x,i.y,i.z,i.yaw,p?-.35:0,p?Math.sin(o*9+a)*.2:0,i.flash,n===this.giant?1.8:1)}placeCast(t,e,n,i,s,o,a,l,c,u,h,d=1){let f=t.cast;fs.set(c,l+Math.PI,u,"YXZ"),w0.compose(vn.set(s,o,a),nr.setFromEuler(fs),xi.setScalar(f.size*d)),xi.setScalar(1),f.crowd.set(e,w0,n,i,h)}castExtra(t,e){let n=this.dogs.get(t);(n&&this.dogKinds[n.kind])?.cast?.clips[e]&&(n.extra={what:e,t:0})}dogShadow(t,e,n,i,s){return t>=Cd?t:(Mn.makeTranslation(n,i+.02,s),e.scale!==1&&Mn.scale(vn.set(e.scale,1,e.scale)),this.shadows.setMatrixAt(t,Mn),t+1)}dropDog(t){let e=this.dogKinds[t.kind];if(!e?.cast||e.cast.spec.burst)return;let n=this.dogs.get(t.id);this.corpses.length>=R0&&this.corpses.shift();let i=n?.x??t.x,s=n?.y??t.y??0,o=n?.z??t.z,a=t.knock?Math.max(0,fh(i,s+.55,o,t.dx,0,t.dz,t.knock)-lr[t.kind].radius):0;this.corpses.push({kind:t.kind,x:i,y:s,z:o,yaw:n?.yaw??Math.atan2(-t.dx||0,-t.dz||1),t:0,flash:1,travel:a,dx:t.dx,dz:t.dz}),this.dogs.delete(t.id)}popBomber(t){let e=this.dogs.get(t.id),n=e?this.dogKinds[e.kind]:this.dogKinds.find(o=>o?.cast?.spec.burst),i=n?.cast?.spec;if(!i?.burst)return;this.corpses.length>=R0&&this.corpses.shift();let s=this.dogKinds.indexOf(n);this.corpses.push({kind:s,x:e?.x??t.x,y:e?.y??t.y??0,z:e?.z??t.z,yaw:e?.yaw??0,t:0,flash:0,clip:"burst",from:i.hit}),this.dogs.delete(t.id)}buildAttract(){let t=hf(),e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let i=0;i<45;i++){let s={kind:"end",x:(n()*2-1)*3.5,z:-30+n()*50,spread:0};uf(t,n()<1/16?_h:0,s,!1,n)}for(let i=0;i<t.used;i++)t.state[i]=n()<.5?co:Ia;this.attractHorde=t}updateAttract(t){let e=this.attractHorde,n=[];for(let i=0;i<e.used;i++)e.on[i]&&n.push(e.id[i],e.kind[i],Math.round(e.x[i]*100),Math.round(e.z[i]*100),0,Math.round(e.yaw[i]*100),co);this.updateHorde(n,t)}buildChunks(){let t=new ne(.09,.09,.09);this.chunkMesh=new mn(t,this.lambert({color:16777215}),va),this.chunkMesh.instanceMatrix.setUsage(ua),this.chunkMesh.frustumCulled=!1;for(let e=0;e<va;e++)this.chunkMesh.setColorAt(e,ir.set("#ffffff"));this.chunkMesh.count=0,this.scene.add(this.chunkMesh),this.chunks=[],this.chunkColors=km.map(e=>new dt(e)),this.confettiFrom=this.chunkColors.length,this.chunkColors.push(...b0.map(e=>new dt(e))),this.foamFrom=this.chunkColors.length,this.chunkColors.push(...A0.map(e=>new dt(e)))}burstChunks(t,e,n,i,s,o,a){for(let l=0;l<o;l++)this.chunks.length>=va&&this.chunks.shift(),this.chunks.push({x:t,y:e+.4+Math.random()*1.1,z:n,vx:i*a*(.4+Math.random())+(Math.random()-.5)*3,vy:2+Math.random()*4,vz:s*a*(.4+Math.random())+(Math.random()-.5)*3,life:1.6+Math.random()*.8,spin:Math.random()*6,size:.7+Math.random()*1.4,color:Math.floor(Math.random()*this.chunkColors.length)})}burstConfetti(t,e,n,i){let s=-Math.sin(i),o=-Math.cos(i);for(let a=0;a<70;a++){this.chunks.length>=va&&this.chunks.shift();let l=i+(Math.random()-.5)*1.7,c=4+Math.random()*8;this.chunks.push({x:t+s*.5,y:e,z:n+o*.5,vx:-Math.sin(l)*c,vy:Math.random()*3,vz:-Math.cos(l)*c,life:1.2+Math.random()*1.2,spin:4+Math.random()*8,size:.5+Math.random()*.6,g:3,color:this.confettiFrom+Math.floor(Math.random()*b0.length)})}}champagneFan(t){let e=t.fizz/Xn.max,n=33,i=5+Math.round(e*3),s=new mn(new Ui(1),new jt({transparent:!0,opacity:.92,depthWrite:!1}),n*i);s.frustumCulled=!1,s.instanceMatrix.setUsage(ua),this.scene.add(s);let o=[];for(let l=0;l<n;l++){let c=t.yaw+(l*2/(n-1)-1)*Xn.half,u=-Math.sin(c),h=-Math.cos(c),d=fh(t.x,t.y+1.45,t.z,u,0,h,Xn.range);for(let f=0;f<i;f++)o.push({angle:c,x:u,z:h,limit:d,jet:f===0,delay:f*.022+Math.random()*.023,speed:f===0?26+Math.random()*6:11+Math.random()*20,rise:f===0?Math.random()*4:Math.random()*7-2,size:f===0?.036:.028+Math.random()*.065,color:f===0?16764246:f%3?16774608:16768893})}let a=l=>{let c=l*.86;s.material.opacity=Math.min(.9,(1-l)*2.4);let u=0;for(let h of o){let d=c-h.delay;if(d<0)continue;let f=.7+h.speed*d;if(f>=h.limit)continue;let p=Math.min(1,(h.limit-f)/1.6),_=t.y+1.32+h.rise*d-7*d*d+Math.sin(t.pitch??0)*Math.min(2,f)*.45;if(_<t.y+.06)continue;let m=h.size*p*Math.min(1,f*.65),g=h.jet?Math.min(1.45,f*.24,h.limit-f):m*(1+3*Math.max(0,1-d*4));vn.set(t.x+h.x*f,_,t.z+h.z*f),nr.setFromEuler(fs.set(Math.atan2(h.rise-14*d,h.speed),h.angle,0,"YXZ")),Mn.compose(vn,nr,xi.set(m,m,g)),s.setMatrixAt(u,Mn),s.setColorAt(u++,ir.setHex(h.color))}fs.order="XYZ",xi.setScalar(1),s.count=u,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)};s.setColorAt(0,ir.setHex(16764246)),a(0),this.addEffect(.86,a,()=>{this.scene.remove(s),s.dispose(),s.geometry.dispose(),s.material.dispose()})}burstFoam(t,e,n,i,s,o){let a=20+o*6;for(let l=0;l<a;l++){this.chunks.length>=va&&this.chunks.shift();let c=i+(Math.random()-.5)*Xn.half*2,u=s+(Math.random()-.4)*.5,h=6+Math.random()*10;this.chunks.push({x:t-Math.sin(i)*.4,y:e,z:n-Math.cos(i)*.4,vx:-Math.sin(c)*Math.cos(u)*h,vy:Math.sin(u)*h+1,vz:-Math.cos(c)*Math.cos(u)*h,life:.5+Math.random()*.5,spin:6,size:.35+Math.random()*.4,g:3,color:this.foamFrom+Math.floor(Math.random()*A0.length)})}}updateChunks(t){let e=0;for(let n=this.chunks.length-1;n>=0;n--){let i=this.chunks[n];if(i.life-=t,i.g&&(i.vx*=1-2.5*t,i.vz*=1-2.5*t),i.life<=0){this.chunks.splice(n,1);continue}i.vy-=(i.g??14)*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.y<.045&&(i.y=.045,i.vy*=-.25,i.vx*=.6,i.vz*=.6);let s=i.size*Math.min(1,i.life*2);fs.set(i.spin*i.life,i.spin*.7*i.life,0),nr.setFromEuler(fs),Mn.compose(vn.set(i.x,i.y,i.z),nr,xi.set(s,s,s)),this.chunkMesh.setMatrixAt(e,Mn),this.chunkMesh.setColorAt(e,this.chunkColors[i.color]),e++}xi.set(1,1,1),this.chunkMesh.count=e,this.chunkMesh.instanceMatrix.needsUpdate=!0,this.chunkMesh.instanceColor&&(this.chunkMesh.instanceColor.needsUpdate=!0)}updateProps(t,e){let n=new Set;for(let[i,s]of Object.entries(t)){if(!i.startsWith("c:")||!s?.bq)continue;this.flying||(this.flying=new Map,this.flyGeo=Wm(),this.flyMat=this.lambert({vertexColors:!0})),n.add(i);let o=this.flying.get(i);o||(o=new Ct(this.flyGeo,this.flyMat),o.scale.setScalar(2.2),this.scene.add(o),this.flying.set(i,o)),o.visible=!0,o.position.set(s.bq[0]/100,s.bq[1]/100,s.bq[2]/100),o.rotation.x+=e*14}for(let[i,s]of this.flying??[])n.has(i)||(s.visible=!1)}buildWeapon(){let t=this.lambert({vertexColors:!0});this.weapon=new Te,this.bottle=new Ct(Bm(),t);let e=Hm();this.gun=new Te,this.gunBody=new Ct(e.gun,t),this.gun.add(this.gunBody),this.kitGeometry=new Map([["default",this.bottle.geometry],["gun",e.gun]]),this.cork=new Ct(e.cork,t),this.gun.add(this.cork),this.muzzle=new me,this.muzzle.position.set(0,.03,-.36),this.gun.add(this.muzzle),this.sleeve=new Ct(zm(),t),this.props=[null,new Ct(Gm(),t),new Ct(Xm(),t)],this.props[1].visible=this.props[2].visible=!1,this.weapon.add(this.bottle,this.gun,this.sleeve,this.props[1],this.props[2]),this.swoosh=new Ct(new rs(.55,.6,14,1,0,Math.PI*.6),new jt({color:16774872,transparent:!0,opacity:0,blending:qs,depthWrite:!1,side:Ee,fog:!1})),this.swoosh.visible=!1,this.weapon.add(this.swoosh),this.swooshT=0,this.flash=new Ct(new wn(.16,.16),new jt({color:16773824,transparent:!0,blending:qs,depthWrite:!1,fog:!1})),this.flash.position.copy(this.muzzle.position),this.flash.visible=!1,this.gun.add(this.flash),this.flashT=0;let n=er("firstperson");this.fp=n?new _a(n,i=>this.lambert(i)):null,this.fp&&(this.fpHolder=new Te,this.fpHolder.add(this.fp.root),this.fpHolder.visible=!1,this.weapon.add(this.fpHolder),this.fpCam=new Ie(Id,1,.005,20),this.camera.add(this.fpCam),this.fpCam.layers.set(io),this.fpAct=0,this.fpSwings=0,this.fpT=0,this.fpLift=new U),this.weapon.traverse(i=>i.layers.set(io)),this.handPos=new U(...Rn.rest.p),this.handRot=new U(...Rn.rest.r),this.camera.add(this.weapon)}updateWeapon(t,e){let n=!!(this.fp&&t.groom&&t.w!==Mi);if(this.fp&&(this.fpHolder.visible=n),this.fpOn=n,n){this.fpHolder.visible=!t.sw,this.bottle.visible=this.gun.visible=this.sleeve.visible=!1,this.props[1].visible=this.props[2].visible=!1,this.updateGroomView(t,e);return}this.sleeve.visible=!0;let i=this.localRole??"groom";if(this.activeKit!==i){let m={manager:["manager","popgun"],crasher:["crasher","bottle"],bestman:["bestman","popgun"],photo:["photo","photo"],caterer:["tray","caterer"],dj:["dj","speaker"]}[i]??["default","gun"];for(let g of m)this.kitGeometry.has(g)||this.kitGeometry.set(g,Rm(g));this.bottle.geometry=this.kitGeometry.get(m[0]),this.gunBody.geometry=this.kitGeometry.get(m[1]),this.activeKit=i}let s=t.w===Mi,o=t.alt??0,a=t.sw/(ys.swap*1e3);this.bottle.visible=!s,this.gun.visible=s&&o===0,this.cork.visible=this.gunBody.geometry===this.kitGeometry.get("gun")&&s&&t.corks>0,this.props[1].visible=s&&o===1,this.props[2].visible=s&&o===2&&!t.bq;let l=Rn.rest,c=null,u=t.actT/1e3;t.down?l=Rn.down:s?l=b1:t.act===vs?c=this.between(Rn.lightFrom,Rn.lightTo,Xi(u/(ei.light.time*.55))):t.act===ni?c=this.between(Rn.heavyFrom,Rn.heavyTo,Xi(u/(ei.heavy.time*.6))):t.act===Ms?c=this.between(Rn.block,Rn.push,Math.sin(Xi(u/ei.push.time)*Math.PI)):t.blk?l=Rn.block:t.ch>0&&(c=this.between(Rn.rest,Rn.charge,Xi(t.ch/(ys.heavyCharge*1e3))));let h=c??{p:l.p,r:l.r},d=c?1:1-Math.exp(-e*16);this.handPos.lerp(vn.set(...h.p),d),this.handRot.lerp(Pd.set(...h.r),d);let f=s?o?this.props[o]:this.gun:this.bottle;f.position.copy(this.handPos),f.position.y-=Math.sin(Xi(a)*Math.PI)*.35;let p=this.cam;if(f.position.x+=Math.sin(p.phase)*.012*p.bob,f.position.y-=(.5+.5*Math.cos(2*p.phase))*.012*p.bob,e>0){let m=tn.clamp((this.yaw-p.lastYaw)/e*.01,-.05,.05)*this.motion,g=tn.clamp((this.pitch-p.lastPitch)/e*-.01,-.04,.04)*this.motion,v=Math.min(1,e*10);p.swayX+=(m-p.swayX)*v,p.swayY+=(g-p.swayY)*v}p.lastYaw=this.yaw,p.lastPitch=this.pitch,f.position.x+=p.swayX,f.position.y+=p.swayY+p.landV*.012,f.rotation.set(this.handRot.x,this.handRot.y,this.handRot.z),vn.copy(f.position).add(Pd.set(0,-.02,.09).applyEuler(f.rotation)).sub(I0);let _=vn.length();this.sleeve.position.copy(I0),this.sleeve.quaternion.setFromUnitVectors(xi.set(0,0,1),vn.normalize()),xi.set(1,1,1),this.sleeve.scale.set(1,1,_),t.swings>this.swings&&(this.swings=t.swings,(t.act===vs||t.act===ni||t.act===Ms)&&this.startSwoosh(t.act)),this.swooshT>0&&(this.swooshT-=e,this.swoosh.material.opacity=Math.max(0,this.swooshT/.12)*.35,this.swoosh.visible=this.swooshT>0),this.flashT>0&&(this.flashT-=e,this.flash.visible=this.flashT>0)}updateGroomView(t,e){let n=this.fp,i=E0[t.act];i&&(t.act!==this.fpAct||t.swings>this.fpSwings)?(n.play(i.clip,i.from+t.actT/1e3*i.rate,i.rate),(t.act===vs||t.act===ni||t.act===Ms)&&this.startSwoosh(t.act)):!t.act&&t.ch>0&&!t.blk?n.hold("BottleAttack",E0[ni].from):!t.act&&n.current?.hold!==null&&n.name==="BottleAttack"&&n.play("Idle",0,1,!0),this.fpAct=t.act,this.fpSwings=t.swings,this.swings=t.swings,this.fpT+=e,this.fpT>=1/En&&(n.update(this.fpT),this.fpT=0);let s=t.act===Ms?Math.sin(Xi(t.actT/1e3/ei.push.time)*Math.PI):0;vn.set(t.blk?-.05:0,t.down?-.5:t.blk?.06:0,t.blk?.03:0-s*.12),this.fpLift.lerp(vn,1-Math.exp(-e*16));let o=this.fpHolder;if(o.position.copy(this.fpLift),t.act===fo){let l=Math.max(0,t.actT/1e3-ei.pop.at),c=Math.sin(l*18)*Math.exp(-l*9);o.position.z+=.065*c,o.position.y+=.04*c}o.rotation.set(t.blk?.25:0,0,t.blk?.5:0);let a=this.cam;if(o.position.x+=Math.sin(a.phase)*.012*a.bob,o.position.y-=(.5+.5*Math.cos(2*a.phase))*.012*a.bob,e>0){let l=tn.clamp((this.yaw-a.lastYaw)/e*.01,-.05,.05)*this.motion,c=tn.clamp((this.pitch-a.lastPitch)/e*-.01,-.04,.04)*this.motion,u=Math.min(1,e*10);a.swayX+=(l-a.swayX)*u,a.swayY+=(c-a.swayY)*u}a.lastYaw=this.yaw,a.lastPitch=this.pitch,o.position.x+=a.swayX*.5,o.position.y+=(a.swayY+a.landV*.012)*.5,this.swooshT>0&&(this.swooshT-=e,this.swoosh.material.opacity=Math.max(0,this.swooshT/.12)*.35,this.swoosh.visible=this.swooshT>0)}between(t,e,n){let i=Ld(n);return{p:t.p.map((s,o)=>An(s,e.p[o],i)),r:t.r.map((s,o)=>An(s,e.r[o],i))}}startSwoosh(t){this.swooshT=.12,this.swoosh.visible=!0,this.swoosh.position.set(0,.02,-.8),t===vs?this.swoosh.rotation.set(0,0,-2.2):t===ni?(this.swoosh.rotation.set(-1.25,0,1.2),this.swoosh.scale.set(1.5,1.5,1)):this.swoosh.rotation.set(0,0,-.9),t!==ni&&this.swoosh.scale.set(1,1,1),this.sound.swoosh(t===ni?1.3:t===Ms?.8:1),t===vs?this.kick(-.008,.008,-.012):t===ni?this.kick(-.01,.03,.02):this.kick(.012,0,0)}bindInput(){document.addEventListener("keydown",t=>{this.active&&(this.keys.add(t.code),t.code==="Tab"&&t.preventDefault(),t.code==="KeyT"&&!t.repeat&&(this.tv=!this.tv),t.code==="KeyR"&&!t.repeat&&this.swapCount++,t.code==="KeyC"&&!t.repeat&&this.courageCount++,t.code==="KeyQ"&&!t.repeat&&this.idoCount++,t.code==="Space"&&t.preventDefault())}),document.addEventListener("keyup",t=>this.keys.delete(t.code)),document.addEventListener("mousedown",t=>{this.active&&(t.button===0&&(this.mouseDown=!0),t.button===2&&(this.blocking=!0))}),document.addEventListener("mouseup",t=>{t.button===0&&(this.mouseDown=!1),t.button===2&&(this.blocking=!1)}),document.addEventListener("mousemove",t=>{this.active&&(Math.abs(t.movementX)>400||Math.abs(t.movementY)>400||(this.yaw-=t.movementX*this.sensitivity,this.pitch=tn.clamp(this.pitch-t.movementY*this.sensitivity,-_0,_0)))}),document.addEventListener("contextmenu",t=>t.preventDefault()),window.addEventListener("blur",()=>this.releaseInput())}releaseInput(){this.keys.clear(),this.mouseDown=!1,this.blocking=!1,this.touch?.release()}sampleInput(t){let e=this.keys,n=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),i=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),s=e.has("ShiftLeft")||e.has("ShiftRight"),o=this.touch,a=o?.held;if(o&&n===0&&i===0){let _=o.moveInput();n=_.f,i=_.s,s=s||_.sprint}let l=this.mouseDown||!!a?.atk,c=this.combat?.groom&&this.groomUse&&l,u=l,h=c||e.has("KeyE")||!!a?.use;h&&!this.usePrev&&this.skipCount++,this.usePrev=h;let d=this.blocking||!!a?.blk,p=this.combat?.w!==Mi&&(d||u);return this.sprinting=s&&n>0&&!p,{f:n,s:i,yaw:this.yaw,pitch:this.pitch,sprint:this.sprinting,aim:p,jump:e.has("Space")||!!a?.jump,dt:t,atk:u,blk:d,sw:this.swapCount,use:h,cg:this.courageCount,q:this.idoCount,sk:this.skipCount}}frame(){let t=performance.now(),e=Math.min(this.clock.getDelta(),.05);this.time+=e,this.mode==="attract"?(this.city.visible=!0,this.esb.visible=!1,this.scene.fog.far=101,this.camera.position.set(1,1.7,43.1),this.camera.lookAt(-6,4.65,31),this.showWalkup||this.updateAttract(e),this.updateChunks(e),this.scenery.update({sec:1,st:"walkup",esb:1},e,this.time,()=>null,this.dogs,uh)):this.net&&(!this.net.solo||this.active)&&this.updatePlay(e);let n=performance.now();this.render();let i=performance.now();if(this.statFrames++,this.statUpdate+=n-t,this.statRender+=i-n,i-this.statAt>=1e3){let s=(i-this.statAt)/1e3;this.stats.fps=Math.round(this.statFrames/s),this.stats.frameMs=+((i-this.statAt)/this.statFrames).toFixed(2),this.stats.updateMs=+(this.statUpdate/this.statFrames).toFixed(2),this.stats.renderMs=+(this.statRender/this.statFrames).toFixed(2),this.statAt=i,this.statFrames=this.statUpdate=this.statRender=0}this.stats.frames++}render(){let t=this.renderer;if(this.ps1.begin(),this.camera.layers.set(0),t.render(this.scene,this.camera),this.mode==="play"&&!this.explore){t.autoClear=!1,t.clearDepth();let e=this.scene.background;this.scene.background=null,this.camera.layers.set(io),t.render(this.scene,this.fpOn?this.fpCam:this.camera),this.scene.background=e,t.autoClear=!0}this.ps1.end()}resize(){let t=window.innerWidth,e=window.innerHeight;if(this.renderer.setSize(t,e),this.ps1.resize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.fpCam){let n=t/e,i=Math.atan(Math.tan(Id*Math.PI/360)*4/3);this.fpCam.fov=n>=4/3?Id:2*Math.atan(Math.tan(i)/n)*180/Math.PI,this.fpCam.aspect=n,this.fpCam.updateProjectionMatrix()}}updatePlay(t){let e=this.net;for(this.stepAcc=Math.min(this.stepAcc+t,.25);this.stepAcc>=bs;){this.stepAcc-=bs;let u;if(this.bot){let h=e.entities();if(!h[e.myId]||!h["d:0"]){e.input({f:0,s:0,yaw:this.yaw,pitch:this.pitch,dt:bs});continue}u=this.bot.input({me:h[e.myId],c:h[`c:${e.myId}`],horde:h["h:0"]?.a??[],d:h["d:0"],id:e.myId},bs),this.yaw=u.yaw,this.pitch=u.pitch}else this.active?u=this.sampleInput(bs):u={f:0,s:0,yaw:this.yaw,pitch:this.pitch,sprint:!1,aim:!1,jump:!1,dt:bs,atk:!1,blk:!1,sw:this.swapCount,use:!1,cg:this.courageCount,q:this.idoCount,sk:this.skipCount};if(this.replay&&(u.replay=!0,this.replay=!1),this.gift&&(u.gift=this.gift,this.gift=null),e.input(u),!this.net)return}let n=e.entities(),i=n["d:0"];this.giant=i?.giant,!e.isHost&&i?.g&&tf(Object.fromEntries(of.map((u,h)=>[u,i.g[h]])));let s=n[e.myId];s&&this.applyState(s);let o=n[`c:${e.myId}`];o&&(this.combat=o);let a=this.hitstop>0;a&&(this.hitstop-=t),a||(this.updateHorde(n["h:0"]?.a??[],t),this.updateChunks(t),this.updateEffects(t)),this.handleEvents(n["ev:0"]),this.updateRemotePlayers(n,e.roster(),t),this.combat&&!a&&this.updateWeapon(this.combat,t),this.updateProps(n,t),this.director=i;let{goal:l,q:c}=hh(i,e.myId);this.scenery.update({...i,goal:l,tint:vi[c]},t,this.time,u=>u===e.myId?this.pos:n[u],this.dogs,uh),this.esbLights(i),this.updateAir(i,t),this.updateEars(i),this.updateHud(n),this.syncCamera(t)}handleEvents(t){if(!t)return;let e=n=>n.p===this.net.myId||n.by===this.net.myId;for(let n of t.l)if(!(n.seq<=this.lastSeq))switch(this.lastSeq=n.seq,this.sound.place&&this.sound.place(e(n)||n.x===void 0?null:n.x,n.z),n.k){case"windup":{let i=this.readable&&this.dogs.get(n.id);if(!i)break;let s=i.x-this.pos.x,o=i.z-this.pos.z,a=Math.hypot(s,o)||1;if(a>4)break;let l=(s*-Math.sin(this.yaw)+o*-Math.cos(this.yaw))/a,c=(s*Math.cos(this.yaw)-o*Math.sin(this.yaw))/a;this.sound.windup(c,l<.64?1:.5);break}case"hit":this.flashDog(n.id),this.burstChunks(n.x,n.y,n.z,n.dx,n.dz,n.cause==="heavy"?4:2,2),this.sound.thwack(n.cause==="heavy"?1.3:1,e(n)?1:.4),e(n)&&(this.hud.hitmarker(!1),this.hitstop=v0,n.cause==="heavy"&&(this.shake=Math.max(this.shake,.18)));break;case"kill":this.dropDog(n),this.burstChunks(n.x,n.y,n.z,n.dx,n.dz,14,n.cause==="heavy"?5:3),this.sound.squelch(e(n)?1:.4),e(n)&&(this.hud.hitmarker(!0),this.hitstop=v0,n.cause==="heavy"&&(this.shake=Math.max(this.shake,.22)));break;case"swing":n.cause==="push"&&n.n&&this.sound.push();break;case"cork":e(n)&&(this.flashT=.05,this.flash.visible=!0,this.kick(.025,(Math.random()-.5)*.012,0),this.fpOn?this.fp.joint("Muzzle",Yc)??this.muzzle.getWorldPosition(Yc):this.muzzle.getWorldPosition(Yc),this.tracer(Yc,Pd.set(n.x,n.y,n.z))),this.sound.cork(e(n)?1:.4);break;case"block":e(n)&&(this.sound.block(),this.shake=Math.max(this.shake,.05));break;case"guardbreak":e(n)&&this.sound.guardBreak();break;case"hurt":e(n)&&(this.hud.hurt(),this.sound.hurt(),this.shake=Math.max(this.shake,.1));break;case"down":e(n)&&this.sound.down();break;case"wipe":this.hud.setDown(!0,this.net.solo?"Back to the checkpoint\u2026":"Everyone is down. Back to the checkpoint\u2026");break;case"restart":this.hud.setDown(!1),this.dogs.clear(),this.chunks.length=0;break;case"rush":this.hud.alert(n.pack?"Horde incoming \xB7 Bruisers":"Horde incoming",3),this.sound.horde();break;case"confetti":this.burstConfetti(n.x,n.y,n.z,n.yaw),this.sound.cork(e(n)?1.3:.5),e(n)&&(this.shake=Math.max(this.shake,.08),this.kick(.035,0,0));break;case"toss":this.sound.swoosh(e(n)?.9:.4);break;case"catch":e(n)&&this.sound.swoosh(.6);break;case"say":{let i=gf[n.id];if(i){let s=i[1];this.combat?.groom&&(s=n.id==="start2"?"Hit enemies to build bubbles. Pop at 3 to 10. Go over 10 and it blows!":s.replace(/\bE\b/g,"Attack")),this.hud.say(i[0],s)}break}case"radio":this.hud.say("Grace",n.text);break;case"horn":this.sound.sfx("horn");break;case"clear":this.shockRing(n.x,n.y+.1,n.z),this.sound.sfx("clang");break;case"drink":(n.p==="*"||n.p===this.net.myId)&&(this.hud.drink(n.kind,mf[n.why]??n.why),this.sound.sfx("clink"));break;case"title":this.hud.title(n.text);break;case"stage":!n.restart&&!n.quiet&&gh[n.stage]&&n.sec!==this.sec&&this.hud.title(xh[n.sec]),this.stage=n.stage,this.sec=n.sec;break;case"checkpoint":this.hud.alert("Checkpoint",2),this.sound.sfx("checkpoint");break;case"cheers":this.sound.sfx("cheers");break;case"peak":this.hud.alert("Horde incoming",3),this.sound.horde();break;case"special":this.hud.alert(lr[n.kind]?.name??"Special",2.5),this.sound.sfx("alarm");break;case"cartshake":this.sound.sfx("clang",.5);break;case"cartgreen":this.shake=Math.max(this.shake,.15),this.sound.sfx("alarm");break;case"blackout":this.blackT=.8,this.shake=Math.max(this.shake,.2),this.sound.sfx("powerdown"),this.sound.horde(),this.sound.duck?.(.1,1.2);break;case"safe":this.sound.sfx("clang",.8);break;case"shockwave":{let i=Math.hypot(n.x-this.pos.x,n.z-this.pos.z);this.shake=Math.max(this.shake,.3),this.sound.sfx("power"),this.sound.sfx("boom",.6),this.cam.punch+=i<40?6:2,this.screenFlash(1,.95,.8,.55,.7),this.flashAt(n.x,n.y+1.5,n.z,16773312,220,.6),this.shockRing(n.x,n.y+.1,n.z),this.sound.duck?.(.2,.8);for(let[s,o,a]of this.scenery.powerOn(n.x,n.z,this.time))this.sound.clunk?.(s,o,a);this.esbOnAt=this.time+1.6;break}case"burst":this.popBomber(n);case"boom":this.sound.sfx("boom",.7),n.x!==void 0&&(this.flashAt(n.x,(n.y??0)+1,n.z,16752704,70,.3),Math.hypot(n.x-this.pos.x,n.z-this.pos.z)<8&&(this.cam.punch+=2));break;case"honk":this.sound.sfx("honk",this.sound.place?1:Math.max(.15,1-Math.hypot(n.x-this.pos.x,n.z-this.pos.z)/40));break;case"taxihit":e(n)&&(this.shake=Math.max(this.shake,.25));break;case"train":this.sound.sfx("horn");break;case"fail":this.hud.alert("Objective failed",3);break;case"cartdown":this.hud.alert("Cake lost \u2022 retrying",3);break;case"clang":this.castExtra(n.id,"clang"),this.sound.sfx("clang",e(n)?1:.4);break;case"shielddown":this.sound.guardBreak();break;case"lasso":e(n)&&this.hud.alert("Lassoed \xB7 mash E",2);break;case"pin":e(n)&&this.hud.alert("Pinned \xB7 mash E",2);break;case"knocked":e(n)&&(this.shake=Math.max(this.shake,.3));break;case"slam":this.sound.sfx("slam"),Math.hypot(n.x-this.pos.x,n.z-this.pos.z)<12&&(this.shake=Math.max(this.shake,.3),this.kick(-.03,0,(Math.random()-.5)*.03));break;case"torch":n.id!==void 0&&this.sound.sfx("alarm");break;case"summon":this.castExtra(n.id,"summon"),this.hud.alert("He called for backup",2.5),this.sound.horde();break;case"heal":e(n)&&this.sound.refill();break;case"courage":e(n)&&this.hud.alert("Liquid Courage",1.5);break;case"ido":this.shake=Math.max(this.shake,.3),this.sound.sfx("boom",.5),e(n)&&(this.cam.punch+=9,this.screenFlash(1,1,1,.35,.45),this.sound.duck?.(.3,.5)),e(n)&&this.hud.alert("I Do",1.5);break;case"pop":{this.champagneFan(n),this.sound.cork(e(n)?1.4:.5),this.sound.sfx("boom",e(n)?.35:.15),e(n)&&(this.kick(.055+n.fizz*.003,(Math.random()-.5)*.02,0),this.shake=Math.max(this.shake,.15+n.fizz*.02),n.n&&this.hud.hitmarker(!1));break}case"bottleBurst":for(let i=0;i<5;i++)this.burstFoam(n.x,n.y+1.45,n.z,n.yaw+i*2*Math.PI/5,.15,2);this.sound.sfx("boom",e(n)?.9:.35),e(n)&&(this.shake=Math.max(this.shake,.6),this.kick(.09,.04,.02),this.hud.alert(`Bottle burst  \u2212${Xn.selfDamage} HP`,1.4));break;case"fizzready":e(n)&&this.hud.alert(this.touch?"Pop ready":"Pop ready \xB7 R",1.5);break;case"nope":if(!e(n))break;n.what==="bubbles"?this.hud.alert(`Hit enemies to build ${Xn.min} bubbles`,1.2):n.what==="corks"?this.hud.alert("Out of corks \xB7 hit hotdogs for bubbles",1.5):n.what==="confetti"?this.hud.alert("Out of confetti \xB7 it reloads",1.2):this.hud.alert(n.what==="ido"?"I Do: once a level":"Liquid Courage: once a section",1.5);break}this.sound.place?.(null)}tableHud(t,e,n,i){let s=document.getElementById("tables"),o=document.getElementById("gift"),a=this.net.roster(),l=this.tv||e.st==="start"||e.st==="done"||this.keys?.has("Tab"),c=Object.keys(e.seats),u=e.tables.map((d,f)=>{let p=c.filter(M=>e.seats[M]===f),_=p.filter(M=>!t["c:"+M]?.down).length,m=e.tasks.find(M=>M.q===f&&M.p<1)??e.tasks.find(M=>M.q===f),g=p.map(M=>[a[M]?.name??"\u2026",a[M]?.char]),v=_?m?(this.tv?lo[m.j][0]:lo[m.j][0].split(" ")[0])+" "+Math.floor(m.p*100)+"%":e.tasks.length?"Guard":e.st==="start"?d+"/4":"\u2665 "+_:"Down";return{players:g,job:v,warning:_<d,progress:m?m.p:_/d}}),h=JSON.stringify([u,i,this.tv,l,n.gifts,this.net.solo,c,e.st]);if(this.tablesKey!==h){if(this.tablesKey=h,s.replaceChildren(),o.replaceChildren(),e.st==="done"&&this.net.isHost){let d=document.createElement("button");d.textContent="Replay \u2022 choose new tables",d.onclick=()=>{this.replay=!0,document.querySelector("[data-action=resume]").click()},o.append(d)}if(!this.net.solo&&(s.classList.toggle("tv",this.tv),s.classList.toggle("chart",l),u.forEach(({players:d,job:f,warning:p,progress:_},m)=>{let g=document.createElement("div");if(g.style.setProperty("--squad",vi[m]),g.style.setProperty("--progress",_*100+"%"),g.className=(p?"warning ":"")+(i===m?"mine":""),g.textContent=(l?"T"+(m+1)+" \xB7 ":"")+Ea[m]+" "+f,l)for(let[v,M]of d){let y=document.createElement("span"),E={groom:"\u{1F935}\u{1F3FD}",manager:"\u{1F9D1}\u{1F3FC}\u200D\u{1F4BC}",dj:"\u{1F3A7}",photo:"\u{1F4F8}",caterer:"\u{1F468}\u{1F3FB}\u200D\u{1F373}",crasher:"\u{1F973}",bestman:"\u{1F935}\u{1F3FB}"};y.textContent=(E[M]??"")+" "+v,g.append(y)}s.append(g)}),n.gifts)){o.append("Give a sip \u2022 "+n.gifts+" left");for(let d of c)if(d!==this.net.myId){let f=document.createElement("button");f.textContent=a[d]?.name??d,f.onclick=()=>{this.gift=d,o.replaceChildren(),this.tablesKey=null},o.append(f)}}}}updateHud(t){let e=this.combat;if(!e)return;let n=t["d:0"];this.hud.setHealth(Math.ceil(e.hp),ys.hp),this.hud.setStamina(e.st,ys.stamina);let i=e.alt??0,s=e.fizz??0,o=s>=Xn.min,a=s>=Xn.warning;if(document.body.classList.toggle("groom",!!e.groom),document.body.classList.toggle("pop-ready",!!e.groom&&o),document.body.classList.toggle("pop-danger",!!e.groom&&a),e.groom){let y=e.sw?"New bottle":a?"Pop now!":o?this.touch?"Bubbles":"R to pop":"Bubbles";this.hud.setWeapon(0,s,Xn.max,null,`${y}  ${s}/${Xn.max}`)}else i===1?this.hud.setWeapon(e.w,e.pops??0,df.confetti.charges,vh[1]):i===2?this.hud.setWeapon(e.w,e.bq?0:1,1,vh[2]):this.hud.setWeapon(e.w,e.corks,ys.corks);if(this.touch){this.swapBtn??=document.querySelector('[data-touch="swap"]');let y=e.groom?"Pop":"Swap";this.swapBtn&&this.swapBtn.textContent!==y&&(this.swapBtn.textContent=y)}if(this.hud.setKills(this.net.teamKills()),this.stats.kills=this.net.teamKills(),this.stats.hp=e.hp,t["ev:0"]?.wipe||this.hud.setDown(!!e.down,e.down?"Revive or regroup in "+e.back+"s":""),!n)return;this.stats.stage=n.st;let{q:l,task:c,goal:u}=hh(n,this.net.myId),h=Ea[l],d=n.cart?Aa(n.cart[4]):0,f=gh[n.st]?.objective??"",p=n.tm>=0?Math.floor(n.tm/60)+":"+String(n.tm%60).padStart(2,"0"):"",_=n.cart&&Math.hypot(this.pos.x-n.cart[0]/100,this.pos.z-n.cart[2]/100,this.pos.y-n.cart[1]/100)<3;n.st==="start"?f=n.t<30&&!this.net.solo?"Choose a rug \u2022 "+Math.ceil(30-n.t)+"s or leave to lock":"Meet the vendor outside":n.sf?f="Leave "+rf[n.rm]?.name+" \u2022 "+f:n.returning?f="\u21A9 Return to the cake":c&&c.p<1?(f=lo[c.j][0]+(c.j===1?"":" \u2022 hold "+(e.groom?"Attack":this.touch?"Use":"E")),p=Math.round(c.p*100)+"% \xB7 "+n.clock+"s"):n.tasks?.length?(f=n.st==="train"&&!n.leg?"Push the cake aboard":"Defend the cake",p=n.tasks.map(y=>Ea[y.q]+" "+Math.round(y.p*100)+"%").join(" \xB7 ")):n.st==="ferry"&&n.tm>=0&&(f="Keep them off the cake"),n.cart&&!n.cart[6]&&["block","island","canal"].includes(n.st)&&!n.tasks.length&&!n.sf&&(p="Stay within 6 m"),n.st==="done"&&(p=d+" of 7 tiers survived"+(this.net.isHost?" \u2022 Pause to replay":"")),e.gifts&&!this.net.solo&&(p+=(p?" \xB7 ":"")+"Pause to give a sip"),this.hud.$section.style.color=vi[l],this.hud.setObjective(n.explore?"":h+" \xB7 "+(xh[n.sec]??""),n.explore?"":f,p),this.tableHud(t,n,e,l),n.boss?this.hud.setObjectiveBar(n.boss[0]/n.boss[1],"The Dog Father \xB7 Cake "+d+"/7",!0):n.cart?this.hud.setObjectiveBar(n.cart[4]/1e3,"Cake "+d+"/7"+(n.cart[5]?n.cart[6]?" \xB7 Rolling":"":" \xB7 Safe")):this.hud.setObjectiveBar(null);let m=n.dr?.[this.net.myId]??[0,0];this.hud.setDrinks(m[0],m[1]),this.hud.setSkills(e.cg??0,e.cgSec===n.sec,e.ido),this.hud.setCheers(n.ch),this.blackT>0&&(this.blackT-=1/60),this.hud.setFade(n.fd>0?Xi(Math.min((2.5-n.fd)/.7,n.fd/.7)):this.blackT>0?.85*Xi(this.blackT/.4):0);let g=this.pos,v=(y,E)=>Math.hypot(y.x-g.x,y.z-g.z)<E&&Math.abs((y.y??0)-g.y)<1.5,M=null;e.held?M=`Mash E to break free \xB7 ${e.mash??0}/${ys.mash}`:e.kd>0?M="Knocked down":Object.keys(n.seats).some(y=>y!==this.net.myId&&t["c:"+y]?.down&&t[y]&&v(t[y],2.2))?M="Hold E \u2022 revive":c&&c.p<1&&c.j!==1&&u&&v({x:u[0],y:u[1],z:u[2]},2)?M="Hold E \u2022 "+lo[c.j][0]:_&&n.clingers&&(M="Hold E \u2022 pull them off"),this.groomUse=!n.explore&&!!e.groom&&!e.down&&!!M,!e.groom&&this.touch&&M&&(M=M.replace(/\bE\b/g,"Use")),e.groom&&M&&(M=M.replace(/\bE\b/g,"Attack")),this.hud.prompt(e.down?null:M)}esbLights(t){if(!this.esbTop||!t)return;let e=this.scenery.powerOut(t),n=this.esbOnAt<0?99:this.time-this.esbOnAt,i=e||n<0?.22:n<1?.22+.78*n:1;this.esbTower.color.setScalar(i),e||n<.9?this.esbTop.material.color.set(2763828):t.esb?this.esbTop.material.color.set(Math.floor(this.time*.8)%2?15250714:12854293):this.esbTop.material.color.set(15261896)}updateAir(t,e){if(!t)return;let n=this.scenery.powerOut(t)?1:0,i=this.air,s=1-Math.exp(-e*1.5);i.out+=(n-i.out)*(n?1-Math.exp(-e*4):s);let[o,a,l]=y0[t.sec]??y0[0];if(this._airC.set(o).lerp(p1,t.sec<=1?i.out:0),i.c.lerp(this._airC,s),i.near+=((t.sec<=1?a+(Nd[1]-a)*i.out:a)-i.near)*s,i.far+=((t.sec<=1?l+(Nd[2]-l)*i.out:l)-i.far)*s,this.scene.fog.color.copy(i.c),this.scene.background.copy(i.c),this.scene.fog.near=i.near,this.city.visible=t.sec<=1,this.esb.visible=!this.city.visible,this.scene.fog.far=this.city.visible?i.far+43:i.far,this.moon.intensity=Xc.on+(Xc.out-Xc.on)*i.out,this.sky.intensity=Rd.on+(Rd.out-Rd.on)*i.out,this.flashFade>0&&(this.flashFade=Math.max(0,this.flashFade-e/this.flashLife),this.flashLight.intensity=this.flashPeak*this.flashFade*this.flashFade),this.screenFlashK>0){this.screenFlashK=Math.max(0,this.screenFlashK-e/this.screenFlashLife);let u=this.screenFlashPeak*this.screenFlashK*this.screenFlashK,[h,d,f]=this.screenFlashRGB;this.ps1.setFlash?.(h*u,d*u,f*u),this.screenFlashK===0&&this.ps1.setFlash?.(0,0,0)}let c=this.ring;if(c?.visible){c.userData.t+=e;let u=c.userData.t/.8;u>=1?c.visible=!1:(c.scale.setScalar(.5+34*(1-(1-u)*(1-u))),c.material.opacity=.7*(1-u))}}flashAt(t,e,n,i,s,o){this.flashFade>0&&this.flashPeak*this.flashFade>s||(this.flashLight.position.set(t,e,n),this.flashLight.color.set(i),this.flashPeak=s,this.flashLife=o,this.flashFade=1,this.flashLight.intensity=s)}screenFlash(t,e,n,i,s){this.screenFlashRGB=[t,e,n],this.screenFlashPeak=i*(ge.CALM+(1-ge.CALM)*this.motion),this.screenFlashLife=s,this.screenFlashK=1}shockRing(t,e,n){this.ring.position.set(t,e,n),this.ring.userData.t=0,this.ring.scale.setScalar(.5),this.ring.visible=!0}playerState(){let t=this.pos,e=this.vel;return{x:t.x,y:t.y,z:t.z,vx:e.x,vy:e.y,vz:e.z,g:this.onGround?1:0,yaw:this.yaw,pitch:this.pitch}}applyState(t){this.pos.set(t.x,t.y,t.z),this.vel.set(t.vx,t.vy,t.vz),this.onGround=!!t.g}initFeel(){this.cam={phase:0,bob:0,wasGround:!0,fallV:0,land:0,landV:0,fov:0,punch:0,roll:0,kick:[0,0,0],kickV:[0,0,0],swayX:0,swayY:0,lastYaw:this.yaw??0,lastPitch:this.pitch??0,fovSet:0}}kick(t,e=0,n=0){let i=An(ge.CALM,1,this.motion)*Math.sqrt(ge.KICK_K)*Math.E,s=this.cam.kickV;s[0]+=t*i,s[1]+=e*i,s[2]+=n*i}groundHere(){let t=this.pos;for(let e of Ra)if(t.x>=e.x0&&t.x<=e.x1&&t.z>=e.z0&&t.z<=e.z1&&Math.abs(t.y-e.y)<.6)return e.mat;return t.y>.3?"roof":"asphalt"}footstep(t){this.sound.step?.(v1[this.groundHere()]??"hard",Math.min(1,.45+t/cr.sprint*.55))}updateEars(t){let e=this.sound;if(!e.listen||(e.listen(this.pos.x,this.pos.z,this.yaw),!t))return;let n=t.sec!==3&&(this.pos.y<-.5||M1.has(this.groundHere()));e.setScene(t.sec,n,this.scenery.powerOut(t));let i=0,s=0,o=0;for(let a of this.dogs.values()){let l=a.x-this.pos.x,c=a.z-this.pos.z,u=l*l+c*c;if(u>625)continue;let h=1-Math.sqrt(u)/25;i+=h,s+=a.x*h,o+=a.z*h}e.hordeNear(i/6,i>0?s/i:this.pos.x,i>0?o/i:this.pos.z)}syncCamera(t=0){let e=this.combat?.down;this.downT=e?Math.min(1,this.downT+t*2):0;let n=An(cr.eye,.35,Ld(this.downT)),i=this.cam,s=this.motion,o=Math.hypot(this.vel.x,this.vel.z),a=this.onGround&&o>.4&&!e&&!this.combat?.held;if(i.bob+=((a?Math.min(o/cr.walk,1.6):0)-i.bob)*Math.min(1,t*8),a){let x=Math.floor(i.phase/Math.PI+.5);i.phase+=t*o/(ge.STEP+ge.STEP_K*o)*Math.PI,Math.floor(i.phase/Math.PI+.5)!==x&&this.footstep(o)}if(this.onGround&&!i.wasGround&&i.fallV<-ge.LAND_MIN){let x=Math.min(-i.fallV*ge.LAND_IMPULSE,ge.LAND_MAX);i.landV-=x*An(ge.CALM,1,s),this.sound.land?.(Math.min(1,x/ge.LAND_MAX)),this.footstep(0)}this.onGround||(i.fallV=this.vel.y),i.wasGround=this.onGround;let l=Math.sqrt(ge.LAND_K);i.landV+=(-ge.LAND_K*i.land-2*l*i.landV)*t,i.land+=i.landV*t;let c=Math.sqrt(ge.KICK_K);for(let x=0;x<3;x++)i.kickV[x]+=(-ge.KICK_K*i.kick[x]-2*ge.KICK_ZETA*c*i.kickV[x])*t,i.kick[x]+=i.kickV[x]*t;let u=this.onGround&&o>cr.walk*1.12?1:0;i.fov+=(u*ge.SPRINT_FOV*s-i.fov)*Math.min(1,t*4),i.punch*=Math.exp(-t*5);let h=this.vel.x*Math.cos(this.yaw)-this.vel.z*Math.sin(this.yaw);i.roll+=(-(h/cr.sprint)*ge.ROLL*s-i.roll)*Math.min(1,t*6);let d=i.bob*s,f=-Math.cos(2*i.phase)*ge.BOB_Y*d,p=Math.sin(i.phase)*ge.BOB_X*d,_=-Math.cos(2*i.phase)*ge.BOB_PITCH*d,m=0,g=0,v=0,M=0;if(this.shake>0){this.shake=Math.max(0,this.shake-t);let x=Math.min(1,this.shake/.3),b=x*x*An(ge.CALM,1,s),I=this.time;m=b*ge.SHAKE_PITCH*(Math.sin(I*23)*.6+Math.sin(I*41+1.7)*.4),g=b*ge.SHAKE_YAW*(Math.sin(I*27+.6)*.6+Math.sin(I*47+2.3)*.4),v=b*ge.SHAKE_ROLL*(Math.sin(I*19+2.9)*.6+Math.sin(I*35+.4)*.4),M=b*ge.SHAKE_Y*Math.sin(I*31+1.1)}let y=Math.cos(this.yaw),E=Math.sin(this.yaw);this.camera.position.set(this.pos.x+y*p,this.pos.y+n+f+i.land+M,this.pos.z-E*p),this.camera.rotation.set(this.pitch+_+i.land*.3+i.kick[0]+m,this.yaw+i.kick[1]+g,Ld(this.downT)*.7+i.roll+i.kick[2]+v);let T=this.baseFov+i.fov+i.punch*An(ge.CALM,1,s);Math.abs(T-i.fovSet)>.02&&(i.fovSet=T,this.camera.fov=T,this.camera.updateProjectionMatrix())}updateRemotePlayers(t,e,n){this.localRole=e[this.net.myId]?.char;let i=this.net;for(let[s,o]of this.remote)t[s]||(this.removeAvatar(o),this.remote.delete(s));for(let[s,o]of Object.entries(t)){if(s===i.myId||s.includes(":"))continue;let a=e[s],l=this.remote.get(s),c=a?.char??"groom";l&&l.char!==c&&(this.removeAvatar(l),this.remote.delete(s),l=null),l||(l=this.createAvatar(c),l.group.position.set(o.x,o.y,o.z),this.remote.set(s,l)),this.setAvatarName(l,a?.name??"\u2026");let u=t["d:0"].seats,h=u[s]===u[i.myId];if(l.label.material.color.set(vi[u[s]]??"#ffffff"),h&&!l.echo&&l.figure){let v=l.model.getObjectByProperty("isSkinnedMesh",!0);if(v){let M=new jt({side:qe,depthFunc:Ir,depthWrite:!1,transparent:!0,opacity:.19,fog:!1}),y=v.clone(!1);y.material=M,y.skeleton=v.skeleton,y.renderOrder=6,v.parent.add(y),l.echo=y}}l.echo&&(l.echo.visible=h,l.echo.material.color.copy(l.label.material.color)),l.label.material.depthTest=!h,l.label.renderOrder=h?12:0,l.label.visible=h||Math.hypot(o.x-this.pos.x,o.z-this.pos.z)<14;let d=1-Math.exp(-20*n),f=l.group.position.x,p=l.group.position.z;l.group.position.lerp(vn.set(o.x,o.y,o.z),d),l.group.rotation.y=o.yaw??0,l.aim.rotation.x=o.pitch??0;let _=Math.hypot(l.group.position.x-f,l.group.position.z-p)/Math.max(n,.001);l.speed=An(l.speed,_,d);let m=l.group.position.x-f,g=l.group.position.z-p;l.back=An(l.back??0,m*Math.sin(l.group.rotation.y)+g*Math.cos(l.group.rotation.y)>.3*Math.hypot(m,g)?1:0,d),this.poseAvatar(l,o,t[`c:${s}`],n)}}createAvatar(t){let e=new Te,n=new Te,i=c0.includes(t)?t:"groom",s=er(i),o=s?new Bc(s,c=>this.lambert(c)):null,a=o?o.root:new Te;a.rotation.y=Math.PI,n.add(a);let l=new Te;return l.position.y=1.4,e.add(n,l),this.scene.add(e),{group:e,body:n,model:a,figure:o,aim:l,char:t,label:null,name:"",speed:0,hurt:0,down:0,hp:null}}poseAvatar(t,e,n,i){t.figure&&this.poseCastAvatar(t,e,n,i)}poseCastAvatar(t,e,n,i){let s=t.figure,o=T0[t.char]??T0.groom;s.locomote(t.speed,t.back>.5);let a=0;if(n){let l=_1[n.act]??"",c=t.char==="groom"&&n.act===fo?"CorkSpray":l&&o[l],u=l&&(n.act!==t.act||n.actT<(t.actT??0));if(c&&u&&s.has(c)){let h=s.a.clips.get(c).duration,d=n.act===fo?ei.pop.time:ei[l]?.time??.6;s.play(c,Math.min(2.5,Math.max(1,h/Math.max(d,.6*h))))}else!n.act&&n.ch>0&&o.heavy&&s.has(o.heavy)?s.play(o.heavy,1,s.a.clips.get(o.heavy).duration*.25):!n.act&&n.blk&&o.block&&s.has(o.block[0])&&s.play(o.block[0],1,o.block[1]);!n.blk&&o.block&&s.release(o.block[0]),!n.ch&&o.heavy&&s.move?.name===o.heavy&&s.move.hold!==null&&!n.act&&s.release(o.heavy),t.act=n.act,t.actT=n.actT,n.held&&(a=Math.sin(this.time*9)*.15),t.hp!==null&&n.hp<t.hp&&(t.hurt=1),t.hp=n.hp,t.down=An(t.down,n.down||n.kd?1:0,1-Math.exp(-8*i))}t.hurt=Math.max(0,t.hurt-i*4),t.body.rotation.set(-.25*t.hurt-1.45*t.down,0,a),t.body.position.y=.18*t.down,t.castT=(t.castT??0)+i,t.castT>=1/En&&(s.update(t.castT),t.castT=0)}setAvatarName(t,e){if(t.name===e)return;t.name=e,t.label&&(t.group.remove(t.label),t.label.material.map.dispose(),t.label.material.dispose());let n=mi(128,(s,o)=>{s.font="bold 20px Rajdhani, system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.lineWidth=4,s.strokeStyle="rgba(0,0,0,0.65)",s.strokeText(e,o/2,o/2),s.fillStyle="#fff",s.fillText(e,o/2,o/2)}),i=new Fo(new Or({map:n,depthWrite:!1}));i.scale.set(1.2,1.2,1),i.position.y=2.4,t.label=i,t.group.add(i)}removeAvatar(t){this.scene.remove(t.group),t.figure?.dispose(),t.label&&(t.label.material.map.dispose(),t.label.material.dispose())}addEffect(t,e,n){this.effects.push({age:0,life:t,update:e,dispose:n})}updateEffects(t){for(let e=this.effects.length-1;e>=0;e--){let n=this.effects[e];n.age+=t;let i=Math.min(n.age/n.life,1);n.update(i,t),i>=1&&(n.dispose(),this.effects.splice(e,1))}}clearEffects(){for(let t of this.effects)t.dispose();this.effects.length=0,this.chunks.length=0}tracer(t,e){let n=new le().setFromPoints([t.clone(),e.clone()]),i=new ss({color:16773560,transparent:!0,opacity:.9}),s=new Li(n,i);this.scene.add(s),this.addEffect(.12,o=>{i.opacity=.9*(1-o)},()=>{this.scene.remove(s),n.dispose(),i.dispose()})}};var dn=r=>document.getElementById(r),Kc=class{constructor(){this.root=dn("hud"),this.mode=dn("hud-mode"),this.kills=dn("hud-kills"),this.health=dn("hud-health"),this.healthText=dn("hud-health-text"),this.stamina=dn("hud-stamina"),this.weapon=dn("hud-weapon"),this.corks=dn("hud-corks"),this.hit=dn("hitmarker"),this.alertEl=dn("hud-alert"),this.promptEl=dn("hud-prompt"),this.hurtEl=dn("hud-hurt"),this.downEl=dn("hud-down"),this.downText=dn("hud-down-text"),this.last={},this.alertTimer=null,this.downShown=!1;for(let t of["section","obj","obj-meta","objbar","objbar-fill","objbar-text","sub","sub-who","sub-text","drink","drink-kind","drink-why","title","cheers","cheers-text","letterbox","fade","drinks","courage","ido"])this[`$${t.replace(/-(.)/g,(e,n)=>n.toUpperCase())}`]=dn(`hud-${t}`);this.subTimer=null,this.drinkTimer=null,this.drinkQueue=[]}setObjective(t,e,n=""){this.changed("section",t)&&(this.$section.textContent=t),this.changed("obj",e)&&(this.$obj.textContent=e),this.changed("objMeta",n)&&(this.$objMeta.textContent=n)}setObjectiveBar(t,e="",n=!1){let i=t!=null;if(this.changed("objbarOn",i)&&this.$objbar.classList.toggle("hidden",!i),!i)return;let s=Math.round(Math.max(0,Math.min(1,t))*1e3)/10;this.changed("objbar",s)&&(this.$objbarFill.style.width=`${s}%`),this.changed("objbarLabel",e)&&(this.$objbarText.textContent=e),this.changed("objbarBoss",n)&&this.$objbar.classList.toggle("boss",n)}say(t,e){this.$subWho.textContent=`${t}:`,this.$subWho.classList.toggle("other",t!=="Grace"),this.$subText.textContent=e,this.$sub.classList.remove("hidden"),clearTimeout(this.subTimer),this.subTimer=setTimeout(()=>this.$sub.classList.add("hidden"),Math.max(3e3,e.length*65))}drink(t,e){this.drinkQueue.push([t,e]),this.drinkQueue.length===1&&this.nextDrink()}nextDrink(){let[t,e]=this.drinkQueue[0];this.$drinkKind.textContent=t==="shot"?"Shot!":"Sip",this.$drinkWhy.textContent=e,this.$drink.classList.toggle("shot",t==="shot"),this.$drink.classList.remove("hidden","show"),this.$drink.offsetWidth,this.$drink.classList.add("show"),clearTimeout(this.drinkTimer),this.drinkTimer=setTimeout(()=>{this.drinkQueue.shift(),this.drinkQueue.length?this.nextDrink():this.$drink.classList.add("hidden")},2600)}clearDrinks(){this.drinkQueue.length=0,clearTimeout(this.drinkTimer),this.$drink.classList.add("hidden")}setDrinks(t,e){let n=`${t} sip${t===1?"":"s"} \xB7 ${e} shot${e===1?"":"s"}`;this.changed("drinks",n)&&(this.$drinks.textContent=n)}title(t){this.$title.textContent=t,this.$title.classList.remove("hidden","show"),this.$title.offsetWidth,this.$title.classList.add("show")}setCheers(t){let e=t>0;this.changed("cheersOn",e)&&this.$cheers.classList.toggle("hidden",!e),e&&this.changed("cheersS",Math.ceil(t))&&(this.$cheersText.textContent=`Everybody drinks \xB7 ${Math.ceil(t)}`)}setCinematic(t){this.changed("cine",t)&&(this.$letterbox.classList.toggle("hidden",!t),this.root.classList.toggle("cinematic",t))}setFade(t){let e=Math.round(t*100)/100;this.changed("fade",e)&&(this.$fade.style.opacity=e)}setSkills(t,e,n){let i=t>0?`C \xB7 Courage ${Math.ceil(t)}s`:"C \xB7 Liquid Courage";this.changed("cg",i+e)&&(this.$courage.textContent=i,this.$courage.classList.toggle("active",t>0),this.$courage.classList.toggle("used",e&&t<=0)),this.changed("ido",n)&&this.$ido.classList.toggle("used",!!n)}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}changed(t,e){return this.last[t]===e?!1:(this.last[t]=e,!0)}setMode(t){this.mode.textContent=t}setKills(t){this.changed("kills",t)&&(this.kills.textContent=t)}setHealth(t,e){this.changed("hp",t)&&(this.health.style.width=`${Math.min(100,100*t/e)}%`,this.health.classList.toggle("low",t<=e*.3),this.healthText.textContent=t)}setStamina(t,e){this.changed("st",t)&&(this.stamina.style.width=`${100*t/e}%`,this.stamina.classList.toggle("low",t<25))}setWeapon(t,e,n,i="Cork gun",s=null){let o=s??(t===1?i??"Cork gun":"Champagne bottle");this.changed("w",o)&&(this.weapon.textContent=o),this.changed("corks",e)|this.changed("corkMax",n)&&this.corks.replaceChildren(...Array.from({length:n},(a,l)=>{let c=document.createElement("i");return l<e&&(c.className="on"),c}))}hitmarker(t){this.hit.classList.remove("show","kill"),this.hit.offsetWidth,this.hit.classList.add("show"),t&&this.hit.classList.add("kill")}alert(t,e){this.alertEl.textContent=t,this.alertEl.classList.add("show"),clearTimeout(this.alertTimer),this.alertTimer=setTimeout(()=>this.alertEl.classList.remove("show"),e*1e3)}prompt(t){this.changed("prompt",t)&&(this.promptEl.textContent=t??"",this.promptEl.classList.toggle("hidden",!t))}hurt(){this.hurtEl.classList.remove("show"),this.hurtEl.offsetWidth,this.hurtEl.classList.add("show")}setDown(t,e=""){this.downShown=t,this.downEl.classList.toggle("hidden",!t),e&&(this.downText.textContent=e)}};var Dd=[.16,.16,.14,.5,.06,.1],S1=.42,w1=14,Zc=class{constructor(){this.ctx=null,this.volume=.6,this.ear={x:0,z:0,yaw:0},this.at=null,this.chain=void 0,this.placed=0,this.placedT=0}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);let e=this.ctx.sampleRate*.5;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let n=this.noise.getChannelData(0);for(let i=0;i<e;i++)n[i]=Math.random()*2-1;this.buildRoom(),this.buildNight()}this.ctx.state==="suspended"&&this.ctx.resume()}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}noiseBurst(t,e,n,i,s){let o=this.dest();if(!o)return;let a=this.ctx.createBufferSource();a.buffer=this.noise;let l=this.ctx.createBiquadFilter();l.type=n,l.frequency.value=i;let c=this.ctx.createGain();c.gain.setValueAtTime(s,t),c.gain.exponentialRampToValueAtTime(.001,t+e),a.connect(l).connect(c).connect(o),a.start(t),a.stop(t+e)}tone(t,e,n,i,s,o){let a=this.dest();if(!a)return;let l=this.ctx.createOscillator();l.type=e,l.frequency.setValueAtTime(n,t),l.frequency.exponentialRampToValueAtTime(i,t+s);let c=this.ctx.createGain();c.gain.setValueAtTime(o,t),c.gain.exponentialRampToValueAtTime(.001,t+s),l.connect(c).connect(a),l.start(t),l.stop(t+s)}buildRoom(){let t=this.ctx,e=t.sampleRate,n=Math.floor(e*1.7),i=t.createBuffer(2,n,e);for(let s=0;s<2;s++){let o=i.getChannelData(s);for(let a=0;a<n;a++){let l=a/e;o[a]=(Math.random()*2-1)*Math.exp(-l*3.2)*(l<.012?l/.012:1)}}this.verb=t.createConvolver(),this.verb.buffer=i,this.verbIn=t.createGain(),this.verbIn.gain.value=Dd[0],this.verbIn.connect(this.verb).connect(this.master),this.bus=t.createGain(),this.bus.connect(this.master),this.bus.connect(this.verbIn)}listen(t,e,n){this.ear.x=t,this.ear.z=e,this.ear.yaw=n}place(t,e){this.at=t==null?null:{x:t,z:e},this.chain=void 0}hear(t,e){let n=t-this.ear.x,i=e-this.ear.z,s=Math.hypot(n,i),o=Math.pow(1+Math.max(0,s-2)/8,-1.2),l=(s>.01?(n*Math.cos(this.ear.yaw)-i*Math.sin(this.ear.yaw))/s:0)*Math.min(1,s/3)*.85;return[o,l,Math.max(700,2e4*Math.exp(-s/18)),s]}dest(){if(!this.at)return this.bus??this.master;if(this.chain!==void 0)return this.chain;let t=this.ctx,e=t.currentTime;e-this.placedT>.25&&(this.placedT=e,this.placed=0);let[n,i,s,o]=this.hear(this.at.x,this.at.z);if(n<.02||++this.placed>w1)return this.chain=null;let a=t.createGain();a.gain.value=n;let l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=s,a.connect(l);let c=l;if(t.createStereoPanner){let h=t.createStereoPanner();h.pan.value=i,c=c.connect(h)}c.connect(this.master);let u=t.createGain();return u.gain.value=Math.min(1.2,.6+o/30),c.connect(u).connect(this.verbIn),this.chain=a}buildNight(){let t=this.ctx,e=t.sampleRate,n=e*4,i=t.createBuffer(1,n,e),s=i.getChannelData(0);for(let d=0;d<n;d++)s[d]=Math.random()*2-1;this.night=t.createGain(),this.night.connect(this.master);let o=(d,f,p)=>{let _=t.createBufferSource();_.buffer=i,_.loop=!0,_.loopStart=Math.random()*2;let m=t.createBiquadFilter();m.type=d,m.frequency.value=f,p&&(m.Q.value=p);let g=t.createGain();return g.gain.value=0,_.connect(m).connect(g).connect(this.night),_.start(0,Math.random()*3),{f:m,g}};this.rumble=o("lowpass",160),this.hiss=o("bandpass",1100,.7),this.water=o("lowpass",520);let a=t.createOscillator();a.frequency.value=.13;let l=t.createGain();l.gain.value=.012,a.connect(l).connect(this.hiss.g.gain),a.start(),this.hum=t.createGain(),this.hum.gain.value=0;let c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=260;for(let[d,f]of[[60,1],[120,.5]]){let p=t.createOscillator();p.type="sawtooth",p.frequency.value=d;let _=t.createGain();_.gain.value=f,p.connect(_).connect(c),p.start()}c.connect(this.hum).connect(this.night),this.mutter=t.createGain(),this.mutter.gain.value=0;let u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=340,u.Q.value=2,this.mutterF=u;for(let d of[82,97,113]){let f=t.createOscillator();f.type="sawtooth",f.frequency.value=d;let p=t.createOscillator();p.frequency.value=.7+Math.random();let _=t.createGain();_.gain.value=4,p.connect(_).connect(f.frequency),f.connect(u),f.start(),p.start()}let h=u.connect(this.mutter);t.createStereoPanner&&(this.mutterPan=t.createStereoPanner(),h=h.connect(this.mutterPan)),h.connect(this.night),h.connect(this.verbIn),this.scene={sec:-1,under:!1,out:!1},this.nextSiren=t.currentTime+20+Math.random()*25}setScene(t,e,n){if(!this.night)return;let i=this.scene,s=this.ctx.currentTime;if(t!==i.sec||e!==i.under||n!==i.out){let o=(c,u,h=.8)=>c.setTargetAtTime(u,s,h),a=t<=2,l=t===4||t===5;o(this.verbIn.gain,e?S1:Dd[t]??Dd[0]),o(this.rumble.g.gain,t===3?.09:e?.05:.07),o(this.rumble.f.frequency,e||t===3?110:160),o(this.hiss.g.gain,e?.004:a?.02:l?.03:.008),o(this.water.g.gain,t===4?.07:t===5?.035:0),o(this.hum.gain,n?0:a?.006:t===3?.012:.002,n?.05:.3),i.sec=t,i.under=e,i.out=n}t<=2&&!e&&s>this.nextSiren&&(this.nextSiren=s+35+Math.random()*45,this.siren())}hordeNear(t,e,n){if(!this.mutter)return;let i=this.ctx.currentTime,[,s]=this.hear(e,n);this.mutter.gain.setTargetAtTime(Math.min(.05,t*.016),i,.4),this.mutterF.frequency.setTargetAtTime(260+Math.min(1,t/3)*260,i,.4),this.mutterPan?.pan.setTargetAtTime(s*Math.min(1,t),i,.3)}duck(t=.25,e=.6){if(!this.night)return;let n=this.night.gain,i=this.ctx.currentTime;n.cancelScheduledValues(i),n.setValueAtTime(n.value,i),n.linearRampToValueAtTime(t,i+.04),n.setValueAtTime(t,i+e),n.linearRampToValueAtTime(1,i+e+1.2)}siren(){let t=this.ctx,e=t.currentTime,n=t.createOscillator();n.type="triangle",n.frequency.setValueAtTime(620,e);for(let a=0;a<6;a++)n.frequency.linearRampToValueAtTime(880,e+a*1.1+.55),n.frequency.linearRampToValueAtTime(620,e+a*1.1+1.1);let i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=900;let s=t.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.012,e+2),s.gain.exponentialRampToValueAtTime(1e-4,e+6.6);let o=n.connect(i).connect(s);if(t.createStereoPanner){let a=t.createStereoPanner();a.pan.value=Math.random()<.5?-.6:.6,o=o.connect(a)}o.connect(this.night),o.connect(this.verbIn),n.start(e),n.stop(e+6.7)}step(t="hard",e=1){if(!this.ctx)return;this.place(null);let n=this.ctx.currentTime,i=.9+Math.random()*.2,s=.11*e;t==="wood"?(this.tone(n,"sine",140*i,70,.07,s*.9),this.noiseBurst(n,.05,"bandpass",600*i,s*.7)):t==="metal"?(this.noiseBurst(n,.04,"bandpass",2400*i,s*.6),this.tone(n,"triangle",760*i,700,.09,s*.12)):(this.noiseBurst(n,.035,"bandpass",1500*i,s*.6),this.tone(n,"sine",110*i,60,.05,s*.5))}land(t=1){if(!this.ctx)return;this.place(null);let e=this.ctx.currentTime,n=Math.min(1,.35+t*.35);this.tone(e,"sine",95,38,.16,.35*n),this.noiseBurst(e,.09,"lowpass",700,.25*n)}clunk(t,e,n=0){if(!this.ctx)return;this.place(t,e);let i=this.ctx.currentTime+n;this.noiseBurst(i,.06,"bandpass",900,.35),this.tone(i,"square",140,90,.08,.05),this.tone(i+.02,"sine",4200,4100,.25,.012),this.place(null)}swoosh(t=1){if(!this.ctx)return;let e=this.dest();if(!e)return;let n=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noise;let s=this.ctx.createBiquadFilter();s.type="bandpass",s.Q.value=1.4,s.frequency.setValueAtTime(900/t,n),s.frequency.exponentialRampToValueAtTime(2600/t,n+.12*t);let o=this.ctx.createGain();o.gain.setValueAtTime(.001,n),o.gain.exponentialRampToValueAtTime(.32*t,n+.05),o.gain.exponentialRampToValueAtTime(.001,n+.18*t),i.connect(s).connect(o).connect(e),i.start(n),i.stop(n+.2*t)}thwack(t=1,e=1){if(!this.ctx)return;let n=this.ctx.currentTime;this.tone(n,"sine",170/t,55,.12,.7*e),this.noiseBurst(n,.07,"lowpass",1400,.45*e)}squelch(t=1){if(!this.ctx)return;let e=this.ctx.currentTime;this.noiseBurst(e,.22,"bandpass",700,.6*t),this.tone(e,"sawtooth",240,60,.16,.12*t),this.tone(e+.03,"square",1250,1250,.05,.05*t)}push(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"sine",110,40,.25,.6),this.noiseBurst(t,.2,"lowpass",500,.5)}block(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"triangle",1900,1700,.09,.18),this.noiseBurst(t,.05,"highpass",3e3,.25)}guardBreak(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"square",420,120,.25,.15)}cork(t=1){if(!this.ctx)return;let e=this.ctx.currentTime;this.tone(e,"sine",900,180,.06,.6*t),this.noiseBurst(e,.09,"highpass",1800,.4*t),this.noiseBurst(e+.04,.35,"highpass",5e3,.08*t)}hurt(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"sawtooth",210,120,.14,.14),this.noiseBurst(t,.06,"lowpass",900,.3)}down(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"sawtooth",330,80,.9,.18),this.tone(t+.1,"sine",160,50,.9,.3)}windup(t=0,e=1){if(!this.ctx)return;let n=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.setValueAtTime(150,n),i.frequency.exponentialRampToValueAtTime(300,n+.18);let s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=1100;let o=this.ctx.createGain();o.gain.setValueAtTime(.001,n),o.gain.exponentialRampToValueAtTime(.16*e,n+.05),o.gain.exponentialRampToValueAtTime(.001,n+.22);let a=o;if(this.ctx.createStereoPanner){let l=this.ctx.createStereoPanner();l.pan.value=Math.max(-1,Math.min(1,t)),o.connect(l),a=l}i.connect(s).connect(o),a.connect(this.master),i.start(n),i.stop(n+.24)}horde(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e=0;e<4;e++)this.tone(t+e*.08,"sawtooth",95+e*13,70+e*9,1.2,.05);this.noiseBurst(t,1.1,"lowpass",400,.25)}refill(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"triangle",700,700,.06,.15),this.tone(t+.08,"triangle",1050,1050,.08,.15)}sfx(t,e=1){if(!this.ctx)return;let n=this.ctx.currentTime;switch(t){case"honk":this.tone(n,"square",420,410,.35,.08*e),this.tone(n,"square",520,515,.35,.06*e);break;case"horn":for(let i of[220,277,330])this.tone(n,"sawtooth",i,i*.98,1.4,.05*e);break;case"boom":this.noiseBurst(n,.6,"lowpass",500,.6*e),this.tone(n,"sine",90,35,.6,.35*e);break;case"clang":this.tone(n,"square",900,860,.18,.07*e),this.tone(n,"triangle",1350,1300,.25,.06*e);break;case"clink":this.tone(n,"sine",1800,1790,.2,.12),this.tone(n+.07,"sine",2400,2390,.25,.09);break;case"cheers":for(let i=0;i<3;i++)this.tone(n+i*.09,"sine",1600+i*300,1590+i*300,.25,.1);break;case"checkpoint":this.tone(n,"triangle",523,523,.12,.15),this.tone(n+.12,"triangle",784,784,.2,.15);break;case"alarm":this.tone(n,"square",880,660,.2,.05*e);break;case"slam":this.noiseBurst(n,.4,"lowpass",300,.5*e),this.tone(n,"sine",70,30,.5,.4*e);break;case"power":this.tone(n,"sawtooth",60,240,1.2,.08);break;case"powerdown":this.noiseBurst(n,.12,"lowpass",900,.4),this.tone(n,"sawtooth",240,35,1.4,.09),this.tone(n,"sine",120,30,1.6,.12);break}}};var P0;function Cn(r,t=3.4){let e=document.getElementById("toast");e.textContent=r,e.classList.add("show"),clearTimeout(P0),P0=setTimeout(()=>e.classList.remove("show"),3400)}var Ud=["EU West","EU East","NA East","NA West","South America","Asia","Oceania"],L0={direct:{label:"Direct",hint:"Peer-to-peer connection to the host"},relayed:{label:"Relayed",hint:"Traffic goes through a relay node"},unknown:{label:"\u2014",hint:"Known once you join: direct (peer-to-peer) or relayed"}},T1='<svg class="lock" viewBox="0 0 16 16" aria-label="Password protected"><path fill="currentColor" d="M5 7V5a3 3 0 0 1 6 0v2h1a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1zm1.5 0h3V5a1.5 1.5 0 0 0-3 0v2z"/></svg>',Jc=class{constructor(t,{browse:e,onJoin:n}){this.root=t,this.browse=e,this.onJoin=n,this.panel=t.querySelector(".panel"),this.tbody=t.querySelector("tbody"),this.headers=[...t.querySelectorAll("th[data-sort]")];let i=s=>t.querySelector(`[data-browser="${s}"]`);this.search=i("search"),this.region=i("region"),this.hideFull=i("hide-full"),this.hideEmpty=i("hide-empty"),this.refreshBtn=i("refresh"),this.joinBtn=i("join"),this.password=i("password"),this.status=i("status"),this.servers=[],this.selectedId=null,this.sort={key:"players",dir:-1},this.loading=!1;for(let s of this.headers)s.addEventListener("click",()=>{let o=s.dataset.sort;this.sort=this.sort.key===o?{key:o,dir:-this.sort.dir}:{key:o,dir:o==="players"?-1:1},this.render()});for(let s of Ud)this.region.add(new Option(s,s));this.search.addEventListener("input",()=>this.render()),this.region.addEventListener("change",()=>this.render()),this.hideFull.addEventListener("change",()=>this.render()),this.hideEmpty.addEventListener("change",()=>this.render()),this.refreshBtn.addEventListener("click",()=>this.refresh()),this.joinBtn.addEventListener("click",()=>this.join()),this.password.addEventListener("keydown",s=>{s.key==="Enter"&&this.join()}),this.tbody.addEventListener("click",s=>{let o=s.target.closest("tr[data-id]");o&&this.select(o.dataset.id)}),this.tbody.addEventListener("dblclick",s=>{s.target.closest("tr[data-id]")&&this.join()}),this.tbody.addEventListener("keydown",s=>{let o=s.target.closest("tr[data-id]");if(o&&(s.key==="Enter"&&this.join(),s.key==="ArrowDown"||s.key==="ArrowUp")){s.preventDefault();let a=s.key==="ArrowDown"?o.nextElementSibling:o.previousElementSibling;a?.dataset.id&&(this.select(a.dataset.id),a.focus())}})}async refresh(){if(this.loading)return;this.loading=!0,this.panel.classList.add("loading"),this.refreshBtn.disabled=!0,this.joinBtn.disabled=!0;let t=n=>{this.status.textContent=n,this.showMessage(n)};t("Searching for games\u2026");let e=null;try{this.servers=await this.browse(t)}catch(n){console.warn("browse failed:",n),e=n,this.servers=[]}this.servers.some(n=>n.id===this.selectedId)||(this.selectedId=null),this.loading=!1,this.panel.classList.remove("loading"),this.refreshBtn.disabled=!1,this.render(),e&&(this.showMessage(e.message??String(e)),this.status.textContent="Not connected to NET")}visibleServers(){let t=this.search.value.trim().toLowerCase(),{key:e,dir:n}=this.sort;return this.servers.filter(i=>!t||i.name.toLowerCase().includes(t)).filter(i=>!this.region.value||i.region===this.region.value).filter(i=>!(this.hideFull.checked&&i.players>=i.max)).filter(i=>!(this.hideEmpty.checked&&i.players===0)).sort((i,s)=>{let o=i[e],a=s[e];return(typeof o=="string"?o.localeCompare(a):o-a)*n||i.name.localeCompare(s.name)})}render(){if(this.loading)return;for(let n of this.headers)n.dataset.sort===this.sort.key?n.setAttribute("aria-sort",this.sort.dir>0?"ascending":"descending"):n.removeAttribute("aria-sort");let t=this.visibleServers();t.some(n=>n.id===this.selectedId)||(this.selectedId=null),t.length===0?this.showMessage(this.servers.length?"No games match your filters.":"No games found. Try refreshing, or host your own."):this.tbody.replaceChildren(...t.map(n=>this.row(n)));let e=this.servers.reduce((n,i)=>n+i.players,0);this.status.textContent=`${t.length} of ${this.servers.length} games \xB7 ${e} players online`,this.updateJoin()}row(t){let e=document.createElement("tr");e.dataset.id=t.id,e.tabIndex=0;let n=t.players>=t.max;e.classList.toggle("full",n),e.classList.toggle("selected",t.id===this.selectedId);let i=document.createElement("td"),s=document.createElement("span");s.className="server-name",s.textContent=t.name,t.locked&&s.insertAdjacentHTML("afterbegin",T1),i.append(s);let o=document.createElement("td"),a=document.createElement("span");a.className="region-tag",a.textContent=t.region,o.append(a);let l=document.createElement("td");l.textContent=t.map;let c=document.createElement("td");c.className="num",c.textContent=`${t.players} / ${t.max}`;let u=document.createElement("span");u.className="pips";for(let p=0;p<t.max;p++){let _=document.createElement("i");p<t.players&&(_.className="on"),u.append(_)}c.append(u);let h=document.createElement("td"),d=document.createElement("span"),f=L0[t.route]??L0.unknown;return d.className=`route ${t.route}`,d.textContent=f.label,d.title=f.hint,h.append(d),e.append(i,o,l,c,h),e}showMessage(t){let e=document.createElement("tr");e.className="message";let n=document.createElement("td");n.colSpan=5,n.textContent=t,e.append(n),this.tbody.replaceChildren(e)}select(t){this.selectedId=t;for(let e of this.tbody.querySelectorAll("tr[data-id]"))e.classList.toggle("selected",e.dataset.id===t);this.updateJoin()}updateJoin(){let t=this.servers.find(n=>n.id===this.selectedId);this.joinBtn.disabled=!t;let e=!!t?.locked;e!==!this.password.classList.contains("hidden")&&(this.password.classList.toggle("hidden",!e),this.password.value="")}join(){let t=this.servers.find(e=>e.id===this.selectedId);if(t){if(t.players>=t.max){Cn(`"${t.name}" is full.`);return}if(t.locked&&!this.password.value){Cn(`"${t.name}" needs a password.`),this.password.focus();return}this.onJoin(t,this.password.value)}}};var N0={sensitivity:r=>`${r.toFixed(1)}\xD7`,fov:r=>`${r}\xB0`,volume:r=>`${r}%`,motion:r=>r===0?"Calm":`${r}%`},E1=[["groom","Jamal the Groom"],["bestman","Best Man"],["manager","Venue Manager"],["crasher","Wedding Crasher"],["photo","Photographer"],["caterer","Caterer"],["dj","Wedding DJ"]],jc=class{constructor({settings:t,onSolo:e,onResume:n,onQuit:i,onSettingsChange:s,onHost:o,onJoin:a,browse:l,onRoomHost:c,onRoomJoin:u}){this.root=document.getElementById("menus"),this.screens=new Map([...this.root.querySelectorAll(".screen")].map(g=>[g.dataset.screen,g])),this.stack=[],this.browser=new Jc(this.screens.get("servers"),{browse:l,onJoin:a});let h={play:()=>this.push("mode"),settings:()=>this.push("settings"),controls:()=>this.push("controls"),coop:()=>{new URLSearchParams(location.search).has("net")?(this.push("servers"),this.browser.refresh()):this.push("room")},roomHost:()=>c(),host:()=>this.push("host"),back:()=>this.back(),solo:e,resume:n,quit:i};this.root.addEventListener("click",g=>{let v=g.target.closest("[data-action]");v&&!v.disabled&&h[v.dataset.action]?.()}),document.addEventListener("keydown",g=>{g.key==="Escape"&&this.stack.length>1&&this.back()});let d=this.root.querySelector("[data-room-form]"),f=d.querySelector('input[name="code"]');f.addEventListener("input",()=>{f.value=f.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,4)}),d.addEventListener("submit",g=>{g.preventDefault(),u(f.value)});let p=this.root.querySelector("[data-region-options]");for(let g of Ud)p.add(new Option(g,g));this.root.querySelector("[data-host-form]").addEventListener("submit",g=>{g.preventDefault();let v=new FormData(g.target);o({name:v.get("name").trim()||"My co-op game",maxPlayers:Number(v.get("maxPlayers"))||16,map:v.get("map"),region:v.get("region"),password:v.get("password"),friendlyFire:v.get("friendlyFire")==="on"})});let _=this.root.querySelector("[data-char-pick]");for(let[g,v]of E1){let M=document.createElement("button");M.type="button",M.className="char-btn",M.textContent=v,M.dataset.char=g,M.addEventListener("click",()=>{t.character=g;for(let y of _.children)y.classList.toggle("on",y.dataset.char===g);s(t)}),M.classList.toggle("on",t.character===g),_.append(M)}let m=this.screens.get("settings").querySelector('input[name="playerName"]');m.value=t.playerName,m.addEventListener("input",()=>{t.playerName=m.value,s(t)});for(let g of this.screens.get("settings").querySelectorAll('input[type="checkbox"]'))g.checked=!!t[g.name],g.addEventListener("change",()=>{t[g.name]=g.checked,s(t)});for(let g of this.screens.get("settings").querySelectorAll('input[type="range"]')){let v=g.parentElement.querySelector("output"),M=g.name;g.value=t[M],v.textContent=N0[M](t[M]),g.addEventListener("input",()=>{t[M]=Number(g.value),v.textContent=N0[M](t[M]),s(t)})}}get current(){return this.stack[this.stack.length-1]??null}show(t){this.stack=[t],this.render()}push(t){this.stack.push(t),this.render()}back(){this.stack.length<2||(this.stack.pop(),this.render())}hide(){this.stack=[],this.render()}render(){let t=this.current;for(let[e,n]of this.screens)n.classList.toggle("active",e===t);this.root.classList.toggle("visible",t!==null),t&&this.screens.get(t).querySelector(".menu-list button, .mode-card, .btn")?.focus({preventScroll:!0})}};var Qc=(r,t)=>(r/1024/t).toFixed(1),A1=r=>r==null?"\u2026":`${r} ms`,sr=(r,t)=>String(r).slice(0,t).padEnd(t),In=(r,t)=>String(r).slice(0,t).padStart(t),Fd=r=>String(r).replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]),R1={gathering:"trying",open:"trying",iceTimeout:"ice timeout",udpBlocked:"udp blocked",failed:"failed"},th=class{constructor({net:t,session:e,player:n}){this.get={net:t,session:e,player:n},this.el=document.createElement("aside"),this.el.className="net-debug hidden",this.el.setAttribute("aria-label","Network debug"),this.text=document.createElement("pre"),this.map=new kd,this.below=document.createElement("pre"),this.el.append(this.text,this.map.canvas,this.below),document.body.append(this.el),this.timer=null,this.watched=null,this.last=null,this.frames=0,this.slowest=0,this.fps=0,this.frameMs=0}get open(){return this.timer!==null}toggle(){this.open?this.close():this.show()}show(){this.el.classList.remove("hidden"),this.map.start(),this.last=null,this.timer=setInterval(()=>this.render(),500);let t=performance.now(),e=n=>{this.open&&(this.frames++,this.slowest=Math.max(this.slowest,n-t),t=n,requestAnimationFrame(e))};requestAnimationFrame(e),this.render()}close(){clearInterval(this.timer),this.timer=null,this.map.stop(),this.watch(null),this.el.classList.add("hidden")}watch(t){this.watched!==t&&(this.watched?.watch?.(!1),this.watched=t,t?.watch?.(!0))}render(){let t=performance.now(),e=this.get.net(),n=this.get.session();this.watch(n);let i=this.last?(t-this.last.at)/1e3:0;i&&(this.fps=Math.round(this.frames/i),this.frameMs=this.frames?i*1e3/this.frames:0);let s=!!i,o=this.slowest;this.frames=0,this.slowest=0;let a=e?.netInfo?.()??null,l=n?.netStats?.()??null,c=[],u=_=>c.push(`<b>${Fd(_)}</b>`),h=(_,m)=>c.push(`<i>${sr(_,10)}</i>${Fd(m)}`);u("NET DEBUG"),h("fps",s?`${this.fps} \xB7 a frame every ${this.frameMs.toFixed(1)} ms, the slowest ${o.toFixed(1)}`:"\u2026"),a?(h("anchor",a.anchor.replace(/^https?:\/\//,"")),h("node",a.node?`${a.node} (${a.lost?`session lost: ${a.lost}`:"connected"})`:a.connecting?"connecting\u2026":"not connected")):h("net","not loaded (opens with co-op)");let d=this.last?.peers??new Map,f=new Map;if(l){let _=l.role==="host";if(c.push(""),u(`GAME \xB7 ${_?"HOSTING":"JOINED"} \xB7 ${l.game}`),h("me",`${this.get.player()} \xB7 ${l.id.slice(0,8)}${_?" \xB7 hosts the game":""}`),_){let M=Object.entries(l.dropped??{}).filter(([,y])=>y);h("netcode",`tick ${l.tick} at 30 Hz \xB7 dropped ${M.length?M.map(([y,E])=>`${y} ${E}`).join(", "):"none"}`),l.sendError&&h("send error",l.sendError)}else{let M=l.netcode;h("netcode",`${M.snapshots} snapshots (${M.lateSnapshots} late, ${M.partialSnapshots} partial) \xB7 ${M.corrections} corrections \xB7 ${M.pendingInputs} inputs waiting`),M.lastError&&h("error",M.lastError)}if(_){let M=l.peers.filter(y=>y.direct).length;h("players",`${l.peers.length+1} in the game \xB7 ${M} direct, ${l.peers.length-M} relayed`)}c.push(""),c.push(`<i>${sr(_?"player":"host",15)}${sr("link",22)}${In("latency",8)}${In("jitter",7)}${In("heard",8)}${In("up kB/s",9)}${In("down",7)}</i>`);let m=0,g=0;for(let M of l.peers){let y=d.get(M.id),E=y&&i?(M.outB-y.outB)/i:null,T=y&&i?(M.inB-y.inB)/i:null;m+=E??0,g+=T??0,f.set(M.id,M);let x=`${M.name??M.id.slice(0,6)}${M.id===l.host?"*":""}`,b=M.direct?"direct":M.stream?M.attempt&&M.attempt!=="open"&&M.attempt!=="gathering"?`relayed (${R1[M.attempt]??M.attempt})`:"relayed":"no link";c.push(`${sr(x,15)}<span class="${M.direct?"ok":"warn"}">${sr(b,22)}</span>${In(A1(M.rtt),8)}${In(M.jitter==null?"":`${M.jitter}`,7)}${In(M.heard==null?"\u2014":`${M.heard}`,8)}${In(E==null?"\u2026":Qc(E,1),9)}${In(T==null?"\u2026":Qc(T,1),7)}`)}l.peers.length?l.peers.length>1&&c.push(`<i>${sr("total",60)}</i>${In(Qc(m,1),9)}${In(Qc(g,1),7)}`):c.push("(nobody else yet)"),c.push(`<i>* hosts the game \xB7 latency: median round trip${_?", as each player measures it":""} \xB7 heard: ms since its last frame</i>`),c.push("<i>relayed: through the anchor, slower (the direct attempt in brackets, if it ended)</i>"),c.push("<i>players link to the host only: it runs the game (see js/net.js)</i>");let v=l.peers.reduce((M,y)=>({inB:M.inB+y.inB,outB:M.outB+y.outB,inN:M.inN+y.inN,outN:M.outN+y.outN}),{inB:0,outB:0,inN:0,outN:0});h("all told",`up ${(v.outB/1048576).toFixed(2)} MB in ${v.outN} frames \xB7 down ${(v.inB/1048576).toFixed(2)} MB in ${v.inN}`)}else a&&(c.push(""),h("game","not in one"));let p=[];for(let[_,m]of[["NODE",a?.counters],["RTC",a?.rtc]]){let g=Object.entries(m??{});if(g.length){p.length&&p.push(""),p.push(`<b>${Fd(`${_} \xB7 counters not zero`)}</b>`);for(let[v,M]of g)p.push(`${sr(v,34)}${In(M,12)}`)}}this.below.innerHTML=(p.length?`
`:"")+p.join(`
`),this.text.innerHTML=c.join(`
`),this.map.update(l&&n?.meshView?n.meshView():null),this.last={at:t,peers:f}}},rr="196, 255, 61",C1="224, 180, 74",Od=250,kd=class{constructor(){this.canvas=document.createElement("canvas"),this.canvas.className="net-map hidden",this.ctx=this.canvas.getContext("2d"),this.view=null,this.pos=new Map,this.raf=null,this.t0=performance.now()}start(){if(this.raf!==null)return;let t=()=>{this.raf=requestAnimationFrame(t),this.step(),this.draw()};this.raf=requestAnimationFrame(t)}stop(){this.raf!==null&&cancelAnimationFrame(this.raf),this.raf=null}update(t){if(this.view=t,this.canvas.classList.toggle("hidden",!t),!t)return;let e=this.width();t.nodes.forEach((n,i)=>{if(this.pos.has(n.tag))return;let s=i/Math.max(1,t.nodes.length)*Math.PI*2;this.pos.set(n.tag,{x:e/2+Math.cos(s)*60,y:Od/2+Math.sin(s)*50,vx:0,vy:0})});for(let n of this.pos.keys())t.nodes.some(i=>i.tag===n)||this.pos.delete(n)}width(){return Math.max(260,this.canvas.clientWidth||360)}step(){let t=this.view;if(!t)return;let e=this.width(),n=Od,i=30,s=t.nodes.map(d=>this.pos.get(d.tag)).filter(Boolean),o=Math.max(30,...t.edges.map(d=>d.ms??0)),a=Math.min(e,n-i)*.72,l=d=>56+d/o*(a-56),c=(d,f,p,_)=>{let m=f.x-d.x,g=f.y-d.y,v=Math.hypot(m,g)||.01,M=_*(v-p)/v;d.vx+=m*M,d.vy+=g*M,f.vx-=m*M,f.vy-=g*M};for(let d of t.edges){let f=this.pos.get(d.a),p=this.pos.get(d.b);f&&p&&d.ms!==null&&c(f,p,l(d.ms),.02)}for(let d=0;d<s.length;d++)for(let f=d+1;f<s.length;f++){let p=s[d],_=s[f];Math.hypot(_.x-p.x,_.y-p.y)<64&&c(p,_,64,.03)}let u=0,h=0;for(let d of s)d.vx*=.82,d.vy*=.82,d.x+=d.vx,d.y+=d.vy,u+=d.x/s.length,h+=d.y/s.length;for(let d of s)d.x=Math.min(e-40,Math.max(40,d.x+(e/2-u)*.1)),d.y=Math.min(n-26,Math.max(i+18,d.y+((n+i)/2-h)*.1))}draw(){let t=this.view;if(!t)return;let e=this.width(),n=Od,i=Math.min(2,window.devicePixelRatio||1);(this.canvas.width!==Math.round(e*i)||this.canvas.height!==Math.round(n*i))&&(this.canvas.width=Math.round(e*i),this.canvas.height=Math.round(n*i),this.canvas.style.height=`${n}px`);let s=this.ctx,o=performance.now()-this.t0;s.setTransform(i,0,0,i,0,0),s.clearRect(0,0,e,n),s.fillStyle="#0d100d",s.fillRect(0,0,e,n),s.strokeStyle="rgba(45, 53, 44, 0.45)",s.lineWidth=1,s.beginPath();for(let c=.5;c<e;c+=24)s.moveTo(c,26),s.lineTo(c,n);for(let c=26.5;c<n;c+=24)s.moveTo(0,c),s.lineTo(e,c);s.stroke(),s.font='600 10px "JetBrains Mono", ui-monospace, monospace',s.textBaseline="middle",s.fillStyle=`rgb(${rr})`,s.fillText("\u25B8",8,13),s.fillStyle="#6b7568",s.fillText("MESH.LATENCY",20,13);let a="DIRECT \u2500  RELAYED \u2504";s.fillText(a,e-8-s.measureText(a).width,13),s.strokeStyle="rgba(45, 53, 44, 0.9)",s.beginPath(),s.moveTo(0,26.5),s.lineTo(e,26.5),s.stroke();let l=[...t.edges].sort((c,u)=>Number(c.mine)-Number(u.mine));for(let c of l){let u=this.pos.get(c.a),h=this.pos.get(c.b);if(!u||!h)continue;let d=c.direct?rr:C1;s.strokeStyle=`rgba(${d}, ${c.mine?.9:.35})`,s.lineWidth=c.mine?1.6:1,s.setLineDash(c.direct?c.mine?[6,5]:[]:[3,4]),s.lineDashOffset=c.mine?-o/40:0,s.beginPath(),s.moveTo(u.x,u.y),s.lineTo(h.x,h.y),s.stroke(),s.setLineDash([]);let f=(u.x+h.x)/2,p=(u.y+h.y)/2,_=c.ms===null?"\u2026":`${c.ms} ms`;s.font='10px "JetBrains Mono", ui-monospace, monospace';let m=s.measureText(_).width+6;if(s.fillStyle="rgba(13, 16, 13, 0.85)",s.fillRect(f-m/2,p-7,m,14),s.fillStyle=c.mine?`rgb(${d})`:`rgba(${d}, 0.6)`,s.fillText(_,f-m/2+3,p),c.mine){let g=this.pos.get(c.a===t.nodes[0].tag?c.a:c.b),v=g===u?h:u,M=900+(c.ms??50)*12,y=o%M/M,E=y<.5?y*2:2-y*2;s.fillStyle=`rgb(${d})`,s.beginPath(),s.arc(g.x+(v.x-g.x)*E,g.y+(v.y-g.y)*E,3,0,Math.PI*2),s.fill()}}for(let c of t.nodes){let u=this.pos.get(c.tag);if(!u)continue;let h=c.me?8:6.5;s.strokeStyle=`rgba(${rr}, ${c.leads?.55:.22})`,s.lineWidth=1,s.beginPath(),s.arc(u.x,u.y,h+7,0,Math.PI*2),s.stroke(),s.fillStyle=c.me?`rgb(${rr})`:`rgba(${rr}, 0.7)`,s.beginPath(),s.arc(u.x,u.y,h,0,Math.PI*2),s.fill(),s.font='600 10px "JetBrains Mono", ui-monospace, monospace';let d=`${c.name.slice(0,16)}${c.leads?" *":""}`,f=`node.0x${c.tag.slice(0,4)}${c.me?" (you)":""}`,p=u.x+h+10+Math.max(s.measureText(d).width,s.measureText(f).width)<e,_=p?u.x+h+10:u.x-h-10;s.textAlign=p?"left":"right",s.fillStyle=c.me?`rgb(${rr})`:`rgba(${rr}, 0.75)`,s.fillText(d,_,u.y-6),s.font='10px "JetBrains Mono", ui-monospace, monospace',s.fillStyle="#6b7568",s.fillText(f,_,u.y+7),s.textAlign="left"}t.nodes.length<2&&(s.fillStyle="#6b7568",s.fillText("alone in the game",12,n-14))}};var D0=["SYN","ACK","R2+B","hb.syn","hb.ack","fwd()","route()","cap.exec","cap.write","engram","pingpong","0.93ns","36ns","113ns","4.2ms","p50","p99","0x4E45","node.0x4e","node.0xff","mesh.join","relay","direct","ICE","DTLS","peer.07","peer.12","01010100","01001110","ERR","OK","evt","sig","ttl=7"],I1=[196,255,61],P1=[107,138,30],L1=11,eh=14,U0=64,F0=r=>r[Math.floor(Math.random()*r.length)],N1=matchMedia("(prefers-reduced-motion: reduce)").matches;function D1(r){let t=r.getContext("2d"),e=[],n=0,i=0,s=()=>{let u=r.getBoundingClientRect(),h=Math.min(2,devicePixelRatio||1);n=Math.max(1,u.width),i=Math.max(1,u.height),r.width=Math.round(n*h),r.height=Math.round(i*h),t.setTransform(h,0,0,h,0,0);let d=Math.max(1,Math.ceil(n/U0));e=Array.from({length:d},(f,p)=>o(p*U0+Math.random()*18,!0))},o=(u,h)=>({x:u,y:h?Math.random()*(i+200)-100:-Math.random()*160,speed:18+Math.random()*46,length:4+Math.floor(Math.random()*9),tokens:Array.from({length:14},()=>F0(D0)),swap:Math.random()}),a=u=>{t.clearRect(0,0,n,i),t.font=`400 ${L1}px "JetBrains Mono", ui-monospace, monospace`,t.textBaseline="top";for(let h of e){h.y+=h.speed*u,h.swap-=u,h.swap<=0&&(h.tokens[Math.floor(Math.random()*h.tokens.length)]=F0(D0),h.swap=.3+Math.random());for(let d=0;d<h.length;d++){let f=h.y-d*eh;if(f<-eh||f>i)continue;let p=1-d/h.length,[_,m,g]=d===0?I1:P1;t.fillStyle=`rgba(${_}, ${m}, ${g}, ${(d===0?.95:.7*p*p).toFixed(3)})`;let v=h.tokens.length;t.fillText(h.tokens[((Math.floor(h.y/eh)+d)%v+v)%v],h.x,f)}h.y-h.length*eh>i&&Object.assign(h,o(h.x,!1))}};if(s(),new ResizeObserver(s).observe(r),N1){a(0);return}let l=performance.now(),c=u=>{requestAnimationFrame(c);let h=Math.min(.1,(u-l)/1e3);l=u,r.offsetParent&&a(h)};requestAnimationFrame(c)}function O0(){for(let r of document.querySelectorAll("canvas.net-rain"))D1(r)}var k0=typeof window<"u"&&matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0,ba=56,U1=.2,F1=.92,nh=class{constructor(t,{onPause:e}){this.game=t,this.el=document.getElementById("touch"),this.el.querySelector(".touch-look").addEventListener("touchstart",n=>{t.combat?.groom&&!t.explore&&n.targetTouches.length===2&&e()}),this.knob=this.el.querySelector(".stick-knob"),this.base=this.el.querySelector(".stick-base"),this.move={x:0,y:0},this.held={atk:!1,blk:!1,jump:!1,use:!1},this.stickId=null,this.lookIds=new Map,this.bindStick(this.el.querySelector('[data-touch="move"]')),this.bindLook(this.el.querySelector('[data-touch="look"]'));for(let n of this.el.querySelectorAll("[data-hold]"))this.bindHold(n,n.dataset.hold);this.tap(this.el.querySelector('[data-touch="swap"]'),()=>t.swapCount++),this.tap(this.el.querySelector('[data-touch="cheers"]'),()=>t.courageCount++),this.tap(this.el.querySelector('[data-touch="skill"]'),()=>t.idoCount++),this.tap(this.el.querySelector('[data-touch="pause"]'),e),this.el.addEventListener("contextmenu",n=>n.preventDefault())}show(){document.body.classList.add("touch-playing")}hide(){document.body.classList.remove("touch-playing"),this.release()}release(){this.move.x=this.move.y=0,this.stickId=null,this.base.classList.remove("on"),this.lookIds.clear();for(let t in this.held)this.held[t]=!1;for(let t of this.el.querySelectorAll(".down"))t.classList.remove("down")}look(t,e){let n=this.game,i=Math.PI/Math.max(window.innerWidth,1)*(n.sensitivity/.0022);n.yaw-=t*i,n.pitch=Math.max(-1.56,Math.min(1.56,n.pitch-e*i))}bindStick(t){let e=0,n=0;t.addEventListener("pointerdown",s=>{this.stickId===null&&(s.preventDefault(),t.setPointerCapture(s.pointerId),this.stickId=s.pointerId,e=s.clientX,n=s.clientY,this.base.style.transform=`translate(${e}px, ${n}px)`,this.knob.style.transform="translate(0px, 0px)",this.base.classList.add("on"))}),t.addEventListener("pointermove",s=>{if(s.pointerId!==this.stickId)return;let o=s.clientX-e,a=s.clientY-n,l=Math.hypot(o,a);l>ba&&(o*=ba/l,a*=ba/l),this.knob.style.transform=`translate(${o}px, ${a}px)`,this.move.x=o/ba,this.move.y=-a/ba});let i=s=>{s.pointerId===this.stickId&&(this.stickId=null,this.move.x=this.move.y=0,this.base.classList.remove("on"))};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}dragLook(t){t.addEventListener("pointerdown",n=>this.lookIds.set(n.pointerId,{x:n.clientX,y:n.clientY})),t.addEventListener("pointermove",n=>{let i=this.lookIds.get(n.pointerId);i&&(this.look(n.clientX-i.x,n.clientY-i.y),i.x=n.clientX,i.y=n.clientY)});let e=n=>this.lookIds.delete(n.pointerId);t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}bindLook(t){t.addEventListener("pointerdown",e=>{e.preventDefault(),t.setPointerCapture(e.pointerId)}),this.dragLook(t)}bindHold(t,e){t.addEventListener("pointerdown",i=>{i.preventDefault(),t.setPointerCapture(i.pointerId),this.held[e]=!0,t.classList.add("down")});let n=()=>{this.held[e]=!1,t.classList.remove("down")};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),(e==="atk"||e==="blk")&&this.dragLook(t)}tap(t,e){t.addEventListener("pointerdown",i=>{i.preventDefault(),t.classList.add("down"),e()});let n=()=>t.classList.remove("down");t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}moveInput(){let{x:t,y:e}=this.move,n=Math.hypot(t,e);return n<U1?{f:0,s:0,sprint:!1}:{f:e/n,s:t/n,sprint:n>F1&&e>.5*n}}};var or=new URLSearchParams(location.search),V0=or.has("bot"),O1=or.get("route")??"",W0=Number(or.get("horde"))||0,X0=or.get("readable")==="1",q0=or.has("cp")?Math.max(0,Math.min(8,Number(or.get("cp"))||0)):-1,Y0="net-shooter-settings",B0={sensitivity:1,fov:80,volume:60,motion:100,dither:!0,wobble:!0,playerName:`Player ${Math.floor(Math.random()*900)+100}`,character:["manager","crasher","photo","caterer","bestman","dj"][Math.floor(Math.random()*6)]};function k1(){try{return{...B0,...JSON.parse(localStorage.getItem(Y0)||"{}")}}catch{return{...B0}}}function B1(r){try{localStorage.setItem(Y0,JSON.stringify(r))}catch{}}await h0().catch(r=>console.warn("cast: models not loaded",r));var sh=document.getElementById("game"),Sa=new Kc,rh=new Zc,Ye=new $c(sh,Sa,rh),ar=k0?new nh(Ye,{onPause:()=>Pn==="playing"&&ah()}):null;Ye.touch=ar;var ps=k1();Ye.applySettings(ps);var Pn="menu",sn=null,Bd=!1,z0=null,$0=null,K0=()=>z0??=import("./net-YYTPA6RR.js").then(r=>$0=r).catch(r=>{throw z0=null,new Error(`Couldn't load NET: ${r.message??r}`)}),H0=null,G0=()=>H0??=import("./p2p-66QTEZTV.js").catch(r=>{throw H0=null,new Error(`Couldn't load co-op: ${r.message??r}`)}),oo=()=>ps.playerName.trim()||"Player",_i=new jc({settings:ps,onSolo:J0,onResume:H1,onQuit:j0,onSettingsChange(r){Ye.applySettings(r),B1(r)},browse:async r=>(await K0()).browseGames(r),onRoomHost:()=>ih(async()=>(await G0()).hostGame({name:oo(),char:ps.character,onStatus:Cn})),onRoomJoin:r=>ih(async()=>(await G0()).joinGame({code:r,name:oo(),char:ps.character,onStatus:Cn})),onHost:r=>ih(t=>t.hostGame({game:Ye,settings:r,name:oo(),char:ps.character,onStatus:Cn})),onJoin:(r,t)=>ih(e=>e.joinGame({listing:r.listing,name:oo(),char:ps.character,password:t,onStatus:Cn}))}),Z0=or.has("nyc")&&!V0;if(Z0){Ye.showWalkup=!0,_i.hide();let r=document.createElement("section");r.id="nyc",r.innerHTML=`<div><small>MANHATTAN &nbsp; / &nbsp; TIMES SQUARE</small>
    <h1>Broadway</h1>
    <p>Start at the cart. Explore the block or fight your way<br> from the apartment to the bodega.</p>
    <button id="walk">Explore freely</button> <button id="combat">Play the level</button>
    <footer>${ar?"Landscape \xB7 Left thumb moves \xB7 Drag right side to look":"WASD to move \xB7 Mouse to look \xB7 Esc to pause"}</footer></div>`,document.body.append(r);for(let t of["walk","combat"])document.getElementById(t).onclick=()=>{Ye.explore=t==="walk",document.body.classList.toggle("exploring",Ye.explore),r.remove(),J0()}}else _i.show("main");O0();function oh(){if(ar){z1();return}try{sh.requestPointerLock()?.catch?.(()=>zd())}catch{zd()}}function z1(){let r=document.documentElement;!document.fullscreenElement&&r.requestFullscreen&&r.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{}),Pn="playing",_i.hide(),ar.show(),Ye.setActive(!0)}function zd(){Pn==="starting"&&(ah(),Cn("Click Resume to capture the mouse."))}function J0(){rh.unlock(),Ye.startSolo({name:oo(),hordeTarget:W0,startCp:q0,readable:X0,char:ps.character}),document.getElementById("pause-mode").textContent="Solo",Sa.show(),_i.hide(),Pn="starting",oh()}async function ih(r){if(!Bd){Bd=!0,rh.unlock();try{sn=await r(r.length?await K0():void 0)}catch(t){console.error(t),Cn(t.message??String(t));return}finally{Bd=!1}sn.onEnd(t=>{Cn(t),j0()}),Ye.startCoop(sn),document.getElementById("pause-mode").textContent="Co-op",sn.code?Cn(sn.isHost?`Hosting. Your room code is ${sn.code}: send it to your friends.`:`Joined room ${sn.code}.`,8):Cn(sn.isHost?"Hosting. Others can find your game in the server browser.":"Joined the game."),Sa.show(),_i.hide(),Pn="starting",oh()}}function ah(){Pn="paused",ar?.hide(),Ye.setActive(!1),sn&&(document.getElementById("pause-mode").textContent=`Co-op \xB7 ${sn.label}`),_i.show("pause")}function H1(){rh.unlock(),Pn="starting",_i.hide(),oh()}function j0(){if(Z0)return location.reload();Pn="menu",ar?.hide(),document.pointerLockElement&&document.exitPointerLock(),Ye.toMenu(),sn&&(sn.leave().catch(r=>console.warn("leave:",r)),sn=null),Sa.hide(),_i.show("main")}document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===sh?(Pn="playing",_i.hide(),Ye.setActive(!0)):Pn==="playing"&&ah()});document.addEventListener("pointerlockerror",zd);document.addEventListener("visibilitychange",()=>{ar&&document.hidden&&Pn==="playing"&&ah()});window.addEventListener("pagehide",()=>sn?.leave());window.netDebug=()=>sn?.debug();var G1=new th({net:()=>$0,session:()=>sn,player:oo});document.addEventListener("keydown",r=>{r.code!=="F4"||r.repeat||r.altKey||(r.preventDefault(),G1.toggle())});V0&&(Ye.startSolo({name:"Test bot",bot:{route:O1},hordeTarget:W0,startCp:q0,readable:X0}),Sa.show(),_i.hide(),Pn="playing",Ye.setActive(!0));window.__game=Ye;sh.addEventListener("click",()=>{Pn==="starting"&&oh()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
