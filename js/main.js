import{A as dd,B as fd,C as Pr,D as Oi,E as Ir,F as to,G as os,H as eo,I as Lr,J as Wc,K as Xc,L as pd,M as md,N as gd,O as no,P as mi,Q as Dr,R as Nr,S as gi,T as Ur,U as xd,V as _d,W as Bi,X as yd,Y as vd,Z as xi,_ as ls,d as Qu,e as Bc,f as td,g as ed,h as nd,i as id,j as kc,ja as Md,k as Xn,l as sd,m as zc,n as rd,o as Qa,p as ad,q as od,r as ld,s as Hc,t as Os,u as as,v as Gc,w as Vc,x as cd,y as hd,z as ud}from"./chunk-UUXD3K73.js";var lf=0,Rh=1,cf=2;var Ra=1,hf=2,pr=3,Zi=0,dn=1,Ee=2,bs=0,mr=1,Ji=2,Ch=3,Ph=4,uf=5;var Ss=100,df=101,ff=102,pf=103,mf=104,gf=200,xf=201,_f=202,yf=203,Ih=204,Lh=205,vf=206,Mf=207,bf=208,Sf=209,wf=210,Tf=211,Ef=212,Af=213,Rf=214,Do=0,No=1,Uo=2,ir=3,Fo=4,Oo=5,Bo=6,ko=7,Ca=0,Cf=1,Pf=2,li=0,Dh=1,Nh=2,Uh=3,Fh=4,Oh=5,Bh=6,kh=7,yh="attached",If="detached",zh=300,ws=301,gr=302,gl=303,xl=304,Jn=1e3,si=1001,zo=1002,se=1003,Lf=1004;var Pa=1005;var He=1006,_l=1007;var Vn=1008;var _n=1009,Hh=1010,Gh=1011,xr=1012,yl=1013,Qn=1014,En=1015,An=1016,vl=1017,Ml=1018,Ts=1020,Vh=35902,Wh=35899,Xh=1021,qh=1022,Ge=1023,Ti=1026,Ci=1027,bl=1028,Sl=1029,Ki=1030,wl=1031;var Tl=1033,Ia=33776,La=33777,Da=33778,Na=33779,El=35840,Al=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Dl=37488,Nl=37489,Ua=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,kl=37811,zl=37812,Hl=37813,Gl=37814,Vl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,$l=37820,Zl=37821,Jl=36492,Kl=36494,jl=36495,Ql=36283,tc=36284,Fa=36285,ec=36286;var jr=2300,Ho=2301,Io=2302,vh=2303,Mh=2400,bh=2401,Sh=2402;var Df=3200;var Oa=0,Nf=1,Pi="",Te="srgb",Qr="srgb-linear",ta="linear",le="srgb";var Lo=7680;var Uf=519,Ff=512,Of=513,Bf=514,Yh=515,kf=516,zf=517,$h=518,Zh=519,Jh=35044,nc=35048;var Kh="300 es",kn=2e3,sr=2001;function Zm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hf(){let i=ea("canvas");return i.style.display="block",i}var bd={},rr=null;function na(...i){let t="THREE."+i.shift();rr?rr("log",t,...i):console.log(t,...i)}function Gf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function It(...i){i=Gf(i);let t="THREE."+i.shift();if(rr)rr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=Gf(i);let t="THREE."+i.shift();if(rr)rr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Yr(...i){let t=i.join(" ");t in bd||(bd[t]=!0,It(...i))}function Vf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Wf={[Do]:Do,[Uo]:Bo,[Fo]:Fo,[ir]:Oo,[No]:No,[Bo]:Uo,[ko]:ko,[Oo]:ir},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sd=1234567,$r=Math.PI/180,ar=180/Math.PI;function Ii(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function jh(i,t){return(i%t+t)%t}function Km(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function jm(i,t,e){return i!==t?(e-i)/(t-i):0}function Zr(i,t,e){return(1-e)*i+e*t}function Qm(i,t,e,n){return Zr(i,t,1-Math.exp(-e*n))}function t0(i,t=1){return t-Math.abs(jh(i,t*2)-t)}function e0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function n0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function i0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function s0(i,t){return i+Math.random()*(t-i)}function r0(i){return i*(.5-Math.random())}function a0(i){i!==void 0&&(Sd=i);let t=Sd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function o0(i){return i*$r}function l0(i){return i*ar}function c0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function h0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function u0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:It("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tu(i,t){if(t.constructor===Float32Array)return i;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function eu(i,t){if(t.constructor===Float32Array)return i;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var nu={DEG2RAD:$r,RAD2DEG:ar,generateUUID:Ii,clamp:Jt,euclideanModulo:jh,mapLinear:Km,inverseLerp:jm,lerp:Zr,damp:Qm,pingpong:t0,smoothstep:e0,smootherstep:n0,randInt:i0,randFloat:s0,randFloatSpread:r0,seededRandom:a0,degToRad:o0,radToDeg:l0,isPowerOfTwo:c0,ceilPowerOfTwo:h0,floorPowerOfTwo:Qh,setQuaternionFromProperEuler:u0,normalize:eu,denormalize:tu},_t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ae=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),v=Math.sin(_);m=Math.sin(m*_)/v,o=Math.sin(o*_)/v,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qc.copy(this).projectOnVector(t),this.sub(qc)}reflect(t){return this.sub(qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new C,wd=new Ae,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],v=s[4],M=s[7],w=s[2],b=s[5],y=s[8];return r[0]=a*x+o*_+l*w,r[3]=a*g+o*v+l*b,r[6]=a*m+o*M+l*y,r[1]=c*x+h*_+d*w,r[4]=c*g+h*v+d*b,r[7]=c*m+h*M+d*y,r[2]=u*x+f*_+p*w,r[5]=u*g+f*v+p*b,r[8]=u*m+f*M+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(t,e)),this}rotate(t){return Yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-t)),this}translate(t,e){return Yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yc=new Ht,Td=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ed=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d0(){let i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:t,whitePoint:n,transfer:ta,toXYZ:Td,fromXYZ:Ed,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Td,fromXYZ:Ed,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),i}var ne=d0();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,Go=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=ea("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},f0=0,or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($c(s[a].image)):r.push($c(s[a]))}else r=$c(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var p0=0,Zc=new C,hn=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=si,s=si,r=He,a=Vn,o=Ge,l=_n,c=i.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Ii(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jn:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jn:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=zh;hn.DEFAULT_ANISOTROPY=1;var ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(f+1)/2,w=(m+1)/2,b=(h+u)/4,y=(d+x)/4,T=(p+g)/4;return v>M&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=y/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=y/r,s=T/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vo=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Vo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ia=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=se,this.minFilter=se,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wo=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=se,this.minFilter=se,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Dt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,x,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),a=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(m0,t,g0)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),ki.crossVectors(n,Sn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),ki.crossVectors(n,Sn)),ki.normalize(),io.crossVectors(Sn,ki),s[0]=ki.x,s[4]=io.x,s[8]=Sn.x,s[1]=ki.y,s[5]=io.y,s[9]=Sn.y,s[2]=ki.z,s[6]=io.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],v=n[7],M=n[11],w=n[15],b=s[0],y=s[4],T=s[8],L=s[12],A=s[1],P=s[5],U=s[9],W=s[13],D=s[2],Y=s[6],k=s[10],F=s[14],q=s[3],G=s[7],$=s[11],Q=s[15];return r[0]=a*b+o*A+l*D+c*q,r[4]=a*y+o*P+l*Y+c*G,r[8]=a*T+o*U+l*k+c*$,r[12]=a*L+o*W+l*F+c*Q,r[1]=h*b+d*A+u*D+f*q,r[5]=h*y+d*P+u*Y+f*G,r[9]=h*T+d*U+u*k+f*$,r[13]=h*L+d*W+u*F+f*Q,r[2]=p*b+x*A+g*D+m*q,r[6]=p*y+x*P+g*Y+m*G,r[10]=p*T+x*U+g*k+m*$,r[14]=p*L+x*W+g*F+m*Q,r[3]=_*b+v*A+M*D+w*q,r[7]=_*y+v*P+M*Y+w*G,r[11]=_*T+v*U+M*k+w*$,r[15]=_*L+v*W+M*F+w*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],_=l*f-c*u,v=o*f-c*d,M=o*u-l*d,w=a*f-c*h,b=a*u-l*h,y=a*d-o*h;return e*(x*_-g*v+m*M)-n*(p*_-g*w+m*b)+s*(p*v-x*w+m*y)-r*(p*M-x*b+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=e*o-n*a,v=e*l-s*a,M=e*c-r*a,w=n*l-s*o,b=n*c-r*o,y=s*c-r*l,T=h*x-d*p,L=h*g-u*p,A=h*m-f*p,P=d*g-u*x,U=d*m-f*x,W=u*m-f*g,D=_*W-v*U+M*P+w*A-b*L+y*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/D;return t[0]=(o*W-l*U+c*P)*Y,t[1]=(s*U-n*W-r*P)*Y,t[2]=(x*y-g*b+m*w)*Y,t[3]=(u*b-d*y-f*w)*Y,t[4]=(l*A-a*W-c*L)*Y,t[5]=(e*W-s*A+r*L)*Y,t[6]=(g*M-p*y-m*v)*Y,t[7]=(h*y-u*M+f*v)*Y,t[8]=(a*U-o*A+c*T)*Y,t[9]=(n*A-e*U-r*T)*Y,t[10]=(p*b-x*M+m*_)*Y,t[11]=(d*M-h*b-f*_)*Y,t[12]=(o*L-a*P-l*T)*Y,t[13]=(e*P-n*L+s*T)*Y,t[14]=(x*v-p*w-g*_)*Y,t[15]=(h*w-d*v+u*_)*Y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,g=a*d,m=o*d,_=l*c,v=l*h,M=l*d,w=n.x,b=n.y,y=n.z;return s[0]=(1-(x+m))*w,s[1]=(f+M)*w,s[2]=(p-v)*w,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(u+m))*b,s[6]=(g+_)*b,s[7]=0,s[8]=(p+v)*y,s[9]=(g-_)*y,s[10]=(1-(u+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,h=1/o,d=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=d,qn.elements[9]*=d,qn.elements[10]*=d,e.setFromRotationMatrix(qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===kn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===sr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===kn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===sr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ks=new C,qn=new Dt,m0=new C(0,0,0),g0=new C(1,1,1),ki=new C,io=new C,Sn=new C,Ad=new Dt,Rd=new Ae,sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ad,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},x0=0,Cd=new C,zs=new Ae,_i=new Dt,so=new C,Fr=new C,_0=new C,y0=new Ae,Pd=new C(1,0,0),Id=new C(0,1,0),Ld=new C(0,0,1),Dd={type:"added"},v0={type:"removed"},Hs={type:"childadded",child:null},Jc={type:"childremoved",child:null},we=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new sn,n=new Ae,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Ht}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Pd,t)}rotateY(t){return this.rotateOnAxis(Id,t)}rotateZ(t){return this.rotateOnAxis(Ld,t)}translateOnAxis(t,e){return Cd.copy(t).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pd,t)}translateY(t){return this.translateOnAxis(Id,t)}translateZ(t){return this.translateOnAxis(Ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Fr,so,this.up):_i.lookAt(so,Fr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(_i),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dd),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(v0),Jc.child=t,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dd),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,_0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};we.DEFAULT_UP=new C(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ie=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},M0={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(M0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Kc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=jh(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Kc(a,r,t+1/3),this.g=Kc(a,r,t),this.b=Kc(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=Xf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return ne.workingToColorSpace(tn.copy(this),t),Math.round(Jt(tn.r*255,0,255))*65536+Math.round(Jt(tn.g*255,0,255))*256+Math.round(Jt(tn.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Te){ne.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(ro);let n=Zr(zi.h,ro.h,e),s=Zr(zi.s,ro.s,e),r=Zr(zi.l,ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ot;Ot.NAMES=Xf;var ra=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fs=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yn=new C,yi=new C,jc=new C,vi=new C,Gs=new C,Vs=new C,Nd=new C,Qc=new C,th=new C,eh=new C,nh=new ue,ih=new ue,sh=new ue,Si=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),yi.subVectors(n,e),jc.subVectors(t,e);let a=Yn.dot(Yn),o=Yn.dot(yi),l=Yn.dot(jc),c=yi.dot(yi),h=yi.dot(jc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(t,e),ih.fromBufferAttribute(t,n),sh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nh,r.x),a.addScaledVector(ih,r.y),a.addScaledVector(sh,r.z),a}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),yi.subVectors(t,e),Yn.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Yn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,n),Vs.subVectors(r,n),Qc.subVectors(t,n);let l=Gs.dot(Qc),c=Vs.dot(Qc);if(l<=0&&c<=0)return e.copy(n);th.subVectors(t,s);let h=Gs.dot(th),d=Vs.dot(th);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Gs,a);eh.subVectors(t,r);let f=Gs.dot(eh),p=Vs.dot(eh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Vs,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Nd.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Nd,o);let m=1/(g+x+u);return a=x*m,o=u*m,e.copy(n).addScaledVector(Gs,a).addScaledVector(Vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ye=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),oo.subVectors(this.max,Or),Ws.subVectors(t.a,Or),Xs.subVectors(t.b,Or),qs.subVectors(t.c,Or),Hi.subVectors(Xs,Ws),Gi.subVectors(qs,Xs),cs.subVectors(Ws,qs);let e=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-cs.z,cs.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,cs.z,0,-cs.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-cs.y,cs.x,0];return!rh(e,Ws,Xs,qs,oo)||(e=[1,0,0,0,1,0,0,0,1],!rh(e,Ws,Xs,qs,oo))?!1:(lo.crossVectors(Hi,Gi),e=[lo.x,lo.y,lo.z],rh(e,Ws,Xs,qs,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new C,new C,new C,new C,new C,new C,new C,new C],$n=new C,ao=new Ye,Ws=new C,Xs=new C,qs=new C,Hi=new C,Gi=new C,cs=new C,Or=new C,oo=new C,lo=new C,hs=new C;function rh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=t.dot(hs),c=e.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ie=new C,co=new _t,b0=0,nn=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jh,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):eu(t,this.array)}};var ps=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var aa=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ut=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},S0=new Ye,Br=new C,ah=new C,Kn=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):S0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(ah)),this.expandByPoint(Br.copy(t.center).sub(ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},w0=0,Bn=new Dt,oh=new we,Ys=new C,wn=new Ye,kr=new Ye,ze=new C,ae=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zm(t)?aa:ps)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return oh.lookAt(t),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ye);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(wn.min,kr.min),wn.expandByPoint(ze),ze.addVectors(wn.max,kr.max),wn.expandByPoint(ze)):(wn.expandByPoint(kr.min),wn.expandByPoint(kr.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ze.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(t,c),ze.add(Ys)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new C,l[L]=new C;let h=new C,d=new C,u=new C,f=new _t,p=new _t,x=new _t,g=new C,m=new C;function _(L,A,P){c[L]=c[A]=c[P]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,P),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(U),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(U),o[L].add(g),o[A].add(g),o[P].add(g),l[L].add(m),l[A].add(m),l[P].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,A=v.length;L<A;++L){let P=v[L],U=P.start,W=P.count;for(let D=U,Y=U+W;D<Y;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new C,w=new C,b=new C,y=new C;function T(L){b.fromBufferAttribute(s,L),y.copy(b);let A=o[L];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),w.crossVectors(y,A);let U=w.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,U)}for(let L=0,A=n.count;L<A;++L)c[L]&&T(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,d=new C;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new nn(u,h,d)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jh,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ud(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ud(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ud(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ii()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var cn=new C,oa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ic(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):eu(t,this.data.array)}},lh=new C,T0=new C,E0=new Ht,Zn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=lh.subVectors(n,e).cross(T0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(lh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||E0.getNormalMatrix(t),s=this.coplanarPoint(lh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},A0=0,jn=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=mr,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ih,this.blendDst=Lh,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},cr=class extends jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$s,zr=new C,Zs=new C,Js=new C,Ks=new _t,Hr=new _t,qf=new Dt,ho=new C,Gr=new C,uo=new C,Fd=new _t,ch=new _t,Od=new _t,la=class extends we{constructor(t=new cr){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xo(e,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new oa(n,3,0,!1)),$s.setAttribute("uv",new oa(n,2,3,!1))}this.geometry=$s,this.material=t,this.center=new _t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Js.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;fo(ho.set(-.5,-.5,0),Js,a,Zs,s,r),fo(Gr.set(.5,-.5,0),Js,a,Zs,s,r),fo(uo.set(.5,.5,0),Js,a,Zs,s,r),Fd.set(0,0),ch.set(1,0),Od.set(1,1);let o=t.ray.intersectTriangle(ho,Gr,uo,!1,zr);if(o===null&&(fo(Gr.set(-.5,.5,0),Js,a,Zs,s,r),ch.set(0,1),o=t.ray.intersectTriangle(ho,uo,Gr,!1,zr),o===null))return;let l=t.ray.origin.distanceTo(zr);l<t.near||l>t.far||e.push({distance:l,point:zr.clone(),uv:Si.getInterpolation(zr,ho,Gr,uo,Fd,ch,Od,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function fo(i,t,e,n,s,r){Ks.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Hr.x=r*Ks.x-s*Ks.y,Hr.y=s*Ks.x+r*Ks.y):Hr.copy(Ks),i.copy(t),i.x+=Hr.x,i.y+=Hr.y,i.applyMatrix4(qf)}var bi=new C,hh=new C,po=new C,mo=new C,hr=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hh.copy(t).add(e).multiplyScalar(.5),po.copy(e).sub(t).normalize(),mo.copy(this.origin).sub(hh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(po),o=mo.dot(this.direction),l=-mo.dot(po),c=mo.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(hh).addScaledVector(po,u),f}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,v=n.z-a.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(h),y,T,L,A,P,U,W,D,Y,k,F,q;if(M>=w&&M>=b?(L=l,U=d,Y=p,q=m,l>=0?(y=c,T=h,A=u,P=f,W=x,D=g,k=_,F=v):(y=h,T=c,A=f,P=u,W=g,D=x,k=v,F=_)):w>=b?(L=c,U=u,Y=x,q=_,c>=0?(y=h,T=l,A=f,P=d,W=g,D=p,k=v,F=m):(y=l,T=h,A=d,P=f,W=p,D=g,k=m,F=v)):(L=h,U=f,Y=g,q=v,h>=0?(y=l,T=c,A=d,P=u,W=p,D=x,k=m,F=_):(y=c,T=l,A=u,P=d,W=x,D=p,k=_,F=m)),L===0)return null;let G=y/L,$=T/L,Q=1/L,mt=A-G*U,Ct=P-$*U,J=W-G*Y,at=D-$*Y,wt=k-G*q,Nt=F-$*q,Mt=wt*at-Nt*J,Wt=mt*Nt-Ct*wt,Ce=J*Ct-at*mt;if(s){if(Mt<0||Wt<0||Ce<0)return null}else if((Mt<0||Wt<0||Ce<0)&&(Mt>0||Wt>0||Ce>0))return null;let Bt=Mt+Wt+Ce;if(Bt===0)return null;let ce=Q*(Mt*U+Wt*Y+Ce*q);return(Bt>0?ce<0:ce>0)?null:this.at(ce/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bd=new Dt,us=new hr,go=new Kn,kd=new C,xo=new C,_o=new C,yo=new C,uh=new C,vo=new C,zd=new C,Mo=new C,gt=class extends we{constructor(t=new ae,e=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(uh.fromBufferAttribute(d,t),a?vo.addScaledVector(uh,h):vo.addScaledVector(uh.sub(e),h))}e.add(vo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(go.containsPoint(us.origin)===!1&&(us.intersectSphere(go,kd)===null||us.origin.distanceToSquared(kd)>(t.far-t.near)**2))&&(Bd.copy(r).invert(),us.copy(t.ray).applyMatrix4(Bd),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,w=v;M<w;M+=3){let b=o.getX(M),y=o.getX(M+1),T=o.getX(M+2);s=bo(this,m,t,n,c,h,d,b,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),v=o.getX(g+1),M=o.getX(g+2);s=bo(this,a,t,n,c,h,d,_,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,w=v;M<w;M+=3){let b=M,y=M+1,T=M+2;s=bo(this,m,t,n,c,h,d,b,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,v=g+1,M=g+2;s=bo(this,a,t,n,c,h,d,_,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function R0(i,t,e,n,s,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Zi,o),l===null)return null;Mo.copy(o),Mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Mo);return c<e.near||c>e.far?null:{distance:c,point:Mo.clone(),object:i}}function bo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,xo),i.getVertexPosition(l,_o),i.getVertexPosition(c,yo);let h=R0(i,t,e,n,xo,_o,yo,zd);if(h){let d=new C;Si.getBarycoord(zd,xo,_o,yo,d),s&&(h.uv=Si.getInterpolatedAttribute(s,o,l,c,d,new _t)),r&&(h.uv1=Si.getInterpolatedAttribute(r,o,l,c,d,new _t)),a&&(h.normal=Si.getInterpolatedAttribute(a,o,l,c,d,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};Si.getNormal(xo,_o,yo,u.normal),h.face=u,h.barycoord=d}return h}var Vr=new ue,Hd=new ue,Gd=new ue,C0=new ue,Vd=new Dt,So=new C,dh=new Kn,Wd=new Dt,fh=new hr,ca=class extends gt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yh,this.bindMatrix=new Dt,this.bindMatrixInverse=new Dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ye),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,So),this.boundingBox.expandByPoint(So)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,So),this.boundingSphere.expandByPoint(So)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dh.copy(this.boundingSphere),dh.applyMatrix4(s),t.ray.intersectsSphere(dh)!==!1&&(Wd.copy(s).invert(),fh.copy(t.ray).applyMatrix4(Wd),!(this.boundingBox!==null&&fh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,fh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ue,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===If?this.bindMatrixInverse.copy(this.bindMatrix).invert():It("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Hd.fromBufferAttribute(s.attributes.skinIndex,t),Gd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Vr.copy(e),e.set(0,0,0,0)):(Vr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Vr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Gd.getComponent(r);if(a!==0){let o=Hd.getComponent(r);Vd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(C0.copy(Vr).applyMatrix4(Vd),a)}}return e.isVector4&&(e.w=Vr.w),e.applyMatrix4(this.bindMatrixInverse)}},ur=class extends we{constructor(){super(),this.isBone=!0,this.type="Bone"}},zn=class extends hn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=se,h=se,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xd=new Dt,P0=new Dt,ha=class i{constructor(t=[],e=[]){this.uuid=Ii(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){It("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Dt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Dt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:P0;Xd.multiplyMatrices(o,e[r]),Xd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new zn(e,t,t,Ge,En);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(It("Skeleton: No bone found with UUID:",r),a=new ur),this.bones.push(a),this.boneInverses.push(new Dt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},ua=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new Dt,qd=new Dt,wo=[],Yd=new Ye,I0=new Dt,Wr=new gt,Xr=new Kn,ms=class extends gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,I0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ye),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Yd.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Yd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Xr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),qd.multiplyMatrices(n,js),Wr.matrixWorld=qd,Wr.raycast(t,wo);for(let a=0,o=wo.length;a<o;a++){let l=wo[a];l.instanceId=r,l.object=this,e.push(l)}wo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zn(new Float32Array(s*this.count),s,this.count,bl,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ds=new Kn,L0=new _t(.5,.5),To=new C,Wi=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],v=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,m-p,w-_).normalize(),s[1].setComponents(c+a,f+h,m+p,w+_).normalize(),s[2].setComponents(c+o,f+d,m+x,w+v).normalize(),s[3].setComponents(c-o,f-d,m-x,w-v).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,f-u,m-g,w-M).normalize();else if(s[4].setComponents(c-l,f-u,m-g,w-M).normalize(),e===kn)s[5].setComponents(c+l,f+u,m+g,w+M).normalize();else if(e===sr)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);let e=L0.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(To.x=s.normal.x>0?t.max.x:t.min.x,To.y=s.normal.y>0?t.max.y:t.min.y,To.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$d=new Dt,qo=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$d.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix($d,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Wi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Xi=class extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Yo=new C,$o=new C,Zd=new Dt,qr=new hr,Eo=new Kn,ph=new C,Jd=new C,gs=class extends we{constructor(t=new ae,e=new Xi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Yo.fromBufferAttribute(e,s-1),$o.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Yo.distanceTo($o);t.setAttribute("lineDistance",new Ut(n,1))}else It("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;Zd.copy(s).invert(),qr.copy(t.ray).applyMatrix4(Zd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),_=h.getX(x+1),v=Ao(this,t,qr,l,m,_,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=Ao(this,t,qr,l,x,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=Ao(this,t,qr,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Ao(this,t,qr,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ao(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Yo.fromBufferAttribute(o,s),$o.fromBufferAttribute(o,r),e.distanceSqToSegment(Yo,$o,ph,Jd)>n)return;ph.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ph);if(!(c<t.near||c>t.far))return{distance:c,point:Jd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var da=class extends hn{constructor(t=[],e=ws,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xs=class extends hn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends hn{constructor(t,e,n=Qn,s,r,a,o=se,l=se,c,h=Ti,d=1){if(h!==Ti&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fa=class extends Ei{constructor(t,e=Qn,n=ws,s,r,a=se,o=se,l,c=Ti){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pa=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jt=class i extends ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(d,2));function p(x,g,m,_,v,M,w,b,y,T,L){let A=M/y,P=w/T,U=M/2,W=w/2,D=b/2,Y=y+1,k=T+1,F=0,q=0,G=new C;for(let $=0;$<k;$++){let Q=$*P-W;for(let mt=0;mt<Y;mt++){let Ct=mt*A-U;G[x]=Ct*_,G[g]=Q*v,G[m]=D,c.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[m]=b>0?1:-1,h.push(G.x,G.y,G.z),d.push(mt/y),d.push(1-$/T),F+=1}}for(let $=0;$<T;$++)for(let Q=0;Q<y;Q++){let mt=u+Q+Y*$,Ct=u+Q+Y*($+1),J=u+(Q+1)+Y*($+1),at=u+(Q+1)+Y*$;l.push(mt,Ct,at),l.push(Ct,J,at),q+=6}o.addGroup(f,q,L),f+=q,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ai=class i extends ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new C,h=new _t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(o,3)),this.setAttribute("uv",new Ut(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xt=class i extends ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ut(d,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(f,2));function _(){let M=new C,w=new C,b=0,y=(e-t)/n;for(let T=0;T<=r;T++){let L=[],A=T/r,P=A*(e-t)+t;for(let U=0;U<=s;U++){let W=U/s,D=W*l+o,Y=Math.sin(D),k=Math.cos(D);w.x=P*Y,w.y=-A*n+g,w.z=P*k,d.push(w.x,w.y,w.z),M.set(Y,y,k).normalize(),u.push(M.x,M.y,M.z),f.push(W,1-A),L.push(p++)}x.push(L)}for(let T=0;T<s;T++)for(let L=0;L<r;L++){let A=x[L][T],P=x[L+1][T],U=x[L+1][T+1],W=x[L][T+1];(t>0||L!==0)&&(h.push(A,P,W),b+=3),(e>0||L!==r-1)&&(h.push(P,U,W),b+=3)}c.addGroup(m,b,0),m+=b}function v(M){let w=p,b=new _t,y=new C,T=0,L=M===!0?t:e,A=M===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,g*A,0),u.push(0,A,0),f.push(.5,.5),p++;let P=p;for(let U=0;U<=s;U++){let D=U/s*l+o,Y=Math.cos(D),k=Math.sin(D);y.x=L*k,y.y=g*A,y.z=L*Y,d.push(y.x,y.y,y.z),u.push(0,A,0),b.x=Y*.5+.5,b.y=k*.5*A+.5,f.push(b.x,b.y),p++}for(let U=0;U<s;U++){let W=w+U,D=P+U;M===!0?h.push(D,D+1,W):h.push(D+1,D,W),T+=3}c.addGroup(m,T,M===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$e=class i extends Xt{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ma=class i extends ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new C,M=new C,w=new C;for(let b=0;b<e.length;b+=3)f(e[b+0],v),f(e[b+1],M),f(e[b+2],w),l(v,M,w,_)}function l(_,v,M,w){let b=w+1,y=[];for(let T=0;T<=b;T++){y[T]=[];let L=_.clone().lerp(M,T/b),A=v.clone().lerp(M,T/b),P=b-T;for(let U=0;U<=P;U++)U===0&&T===b?y[T][U]=L:y[T][U]=L.clone().lerp(A,U/P)}for(let T=0;T<b;T++)for(let L=0;L<2*(b-T)-1;L++){let A=Math.floor(L/2);L%2===0?(u(y[T][A+1]),u(y[T+1][A]),u(y[T][A])):(u(y[T][A+1]),u(y[T+1][A+1]),u(y[T+1][A]))}}function c(_){let v=new C;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(_),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let _=new C;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let M=g(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;a.push(M,1-w)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let v=a[_+0],M=a[_+2],w=a[_+4],b=Math.max(v,M,w),y=Math.min(v,M,w);b>.9&&y<.1&&(v<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,v){let M=_*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function p(){let _=new C,v=new C,M=new C,w=new C,b=new _t,y=new _t,T=new _t;for(let L=0,A=0;L<r.length;L+=9,A+=6){_.set(r[L+0],r[L+1],r[L+2]),v.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),b.set(a[A+0],a[A+1]),y.set(a[A+2],a[A+3]),T.set(a[A+4],a[A+5]),w.copy(_).add(v).add(M).divideScalar(3);let P=g(w);x(b,A+0,_,P),x(y,A+2,v,P),x(T,A+4,M,P)}}function x(_,v,M,w){w<0&&_.x===1&&(a[v]=_.x-1),M.x===0&&M.z===0&&(a[v]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){It("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new _t:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,s=[],r=[],a=[],o=new C,l=new Dt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ga=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zo=class extends ga{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function iu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Kd=new C,jd=new C,mh=new iu,gh=new iu,xh=new iu,Ai=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(jd.subVectors(s[0],s[1]).add(s[0]),c=jd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Kd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),mh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),gh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),xh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(mh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),gh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),xh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(mh.calc(l),gh.calc(l),xh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function D0(i,t){let e=1-i;return e*e*t}function N0(i,t){return 2*(1-i)*i*t}function U0(i,t){return i*i*t}function Jr(i,t,e,n){return D0(i,t)+N0(i,e)+U0(i,n)}function F0(i,t){let e=1-i;return e*e*e*t}function O0(i,t){let e=1-i;return 3*e*e*i*t}function B0(i,t){return 3*(1-i)*i*i*t}function k0(i,t){return i*i*i*t}function Kr(i,t,e,n,s){return F0(i,t)+O0(i,e)+B0(i,n)+k0(i,s)}var Jo=class extends Hn{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(t,s.x,r.x,a.x,o.x),Kr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ko=class extends Hn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(t,s.x,r.x,a.x,o.x),Kr(t,s.y,r.y,a.y,o.y),Kr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends Hn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends Hn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends Hn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends Hn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y),Jr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Qd(o,l.x,c.x,h.x,d.x),Qd(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},z0=Object.freeze({__proto__:null,ArcCurve:Zo,CatmullRomCurve3:Ai,CubicBezierCurve:Jo,CubicBezierCurve3:Ko,EllipseCurve:ga,LineCurve:jo,LineCurve3:Qo,QuadraticBezierCurve:tl,QuadraticBezierCurve3:xa,SplineCurve:el});var _a=class i extends ma{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},_s=class i extends ae{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Jt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new C,u=new _t,f=new C,p=new C,x=new C,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=e;_++){let v=n+_*h*s,M=Math.sin(v),w=Math.cos(v);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*M,d.y=t[b].y,d.z=t[b].x*w,a.push(d.x,d.y,d.z),u.x=_/e,u.y=b/(t.length-1),o.push(u.x,u.y);let y=l[3*b+0]*M,T=l[3*b+1],L=l[3*b+0]*w;c.push(y,T,L)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let M=v+_*t.length,w=M,b=M+t.length,y=M+t.length+1,T=M+1;r.push(w,b,T),r.push(y,T,b)}this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("uv",new Ut(o,2)),this.setAttribute("normal",new Ut(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ys=class i extends ma{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Re=class i extends ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*u-a;for(let v=0;v<c;v++){let M=v*d-r;p.push(M,-_,0),x.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let v=_+c*m,M=_+c*(m+1),w=_+1+c*(m+1),b=_+1+c*m;f.push(v,M,b),f.push(M,w,b)}this.setIndex(f),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ri=class i extends ae{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new C,p=new _t;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,v=_,M=_+n+1,w=_+n+2,b=_+1;o.push(v,M,b),o.push(M,w,b)}}this.setIndex(o),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xn=class i extends ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new C,u=new C,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],v=m/n,M=a+v*o,w=t*Math.cos(M),b=Math.sqrt(t*t-w*w),y=0;m===0&&a===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let L=T/e,A=s+L*r;d.x=-b*Math.cos(A),d.y=w,d.z=b*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(L+y,1-v),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let v=h[m][_+1],M=h[m][_],w=h[m+1][_],b=h[m+1][_+1];(m!==0||a>0)&&f.push(v,M,b),(m!==n-1||l<Math.PI)&&f.push(M,w,b)}this.setIndex(f),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ya=class i extends ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new C,f=new C,p=new C;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let _=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,v=(s+1)*(x-1)+g,M=(s+1)*x+g;l.push(m,_,M),l.push(_,v,M)}this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var va=class i extends ae{constructor(t=new xa(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new _t,h=new C,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ut(d,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(f,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),_(),m()}function g(v){h=t.getPointAt(v/e,h);let M=a.normals[v],w=a.binormals[v];for(let b=0;b<=s;b++){let y=b/s*Math.PI*2,T=Math.sin(y),L=-Math.cos(y);l.x=L*M.x+T*w.x,l.y=L*M.y+T*w.y,l.z=L*M.z+T*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=e;v++)for(let M=1;M<=s;M++){let w=(s+1)*(v-1)+(M-1),b=(s+1)*v+(M-1),y=(s+1)*v+M,T=(s+1)*(v-1)+M;p.push(w,b,T),p.push(b,y,T)}}function _(){for(let v=0;v<=e;v++)for(let M=0;M<=s;M++)c.x=v/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new z0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(tf(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(tf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function tf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function H0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function su(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Yf={clone:Es,merge:rn},G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=V0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=H0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Dt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},nl=class extends Gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var vs=class extends jn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Ca,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ma=class extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Ca,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},il=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sl=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ro(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bh:r=t,o=2*e-n;break;case Sh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bh:a=t,l=2*n-e;break;case Sh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,v=(-1-f)*g+(1.5+f)*x+.5*p,M=f*g-f*x;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+_*a[c+w]+v*a[l+w]+M*a[d+w];return r}},al=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},ol=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ll=class extends qi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*u+p*2,_=d[m],v=d[m+1],M=t*u+p*2,w=h[M],b=h[M+1],y=X0(n,e,_,w,s);r[p]=$f(y,x,v,b,g)}return r}};function $f(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function W0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function X0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=$f(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=W0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ro(t.settings)&&(n.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ho:e=this.InterpolantFactoryMethodLinear;break;case Io:e=this.InterpolantFactoryMethodSmooth;break;case vh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Io;case this.InterpolantFactoryMethodBezier:return vh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ro(this.settings)&&(ef(this.settings.inTangents,t),ef(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ro(this.settings)&&(nf(this.settings.inTangents,t),nf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Jm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Io,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ef(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function nf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Ho;var Yi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=jr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="color";var hl=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="number";var ul=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ae.slerpFlat(r,0,a,c-o,a,c,l);return r}},ba=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Tn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=jr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="vector";var fl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zf=new fl,pl=class{constructor(t){this.manager=t!==void 0?t:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends we{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sa=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},_h=new Dt,sf=new C,rf=new C,wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(sf),rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){_h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(_h,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(_h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Co=new C,Po=new Ae,ii=new C,Ms=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Co,Po,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Po,ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Co,Po,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Po,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new C,af=new _t,of=new _t,en=class extends Ms{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,af,of),e.subVectors(of,af)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($r*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wh=class extends wa{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},oi=class extends dr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ta=class extends Ms{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Th=class extends wa{constructor(){super(new Ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ea=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Th}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var tr=-90,er=1,fr=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(tr,er,t,e);s.layers=this.layers,this.add(s);let r=new en(tr,er,t,e);r.layers=this.layers,this.add(r);let a=new en(tr,er,t,e);a.layers=this.layers,this.add(a);let o=new en(tr,er,t,e);o.layers=this.layers,this.add(o);let l=new en(tr,er,t,e);l.layers=this.layers,this.add(l);let c=new en(tr,er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ml=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ru="\\[\\]\\.:\\/",q0=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",Y0="[^"+ru.replace("\\.","")+"]",$0=/((?:WC+[\/:])*)/.source.replace("WC",au),Z0=/(WCOD+)?/.source.replace("WCOD",Y0),J0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),K0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),j0=new RegExp("^"+$0+Z0+J0+K0+"$"),Q0=["material","materials","bones","map"],Eh=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(q0,"")}static parseTrackName(t){let e=j0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Eh;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oM=new Float32Array(1);var Aa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,It("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Ah=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ou(i,t,e,n){let s=tg(n);switch(e){case Xh:return i*t;case bl:return i*t/s.components*s.byteLength;case Sl:return i*t/s.components*s.byteLength;case Ki:return i*t*2/s.components*s.byteLength;case wl:return i*t*2/s.components*s.byteLength;case qh:return i*t*3/s.components*s.byteLength;case Ge:return i*t*4/s.components*s.byteLength;case Tl:return i*t*4/s.components*s.byteLength;case Ia:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:case Cl:return Math.max(i,16)*Math.max(t,8)/4;case El:case Rl:return Math.max(i,8)*Math.max(t,8)/2;case Pl:case Il:case Dl:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Ua:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jl:case Kl:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ql:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fa:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tg(i){switch(i){case _n:case Hh:return{byteLength:1,components:1};case xr:case Gh:case An:return{byteLength:2,components:1};case vl:case Ml:return{byteLength:2,components:4};case Qn:case yl:case En:return{byteLength:4,components:1};case Vh:case Wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function xp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ng(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sg=`#ifdef USE_ALPHAHASH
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
#endif`,rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cg=`#ifdef USE_AOMAP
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
#endif`,hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ug=`#ifdef USE_BATCHING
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
#endif`,dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gg=`#ifdef USE_IRIDESCENCE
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
#endif`,xg=`#ifdef USE_BUMPMAP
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Eg=`#define PI 3.141592653589793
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
} // validated`,Ag=`vec3 transformedNormal = objectNormal;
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
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vg=`#ifdef USE_GRADIENTMAP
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
}`,Wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$g=`#ifdef USE_ENVMAP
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
#endif`,Zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qg=`PhysicalMaterial material;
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
#endif`,tx=`uniform sampler2D dfgLUT;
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
}`,ex=`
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
#endif`,nx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dx=`#if defined( USE_POINTS_UV )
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
#endif`,fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gx=`#if defined( USE_MORPHCOLORS )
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
#endif`,xx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`#ifdef USE_MORPHTARGETS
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
#endif`,yx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tx=`#ifdef USE_NORMALMAP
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
#endif`,Ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hx=`float getShadowMask() {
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
}`,Gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vx=`#ifdef USE_SKINNING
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
#endif`,Wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i1=`uniform sampler2D t2D;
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform float backgroundBlurriness;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`#include <common>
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
}`,c1=`#if DEPTH_PACKING == 3200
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
}`,h1=`#define DISTANCE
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
}`,u1=`#define DISTANCE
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`uniform float scale;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,x1=`uniform vec3 diffuse;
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
}`,_1=`#define LAMBERT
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
}`,y1=`#define LAMBERT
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
}`,v1=`#define MATCAP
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
}`,M1=`#define MATCAP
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
}`,b1=`#define NORMAL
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
}`,S1=`#define NORMAL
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
}`,w1=`#define PHONG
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
}`,T1=`#define PHONG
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
}`,E1=`#define STANDARD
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
}`,A1=`#define STANDARD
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
}`,R1=`#define TOON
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
}`,C1=`#define TOON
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
}`,P1=`uniform float size;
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
}`,I1=`uniform vec3 diffuse;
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
}`,L1=`#include <common>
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
}`,D1=`uniform vec3 color;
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
}`,N1=`uniform float rotation;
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
}`,U1=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:ig,alphahash_pars_fragment:sg,alphamap_fragment:rg,alphamap_pars_fragment:ag,alphatest_fragment:og,alphatest_pars_fragment:lg,aomap_fragment:cg,aomap_pars_fragment:hg,batching_pars_vertex:ug,batching_vertex:dg,begin_vertex:fg,beginnormal_vertex:pg,bsdfs:mg,iridescence_fragment:gg,bumpmap_pars_fragment:xg,clipping_planes_fragment:_g,clipping_planes_pars_fragment:yg,clipping_planes_pars_vertex:vg,clipping_planes_vertex:Mg,color_fragment:bg,color_pars_fragment:Sg,color_pars_vertex:wg,color_vertex:Tg,common:Eg,defaultnormal_vertex:Ag,displacementmap_pars_vertex:Rg,displacementmap_vertex:Cg,emissivemap_fragment:Pg,emissivemap_pars_fragment:Ig,colorspace_fragment:Lg,colorspace_pars_fragment:Dg,envmap_fragment:Ng,envmap_common_pars_fragment:Ug,envmap_pars_fragment:Fg,envmap_pars_vertex:Og,envmap_physical_pars_fragment:$g,envmap_vertex:Bg,fog_vertex:kg,fog_pars_vertex:zg,fog_fragment:Hg,fog_pars_fragment:Gg,gradientmap_pars_fragment:Vg,lightmap_pars_fragment:Wg,lights_lambert_fragment:Xg,lights_lambert_pars_fragment:qg,lights_pars_begin:Yg,lights_toon_fragment:Zg,lights_toon_pars_fragment:Jg,lights_phong_fragment:Kg,lights_phong_pars_fragment:jg,lights_physical_fragment:Qg,lights_physical_pars_fragment:tx,lights_fragment_begin:ex,lights_fragment_maps:nx,lights_fragment_end:ix,lightprobes_pars_fragment:sx,logdepthbuf_fragment:rx,logdepthbuf_pars_fragment:ax,logdepthbuf_pars_vertex:ox,logdepthbuf_vertex:lx,map_fragment:cx,map_pars_fragment:hx,map_particle_fragment:ux,map_particle_pars_fragment:dx,metalnessmap_fragment:fx,metalnessmap_pars_fragment:px,morphinstance_vertex:mx,morphcolor_vertex:gx,morphnormal_vertex:xx,morphtarget_pars_vertex:_x,morphtarget_vertex:yx,normal_fragment_begin:vx,normal_fragment_maps:Mx,normal_pars_fragment:bx,normal_pars_vertex:Sx,normal_vertex:wx,normalmap_pars_fragment:Tx,clearcoat_normal_fragment_begin:Ex,clearcoat_normal_fragment_maps:Ax,clearcoat_pars_fragment:Rx,iridescence_pars_fragment:Cx,opaque_fragment:Px,packing:Ix,premultiplied_alpha_fragment:Lx,project_vertex:Dx,dithering_fragment:Nx,dithering_pars_fragment:Ux,roughnessmap_fragment:Fx,roughnessmap_pars_fragment:Ox,shadowmap_pars_fragment:Bx,shadowmap_pars_vertex:kx,shadowmap_vertex:zx,shadowmask_pars_fragment:Hx,skinbase_vertex:Gx,skinning_pars_vertex:Vx,skinning_vertex:Wx,skinnormal_vertex:Xx,specularmap_fragment:qx,specularmap_pars_fragment:Yx,tonemapping_fragment:$x,tonemapping_pars_fragment:Zx,transmission_fragment:Jx,transmission_pars_fragment:Kx,uv_pars_fragment:jx,uv_pars_vertex:Qx,uv_vertex:t1,worldpos_vertex:e1,background_vert:n1,background_frag:i1,backgroundCube_vert:s1,backgroundCube_frag:r1,cube_vert:a1,cube_frag:o1,depth_vert:l1,depth_frag:c1,distance_vert:h1,distance_frag:u1,equirect_vert:d1,equirect_frag:f1,linedashed_vert:p1,linedashed_frag:m1,meshbasic_vert:g1,meshbasic_frag:x1,meshlambert_vert:_1,meshlambert_frag:y1,meshmatcap_vert:v1,meshmatcap_frag:M1,meshnormal_vert:b1,meshnormal_frag:S1,meshphong_vert:w1,meshphong_frag:T1,meshphysical_vert:E1,meshphysical_frag:A1,meshtoon_vert:R1,meshtoon_frag:C1,points_vert:P1,points_frag:I1,shadow_vert:L1,shadow_frag:D1,sprite_vert:N1,sprite_frag:U1},vt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},hi={basic:{uniforms:rn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:rn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:rn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:rn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:rn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:rn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:rn([vt.points,vt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:rn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:rn([vt.common,vt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:rn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:rn([vt.sprite,vt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:rn([vt.common,vt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:rn([vt.lights,vt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};hi.physical={uniforms:rn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var sc={r:0,b:0,g:0},F1=new Dt,_p=new Ht;_p.set(-1,0,0,0,1,0,0,0,1);function O1(i,t,e,n,s,r){let a=new Ot(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let M=_.backgroundBlurriness>0;v=t.get(v,M)}return v}function p(_){let v=!1,M=f(_);M===null?g(a,o):M&&M.isColor&&(g(M,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,v){let M=f(v);M&&M.isCubeTexture?(c===void 0&&(c=new gt(new jt(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Es(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(F1.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_p),c.material.toneMapped=ne.getTransfer(M.colorSpace)!==le,(h!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new gt(new Re(2,2),new Gn({name:"BackgroundMaterial",uniforms:Es(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ne.getTransfer(M.colorSpace)!==le,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,v){_.getRGB(sc,su(i)),e.buffers.color.setClear(sc.r,sc.g,sc.b,v,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:x,dispose:m}}function B1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,U,W,D,Y){let k=!1,F=d(P,D,W,U);r!==F&&(r=F,c(r.object)),k=f(P,D,W,Y),k&&p(P,D,W,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(P,U,W,D),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function d(P,U,W,D){let Y=D.wireframe===!0,k=n[U.id];k===void 0&&(k={},n[U.id]=k);let F=P.isInstancedMesh===!0?P.id:0,q=k[F];q===void 0&&(q={},k[F]=q);let G=q[W.id];G===void 0&&(G={},q[W.id]=G);let $=G[Y];return $===void 0&&($=u(l()),G[Y]=$),$}function u(P){let U=[],W=[],D=[];for(let Y=0;Y<e;Y++)U[Y]=0,W[Y]=0,D[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:D,object:P,attributes:{},index:null}}function f(P,U,W,D){let Y=r.attributes,k=U.attributes,F=0,q=W.getAttributes();for(let G in q)if(q[G].location>=0){let Q=Y[G],mt=k[G];if(mt===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(mt=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(mt=P.instanceColor)),Q===void 0||Q.attribute!==mt||mt&&Q.data!==mt.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function p(P,U,W,D){let Y={},k=U.attributes,F=0,q=W.getAttributes();for(let G in q)if(q[G].location>=0){let Q=k[G];Q===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));let mt={};mt.attribute=Q,Q&&Q.data&&(mt.data=Q.data),Y[G]=mt,F++}r.attributes=Y,r.attributesNum=F,r.index=D}function x(){let P=r.newAttributes;for(let U=0,W=P.length;U<W;U++)P[U]=0}function g(P){m(P,0)}function m(P,U){let W=r.newAttributes,D=r.enabledAttributes,Y=r.attributeDivisors;W[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),Y[P]!==U&&(i.vertexAttribDivisor(P,U),Y[P]=U)}function _(){let P=r.newAttributes,U=r.enabledAttributes;for(let W=0,D=U.length;W<D;W++)U[W]!==P[W]&&(i.disableVertexAttribArray(W),U[W]=0)}function v(P,U,W,D,Y,k,F){F===!0?i.vertexAttribIPointer(P,U,W,Y,k):i.vertexAttribPointer(P,U,W,D,Y,k)}function M(P,U,W,D){x();let Y=D.attributes,k=W.getAttributes(),F=U.defaultAttributeValues;for(let q in k){let G=k[q];if(G.location>=0){let $=Y[q];if($===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let Q=$.normalized,mt=$.itemSize,Ct=t.get($);if(Ct===void 0)continue;let J=Ct.buffer,at=Ct.type,wt=Ct.bytesPerElement,Nt=at===i.INT||at===i.UNSIGNED_INT||$.gpuType===yl;if($.isInterleavedBufferAttribute){let Mt=$.data,Wt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Ce=$.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Bt=0;Bt<G.locationSize;Bt++)m(G.location+Bt,Mt.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Bt=0;Bt<G.locationSize;Bt++)g(G.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Bt=0;Bt<G.locationSize;Bt++)v(G.location+Bt,mt/G.locationSize,at,Q,Wt*wt,(Ce+mt/G.locationSize*Bt)*wt,Nt)}else{if($.isInstancedBufferAttribute){for(let Mt=0;Mt<G.locationSize;Mt++)m(G.location+Mt,$.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Mt=0;Mt<G.locationSize;Mt++)g(G.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Mt=0;Mt<G.locationSize;Mt++)v(G.location+Mt,mt/G.locationSize,at,Q,mt*wt,mt/G.locationSize*Mt*wt,Nt)}}else if(F!==void 0){let Q=F[q];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(G.location,Q);break;case 3:i.vertexAttrib3fv(G.location,Q);break;case 4:i.vertexAttrib4fv(G.location,Q);break;default:i.vertexAttrib1fv(G.location,Q)}}}}_()}function w(){L();for(let P in n){let U=n[P];for(let W in U){let D=U[W];for(let Y in D){let k=D[Y];for(let F in k)h(k[F].object),delete k[F];delete D[Y]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let W in U){let D=U[W];for(let Y in D){let k=D[Y];for(let F in k)h(k[F].object),delete k[F];delete D[Y]}}delete n[P.id]}function y(P){for(let U in n){let W=n[U];for(let D in W){let Y=W[D];if(Y[P.id]===void 0)continue;let k=Y[P.id];for(let F in k)h(k[F].object),delete k[F];delete Y[P.id]}}}function T(P){for(let U in n){let W=n[U],D=P.isInstancedMesh===!0?P.id:0,Y=W[D];if(Y!==void 0){for(let k in Y){let F=Y[k];for(let q in F)h(F[q].object),delete F[q];delete Y[k]}delete W[D],Object.keys(W).length===0&&delete n[U]}}}function L(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function k1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function z1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Ge&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==_n&&y!==En&&!T&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,maxSamples:w,samples:b}}function H1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Zn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,v=_*4,M=m.clippingState||null;l.value=M,M=h(p,u,v,f);for(let w=0;w!==v;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,M=f;v!==x;++v,M+=4)a.copy(d[v]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var za=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jt(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:bs});r.uniforms.tEquirect.value=e;let a=new gt(s,r),o=e.minFilter;return e.minFilter===Vn&&(e.minFilter=He),new fr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Jf=256,G1=3,V1=20,yp=256,vp=16,W1=3,X1=new C,q1=new Ot,ac=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fr(1,10,null),this._boxMesh=new gt(new jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=X1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(q1));let g=new fr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jf,Qh(t))}_fromTexture(t,e){t.mapping===ws||t.mapping===gr?this._setSize(t.image.length===0?Jf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Kf(t,!1,!1),n=Math.log2(t)-G1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ws||t.mapping===gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Y1(),this._integrationMaterial=$1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/vp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-W1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(yp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Z1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Kf(i,t,e){return new za(i,{minFilter:Vn,generateMipmaps:t,type:An,colorSpace:Qr,depthBuffer:e})}function Ha(i,t,e){return new Gn({name:i,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:dn,blending:bs,depthTest:!1,depthWrite:!1})}function Y1(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yp}u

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
	`)}function $1(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vp}},`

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
	`)}function Z1(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V1}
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
	`)}function jf(){return Ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qf(){return Ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function J1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===gl||f===xl)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new za(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===gl||f===xl,x=f===ws||f===gr;if(p||x){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ac(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new ac(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===gl?u.mapping=ws:f===xl&&(u.mapping=gr),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function K1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yr("WebGLRenderer: "+n+" extension not supported."),s}}}function j1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.array.length:g.array.length/3-1,v=g.count>=65535?aa:ps,M=new v(Math.ceil(_/3)*6,1),w=M.array;if(x!==null){let y=x.array;m=x.version;for(let T=0,L=0;T<_;T+=3){let A=y[T+0],P=y[T+1],U=y[T+2];w[L++]=A,w[L++]=P,w[L++]=P,w[L++]=U,w[L++]=U,w[L++]=A}}else{m=g.version;for(let y=0,T=0;y<_;y+=3){let L=y+0,A=y+1,P=y+2;w[T++]=L,w[T++]=A,w[T++]=A,w[T++]=P,w[T++]=P,w[T++]=L}}M.version=m;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Q1(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function t_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function e_(i,t,e){let n=new WeakMap,s=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let L=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=o.attributes.position.count*v,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*d),y=new ia(b,M,w,d);y.type=En,y.needsUpdate=!0;let T=v*4;for(let A=0;A<d;A++){let P=g[A],U=m[A],W=_[A],D=M*w*4*A;for(let Y=0;Y<P.count;Y++){let k=Y*T;f===!0&&(s.fromBufferAttribute(P,Y),b[D+k+0]=s.x,b[D+k+1]=s.y,b[D+k+2]=s.z,b[D+k+3]=0),p===!0&&(s.fromBufferAttribute(U,Y),b[D+k+4]=s.x,b[D+k+5]=s.y,b[D+k+6]=s.z,b[D+k+7]=0),x===!0&&(s.fromBufferAttribute(W,Y),b[D+k+8]=s.x,b[D+k+9]=s.y,b[D+k+10]=s.z,b[D+k+11]=W.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new _t(M,w)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function n_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var i_={[Dh]:"LINEAR_TONE_MAPPING",[Nh]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Fh]:"ACES_FILMIC_TONE_MAPPING",[Bh]:"AGX_TONE_MAPPING",[kh]:"NEUTRAL_TONE_MAPPING",[Oh]:"CUSTOM_TONE_MAPPING"};function s_(i,t,e,n,s,r){let a=new un(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ae;h.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let d=new nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new gt(h,d),f=new Ta(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,v=[],M=!1;this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),l!==null&&l.setSize(w,b);for(let y=0;y<v.length;y++){let T=v[y];T.setSize&&T.setSize(w,b)}},this.setEffects=function(w){v=w,M=v.length>0&&v[0].isRenderPass===!0;let b=a.width,y=a.height;v.length>0&&o===null&&(o=new un(b,y,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new un(b,y,{type:An,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&v.some(L=>L.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Ei(b,y),r===!0&&(c.format=Ci,c.type=Ts)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let L=0;L<v.length;L++){let A=v[L];A.setSize&&A.setSize(b,y),T&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,b){if(g||w.toneMapping===li&&v.length===0)return!1;if(_=b,b!==null){let y=b.width,T=b.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=li,!0},this.hasRenderPass=function(){return M},this.end=function(w,b){w.toneMapping=m,g=!0;let y=a,T=o;for(let L=0;L<v.length;L++){let A=v[L];A.enabled!==!1&&(A.render(w,T,y,b),A.needsSwap!==!1&&(y=T,T=T===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,d.defines={},ne.getTransfer(p)===le&&(d.defines.SRGB_TRANSFER="");let L=i_[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(_),w.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Mp=new hn,bp=new Ei(1,1),Sp=new fa(1),wp=new ia,Tp=new Wo,Ep=new da,tp=[],ep=[],np=new Float32Array(16),ip=new Float32Array(9),sp=new Float32Array(4);function yr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=tp[s];if(r===void 0&&(r=new Float32Array(s),tp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lc(i,t){let e=ep[t];e===void 0&&(e=new Int32Array(t),ep[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;sp.set(n),i.uniformMatrix2fv(this.addr,!1,sp),Fe(e,n)}}function h_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;ip.set(n),i.uniformMatrix3fv(this.addr,!1,ip),Fe(e,n)}}function u_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;np.set(n),i.uniformMatrix4fv(this.addr,!1,np),Fe(e,n)}}function d_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function g_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function cc(i){return i.version===0&&(i.compareFunction=Zh,i.needsUpdate=!0),i}function v_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cc(bp):r=Mp,e.setTexture2D(t||r,s)}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tp,s)}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cc(Sp):r=Ep,e.setTextureCube(t||r,s)}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wp,s)}function w_(i){switch(i){case 5126:return r_;case 35664:return a_;case 35665:return o_;case 35666:return l_;case 35674:return c_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return __;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return S_}}function T_(i,t){i.uniform1fv(this.addr,t)}function E_(i,t){let e=yr(t,this.size,2);i.uniform2fv(this.addr,e)}function A_(i,t){let e=yr(t,this.size,3);i.uniform3fv(this.addr,e)}function R_(i,t){let e=yr(t,this.size,4);i.uniform4fv(this.addr,e)}function C_(i,t){let e=yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function P_(i,t){let e=yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I_(i,t){let e=yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function L_(i,t){i.uniform1iv(this.addr,t)}function D_(i,t){i.uniform2iv(this.addr,t)}function N_(i,t){i.uniform3iv(this.addr,t)}function U_(i,t){i.uniform4iv(this.addr,t)}function F_(i,t){i.uniform1uiv(this.addr,t)}function O_(i,t){i.uniform2uiv(this.addr,t)}function B_(i,t){i.uniform3uiv(this.addr,t)}function k_(i,t){i.uniform4uiv(this.addr,t)}function z_(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=cc(bp):a=Mp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function H_(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Tp,r[a])}function G_(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cc(Sp):a=Ep;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function V_(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||wp,r[a])}function W_(i){switch(i){case 5126:return T_;case 35664:return E_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return P_;case 35676:return I_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return B_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return V_}}var hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w_(e.type)}},uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W_(e.type)}},du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},lu=/(\w+)(\])?(\[|\.)?/g;function rp(i,t){i.seq.push(t),i.map[t.id]=t}function X_(i,t,e){let n=i.name,s=n.length;for(lu.lastIndex=0;;){let r=lu.exec(n),a=lu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){rp(e,c===void 0?new hu(o,i,t):new uu(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new du(o),rp(e,d)),e=d}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);X_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ap(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var q_=37297,Y_=0;function $_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var op=new Ht;function Z_(i){ne._getMatrix(op,ne.workingColorSpace,i);let t=`mat3( ${op.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case ta:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$_(i.getShaderSource(t),o)}else return r}function J_(i,t){let e=Z_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K_={[Dh]:"Linear",[Nh]:"Reinhard",[Uh]:"Cineon",[Fh]:"ACESFilmic",[Bh]:"AgX",[kh]:"Neutral",[Oh]:"Custom"};function j_(i,t){let e=K_[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rc=new C;function Q_(){ne.getLuminanceCoefficients(rc);let i=rc.x.toFixed(4),t=rc.y.toFixed(4),e=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ty(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function ey(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ny(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ka(i){return i!==""}function cp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(i){return i.replace(iy,sy)}function sy(i,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fu(e)}var ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function up(i){return i.replace(ry,ay)}function ay(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var oy={[Ra]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function ly(i){return oy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cy={[gr]:"ENVMAP_MODE_REFRACTION"};function hy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uy={[Ca]:"ENVMAP_BLENDING_MULTIPLY",[Cf]:"ENVMAP_BLENDING_MIX",[Pf]:"ENVMAP_BLENDING_ADD"};function dy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uy[i.combine]||"ENVMAP_BLENDING_NONE"}function fy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ly(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hy(e),d=dy(e),u=ty(e),f=ey(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ka).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ka).join(`
`),g.length>0&&(g+=`
`)):(x=[dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),g=[dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?$t.tonemapping_pars_fragment:"",e.toneMapping!==li?j_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,J_("linearToOutputTexel",e.outputColorSpace),Q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),a=fu(a),a=cp(a,e),a=hp(a,e),o=fu(o),o=cp(o,e),o=hp(o,e),a=up(a),o=up(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+a,v=m+g+o,M=ap(s,s.VERTEX_SHADER,_),w=ap(s,s.FRAGMENT_SHADER,v);s.attachShader(p,M),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(M)||"",W=s.getShaderInfoLog(w)||"",D=P.trim(),Y=U.trim(),k=W.trim(),F=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,w);else{let G=lp(s,M,"vertex"),$=lp(s,w,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+G+`
`+$)}else D!==""?It("WebGLProgram: Program Info Log:",D):(Y===""||k==="")&&(q=!1);q&&(A.diagnostics={runnable:F,programLog:D,vertexShader:{log:Y,prefix:x},fragmentShader:{log:k,prefix:g}})}s.deleteShader(M),s.deleteShader(w),y=new _r(s,p),T=ny(s,p)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,q_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var py=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mu(t),e.set(t,n)),n}},mu=class{constructor(t){this.id=py++,this.code=t,this.usedTimes=0}};function my(i){return i===Ki||i===Ua||i===Fa}function gy(i,t,e,n,s,r){let a=new sa,o=new pu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,T,L,A,P,U){let W=A.fog,D=P.geometry,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,F=t.get(y.envMap||Y,k),q=u[y.type],G=n.precision;y.precision!==null&&(G=n.getMaxPrecision(y.precision),G!==y.precision&&It("WebGLProgram.getParameters:",y.precision,"not supported, using",G,"instead."));let $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Q=$!==void 0?$.length:0,mt=0;D.morphAttributes.position!==void 0&&(mt=1),D.morphAttributes.normal!==void 0&&(mt=2),D.morphAttributes.color!==void 0&&(mt=3);let Ct,J,at,wt;if(q){let yt=hi[q];Ct=yt.vertexShader,J=yt.fragmentShader}else{Ct=y.vertexShader,J=y.fragmentShader;let yt=o.getVertexShaderStage(y),he=o.getFragmentShaderStage(y);o.update(y,yt,he),at=yt.id,wt=he.id}let Nt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Wt=P.isInstancedMesh===!0,Ce=P.isBatchedMesh===!0,Bt=!!y.map,ce=!!y.matcap,fe=!!F,Qt=fe&&F.isPMREMTexture===!0,Xe=!!y.aoMap,De=!!y.lightMap,gn=!!y.bumpMap&&y.wireframe===!1,be=!!y.normalMap,ni=!!y.displacementMap,Oe=!!y.emissiveMap,Nn=!!y.metalnessMap,Un=!!y.roughnessMap,Fn=y.anisotropy>0,O=y.clearcoat>0,On=y.diffuseRoughness>0,ye=y.dispersion>0,ve=y.retroreflectivity>0,xt=y.iridescence>0,Ne=y.sheen>0,Ft=y.transmission>0,Gt=Fn&&!!y.anisotropyMap,R=O&&!!y.clearcoatMap,S=O&&!!y.clearcoatNormalMap,H=O&&!!y.clearcoatRoughnessMap,st=On&&!!y.diffuseRoughnessMap,et=xt&&!!y.iridescenceMap,lt=xt&&!!y.iridescenceThicknessMap,ft=Ne&&!!y.sheenColorMap,K=Ne&&!!y.sheenRoughnessMap,j=!!y.specularMap,ht=!!y.specularColorMap,I=!!y.specularIntensityMap,tt=Ft&&!!y.transmissionMap,Z=Ft&&!!y.thicknessMap,ut=!!y.gradientMap,ot=!!y.alphaMap,ct=y.alphaTest>0,Pt=!!y.alphaHash,Yt=!!y.extensions,rt=li;y.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Lt=Qt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,qt={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:Ct,fragmentShader:J,defines:y.defines,customVertexShaderID:at,customFragmentShaderID:wt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:G,batching:Ce,batchingColor:Ce&&P._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&P.instanceColor!==null,instancingMorph:Wt&&P.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Bt,matcap:ce,envMap:fe,envMapMode:fe&&F.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Lt.length-1:null,envMapSize:Qt?Lt[0].width:null,aoMap:Xe,lightMap:De,bumpMap:gn,normalMap:be,displacementMap:ni,emissiveMap:Oe,normalMapObjectSpace:be&&y.normalMapType===Nf,normalMapTangentSpace:be&&y.normalMapType===Oa,packedNormalMap:be&&y.normalMapType===Oa&&my(y.normalMap.format),metalnessMap:Nn,roughnessMap:Un,anisotropy:Fn,anisotropyMap:Gt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:On,diffuseRoughnessMap:st,dispersion:ye,retroreflection:ve,iridescence:xt,iridescenceMap:et,iridescenceThicknessMap:lt,sheen:Ne,sheenColorMap:ft,sheenRoughnessMap:K,specularMap:j,specularColorMap:ht,specularIntensityMap:I,transmission:Ft,transmissionMap:tt,thicknessMap:Z,gradientMap:ut,opaque:y.transparent===!1&&y.blending===mr&&y.alphaToCoverage===!1,alphaMap:ot,alphaTest:ct,alphaHash:Pt,combine:y.combine,mapUv:Bt&&f(y.map.channel),aoMapUv:Xe&&f(y.aoMap.channel),lightMapUv:De&&f(y.lightMap.channel),bumpMapUv:gn&&f(y.bumpMap.channel),normalMapUv:be&&f(y.normalMap.channel),displacementMapUv:ni&&f(y.displacementMap.channel),emissiveMapUv:Oe&&f(y.emissiveMap.channel),metalnessMapUv:Nn&&f(y.metalnessMap.channel),roughnessMapUv:Un&&f(y.roughnessMap.channel),anisotropyMapUv:Gt&&f(y.anisotropyMap.channel),clearcoatMapUv:R&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:ht&&f(y.specularColorMap.channel),specularIntensityMapUv:I&&f(y.specularIntensityMap.channel),transmissionMapUv:tt&&f(y.transmissionMap.channel),thicknessMapUv:Z&&f(y.thicknessMap.channel),alphaMapUv:ot&&f(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(be||Fn),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Bt||ot),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&be===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:mt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Bt&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===le,decodeVideoTextureEmissive:Oe&&y.emissiveMap.isVideoTexture===!0&&ne.getTransfer(y.emissiveMap.colorSpace)===le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ee,flipSided:y.side===dn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Yt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&y.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function x(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)T.push(L),T.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(g(T,y),m(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let T=u[y.type],L;if(T){let A=hi[T];L=Yf.clone(A.uniforms)}else L=y.uniforms;return L}function v(y,T){let L=h.get(T);return L!==void 0?++L.usedTimes:(L=new fy(i,T,y,s),c.push(L),h.set(T,L)),L}function M(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function xy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _y(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function fp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,g,m){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=g,_.group=m),t++,_}function l(u,f,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let v=o(u,f,p,x,g,m);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function c(u,f,p,x,g,m){let _=o(u,f,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||_y),n.length>1&&n.sort(f||fp),s.length>1&&s.sort(f||fp)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function yy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new pp,i.set(n,[a])):s>=r.length?(a=new pp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Ot};break;case"SpotLight":e={position:new C,direction:new C,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function My(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var by=0;function Sy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wy(i){let t=new vy,e=My(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new Dt,a=new Dt;function o(c){let h=0,d=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,_=0,v=0,M=0,w=0,b=0,y=0,T=0,L=0,A=0;c.sort(Sy);for(let U=0,W=c.length;U<W;U++){let D=c[U],Y=D.color,k=D.intensity,F=D.distance,q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ki?q=D.shadow.map.texture:q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=Y.r*k,d+=Y.g*k,u+=Y.b*k;else if(D.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(D.sh.coefficients[G],k);A++}else if(D.isSunLight){let G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,Q=e.get(D);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=q;let mt=$.getViewportCount();for(let Ct=0;Ct<mt;Ct++)n.sunShadowMatrix[x+Ct]=$.getMatrix(Ct),n.sunShadowCascade[x+Ct]=$._cascadeData[Ct];x+=mt,p++}n.sun[f]=G,f++}else if(D.isDirectionalLight){let G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,Q=e.get(D);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=G,g++}else if(D.isSpotLight){let G=t.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(Y).multiplyScalar(k),G.distance=F,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,n.spot[_]=G;let $=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,$.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[_]=$.matrix,D.castShadow){let Q=e.get(D);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=q,y++}_++}else if(D.isRectAreaLight){let G=t.get(D);G.color.copy(Y).multiplyScalar(k),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=G,v++}else if(D.isPointLight){let G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){let $=D.shadow,Q=e.get(D);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,Q.shadowCameraNear=$.camera.near,Q.shadowCameraFar=$.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=D.shadow.matrix,b++}n.point[m]=G,m++}else if(D.isHemisphereLight){let G=t.get(D);G.skyColor.copy(D.color).multiplyScalar(k),G.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[M]=G,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==v||P.hemiLength!==M||P.numSunShadows!==p||P.numDirectionalShadows!==w||P.numPointShadows!==b||P.numSpotShadows!==y||P.numSpotMaps!==T||P.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=v,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-L,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=A,P.sunLength=f,P.directionalLength=g,P.pointLength=m,P.spotLength=_,P.rectAreaLength=v,P.hemiLength=M,P.numSunShadows=p,P.numDirectionalShadows=w,P.numPointShadows=b,P.numSpotShadows=y,P.numSpotMaps=T,P.numLightProbes=A,n.version=by++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let _=0,v=c.length;_<v;_++){let M=c[_];if(M.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function mp(i){let t=new wy(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ty(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new mp(i),t.set(s,[o])):r>=a.length?(o=new mp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ay=`uniform sampler2D shadow_pass;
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
}`,Ry=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Cy=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],gp=new Dt,Ba=new C,cu=new C;function Py(i,t,e){let n=new Wi,s=new _t,r=new _t,a=new ue,o=new il,l=new sl,c={},h=e.maxTextureSize,d={[Zi]:dn,[dn]:Zi,[Ee]:Ee},u=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Ey,fragmentShader:Ay}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ae;p.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new gt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ra;let m=this.type;this.render=function(b,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===hf&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ra);let L=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(bs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let W=m!==this.type;W&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(Y=>Y.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,Y=b.length;D<Y;D++){let k=b[D],F=k.shadow;if(F===void 0){It("WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let q=F.getFrameExtents();s.multiply(q),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,F.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||W===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===pr){if(k.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new un(s.x,s.y,{format:Ki,type:An,minFilter:He,magFilter:He,generateMipmaps:!1}),F.map.texture.name=k.name+".shadowMap",F.map.depthTexture=new Ei(s.x,s.y,En),F.map.depthTexture.name=k.name+".shadowMapDepth",F.map.depthTexture.format=Ti,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=se,F.map.depthTexture.magFilter=se}else k.isPointLight?(F.map=new za(s.x),F.map.depthTexture=new fa(s.x,Qn)):(F.map=new un(s.x,s.y),F.map.depthTexture=new Ei(s.x,s.y,Qn)),F.map.depthTexture.name=k.name+".shadowMap",F.map.depthTexture.format=Ti,this.type===Ra?(F.map.depthTexture.compareFunction=G?$h:Yh,F.map.depthTexture.minFilter=He,F.map.depthTexture.magFilter=He):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=se,F.map.depthTexture.magFilter=se);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let $=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();k.isPointLight!==!0&&F.updateMatrices(k,T);let Q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:T.layers;for(let mt=0;mt<$;mt++){let Ct=F.getCamera(mt);if(k.isPointLight){let J=F.camera,at=F.matrix,wt=k.distance||J.far;wt!==J.far&&(J.far=wt,J.updateProjectionMatrix()),Ba.setFromMatrixPosition(k.matrixWorld),J.position.copy(Ba),cu.copy(J.position),cu.add(Ry[mt]),J.up.copy(Cy[mt]),J.lookAt(cu),J.updateMatrixWorld(),at.makeTranslation(-Ba.x,-Ba.y,-Ba.z),gp.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F._frustum.setFromProjectionMatrix(gp,J.coordinateSystem,J.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,mt),i.clear();else{mt===0&&(i.setRenderTarget(F.map),i.clear());let J=F.getViewport(mt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(a)}n=F.getFrustum(mt),M(y,T,Ct,k,Q,this.type)}F.isPointLightShadow!==!0&&this.type===pr&&_(F,T),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(L,A,P)};function _(b,y){let T=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new un(s.x,s.y,{format:Ki,type:An}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,T,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,T,f,x,null)}function v(b,y,T,L){let A=null,P=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)A=P;else if(A=T.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=A.uuid,W=y.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let Y=D[W];Y===void 0&&(Y=A.clone(),D[W]=Y,y.addEventListener("dispose",w)),A=Y}if(A.visible=y.visible,A.wireframe=y.wireframe,L===pr?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:d[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=T}return A}function M(b,y,T,L,A,P){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===pr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let D=t.update(b),Y=b.material;if(Array.isArray(Y)){let k=D.groups;for(let F=0,q=k.length;F<q;F++){let G=k[F],$=Y[G.materialIndex];if($&&$.visible){let Q=v(b,$,L,P);b.onBeforeShadow(i,b,y,T,D,Q,G),i.renderBufferDirect(T,null,D,Q,b,G),b.onAfterShadow(i,b,y,T,D,Q,G)}}}else if(Y.visible){let k=v(b,Y,L,P);b.onBeforeShadow(i,b,y,T,D,k,null),i.renderBufferDirect(T,null,D,k,b,null),b.onAfterShadow(i,b,y,T,D,k,null)}}let W=b.children;for(let D=0,Y=W.length;D<Y;D++)M(W[D],y,T,L,A,P)}function w(b){b.target.removeEventListener("dispose",w);for(let T in c){let L=c[T],A=b.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function Iy(i,t){function e(){let I=!1,tt=new ue,Z=null,ut=new ue(0,0,0,0);return{setMask:function(ot){Z!==ot&&!I&&(i.colorMask(ot,ot,ot,ot),Z=ot)},setLocked:function(ot){I=ot},setClear:function(ot,ct,Pt,Yt,rt){rt===!0&&(ot*=Yt,ct*=Yt,Pt*=Yt),tt.set(ot,ct,Pt,Yt),ut.equals(tt)===!1&&(i.clearColor(ot,ct,Pt,Yt),ut.copy(tt))},reset:function(){I=!1,Z=null,ut.set(-1,0,0,0)}}}function n(){let I=!1,tt=!1,Z=null,ut=null,ot=null;return{setReversed:function(ct){if(tt!==ct){let Pt=t.get("EXT_clip_control");ct?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),tt=ct;let Yt=ot;ot=null,this.setClear(Yt)}},getReversed:function(){return tt},setTest:function(ct){ct?Mt(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(ct){Z!==ct&&!I&&(i.depthMask(ct),Z=ct)},setFunc:function(ct){if(tt&&(ct=Wf[ct]),ut!==ct){switch(ct){case Do:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Fo:i.depthFunc(i.EQUAL);break;case Oo:i.depthFunc(i.GEQUAL);break;case Bo:i.depthFunc(i.GREATER);break;case ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=ct}},setLocked:function(ct){I=ct},setClear:function(ct){ot!==ct&&(ot=ct,tt&&(ct=1-ct),i.clearDepth(ct))},reset:function(){I=!1,Z=null,ut=null,ot=null,tt=!1}}}function s(){let I=!1,tt=null,Z=null,ut=null,ot=null,ct=null,Pt=null,Yt=null,rt=null;return{setTest:function(Lt){I||(Lt?Mt(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Lt){tt!==Lt&&!I&&(i.stencilMask(Lt),tt=Lt)},setFunc:function(Lt,qt,yt){(Z!==Lt||ut!==qt||ot!==yt)&&(i.stencilFunc(Lt,qt,yt),Z=Lt,ut=qt,ot=yt)},setOp:function(Lt,qt,yt){(ct!==Lt||Pt!==qt||Yt!==yt)&&(i.stencilOp(Lt,qt,yt),ct=Lt,Pt=qt,Yt=yt)},setLocked:function(Lt){I=Lt},setClear:function(Lt){rt!==Lt&&(i.clearStencil(Lt),rt=Lt)},reset:function(){I=!1,tt=null,Z=null,ut=null,ot=null,ct=null,Pt=null,Yt=null,rt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,v=null,M=null,w=null,b=null,y=null,T=new Ot(0,0,0),L=0,A=!1,P=null,U=null,W=null,D=null,Y=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=q>=2);let $=null,Q={},mt=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),J=new ue().fromArray(mt),at=new ue().fromArray(Ct);function wt(I,tt,Z,ut){let ot=new Uint8Array(4),ct=i.createTexture();i.bindTexture(I,ct),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<Z;Pt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(tt+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return ct}let Nt={};Nt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(ir),gn(!1),be(Rh),Mt(i.CULL_FACE),Xe(bs);function Mt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Wt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ce(I,tt){return u[I]!==tt?(i.bindFramebuffer(I,tt),u[I]=tt,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=tt),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Bt(I,tt){let Z=p,ut=!1;if(I){Z=f.get(tt),Z===void 0&&(Z=[],f.set(tt,Z));let ot=I.textures;if(Z.length!==ot.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Pt=ot.length;ct<Pt;ct++)Z[ct]=i.COLOR_ATTACHMENT0+ct;Z.length=ot.length,ut=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ut=!0);ut&&i.drawBuffers(Z)}function ce(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let fe={[Ss]:i.FUNC_ADD,[df]:i.FUNC_SUBTRACT,[ff]:i.FUNC_REVERSE_SUBTRACT};fe[pf]=i.MIN,fe[mf]=i.MAX;let Qt={[gf]:i.ZERO,[xf]:i.ONE,[_f]:i.SRC_COLOR,[Ih]:i.SRC_ALPHA,[wf]:i.SRC_ALPHA_SATURATE,[bf]:i.DST_COLOR,[vf]:i.DST_ALPHA,[yf]:i.ONE_MINUS_SRC_COLOR,[Lh]:i.ONE_MINUS_SRC_ALPHA,[Sf]:i.ONE_MINUS_DST_COLOR,[Mf]:i.ONE_MINUS_DST_ALPHA,[Tf]:i.CONSTANT_COLOR,[Ef]:i.ONE_MINUS_CONSTANT_COLOR,[Af]:i.CONSTANT_ALPHA,[Rf]:i.ONE_MINUS_CONSTANT_ALPHA};function Xe(I,tt,Z,ut,ot,ct,Pt,Yt,rt,Lt){if(I===bs){g===!0&&(Wt(i.BLEND),g=!1);return}if(g===!1&&(Mt(i.BLEND),g=!0),I!==uf){if(I!==m||Lt!==A){if((_!==Ss||w!==Ss)&&(i.blendEquation(i.FUNC_ADD),_=Ss,w=Ss),Lt)switch(I){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.ONE,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",I);break}else switch(I){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ch:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",I);break}v=null,M=null,b=null,y=null,T.set(0,0,0),L=0,m=I,A=Lt}return}ot=ot||tt,ct=ct||Z,Pt=Pt||ut,(tt!==_||ot!==w)&&(i.blendEquationSeparate(fe[tt],fe[ot]),_=tt,w=ot),(Z!==v||ut!==M||ct!==b||Pt!==y)&&(i.blendFuncSeparate(Qt[Z],Qt[ut],Qt[ct],Qt[Pt]),v=Z,M=ut,b=ct,y=Pt),(Yt.equals(T)===!1||rt!==L)&&(i.blendColor(Yt.r,Yt.g,Yt.b,rt),T.copy(Yt),L=rt),m=I,A=!1}function De(I,tt){I.side===Ee?Wt(i.CULL_FACE):Mt(i.CULL_FACE);let Z=I.side===dn;tt&&(Z=!Z),gn(Z),I.blending===mr&&I.transparent===!1?Xe(bs):Xe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ut=I.stencilWrite;o.setTest(ut),ut&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Oe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function gn(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function be(I){I!==lf?(Mt(i.CULL_FACE),I!==U&&(I===Rh?i.cullFace(i.BACK):I===cf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),U=I}function ni(I){I!==W&&(F&&i.lineWidth(I),W=I)}function Oe(I,tt,Z){I?(Mt(i.POLYGON_OFFSET_FILL),(D!==tt||Y!==Z)&&(D=tt,Y=Z,a.getReversed()&&(tt=-tt,Z=-Z),i.polygonOffset(tt,Z))):Wt(i.POLYGON_OFFSET_FILL)}function Nn(I){I?Mt(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function Un(I){I===void 0&&(I=i.TEXTURE0+k-1),$!==I&&(i.activeTexture(I),$=I)}function Fn(I,tt,Z){Z===void 0&&($===null?Z=i.TEXTURE0+k-1:Z=$);let ut=Q[Z];ut===void 0&&(ut={type:void 0,texture:void 0},Q[Z]=ut),(ut.type!==I||ut.texture!==tt)&&($!==Z&&(i.activeTexture(Z),$=Z),i.bindTexture(I,tt||Nt[I]),ut.type=I,ut.texture=tt)}function O(){let I=Q[$];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function On(){try{i.compressedTexImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function ve(){try{i.texSubImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function xt(){try{i.texSubImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function Gt(){try{i.texStorage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function R(){try{i.texStorage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function S(){try{i.texImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function H(){try{i.texImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function st(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function et(I,tt){d[I]!==tt&&(i.pixelStorei(I,tt),d[I]=tt)}function lt(I){J.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function ft(I){at.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),at.copy(I))}function K(I,tt){let Z=c.get(tt);Z===void 0&&(Z=new WeakMap,c.set(tt,Z));let ut=Z.get(I);ut===void 0&&(ut=i.getUniformBlockIndex(tt,I.name),i.uniformBlockBinding(tt,ut,ut),Z.set(I,ut))}function j(I,tt,Z){let ot=c.get(tt).get(I);l[ot]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,ot,Z),l[ot]=Z)}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,Q={},u={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,v=null,M=null,w=null,b=null,y=null,T=new Ot(0,0,0),L=0,A=!1,P=null,U=null,W=null,D=null,Y=null,J.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Wt,bindFramebuffer:Ce,drawBuffers:Bt,useProgram:ce,setBlending:Xe,setMaterial:De,setFlipSided:gn,setCullFace:be,setLineWidth:ni,setPolygonOffset:Oe,setScissorTest:Nn,activeTexture:Un,bindTexture:Fn,unbindTexture:O,compressedTexImage2D:On,compressedTexImage3D:ye,texImage2D:S,texImage3D:H,pixelStorei:et,getParameter:st,updateUBOMapping:K,uniformBlockBinding:j,texStorage2D:Gt,texStorage3D:R,texSubImage2D:ve,texSubImage3D:xt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Ft,scissor:lt,viewport:ft,reset:ht}}function Ly(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return g?new OffscreenCanvas(R,S):ea("canvas")}function _(R,S,H){let st=1,et=Gt(R);if((et.width>H||et.height>H)&&(st=H/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let lt=Math.floor(st*et.width),ft=Math.floor(st*et.height);u===void 0&&(u=m(lt,ft));let K=S?m(lt,ft):u;return K.width=lt,K.height=ft,K.getContext("2d").drawImage(R,0,0,lt,ft),It("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+lt+"x"+ft+")."),K}else return"data"in R&&It("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function v(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,S,H,st,et,lt=!1){if(R!==null){if(i[R]!==void 0)return i[R];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ft;st&&(ft=t.get("EXT_texture_norm16"),ft||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8),H===i.UNSIGNED_SHORT&&ft&&(K=ft.R16_EXT),H===i.SHORT&&ft&&(K=ft.R16_SNORM_EXT)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),S===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8),H===i.UNSIGNED_SHORT&&ft&&(K=ft.RG16_EXT),H===i.SHORT&&ft&&(K=ft.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),S===i.RGB&&(H===i.UNSIGNED_SHORT&&ft&&(K=ft.RGB16_EXT),H===i.SHORT&&ft&&(K=ft.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),S===i.RGBA){let j=lt?ta:ne.getTransfer(et);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=j===le?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ft&&(K=ft.RGBA16_EXT),H===i.SHORT&&ft&&(K=ft.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(R,S){let H;return R?S===null||S===Qn||S===Ts?H=i.DEPTH24_STENCIL8:S===En?H=i.DEPTH32F_STENCIL8:S===xr&&(H=i.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qn||S===Ts?H=i.DEPTH_COMPONENT24:S===En?H=i.DEPTH_COMPONENT32F:S===xr&&(H=i.DEPTH_COMPONENT16),H}function T(R,S){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==se&&R.minFilter!==He?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function L(R){let S=new WeakRef(R);n.get(R).__ref=S,p.add(S),x.register(R,S,S)}function A(R){let S=n.get(R).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function P(R){W(R.target)}function U(R){D(R.target)}function W(R){R.removeEventListener("dispose",P),A(R),k(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function D(R){R.removeEventListener("dispose",U),A(R),q(R)}function Y(){for(let R of p){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):W(S))}p.clear(),d.clear()}function k(R){let S=n.get(R);if(S.__webglInit===void 0)return;let H=R.source,st=f.get(H);if(st){let et=st[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&F(R),Object.keys(st).length===0&&f.delete(H)}n.remove(R)}function F(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let H=R.source,st=f.get(H);delete st[S.__cacheKey],a.memory.textures--}function q(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&W(H),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let lt=0;lt<S.__webglFramebuffer[et].length;lt++)i.deleteFramebuffer(S.__webglFramebuffer[et][lt]);else i.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)i.deleteFramebuffer(S.__webglFramebuffer[et]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let st=R.textures;for(let et=0,lt=st.length;et<lt;et++){let ft=n.get(st[et]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(st[et])}n.remove(R)}let G=0;function $(){G=0}function Q(){return G}function mt(R){G=R}function Ct(){let R=G;return R>=s.maxTextures&&It("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,R}function J(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function at(R,S){let H=n.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let st=R.image;if(st===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{De(H,R,S);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function wt(R,S){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){De(H,R,S);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function Nt(R,S){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){De(H,R,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function Mt(R,S){let H=n.get(R);if(R.version>0&&H.__version!==R.version){gn(H,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let Wt={[Jn]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},Ce={[se]:i.NEAREST,[Lf]:i.NEAREST_MIPMAP_NEAREST,[Pa]:i.NEAREST_MIPMAP_LINEAR,[He]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},Bt={[Ff]:i.NEVER,[Zh]:i.ALWAYS,[Of]:i.LESS,[Yh]:i.LEQUAL,[Bf]:i.EQUAL,[$h]:i.GEQUAL,[kf]:i.GREATER,[zf]:i.NOTEQUAL};function ce(R,S){if(S.type===En&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===He||S.magFilter===_l||S.magFilter===Pa||S.magFilter===Vn||S.minFilter===He||S.minFilter===_l||S.minFilter===Pa||S.minFilter===Vn)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Wt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Wt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Wt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ce[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ce[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Bt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===se||S.minFilter!==Pa&&S.minFilter!==Vn||S.type===En&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function fe(R,S){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",P),L(S));let st=S.source,et=f.get(st);et===void 0&&(et={},f.set(st,et));let lt=J(S);if(lt!==R.__cacheKey){et[lt]===void 0&&(et[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[lt].usedTimes++;let ft=et[R.__cacheKey];ft!==void 0&&(et[R.__cacheKey].usedTimes--,ft.usedTimes===0&&F(S)),R.__cacheKey=lt,R.__webglTexture=et[lt].texture}return H}function Qt(R,S,H){return Math.floor(Math.floor(R/H)/S)}function Xe(R,S,H,st){let lt=R.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,H,st,S.data);else{lt.sort((I,tt)=>I.start-tt.start);let ft=0;for(let I=1;I<lt.length;I++){let tt=lt[ft],Z=lt[I],ut=tt.start+tt.count,ot=Qt(Z.start,S.width,4),ct=Qt(tt.start,S.width,4);Z.start<=ut+1&&ot===ct&&Qt(Z.start+Z.count-1,S.width,4)===ot?tt.count=Math.max(tt.count,Z.start+Z.count-tt.start):(++ft,lt[ft]=Z)}lt.length=ft+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let I=0,tt=lt.length;I<tt;I++){let Z=lt[I],ut=Math.floor(Z.start/4),ot=Math.ceil(Z.count/4),ct=ut%S.width,Pt=Math.floor(ut/S.width),Yt=ot,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,ct,Pt,Yt,rt,H,st,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function De(R,S,H){let st=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=i.TEXTURE_3D);let et=fe(R,S),lt=S.source;e.bindTexture(st,R.__webglTexture,i.TEXTURE0+H);let ft=n.get(lt);if(lt.version!==ft.__version||et===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let rt=ne.getPrimaries(ne.workingColorSpace),Lt=S.colorSpace===Pi?null:ne.getPrimaries(S.colorSpace),qt=S.colorSpace===Pi||rt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let j=_(S.image,!1,s.maxTextureSize);j=Ft(S,j);let ht=r.convert(S.format,S.colorSpace),I=r.convert(S.type),tt=b(S.internalFormat,ht,I,S.normalized,S.colorSpace,S.isVideoTexture);ce(st,S);let Z,ut=S.mipmaps,ot=S.isVideoTexture!==!0,ct=ft.__version===void 0||et===!0,Pt=lt.dataReady,Yt=T(S,j);if(S.isDepthTexture)tt=y(S.format===Ci,S.type),ct&&(ot?e.texStorage2D(i.TEXTURE_2D,1,tt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,ht,I,null));else if(S.isDataTexture)if(ut.length>0){ot&&ct&&e.texStorage2D(i.TEXTURE_2D,Yt,tt,ut[0].width,ut[0].height);for(let rt=0,Lt=ut.length;rt<Lt;rt++)Z=ut[rt],ot?Pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,ht,I,Z.data):e.texImage2D(i.TEXTURE_2D,rt,tt,Z.width,Z.height,0,ht,I,Z.data);S.generateMipmaps=!1}else ot?(ct&&e.texStorage2D(i.TEXTURE_2D,Yt,tt,j.width,j.height),Pt&&Xe(S,j,ht,I)):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,ht,I,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ot&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,tt,ut[0].width,ut[0].height,j.depth);for(let rt=0,Lt=ut.length;rt<Lt;rt++)if(Z=ut[rt],S.format!==Ge)if(ht!==null)if(ot){if(Pt)if(S.layerUpdates.size>0){let qt=ou(Z.width,Z.height,S.format,S.type);for(let yt of S.layerUpdates){let he=Z.data.subarray(yt*qt/Z.data.BYTES_PER_ELEMENT,(yt+1)*qt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,yt,Z.width,Z.height,1,ht,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,j.depth,ht,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,tt,Z.width,Z.height,j.depth,0,Z.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,j.depth,ht,I,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,tt,Z.width,Z.height,j.depth,0,ht,I,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ot&&ct&&e.texStorage2D(i.TEXTURE_2D,Yt,tt,ut[0].width,ut[0].height);for(let rt=0,Lt=ut.length;rt<Lt;rt++)Z=ut[rt],S.format!==Ge?ht!==null?ot?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,tt,Z.width,Z.height,0,Z.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,ht,I,Z.data):e.texImage2D(i.TEXTURE_2D,rt,tt,Z.width,Z.height,0,ht,I,Z.data)}else if(S.isDataArrayTexture)if(ot){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,tt,j.width,j.height,j.depth),Pt)if(S.layerUpdates.size>0){let rt=ou(j.width,j.height,S.format,S.type);for(let Lt of S.layerUpdates){let qt=j.data.subarray(Lt*rt/j.data.BYTES_PER_ELEMENT,(Lt+1)*rt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Lt,j.width,j.height,1,ht,I,qt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ht,I,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,j.width,j.height,j.depth,0,ht,I,j.data);else if(S.isData3DTexture)ot?(ct&&e.texStorage3D(i.TEXTURE_3D,Yt,tt,j.width,j.height,j.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ht,I,j.data)):e.texImage3D(i.TEXTURE_3D,0,tt,j.width,j.height,j.depth,0,ht,I,j.data);else if(S.isFramebufferTexture){if(ct)if(ot)e.texStorage2D(i.TEXTURE_2D,Yt,tt,j.width,j.height);else{let rt=j.width,Lt=j.height;for(let qt=0;qt<Yt;qt++)e.texImage2D(i.TEXTURE_2D,qt,tt,rt,Lt,0,ht,I,null),rt>>=1,Lt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let rt=i.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),j.parentNode!==rt){rt.appendChild(j),d.add(S),rt.onpaint=Lt=>{let qt=Lt.changedElements;for(let yt of d)qt.includes(yt.image)&&(yt.needsUpdate=!0)},rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let qt=i.RGBA,yt=i.RGBA,he=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qt,yt,he,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ot&&ct){let rt=Gt(ut[0]);e.texStorage2D(i.TEXTURE_2D,Yt,tt,rt.width,rt.height)}for(let rt=0,Lt=ut.length;rt<Lt;rt++)Z=ut[rt],ot?Pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ht,I,Z):e.texImage2D(i.TEXTURE_2D,rt,tt,ht,I,Z);S.generateMipmaps=!1}else if(ot){if(ct){let rt=Gt(j);e.texStorage2D(i.TEXTURE_2D,Yt,tt,rt.width,rt.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,I,j)}else e.texImage2D(i.TEXTURE_2D,0,tt,ht,I,j);v(S)&&S.mipmapsAutoUpdate===!0&&M(st),ft.__version=lt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function gn(R,S,H){if(S.image.length!==6)return;let st=fe(R,S),et=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let lt=n.get(et);if(et.version!==lt.__version||st===!0){e.activeTexture(i.TEXTURE0+H);let ft=ne.getPrimaries(ne.workingColorSpace),K=S.colorSpace===Pi?null:ne.getPrimaries(S.colorSpace),j=S.colorSpace===Pi||ft===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ht=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,tt=[];for(let yt=0;yt<6;yt++)!ht&&!I?tt[yt]=_(S.image[yt],!0,s.maxCubemapSize):tt[yt]=I?S.image[yt].image:S.image[yt],tt[yt]=Ft(S,tt[yt]);let Z=tt[0],ut=r.convert(S.format,S.colorSpace),ot=r.convert(S.type),ct=b(S.internalFormat,ut,ot,S.normalized,S.colorSpace),Pt=S.isVideoTexture!==!0,Yt=lt.__version===void 0||st===!0,rt=et.dataReady,Lt=T(S,Z);ce(i.TEXTURE_CUBE_MAP,S);let qt;if(S.isDepthTexture){if(ct=y(S.format===Ci,S.type),Yt)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,Z.width,Z.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ct,Z.width,Z.height,0,ut,ot,null)}else if(ht){Pt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,ct,Z.width,Z.height);for(let yt=0;yt<6;yt++){qt=tt[yt].mipmaps;for(let he=0;he<qt.length;he++){let Be=qt[he];S.format!==Ge?ut!==null?Pt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,he,0,0,Be.width,Be.height,ut,Be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,he,ct,Be.width,Be.height,0,Be.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,he,0,0,Be.width,Be.height,ut,ot,Be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,he,ct,Be.width,Be.height,0,ut,ot,Be.data)}}}else{if(qt=S.mipmaps,Pt&&Yt){qt.length>0&&Lt++;let yt=Gt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,ct,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(I){Pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,tt[yt].width,tt[yt].height,ut,ot,tt[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ct,tt[yt].width,tt[yt].height,0,ut,ot,tt[yt].data);for(let he=0;he<qt.length;he++){let Ui=qt[he].image[yt].image;Pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,he+1,0,0,Ui.width,Ui.height,ut,ot,Ui.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,he+1,ct,Ui.width,Ui.height,0,ut,ot,Ui.data)}}else{Pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ut,ot,tt[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ct,ut,ot,tt[yt]);for(let he=0;he<qt.length;he++){let Be=qt[he];Pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,he+1,0,0,ut,ot,Be.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,he+1,ct,ut,ot,Be.image[yt])}}}v(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),lt.__version=et.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function be(R,S,H,st,et,lt){let ft=r.convert(H.format,H.colorSpace),K=r.convert(H.type),j=b(H.internalFormat,ft,K,H.normalized,H.colorSpace),ht=n.get(S),I=n.get(H);if(I.__renderTarget=S,!ht.__hasExternalTextures){let tt=Math.max(1,S.width>>lt),Z=Math.max(1,S.height>>lt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,lt,j,tt,Z,S.depth,0,ft,K,null):e.texImage2D(et,lt,j,tt,Z,0,ft,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,et,I.__webglTexture,0,ve(S)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,et,I.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ni(R,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let st=S.depthTexture,et=st&&st.isDepthTexture?st.type:null,lt=y(S.stencilBuffer,et),ft=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(S),lt,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(S),lt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,lt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,R)}else{let st=S.textures;for(let et=0;et<st.length;et++){let lt=st[et],ft=r.convert(lt.format,lt.colorSpace),K=r.convert(lt.type),j=b(lt.internalFormat,ft,K,lt.normalized,lt.colorSpace);xt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(S),j,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(S),j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(R,S,H){let st=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(S.depthTexture);et.__renderTarget=S;let lt=st?S.depthTexture.image[0]:S.depthTexture.image;(!et.__webglTexture||lt.width!==S.width||lt.height!==S.height)&&(lt.width=S.width,lt.height=S.height,S.depthTexture.needsUpdate=!0),st?Mt(S.depthTexture,0):at(S.depthTexture,0);let ft=et.__webglTexture,K=ve(S),j=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ht=S.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ti)xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,j,ft,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ht,j,ft,0);else if(S.depthTexture.format===Ci)xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,j,ft,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ht,j,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nn(R){let S=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let st=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=st}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let st=0;st<6;st++)Oe(S.__webglFramebuffer[st],R,st);else R.texture.mipmaps.length>0?Oe(S.__webglFramebuffer[0],R,0):Oe(S.__webglFramebuffer,R,0);else if(H){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=i.createRenderbuffer(),ni(S.__webglDepthbuffer[st],R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,lt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ni(S.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Un(R,S,H){let st=n.get(R);S!==void 0&&be(st.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Nn(R)}function Fn(R){let S=R.texture,H=n.get(R),st=n.get(S);R.addEventListener("dispose",U),L(R);let et=R.textures,lt=R.isWebGLCubeRenderTarget===!0,ft=et.length>1;if(ft||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=S.version,a.memory.textures++),lt){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let j=0;j<S.mipmaps.length;j++)H.__webglFramebuffer[K][j]=i.createFramebuffer()}else H.__webglFramebuffer[K]=i.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)H.__webglFramebuffer[K]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ft)for(let K=0,j=et.length;K<j;K++){let ht=n.get(et[K]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&xt(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<et.length;K++){let j=et[K];H.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let ht=r.convert(j.format,j.colorSpace),I=r.convert(j.type),tt=b(j.internalFormat,ht,I,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),Z=ve(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,H.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ni(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),ce(i.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)be(H.__webglFramebuffer[K][j],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else be(H.__webglFramebuffer[K],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);v(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let K=0,j=et.length;K<j;K++){let ht=et[K],I=n.get(ht),tt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,I.__webglTexture),ce(tt,ht),be(H.__webglFramebuffer,R,ht,i.COLOR_ATTACHMENT0+K,tt,0),v(ht)&&M(tt)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,st.__webglTexture),ce(K,S),S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)be(H.__webglFramebuffer[j],R,S,i.COLOR_ATTACHMENT0,K,j);else be(H.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,K,0);v(S)?M(K):S.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Nn(R)}function O(R){let S=R.textures;for(let H=0,st=S.length;H<st;H++){let et=S[H];if(v(et)&&et.mipmapsAutoUpdate===!0){let lt=w(R),ft=n.get(et).__webglTexture;e.bindTexture(lt,ft),M(lt),e.unbindTexture()}}}let On=[];function ye(R){if(R.samples>0){if(xt(R)===!1){let S=R.textures,H=R.width,st=R.height,et=i.COLOR_BUFFER_BIT,lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(R),K=S.length>1;if(K)for(let ht=0;ht<S.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<S.length;ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let I=n.get(S[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,H,st,0,0,H,st,et,i.NEAREST),l===!0&&(On.length=0,On.push(i.COLOR_ATTACHMENT0+ht),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&On.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,On))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ht=0;ht<S.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let I=n.get(S[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ve(R){return Math.min(s.maxSamples,R.samples)}function xt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ne(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ft(R,S){let H=R.colorSpace,st=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Qr&&H!==Pi&&(ne.getTransfer(H)===le?(st!==Ge||et!==_n)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",H)),S}function Gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=$,this.getTextureUnits=Q,this.setTextureUnits=mt,this.setTexture2D=at,this.setTexture2DArray=wt,this.setTexture3D=Nt,this.setTextureCube=Mt,this.rebindTextures=Un,this.setupRenderTarget=Fn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Nn,this.setupFrameBufferTexture=be,this.useMultisampledRTT=xt,this.dispose=Y}function Dy(i,t){function e(n,s=Pi){let r,a=ne.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===Xh)return i.ALPHA;if(n===qh)return i.RGB;if(n===Ge)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===Tl)return i.RGBA_INTEGER;if(n===Ia||n===La||n===Da||n===Na)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ua||n===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Il)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ua)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===Kl||n===jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===tc||n===Fa||n===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uy=`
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

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Gn({vertexShader:Ny,fragmentShader:Uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gt(new Re(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new gu,m={},_=e.getContextAttributes(),v=null,M=null,w=[],b=[],y=new _t,T=null,L=null,A=new en;A.viewport=new ue;let P=new en;P.viewport=new ue;let U=[A,P],W=new ml,D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let at=w[J];return at===void 0&&(at=new lr,w[J]=at),at.getTargetRaySpace()},this.getControllerGrip=function(J){let at=w[J];return at===void 0&&(at=new lr,w[J]=at),at.getGripSpace()},this.getHand=function(J){let at=w[J];return at===void 0&&(at=new lr,w[J]=at),at.getHandSpace()};function k(J){let at=b.indexOf(J.inputSource);if(at===-1)return;let wt=w[at];wt!==void 0&&(wt.update(J.inputSource,J.frame,c||a),wt.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",q);for(let J=0;J<w.length;J++){let at=b[J];at!==null&&(b[J]=null,w[J].disconnect(at))}D=null,Y=null,g.reset();for(let J in m)delete m[J];if(t.setRenderTarget(v),f=null,u=null,d=null,s=null,M=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",F),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Nt=null,Mt=null;_.depth&&(Mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?Ci:Ti,Nt=_.stencil?Ts:Qn);let Wt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new un(u.textureWidth,u.textureHeight,{format:Ge,type:_n,depthTexture:new Ei(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new un(f.framebufferWidth,f.framebufferHeight,{format:Ge,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(J){for(let at=0;at<J.removed.length;at++){let wt=J.removed[at],Nt=b.indexOf(wt);Nt>=0&&(b[Nt]=null,w[Nt].disconnect(wt))}for(let at=0;at<J.added.length;at++){let wt=J.added[at],Nt=b.indexOf(wt);if(Nt===-1){for(let Wt=0;Wt<w.length;Wt++)if(Wt>=b.length){b.push(wt),Nt=Wt;break}else if(b[Wt]===null){b[Wt]=wt,Nt=Wt;break}if(Nt===-1)break}let Mt=w[Nt];Mt&&Mt.connect(wt)}}function G(J,at){at===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(at.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let at=J.near,wt=J.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),W.near=P.near=A.near=at,W.far=P.far=A.far=wt,(D!==W.near||Y!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),D=W.near,Y=W.far),W.layers.mask=J.layers.mask|6,A.layers.mask=W.layers.mask&-5,P.layers.mask=W.layers.mask&-3;let Nt=J.parent,Mt=W.cameras;G(W,Nt);for(let Wt=0;Wt<Mt.length;Wt++)G(Mt[Wt],Nt);W.projectionMatrix.copy(A.projectionMatrix),W.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),$(J,W,Nt)};function $(J,at,wt){wt===null?J.matrix.copy(at.matrixWorld):(J.matrix.copy(wt.matrixWorld),J.matrix.invert(),J.matrix.multiply(at.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(at.projectionMatrix),J.projectionMatrixInverse.copy(at.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ar*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(J){return m[J]};let Q=null;function mt(J,at){if(h=at.getViewerPose(c||a),p=at,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Nt=!1;wt.length!==W.cameras.length&&(W.cameras.length=0,Nt=!0);for(let Bt=0;Bt<wt.length;Bt++){let ce=wt[Bt],fe=null;if(f!==null)fe=f.getViewport(ce);else{let Xe=d.getViewSubImage(u,ce);fe=Xe.viewport,Bt===0&&(t.setRenderTargetTextures(M,Xe.colorTexture,Xe.depthStencilTexture),t.setRenderTarget(M))}let Qt=U[Bt];Qt===void 0&&(Qt=new en,Qt.layers.enable(Bt),Qt.viewport=new ue,U[Bt]=Qt),Qt.matrix.fromArray(ce.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(ce.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(fe.x,fe.y,fe.width,fe.height),Bt===0&&(W.matrix.copy(Qt.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Nt===!0&&W.cameras.push(Qt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Bt=d.getDepthInformation(wt[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(Bt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Bt=0;Bt<wt.length;Bt++){let ce=wt[Bt].camera;if(ce){let fe=m[ce];fe||(fe=new pa,m[ce]=fe);let Qt=d.getCameraImage(ce);fe.sourceTexture=Qt}}}}for(let wt=0;wt<w.length;wt++){let Nt=b[wt],Mt=w[wt];Nt!==null&&Mt!==void 0&&Mt.update(Nt,at,c||a)}Q&&Q(J,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),p=null}let Ct=new xp;Ct.setAnimationLoop(mt),this.setAnimationLoop=function(J){Q=J},this.dispose=function(){}}},Fy=new Dt,Ap=new Ht;Ap.set(-1,0,0,0,1,0,0,0,1);function Oy(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,su(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,v,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===dn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===dn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),v=_.envMap,M=_.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ap),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function By(i,t,e,n){let s={},r={};function a(_,v){let M=v.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,v){let M=s[_.id];M===void 0&&(p(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",g));let w=v.program;n.updateUBOMapping(_,w);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let v=i.createBuffer(),M=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(_){let v=s[_.id],M=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,y=M.length;b<y;b++){let T=M[b];if(Array.isArray(T))for(let L=0,A=T.length;L<A;L++)h(T[L],b,L,w);else h(T,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,v,M,w){if(u(_,v,M,w)===!0){let b=_.__offset,y=_.value;if(Array.isArray(y)){let T=0;for(let L=0;L<y.length;L++){let A=y[L],P=x(A,!0);d(A,_.__data,T),T+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function d(_,v,M){typeof _=="number"||typeof _=="boolean"?v[M]=_:_.isMatrix3?(v[M]=_.elements[0],v[M+1]=_.elements[1],v[M+2]=_.elements[2],v[M+3]=0,v[M+4]=_.elements[3],v[M+5]=_.elements[4],v[M+6]=_.elements[5],v[M+7]=0,v[M+8]=_.elements[6],v[M+9]=_.elements[7],v[M+10]=_.elements[8],v[M+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-M),M):_.toArray(v,M)}function u(_,v,M,w){let b=_.value,y=v+"_"+M;if(Array.isArray(b)){w[y]===void 0&&(w[y]=[]);let T=w[y],L=!1;for(let A=0;A<b.length;A++)f(b[A],T,A)===!0&&(L=!0);return L}return f(b,w,y)}function f(_,v,M){if(v[M]===void 0)return typeof _=="number"||typeof _=="boolean"?v[M]=_:ArrayBuffer.isView(_)?v[M]=_.slice():v[M]=_.clone(),!0;{let w=v[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return v[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let v=_.uniforms,M=0,w=16;for(let y=0,T=v.length;y<T;y++){let L=Array.isArray(v[y])?v[y]:[v[y]];for(let A=0,P=L.length;A<P;A++){let U=L[A],W=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(v[y])||Array.isArray(U.value),Y=M;for(let F=0,q=W.length;F<q;F++){let G=W[F],$=x(G,D),Q=M%w,mt=Q%$.boundary,Ct=Q+mt;M+=mt,Ct!==0&&w-Ct<$.storage&&(M+=w-Ct),F===0&&(Y=M),M+=$.storage}let k=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new k((M-Y)/Float32Array.BYTES_PER_ELEMENT),U.__offset=Y}}let b=M%w;return b>0&&(M+=w-b),_.__size=M,_.__cache={},this}function x(_,v){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):It("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let v=_.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var ky=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function zy(){return ci===null&&(ci=new zn(ky,16,16,Ki,An),ci.name="DFG_LUT",ci.minFilter=He,ci.magFilter=He,ci.wrapS=si,ci.wrapT=si,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var oc=class{constructor(t={}){let{canvas:e=Hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=_n}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Tl,wl,Sl]),m=new Set([_n,Qn,xr,Ts,vl,Ml]),_=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,b=null,y=[],T=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,U=null,W=null,D=null,Y=null;this._outputColorSpace=Te;let k=0,F=0,q=null,G=-1,$=null,Q=new ue,mt=new ue,Ct=null,J=new Ot(0),at=0,wt=e.width,Nt=e.height,Mt=1,Wt=null,Ce=null,Bt=new ue(0,0,wt,Nt),ce=new ue(0,0,wt,Nt),fe=!1,Qt=new Wi,Xe=new qo,De=!1,gn=!1,be=new Dt,ni=new C,Oe=new ue,Nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Un=!1;function Fn(){return q===null?Mt:1}let O=n;function On(E,N){return e.getContext(E,N)}let ye,ve,xt,Ne,Ft,Gt,R,S,H,st,et,lt,ft,K,j,ht,I,tt,Z,ut,ot,ct,Pt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),O===null){let N="webgl2";if(O=On(N,E),O===null)throw On(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(E){throw e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),zt("WebGLRenderer: "+E.message),E}function Yt(){ye=new K1(O),ye.init(),ot=new Dy(O,ye),ve=new z1(O,ye,t,ot),xt=new Iy(O,ye),ve.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),W=O.createFramebuffer(),D=O.createFramebuffer(),Y=O.createFramebuffer(),Ne=new t_(O),Ft=new xy,Gt=new Ly(O,ye,xt,Ft,ve,ot,Ne),R=new J1(A),S=new ng(O),ct=new B1(O,S),H=new j1(O,S,Ne,ct),st=new n_(O,H,S,ct,Ne),tt=new e_(O,ve,Gt),j=new H1(Ft),et=new gy(A,R,ye,ve,ct,j),lt=new Oy(A,Ft),ft=new yy,K=new Ty(ye),I=new O1(A,R,xt,st,p,l),ht=new Py(A,st,ve),Pt=new By(O,Ne,ve,xt),Z=new k1(O,ye,Ne),ut=new Q1(O,ye,Ne),Ne.programs=et.programs,A.capabilities=ve,A.extensions=ye,A.properties=Ft,A.renderLists=ft,A.shadowMap=ht,A.state=xt,A.info=Ne}x!==_n&&(L=new s_(x,e.width,e.height,o,s,r));let rt=new xu(A,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(E){E!==void 0&&(Mt=E,this.setSize(wt,Nt,!1))},this.getSize=function(E){return E.set(wt,Nt)},this.setSize=function(E,N,X=!0){if(rt.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=E,Nt=N,e.width=Math.floor(E*Mt),e.height=Math.floor(N*Mt),X===!0&&(e.style.width=E+"px",e.style.height=N+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(wt*Mt,Nt*Mt).floor()},this.setDrawingBufferSize=function(E,N,X){wt=E,Nt=N,Mt=X,e.width=Math.floor(E*X),e.height=Math.floor(N*X),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(x===_n){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Q)},this.getViewport=function(E){return E.copy(Bt)},this.setViewport=function(E,N,X,z){E.isVector4?Bt.set(E.x,E.y,E.z,E.w):Bt.set(E,N,X,z),xt.viewport(Q.copy(Bt).multiplyScalar(Fn()).round())},this.getScissor=function(E){return E.copy(ce)},this.setScissor=function(E,N,X,z){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,N,X,z),xt.scissor(mt.copy(ce).multiplyScalar(Fn()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(E){xt.setScissorTest(fe=E)},this.setOpaqueSort=function(E){Wt=E},this.setTransparentSort=function(E){Ce=E},this.getClearColor=function(E){return E.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,X=!0){let z=0;if(E){let V=!1;if(q!==null){let pt=q.texture.format;V=g.has(pt)}if(V){let pt=q.texture.type,Tt=m.has(pt),dt=I.getClearColor(),bt=I.getClearAlpha(),Rt=dt.r,Vt=dt.g,te=dt.b;Tt?(_[0]=Rt,_[1]=Vt,_[2]=te,_[3]=bt,O.clearBufferuiv(O.COLOR,0,_)):(v[0]=Rt,v[1]=Vt,v[2]=te,v[3]=bt,O.clearBufferiv(O.COLOR,0,v))}else z|=O.COLOR_BUFFER_BIT}N&&(z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),I.dispose(),ft.dispose(),K.dispose(),Gt.dispose(),Ft.dispose(),R.dispose(),st.dispose(),H.dispose(),ct.dispose(),Pt.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Vu),rt.removeEventListener("sessionend",Wu),is.stop()};function Lt(E){E.preventDefault(),na("WebGLRenderer: Context Lost."),P=!0}function qt(){na("WebGLRenderer: Context Restored."),P=!1;let E=Ne.autoReset,N=ht.enabled,X=ht.autoUpdate,z=ht.needsUpdate,V=ht.type;Yt(),Ne.autoReset=E,ht.enabled=N,ht.autoUpdate=X,ht.needsUpdate=z,ht.type=V}function yt(E){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function he(E){let N=E.target;N.removeEventListener("dispose",he),Be(N)}function Be(E){Ui(E),Ft.remove(E)}function Ui(E){let N=Ft.get(E).programs;N!==void 0&&(N.forEach(function(X){et.releaseProgram(X)}),E.isShaderMaterial&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,X,z,V,pt){N===null&&(N=Nn);let Tt=V.isMesh&&V.matrixWorld.determinantAffine()<0,dt=qm(E,N,X,z,V);xt.setMaterial(z,Tt);let bt=X.index,Rt=1;if(z.wireframe===!0){if(bt=H.getWireframeAttribute(X),bt===void 0)return;Rt=2}let Vt=X.drawRange,te=X.attributes.position,Et=Vt.start*Rt,ee=(Vt.start+Vt.count)*Rt;pt!==null&&(Et=Math.max(Et,pt.start*Rt),ee=Math.min(ee,(pt.start+pt.count)*Rt)),bt!==null?(Et=Math.max(Et,0),ee=Math.min(ee,bt.count)):te!=null&&(Et=Math.max(Et,0),ee=Math.min(ee,te.count));let Pe=ee-Et;if(Pe<0||Pe===1/0)return;ct.setup(V,z,dt,X,bt);let me,pe=Z;if(bt!==null&&(me=S.get(bt),pe=ut,pe.setIndex(me)),V.isMesh)z.wireframe===!0?(xt.setLineWidth(z.wireframeLinewidth*Fn()),pe.setMode(O.LINES)):pe.setMode(O.TRIANGLES);else if(V.isLine){let Ke=z.linewidth;Ke===void 0&&(Ke=1),xt.setLineWidth(Ke*Fn()),V.isLineSegments?pe.setMode(O.LINES):V.isLineLoop?pe.setMode(O.LINE_LOOP):pe.setMode(O.LINE_STRIP)}else V.isPoints?pe.setMode(O.POINTS):V.isSprite&&pe.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))pe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ke=V._multiDrawStarts,At=V._multiDrawCounts,ln=V._multiDrawCount,oe=bt?S.get(bt).bytesPerElement:1,ss=Ft.get(z).currentProgram.getUniforms();for(let je=0;je<ln;je++)ss.setValue(O,"_gl_DrawID",je),pe.render(Ke[je]/oe,At[je])}else if(V.isInstancedMesh)pe.renderInstances(Et,Pe,V.count);else if(X.isInstancedBufferGeometry){let Ke=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,At=Math.min(X.instanceCount,Ke);pe.renderInstances(Et,Pe,At)}else pe.render(Et,Pe)};function Gu(E,N,X,z){U!==null&&E.isNodeMaterial&&U.setObject(z,E),De===!0&&j.setState(E,X,!1),E.transparent===!0&&E.side===Ee&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,Cr(E,N,z),E.side=Zi,E.needsUpdate=!0,Cr(E,N,z),E.side=Ee):Cr(E,N,z)}this.compile=function(E,N,X=null){X===null&&(X=E),U!==null&&U.renderStart(E,N,X),b=K.get(X),b.init(N),T.push(b),X.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),E!==X&&E.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),gn=this.localClippingEnabled,De=j.init(this.clippingPlanes,gn),De===!0&&j.setGlobalState(this.clippingPlanes,N),U!==null&&ht.render(b.state.shadowsArray,X,N);let z=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pt=V.material;if(pt)if(Array.isArray(pt))for(let Tt=0;Tt<pt.length;Tt++){let dt=pt[Tt];Gu(dt,X,N,V),z.add(dt)}else Gu(pt,X,N,V),z.add(pt)}),b=T.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(E,N,X=null){let z=this.compile(E,N,X);return new Promise(V=>{function pt(){if(z.forEach(function(Tt){let bt=Ft.get(Tt).currentProgram;(bt===void 0||bt.isReady())&&z.delete(Tt)}),z.size===0){V(E);return}setTimeout(pt,10)}ye.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Fc=null;function Wm(E){Fc&&Fc(E)}function Vu(){is.stop()}function Wu(){is.start()}let is=new xp;is.setAnimationLoop(Wm),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(E){Fc=E,rt.setAnimationLoop(E),E===null?is.stop():is.start()},rt.addEventListener("sessionstart",Vu),rt.addEventListener("sessionend",Wu),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(E,N);let X=rt.enabled===!0&&rt.isPresenting===!0,z=L!==null&&(q===null||X)&&L.begin(A,q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(N),N=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,N,q),b=K.get(E,T.length),b.init(N),b.state.textureUnits=Gt.getTextureUnits(),T.push(b),be.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Xe.setFromArrayCamera(N):Qt.setFromProjectionMatrix(be,kn,N.reversedDepth),gn=this.localClippingEnabled,De=j.init(this.clippingPlanes,gn),w=ft.get(E,y.length),w.init(),y.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Tt=A.xr.getDepthSensingMesh();Tt!==null&&Oc(Tt,N,-1/0,A.sortObjects)}Oc(E,N,0,A.sortObjects),w.finish(),U!==null&&U.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(Wt,Ce),Un=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Un&&I.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),De===!0&&j.beginShadows();let V=b.state.shadowsArray;if(ht.render(V,E,N),De===!0&&j.endShadows(),(z&&L.hasRenderPass())===!1){let Tt=w.opaque,dt=w.transmissive;if(b.setupLights(),N.isArrayCamera){let bt=N.cameras;if(dt.length>0)for(let Rt=0,Vt=bt.length;Rt<Vt;Rt++){let te=bt[Rt];qu(Tt,dt,E,te)}Un&&I.render(E);for(let Rt=0,Vt=bt.length;Rt<Vt;Rt++){let te=bt[Rt];Xu(w,E,te,te.viewport)}}else dt.length>0&&qu(Tt,dt,E,N),Un&&I.render(E),Xu(w,E,N)}q!==null&&F===0&&(Gt.updateMultisampleRenderTarget(q),Gt.updateRenderTargetMipmap(q)),z&&L.end(A),E.isScene===!0&&E.onAfterRender(A,E,N),ct.resetDefaultState(),G=-1,$=null,T.pop(),T.length>0?(b=T[T.length-1],Gt.setTextureUnits(b.state.textureUnits),De===!0&&j.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,U!==null&&U.renderEnd()};function Oc(E,N,X,z){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let Tt=N.isArrayCamera?Xe:Qt;if(!E.frustumCulled||E.intersectsFrustum(Tt)){z&&Oe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(be);let dt=st.update(E),bt=E.material;bt.visible&&w.push(E,dt,bt,X,Oe.z,null,N)}}else if(E.isMesh||E.isLine||E.isPoints){let Tt=N.isArrayCamera?Xe:Qt;if(!E.frustumCulled||E.intersectsFrustum(Tt)){let dt=st.update(E),bt=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Oe.copy(E.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Oe.copy(dt.boundingSphere.center)),Oe.applyMatrix4(E.matrixWorld).applyMatrix4(be)),Array.isArray(bt)){let Rt=dt.groups;for(let Vt=0,te=Rt.length;Vt<te;Vt++){let Et=Rt[Vt],ee=bt[Et.materialIndex];ee&&ee.visible&&w.push(E,dt,ee,X,Oe.z,Et,N)}}else bt.visible&&w.push(E,dt,bt,X,Oe.z,null,N)}}}let pt=E.children;for(let Tt=0,dt=pt.length;Tt<dt;Tt++)Oc(pt[Tt],N,X,z)}function Xu(E,N,X,z){let{opaque:V,transmissive:pt,transparent:Tt}=E;b.setupLightsView(X),De===!0&&j.setGlobalState(A.clippingPlanes,X),z&&xt.viewport(Q.copy(z)),V.length>0&&Ka(V,N,X),pt.length>0&&Ka(pt,N,X),Tt.length>0&&Ka(Tt,N,X),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function qu(E,N,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){let Et=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new un(1,1,{generateMipmaps:!0,type:Et?An:_n,minFilter:Vn,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let pt=b.state.transmissionRenderTarget[z.id],Tt=z.viewport||Q;pt.setSize(Tt.z*A.transmissionResolutionScale,Tt.w*A.transmissionResolutionScale);let dt=A.getRenderTarget(),bt=A.getActiveCubeFace(),Rt=A.getActiveMipmapLevel();A.setRenderTarget(pt),A.getClearColor(J),at=A.getClearAlpha(),at<1&&A.setClearColor(16777215,.5),A.clear(),Un&&I.render(X);let Vt=A.toneMapping;A.toneMapping=li;let te=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),De===!0&&j.setGlobalState(A.clippingPlanes,z),Ka(E,X,z),Gt.updateMultisampleRenderTarget(pt),Gt.updateRenderTargetMipmap(pt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let ee=0,Pe=N.length;ee<Pe;ee++){let me=N[ee],{object:pe,geometry:Ke,material:At,group:ln}=me;if(At.side===Ee&&pe.layers.test(z.layers)){let oe=At.side;At.side=dn,At.needsUpdate=!0,Yu(pe,X,z,Ke,At,ln),At.side=oe,At.needsUpdate=!0,Et=!0}}Et===!0&&(Gt.updateMultisampleRenderTarget(pt),Gt.updateRenderTargetMipmap(pt))}A.setRenderTarget(dt,bt,Rt),A.setClearColor(J,at),te!==void 0&&(z.viewport=te),A.toneMapping=Vt}function Ka(E,N,X){let z=N.isScene===!0?N.overrideMaterial:null;for(let V=0,pt=E.length;V<pt;V++){let Tt=E[V],{object:dt,geometry:bt,group:Rt}=Tt,Vt=Tt.material;Vt.allowOverride===!0&&z!==null&&(Vt=z),dt.layers.test(X.layers)&&Yu(dt,N,X,bt,Vt,Rt)}}function Yu(E,N,X,z,V,pt){U!==null&&V.isNodeMaterial&&U.setObject(E,V),E.onBeforeRender(A,N,X,z,V,pt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(A,N,X,z,E,pt),V.transparent===!0&&V.side===Ee&&V.forceSinglePass===!1?(V.side=dn,V.needsUpdate=!0,A.renderBufferDirect(X,N,z,V,E,pt),V.side=Zi,V.needsUpdate=!0,A.renderBufferDirect(X,N,z,V,E,pt),V.side=Ee):A.renderBufferDirect(X,N,z,V,E,pt),E.onAfterRender(A,N,X,z,V,pt)}function $u(E){let N=0;for(let X of E)X.texture!==null&&N++;return N}function Cr(E,N,X){N.isScene!==!0&&(N=Nn);let z=Ft.get(E),V=b.state.lights,pt=b.state.shadowsArray,Tt=V.state.version,dt=et.getParameters(E,V.state,pt,N,X,b.state.lightProbeGridArray),bt=et.getProgramCacheKey(dt),Rt=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Vt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=R.get(E.envMap||z.environment,Vt),z.envMapRotation=z.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Rt===void 0&&(E.addEventListener("dispose",he),Rt=new Map,z.programs=Rt,z.programVariants=new Map);let te=Rt.get(bt);if(te!==void 0){if(z.currentProgram===te&&z.lightsStateVersion===Tt)return Ju(E,dt),te}else dt.uniforms=et.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,X,dt),E.onBeforeCompile(dt,A),te=et.acquireProgram(dt,bt),Rt.set(bt,te),z.uniforms=dt.uniforms;let Et=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Et.clippingPlanes=j.uniform),Ju(E,dt),z.needsLights=$m(E),z.lightsStateVersion=Tt,z.needsLights&&(Et.ambientLightColor.value=V.state.ambient,Et.lightProbe.value=V.state.probe,Et.sunLights.value=V.state.sun,Et.sunLightShadows.value=V.state.sunShadow,Et.directionalLights.value=V.state.directional,Et.directionalLightShadows.value=V.state.directionalShadow,Et.spotLights.value=V.state.spot,Et.spotLightShadows.value=V.state.spotShadow,Et.rectAreaLights.value=V.state.rectArea,Et.ltc_1.value=V.state.rectAreaLTC1,Et.ltc_2.value=V.state.rectAreaLTC2,Et.pointLights.value=V.state.point,Et.pointLightShadows.value=V.state.pointShadow,Et.hemisphereLights.value=V.state.hemi,Et.sunShadowMatrix.value=V.state.sunShadowMatrix,Et.sunShadowCascade.value=V.state.sunShadowCascade,Et.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Et.spotLightMatrix.value=V.state.spotLightMatrix,Et.spotLightMap.value=V.state.spotLightMap,Et.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=$u(b.state.lightProbeGridArray),z.currentProgram=te,z.uniformsList=null,te}function Xm(E,N,X,z,V){let pt=Ft.get(E),Tt=pt.currentProgram.id+","+z+","+V,dt=pt.programVariants.get(Tt);return dt===void 0?(dt=Cr(E,N,X),pt.programVariants.set(Tt,dt)):(pt.currentProgram=dt,pt.uniformsList=null,pt.outputColorSpace=z,pt.toneMapping=V),dt}function Zu(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=_r.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Ju(E,N){let X=Ft.get(E);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function qm(E,N,X,z,V){N.isScene!==!0&&(N=Nn),Gt.resetTextureUnits();let pt=N.fog,Tt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,dt=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ne.workingColorSpace,bt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Rt=R.get(z.envMap||Tt,bt),Vt=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,te=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Et=!!X.morphAttributes.position,ee=!!X.morphAttributes.normal,Pe=!!X.morphAttributes.color,me=li;z.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(me=A.toneMapping);let pe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ke=pe!==void 0?pe.length:0,At=Ft.get(z),ln=b.state.lights;if(De===!0&&(gn===!0||E!==$)){let Se=E===$&&z.id===G;j.setState(z,E,Se)}let oe=!1,ss=!1;z.version===At.__version?At.needsLights&&At.lightsStateVersion!==ln.state.version||V.isBatchedMesh&&At.batching===!1||!V.isBatchedMesh&&At.batching===!0||V.isBatchedMesh&&At.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&At.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&At.instancing===!1||!V.isInstancedMesh&&At.instancing===!0||V.isSkinnedMesh&&At.skinning===!1||!V.isSkinnedMesh&&At.skinning===!0||V.isInstancedMesh&&At.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&At.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&At.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&At.instancingMorph===!1&&V.morphTexture!==null||At.envMap!==Rt||z.fog===!0&&At.fog!==pt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==j.numPlanes||At.numIntersection!==j.numIntersection)||At.vertexAlphas!==Vt||At.vertexTangents!==te||At.morphTargets!==Et||At.morphNormals!==ee||At.morphColors!==Pe||At.morphTargetsCount!==Ke||At.numLightProbeGrids!==$u(b.state.lightProbeGridArray)?oe=!0:(At.outputColorSpace!==dt||At.toneMapping!==me)&&(ss=!0):(oe=!0,At.__version=z.version);let je=At.currentProgram;(oe===!0||ss===!0)&&(je=ss===!0?Xm(z,N,V,dt,me):Cr(z,N,V),U&&z.isNodeMaterial&&U.onUpdateProgram(z,je,At));let ja=!1,Fi=!1,rs=!1,re=je.getUniforms(),qe=At.uniforms;if(xt.useProgram(je.program)&&(ja=!0,Fi=!0,rs=!0),z.id!==G&&(G=z.id,Fi=!0),ja||$!==E){xt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),re.setValue(O,"projectionMatrix",E.projectionMatrix),re.setValue(O,"viewMatrix",E.matrixWorldInverse);let ke=re.map.cameraPosition;ke!==void 0&&ke.setValue(O,ni.setFromMatrixPosition(E.matrixWorld)),ve.logarithmicDepthBuffer&&re.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&re.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,Fi=!0,rs=!0)}if(At.needsLights&&(ln.state.sunShadowMap.length>0&&re.setValue(O,"sunShadowMap",ln.state.sunShadowMap,Gt),ln.state.directionalShadowMap.length>0&&re.setValue(O,"directionalShadowMap",ln.state.directionalShadowMap,Gt),ln.state.spotShadowMap.length>0&&re.setValue(O,"spotShadowMap",ln.state.spotShadowMap,Gt),ln.state.pointShadowMap.length>0&&re.setValue(O,"pointShadowMap",ln.state.pointShadowMap,Gt)),V.isSkinnedMesh){re.setOptional(O,V,"bindMatrix"),re.setOptional(O,V,"bindMatrixInverse");let Se=V.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),re.setValue(O,"boneTexture",Se.boneTexture,Gt))}V.isBatchedMesh&&(re.setOptional(O,V,"batchingTexture"),re.setValue(O,"batchingTexture",V._matricesTexture,Gt),re.setOptional(O,V,"batchingIdTexture"),re.setValue(O,"batchingIdTexture",V._indirectTexture,Gt),re.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&re.setValue(O,"batchingColorTexture",V._colorsTexture,Gt));let Wn=X.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&tt.update(V,X,je),(Fi||At.receiveShadow!==V.receiveShadow)&&(At.receiveShadow=V.receiveShadow,re.setValue(O,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(qe.envMapIntensity.value=N.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=zy()),Fi){if(re.setValue(O,"toneMappingExposure",A.toneMappingExposure),At.needsLights&&Ym(qe,rs),pt&&z.fog===!0&&lt.refreshFogUniforms(qe,pt),lt.refreshMaterialUniforms(qe,z,Mt,Nt,b.state.transmissionRenderTarget[E.id]),At.needsLights&&At.numLightProbeGrids>0){let Se=M,ke=0;for(let pi of b.state.lightProbeGridArray)pi.texture!==null&&(Se.textures[ke]=pi.texture,Se.min[ke]=pi.boundingBox.min,Se.max[ke]=pi.boundingBox.max,Se.resolution[ke]=pi.resolution,ke++);for(let pi in Se)Se[pi].length=ke;qe.probesSH.value=Se.textures,qe.probesMin.value=Se.min,qe.probesMax.value=Se.max,qe.probesResolution.value=Se.resolution}_r.upload(O,Zu(At),qe,Gt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(_r.upload(O,Zu(At),qe,Gt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&re.setValue(O,"center",V.center),re.setValue(O,"modelViewMatrix",V.modelViewMatrix),re.setValue(O,"normalMatrix",V.normalMatrix),re.setValue(O,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let Se=z.uniformsGroups;for(let ke=0,pi=Se.length;ke<pi;ke++){let ju=Se[ke];Pt.update(ju,je),Pt.bind(ju,je)}}return je}function Ym(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function $m(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(E,N,X){let z=Ft.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ft.get(E.texture).__webglTexture=N,Ft.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let X=Ft.get(E);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,X=0){q=E,k=N,F=X;let z=null,V=!1,pt=!1;if(E){let dt=Ft.get(E);if(dt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(O.FRAMEBUFFER,dt.__webglFramebuffer),Q.copy(E.viewport),mt.copy(E.scissor),Ct=E.scissorTest,xt.viewport(Q),xt.scissor(mt),xt.setScissorTest(Ct),G=-1;return}else if(dt.__webglFramebuffer===void 0)Gt.setupRenderTarget(E);else if(dt.__hasExternalTextures)Gt.rebindTextures(E,Ft.get(E.texture).__webglTexture,Ft.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Vt=E.depthTexture;if(dt.__boundDepthTexture!==Vt){if(Vt!==null&&Ft.has(Vt)&&(E.width!==Vt.image.width||E.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(E)}}let bt=E.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(pt=!0);let Rt=Ft.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Rt[N])?z=Rt[N][X]:z=Rt[N],V=!0):E.samples>0&&Gt.useMultisampledRTT(E)===!1?z=Ft.get(E).__webglMultisampledFramebuffer:Array.isArray(Rt)?z=Rt[X]:z=Rt,Q.copy(E.viewport),mt.copy(E.scissor),Ct=E.scissorTest}else Q.copy(Bt).multiplyScalar(Mt).floor(),mt.copy(ce).multiplyScalar(Mt).floor(),Ct=fe;if(X!==0&&(z=W),xt.bindFramebuffer(O.FRAMEBUFFER,z)&&xt.drawBuffers(E,z),xt.viewport(Q),xt.scissor(mt),xt.setScissorTest(Ct),V){let dt=Ft.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,dt.__webglTexture,X)}else if(pt){let dt=N;for(let bt=0;bt<E.textures.length;bt++){let Rt=Ft.get(E.textures[bt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+bt,Rt.__webglTexture,X,dt)}}else if(E!==null&&X!==0){let dt=Ft.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dt.__webglTexture,X)}G=-1};function Ku(E){let N=Ft.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=ve.textureFormatReadable(E.format),N.__typeReadable=ve.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,X,z,V,pt,Tt,dt=0){if(!(E&&E.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt],Array.isArray(bt)&&(bt=bt[0])),bt){xt.bindFramebuffer(O.FRAMEBUFFER,bt);try{let Rt=E.textures[dt],Vt=Rt.format,te=Rt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let Et=Ku(Rt);if(Et.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-z&&X>=0&&X<=E.height-V&&O.readPixels(N,X,z,V,ot.convert(Vt),ot.convert(te),pt)}finally{let Rt=q!==null?Ft.get(q).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,N,X,z,V,pt,Tt,dt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt],Array.isArray(bt)&&(bt=bt[0])),bt)if(N>=0&&N<=E.width-z&&X>=0&&X<=E.height-V){xt.bindFramebuffer(O.FRAMEBUFFER,bt);let Rt=E.textures[dt],Vt=Rt.format,te=Rt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let Et=Ku(Rt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ee),O.bufferData(O.PIXEL_PACK_BUFFER,pt.byteLength,O.STREAM_READ),O.readPixels(N,X,z,V,ot.convert(Vt),ot.convert(te),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Pe=q!==null?Ft.get(q).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,Pe);let me=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Vf(O,me,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ee),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ee),O.deleteSync(me),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,X=0){let z=Math.pow(2,-X),V=Math.floor(E.image.width*z),pt=Math.floor(E.image.height*z),Tt=N!==null?N.x:0,dt=N!==null?N.y:0;Gt.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Tt,dt,V,pt),xt.unbindTexture()},this.copyTextureToTexture=function(E,N,X=null,z=null,V=0,pt=0){let Tt,dt,bt,Rt,Vt,te,Et,ee,Pe,me=E.isCompressedTexture?E.mipmaps[pt]:E.image;if(X!==null)Tt=X.max.x-X.min.x,dt=X.max.y-X.min.y,bt=X.isBox3?X.max.z-X.min.z:1,Rt=X.min.x,Vt=X.min.y,te=X.isBox3?X.min.z:0;else{let re=Math.pow(2,-V);Tt=Math.floor(me.width*re),dt=Math.floor(me.height*re),E.isDataArrayTexture?bt=me.depth:E.isData3DTexture?bt=Math.floor(me.depth*re):bt=1,Rt=0,Vt=0,te=0}z!==null?(Et=z.x,ee=z.y,Pe=z.z):(Et=0,ee=0,Pe=0);let pe=ot.convert(N.format),Ke=ot.convert(N.type),At;N.isData3DTexture?(Gt.setTexture3D(N,0),At=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Gt.setTexture2DArray(N,0),At=O.TEXTURE_2D_ARRAY):(Gt.setTexture2D(N,0),At=O.TEXTURE_2D),xt.activeTexture(O.TEXTURE0),xt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),xt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),xt.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let ln=xt.getParameter(O.UNPACK_ROW_LENGTH),oe=xt.getParameter(O.UNPACK_IMAGE_HEIGHT),ss=xt.getParameter(O.UNPACK_SKIP_PIXELS),je=xt.getParameter(O.UNPACK_SKIP_ROWS),ja=xt.getParameter(O.UNPACK_SKIP_IMAGES);xt.pixelStorei(O.UNPACK_ROW_LENGTH,me.width),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me.height),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,Rt),xt.pixelStorei(O.UNPACK_SKIP_ROWS,Vt),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,te);let Fi=E.isDataArrayTexture||E.isData3DTexture,rs=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let re=Ft.get(E),qe=Ft.get(N),Wn=Ft.get(re.__renderTarget),Se=Ft.get(qe.__renderTarget);xt.bindFramebuffer(O.READ_FRAMEBUFFER,Wn.__webglFramebuffer),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ke=0;ke<bt;ke++)Fi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.get(E).__webglTexture,V,te+ke),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.get(N).__webglTexture,pt,Pe+ke)),O.blitFramebuffer(Rt,Vt,Rt+Tt,Vt+dt,Et,ee,Et+Tt,ee+dt,O.DEPTH_BUFFER_BIT,O.NEAREST);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Ft.has(E)){let re=Ft.get(E),qe=Ft.get(N);xt.bindFramebuffer(O.READ_FRAMEBUFFER,D),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Y);for(let Wn=0;Wn<bt;Wn++)Fi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,re.__webglTexture,V,te+Wn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,re.__webglTexture,V),rs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.__webglTexture,pt,Pe+Wn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,qe.__webglTexture,pt),V!==0?O.blitFramebuffer(Rt,Vt,Rt+Tt,Vt+dt,Et,ee,Et+Tt,ee+dt,O.COLOR_BUFFER_BIT,O.NEAREST):rs?O.copyTexSubImage3D(At,pt,Et,ee,Pe+Wn,Rt,Vt,Tt,dt):O.copyTexSubImage2D(At,pt,Et,ee,Rt,Vt,Tt,dt);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else rs?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(At,pt,Et,ee,Pe,Tt,dt,bt,pe,Ke,me.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(At,pt,Et,ee,Pe,Tt,dt,bt,pe,me.data):O.texSubImage3D(At,pt,Et,ee,Pe,Tt,dt,bt,pe,Ke,me):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pt,Et,ee,Tt,dt,pe,Ke,me.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pt,Et,ee,me.width,me.height,pe,me.data):O.texSubImage2D(O.TEXTURE_2D,pt,Et,ee,Tt,dt,pe,Ke,me);xt.pixelStorei(O.UNPACK_ROW_LENGTH,ln),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,oe),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,ss),xt.pixelStorei(O.UNPACK_SKIP_ROWS,je),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,ja),pt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(At),xt.unbindTexture()},this.initRenderTarget=function(E){Ft.get(E).__webglFramebuffer===void 0&&Gt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Gt.setTextureCube(E,0):E.isData3DTexture?Gt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Gt.setTexture2DArray(E,0):Gt.setTexture2D(E,0),xt.unbindTexture()},this.resetState=function(){k=0,F=0,q=null,xt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Ga=240,Hy=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Gy=`
uniform sampler2D tColor;
uniform vec2 res;
uniform float dither;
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
  vec3 c = toSrgb(texture2D(tColor, vUv).rgb);
  if (dither > 0.5) {
    vec2 pixel = floor(vUv * res);
    c += bayer4(pixel) / 31.0;
    c = floor(c * 31.0 + 0.5) / 31.0;
  }
  gl_FragColor = vec4(c, 1.0);
}`,hc=class{constructor(t){this.renderer=t,this.res={value:new _t(427,Ga)},this.warpAmount={value:1},this.target=new un(427,Ga,{type:An,minFilter:se,magFilter:se,depthBuffer:!0,generateMipmaps:!1}),this.quad=new gt(new Re(2,2),new Gn({uniforms:{tColor:{value:this.target.texture},res:this.res,dither:{value:1}},vertexShader:Hy,fragmentShader:Gy,depthTest:!1,depthWrite:!1})),this.quad.frustumCulled=!1,this.quadScene=new fs,this.quadScene.add(this.quad),this.quadCamera=new Ms}set dither(t){this.quad.material.uniforms.dither.value=t?1:0}set warp(t){this.warpAmount.value=t?1:0}resize(t,e){let n=Math.max(1,Math.round(Ga*t/Math.max(1,e)));this.target.setSize(n,Ga),this.res.value.set(n,Ga)}begin(){this.renderer.setRenderTarget(this.target)}end(){this.renderer.setRenderTarget(null),this.renderer.render(this.quadScene,this.quadCamera)}patch(t,{warp:e=!0}={}){let n=this.res,s=this.warpAmount;return t.onBeforeCompile=r=>{r.uniforms.uPs1Res=n,r.uniforms.uPs1Warp=s,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uPs1Res;
varying vec3 vPs1Uv;`).replace("#include <project_vertex>",`#include <project_vertex>
          #ifdef USE_MAP
            vPs1Uv = vec3(vMapUv * gl_Position.w, gl_Position.w);
          #endif
          if (gl_Position.w > 0.0) {
            // snap to the low-res pixel grid: the PS1's wobbling vertices
            vec2 ps1Grid = uPs1Res * 0.5;
            gl_Position.xy = floor(gl_Position.xy / gl_Position.w * ps1Grid + 0.5) / ps1Grid * gl_Position.w;
          }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPs1Uv;
uniform float uPs1Warp;`),e&&(r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
            float ps1Warp = uPs1Warp * smoothstep(1.5, 6.0, vPs1Uv.z);
            diffuseColor *= texture2D(map, mix(vMapUv, vPs1Uv.xy / vPs1Uv.z, ps1Warp));
          #endif`))},t.customProgramCacheKey=()=>e?"ps1":"ps1-flat",t}};function ti(i,t,e=!1){let n=document.createElement("canvas");n.width=n.height=i,t(n.getContext("2d"),i);let s=new xs(n);return s.colorSpace=Te,s.magFilter=se,s.minFilter=se,s.generateMipmaps=!1,e&&(s.wrapS=s.wrapT=Jn),s}function yn(i){let t=[],e=[],n=[],s=new Ot;for(let[a,o,l]of i){let c=a.index?a.toNonIndexed():a.clone();l&&c.applyMatrix4(l),s.set(o);let h=c.getAttribute("position"),d=c.getAttribute("normal");for(let u=0;u<h.count;u++)t.push(h.getX(u),h.getY(u),h.getZ(u)),e.push(d.getX(u),d.getY(u),d.getZ(u)),n.push(s.r,s.g,s.b)}let r=new ae;return r.setAttribute("position",new Ut(t,3)),r.setAttribute("normal",new Ut(e,3)),r.setAttribute("color",new Ut(n,3)),r}var uc=()=>new Dt,Me=(i,t,e)=>uc().makeTranslation(i,t,e),fn=(i,t,e,n=0,s=0,r=0)=>uc().makeRotationFromEuler(new sn(i,t,e)).setPosition(n,s,r),Mr={sausage:"#b4442b",arm:"#c25a40",bun:"#d39a52",bunDark:"#9c6a32",sauce:"#e8b51a"},_u=[{...Mr,length:1.35},{sausage:"#8f3420",arm:"#a4452c",bun:"#c98d48",bunDark:"#8c5c2a",sauce:"#c42415",length:1.75},{sausage:"#7d2a1c",arm:"#8f3420",bun:"#b8803e",bunDark:"#7a5228",sauce:"#e8b51a",length:1.4,girth:1.7,scale:1.3},{...Mr,sausage:"#a23d29",length:1.4,extra:"shield"},{...Mr,sausage:"#c0563a",sauce:"#d8d0b8",length:1.35,extra:"lasso"},{...Mr,sausage:"#9a3a22",length:.9,girth:1.2,scale:.65,extra:"ears"},{...Mr,sausage:"#b8662e",bun:"#d8a24e",sauce:"#e4dc9a",length:1.25,girth:1.9,extra:"drips"},{...Mr,sausage:"#8a5a2a",sauce:"#5f9a2a",length:1.35,extra:"rifle"},{sausage:"#2a1a14",arm:"#3a2218",bun:"#4a3020",bunDark:"#2a1a10",sauce:"#ff7a1a",length:1.5,girth:1.4,scale:1.2,extra:"cracks"},{sausage:"#7a2a16",arm:"#8a3a20",bun:"#c98d48",bunDark:"#8c5c2a",sauce:"#6a2a10",length:1.4,girth:1.6,scale:2,extra:"boss"},{sausage:"#b08a5a",arm:"#9a7848",bun:"#c8a070",bunDark:"#8a6a40",sauce:"#d8d0b8",length:1.35,extra:"dummy"}],ji=.47,Cp=1.12,Pp=i=>_u[i]?.scale??1;function Ip(i){let t=_u[i]??_u[0];if(t.extra==="dummy")return Vy();let e=t.length,n=t.girth??1,s=ji+.05+e/2,r=s+e/2,a=new Xt(.15*n,.15*n,e,6,1,!0),o=new $e(.15*n,.12,6,1,!0),l=new Xt(.21*n,.23*n,1,5,1),c=new Re(.07*n,.34),h=new Re(.06,.05),d=-.152*n,u=.19*n,f=[[a,t.sausage,Me(0,s,0)],[o,t.sausage,Me(0,r+.06,0)],[o,t.sausage,fn(Math.PI,0,0,0,s-e/2-.06,0)],[l,t.bun,uc().makeScale(.55,1,1).premultiply(Me(u,ji+.55,.02))],[l,t.bun,uc().makeScale(.55,1,1).premultiply(Me(-u,ji+.55,.02))],[c,t.sauce,fn(0,Math.PI,.5,.02,s+.25,d)],[c,t.sauce,fn(0,Math.PI,-.5,-.02,s-.05,d)],[c,t.sauce,fn(0,Math.PI,.5,.02,s-.35,d)],[h,"#efe8cf",fn(0,Math.PI,0,.06,r-.2,d-.001)],[h,"#efe8cf",fn(0,Math.PI,0,-.06,r-.2,d-.001)]],p=(M,w,b)=>new jt(M,w,b),x=[];if(t.extra==="shield")f.push([new Xt(.5,.5,.06,8),"#7f8790",fn(Math.PI/2,0,0,0,s,-.42)]),f.push([p(.12,.12,.08),"#4a5058",Me(0,s,-.47)]);else if(t.extra==="lasso")f.push([new Xt(.34,.34,.04,8),"#5a3a1c",Me(0,r+.08,0)]),f.push([new Xt(.15,.18,.22,6),"#5a3a1c",Me(0,r+.2,0)]),x.push([new ya(.16,.025,3,8),"#c8b07a",fn(0,Math.PI/2,0,.3,0,-.45)]);else if(t.extra==="ears")f.push([p(.08,.22,.14),t.sausage,fn(0,0,.4,.15,r-.1,0)]),f.push([p(.08,.22,.14),t.sausage,fn(0,0,-.4,-.15,r-.1,0)]),f.push([p(.05,.05,.4),t.sausage,fn(.6,0,0,0,ji+.4,.3)]);else if(t.extra==="drips")for(let[M,w]of[[.2,.9],[-.18,1.2],[.05,1.45],[-.25,.75]])f.push([p(.08,.25,.08),"#e4dc9a",Me(M*n,w,d+.02)]);else if(t.extra==="rifle")x.push([new Xt(.06,.07,.5,6),"#5f9a2a",fn(Math.PI/2,0,0,.12,.02,-.5)]),x.push([new $e(.05,.16,5),"#5f9a2a",fn(-Math.PI/2,0,0,.12,.02,-.83)]);else if(t.extra==="cracks")for(let[M,w,b]of[[.08,.9,.4],[-.06,1.3,-.5],[.03,1.65,.2]])f.push([p(.04,.3,.02),"#ff8a20",fn(0,0,b,M,w,d-.002)]);else t.extra==="boss"&&(f.push([new Xt(.26*n,.2*n,.25,6),"#6a2a10",Me(0,r-.05,0)]),f.push([new Xt(.22,.2,.3,6),"#efe8dc",Me(0,r+.3,0)]),f.push([new xn(.3,6,3),"#efe8dc",Me(0,r+.5,0)]),x.push([p(.05,.05,.8),"#9aa0a8",Me(.3,0,-.6)]),x.push([new xn(.14,6,3,0,Math.PI*2,Math.PI/2,Math.PI/2),"#9aa0a8",Me(.3,.05,-1)]));let g=yn(f),m=yn([[new jt(.12*Math.min(n,1.4),ji,.12*Math.min(n,1.4)),t.bunDark,Me(0,-ji/2,0)]]),_=new jt(.08,.08,.52),v=yn([[_,t.arm,Me(.25*Math.max(1,n*.8),0,-.24)],[_,t.arm,Me(-.25*Math.max(1,n*.8),0,-.24)],...x]);return{body:g,leg:m,arms:v}}function Vy(){let i=(n,s,r,a,o,l)=>new jt(n,s,r).translate(a,o,l),t=yn([[i(.7,.55,.6,0,.275,0),"#b08a5a"],[i(.62,.5,.55,.03,.8,.02),"#a07a4a"],[i(.5,.42,.45,-.02,1.26,0),"#b8925e"],[i(.72,.06,.12,0,.55,0),"#d8c890"],[i(.64,.06,.12,.03,1.05,.02),"#d8c890"],[i(.52,.06,.12,-.02,1.47,0),"#d8c890"],[i(.4,.16,.01,0,.3,-.305),"#efe8cf"],[i(.3,.03,.005,0,.32,-.312),"#2a2a2a"]]),e=()=>yn([[new jt(.001,.001,.001),"#b08a5a"]]);return{body:t,leg:e(),arms:e()}}var Lp=["#d39a52","#b4442b","#e8b51a","#c42415","#9c6a32"];function Dp(){let i=new jt(.115,.115,.05),t=new jt(.09,.1,.11),e=new Xt(.058,.058,.24,8),n=new Xt(.022,.058,.07,8),s=new Xt(.022,.024,.12,8),r=new Xt(.06,.06,.09,8,1,!0);return yn([[i,"#e9e6dc",Me(.01,-.02,.07)],[t,"#c79673",Me(0,0,0)],[s,"#d9b547",Me(0,.03,0)],[n,"#123d23",Me(0,.125,0)],[e,"#0f3a20",Me(0,.28,0)],[r,"#e8dcb5",Me(0,.27,0)]])}function Np(){return yn([[new jt(.12,.12,1).translate(0,0,.5),"#16171b"]])}function Up(){let i=new jt(.115,.115,.05),t=new jt(.09,.11,.1),e=new Xt(.05,.05,.2,8),n=new Xt(.02,.05,.06,8),s=new Xt(.02,.022,.09,8),r=new Xt(.023,.023,.05,8),a=c=>fn(-Math.PI/2,0,0,0,.03,c),o=yn([[i,"#e9e6dc",Me(.01,-.03,.08)],[t,"#c79673",Me(0,-.02,.02)],[e,"#0f3a20",a(-.06)],[n,"#123d23",a(-.19)],[s,"#0f3a20",a(-.25)],[r,"#d9b547",a(-.28)]]),l=yn([[new Xt(.02,.026,.05,6),"#c9a46a",a(-.325)]]);return{gun:o,cork:l}}var Ve=(i,t,e,n=t*t*.25)=>{for(let s=0;s<n;s++){let r=Math.random()<.5?0:255;i.fillStyle=`rgba(${r},${r},${r},${Math.random()*e})`,i.fillRect(Math.floor(Math.random()*t),Math.floor(Math.random()*t),1,1)}},Wy=[{wall:"#6e3a2c",mortar:"#4e281e",trim:"#8a7c68"},{wall:"#5b5048",mortar:"#3f3731",trim:"#9a8f7a"},{wall:"#7d5a3f",mortar:"#5a3e2a",trim:"#b0a184"}];function Fp(i,t){let e=Wy[i];return ti(64,(n,s)=>{n.fillStyle=e.wall,n.fillRect(0,0,s,s),n.fillStyle=e.mortar;for(let r=0;r<s;r+=4){n.fillRect(0,r,s,1);for(let a=r/4%2?0:4;a<s;a+=8)n.fillRect(a,r,1,4)}Ve(n,s,.25),n.fillStyle=e.trim,n.fillRect(18,12,28,3),n.fillRect(17,44,30,3),n.fillStyle=t?"#e6c46a":"#14161c",n.fillRect(20,15,24,29),n.fillStyle=t?"#b8913d":"#262a33",n.fillRect(31,15,2,29),n.fillRect(20,28,24,2),n.fillStyle="rgba(0,0,0,0.25)",n.fillRect(22,47,3,10),n.fillRect(38,47,2,14)},!0)}function Op(){return ti(64,(i,t)=>{i.fillStyle="#2d2e31",i.fillRect(0,0,t,t),Ve(i,t,.35,t*t*.6),i.strokeStyle="rgba(10,10,12,0.8)",i.beginPath(),i.moveTo(5,40),i.lineTo(18,33),i.lineTo(26,37),i.lineTo(40,29),i.stroke(),i.fillStyle="rgba(0,0,0,0.3)",i.fillRect(44,8,9,6)},!0)}function Bp(){return ti(64,(i,t)=>{i.fillStyle="#6d6b66",i.fillRect(0,0,t,t),Ve(i,t,.25),i.fillStyle="#4f4d49",i.fillRect(0,0,t,2),i.fillRect(0,0,2,t),i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(40,20,5,4),i.fillRect(12,46,4,4)},!0)}function kp(){return ti(32,(i,t)=>{i.fillStyle="#2d2e31",i.fillRect(0,0,t,t),i.fillStyle="#3e3a34",i.beginPath(),i.arc(t/2,t/2,t/2-1,0,Math.PI*2),i.fill(),i.strokeStyle="#26231f";for(let e=4;e<t/2;e+=4)i.beginPath(),i.arc(t/2,t/2,e,0,Math.PI*2),i.stroke()})}function zp(){return ti(64,(i,t)=>{i.fillStyle="#9d7b4c",i.fillRect(0,0,t,t),Ve(i,t,.2),i.fillStyle="#6f5332";for(let e=0;e<t;e+=16)i.fillRect(e,0,1,t);for(let e=-16;e<t;e+=16)i.fillStyle="#e8e2d0",i.beginPath(),i.moveTo(e,t-4),i.lineTo(e+8,t-16),i.lineTo(e+16,t-16),i.lineTo(e+8,t-4),i.fill();i.fillStyle="rgba(30,60,140,0.9)",i.fillRect(0,t-18,t,2)},!0)}function Hp(){return ti(32,(i,t)=>{i.fillStyle="#1b1d24",i.fillRect(0,0,t,t);for(let e=1;e<t;e+=3)for(let n=1;n<t;n+=3)Math.random()<.35&&(i.fillStyle=Math.random()<.8?"#d9b86a":"#f2e6c4",i.fillRect(n,e,1,2))},!0)}function yu(){return ti(32,(i,t)=>{i.fillStyle="#7a5530",i.fillRect(0,0,t,t),i.fillStyle="#5a3c1f";for(let e=0;e<t;e+=8)i.fillRect(0,e,t,1);i.fillRect(0,0,2,t),i.fillRect(t-2,0,2,t),i.fillStyle="#e0c27a",i.fillRect(14,9,4,14),i.fillRect(15,5,2,4)})}var Rp={brick:(i,t)=>{i.fillStyle="#7a3e2e",i.fillRect(0,0,t,t),i.fillStyle="#4e281e";for(let e=0;e<t;e+=4){i.fillRect(0,e,t,1);for(let n=e/4%2?0:4;n<t;n+=8)i.fillRect(n,e,1,4)}Ve(i,t,.25)},plaster:(i,t)=>{i.fillStyle="#b9ad94",i.fillRect(0,0,t,t),Ve(i,t,.15),i.fillStyle="rgba(0,0,0,0.15)",i.fillRect(0,t-6,t,6)},wood:(i,t)=>{i.fillStyle="#7a5532",i.fillRect(0,0,t,t),i.fillStyle="#5a3c20";for(let e=0;e<t;e+=8)i.fillRect(0,e,t,1);for(let e=0;e<t;e+=8)i.fillRect(e*7%t,e,1,8);Ve(i,t,.2)},concrete:(i,t)=>{i.fillStyle="#6a6a66",i.fillRect(0,0,t,t),Ve(i,t,.3,t*t*.5),i.fillStyle="#55554f",i.fillRect(0,0,t,1),i.fillRect(0,0,1,t)},tar:(i,t)=>{i.fillStyle="#2a2a2c",i.fillRect(0,0,t,t),Ve(i,t,.3,t*t*.5)},tile:(i,t)=>{i.fillStyle="#d8d6cc",i.fillRect(0,0,t,t),i.fillStyle="#9a988e";for(let e=0;e<t;e+=8)i.fillRect(0,e,t,1);for(let e=0;e<t;e+=16)for(let n=0;n<t;n+=8)i.fillRect(e+n/8%2*8,n,1,8);Ve(i,t,.12),i.fillStyle="#2f6a4a",i.fillRect(0,t-6,t,4)},lino:(i,t)=>{for(let e=0;e<t;e+=16)for(let n=0;n<t;n+=16)i.fillStyle=(n+e)%32?"#cfc6ae":"#7c3a2a",i.fillRect(n,e,16,16);Ve(i,t,.15)},stone:(i,t)=>{i.fillStyle="#8a8478",i.fillRect(0,0,t,t),i.fillStyle="#5e5a52";for(let e=0;e<t;e+=16){i.fillRect(0,e,t,1);for(let n=e/16%2?0:16;n<t;n+=32)i.fillRect(n,e,1,16)}Ve(i,t,.25)},deck:(i,t)=>{i.fillStyle="#8e6c44",i.fillRect(0,0,t,t),i.fillStyle="#5e4428";for(let e=0;e<t;e+=6)i.fillRect(e,0,1,t);Ve(i,t,.2)},water:(i,t)=>{i.fillStyle="#183040",i.fillRect(0,0,t,t),i.fillStyle="rgba(120,170,200,0.35)";for(let e=0;e<20;e++)i.fillRect(Math.floor(Math.random()*t),Math.floor(Math.random()*t),4+Math.floor(Math.random()*6),1)},track:(i,t)=>{i.fillStyle="#2a2622",i.fillRect(0,0,t,t),Ve(i,t,.4,t*t*.6),i.fillStyle="#4a3a2a";for(let e=0;e<t;e+=12)i.fillRect(0,e,t,4);i.fillStyle="#8a8a90",i.fillRect(0,18,t,2),i.fillRect(0,44,t,2)},steel:(i,t)=>{i.fillStyle="#9aa0a6",i.fillRect(0,0,t,t),i.fillStyle="#7a8086";for(let e=0;e<t;e+=8)i.fillRect(0,e,t,1);Ve(i,t,.12)},cardboard:(i,t)=>{i.fillStyle="#b08a5a",i.fillRect(0,0,t,t),Ve(i,t,.15),i.fillStyle="#c8b07a",i.fillRect(0,t/2-3,t,6)},orange:(i,t)=>{i.fillStyle="#d9692a",i.fillRect(0,0,t,t),Ve(i,t,.15),i.fillStyle="#efe6d2",i.fillRect(0,6,t,3)},copper:(i,t)=>{i.fillStyle="#5f9a86",i.fillRect(0,0,t,t),Ve(i,t,.3)}};function Gp(i){return ti(64,Rp[i]??Rp.concrete,!0)}function Vp(i,t="#1e4d2b",e="#f2e6b8"){let n=document.createElement("canvas");n.width=128,n.height=32;let s=n.getContext("2d");s.fillStyle=t,s.fillRect(0,0,128,32),s.fillStyle=e,s.font="bold 20px Rajdhani, system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(i,64,17);let r=new xs(n);return r.colorSpace=Te,r.magFilter=r.minFilter=se,r.generateMipmaps=!1,r}var vu={brick:{t:"brick",s:2},plaster:{t:"plaster",s:3},floorboards:{t:"wood",s:2},roof:{t:"tar",s:4},stair:{t:"concrete",s:1.5},iron:{c:"#3a3230"},rail:{c:"#26262a"},wall:{t:"concrete",s:3},mbox:{t:"cardboard",s:.8},cooler:{c:"#2a5aa0"},table:{t:"wood",s:1.5},couch:{c:"#6a2a2a"},shelf:{t:"wood",s:1.5},bed:{c:"#c8c0b0"},vent:{t:"steel",s:1},tank:{t:"wood",s:2},barricade:{t:"plywood",s:4},dumpster:{c:"#2c5a35"},trash:{c:"#18181a"},crates:{t:"crate",s:.8},shopfront:{c:"#1c2a38"},cellar:{t:"brick",s:2},shopfloor:{t:"lino",s:2},counter:{c:"#c8c0b0"},fridge:{c:"#e8ece8",e:"#304030"},breaker:{c:"#6a6e70"},boiler:{c:"#7a4a2a"},newsbox:{c:"#2d5aa6"},hydrant:{c:"#b8261c"},stall:{c:"#c8342a"},elevator:{t:"steel",s:2},tile:{t:"tile",s:2},platform:{t:"concrete",s:2},ceiling:{c:"#2a2c30"},pillar:{c:"#2f5a3e"},bench:{t:"wood",s:1},trainfloor:{c:"#3a3a40"},train:{t:"steel",s:3},console:{c:"#222226"},seat:{c:"#c8782a"},hull:{t:"orange",s:4},cabin:{t:"orange",s:4},deck:{t:"deck",s:2},wheelhouse:{t:"orange",s:3},seawall:{t:"stone",s:3},stone:{t:"stone",s:3},parapet:{t:"stone",s:2},pedestal:{t:"stone",s:4},planter:{t:"stone",s:2},statue:{t:"copper",s:3},torcharm:{t:"copper",s:2},door:{c:"#9a1c14"},booth:{t:"plaster",s:3}},Xy={asphalt:"asphalt",sidewalk:"sidewalk",concrete:"concrete",floorboards:"wood",shopfloor:"lino",tile:"tile",track:"track",deck:"deck",water:"water",stone:"stone"},Mu=[[[0,2.9,52],[0,6.1,52],[0,9.3,52],[0,12.5,60],[-4,3,42],[5,5,30]],[[-5.3,5.1,28],[5.3,5.1,14],[-5.3,5.1,0],[5.3,5.1,-14],[-5.3,5.1,-28],[-13,-.6,-2]],[[-10,5.1,-45],[-40,5.1,-59],[-70,5.1,-45],[-100,5.1,-59],[-130,5.1,-45],[-155,5.1,-59]],[[-160,-3.6,-74],[-172,-3.6,-74],[-184,-3.6,-74],[-196,-3.6,-74],[-163,-1,-66],[-176,-3.8,-80]],[[375,4,0],[390,4,-6],[405,4,6],[420,4,0],[395,8,4],[425,3,-6]],[[370,5,330],[430,5,330],[366,5,290],[434,5,290],[400,18,300],[400,5,345]]],qy=new Set(["1","2"]),Yy=6,Xp=24,$y=6,qp=new Ae,Va=new C,Zy=new C;function dc(i,t,e=2){let n=t.x-i.x,s=t.y-i.y,r=t.z-i.z,a=new jt(n,s,r,Math.max(1,Math.ceil(n/4)),Math.max(1,Math.ceil(s/4)),Math.max(1,Math.ceil(r/4)));a.translate(i.x+n/2,i.y+s/2,i.z+r/2);let o=a.getAttribute("position"),l=a.getAttribute("normal"),c=a.getAttribute("uv");for(let h=0;h<o.count;h++){let d=o.getX(h),u=o.getY(h),f=o.getZ(h);Math.abs(l.getX(h))>.5?c.setXY(h,f/e,u/e):Math.abs(l.getZ(h))>.5?c.setXY(h,d/e,u/e):c.setXY(h,d/e,f/e)}return a}function Yp(i){let t={position:[],normal:[],uv:[]};for(let n of i){let s=n.index?n.toNonIndexed():n;for(let r of["position","normal","uv"]){let a=s.getAttribute(r);a?t[r].push(...a.array):r==="uv"&&t.uv.push(...new Array(s.getAttribute("position").count*2).fill(0))}}let e=new ae;return e.setAttribute("position",new Ut(t.position,3)),e.setAttribute("normal",new Ut(t.normal,3)),e.setAttribute("uv",new Ut(t.uv,2)),e}var fc=class{constructor(t){this.game=t,this.scene=t.scene,this.textures=new Map,this.materials=new Map,this.gated=new Map,this.section=-1,this.build()}texture(t){if(!this.textures.has(t)){let e;t.startsWith("facade")?e=Fp(Number(t.slice(6))):t==="asphalt"?e=Op():t==="sidewalk"?e=Bp():t==="plywood"?e=zp():t==="crate"?(e=yu(),e.wrapS=e.wrapT=Jn):e=Gp(t),this.textures.set(t,e)}return this.textures.get(t)}material(t,e){if(!this.materials.has(t)){let n=e.t?{map:this.texture(e.t)}:{color:e.c};e.e&&(n.emissive=new Ot(e.e)),e.side&&(n.side=e.side),this.materials.set(t,this.game.lambert(n))}return this.materials.get(t)}add(t){return t.matrixAutoUpdate=!1,t.updateMatrix(),this.scene.add(t),t}build(){let t=new Map,e=(h,d,u,f)=>{let p=f?`${h}|${f}`:h;t.has(p)||t.set(p,{key:h,look:d,geos:[],gate:f}),t.get(p).geos.push(u)};for(let h of ed){if(h.kind==="blockcart")continue;if(h.kind==="car"){this.add(this.car(h,h.style===1));continue}if(h.kind==="building"){e(`facade${h.style??0}`,{t:`facade${h.style??0}`},dc(h.min,h.max,0),h.gate),h.sign&&this.sign(h);continue}let d=vu[h.kind]??{c:"#777777"};e(h.kind,d,dc(h.min,h.max,d.s??2),h.gate)}for(let h of nd)h.kind==="building"?e(`facade${h.style??0}`,{t:`facade${h.style??0}`},dc(h.min,h.max,0),null):e(h.kind,vu[h.kind]??{c:"#5f9a86"},dc(h.min,h.max,vu[h.kind]?.s??2),null);for(let{key:h,look:d,geos:u,gate:f}of t.values()){if(h.startsWith("facade"))for(let x of u)this.facadeUV(x);let p=this.add(new gt(Yp(u),this.material(h,d)));f&&(this.gated.has(f)||this.gated.set(f,[]),this.gated.get(f).push(p))}let n=new Map;for(let h of id){let d=Xy[h.mat]??"concrete",u=h.x1-h.x0,f=h.z1-h.z0,p=d==="asphalt"?4:d==="water"?8:2,x=new Re(u,f,Math.ceil(u/3),Math.ceil(f/3)).rotateX(-Math.PI/2);x.translate((h.x0+h.x1)/2,h.y+.001,(h.z0+h.z1)/2);let g=x.getAttribute("position"),m=x.getAttribute("uv");for(let _=0;_<g.count;_++)m.setXY(_,g.getX(_)/p,-g.getZ(_)/p);n.has(d)||n.set(d,[]),n.get(d).push(x)}for(let[h,d]of n){let u=this.add(new gt(Yp(d),this.material(`floor:${h}`,{t:h})));h==="water"&&(this.water=u)}let s=new gt(new $e(.9,2.2,6),new de({color:16756784}));s.position.set(Qa.x,Qa.y,Qa.z),this.flame=this.add(s),this.lights=Array.from({length:6},()=>{let h=new oi(16761466,45,22,1.6);return h.layers.enable(1),this.scene.add(h),h});let r=new Xt(.07,.09,5.5,5),a=new jt(.5,.18,.3),o=this.game.lambert({color:2832942}),l=new de({color:16765562});for(let h of qy)for(let[d,u,f]of Mu[h]){if(u<4)continue;let p=new gt(r,o);p.position.set(d,2.75,f),this.add(p);let x=new gt(a,l);x.position.set(d,5.4,f),this.add(x)}this.buildCart(),this.taxis=Array.from({length:Yy},()=>{let h=this.car({min:{x:-.95,y:0,z:-2.2},max:{x:.95,y:1.5,z:2.2}},!0);return h.matrixAutoUpdate=!0,h.visible=!1,this.scene.add(h),h}),this.buildHazards(),this.buildPickups();let c=this.game.lambert({map:yu()});this.crates=Os.map(h=>{let d=new gt(new jt(.8,.6,.8),c);return d.position.set(h.x,(h.y??0)+.3,h.z),this.add(d)}),this.marker=new gt(new ys(.22,0),new de({color:15913514,depthTest:!1,transparent:!0,opacity:.85,fog:!1})),this.marker.renderOrder=10,this.marker.visible=!1,this.scene.add(this.marker),this.coolerGlow=new oi(8433919,6,4,2),this.coolerGlow.position.set(as.x,as.y+1.2,as.z),this.scene.add(this.coolerGlow)}facadeUV(t){let e=t.getAttribute("position"),n=t.getAttribute("normal"),s=t.getAttribute("uv");for(let r=0;r<e.count;r++){let a=e.getX(r),o=e.getY(r),l=e.getZ(r);Math.abs(n.getX(r))>.5?s.setXY(r,l/4,o/3.5):Math.abs(n.getZ(r))>.5?s.setXY(r,a/4,o/3.5):s.setXY(r,.02,.02)}}sign(t){let e=t.sign==="bodega"?"BODEGA \xB7 DELI \xB7 ATM":t.sign==="couch"?"COUCH WORLD":t.sign.toUpperCase(),n=new de({map:Vp(e),side:Ee}),s=Math.min(8,t.max.z-t.min.z-1),r=new gt(new Re(s,s/4),n),a=Math.abs(t.max.x)<Math.abs(t.min.x);r.position.set(a?t.max.x+.03:t.min.x-.03,t.min.y+.9,(t.min.z+t.max.z)/2),r.rotation.y=a?Math.PI/2:-Math.PI/2,this.add(r)}car(t,e){let n=t.max.x-t.min.x,s=t.max.y-t.min.y,r=t.max.z-t.min.z,a=(p,x,g,m,_,v)=>new jt(p,x,g).translate(m,_,v),o=r>=n,l=o?r:n,c=o?n:r,h=e?"#d9a91e":["#27324a","#4a2a2a","#3a3f3a"][Math.floor(Math.abs(t.min.x+t.min.z))%3],d=[[a(c,s*.45,l,0,s*.35,0),h],[a(c*.9,s*.38,l*.5,0,s*.76,.1),h],[a(c*.92,s*.26,l*.46,0,s*.78,.1),"#1a1f28"],...[-1,1].flatMap(p=>[-1,1].map(x=>[a(.22,.6,.6,p*(c/2-.08),.3,x*(l/2-.8)),"#111111"]))];e&&d.push([a(.5,.15,.25,0,s+.07,.1),"#f1e6b8"]);let u=yn(d);o||u.rotateY(Math.PI/2),this.painted??=this.game.lambert({vertexColors:!0});let f=new gt(u,this.painted);return f.position.set((t.min.x+t.max.x)/2,t.min.y,(t.min.z+t.max.z)/2),f}buildCart(){let t=(s,r,a,o,l,c)=>new jt(s,r,a).translate(o,l,c),e=yn([[t(1.4,.9,2.2,0,.75,0),"#a8acb0"],[t(1.44,.14,2.24,0,1.25,0),"#c8342a"],[new Xt(.35,.35,.8,6).translate(0,.4,-.8),"#222222"],[new Xt(.35,.35,.8,6).translate(0,.4,.8),"#222222"],[t(.05,1.5,.05,0,2,0),"#777777"],[new $e(1.3,.5,6).translate(0,2.8,0),"#d8c23a"],[new Xt(.3,.3,.4,6).translate(0,1.5,.5),"#4a4a50"]]);this.cart=new gt(e,this.game.lambert({vertexColors:!0})),this.cart.visible=!1,this.scene.add(this.cart),this.steam=new gt(new xn(.4,5,3),new de({color:15261896,transparent:!0,opacity:.4})),this.steam.visible=!1,this.scene.add(this.steam),this.blockCart=new gt(e,this.game.lambert({vertexColors:!0})),this.blockCart.rotation.y=Math.PI/2,this.blockCart.position.set(Xn.x,Xn.y,Xn.z),this.scene.add(this.blockCart),this.cartGlow=new oi(8060730,0,7,2),this.cartGlow.position.set(Xn.x,1.6,Xn.z),this.scene.add(this.cartGlow);let n=(s,r,a,o,l,c)=>new jt(s,r,a).translate(o,l,c);this.cartGuy=new gt(yn([[n(.16,.8,.18,.12,.4,0),"#2a2a34"],[n(.16,.8,.18,-.12,.4,0),"#2a2a34"],[n(.5,.7,.28,0,1.15,0),"#b8261c"],[n(.42,.6,.02,0,1.05,.15),"#efe8dc"],[n(.12,.6,.12,.32,1.15,.05),"#b8261c"],[n(.12,.6,.12,-.32,1.15,.05),"#b8261c"],[n(.26,.28,.26,0,1.66,0),"#c8906a"],[n(.3,.1,.3,0,1.85,0),"#efe8dc"]]),this.game.lambert({vertexColors:!0})),this.scene.add(this.cartGuy)}updateBlockCart(t,e){let n=t.st,s=t.t??0,r=n==="start"||n==="walkup",a=n==="intro"&&s>=2.2&&s<7,o=!r&&!(n==="intro"&&s<4.6);if(this.blockCart.visible=t.sec<=1,this.blockCart.position.set(Xn.x,Xn.y,Xn.z),this.blockCart.rotation.z=0,a){let c=Math.min(1,(s-2.2)/2);this.blockCart.position.x+=Math.sin(e*41)*.05*c,this.blockCart.position.y+=Math.abs(Math.sin(e*33))*.06*c,this.blockCart.rotation.z=Math.sin(e*27)*.04*c}this.blockCart.material.color.setRGB(o?.55:1,1,o?.45:1),this.cartGlow.intensity=o&&t.sec<=1?4+Math.sin(e*5)*1.5:0;let l=n==="intro"?Math.max(0,s-4.8):0;this.cartGuy.visible=r||n==="intro"&&s<8,this.cartGuy.position.set(Xn.x+(n==="intro"&&s>2.2?.8:0),0,Xn.z-1.25-l*5),this.cartGuy.rotation.y=l>0?Math.PI:0}buildHazards(){let t=(a,o,l)=>{let c=new gt(a,new de({color:o,transparent:!0,opacity:l,depthWrite:!1,side:Ee}));return c.visible=!1,c.frustumCulled=!1,this.scene.add(c),c},e=new Xt(1,1,1,12,1,!0).translate(0,.5,0),n=new Ri(.85,1,20).rotateX(-Math.PI/2),s=new ai(1,16).rotateX(-Math.PI/2);this.hz=Array.from({length:Xp},()=>({cyl:t(e,15254810,.35),ring:t(n,16724e3,.8),disc:t(s,16724e3,.25)}));let r=new ae().setFromPoints([new C,new C(0,0,1)]);this.lasers=Array.from({length:$y},()=>{let a=new gs(r,new Xi({color:10157882,transparent:!0,opacity:.9}));return a.visible=!1,a.frustumCulled=!1,this.scene.add(a),a})}buildPickups(){let t=yn([[new Xt(.12,.12,.38,6).translate(0,.19,0),"#3ad86a"],[new Xt(.06,.06,.1,6).translate(0,.43,0),"#f2f2f2"],[new jt(.25,.12,.02).translate(0,.2,-.12),"#f2f2f2"]]),e=new de({vertexColors:!0});this.pickups=Hc.map(n=>{let s=new gt(t,e);return s.position.set(n.x,n.y+.4,n.z),this.scene.add(s),s})}update(t,e,n,s,r,a){if(!t)return;t.sec!==this.section&&(this.section=t.sec,(Mu[t.sec]??Mu[0]).forEach(([f,p,x],g)=>this.lights[g].position.set(f,p,x)));for(let[f,p]of this.gated){let x=a(f);for(let g of p)g.visible=x}if(this.updateBlockCart(t,n),t.sec===0){let f=t.st==="intro"&&t.t>=7;this.lights[4].intensity=this.lights[5].intensity=f?0:45}else this.lights[4].intensity===0&&(this.lights[4].intensity=this.lights[5].intensity=45);this.coolerGlow.visible=t.sec===0&&(t.st==="start"||t.st==="walkup"),this.flame.scale.y=1+Math.sin(n*11)*.08,this.water&&this.water.material.map.offset.set(n*.01,n*.006);let o=t.cart;if(this.cart.visible=!!o,o){this.cart.position.set(o[0]/100,o[1]/100,o[2]/100),this.cart.rotation.y=o[3]/100+Math.PI/2,o[6]&&(this.cart.position.y+=Math.abs(Math.sin(n*9))*.03);let f=1-o[4]/1e3;if(this.cart.material.color.setRGB(1,1-f*.6,1-f*.6),this.steam.visible=t.st==="ferry"&&t.tm>=0,this.steam.visible){let p=n*.7%1;this.steam.position.set(o[0]/100,o[1]/100+1.8+p*1.5,o[2]/100),this.steam.scale.setScalar(.6+p),this.steam.material.opacity=.4*(1-p)}}else this.steam.visible=!1;let l=t.tx??[];this.taxis.forEach((f,p)=>{f.visible=p*3<l.length,f.visible&&(f.position.set(l[p*3]/100,0,l[p*3+1]/100),f.rotation.y=l[p*3+2]>0?Math.PI:0)});let c=t.hz??[];for(let f=0;f<Xp;f++){let p=this.hz[f],x=f*7;if(p.cyl.visible=p.ring.visible=p.disc.visible=!1,x>=c.length)continue;let[g,m,_,v,M,w,b]=c.slice(x,x+7),y=m/100,T=_/100+.03,L=v/100,A=M/100,P=b>0?w/b:0;g===1?(p.cyl.visible=!0,p.cyl.material.color.set(13160298),p.cyl.material.opacity=.18+.12*Math.min(1,P*4),p.cyl.position.set(y,T-.03,L),p.cyl.scale.set(A*(1+Math.sin(n*3+f)*.05),2.2,A)):g===2?(p.cyl.visible=!0,p.cyl.material.color.set(16738842),p.cyl.material.opacity=.35+Math.sin(n*20+f*3)*.12,p.cyl.position.set(y,T-.03,L),p.cyl.scale.set(A,.6+Math.abs(Math.sin(n*13+f))*.5,A)):g===3||g===4?(p.ring.visible=p.disc.visible=!0,p.ring.position.set(y,T,L),p.disc.position.set(y,T-.01,L),p.ring.scale.setScalar(A),p.disc.scale.setScalar(A*(1-P)),p.ring.material.opacity=.5+Math.sin(n*18)*.3):g===5&&(p.ring.visible=!0,p.ring.position.set(y,T,L),p.ring.scale.setScalar(Math.max(.1,A*(1-P))),p.ring.material.opacity=P)}let h=t.lz??[];this.lasers.forEach((f,p)=>{f.visible=!1;let x=h[p];if(!x)return;let g=r.get(x[0]),m=s(x[1]);if(!g||!m)return;Va.set(g.x,g.y+1.5,g.z);let _=new C(m.x-Va.x,m.y+1.2-Va.y,m.z-Va.z),v=_.length();qp.setFromUnitVectors(new C(0,0,1),_.normalize()),f.matrixAutoUpdate=!1,f.matrix.compose(Va,qp,Zy.set(1,1,v)),f.visible=!0});let d=t.pk??[];this.pickups.forEach((f,p)=>{f.visible=!d[p],f.rotation.y=n*2,f.position.y=Hc[p].y+.4+Math.sin(n*3+p)*.08});let u=t.goal;this.marker.visible=!!u&&t.st!=="intro",this.marker.visible&&(this.marker.position.set(u[0],u[1]+2.4+Math.sin(n*3)*.12,u[2]),this.marker.rotation.y=n*2)}setCrates(t){t?.forEach((e,n)=>{this.crates[n]&&(this.crates[n].visible=!e)})}};var $p=8,Zp=Math.PI/2-.01,Jy={1:!0,2:!0,4:!0},pc=class{constructor(){this.yaw=0,this.pitch=0,this.sw=0,this.cg=0,this.q=0,this.sk=0,this.tap=0,this.holdHeavy=0,this.mash=0,this.time=0,this.stuckT=0,this.last=null,this.ferryPressed=0}input(t,e){let{me:n,c:s,d:r}=t,a=t.horde??[];this.time+=e;let o={f:0,s:0,yaw:this.yaw,pitch:this.pitch,sprint:!1,aim:!1,jump:!1,dt:e,atk:!1,blk:!1,sw:this.sw,use:!1,cg:this.cg,q:this.q,sk:this.sk};if(!n||!s||s.down||!r)return o;if(s.held)return this.mash=(this.mash+1)%4,o.use=this.mash<2,o;let l=null,c=1/0,h=0,d=0,u=0,f=!1,p=null,x=null,g=!1,m=-Math.sin(this.yaw),_=-Math.cos(this.yaw),v=r.cart&&r.cart[5]?{x:r.cart[0]/100,z:r.cart[2]/100}:null,M=null,w=1/0;for(let F=0;F<a.length;F+=no){let q=a[F+1],G=a[F+2]/100,$=a[F+3]/100,Q=a[F+4]/100,mt=a[F+6];if(q===10||mt===Oi)continue;let Ct=G-n.x,J=$-n.z,at=Math.hypot(Ct,J);q===fd&&(p={x:G,y:Q,z:$,d:at,winding:mt===os}),q===dd&&(t.d.lz??[]).some(([wt,Nt])=>wt===a[F]&&Nt===t.id)&&(x={x:G,y:Q,z:$,d:at}),!(Math.abs(Q-n.y)>1.3)&&(v&&Math.hypot(G-v.x,$-v.z)<2.4&&at<w&&(w=at,M={x:G,y:Q,z:$,d:at,kind:q}),at<8&&u++,at<c&&(at<3||td(n.x,n.y+1.2,n.z,G,Q+1,$))&&(c=at,l={x:G,y:Q,z:$,d:at,kind:q}),at<2.6&&h++,at<2.6&&(Ct*m+J*_)/(at||1)>.5&&d++,at<2.6&&mt===os&&(f=!0),q===ud&&at<2.4&&mt!==Lr&&(g=!0))}s.cgSec!==r.sec&&s.cg===0&&(u>=10||p&&p.d<8)&&(this.cg++,o.cg=this.cg),!s.ido&&(u>=18||s.hp<50&&h>=4||p&&p.d<9&&r.boss&&r.boss[0]<4e3)&&(this.q++,o.q=this.q);let b=x&&s.corks>0;s.act===0&&s.sw===0&&(b&&s.w===_d||!b&&s.w===Bi)&&this.sw++,o.sw=this.sw;let y=r.goal?{x:r.goal[0],y:r.goal[1],z:r.goal[2]}:null,T=y&&Math.hypot(y.x-n.x,y.z-n.z)<.9&&Math.abs(y.y-n.y)<1.2;r.hold&&T&&(r.st==="ferry"?(this.ferryPressed=(this.ferryPressed+1)%20,o.use=this.ferryPressed<3):o.use=!0),(s.corks<2?Os.findIndex((F,q)=>!t.crates?.[q]&&Math.hypot(F.x-n.x,F.z-n.z)<1.6&&Math.abs(F.y-n.y)<1.4):-1)>=0&&!o.use&&(o.use=(Math.floor(this.time*10)&1)===0);let A=null,P=r.hz??[];for(let F=0;F<P.length;F+=7){if(!Jy[P[F]])continue;let q=P[F+1]/100,G=P[F+3]/100,$=P[F+4]/100+.8,Q=Math.hypot(n.x-q,n.z-G);Q<$&&(A={x:n.x+(n.x-q)/(Q||1)*4,z:n.z+(n.z-G)/(Q||1)*4})}let U=null,W=null;if(A?W=A:r.st==="boss"&&p?W=p.d>2.6?this.path("boss",n,p):null:M&&w>2.2&&!(l&&c<1.6)?W=this.path("biter",n,M):(!(l&&c<2.4&&!(r.hold&&T))||this.pressOn>0)&&(W=y&&!T?this.path("goal",n,y):null),this.fightT=l&&c<2.4&&y&&!T?(this.fightT??0)+e:0,this.fightT>10&&(this.pressOn=3),this.pressOn=Math.max(0,(this.pressOn??0)-e),b&&s.w===Bi?U=x:l&&c<4?U=l:p&&p.d<6?U=p:W&&(U=W),U){let F=Math.atan2(-(U.x-n.x),-(U.z-n.z)),q=Math.atan2(Math.sin(F-this.yaw),Math.cos(F-this.yaw));this.yaw+=Math.max(-$p*e,Math.min($p*e,q))}let D=U?Math.abs(Math.atan2(Math.sin(Math.atan2(-(U.x-n.x),-(U.z-n.z))-this.yaw),Math.cos(Math.atan2(-(U.x-n.x),-(U.z-n.z))-this.yaw))):0,Y=U&&s.w===Bi?Math.atan2((U.y??n.y)+1-(n.y+1.6),Math.max(.5,Math.hypot(U.x-n.x,U.z-n.z))):-.05;if(this.pitch=Math.max(-Zp,Math.min(Zp,this.pitch+(Y-this.pitch)*Math.min(1,e*8))),o.yaw=this.yaw,o.pitch=this.pitch,W){let F=W.x-n.x,q=W.z-n.z,G=Math.hypot(F,q)||1,$=Math.sin(this.yaw),Q=Math.cos(this.yaw);o.f=(F*-$+q*-Q)/G,o.s=(F*Q+q*-$)/G,o.sprint=!l||c>6,W.climb&&(o.jump=!0)}if(this.last&&(o.f||o.s)&&Math.hypot(n.x-this.last.x,n.z-this.last.z)<.02?this.stuckT+=e:this.stuckT=0,this.stuckT>.6&&(o.jump=!0,this.stuckT>1.5&&(o.s=Math.sin(this.time*2)>0?1:-1)),this.last={x:n.x,z:n.z},s.w===Bi)return o.atk=b&&D<.1&&s.act===0&&(Math.floor(this.time*10)&1)===0,o;let k=l&&c<2.6?l:p&&p.d<3.6?p:null;return k&&(p&&p.winding&&p.d<4.2&&s.st>=15&&(s.act===0||s.act===2)?o.blk=!0:(h>=4||g)&&s.st>=25&&s.act===0?(o.blk=!0,this.tap=this.tap?this.tap-1:2,o.atk=this.tap>0):d>=3||this.holdHeavy>0||k===p?(this.holdHeavy=s.act===2?0:this.holdHeavy>0?this.holdHeavy-1:50,o.atk=this.holdHeavy>0):f&&s.act===0&&s.st>40?o.blk=!0:(this.tap=(this.tap+1)%8,o.atk=this.tap<3),o.aim=o.blk||o.atk),o}path(t,e,n){let s=cd(`bot:${t}`,e.x,e.y,e.z,n.x,n.y,n.z,this.time);return s?{x:s.x,y:s.y,z:s.z,climb:s.climb&&s.y>e.y+.5}:{x:n.x,y:n.y,z:n.z}}};var tm={},Su={value:0},em=[],nm=[],qa=10;function wu(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var pn=i=>i<0?0:i>255?255:i;function br(i,t=.7){return pn((i>>16&255)*t)<<16|pn((i>>8&255)*t)<<8|pn((i&255)*t)}var ui=class{constructor(t,e,n){this.w=t,this.h=e,this.d=new Uint8Array(t*e*4),this.r=wu(n||1)}set(t,e,n,s=0){if(t=Math.round(t),e=Math.round(e),e<0||e>=this.h)return;t=(t%this.w+this.w)%this.w;let r=(e*this.w+t)*4,a=s?(this.r()-.5)*2*s:0;this.d[r]=pn((n>>16&255)+a),this.d[r+1]=pn((n>>8&255)+a),this.d[r+2]=pn((n&255)+a),this.d[r+3]=255}blend(t,e,n,s){if(t=Math.round(t),e=Math.round(e),e<0||e>=this.h||s<=0)return;s=s>1?1:s,t=(t%this.w+this.w)%this.w;let r=(e*this.w+t)*4,a=1-s;this.d[r]=pn(this.d[r]*a+(n>>16&255)*s),this.d[r+1]=pn(this.d[r+1]*a+(n>>8&255)*s),this.d[r+2]=pn(this.d[r+2]*a+(n&255)*s),this.d[r+3]=255}fill(t,e=0){for(let n=0;n<this.h;n++)for(let s=0;s<this.w;s++)this.set(s,n,t,e);return this}rect(t,e,n,s,r,a=0){t=Math.round(t),e=Math.round(e);for(let o=e;o<e+s;o++)for(let l=t;l<t+n;l++)this.set(l,o,r,a);return this}disc(t,e,n,s,r=1){let a=Math.floor(t-n-1),o=Math.ceil(t+n+1),l=Math.floor(e-n-1),c=Math.ceil(e+n+1);for(let h=l;h<=c;h++)for(let d=a;d<=o;d++){let u=Math.hypot(d-t,h-e);if(u<=n+.5){let f=u<n-.5?1:Math.max(0,n+.5-u);this.blend(d,h,s,f*r)}}return this}ell(t,e,n,s,r,a=1){let o=Math.floor(t-n-1),l=Math.ceil(t+n+1),c=Math.floor(e-s-1),h=Math.ceil(e+s+1);for(let d=c;d<=h;d++)for(let u=o;u<=l;u++){let f=Math.hypot((u-t)/n,(d-e)/s);if(f<=1.06){let p=f<.94?1:Math.max(0,(1.06-f)/.12);this.blend(u,d,r,p*a)}}return this}stroke(t,e,n,s,r,a,o=1){let l=n-t,c=s-e,h=l*l+c*c||1e-6,d=Math.floor(Math.min(t,n)-r-1),u=Math.ceil(Math.max(t,n)+r+1),f=Math.floor(Math.min(e,s)-r-1),p=Math.ceil(Math.max(e,s)+r+1);for(let x=f;x<=p;x++)for(let g=d;g<=u;g++){let m=((g-t)*l+(x-e)*c)/h;m=m<0?0:m>1?1:m;let _=Math.hypot(g-(t+m*l),x-(e+m*c));if(_<=r+.5){let v=_<r-.5?1:Math.max(0,r+.5-_);this.blend(g,x,a,v*o)}}return this}taper(t,e,n,s,r,a,o,l=1){let c=n-t,h=s-e,d=c*c+h*h||1e-6,u=Math.max(r,a),f=Math.floor(Math.min(t,n)-u-1),p=Math.ceil(Math.max(t,n)+u+1),x=Math.floor(Math.min(e,s)-u-1),g=Math.ceil(Math.max(e,s)+u+1);for(let m=x;m<=g;m++)for(let _=f;_<=p;_++){let v=((_-t)*c+(m-e)*h)/d;v=v<0?0:v>1?1:v;let M=r+(a-r)*v,w=Math.hypot(_-(t+v*c),m-(e+v*h));if(w<=M+.5){let b=w<M-.5?1:Math.max(0,M+.5-w);this.blend(_,m,o,b*l)}}return this}polyline(t,e,n,s=1){let r=1e9,a=-1e9,o=1e9,l=-1e9;for(let[c,h]of t)c<r&&(r=c),c>a&&(a=c),h<o&&(o=h),h>l&&(l=h);r=Math.floor(r-e-1),a=Math.ceil(a+e+1),o=Math.floor(o-e-1),l=Math.ceil(l+e+1);for(let c=o;c<=l;c++)for(let h=r;h<=a;h++){let d=1e9;for(let u=1;u<t.length;u++){let[f,p]=t[u-1],[x,g]=t[u],m=x-f,_=g-p,v=m*m+_*_||1e-6,M=((h-f)*m+(c-p)*_)/v;M=M<0?0:M>1?1:M;let w=Math.hypot(h-(f+M*m),c-(p+M*_));w<d&&(d=w)}if(d<=e+.5){let u=d<e-.5?1:Math.max(0,e+.5-d);this.blend(h,c,n,u*s)}}return this}mul(t,e,n){if(e<0||e>=this.h)return;t=(t%this.w+this.w)%this.w;let s=(e*this.w+t)*4;this.d[s]=pn(this.d[s]*n),this.d[s+1]=pn(this.d[s+1]*n),this.d[s+2]=pn(this.d[s+2]*n)}shade(t){for(let e=0;e<this.h;e++)for(let n=0;n<this.w;n++)this.mul(n,e,t(n/this.w,e/this.h));return this}speck(t,e,n=.8,s=.55,r=0,a=0,o=this.w,l=this.h){for(let c=0;c<t;c++)this.disc(r+this.r()*o,a+this.r()*l,n,e,s);return this}tex(){let t=this.w,e=this.h,n=new Uint8Array(t*e*4);for(let r=0;r<e;r++)n.set(this.d.subarray(r*t*4,(r+1)*t*4),(e-1-r)*t*4);let s=new zn(n,t,e,Ge);return s.magFilter=se,s.minFilter=se,s.wrapS=Jn,s.wrapT=Jn,s.colorSpace=Te,s.needsUpdate=!0,s}};function Kt(i){let t=i.basic?new de:new vs({flatShading:!1,shininess:i.shiny??16,specular:i.shiny===0?0:3551789});return i.map&&(t.map=i.map),i.color!==void 0&&t.color.setHex(i.color),i.transparent&&(t.transparent=!0,t.opacity=i.opacity??.6,t.depthWrite=!1),i.side&&(t.side=i.side),t.onBeforeCompile=e=>{e.uniforms.uSnap=Su,e.vertexShader=`uniform float uSnap;
`+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
if(uSnap>0.0){vec4 q=gl_Position;q.xy=floor(q.xy/q.w*uSnap+0.5)/uSnap*q.w;gl_Position=q;}`)},t.customProgramCacheKey=()=>"psx"+(i.basic?"b":"p"),!i.basic&&i.track&&nm.push(t),t}var Tu=(i,t=qa)=>i*(.5-.5/t),pw=Tu(128,qa);function im(i,t,e){let n=1-e;return pn((i>>16&255)*n+(t>>16&255)*e)<<16|pn((i>>8&255)*n+(t>>8&255)*e)<<8|pn((i&255)*n+(t&255)*e)}function Jp(i,t,e,n,s,r=0,a=2){let o=[];for(let l=t;l<=e;l+=a)o.push([i+n*Math.sin((l-t)/s*Math.PI*2+r),l]);return o[o.length-1][1]<e&&o.push([i+n*Math.sin((e-t)/s*Math.PI*2+r),e]),o}function sm(i,t,e,n,s,r,a={}){let o=Jp(t,e,n,s,r,a.ph||0,1.5);if(a.ketchup!==!1){let c=Jp(t+(a.kx??1.8),e+(a.ky??2),n-1,s*.92,r*1.12,(a.ph||0)+1.65,1.5);i.polyline(c,(a.kr??2.3)+.9,5378315,.28),i.polyline(c,a.kr??2.3,12067352,1),i.polyline(c.map(([h,d])=>[h-.6,d-.5]),(a.kr??2.3)*.4,14898756,.75)}let l=a.mr??2.35;i.polyline(o.map(([c,h])=>[c+.7,h+.9]),l+.9,3938310,.24),i.polyline(o,l+.55,12880656,1),i.polyline(o,l-.15,15975722,1),i.polyline(o.map(([c,h])=>[c-.75,h-.65]),Math.max(.55,l*.3),16773274,.88)}function Eu(i={}){let n=new ui(128,128,i.seed||3),s=Tu(128,i.segs||qa),r=i.base||11883069;n.fill(r,1.5),n.shade((h,d)=>{let u=Math.min(Math.abs(h-s/128),1-Math.abs(h-s/128)),f=.84+.16*Math.cos(Math.min(1,u*2)*Math.PI*.5),p=Math.exp(-(((u-.045)/.11)**2))*Math.exp(-(((d-.32)/.34)**2)),x=.86+.14*Math.sin(Math.min(1,d)*Math.PI),g=1-.06*Math.exp(-(((d-.61)/.08)**2));return f*x*g*(1+.1*p)});for(let h=0;h<18;h++){let d=4+n.r()*8,u=2+n.r()*4;n.ell(n.r()*128,n.r()*128,d,u,h%2?br(r,.91):im(r,16770244,.09),.22)}if(i.char){for(let h=0;h<10;h++){let d=10+n.r()*108,u=(s+24+n.r()*80)%128,f=8+n.r()*14;n.stroke(u-f/2,d,u+f/2,d+(n.r()-.5)*4,2.2+n.r()*1.8,2756362,.5)}for(let[h,d,u]of[[-22,36,10],[22,42,10],[-20,96,11],[20,104,10]])n.stroke(s+h-u/2,d,s+h+u/2,d+1.5,2.2,2756362,.48)}if(!i.noFace){let h=i.face||"scream",d=i.mouthRow||48,u=s,f=i.mouthW||10,p=i.mouthH||10,x=i.browCol||br(r,.28),g=br(r,.46);for(let w of[u-10,u+10])n.ell(w,d-p-10,7.5,6.5,h==="queasy"?3557908:br(r,.58),.24);n.ell(u,d+1,f+4,p+3,h==="queasy"?3162640:br(r,.62),.22);let m=i.browRow||Math.max(13,d-p-18);i.brows==="angry"?(n.taper(u-15,m-2,u-4,m+3.5,2,1.2,x),n.taper(u+15,m-2,u+4,m+3.5,2,1.2,x)):i.brows==="wild"?(n.taper(u-15,m-3.5,u-5,m+2,1.5,1,x),n.taper(u+15,m-3,u+5,m+2,1.5,1,x)):i.brows==="firm"?(n.taper(u-14,m+.5,u-4,m+1.5,1.8,1.5,x),n.taper(u+14,m+.5,u+4,m+1.5,1.8,1.5,x)):i.brows==="cocky"?(n.taper(u-14,m+1.5,u-5,m+2,1.5,1.1,x),n.taper(u+5,m+1.5,u+14,m-3,1.5,1,x)):i.brows==="boss"?(n.taper(u-15,m+.5,u-4,m+2,2.1,1.6,x),n.taper(u+15,m+.5,u+4,m+2,2.1,1.6,x)):i.brows==="worried"&&(n.taper(u-14,m+3.5,u-5,m-2,1.4,1,x),n.taper(u+14,m+3.5,u+5,m-2,1.4,1,x));let _=16051152,v=14274224,M=2623239;if(h==="snarl"){let w=f+4,b=Math.max(6.5,p-3.5);n.ell(u,d,w+1.6,b+1.6,g),n.ell(u,d,w,b,M);for(let y=-3;y<=3;y++){let T=u+y*3.4,L=y%2===0?3.4:2.4;n.taper(T,d-b+.5,T,d-b+L+1,1.25,.35,_),y!==0&&n.taper(T,d+b-.5,T,d+b-2.8,1.1,.35,v)}}else if(h==="frown"){let w=f+2.5,b=[[u-w,d+4.5],[u-w*.45,d-2.5],[u,d-4],[u+w*.45,d-2.5],[u+w,d+4.5]];n.polyline(b,5.4,g),n.polyline(b,3.8,M);for(let y of[u-w+3.5,u+w-3.5])n.taper(y,d+4.5,y+(y<u?.4:-.4),d-2.5,2.2,.55,_);n.disc(u-2.2,d+2.6,1.5,v),n.disc(u+2.2,d+2.6,1.5,v)}else if(h==="grimace"){let w=f+1.5,b=5;n.stroke(u-w+2,d,u+w-2,d,b+1.6,g),n.stroke(u-w+2,d,u+w-2,d,b,_),n.stroke(u-w+1,d,u+w-1,d,.65,4857106,.85);for(let y=-2;y<=2;y++)n.stroke(u+y*3.8,d-b+.8,u+y*3.8,d+b-.8,.45,7223848,.55)}else if(h==="smirk"){let w=[[u-f,d+3.5],[u-1,d+1.8],[u+f,d-4]];n.polyline(w,3.6,g),n.polyline(w,2.1,M),n.polyline([[u-f+2,d+2.5],[u-1,d+.9],[u+f-2,d-3.4]],1.05,_,.92),n.stroke(u+f+1,d-6.5,u+f+2.8,d-2.8,.8,g,.85)}else if(h==="boss"){let w=[[u-f-3,d+3.5],[u-2,d+.5],[u+f+2,d-1.5]];n.polyline(w,4.8,g),n.polyline(w,3.2,M);for(let b=0;b<5;b++){let y=b/4,T=u-f+1+(f*2-1)*y,L=d+1.6-y*3.1;n.ell(T,L-.6,1.45,1.25,b===3?15777330:_)}n.stroke(u-f-4.5,d+6,u-f-1.8,d+1.5,.8,g,.75)}else if(h==="queasy"){let w=f-1,b=p-1.5;n.ell(u,d,w+2,b+2,4544536),n.ell(u,d,w,b,M),n.ell(u,d+b*.25,w*.84,b*.58,9220918);for(let y=-3;y<=3;y++)n.stroke(u+y*1.9,d+b*.1,u+y*2.1+(n.r()-.5)*1.5,d+b*.7,.8,13492340,.85);for(let y=-2;y<=2;y++)n.disc(u+y*3,d-b+2.1,1.3,_)}else{n.ell(u,d,f+1.8,p+1.8,g),n.ell(u,d,f,p,M),n.ell(u,d+p*.46,f*.68,p*.4,13065320),n.ell(u,d+p*.36,f*.4,p*.16,15240854,.85);for(let w=-2;w<=2;w++){if(w===0)continue;let b=u+w*3.4,y=3+Math.abs(w)%2;n.taper(b,d-p+1.2,b,d-p+y+1.2,1.4,.95,_)}for(let w=-1;w<=1;w++)n.taper(u+w*4.2,d+p-1.4,u+w*4.2,d+p-4,1.35,.9,v)}if(i.kraut)for(let[w,b,y]of[[-4,5.5,12178526],[-1,7,13689478],[2.5,5,10798155],[5,4,13032562]])n.stroke(u+w,d+p-1,u+w+(w>0?.8:-.6),d+p+b,.9,y,.92)}i.noHead||(n.ell(s,0,15,4.2,12067352,.92),n.disc(s-10,3.5,2.2,12067352,.95),n.disc(s+9,4,2.4,12067352,.95),n.ell(s-2,0,10,3,15975722,.95),n.disc(s+2,4.5,2.1,15975722,.95),n.stroke(s-8,1,s+3,1,.7,16773274,.65));let a=i.zigTop||78,o=i.zigBot||116,l=i.zigAmp||7,c=i.zigPer||18;if(i.chili){n.ell(s,a-4,12,6.5,4857101,.92);for(let[h,d,u,f]of[[-7,-5,3.2,7220756],[0,-7,3.8,8205848],[7,-4,3.1,6235664],[-3,-2,2.6,9191452],[4,-2,2.8,7023635]])n.disc(s+h,a+d,u,f,.95);n.taper(s-6,a-2,s-6.5,a+5,1.8,1.1,5907472,.9),n.taper(s+5,a-2,s+5.5,a+4,1.7,1,6695442,.9)}return sm(n,s,a,o,l,c,{mr:i.zigR||2.3,kr:i.zigKR||2.2,ph:i.zigPh||0,ketchup:i.ketchup!==!1}),n.tex()}function rm(i={}){let t=new ui(64,64,i.seed||5),e=i.c||14197596;t.fill(e,1.5),t.shade((n,s)=>{let r=Math.exp(-(((s-.16)/.48)**2));return(.82+.18*Math.sin(Math.min(1,s)*Math.PI))*(.88+.2*r)});for(let n=0;n<16;n++)t.ell(t.r()*64,t.r()*64,4+t.r()*6,2+t.r()*4,n%2?br(e,.9):im(e,16773328,.16),.22);for(let n=0;n<14;n++){let s=t.r()*64,r=t.r()*42;t.ell(s,r,1.3,.7,16049080,.6)}if(i.burnt)for(let n=0;n<8;n++){let s=t.r()*64,r=t.r()*64;t.ell(s,r,5+t.r()*5,3+t.r()*3,4860440,.38)}if(i.crack)for(let[n,s,r,a]of[[12,6,18,28],[44,18,38,44],[26,38,31,58]]){let o=(n+r)/2+(t.r()-.5)*6,l=(s+a)/2;t.polyline([[n,s],[o,l],[r,a]],2.2,9220918,.72),t.polyline([[n,s],[o,l],[r,a]],1,4663314,.92)}return t.tex()}function Sr(i,t=2,e,n){let s=new ui(32,32,n||9);if(s.fill(i,t*.3),s.shade((r,a)=>.9+.12*Math.sin(a*Math.PI)),e)for(let r=0;r<10;r++)s.ell(s.r()*32,s.r()*32,2+s.r()*2.5,1+s.r()*1.5,e,.22);return s.tex()}function Kp(i){let t=new ui(32,16,11);if(t.fill(16184300,0),t.shade((e,n)=>n<.3?.76+.24*(n/.3):n>.8?.92-.1*((n-.8)/.2):1),i){let e=[[[0,4],[4,6],[7,5]],[[0,10],[3,9],[6,11]],[[31,4],[27,6],[24,5]],[[31,11],[28,9],[25,10]]];for(let n of e)t.polyline(n,.45,12067872,.78)}return t.tex()}function Ky(){let i=new ui(32,32,13);i.fill(8948882,1.5),i.shade((t,e)=>.78+.3*Math.exp(-(((e-.32)/.24)**2))+.12*Math.exp(-(((t-.5)/.25)**2)));for(let t=2;t<32;t+=4)i.stroke(0,t,31,t,.4,t%8?10462378:7238264,.28);for(let[t,e,n]of[[4,28,6],[26,26,5],[29,4,4],[2,3,4]])i.disc(t,e,n,9062950,.34);i.stroke(0,15.5,31,15.5,.5,4737872,.5);for(let t of[4,16,28])for(let e of[4,28])i.disc(t+.6,e+.6,1.2,2237480,.55),i.disc(t,e,1.1,14212320,.95);return i.tex()}function jy(){let i=new ui(16,32,15);i.fill(12554592,1.5),i.shade((t,e)=>.88+.16*Math.sin(t*Math.PI*2));for(let t=1;t<16;t+=3.5)i.polyline([[t,0],[t+.6,10],[t-.3,22],[t+.4,31]],.55,9199156,.55);return i.tex()}function jp(){let i=new ui(32,32,17);i.fill(3808098,1),i.shade((t,e)=>.86+.18*Math.sin(e*Math.PI));for(let t=2;t<32;t+=6)i.stroke(t-1,0,t-1,31,.45,2034744,.65),i.stroke(t,0,t,31,.5,15056460,.95);return i.tex()}function Qy(){let t=new ui(128,128,19),e=Tu(128,6);t.fill(13799221,2),t.shade((n,s)=>{let r=Math.min(Math.abs(n-e/128),1-Math.abs(n-e/128));return(.82+.22*Math.exp(-((r/.24)**2)))*(.86+.16*Math.sin(s*Math.PI))});for(let n=0;n<36;n++)t.disc(t.r()*128,t.r()*128,1.2+t.r()*1.8,n%2?11102496:15711326,.26);return sm(t,e,12,116,9.5,32,{mr:3.2,kr:3,kx:2.4,ky:2.5}),t.tex()}function tv(){return Sr(6265990,4,4157278,21)}var As=new C(0,1,0),nt=(i,t,e)=>new C(i,t,e);function Qi(i,t,e=12,n=qa,s){let r=Math.min(.5,t*1.1/i),a;if(e<=3)a=[0,.5,1],n=Math.min(n,3);else if(e<=4)a=[0,r,1-r,1],n=Math.min(n,6);else if(e<=6)a=[0,r*.45,r,1-r,1-r*.45,1],n=Math.min(n,6);else{if(a=[0,r*.5,r],s)for(let d=1;d<=3;d++)a.push(r+(1-2*r)*d/4);a.push(1-r,1-r*.75,1-r*.48,1-r*.22,1)}let o=a.map((d,u)=>{let f=1;d<r?f=Math.sqrt(Math.max(0,1-((r-d)/r)**2)):d>1-r&&(f=Math.sqrt(Math.max(0,1-((d-1+r)/r)**2)));let p=t*f*(s?s(d):1);return(u===0||u===a.length-1)&&(p=1e-4),new _t(p,d*i-i/2)}),l=new _s(o,n,Math.PI+Math.PI/n,Math.PI*2),c=l.attributes.position,h=l.attributes.uv;if(h)for(let d=0;d<c.count;d++)h.setY(d,(c.getY(d)+i/2)/i);return l}var bu={};function ev(i,t,e){let n=[i,t,e].join();if(!bu[n]){let s=new Xt(t,i,1,e=i<.02?3:Math.min(e,5),1,!0);e===4&&s.rotateY(Math.PI/4),bu[n]=s}return bu[n]}function am(i,t,e,n,s,r=.6){let a=e.clone().sub(t),o=a.clone().normalize(),l=t.clone().addScaledVector(o,-n*r),c=e.clone().addScaledVector(o,s*r);return i.position.copy(l).add(c).multiplyScalar(.5),i.quaternion.setFromUnitVectors(As,o),i.scale.set(1,l.distanceTo(c),1),i}function _e(i,t,e,n,s,r,a=4,o=.6){let l=new gt(ev(+n.toFixed(4),+s.toFixed(4),a),r);return am(l,t,e,n,s,o),i.add(l),l}function ts(i,t,e,n,s=8,r=6){let a=new gt(new xn(e,Math.max(4,Math.round(s*.7)),Math.max(2,r>>1)),n);return a.position.copy(t),i.add(a),a}function Ze(i,t,e,n,s,r){let a=new gt(new jt(e,n,s),r);return a.position.copy(t),i.add(a),a}function vn(i,t,e,n,s,r,a=4){let o=new gt(new $e(n,s,Math.min(a,4)-1||3,1,!0),r);return o.quaternion.setFromUnitVectors(As,e.clone().normalize()),o.position.copy(t).addScaledVector(e.clone().normalize(),s/2),i.add(o),o}function Qp(i,t,e,n,s,r=.08,a=.025){for(let o of n){let l=nt(...o).normalize();vn(i,t.clone().addScaledVector(l,e*.85),l,a,r,s)}}function nv(i,t,e,n,s={}){let r=s.s||1,a=e.clone().normalize(),o=(s.curlDir||nt(0,0,1)).clone(),l=new C().crossVectors(a,o);l.lengthSq()<1e-4&&l.set(1,0,0),l.normalize();let c=new C().crossVectors(l,a).normalize(),h=t.clone().addScaledVector(a,.065*r);if(s.fist)return _e(i,t,h.clone().addScaledVector(a,.02*r),.055*r,.055*r,n),h;_e(i,t,h,.042*r,.038*r,n);for(let u of[-.7,.7]){let f=h.clone().addScaledVector(l,u*.032*r),p=f.clone().addScaledVector(a,.07*r).addScaledVector(c,(s.curl??.035)*r);_e(i,f,p,.017*r,.012*r,n)}let d=t.clone().addScaledVector(a,.03*r).addScaledVector(l,-.045*r*(s.side||1));return _e(i,d,d.clone().addScaledVector(a,.045*r).addScaledVector(l,-.02*r*(s.side||1)).addScaledVector(c,.02*r),.016*r,.012*r,n),h}var mc=null;function Rs(){return mc||(mc={skin:Kt({map:Sr(14256758,12,12085594,23)}),bun:Kt({map:rm()}),eye:Kt({map:Kp(!1)}),eyeBS:Kt({map:Kp(!0)}),pupil:Kt({color:1315860}),black:Kt({color:1908e3}),white:Kt({color:15855592,side:Ee}),metal:Kt({map:Ky(),shiny:30}),wood:Kt({map:jy()}),pin:Kt({map:jp()}),pinD:Kt({map:jp(),side:Ee}),shoe:Kt({color:1971988,shiny:60}),link:Kt({map:Sr(11883069,10,9058860,29)}),rope:Kt({map:Sr(13214826,16,9399356,31)}),green:Kt({map:tv()}),chili:Kt({color:6039058}),ketchup:Kt({color:12854808})},mc)}var iv={e:[.13,-.26,.04],w:[.04,-.24,.11],hand:{}};function Cs(i={}){let t=Rs(),e=new ie,n={},s=i.h||1.25,r=i.r||.24,a=i.hip??.4,o=a+s/2,l=i.skinMat||Kt({color:i.paint&&i.paint.base||13121835}),c=Kt({map:Eu(i.paint)});n.sm=c;let h=new gt(Qi(s,r,12,qa,i.prof),c);h.position.y=o,e.add(h);let d=s*(i.bunH||.8),u=i.rb||r*1.12,f=i.bunX||.6,p=i.bunPaint?Kt({map:rm(i.bunPaint)}):t.bun,x=i.bunXc||r+u*f*.4,g=-(i.bunZ??.06);n.buns=[];for(let k of[-1,1]){let F=new gt(Qi(d,u,10,10),p);F.scale.set(f,1,1),F.position.set(k*x,o,g),e.add(F),n.buns.push(F)}{let k=new gt(Qi(d*.96,u,10,8),p);k.scale.set(x/u,1,.5),k.position.set(0,o,g-u*.45),e.add(k)}let m=x+u*f,_=a+s*(i.eyeV||.775),v=a+s*(i.collarV||.47),M=a+s*.62;n.ye=_,n.yc=v,n.ym=M,n.cy=o,n.top=a+s,n.r=r,n.outer=m,n.rb=u,n.bxc=x,n.bz=g,n.hb=d;let w=i.eyes||[{x:-.088,y:0,r:.085,l:[-.38,.12]},{x:.092,y:.012,r:.08,l:[.42,-.06]}],b=r/.24;for(let k of w){let F=nt(k.x*b,_+k.y,r*.8),q=k.r*(i.eyeS||1);ts(e,F,q,i.bloodshot?t.eyeBS:t.eye,8,6);let G=nt(k.l[0],k.l[1],1).normalize(),$=ts(e,F.clone().addScaledVector(G,q*.86),q*.4,t.pupil,6,4);if($.scale.set(1,1,.45),$.lookAt(F.clone().addScaledVector(G,3)),k.lid){let Q=k.lidMat||l,mt=Ze(e,F.clone().add(nt(0,q*.56,q*.22)),q*1.92,q*(k.lid||.52),q*1.12,Q);mt.rotation.z=k.tilt||0}}let y=r*(i.prof?i.prof(i.collarV||.47):1)*1.04,T=new gt(new Xt(y,y*1.03,.07,8,1,!0,-1.3,2.6),t.white);T.position.y=v,e.add(T);let L=new ie;for(let k of[-1,1]){let F=new gt(new $e(.055,.1,3,1,!0),t.black);F.rotation.z=k*Math.PI/2,F.position.x=k*.05,L.add(F)}Ze(L,nt(0,0,0),.035,.04,.04,t.black),L.scale.set(1,1,.55),L.position.set(0,v-.045,y+.01),e.add(L);let A=m-.03,P=v+(i.shY||-.02),U=i.armR||.068;for(let k of[1,-1]){let F=k>0?"L":"R",q=i.arms&&i.arms[F]||i.arm||iv,G=q.t||1,$=q.mat||i.armMat||l,Q=nt(k*A,P,i.shZ||0),mt=Q.clone().add(nt(k*q.e[0],q.e[1],q.e[2])),Ct=mt.clone().add(nt(k*q.w[0],q.w[1],q.w[2])),J=e.children.length;_e(e,Q,mt,U*G,U*.92*G,$),an(e,J,"arm"+F),J=e.children.length,_e(e,mt,Ct,U*.92*G,U*.78*G,$),n["s"+F]=Q,n["e"+F]=mt,n["w"+F]=Ct,q.cuff&&_e(e,mt.clone().lerp(Ct,.82),Ct.clone().lerp(mt,-.05),U*.95,U*.95,t.white,6,0),q.hand!==!1&&(n["p"+F]=nv(e,Ct,Ct.clone().sub(mt),i.handMat||l,{...q.hand||{},side:k,s:q.hand&&q.hand.s||i.handS||1})),an(e,J,"fore"+F)}let W=i.legR||.085,D=i.hipX||.1,Y=a+.1;for(let k of[1,-1]){let F=k>0?"L":"R",q=i.legs&&i.legs[F]||{},G=nt(k*D,Y,0),$=q.a?G.clone().add(nt(k*q.a[0],q.a[1],q.a[2])):nt(k*(D+.015),.07,0),Q=q.k?G.clone().add(nt(k*q.k[0],q.k[1],q.k[2])):G.clone().lerp($,.5).add(nt(k*.005,0,.035)),mt=e.children.length;_e(e,G,Q,W,W*.9,i.legMat||l),an(e,mt,"thigh"+F),mt=e.children.length,_e(e,Q,$,W*.9,W*.74,i.legMat||l);let Ct=new gt(new jt(W*1.75,.08,W*3),i.footMat||l);Ct.position.set($.x,$.y-.03,$.z+W*.8),Ct.rotation.y=(q.yaw||0)*k,e.add(Ct),an(e,mt,"shin"+F),n["h"+F]=G,n["k"+F]=Q,n["a"+F]=$}return e.userData.P=n,{g:e,P:n}}var Au=["root","body","armL","foreL","armR","foreR","thighL","shinL","thighR","shinR","head","tail","prop"],om=[-1,0,1,2,1,4,0,6,0,8,1,1,5],an=(i,t,e)=>i.children.slice(t).forEach(n=>n.userData.bone=e);function lm(i){i.updateMatrixWorld(!0);let t=[],e={},n=[nt(0,0,0),nt(0,0,0),nt(0,0,0)],s=d=>Math.min(.996,Math.max(.004,d));(function d(u,f){if(f=u.userData.bone||f,u.isMesh){let p=u.material,x=p.transparent?"glass":p.isMeshBasicMaterial?"glow":"lit",g=e[x]||(e[x]={pos:[],uv:[],col:[],si:[],sw:[]}),m=u.geometry.index?u.geometry.toNonIndexed():u.geometry,_=m.attributes.position,v=m.attributes.uv,M=0;p.map&&(t.includes(p.map)||t.push(p.map),M=t.indexOf(p.map)+1);let w=4/128,b=120/128;for(let y=0;y<_.count;y+=3)n.forEach((T,L)=>T.fromBufferAttribute(_,y+L).applyMatrix4(u.matrixWorld)),!(n[0].distanceTo(n[1])<3e-4||n[1].distanceTo(n[2])<3e-4||n[2].distanceTo(n[0])<3e-4)&&n.forEach((T,L)=>{g.pos.push(T.x,T.y,T.z),g.col.push(p.color.r,p.color.g,p.color.b);let A=w+s(v.getX(y+L))*b,P=w+s(v.getY(y+L))*b;g.uv.push((M%4+A)/4,((M>>2)+P)/4),g.si.push(Au.indexOf(f),0,0,0),g.sw.push(1,0,0,0)})}u.children.forEach(p=>d(p,f))})(i,"body");let r=new Uint8Array(512*512*4).fill(255);t.forEach((d,u)=>{let{data:f,width:p,height:x}=d.image,g=u+1,m=g%4*128,_=(g>>2)*128;for(let v=0;v<128;v++){let M=Math.max(0,Math.min(x-1,Math.floor((v-4)*x/120)));for(let w=0;w<128;w++){let b=Math.max(0,Math.min(p-1,Math.floor((w-4)*p/120))),y=(M*p+b)*4;r.set(f.subarray(y,y+4),((_+v)*512+m+w)*4)}}});let a=new zn(r,512,512,Ge);a.magFilter=He,a.minFilter=Vn,a.generateMipmaps=!0,a.colorSpace=Te,a.needsUpdate=!0,em.push(a);let o=Object.entries(e).map(([d,u])=>{let f=new ae,p=(g,m,_)=>f.setAttribute(g,new Ut(m,_));p("position",u.pos,3),p("uv",u.uv,2),p("color",u.col,3),p("skinWeight",u.sw,4),f.setAttribute("skinIndex",new ps(u.si,4)),f.computeVertexNormals(),f.computeBoundingBox(),f.computeBoundingSphere(),f.boundingSphere.radius*=1.8;let x=Kt({map:a,side:Ee,basic:d!=="lit",transparent:d==="glass",opacity:.55,track:d==="lit",shiny:14});return x.vertexColors=!0,{geo:f,m:x}}),l=i.userData.P,c=nt(0,0,0),h=[c,nt(0,l.hL.y,0),l.sL,l.eL,l.sR,l.eR,l.hL,l.kL,l.hR,l.kR,l.head||c,l.tail||c,l.prop||c];return{parts:o,joints:h,quad:!!l.quad,scaleTo:i.userData.scaleTo,box:new Ye().setFromObject(i)}}var sv=(i,t)=>{for(let e=1;e<t.length;e++)if(i<=t[e][0]){let[n,s]=t[e-1],[r,a]=t[e];return s+(a-s)*(i-n)/(r-n)}return t[t.length-1][1]},kt=(i,t)=>i.rotation.x=t,Xa={frank:1.1,footlong:1.3,bruiser:2,corndog:1,lasso:1.8,wiener:1.2,dogfather:2.2,bomber:2};function cm(i,t,e,n){let[s,r,a,o,l,c,h,d,u,f,p,x,g]=i,m=n.id,_=A=>Math.sin(e*A),v=A=>Math.cos(e*A);i.forEach(A=>A.rotation.set(0,0,0)),s.position.set(0,0,0),s.scale.set(1,1,1),r.scale.set(1,1,1),x.rotation.y=_(9)*.35,m==="lasso"&&(g.rotation.y=e*(t==="attack"?14:4));let M=(A,P,U)=>{let W=_(A);return kt(h,W*P),kt(u,-W*P),kt(d,Math.max(0,-v(A))*U),kt(f,Math.max(0,v(A))*U),W},w={frank(){let A=M(5,.45,.5);kt(a,-.9+A*.15),kt(l,-.7-A*.15),kt(r,.15),r.rotation.z=A*.1},footlong(){let A=M(12,.95,1.3);kt(r,.38),kt(a,-A*1.1),kt(l,A*1.1),kt(o,-.7),kt(c,-.7),s.position.y=Math.abs(v(12))*.08},bruiser(){let A=M(3.5,.4,.7);r.rotation.set(0,A*.12,A*.16),kt(a,-A*.25),s.position.y=Math.abs(v(3.5))*.09},corndog(){M(6,.28,.4),r.rotation.set(.2,.12,0)},lasso(){let A=M(6,.5,.6);r.rotation.set(0,A*.25,A*.05),kt(a,-A*.45)},wiener(){let A=_(13);kt(a,-A*.7),kt(l,-A*.7),kt(h,A*.7),kt(u,A*.7),s.position.y=Math.max(0,v(13))*.07,kt(s,v(13)*.06)},dogfather(){let A=M(3,.35,.4);r.rotation.set(-.06,A*.2,A*.08),kt(a,-A*.5)},bomber(){let A=M(7,.3,.3);r.rotation.z=A*.24,a.rotation.z=.35+A*.15,l.rotation.z=-.35+A*.15,s.position.y=Math.abs(v(7))*.05,r.scale.setScalar(1+_(14)*.04)}},b=e%Xa[m]/Xa[m],y=A=>sv(b,A),T=(A,P,U)=>b>A&&b<P?Math.sin((b-A)/(P-A)*Math.PI)*U:0,L={frank(){let A=y([[0,0],[.2,-1.9],[.35,-.2],[1,0]]),P=y([[0,0],[.35,0],[.55,-1.9],[.7,-.2],[1,0]]);kt(a,A),kt(l,P),r.rotation.y=(A-P)*.15,kt(r,y([[0,0],[.7,0],[.85,.55],[1,0]]))},footlong(){let A=y([[0,0],[.3,-.35],[.5,1],[.7,.9],[1,0]]),P=Math.max(0,A);s.position.set(0,T(.3,.7,.3),A*.7),kt(r,y([[0,0],[.3,-.25],[.5,.6],[1,0]])),kt(a,-1.6*P),kt(l,-1.6*P),kt(h,-.7*P),kt(u,.6*P)},bruiser(){let A=y([[0,0],[.5,-1.3],[.65,-1.5],[.72,1.2],[.85,1.2],[1,0]]);kt(l,A),kt(c,A*.3),kt(a,A*.5),kt(r,y([[0,0],[.6,-.35],[.72,.5],[.85,.45],[1,0]])),b>.72&&b<.85&&(s.position.y=Math.abs(_(60))*.04)},corndog(){let A=y([[0,0],[.35,-.4],[.5,1.45],[.65,1.45],[1,0]]),P=Math.max(0,A);kt(a,-.5*P),kt(o,A+.5*P),r.rotation.y=-A*.25,s.position.z=P*.2},lasso(){let A=y([[0,0],[.5,-.45],[.65,1.3],[.8,1.3],[1,0]]);kt(l,A),kt(r,A*.2),kt(a,y([[0,0],[.65,0],[.8,-.9],[1,0]]))},wiener(){let A=y([[0,0],[.25,0],[.4,1],[.55,0],[1,0]]);s.position.set(0,T(.25,.55,.55),y([[0,0],[.25,-.2],[.55,.8],[.75,.8],[1,0]])),kt(s,y([[0,0],[.25,.15],[.35,-.45],[.55,.3],[.75,0],[1,0]])),kt(a,-1.1*A),kt(l,-1.1*A),kt(h,.9*A),kt(u,.9*A),b>.55&&b<.75&&(r.rotation.z=_(35)*.15,kt(p,.3+_(35)*.2))},dogfather(){kt(l,y([[0,0],[.3,.9],[.75,.9],[1,0]])),kt(a,y([[0,0],[.3,-.4],[1,0]])),r.rotation.set(y([[0,0],[.3,.15],[.75,.15],[1,0]]),y([[0,0],[.3,-.7],[.75,.7],[1,0]]),0)},bomber(){if(b<.74){let A=y([[0,1],[.68,1.38],[.74,1.56]]);r.scale.setScalar(A),r.rotation.z=_(44)*b*.14,a.rotation.z=b*1.65,l.rotation.z=-b*1.65}else if(b<.93)s.scale.setScalar(.001);else{let A=(b-.93)/.07;s.scale.setScalar(A)}}};if(t==="walk")w[m]();else if(t==="attack")L[m]();else if(t==="death"){let A=Math.min(1,e%2.5/.8),P=A*A,U=n.box;n.quad?(s.rotation.z=P*1.57,s.position.y=P*U.max.x):(kt(s,-P*1.57),s.position.y=-P*U.min.z,kt(a,-P*1.2),kt(l,-P*1.2),kt(h,-P*.3))}else r.rotation.z=_(2)*.025}function rv(i){let t=new ie,e=Au.map(l=>{let c=new ur;return c.name=l,c});e.forEach((l,c)=>{let h=om[c];l.position.copy(i.joints[c]),h>=0&&(l.position.sub(i.joints[h]),e[h].add(l))}),t.add(e[0]),t.updateMatrixWorld(!0);let n=new ha(e);for(let{geo:l,m:c}of i.parts){let h=new ca(l,c);t.add(h),h.bind(n,new Dt)}let s=null;if(i.id==="bomber"){s=new ie,s.position.set(0,1,0),s.visible=!1,t.add(s);let l=wu(42),c=(d,u,f,p,x,g,m)=>{let _=new de({color:d,transparent:!0,opacity:g,depthWrite:!1}),v=new gt(new _a(u,1),_);v.userData={dx:f,dy:p,dz:x,r:u,baseOp:g,kind:m},s.add(v)};c(16774312,.34,0,0,0,.95,"core");for(let d=0;d<6;d++){let u=d/6*Math.PI*2;c(d%2?16742930:16761398,.22+l()*.08,Math.cos(u)*.85,(l()-.3)*.6,Math.sin(u)*.85,.92,"fire")}for(let d=0;d<8;d++){let u=d/8*Math.PI*2+.3;c(d%2?8833356:6202168,.26+l()*.1,Math.cos(u)*1.35,.25+l()*.8,Math.sin(u)*1.35,.72,"cloud")}let h=new de({color:14215298,transparent:!0,opacity:.95,depthWrite:!1});for(let d=0;d<7;d++){let u=d/7*Math.PI*2+.15,f=new gt(new jt(.055,.16,.025),h);f.userData={dx:Math.cos(u)*1.6,dy:.7+l()*.9,dz:Math.sin(u)*1.6,r:1,baseOp:.95,kind:"shred"},s.add(f)}}let r="idle",a=0,o=0;return t.userData.play=l=>{r=l,a=o},t.userData.tick=l=>{o=l;let c=l-a;if(cm(e,r,c,i),s){let h=c%Xa.bomber/Xa.bomber,d=r==="attack"&&h>=.73&&h<.96;if(s.visible=d,d){let u=(h-.73)/.23,f=1-(1-u)*(1-u),p=u<.5?1:1-(u-.5)*2;s.children.forEach((x,g)=>{let m=x.userData;if(m.kind==="core"){let _=u<.25?.8+u*6.5:Math.max(.001,2.4*(1-(u-.25)/.75));x.scale.setScalar(_),x.material.opacity=Math.max(0,m.baseOp*(1-u*1.25))}else m.kind==="fire"?(x.position.set(m.dx*f,m.dy*f+.2*u,m.dz*f),x.scale.setScalar(.5+f*1.45),x.material.opacity=Math.max(0,m.baseOp*(1-Math.pow(u,1.4)))):m.kind==="cloud"?(x.position.set(m.dx*f*.95,m.dy*f+.45*u,m.dz*f*.95),x.scale.setScalar(.45+f*1.75),x.material.opacity=Math.max(0,m.baseOp*p)):(x.position.set(m.dx*f,m.dy*f-u*u*.9,m.dz*f),x.rotation.set(u*6+g,u*4+g,u*5),x.material.opacity=Math.max(0,p))})}}},t.userData.scaleTo=i.scaleTo,t}function Ru(i,t){let e=t.userData.P,n=a=>Kt({color:a}),s=e.top,r=(a,o,l,c,h,d=6)=>{let u=new gt(new Xt(a,o,l,d),n(h));return u.position.y=c,t.add(u),u};if(i==="footlong"&&(r(e.r*1.06,e.r*1.06,.11,e.ye+.15,1499368,10),Ze(t,nt(0,e.ye+.15,-e.r*1.06),.11,.1,.07,n(1226943)),Ze(t,nt(-.055,e.ye+.11,-e.r*1.06-.16),.055,.02,.32,n(1499368)).rotation.set(.32,.22,0),Ze(t,nt(.055,e.ye+.06,-e.r*1.06-.15),.055,.02,.28,n(1499368)).rotation.set(.56,-.26,0)),i==="bruiser")for(let a of[-1,1])vn(t,nt(a*e.r*.95,s-.1,0),nt(a,.8,0),.1,.5,n(15918788));if(i==="lasso"&&(r(.5,.5,.045,s-.07,1281926,8),r(.15,.21,.28,s+.08,1281926)),i==="dogfather"&&(r(.44,.44,.045,s-.07,1511967,8),r(.19,.25,.3,s+.09,1511967),r(.262,.262,.07,s-.01,15775772)),i==="bomber"){r(.028,.028,.3,s+.12,1842204,4);for(let[a,o]of[[.22,.06],[.06,.22],[.13,.13]])Ze(t,nt(0,s+.3,0),a,o,.05,n(a===o?16774048:16742930))}if(i==="wiener"){let a=r(.185,.185,.08,.46,14882335,8);a.position.z=.38,a.rotation.x=1.17;let o=t.children.length;vn(t,nt(0,.5,-.74),nt(0,1,-.35),.06,.52,n(7025945)),an(t,o,"tail")}return t}var gc={};function av(){return Cs({paint:{base:13121835,face:"scream"},eyes:[{x:-.09,y:.005,r:.088,l:[-.44,.14]},{x:.092,y:-.006,r:.078,l:[.46,-.12]}],arms:{L:{e:[.14,-.24,.06],w:[.05,-.22,.13]},R:{e:[.13,-.25,.03],w:[.05,-.24,.1]}}}).g}function ov(){let{g:i}=Cs({h:1.75,r:.19,hip:.74,legR:.068,armR:.05,hipX:.09,bunH:.82,paint:{seed:4,base:14710820,face:"snarl",brows:"wild",mouthRow:46,zigTop:80,zigBot:118,zigAmp:6},eyes:[{x:-.082,y:.004,r:.078,l:[.04,-.06],lid:.32,tilt:-.18},{x:.082,y:.004,r:.078,l:[-.04,-.06],lid:.32,tilt:.18}],arms:{L:{e:[.06,-.1,.24],w:[.06,.02,.3],hand:{curl:.02}},R:{e:[.1,-.27,-.12],w:[.02,-.26,-.06]}},legs:{L:{k:[0,-.35,.16],a:[.02,-.71,.1]},R:{k:[.01,-.36,-.06],a:[.02,-.64,-.24],yaw:0}}});return i}function lv(){let i=Rs(),{g:t,P:e}=Cs({h:1.3,r:.35,hip:.42,rb:.37,legR:.115,hipX:.15,armR:.1,handS:1.45,paint:{seed:6,base:5906454,char:1,face:"frown",brows:"angry",browCol:1771268,zigAmp:8,mouthW:12},bunPaint:{burnt:1,c:13604434,seed:7},eyes:[{x:-.09,y:-.006,r:.082,l:[.12,-.1],lid:.62,tilt:-.3},{x:.09,y:-.006,r:.082,l:[-.12,-.1],lid:.62,tilt:.3}],arms:{L:{e:[.12,-.28,.08],w:[.03,-.25,.12],hand:{fist:1}},R:{e:[.22,0,.06],w:[-.05,.3,.05],hand:{fist:1}}},legs:{L:{k:[.03,-.22,.06],a:[.05,-.45,.02]},R:{k:[.03,-.22,.02],a:[.05,-.45,-.02]}}});for(let[c,h]of[["L",1],["R",-1]]){let d=t.children.length,u=e["s"+c],f=u.clone().add(nt(h*.03,.04,0)),p=new gt(new xn(.27,6,3,0,Math.PI*2,0,Math.PI/2),i.metal);p.position.copy(f),p.rotation.z=-h*.42,t.add(p),Qp(t,f.clone().add(nt(0,.02,0)),.2,[[h*.5,1,0],[h*1,.55,.35],[h*1,.55,-.35]],i.metal,.1,.03),an(t,d,"arm"+c),d=t.children.length;let x=e["e"+c],g=e["w"+c];_e(t,x.clone().lerp(g,.18),x.clone().lerp(g,.9),.124,.112,i.metal,5,0);let m=nt(h,0,.2).normalize();Qp(t,x.clone().lerp(g,.54),.122,[[m.x,.3,m.z],[m.x,-.3,m.z]],i.metal,.07,.022),an(t,d,"fore"+c),d=t.children.length;let _=e["k"+c],v=e["a"+c];_e(t,_.clone().lerp(v,.12),_.clone().lerp(v,.88),.142,.13,i.metal,5,0);let M=Ze(t,_.clone().add(nt(0,.01,.112)),.145,.115,.045,i.metal);M.rotation.x=-.12,an(t,d,"shin"+c),d=t.children.length;let w=e["h"+c];_e(t,w.clone().lerp(_,.16),w.clone().lerp(_,.84),.148,.138,i.metal,5,0),an(t,d,"thigh"+c)}for(let c of e.buns){let h=new gt(new Xt(1,1,.1,10,1,!0),i.metal);h.scale.set(e.rb*.6*1.06,1,e.rb*1.06),h.position.set(c.position.x,e.cy-.18,c.position.z),t.add(h);let d=Math.sign(c.position.x);Ze(t,nt(c.position.x+d*e.rb*.6*1.06,e.cy-.18,c.position.z),.05,.15,.14,i.metal)}let n=e.pR,s=nt(.5,.78,-.38).normalize(),r=new ie;_e(r,n.clone().addScaledVector(s,-.14),n.clone().addScaledVector(s,.16),.035,.04,i.wood,6,0),_e(r,n.clone().addScaledVector(s,-.16),n.clone().addScaledVector(s,-.12),.05,.05,i.link,6,0);let a=new gt(Qi(.95,.12,6,6),Kt({map:Eu({seed:8,segs:6,base:10567468,char:1,noFace:1,noHead:1,zigTop:16,zigBot:112,zigAmp:5,zigPer:22,zigR:2.2,zigKR:2.1})})),o=n.clone().addScaledVector(s,.16+.46);a.position.copy(o),a.quaternion.setFromUnitVectors(As,s),r.add(a);let l=new Ae().setFromUnitVectors(As,s);for(let c=0;c<9;c++){let h=c*2.4,d=-.32+c*.08,u=nt(Math.cos(h),0,Math.sin(h)).applyQuaternion(l),f=o.clone().addScaledVector(s,d);vn(r,f.addScaledVector(u,.1),u,.022,.08,i.metal)}return vn(r,o.clone().addScaledVector(s,.47),s,.035,.07,i.link,5),vn(r,o.clone().addScaledVector(s,.6),s.clone().negate(),.06,.08,i.link,5),r.userData.bone="foreR",t.add(r),t}function cv(){let i=Rs(),{g:t,P:e}=Cs({paint:{seed:9,base:14262318,face:"grimace",brows:"firm"},eyes:[{x:-.086,y:0,r:.078,l:[-.28,.02],lid:.42,tilt:-.08},{x:.088,y:0,r:.078,l:[-.24,.02],lid:.42,tilt:.08}],arms:{R:{e:[.08,-.2,.14],w:[-.04,-.06,.18],hand:{fist:1}},L:{e:[.1,-.2,.12],w:[0,-.06,.16],hand:{fist:1}}}}),n=t.children.length,s=new gt(Qi(1.55,.4,6,6),Kt({map:Qy()}));s.scale.set(1,1,.55),s.position.set(-.68,1.08,.26),s.rotation.y=.22,t.add(s),_e(t,nt(-.56,.45,.26),nt(-.56,0,.26),.032,.03,i.wood,6,0),an(t,n,"foreR"),n=t.children.length;let r=e.pL,a=nt(.07,1,-.03).normalize();return _e(t,r.clone().addScaledVector(a,-.6),r.clone().addScaledVector(a,.9),.018,.016,i.wood,5,0),vn(t,r.clone().addScaledVector(a,.9),a,.017,.14,i.wood,5),an(t,n,"foreL"),t}function hv(){let i=Rs(),{g:t,P:e}=Cs({paint:{seed:10,base:11026831,face:"smirk",brows:"cocky"},eyes:[{x:-.088,y:-.004,r:.076,l:[.32,.08],lid:.48,tilt:-.06},{x:.09,y:.01,r:.088,l:[.28,.02]}],arms:{R:{e:[.2,.16,.04],w:[-.03,.32,.02],hand:{fist:1}},L:{e:[.13,-.2,.12],w:[.01,-.1,.14],hand:{fist:1}}}}),n=Qi(.31,.064,8,6),s=Kt({map:Sr(15236511,4,12078188,41),shiny:22});function r(m,_,v){let M=new Ai(_);for(let w=0;w<v;w++){let b=(w+.5)/v,y=new gt(n,s);y.position.copy(M.getPointAt(b)),y.quaternion.setFromUnitVectors(As,M.getTangentAt(b)),m.add(y)}}let a=e.wR,o=e.wL,l=t.children.length,c=new ie;c.position.set(a.x+.62,a.y+.5,-.05),t.add(c);let h=.64,d=10;for(let m=0;m<d;m++){let _=(m+.5)/d*Math.PI*2,v=new gt(n,s);v.position.set(Math.cos(_)*h,0,Math.sin(_)*h),v.quaternion.setFromUnitVectors(As,nt(-Math.sin(_),0,Math.cos(_))),c.add(v)}let u=nt(-h,0,0);ts(c,u,.045,i.rope,6,4);let f=_e(t,a,a.clone().add(nt(0,.4,0)),.018,.018,i.rope,4,0);an(t,l,"foreR"),c.userData.bone="prop",e.prop=c.position.clone(),r(t,[a.clone().add(nt(0,-.04,.04)),nt(a.x-.02,e.cy+.02,.3),nt(-.05,e.cy-.28,.42),nt(.32,e.cy-.22,.36),o.clone().add(nt(0,-.02,.02))],6),l=t.children.length;let p=new ie;p.position.copy(o).add(nt(.07,-.16,.04)),p.rotation.y=Math.PI/2,t.add(p);for(let m=0;m<4;m++){let _=m/4*Math.PI*2,v=new gt(n,s);v.position.set(Math.cos(_)*.13,Math.sin(_)*.13,0),v.quaternion.setFromUnitVectors(As,nt(-Math.sin(_),Math.cos(_),0)),p.add(v)}let x=o.clone().add(nt(.12,-.2,.05));_e(t,x,nt(x.x+.06,.35,x.z+.06),.016,.016,i.rope,4,0),_e(t,nt(x.x+.06,.35,x.z+.06),nt(x.x+.02,.03,x.z+.14),.016,.014,i.rope,4,0),an(t,l,"foreL");let g=new C;return t.userData.tick=m=>{c.rotation.y=m*2.2,g.copy(u).applyEuler(c.rotation).add(c.position),am(f,a,g,.018,.018,0)},t.userData.tick(0),t}function uv(){let i=Rs(),t=new ie,e=Kt({map:Sr(7025945,10,4858896,33)});for(let d of[-1,1]){let u=new gt(Qi(1,.2,10,10),i.bun);u.scale.set(.62,1,1),u.rotation.x=Math.PI/2,u.position.set(d*.13,.34,-.06),t.add(u)}let n=new gt(Qi(1.22,.115,12,8),Kt({map:Eu({seed:12,segs:8,noFace:1,noHead:1,zigTop:12,zigBot:110,zigAmp:6.5,zigPer:22,zigR:2.6,zigKR:2.4})}));n.rotation.x=-Math.PI/2,n.position.set(0,.47,-.12),t.add(n);let s=new ie;s.position.set(0,.47,-.72),t.add(s),s.userData.bone="tail",vn(s,nt(0,0,0),nt(0,.15,-1),.055,.08,i.link,5),vn(s,nt(0,.035,-.2),nt(0,-.2,1),.07,.12,i.link,5);let r=new ie;r.position.set(0,.53,.5),r.scale.setScalar(1.25),t.add(r),r.userData.bone="head";let a=new gt(new xn(.165,8,5),e);a.scale.set(1,.92,1.05),r.add(a),_e(r,nt(0,-.03,.08),nt(0,-.06,.3),.085,.065,e,6,.3),Ze(r,nt(0,-.03,.33),.065,.05,.045,Kt({color:3808534,shiny:40})),_e(r,nt(0,-.13,.06),nt(0,-.24,.26),.065,.05,e,6,.3),Ze(r,nt(0,-.13,.18),.09,.07,.17,Kt({color:3804172})),Ze(r,nt(0,-.15,.17),.07,.02,.12,Kt({color:14184570}));let o=Kt({color:15788239});for(let d of[-1,1]){for(let g=0;g<3;g++)vn(r,nt(d*.045,-.075,.13+g*.06),nt(0,-1,.15),.013,.05,o,4),vn(r,nt(d*.035,-.16,.12+g*.05),nt(0,1,.1),.011,.04,o,4);let u=Ze(r,nt(d*.16,-.04,-.02),.03,.24,.13,e);u.rotation.z=d*.35,u.rotation.x=.12,ts(r,nt(d*.072,.1,.12),.062,i.eye,8,6);let f=nt(-d*.38,.08,1).normalize(),p=Ze(r,nt(d*.068,.168,.125),.095,.026,.04,Kt({color:2822664}));p.rotation.z=-d*.38;let x=ts(r,nt(d*.072,.1,.12).addScaledVector(f,.054),.025,i.pupil,6,4);x.scale.set(1,1,.45),x.lookAt(nt(d*.072,.1,.12).addScaledVector(f,3))}let l=new gt(new Xt(.15,.15,.045,8,1,!0,Math.PI*.55,Math.PI*.9),i.white);l.rotation.x=Math.PI/2-.4,l.position.set(0,.43,.4),t.add(l);let c=new ie;for(let d of[-1,1]){let u=new gt(new $e(.045,.085,4),i.black);u.rotation.z=d*Math.PI/2,u.position.x=d*.042,c.add(u)}Ze(c,nt(0,0,0),.03,.035,.035,i.black),c.scale.set(1,1,.55),c.position.set(0,.33,.46),c.rotation.x=-.4,t.add(c);for(let[d,u,f]of[[.34,.04,.06],[-.36,-.06,.02]])for(let p of[-1,1]){let x=p>0?"L":"R",g=d>0,m=t.children.length,_=nt(p*.14,.34,d),v=nt(p*.155,.19,d+u),M=nt(p*.15,.07,d+f);_e(t,_,v,.06,.055,e),an(t,m,(g?"arm":"thigh")+x),m=t.children.length,_e(t,v,M,.055,.048,e),Ze(t,nt(M.x,.03,M.z+.035),.085,.06,.12,e),an(t,m,(g?"fore":"shin")+x)}let h={quad:1,head:nt(0,.5,.42),tail:nt(0,.47,-.72)};for(let[d,u]of[[1,"L"],[-1,"R"]])Object.assign(h,{["s"+u]:nt(d*.14,.34,.34),["e"+u]:nt(d*.155,.19,.38),["h"+u]:nt(d*.14,.34,-.36),["k"+u]:nt(d*.155,.19,-.42)});return t.userData.P=h,t.userData.tick=d=>{s.rotation.y=Math.sin(d*9)*.35},t}function dv(){let i=Rs(),{g:t,P:e}=Cs({h:1.3,r:.25,hip:.55,rb:.29,legR:.095,hipX:.11,bloodshot:1,legMat:i.pin,footMat:i.shoe,armMat:i.pin,armR:.065,paint:{seed:14,base:9180946,chili:1,face:"boss",brows:"boss",browCol:1770756,zigTop:80},bunPaint:{burnt:1,c:13802326,seed:15},eyes:[{x:-.088,y:0,r:.086,l:[.08,-.18],lid:.56,tilt:-.14},{x:.092,y:.004,r:.084,l:[-.08,-.18],lid:.56,tilt:.14}],arms:{R:{e:[.2,.04,.06],w:[-.03,.36,.05],hand:{fist:1},cuff:1},L:{e:[.13,-.27,.06],w:[.05,-.25,.13],cuff:1}}}),n=e.yc-.02-(e.cy-e.hb/2+.02),s=new gt(new Xt(1,1,n,8,1,!0,Math.PI/2-.55,Math.PI+1.1),i.pinD);s.scale.set(e.outer+.03,1,e.rb+.05),s.position.set(0,e.yc-.02-n/2,e.bz),t.add(s);for(let d of["L","R"])ts(t,e["s"+d],.085,i.pin,6,4).userData.bone="arm"+d;let r=new gt(new $e(.048,.07,4),Kt({color:11736094}));r.position.set((e.outer+.03)*.86+.03,e.yc-.14,e.bz+(e.rb+.05)*.52+.04),t.add(r),Ze(t,r.position.clone().add(nt(.04,-.035,-.01)),.06,.02,.035,Kt({color:3107626}));for(let d=0;d<5;d++){let u=(d-2)*.14,f=e.yc-.16-d%2*.045;ts(t,nt(Math.sin(u)*e.r*.92,f,Math.cos(u)*e.r*.95),.028+d%2*.008,i.chili,6,4)}let a=t.children.length,o=e.pR,l=i.green;_e(t,o.clone().add(nt(0,-.14,0)),o.clone().add(nt(0,.3,0)),.045,.055,l,6,0),_e(t,o.clone().add(nt(0,.3,0)),o.clone().add(nt(0,.4,0)),.065,.12,l,8,0);for(let d=0;d<8;d++){let u=d/8*Math.PI*2,f=nt(Math.cos(u),1.1,Math.sin(u));vn(t,o.clone().add(nt(Math.cos(u)*.11,.4,Math.sin(u)*.11)),f,.025,.07,l,4)}let c=new ie;c.position.copy(o).add(nt(0,.4,0)),t.add(c);let h=[[.13,.42,16734736],[.09,.32,16753956],[.045,.2,16773280]].map(([d,u,f])=>vn(c,nt(0,0,0),nt(0,1,0),d,u,Kt({color:f,basic:1}),6));for(let d=0;d<4;d++){let u=vn(c,nt(Math.sin(d*2)*.08,.25+d*.07,Math.cos(d*3)*.06),nt(0,1,0),.02,.04,Kt({color:16752682,basic:1}),4);u.userData.e=1}if(oi){let d=new oi(16747056,.9,3);d.position.set(0,.2,0),c.add(d)}return t.userData.tick=d=>{h.forEach((u,f)=>{let p=1+Math.sin(d*13+f*2)*.12;u.scale.set(1,p,1),u.rotation.y=d*(1+f)}),c.children.forEach((u,f)=>{u.userData.e&&(u.position.y=.2+(d*.8+f*.2)%1*.4,u.position.x=Math.sin(d*3+f)*.08)})},an(t,a,"foreR"),t.userData.scaleTo=4.57,t}function fv(){let i=Rs(),t=p=>1+.62*Math.exp(-(((p-.36)/.22)**2)),{g:e,P:n}=Cs({h:1.2,r:.25,hip:.4,prof:t,rb:.31,bunXc:.43,legR:.09,hipX:.14,collarV:.55,eyeV:.82,paint:{seed:16,base:9282351,kraut:1,face:"queasy",brows:"worried",browCol:3029776,mouthRow:40,zigTop:66,zigBot:112,zigAmp:8,zigPer:19},bunPaint:{crack:1,seed:17},eyes:[{x:-.092,y:.012,r:.102,l:[-.28,.42]},{x:.09,y:-.008,r:.07,l:[.34,.36],lid:.36,tilt:.22}],arms:{L:{e:[.15,-.2,.05],w:[.06,-.2,.12]},R:{e:[.15,-.2,.05],w:[.06,-.2,.12]}},shY:-.06}),s=i.link;for(let p of[-1,1])ts(e,nt(p*.15,n.ym+.06,n.r*.72),.1,s,7,5).scale.set(1,.9,.8);let r=[13031539,10469199,14410650].map(p=>Kt({color:p})),a=wu(5),o=.4,l=1.2,c=new Re(.028,.13),h=new Re(.016,.06);for(let p=0;p<12;p++){let x=p%2?1:-1,g=o+.25+a()*(n.yc-o-.3),m=(g-o)/l,_=.25*t(m),v=Math.min(_*.72,.29)+a()*.03,M=Math.sqrt(Math.max(0,_*_-v*v))+.012,w=new gt(c,r[p%3]);w.position.set(x*v,g,M),w.rotation.set(a()*.6-.3,x*.3,a()*2),e.add(w)}for(let p=0;p<3;p++){let x=new gt(h,r[p%3]);x.position.set(-.04+p*.03,n.ym-.06-a()*.05,n.r*1.01),x.rotation.z=a()-.5,e.add(x)}let d=Kt({color:8833356,basic:1,transparent:1,opacity:.55}),u=Kt({color:6268474,basic:1,transparent:1,opacity:.5}),f=[];for(let[p,x,g,m]of[[-.6,.95,.05,1],[-.55,.45,.15,1.1],[.58,.52,.12,1],[.36,n.ym+.12,.3,.75],[.62,1.05,-.05,.8]]){let _=new ie;_.position.set(p,x,g),_.userData.b=nt(p,x,g),_.userData.s=m,e.add(_);let v=.11+a()*.07;Ze(_,nt(0,0,0),v,v,v,f.length%2?d:u),f.push(_)}return e.userData.tick=p=>f.forEach((x,g)=>{let m=x.userData.s*(1+Math.sin(p*2+g*1.7)*.15);x.scale.setScalar(m),x.position.y=x.userData.b.y+Math.sin(p*1.3+g)*.04,x.rotation.y=p*.4+g}),e}var Wa={frank:av,footlong:ov,bruiser:lv,corndog:cv,lasso:hv,wiener:uv,dogfather:dv,bomber:fv};function pv(i){let t=rv(gc[i]||(gc[i]=Object.assign(lm(Ru(i,Wa[i]())),{id:i})));if(t.name=i,t.userData.scaleTo){t.updateMatrixWorld(!0);let e=new Ye().setFromObject(t);t.scale.setScalar(t.userData.scaleTo/(e.max.y-e.min.y))}return t}function mv(i){let t=0;return i.traverse(e=>{if(e.isMesh){let n=e.geometry;t+=(n.index?n.index.count:n.attributes.position.count)/3}}),Math.round(t)}function gv(i){Su.value=i?110:0;for(let t of em)t.magFilter=i?se:He,t.minFilter=i?se:Vn,t.generateMipmaps=!i,t.needsUpdate=!0;for(let t of nm)t.flatShading=i,t.shininess=i?0:14,t.specular.setHex(i?0:3551789),t.needsUpdate=!0}function xv(i){return gc[i]||(gc[i]=Object.assign(lm(Ru(i,Wa[i]())),{id:i}))}tm.HD={proto:xv,pose:cm,NAMES:Au,PARENT:om,LEN:Xa,src:Object.fromEntries(Object.keys(Wa).map(i=>[i,()=>Ru(i,Wa[i]())])),build:pv,tris:mv,SNAP:Su,setMode:gv,ids:Object.keys(Wa)};var ei=tm.HD;var fm={},pm={value:0};function mm(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Tr=i=>i<0?0:i>255?255:i;function St(i,t){return Tr((i>>16&255)*t)<<16|Tr((i>>8&255)*t)<<8|Tr((i&255)*t)}function _v(i,t,e){let n=s=>Math.round((i>>s&255)*(1-e)+(t>>s&255)*e);return n(16)<<16|n(8)<<8|n(0)}var yv={A:"010101111101101",B:"110101110101110",C:"011100100100011",D:"110101101101110",E:"111100110100111",F:"111100110100100",G:"011100101101011",H:"101101111101101",I:"111010010010111",K:"101110100110101",L:"100100100100111",M:"101111111101101",N:"110101101101101",O:"010101101101010",P:"110101110100100",R:"110101110101101",S:"011100010001110",T:"111010010010010",U:"101101101101111",V:"101101101101010",W:"101101111111101",Y:"101101010010010",0:"111101101101111",1:"010110010010111",2:"110001010100111",3:"110001010001110",4:"101101111001001",5:"111100110001110",6:"011100111101111",7:"111001010010010",8:"111101111101111",9:"111101111001110",$:"011110010011110",",":"000000000010100",".":"000000000000010","#":"101111101111101",":":"000010000010000","-":"000000111000000"},Cu=class i{constructor(t,e,n,s,r=0,a=0,o=t,l=e,c){this.W=t,this.H=e,this.d=s||new Uint8Array(t*e*4),this.ox=r,this.oy=a,this.w=o,this.h=l,this.r=c||mm(n||1)}sub(t){return new i(this.W,this.H,0,this.d,t[0],t[1],t[2],t[3],this.r)}set(t,e,n,s=0){if(t=Math.round(t),e=Math.round(e),e<0||e>=this.h)return;t=(t%this.w+this.w)%this.w;let r=((this.oy+e)*this.W+this.ox+t)*4,a=s?(this.r()-.5)*2*s:0;this.d[r]=Tr((n>>16&255)+a),this.d[r+1]=Tr((n>>8&255)+a),this.d[r+2]=Tr((n&255)+a),this.d[r+3]=255}get(t,e){t=(Math.round(t)%this.w+this.w)%this.w,e=Math.max(0,Math.min(this.h-1,Math.round(e)));let n=((this.oy+e)*this.W+this.ox+t)*4;return this.d[n]<<16|this.d[n+1]<<8|this.d[n+2]}mul(t,e,n){this.set(t,e,St(this.get(t,e),n))}fill(t,e=8){for(let n=0;n<this.h;n++)for(let s=0;s<this.w;s++)this.set(s,n,t,e);return this}rect(t,e,n,s,r,a=0){t=Math.round(t),e=Math.round(e);for(let o=e;o<e+s;o++)for(let l=t;l<t+n;l++)this.set(l,o,r,a);return this}shade(t,e,n,s,r){t=Math.round(t),e=Math.round(e);for(let a=e;a<e+s;a++)for(let o=t;o<t+n;o++)a>=0&&a<this.h&&this.mul(o,a,r);return this}ell(t,e,n,s,r,a=0){for(let o=Math.floor(e-s);o<=e+s;o++)for(let l=Math.floor(t-n);l<=t+n;l++){let c=(l-t)/n,h=(o-e)/s;c*c+h*h<=1&&this.set(l,o,r,a)}return this}dot(t,e,n,s){let r=n/2;return this.rect(t-r+.5,e-r+.5,n,n,s)}line(t,e,n,s,r,a){let o=Math.ceil(Math.hypot(n-t,s-e))+1;for(let l=0;l<=o;l++)this.dot(t+(n-t)*l/o,e+(s-e)*l/o,r,a);return this}speck(t,e,n=1,s=0,r=0,a=this.w,o=this.h){for(let l=0;l<t;l++)this.dot(s+this.r()*a,r+this.r()*o,n,e);return this}text(t,e,n,s){for(let r of t){let a=yv[r];if(a)for(let o=0;o<15;o++)a[o]==="1"&&this.set(e+o%3,n+(o/3|0),s);e+=4}return this}tex(){let t=this.W,e=this.H,n=new Uint8Array(t*e*4);for(let r=0;r<e;r++)n.set(this.d.subarray(r*t*4,(r+1)*t*4),(e-1-r)*t*4);let s=new zn(n,t,e,Ge);return s.magFilter=se,s.minFilter=se,s.colorSpace=Te,s.needsUpdate=!0,s}};function hm(i){let t=i.basic?new de:new vs({flatShading:!0,shininess:0,specular:0});return i.map&&(t.map=i.map),i.color!==void 0&&t.color.setHex(i.color),i.transparent&&(t.transparent=!0,t.opacity=i.opacity??.6,t.depthWrite=!1),t.side=i.side??Ee,t.onBeforeCompile=e=>{e.uniforms.uSnap=pm,e.vertexShader=`uniform float uSnap;
varying vec3 vAff;
`+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
if(uSnap>0.0){vec4 q=gl_Position;q.xy=floor(q.xy/q.w*uSnap+0.5)/uSnap*q.w;gl_Position=q;}
#ifdef USE_MAP
vAff=vec3(vUv*gl_Position.w,gl_Position.w);
#else
vAff=vec3(0.0,0.0,1.0);
#endif`),e.fragmentShader=`uniform float uSnap;
varying vec3 vAff;
`+e.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
vec4 sampledDiffuseColor=texture2D(map,uSnap>0.0?vAff.xy/vAff.z:vUv);
diffuseColor*=sampledDiffuseColor;
#endif`)},t.customProgramCacheKey=()=>"pc"+(i.basic?"b":"p"),t}var it={HEAD:[0,0,64,32],HAIR:[64,0,32,16],ARMU:[64,16,16,24],ARMF:[80,16,16,24],TORSO:[0,32,64,40],HAND:[64,40,16,16],SHOE:[80,40,16,16],HEM:[64,56,32,16],LEGU:[0,72,32,24],LEGF:[32,72,32,24],P1:[96,32,32,32],P2:[96,64,32,32],P12:[96,32,32,64],P3:[64,72,32,24],P4:[0,96,64,32],P5:[64,96,64,32]},Rn=(i,t,e)=>i[2]*(e?.5:.5-.5/t),B=(i,t,e)=>new C(i,t,e),gw=B(0,1,0),Le=i=>Array.isArray(i)?B(i[0],i[1],i[2]):i;function Zt(i,t,e){return new Dt().compose(i||B(0,0,0),t||new Ae,typeof e=="number"?B(e,e,e):e||B(1,1,1))}var We=(i,t,e)=>new Ae().setFromEuler(new sn(i,t,e,"YXZ"));function es(i,t){let e=i.clone().normalize(),n=(t||B(0,0,1)).clone(),s=new C().crossVectors(e,n);return s.lengthSq()<1e-6&&(n=B(1,0,0),s.crossVectors(e,n)),s.normalize(),n.crossVectors(s,e).normalize(),new Ae().setFromRotationMatrix(new Dt().makeBasis(s,e,n))}var Li=class{constructor(t){this.p=new Cu(128,128,t),this.parts={},this.sw=new Map,this.cur=this.part("body"),this.fxs=[],this.bone=-1}part(t,e={}){return this.parts[t]||(this.parts[t]={pos:[],uv:[],bn:[],o:e})}col(t){if(!this.sw.has(t)){let e=this.sw.size,n=[96+e%8*4,(e>>3)*4,4,4];this.p.rect(n[0],n[1],4,4,t,4),this.sw.set(t,n)}return this.sw.get(t)}R(t){return typeof t=="number"?this.col(t):t}add(t,e,n,s){let r=t.index?t.toNonIndexed():t,a=s?this.part(s):this.cur,o=r.attributes.position,l=r.attributes.uv,c=r.groups.length?r.groups:[{start:0,count:o.count,materialIndex:0}],h=B(0,0,0),d=B(0,0,0),u=B(0,0,0),f=B(0,0,0),p=B(0,0,0);for(let x of c){let g=n;!Array.isArray(g)&&typeof g=="object"&&(g=g[["px","nx","py","ny","pz","nz"][x.materialIndex]]??g.def),g=this.R(g);for(let m=x.start;m<x.start+x.count;m+=3)if(h.fromBufferAttribute(o,m).applyMatrix4(e),d.fromBufferAttribute(o,m+1).applyMatrix4(e),u.fromBufferAttribute(o,m+2).applyMatrix4(e),!(f.subVectors(d,h).cross(p.subVectors(u,h)).lengthSq()<1e-12)){a.pos.push(h.x,h.y,h.z,d.x,d.y,d.z,u.x,u.y,u.z),a.bn.push(this.bone,this.bone,this.bone);for(let _=0;_<3;_++){let v=l?l.getX(m+_):.5,M=l?l.getY(m+_):.5;a.uv.push((g[0]+.5+v*(g[2]-1))/128,1-(g[1]+.5+(1-M)*(g[3]-1))/128)}}}}seg(t,e,n,s,r,a,o={}){t=Le(t),e=Le(e);let l=t.clone().sub(e),c=l.length(),h=o.ext??.02,d=l.clone().normalize(),u=new Xt(n,s,c+h*2,r,1,!o.caps,o.ridge?Math.PI:Math.PI+Math.PI/r),f=t.clone().add(e).multiplyScalar(.5);this.add(u,Zt(f,es(d,o.hint),o.sc?B(1,1,o.sc):null),a,o.part)}lathe(t,e,n,s,r={}){let a=new _s(t.map(([o,l])=>new _t(Math.max(o,1e-5),l)),e,r.arc?r.arc[0]:r.ridge?Math.PI:Math.PI+Math.PI/e,r.arc?r.arc[1]:Math.PI*2);this.add(a,s,n,r.part)}box(t,e,n,s={}){let r=new jt(t[0],t[1],t[2]);if(s.wedge){let a=r.attributes.position;for(let o=0;o<a.count;o++)a.getY(o)>0&&a.getZ(o)>0&&a.setY(o,a.getY(o)-s.wedge)}this.add(r,n,e,s.part)}cone(t,e,n,s,r,a,o={}){let l=new $e(n,s,r,1,!!o.open,o.ridge?Math.PI:Math.PI+Math.PI/r);l.translate(0,s/2,0),this.add(l,Zt(Le(t),es(Le(e),o.hint),o.sc?B(1,1,o.sc):null),a,o.part)}ball(t,e,n,s,r,a={}){let o=new xn(e,n,s);this.add(o,Zt(Le(t),a.q,a.s),r,a.part)}tube(t,e,n,s,r,a={}){let o=new va(new Ai(t.map(Le)),e,n,s,!1);this.add(o,Zt(),r,a.part)}quad(t,e,n,s,r,a={}){this.add(new Re(e,n),Zt(Le(t),r),s,a.part)}ribbon(t,e,n,s={}){let r=new Ai(t.map(Le)),a=s.segs||t.length*2,o=Le(s.hint||[0,0,1]),l=[],c=[];for(let u=0;u<=a;u++){let f=u/a,p=r.getPointAt(f),x=r.getTangentAt(f),g=new C().crossVectors(x,o).normalize().multiplyScalar(e*(s.taper?1-f*s.taper:1)/2);l.push(p.x-g.x,p.y-g.y,p.z-g.z,p.x+g.x,p.y+g.y,p.z+g.z),c.push(0,1-f,1,1-f)}let h=[];for(let u=0;u<a;u++){let f=u*2;h.push(f,f+1,f+2,f+1,f+3,f+2)}let d=new ae;d.setAttribute("position",new Ut(l,3)),d.setAttribute("uv",new Ut(c,2)),d.setIndex(h),this.add(d,Zt(),n,s.part)}done(){let t=this.p.tex(),e=new ie,n=0,s=hm({map:t}),r=hm({map:t,transparent:1,opacity:.5});for(let a in this.parts){let o=this.parts[a];if(!o.pos.length)continue;let l=new ae;l.setAttribute("position",new Ut(o.pos,3)),l.setAttribute("uv",new Ut(o.uv,2)),l.setAttribute("bone",new Ut(o.bn,1)),l.computeVertexNormals();let c=new gt(l,o.o.alpha?r:s);c.renderOrder=o.o.alpha?2:0,n+=o.pos.length/9,o.o.pivot&&(l.translate(-o.o.pivot.x,-o.o.pivot.y,-o.o.pivot.z),c.position.copy(o.o.pivot)),e.add(c),o.mesh=c}for(let a of this.fxs)e.add(a);return e.userData.tris=n,e.userData.atlas=this.p,e.userData.P=this.P,e}};function vv(i,t){let e=i.p.sub(it.HEAD),n=32,s=t.skin,r=t.hair,a=e.r;e.fill(s,6);for(let f=0;f<64;f++){let p=Math.min(Math.abs(f-n),64-Math.abs(f-n));if(p<12)for(let x=18;x<30;x++)e.mul(f,x,1.12+(x-18)*.01);if(p>9)for(let x=13;x<26;x++)e.mul(f,x,.95)}for(let f of[-1,1]){let p=n+f*16;e.rect(p-1,13,3,7,St(s,.86)),e.rect(p,14,1,5,St(s,.7)),e.set(p+f,13,St(s,.92))}if(r!==void 0){let f=t.part??-5;for(let p=0;p<64;p++){let x=Math.min(Math.abs(p-n),64-Math.abs(p-n)),g=x<9?(t.hairline??8.5)+(p-n===f,0):x<12?9.5:x<15?t.sideburn??16:x<19?11:Math.min(25,11+(x-19)*1.1);t.bald&&(g=x<15?Math.min(g,4):g);for(let m=0;m<g;m++)e.set(p,m,r,10);a()<.5&&e.set(p,Math.floor(g),St(r,1.1))}for(let p=0;p<40;p++){let x=a()*64,g=a()*7;e.line(x,g,x+a()*3-1.5,g+3,1,St(r,a()<.5?.75:1.25))}}let o=t.eyeY??15,l=t.brows||"flat",c=t.browC??St(r??3355443,.8);for(let f of[-1,1]){let p=n+f*4.5;t.shut&&t.shut===f?e.rect(p-1.5,o,4,1,St(s,.55)):(e.rect(p-1.5,o,4,2,15920870),e.rect(p-1.5+(f<0?2:0)+(t.look||0),o,2,2,t.iris??3877406),e.set(p-1.5+(f<0?2:0)+(t.look||0),o,1118481),e.rect(p-1.5,o-1,4,1,St(s,.45))),l==="angry"?(e.line(p-1.5*f*-1,o-2.5,p+1.5*f*-1,o-3.5,1,c),e.line(n+f*2,o-2,n+f*3,o-2.3,1,c),e.rect(n+f*7,o-4,1,1,c)):l==="raised"?(e.rect(p-1.5,o-4,4,1,c),e.set(p+f*2.5,o-3,c)):e.rect(p-1.5,o-3,4,1,c)}l==="angry"&&e.rect(n-1,o-3,2,2,St(s,.8)),e.rect(n,o+1,1,4,St(s,.82)),e.set(n-1,o+4,St(s,.6)),e.set(n+1,o+4,St(s,.6));let h=t.mouthY??21.5,d=St(s,.6),u=5905950;if(t.mouth==="grin"?(e.rect(n-3,h-1,7,3,u),e.rect(n-2,h-1,5,1,16052452),e.set(n-4,h-2,d),e.set(n+4,h-2,d),e.rect(n-1,h+1,3,1,11553352)):t.mouth==="smile"?(e.rect(n-3,h,7,1,u),e.set(n-4,h-1,d),e.set(n+4,h-1,d),e.rect(n-2,h+1,5,1,St(s,.85))):t.mouth==="frown"?(e.rect(n-2,h,5,1,d),e.set(n-3,h+1,d),e.set(n+3,h+1,d),e.rect(n-2,h+1.5,5,1,St(s,.9))):(e.rect(n-2,h,5,1,d),e.rect(n-2,h+1,5,1,St(s,.9))),t.stubble)for(let f=0;f<45;f++){let p=n-9+a()*18,x=20+a()*7;(Math.abs(p-n)>2||x>h+1)&&e.mul(p,x,.86)}if(t.wrinkles){e.rect(n-3,10,2,1,St(s,.8)),e.rect(n+2,10,2,1,St(s,.8));for(let f of[-1,1])e.line(n+f*2.5,o+4,n+f*3.5,h+1,1,St(s,.8))}e.shade(n-12,o+1,1,6,.9),e.shade(n+12,o+1,1,6,.9)}function Mv(i,t){let e=i.p.sub(it.HAIR),n=t.hair,s=e.r;e.fill(n,12);for(let r=0;r<46;r++){let a=s()*32,o=s()*16;e.line(a,o,a+(s()-.5)*2,o+3+s()*3,1,St(n,s()<.5?.72:1.28))}t.part!==null&&e.line(12.5,0,13.5,15,1,St(n,.6)),e.rect(0,14,32,2,St(n,.8))}function ge(i,t,e,n={}){let s=i.p.sub(t),r=s.r;s.fill(e,n.j??7);for(let a=0;a<t[3];a++)s.mul(t[2]*.5-.5+.5,a,.92),s.mul(0,a,.9);if(n.crease&&s.rect(Rn(t,4)-.5,0,1,t[3],St(e,.82)),n.cuff&&s.rect(0,t[3]-n.cuff[1],t[2],n.cuff[1],n.cuff[0],5),n.top&&s.rect(0,0,t[2],n.top[1],n.top[0],6),n.stains)for(let a=0;a<n.stains;a++)s.ell(r()*t[2],r()*t[3],1+r()*1.5,1+r()*2,St(e,.7)+656640,4);return s}function bv(i,t){let e=i.p.sub(it.HAND);e.fill(t,6);for(let n=3;n<14;n+=3)e.rect(n,0,1,7,St(t,.82));e.rect(0,7,16,1,St(t,.88)),e.rect(0,14,16,2,St(t,.9))}function Ps(i,t,e={}){let n=i.p.sub(it.SHOE);if(n.fill(t,6),n.rect(0,13,16,3,e.sole??St(t,.55)),n.rect(0,0,16,2,St(t,1.25)),e.stripes)for(let s of[4,8])n.line(s,3,s+3,11,1,e.stripes);if(e.laces)for(let s=3;s<10;s+=2)n.rect(5,s,6,1,e.laces)}var Sv={e:[.19,-.215,0],w:[.15,-.2,.045]},wv=[[0,.855],[.13,.865],[.168,.95],[.16,1.04],[.182,1.22],[.2,1.39],[.08,1.478]];function Is(i,t){let e={},n=t.skin;i.P=e,vv(i,t.face),t.face.hair!==void 0&&t.hairCap!==!1&&Mv(i,t.face),bv(i,n),i.bone=2;let s=B(0,1.648,.012);e.hc=s,i.lathe([[0,-.125],[.062,-.112],[.09,-.05],[.097,.035],[.084,.112],[0,.152]],t.headSegs||8,it.HEAD,Zt(s,null,B(1.04,1,1.08)),{ridge:1}),i.cone(s.clone().add(B(0,-.008,.095)),B(0,-.45,1),.015,.03,3,i.col(St(n,.84)),{open:1,ridge:1}),t.face.hair!==void 0&&t.hairCap!==!1&&i.lathe(t.hairPts||[[0,.163],[.07,.15],[.1,.098],[.103,.035]],t.hairSegs||8,it.HAIR,Zt(s.clone().add(B(0,0,-.006)),We(t.hairTilt??-.34,0,0),B(1,1,1.14)),{ridge:1}),i.seg(B(0,1.56,-.008),B(0,1.43,0),.05,.055,4,i.col(St(n,.9)),{ext:0}),i.bone=1;let r=t.torsoPts||wv,a=t.torsoSegs||6;e.ts=a,i.lathe(r,a,it.TORSO,Zt(B(0,0,0),null,B(t.torsoW||1,1,t.torsoZ||.62))),t.hem&&i.lathe(t.hemPts||[[.19,.8],[.172,.99]],a,it.HEM,Zt(B(0,0,-.005),null,B(t.torsoW||1,1,.68)),{arc:t.hemArc});let o=t.pose||{};for(let l of[1,-1]){let c=l>0?"L":"R",h=o.arms&&o.arms[c]||Sv,d=B(l*.19*(t.torsoW||1),1.418,0),u=d.clone().add(B(l*h.e[0],h.e[1],h.e[2])),f=u.clone().add(B(l*h.w[0],h.w[1],h.w[2])),p=l>0?3:5;i.bone=p,i.seg(d,u,.058,.05,4,it.ARMU,{ext:.025}),i.bone=p+1,i.seg(u,f,.05,.042,4,it.ARMF,{ext:.02});let x=(h.hd?Le(h.hd).multiply(B(l,1,1)):f.clone().sub(u)).normalize(),g=h.hand||{},m=g.hint?B(l*g.hint[0],g.hint[1],g.hint[2]):B(0,0,1),_=f.clone().addScaledVector(x,g.fist?.05:.075);if(h.hand!==!1)if(g.fist)i.box([.075,.09,.085],it.HAND,Zt(_,es(x,m)));else if(g.fingers){let v=es(x,m),M=f.clone().addScaledVector(x,.045);i.box([.03,.08,.085],it.HAND,Zt(M,v));let w=B(0,0,1).applyQuaternion(v),b=B(1,0,0).applyQuaternion(v);for(let T=0;T<4;T++){let L=M.clone().addScaledVector(x,.035).addScaledVector(w,(T-1.5)*.021);i.seg(L,L.clone().addScaledVector(x,.065-Math.abs(T-1.3)*.01).addScaledVector(b,g.curl||0),.0095,.008,3,i.col(n),{ext:.004})}let y=M.clone().addScaledVector(w,.045*(g.thumb||1)*l);i.seg(y,y.clone().addScaledVector(x,.04).addScaledVector(w,.025*(g.thumb||1)*l),.011,.009,3,i.col(n),{ext:.005})}else i.box([.032,.16,.085],it.HAND,Zt(_,es(x,m)));e["s"+c]=d,e["e"+c]=u,e["w"+c]=f,e["p"+c]=_,e["d"+c]=x}for(let l of[1,-1]){let c=l>0?"L":"R",h=o.legs&&o.legs[c]||{},d=B(l*.092,.93,0),u=d.clone().add(h.k?B(l*h.k[0],h.k[1],h.k[2]):B(l*.012,-.425,.02)),f=d.clone().add(h.a?B(l*h.a[0],h.a[1],h.a[2]):B(l*.02,-.84,-.012)),p=l>0?7:9;i.bone=p,i.seg(d,u,t.thighR||.088,t.kneeR||.07,4,it.LEGU,{ext:.02}),i.bone=p+1,i.seg(u,f,t.kneeR||.068,.052,4,it.LEGF,{ext:.015});let x=(h.yaw??.12)*l,g=t.foot||{};i.box([.1,.085,.255],l<0&&g.R||g.all||{def:it.SHOE,py:i.col(t.shoeTop??St(t.shoe??2105376,1.1))},Zt(f.clone().add(B(Math.sin(x)*.06,-.04,Math.cos(x)*.06)),We(0,x,0)),{wedge:.035}),e["h"+c]=d,e["k"+c]=u,e["a"+c]=f}return i.bone=-1,e}function _c(i,t){let e=it.TORSO,n=i.p.sub(e),s=Rn(e,t.segs||6),r=t.jacket,a=t.shirt??15658214;n.fill(r,7);for(let c=0;c<40;c++)n.mul(s+16,c,.9),n.mul(s-16,c,.9),n.mul(s+32,c,.94);let o=t.vBot??21;for(let c=0;c<o;c++){let h=Math.max(1,(t.vw??7)*(1-c/(o+1.5))+1);n.rect(s-h,c,h*2+1,1,a,4),n.set(s-h-1,c,St(r,.55)),n.set(s+h+1,c,St(r,.55)),n.set(s-h-2,c,St(r,1.35)),n.set(s+h+2,c,St(r,1.35))}if(n.rect(s-9,0,19,2,a,3),n.rect(s+14,0,36,2,St(r,.85)),t.tie==="long"){n.rect(s-1,1,3,2,t.tieC);for(let c=3;c<o+1;c++)n.rect(s-1+(t.tieSkew&&c>8?1:0),c,3,1,t.tieC,5);n.rect(s,o+1,1,1,t.tieC)}if(t.tie==="undone"&&(n.rect(s-3,1,7,1,a),n.line(s-2,1,s-3,9,1,t.tieC),n.line(s+2,1,s+3,8,1,t.tieC)),t.shirtBtn)for(let c=4;c<o;c+=4)n.set(s,c,St(a,.75));t.collarOpen&&(n.rect(s-2,1,5,3,t.skin),n.set(s,4,t.skin));let l=t.pants??r;if(n.rect(s,o,1,40-o,St(r,.6)),t.buttons)for(let c of t.buttons)n.rect(s+1,c,1,1,St(r,.45));if(t.open){for(let c=o;c<27;c++)n.rect(s-2,c,5,1,(t.untucked,a));t.belt&&n.rect(s-2,24,5,2,t.belt)}else t.belt&&n.rect(s-3,23,7,1,St(r,.7));if(n.rect(0,33,64,7,l,5),n.rect(s-1,34,3,6,St(l,.75)),t.pocketSq&&n.rect(s+8,9,3,1,16053490),t.badge&&(n.rect(s+7,8,4,2,15790314),n.set(s+8,8,3355443)),t.stains)for(let c=0;c<t.stains;c++){let h=n.r()*64,d=n.r()*33;n.ell(h,d,1+n.r()*1.5,1+n.r()*2,_v(n.get(h,d),5913116,.4),3)}for(let c=0;c<64;c++)n.mul(c,32,.8);return s}function xc(i,t,e,n,s={}){let r=i.p.sub(t),a=5,o=Rn(t,a);r.fill(2059050,10);for(let d=0;d<32;d++)Math.min(Math.abs(d-o),32-Math.abs(d-o))<4&&r.rect(d,10,1,22,St(3050042,1.15),6);r.rect(0,0,32,13,13215034,12),r.rect(0,12,32,1,9071132),r.rect(o-5,17,11,9,15326384,6),r.rect(o-5,17,11,1,13215034),r.rect(o-4,20,9,1,6969914),r.rect(o-3,22,7,1,10107434),r.rect(o-2,24,5,1,6969914);let l=.36,c=es(Le(n)),h=Le(e).clone().addScaledVector(Le(n).normalize(),-l*.78);return i.lathe([[0,0],[.043,.004],[.045,.19],[.019,.27],[.02,.34],[0,.345]],a,t,Zt(h,c),{part:s.part}),h.clone().addScaledVector(Le(n).normalize(),.345)}function um(i,t,e,n,s={}){let r=i.p.sub(t),a=5,o=Rn(t,a);r.fill(6961170,10);for(let l=0;l<32;l++)Math.min(Math.abs(l-o),32-Math.abs(l-o))<3&&r.rect(l,8,1,24,10115618,6);r.rect(0,0,32,4,14209728),r.rect(o-5,17,11,10,15259296,6),r.rect(o-3,19,7,2,11024932),r.rect(o-4,23,9,1,5917226),i.lathe([[0,0],[.037,.004],[.038,.16],[.015,.23],[.016,.29],[0,.292]],a,t,Zt(Le(e),es(Le(n))),{part:s.part})}function Pu(i,t,e,n={}){let s=new Dt().compose(Le(t),e,B(1,1,1)),r=i.col(8012834),a=i.col(13214266),o=i.col(11119792),l=(c,h,d)=>B(c,h,d).applyMatrix4(s);if(i.box([.035,.13,.045],r,s.clone().multiply(Zt(B(0,.02,0),We(.25,0,0)))),i.box([.05,.07,.06],a,s.clone().multiply(Zt(B(0,-.07,.015)))),i.seg(l(0,-.1,.025),l(0,-.3,.025),.017,.017,4,o,{ext:0}),i.box([.03,.035,.02],o,s.clone().multiply(Zt(B(0,-.04,.05)))),n.cork!==!1){let c=l(0,-.31,.025),h=c.clone().add(B(0,-.16,.01));i.ribbon([c,c.clone().add(B(0,-.08,.02)),h],.006,i.col(14207136),{segs:2}),i.seg(h,h.clone().add(B(0,-.045,0)),.017,.021,4,{def:i.col(13210714)},{ext:0,caps:1})}}function gm(i,t){i.add(new ys(.028,0),Zt(Le(t),We(.4,.3,0),B(1,.8,.8)),i.col(12066874)),i.add(new $e(.018,.04,3,1,!0),Zt(Le(t).add(B(.014,-.03,0)),We(0,0,.6)),i.col(3107626))}function Tv(i,t,e){for(let n of[-1,1])i.cone(Le(t),B(n,0,0),.024,.05,3,i.col(e),{hint:B(0,0,1)})}var Di={};Di.groom=function(i){let t=new Li(11),e=14852220,n=1842208,s={skin:e,hair:5189403,iris:4864554,brows:"flat",mouth:"flat",part:-4},r=i==="act",a=Is(t,{skin:e,face:s,hem:1,shoe:1381653,pose:r?{arms:{R:{e:[.13,.05,.17],w:[.04,.25,.02],hand:{fist:1}},L:{e:[.05,-.24,.17],w:[-.02,.02,.26],hand:{fist:1}}},legs:{L:{k:[.04,-.42,.06],a:[.08,-.83,.02],yaw:.25},R:{k:[.03,-.42,-.03],a:[.05,-.83,-.1],yaw:.1}}}:null});_c(t,{jacket:n,tie:null,pocketSq:1,buttons:[23],belt:1052688,pants:n,shirtBtn:1,vb:20}),ge(t,it.ARMU,n),ge(t,it.ARMF,n,{cuff:[15921386,3]}),ge(t,it.LEGU,n,{crease:1}),ge(t,it.LEGF,n,{crease:1});{let l=t.p.sub(it.HEM);l.fill(n,6),l.rect(Rn(it.HEM,6),0,1,16,St(n,.5)),l.rect(0,0,32,2,1052688),l.rect(Rn(it.HEM,6)-1,0,3,2,13158604)}Ps(t,1381653,{sole:657930}),Tv(t,[0,1.448,.094],921104),gm(t,[.105,1.33,.118]);{let l=t.p.sub(it.P3);l.fill(15921126,3),l.rect(0,0,32,1,8947848),l.text("GROOM",3,2,2236962),l.rect(0,8,32,16,7829367)}t.quad(B(.1,1.283,.124),.055,.018,[64,72,23,8],We(-.08,.38,-.12));{let l=t.p.sub(it.P4);l.fill(16184558,4);for(let c=0;c<32;c+=4)for(let h=c/4%2*3;h<64;h+=6)l.set(h,c,14473940);for(let c=0;c<64;c++)l.rect(c,30-(c%6<3?1:0),1,2,16777215);l.rect(0,0,64,2,16777215)}let o=a.hc.clone().add(B(0,.02,-.03));return t.lathe([[.065,.15],[.125,.03],[.16,-.12],[.215,-.36]],5,[0,96,64,15],Zt(o),{arc:[1.45,3.38],part:"veil"}),t.lathe([[.07,.14],[.14,0],[.19,-.17]],5,[0,112,64,16],Zt(o.clone().add(B(0,0,-.008))),{arc:[1.6,3.08],part:"veil"}),t.parts.veil.o.alpha=1,r?(xc(t,it.P1,a.pR.clone().add(B(0,.02,0)),B(.05,1,.3)),Pu(t,a.pL.clone().add(B(0,0,0)),new Ae().setFromUnitVectors(B(0,-1,0),B(.02,.05,1).normalize()),{cork:!1})):(xc(t,it.P1,a.pR.clone().add(B(0,.01,0)),B(-.35,.55,-.45)),Pu(t,B(.215,.88,.02),We(0,.2,.12))),t.done()};Di.manager=function(i){let t=new Li(12),e=14260862,n=2830914,s=i==="act",a=Is(t,{skin:e,face:{skin:e,hair:9342602,iris:3815994,brows:"angry",mouth:"frown",wrinkles:1,part:-5,hairline:7.5,browC:6974056},hem:1,torsoW:1.08,torsoZ:.66,torsoSegs:8,shoe:1315860,thighR:.093,pose:s?{arms:{R:{e:[.1,-.2,.15],w:[-.06,.06,.2],hand:{fist:1}},L:{e:[.16,.12,.12],w:[.02,.24,.06],hd:[.05,1,.25],hand:{fingers:1,hint:[1,0,0],thumb:-1}}},legs:{L:{k:[.1,-.38,.05],a:[.17,-.81,.04],yaw:.3},R:{k:[.06,-.4,0],a:[.13,-.82,-.06],yaw:.15}}}:{arms:{R:{e:[.14,-.24,.1],w:[.02,-.18,.17],hand:{fist:1}}}}});_c(t,{jacket:n,tie:"long",tieC:1184276,badge:1,buttons:[24],segs:8,pants:n,vb:21,vw:6});{let p=t.p.sub(it.TORSO),x=Rn(it.TORSO,8);p.line(x+21,0,x+22,6,1,2763306)}ge(t,it.ARMU,n),ge(t,it.ARMF,n,{cuff:[15658730,2]}),ge(t,it.LEGU,n,{crease:1}),ge(t,it.LEGF,n,{crease:1});{let p=t.p.sub(it.HEM);p.fill(n,6),p.rect(Rn(it.HEM,8),0,1,16,St(n,.5))}Ps(t,1447446,{sole:657930}),t.ribbon([[0,1.43,.1],[0,1.3,.124],[0,1.13,.118]],.04,t.col(1118483),{segs:2,taper:.2});let o=a.hc.clone().add(B(.1,-.005,-.005));t.cone(o,B(1,-.2,0),.012,.02,3,t.col(14211280),{open:1}),t.tube([o.clone().add(B(-.005,-.02,-.01)),o.clone().add(B(-.02,-.09,-.04)),B(.07,1.42,-.09),B(.1,1.33,-.12)],4,.004,3,t.col(14211280));{let p=t.p.sub(it.P12);p.fill(16052970,5),p.text("VENUE",4,6,2236962),p.text("BAR",2,13,2236962),p.text("TAB",16,13,2236962);for(let x=21;x<44;x+=3)p.rect(2,x,14,1,9079434),p.rect(20,x,9,1,6974058);p.rect(2,45,27,1,3355443),p.text("19150",8,47,2236962),p.rect(2,53,28,8,13116446),p.rect(3,54,26,6,16052970),p.text("OVERDUE",2,55,13116446),p.rect(0,0,32,3,10132126)}let l=t.col(9277590),c=a.pR,h=s?B(.25,.1,1).normalize():B(-.15,0,1).normalize(),d=s?c.clone().add(B(.06,.12,.06)):c.clone().add(B(-.05,.12,.04)),u=es(B(0,1,0),B(s?-.35:-.15,0,1)),f=new Dt().compose(d,u,B(1,1,1));t.box([.5,.74,.025],{pz:it.P12,def:l},f.clone().multiply(Zt(B(0,0,.012)))),t.box([.54,.78,.02],l,f),t.box([.16,.05,.04],t.col(12106688),f.clone().multiply(Zt(B(0,.39,.03)))),t.seg(B(-.05,.41,.03).applyMatrix4(f),B(.05,.41,.03).applyMatrix4(f),.025,.025,6,t.col(12106688),{ext:0,hint:B(0,0,1).applyQuaternion(u)});for(let p of[-.12,.12])t.seg(B(-.06,p,-.05).applyMatrix4(f),B(.06,p,-.05).applyMatrix4(f),.014,.014,4,t.col(6964262),{ext:0});return t.done()};Di.crasher=function(i){let t=new Li(13),e=14918787,n=3356219,s=i==="act",r={skin:e,hair:5913122,iris:4861984,brows:"raised",mouth:"grin",stubble:1,part:6},a={def:it.P3,py:t.col(15000284),ny:t.col(12105392)},o=Is(t,{skin:e,face:r,hem:1,torsoSegs:8,shoe:5911584,shoeTop:6962726,hairPts:[[0,.175],[.08,.158],[.11,.095],[.11,.028]],hairTilt:-.25,foot:{R:a},pose:s?{arms:{R:{e:[.12,.24,.04],w:[-.02,.22,-.04],hand:{fist:1}},L:{e:[.06,-.25,.13],w:[-.17,.06,.13],hand:{fist:1}}},legs:{L:{k:[.13,-.36,.1],a:[.21,-.8,.06],yaw:.4},R:{k:[.08,-.37,-.05],a:[.17,-.82,-.12],yaw:.3}}}:null});_c(t,{jacket:n,tie:"long",tieC:2892834,tieSkew:1,open:1,belt:2759186,segs:8,pants:n,vb:20,vw:7.5,stains:9}),ge(t,it.ARMU,n,{stains:3}),ge(t,it.ARMF,n,{cuff:[15526112,2],stains:2}),ge(t,it.LEGU,n,{crease:1,stains:3}),ge(t,it.LEGF,n,{crease:1,cuff:[St(n,1.25),5],stains:2}),t.p.sub(it.LEGF).rect(0,19,32,1,St(n,.7));{let c=t.p.sub(it.HEM);c.fill(n,6),c.rect(Rn(it.HEM,8),0,1,16,St(n,.5)),c.speck(10,4864554,2)}Ps(t,5911584,{sole:2759184});{let c=t.p.sub(it.P3);c.fill(15263456,5),c.rect(0,3,32,1,9079434),c.rect(0,5,32,1,12075072),c.rect(0,20,32,4,12105392),c.speck(14,11577496,2)}t.ribbon([[0,1.43,.098],[.01,1.3,.13],[.025,1.12,.128]],.038,t.col(2761248),{segs:2,taper:.25});{let c=t.p.sub(it.P4);c.fill(13781290,6);for(let h=-64;h<32;h+=6)c.line(0,h,64,h+40,1.5,15774778);c.rect(0,0,64,2,9054746)}if(s){let c=o.pR.clone().add(B(0,.05,0));t.part("flail",{pivot:c});let h=[c,c.clone().add(B(-.12,.12,0)),c.clone().add(B(-.28,.1,.05)),c.clone().add(B(-.42,.2,0)),c.clone().add(B(-.56,.12,-.05)),c.clone().add(B(-.68,.24,0))];t.ribbon(h,.055,it.P4,{segs:12,hint:[0,.3,1],taper:.4,part:"flail"}),um(t,it.P1,o.pL.clone().add(B(-.02,-.1,0)),B(-.45,1,.35))}else{um(t,it.P1,o.pL.clone().add(B(0,-.12,0)),B(.2,1,.15));let c=o.pR.clone().add(B(0,-.02,0));t.ribbon([c,c.clone().add(B(-.02,-.12,.03)),c.clone().add(B(.02,-.26,.01)),c.clone().add(B(-.01,-.4,.03))],.05,it.P4,{segs:8,hint:[1,0,0],taper:.4})}let l=t.done();if(s){let c=t.parts.flail.mesh;l.userData.tick=h=>{c.rotation.set(Math.sin(h*5)*.25,h*7,Math.cos(h*5)*.2)}}return l};Di.photo=function(i){let t=new Li(14),e=14721150,n=i==="act",s=8353106,r=9865060,a=15658216,l=Is(t,{skin:e,face:{skin:e,hair:6044192,iris:4861984,brows:"flat",mouth:"smile",part:-4,shut:n?-1:0},torsoSegs:8,shoe:7236190,shoeTop:9077878,pose:n?{arms:{R:{e:[.12,-.17,.2],w:[-.2,.2,.08],hd:[-.2,.6,.4],hand:{fist:1}},L:{e:[.14,-.16,.2],w:[-.17,.22,.06],hd:[-.3,.6,.3],hand:{fist:1}}},legs:{L:{k:[.06,-.4,.06],a:[.11,-.82,0],yaw:.3},R:{k:[.04,-.42,-.02],a:[.07,-.83,-.1],yaw:.15}}}:null});{let f=it.TORSO,p=t.p.sub(f),x=Rn(f,8);p.fill(s,9);for(let g=0;g<24;g++){let m=Math.max(1.5,4.5-g*.12);p.rect(x-m,g,m*2+1,1,a,4)}p.rect(x-8,0,17,2,a,3);for(let g of[-1,1])for(let[m,_]of[[6,5],[13,6]])p.rect(x+g*6-2.5,m,5,_,St(s,.9)),p.rect(x+g*6-2.5,m,5,1,St(s,.7));for(let g=0;g<40;g++)p.mul(x+16,g,.9),p.mul(x-16,g,.9);for(let g=0;g<64;g+=3)p.rect(g,23,2,1,St(s,.75));p.rect(0,24,64,2,3024416),p.rect(x-1,24,3,2,10132122),p.rect(0,26,64,14,r,6),p.rect(x,27,1,8,St(r,.7)),p.line(x-12,0,x+9,23,1.5,2761760),p.line(x+12,0,x-9,23,1.5,2761760),p.line(x+20,0,x+44,22,1.5,2761760),p.line(x+44,0,x+20,22,1.5,2761760)}ge(t,it.ARMU,a,{j:5}),ge(t,it.ARMF,a,{j:5,cuff:[St(a,.9),2]});{let f=ge(t,it.LEGU,r,{crease:1});for(let p of[0,16])f.rect(p+2,7,8,9,St(r,.9)),f.rect(p+2,7,8,2,St(r,.75))}ge(t,it.LEGF,r,{crease:1}),Ps(t,8025190,{sole:3814960,laces:13156520});for(let f of[1,-1])t.box([.03,.12,.1],{def:t.col(St(r,.88)),px:it.LEGU,nx:it.LEGU},Zt(l["h"+(f>0?"L":"R")].clone().lerp(l["k"+(f>0?"L":"R")],.55).add(B(f*.085,0,0))));{let f=t.p.sub(it.P1);f.fill(2763308,8),f.rect(2,2,28,10,9343126,6),f.rect(4,4,6,4,4868688),f.rect(20,4,8,2,13158600),f.ell(16,22,7,7,1118484),f.ell(16,22,4,4,3824250),f.set(14,20,14741759)}let c=(f,p)=>{let x=new Dt().compose(f,p,B(1,1,1)),g=(m,_,v)=>B(m,_,v).applyMatrix4(x);return t.box([.16,.1,.07],{def:t.col(2500138),py:t.col(10132642),pz:[96,32,32,14]},x),t.seg(g(-.015,0,.045),g(-.015,0,.13),.045,.04,6,{def:t.col(1842206)},{ext:0,caps:1,hint:B(0,1,0).applyQuaternion(p)}),t.add(new ai(.036,6),Zt(g(-.015,0,.137),p),[100,44,24,20]),t.box([.03,.04,.03],t.col(2236964),x.clone().multiply(Zt(B(.03,.07,0)))),t.box([.075,.055,.06],{def:t.col(2763308),pz:t.col(16447200)},x.clone().multiply(Zt(B(.03,.115,.005)))),g(.03,.115,.04)},h;if(n){let f=l.pR.clone().lerp(l.pL,.5).add(B(0,.02,.03));h=c(f,We(-.08,0,0))}else h=c(B(-.09,1.13,.16),We(0,-.15,0));t.ribbon(n?[B(-.08,1.2,.1),B(-.12,1.08,.14),B(-.06,.98,.15)]:[B(.09,1.38,.12),B(-.02,1.24,.15),B(-.09,1.18,.16)],.022,t.col(1842206),{segs:3,hint:[0,0,1]});{let f=t.p.sub(it.P2);f.fill(2894894,8),f.rect(0,0,32,12,2236964),f.rect(0,12,32,1,1118481),f.rect(13,10,6,4,9079434),f.rect(4,18,24,2,9051678)}t.box([.08,.17,.2],{def:it.P2,py:t.col(2236964)},Zt(B(.23,.86,.02),We(0,.1,.08))),t.box([.09,.04,.21],t.col(1973792),Zt(B(.235,.95,.02),We(0,.1,.08)));let d=t.done(),u=new gt(new Re(.3,.3),new de({map:Ev(),transparent:!0,depthWrite:!1,blending:Ji,color:16773824}));return u.position.copy(h).add(B(0,0,.03)),u.renderOrder=3,u.userData.fx=1,d.add(u),d.userData.tick=(f,p)=>{let x=n?f%2.2<.18?1:.25:f%3<.15?.8:0;u.visible=x>0,u.scale.setScalar(.35+x*.75),u.material.opacity=x,p&&u.quaternion.copy(p.quaternion)},d};Di.caterer=function(i){let t=new Li(15),e=14260338,n=i==="act",s=15789800,a=Is(t,{skin:e,face:{skin:e,hair:2760216,iris:3811870,brows:"flat",mouth:"grin",hairline:12,sideburn:17},hairCap:!1,torsoSegs:6,shoe:1973790,pose:n?{arms:{R:{e:[.13,.15,-.02],w:[-.03,.22,.05],hand:{fist:1}},L:{e:[.1,-.25,.08],w:[.02,-.02,.25],hand:{hint:[1,0,0]}}},legs:{L:{k:[.1,-.38,.04],a:[.17,-.81,.02],yaw:.3},R:{k:[.06,-.4,-.02],a:[.12,-.82,-.1],yaw:.2}}}:{arms:{R:{e:[.2,-.18,.04],w:[.15,-.13,.12],hand:{fingers:1,hint:[1,0,0],thumb:-1}}}}});{let h=it.TORSO,d=t.p.sub(h),u=Rn(h,6);d.fill(s,6);for(let f=0;f<40;f++)d.mul(u+16,f,.92),d.mul(u-16,f,.92);d.line(u-6,2,u+3,10,1,St(s,.8)),d.line(u+3,10,u+3,26,1,St(s,.8));for(let f of[-4.5,4.5])for(let p of[5,10,15,20])d.rect(u+f,p,2,2,10132122);d.rect(0,24,64,2,St(s,.85)),d.rect(0,33,64,7,3355443)}ge(t,it.ARMU,s,{j:5}),ge(t,it.ARMF,s,{j:5,cuff:[St(s,.9),3]});for(let h of[it.LEGU,it.LEGF]){let d=t.p.sub(h);for(let u=0;u<24;u++)for(let f=0;f<32;f++)d.set(f,u,((f>>1)+(u>>1))%2?3815996:14211286,8)}Ps(t,1973790,{sole:921102}),t.seg(B(0,1.49,0),B(0,1.43,0),.066,.072,6,t.col(15131870),{ext:0});{let h=t.p.sub(it.HAIR);h.fill(16052974,4);for(let d=0;d<32;d+=4)h.rect(d,0,1,12,14210768);h.rect(0,13,32,3,15131870)}let o=a.hc;t.seg(o.clone().add(B(0,.21,-.012)),o.clone().add(B(0,.06,-.01)),.1,.104,8,it.HAIR,{ext:0,hint:B(0,0,1)}),t.lathe([[0,.27],[.11,.24],[.125,.17],[.095,.13]],8,[64,0,32,10],Zt(o.clone().add(B(0,.06,-.012))));{let h=t.p.sub(it.HEM);h.fill(15921386,5),h.speck(4,14206128,1),h.rect(0,0,32,2,St(s,.85))}t.lathe([[.215,.5],[.2,.8],[.175,1]],6,it.HEM,Zt(B(0,0,0),null,B(1.03,1,.85)),{arc:[-1.55,3.1]});{let h=t.p.sub(it.P3);h.fill(15261900,6);for(let d of[16,19])h.rect(0,d,32,1,11565136)}t.box([.012,.26,.11],{def:it.P3},Zt(B(.205,.84,.07),We(0,-.5,.05)));{let h=t.p.sub(it.P2);h.fill(12106946,10),h.ell(16,16,13,13,13159634,8),h.speck(8,15264494,1)}let l=(h,d)=>{t.add(new Xt(.24,.22,.025,8,1,!1,Math.PI/8),Zt(h,d),{def:t.col(10133156),py:it.P2})};if(n){let h=a.pL.clone().add(B(0,.03,.08));l(h,We(0,.3,0));{let u=t.p.sub(it.P5);u.fill(15657696,5),u.rect(0,0,64,8,13134374,10),u.speck(8,9058834,2,0,0,64,8)}for(let[u,f]of[[-.09,-.06],[.09,-.07],[0,.09]]){let p=h.clone().add(B(u,.012,f));t.lathe([[0,0],[.042,0],[.062,.045],[0,.04]],5,it.P5,Zt(p,We(0,.3,0)))}{let u=t.p.sub(it.P1);u.fill(6978106,10);for(let f=4;f<32;f+=5)u.rect(0,f,32,1,3820062);for(let f=0;f<32;f+=6)u.rect(f,0,1,32,3820062);u.ell(16,16,5,7,14190122,10)}let d=a.pR.clone().add(B(0,.07,.02));t.ball(d,.06,5,4,it.P1,{s:B(1,1.25,1)}),t.box([.035,.05,.035],t.col(8026736),Zt(d.clone().add(B(0,.08,0)))),t.box([.012,.09,.03],t.col(9079424),Zt(d.clone().add(B(.035,.04,0)),We(0,0,-.2)))}else l(a.pR.clone().add(B(-.06,0,.07)),We(0,.2,.12));let c=t.done();if(n){let h=Av(a.pL.clone().add(B(0,.08,.08)));c.add(h),c.userData.tick=d=>h.userData.tick(d)}return c};Di.bestman=function(i){let t=new Li(16),e=14852220,n=1776415,s=i==="act",a=Is(t,{skin:e,face:{skin:e,hair:5912608,iris:4863008,brows:"raised",mouth:s?"grin":"smile",part:-3},hem:1,torsoSegs:8,shoe:1381653,pose:s?{arms:{R:{e:[.08,-.25,.15],w:[-.13,.02,.16],hand:{fist:1}},L:{e:[.06,-.22,.17],w:[-.19,.12,.08],hand:{fist:1}}},legs:{L:{k:[.08,-.4,.06],a:[.15,-.82,.03],yaw:.3},R:{k:[.06,-.41,-.03],a:[.12,-.83,-.1],yaw:.2}}}:null});_c(t,{jacket:n,tie:"undone",tieC:789518,collarOpen:1,skin:e,pocketSq:1,buttons:[23],pants:n,segs:8,vb:20,belt:1}),ge(t,it.ARMU,n),ge(t,it.ARMF,n,{cuff:[15921386,3]}),ge(t,it.LEGU,n,{crease:1}),ge(t,it.LEGF,n,{crease:1});{let c=t.p.sub(it.HEM);c.fill(n,6),c.rect(Rn(it.HEM,8),0,1,16,St(n,.5))}Ps(t,1381653,{sole:657930});for(let c of[-1,1])t.ribbon([[c*.03,1.455,.085],[c*.045,1.38,.11],[c*.05,1.31,.12]],.022,t.col(789518),{segs:2});gm(t,[.1,1.34,.122]),Pu(t,B(.215,.88,.02),We(0,.2,.12));let o;if(s){let c=a.pR.clone().lerp(a.pL,.5);o=xc(t,it.P1,c.clone().add(B(-.03,.12,.02)),B(-.35,1,.25))}else o=xc(t,it.P1,a.pR.clone().add(B(0,.01,0)),B(-.35,.55,-.45));let l=t.done();if(s){let c=Rv(o,B(-.35,1,.25).normalize());l.add(c),l.userData.tick=h=>c.userData.tick(h)}return l};Di.dj=function(i){let t=new Li(17),e=14721148,n=8015790,s=i==="act",r=5072259,o=Is(t,{skin:e,face:{skin:e,hair:6044190,iris:4861984,brows:"flat",mouth:"grin",part:-3},torsoSegs:6,shoe:3815998,shoeTop:4868688,thighR:.098,kneeR:.064,pose:s?{arms:{R:{e:[.14,-.02,.2],w:[.1,.02,.25],hand:{fingers:1,curl:-.02,hint:[1,0,0]}},L:{e:[.06,-.27,.04],w:[.04,-.25,.06],hand:{fist:1}}},legs:{L:{k:[.06,-.4,.05],a:[.11,-.82,0],yaw:.3},R:{k:[.05,-.41,-.02],a:[.09,-.83,-.1],yaw:.2}}}:null});{let x=it.TORSO,g=t.p.sub(x),m=Rn(x,6);g.fill(n,8);for(let v=0;v<40;v++)g.mul(m+16,v,.88),g.mul(m-16,v,.88);g.rect(m-5,0,11,2,St(n,.75)),g.rect(m-3,0,7,1,e);let _=14200904;g.line(m-6,8,m-3,5,1,_),g.line(m-3,5,m-2,11,1,_),g.line(m-1,7,m+2,6,1,_),g.line(m+2,6,m,11,1,_),g.line(m+3,8,m+6,6,1,_),g.line(m+5,6,m+5,12,1,_);for(let v of[-1,1])g.rect(m+v*7-1,0,2,19,3811870),g.rect(m+v*7+32-1,0,2,22,3811870);g.rect(0,22,64,1,St(n,.7)),g.rect(0,23,64,17,r,8),g.rect(0,23,64,2,St(r,.8)),g.rect(m,25,1,8,St(r,.7))}ge(t,it.ARMU,e,{top:[n,12],j:5}),t.p.sub(it.ARMU).rect(0,11,16,1,St(n,.75)),ge(t,it.ARMF,e,{j:5});{let x=ge(t,it.LEGU,r,{j:10});x.rect(0,20,32,4,St(r,1.12)),x.speck(20,St(r,1.2),1)}ge(t,it.LEGF,e,{cuff:[15526628,7],j:5}),Ps(t,3815998,{sole:14211280,stripes:15263968});for(let x of["L","R"])t.seg(o["s"+x].clone().lerp(o["e"+x],-.05),o["s"+x].clone().lerp(o["e"+x],.5),.074,.07,4,t.col(n),{ext:0});let l=B(0,1.43,0);t.tube([l.clone().add(B(-.1,.03,-.02)),l.clone().add(B(-.04,0,-.11)),l.clone().add(B(.04,0,-.11)),l.clone().add(B(.1,.03,-.02))],4,.014,3,t.col(3815996));for(let x of[-1,1])t.seg(l.clone().add(B(x*.1,.03,.01)),l.clone().add(B(x*.105,.03,.07)),.045,.045,5,{def:t.col(5789788)},{ext:0,caps:1,hint:B(0,1,0)});{let x=t.p.sub(it.P1);x.fill(6974576,8),x.rect(2,2,28,6,2763306),x.rect(4,3,20,4,14205040);for(let g=5;g<23;g+=2)x.rect(g,4,1,2,3815978);x.ell(10,20,7,7,2763308),x.ell(10,20,3,3,4868686);for(let[g,m]of[[22,14],[27,14],[22,20]])x.ell(g,m,1.8,1.8,1973790);x.rect(21,25,3,3,13122090),x.rect(26,25,3,3,3844170)}t.box([.2,.15,.08],{def:t.col(5921888),pz:it.P1},Zt(B(0,1.17,.17)));{let x=t.p.sub(it.P2);x.fill(3815996,8),x.rect(0,0,32,32,2763308),x.ell(16,17,12,12,1710620),x.ell(16,17,8,8,4868686),x.ell(16,17,3,3,2763306);for(let[g,m]of[[2,2],[29,2],[2,29],[29,29]])x.rect(g-1,m-1,3,3,9079438)}let c=B(-.245,.86,.03);t.box([.13,.26,.24],{nx:it.P2,def:t.col(3355446),py:t.col(2763308)},Zt(c,We(0,-.15,0)));let h=t.col(1973792);t.tube([B(.07,1.12,.2),B(.1,1,.19),B(.13,.85,.15),B(.16,.73,.16)],5,.009,3,h),t.cone(B(.16,.73,.16),B(0,-1,0),.008,.04,3,t.col(13152352),{open:1});let d=o.pL,u=[];for(let x=0;x<=10;x++){let g=x/10*Math.PI*2*1.2;u.push(d.clone().add(B(.02+Math.sin(g)*.05,-.04-(1-Math.cos(g))*.11-x*.008,.03+Math.cos(g)*.03)))}t.tube(u,7,.009,3,h),t.cone(u[10],B(0,-1,0),.008,.04,3,t.col(13152352),{open:1});let f=t.done(),p=Cv(c.clone().add(B(-.08,0,0)));return f.add(p),f.userData.tick=x=>p.userData.tick(x,s),f};var wr=null;function Ev(){if(wr)return wr;let i=32,t=new Uint8Array(i*i*4);for(let e=0;e<i;e++)for(let n=0;n<i;n++){let s=n-15.5,r=e-15.5,a=Math.hypot(s,r)/15.5,o=Math.max(0,1-a),l=Math.max(0,1-Math.min(Math.abs(s),Math.abs(r))/1.5)*Math.max(0,1-a*1.1),c=Math.min(1,o*o*1.2+l);t.set([255,255,255,Math.round(c*255)],(e*i+n)*4)}return wr=new zn(t,i,i,Ge),wr.magFilter=se,wr.needsUpdate=!0,wr}function Av(i){let t=new ie,e=new de({color:16777215,transparent:!0,opacity:.45,depthWrite:!1});for(let n=0;n<9;n++){let s=new gt(new jt(.03,.03,.03),e);s.userData.k=n,t.add(s)}return t.userData.fx=1,t.userData.tick=n=>t.children.forEach((s,r)=>{let a=(n*.5+r/9)%1,o=r%3;s.position.set(i.x+[-.09,.09,0][o]+Math.sin(n*2+r)*.02,i.y+a*.35,i.z+[-.06,-.07,.09][o]),s.scale.setScalar(1+a*1.5),s.rotation.y=n+r}),t}function Rv(i,t){let e=new ie,n=new de({color:16183510}),s=mm(7),r=[];for(let a=0;a<14;a++){let o=new gt(new jt(.022,.022,.022),n);r.push({b:o,o:a/14,s:B(s()-.5,s()-.5,s()-.5).multiplyScalar(.5)}),e.add(o)}return e.userData.fx=1,e.userData.tick=a=>r.forEach(o=>{let l=(a*.9+o.o)%1,c=t.clone().add(o.s).normalize();o.b.position.copy(i).addScaledVector(c,l*.45).add(B(0,-l*l*.25,0)),o.b.scale.setScalar(1.4-l)}),e}function Cv(i){let t=new ie,e=[];for(let n=0;n<3;n++){let s=new de({color:13215999,transparent:!0,depthWrite:!1,side:Ee}),r=new gt(new Ri(.9,1,10,1),s);r.rotation.y=-Math.PI/2,r.position.copy(i),e.push(r),t.add(r)}return t.userData.fx=1,t.userData.tick=(n,s)=>e.forEach((r,a)=>{let o=(n*.7+a/3)%1;r.visible=s!==!1,r.scale.setScalar(.08+o*.5),r.material.opacity=(1-o)*.8,r.position.x=i.x-o*.15}),t}var dm=["root","torso","head","armUL","armFL","armUR","armFR","thighL","shinL","thighR","shinR"],Pv=[-1,0,1,1,3,1,5,0,7,0,9];function Iv(i,t,e){let n=e.clone().sub(t),s=Math.max(0,Math.min(1,i.clone().sub(t).dot(n)/Math.max(n.lengthSq(),1e-9)));return i.distanceTo(t.clone().addScaledVector(n,s))}function Lv(i){let t=i.userData.P;if(!t)return i;let e=[B(0,0,0),B(0,.93,0),B(0,1.45,0),t.sL,t.eL,t.sR,t.eR,t.hL,t.kL,t.hR,t.kR],n=[null,[B(0,.8,0),B(0,1.45,0),.2],[B(0,1.5,0),B(0,1.85,0),.12],[t.sL,t.eL,.06],[t.eL,t.pL,.06],[t.sR,t.eR,.06],[t.eR,t.pR,.06],[t.hL,t.kL,.09],[t.kL,t.aL,.07],[t.hR,t.kR,.09],[t.kR,t.aR,.07]],s=h=>{let d=1,u=1e9;for(let f=1;f<n.length;f++){let[p,x,g]=n[f],m=Iv(h,p,x)-g;m<u&&(u=m,d=f)}return d},r=dm.map((h,d)=>{let u=new ie;return u.name=h,u});r.forEach((h,d)=>{let u=Pv[d];h.position.copy(e[d]),u>=0&&(h.position.sub(e[u]),r[u].add(h))});let a=h=>{let d=new ie;return d.position.copy(e[h]).multiplyScalar(-1),r[h].add(d),d};i.userData.tick?.(0),i.updateMatrixWorld(!0);let o=[...i.children],l=B(0,0,0),c=[B(0,0,0),B(0,0,0),B(0,0,0)];for(let h of o){if(i.remove(h),!(h.isMesh&&!h.userData.fx&&h.position.lengthSq()<1e-12&&h.geometry.attributes.bone)){let m=new Ye().setFromObject(h);m.isEmpty()&&m.setFromCenterAndSize(h.position,B(0,0,0)),a(s(m.getCenter(l))).add(h);continue}let u=h.geometry,f=u.attributes.position,p=u.attributes.bone,x=["position","normal","uv"],g=new Map;for(let m=0;m<f.count;m+=3){let _=p.getX(m);_<0&&(c.forEach((v,M)=>v.fromBufferAttribute(f,m+M)),_=s(l.copy(c[0]).add(c[1]).add(c[2]).multiplyScalar(1/3))),g.has(_)||g.set(_,[]),g.get(_).push(m)}for(let[m,_]of g){let v=new ae;for(let w of x){let b=u.attributes[w];if(!b)continue;let y=new Float32Array(_.length*3*b.itemSize),T=0;for(let L of _)for(let A=0;A<3;A++)for(let P=0;P<b.itemSize;P++)y[T++]=b.getComponent(L+A,P);v.setAttribute(w,new nn(y,b.itemSize))}v.computeBoundingSphere();let M=new gt(v,h.material);M.renderOrder=h.renderOrder,a(m).add(M)}u.dispose()}return i.add(r[0]),i.userData.bones=Object.fromEntries(dm.map((h,d)=>[h,r[d]])),i}function Dv(i,t,e={}){let n=Di[i](t||"act");return n.name=i,e.rig?Lv(n):n}fm.PC={build:Dv,SNAP:pm,ids:Object.keys(Di)};var Iu=fm.PC;var xm=Math.PI/2-.01,yc=1,_m=1777712,ym=.075,Lu=256,vm=11,Du=600,Nv={0:{id:"frank"},1:{id:"footlong"},2:{id:"bruiser"},3:{id:"corndog"},4:{id:"lasso"},5:{id:"wiener"},6:{id:"bomber"},9:{id:"dogfather",height:3.8}},Uv=40,Fv=2.2,di=15,Ds={MAX_HZ:3,MAX_STRIDE:3,MAX_THIGH:.9,STILL:.3,MOVE:.5,HOLD:.35},Ov={wiener:{MAX_HZ:4,MAX_THIGH:1.05}},Mm={frank:.55,footlong:.5,bruiser:.72,corndog:.5},bm=.93,Nu=14,fi=new C,Mn=new Dt,vc=new Dt,Ya=new Ae,Er=new sn,ns=new C(1,1,1),Ls=new Ot,Sm=new C,Uu=new C,wm=Array.from({length:13},()=>new Dt);function Bv(i,t){switch(i){case Ir:case to:case Oi:return"walk";case os:case Xc:case Wc:return"attack";case eo:return t==="attack"?"attack":"idle";default:return"idle"}}function kv(i,t){let e=ei.NAMES.map(()=>new we),n=1/240,s=null,r=0,a=0,o=0;for(let h=0;h<=4/n;h++){ei.pose(e,"walk",h*n,i);let d=e[6].rotation.x;o=Math.max(o,Math.abs(d)),s!==null&&(r+=Math.abs(d-s)/n,a++),s=d}let l=r/a,c={...Ds,...Ov[i.id]};return{speed:i.joints[6].y*t*l,hz:l/(4*(o||1)),thigh:o,maxHz:c.MAX_HZ,maxThigh:c.MAX_THIGH}}function zv(i){let t=i.attributes.skinIndex,e=new Map,n=["position","normal","uv","color"].filter(r=>i.attributes[r]),s=new Map;for(let r=0;r<t.count;r+=3){let a=t.getX(r);s.has(a)||s.set(a,[]),s.get(a).push(r)}for(let[r,a]of s){let o=new ae;for(let l of n){let c=i.attributes[l],h=new Float32Array(a.length*3*c.itemSize),d=0;for(let u of a)for(let f=0;f<3;f++)for(let p=0;p<c.itemSize;p++)h[d++]=c.getComponent(u+f,p);o.setAttribute(l,new nn(h,c.itemSize))}o.computeBoundingSphere(),e.set(r,o)}return e}var Je=(i,t,e)=>i+(t-i)*e,$a=i=>i*i*(3-2*i),Cn=i=>Math.min(1,Math.max(0,i)),Pn={rest:{p:[.27,-.3,-.5],r:[-.5,0,.25]},charge:{p:[.36,-.06,-.4],r:[.45,0,-.65]},lightFrom:{p:[.3,-.04,-.5],r:[.15,0,.35]},lightTo:{p:[-.15,-.34,-.52],r:[-1.2,0,1.25]},heavyFrom:{p:[.46,-.14,-.5],r:[-.35,0,-1.45]},heavyTo:{p:[-.42,-.16,-.55],r:[-.35,0,1.45]},block:{p:[.06,-.2,-.5],r:[0,0,1.45]},push:{p:[.06,-.18,-.72],r:[0,0,1.45]},down:{p:[.3,-.8,-.4],r:[-1,0,.3]}},Tm=new C(.36,-.62,.05),Hv={p:[.2,-.2,-.4],r:[0,0,0]},Mc=class{constructor(t,e,n){this.hud=e,this.sound=n,this.renderer=new oc({canvas:t,antialias:!1}),this.renderer.setPixelRatio(1),this.ps1=new hc(this.renderer),this.scene=new fs,this.scene.background=new Ot(_m),this.scene.fog=new ra(_m,8,58),this.camera=new en(80,1,.03,400),this.camera.rotation.order="YXZ",this.scene.add(this.camera),this.clock=new Aa,this.effects=[],this.mode="attract",this.active=!1,this.time=0,this.sensitivity=.0022,this.baseFov=80,this.keys=new Set,this.mouseDown=!1,this.blocking=!1,this.swapCount=0,this.courageCount=0,this.idoCount=0,this.skipCount=0,this.usePrev=!1,this.sprinting=!1,this.touch=null,this.pos=new C,this.vel=new C,this.yaw=0,this.pitch=0,this.onGround=!0,this.net=null,this.remote=new Map,this.stepAcc=0,this.lastSeq=0,this.combat=null,this.bot=null,this.hitstop=0,this.shake=0,this.hurtT=0,this.swings=0,this.downT=0,this.stats={fps:0,frameMs:0,updateMs:0,renderMs:0,alive:0,kills:0,frames:0},this.statFrames=0,this.statAt=performance.now(),this.statUpdate=0,this.statRender=0,this.buildLights(),this.buildMap(),this.buildHorde(),this.buildChunks(),this.buildWeapon(),this.bindInput(),this.buildAttract(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.setAnimationLoop(()=>this.frame())}lambert(t){return this.ps1.patch(new Ma(t))}startSolo(t={}){this.startCoop(Md({name:t.name,hordeTarget:t.hordeTarget,startCp:t.startCp??-1,seed:t.seed})),this.bot=t.bot?new pc:null,this.hud.setMode(this.bot?"Solo \xB7 test bot":"Solo")}startCoop(t){this.leaveSession(),this.mode="play",this.net=t,this.stepAcc=0,this.yaw=ad.yaw??0,this.pitch=0,this.swapCount=this.courageCount=this.idoCount=this.skipCount=0,this.stage="",this.hud.clearDrinks(),this.hitstop=this.shake=this.hurtT=this.downT=0,this.clearEffects();let e=t.entities(),n=e[t.myId];n&&(this.applyState(n),this.yaw=n.yaw),this.lastSeq=Math.max(0,...(e["ev:0"]?.l??[]).map(s=>s.seq)),this.combat=e[`c:${t.myId}`]??null,this.swings=this.combat?.swings??0,this.dogs.clear(),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.syncCamera(),this.hud.setMode(t.solo?"Solo":t.code?`Co-op \xB7 Room ${t.code}`:"Co-op"),this.hud.setKills(t.teamKills()),this.hud.setDown(!1),this.hud.prompt(null)}leaveSession(){if(this.net){this.net=null,this.bot=null;for(let t of this.remote.values())this.removeAvatar(t);this.remote.clear()}}toMenu(){this.setActive(!1),this.leaveSession(),this.mode="attract",this.clearEffects(),this.dogs.clear(),this.hud.setDown(!1),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix()}setActive(t){this.active=t,t||this.releaseInput()}applySettings({sensitivity:t,fov:e,volume:n,dither:s=!0,wobble:r=!0}){this.sensitivity=.0022*t,this.baseFov=e,this.camera.fov=e,this.camera.updateProjectionMatrix(),this.sound.setVolume(n/100),this.ps1.dither=s,this.ps1.warp=r}buildLights(){let t=new Sa(8753848,2827810,1.6),e=new Ea(10465496,.7);e.position.set(-10,30,12),t.layers.enable(yc),e.layers.enable(yc),this.scene.add(t,e)}buildMap(){this.scenery=new fc(this);let t=this.lambert({map:kp()});for(let e of sd){let n=new gt(new ai(.55,10),t);n.rotation.x=-Math.PI/2,n.position.set(e.x,.012,e.z),this.scene.add(n)}this.buildSkyline()}buildSkyline(){let t=Hp();t.repeat.set(2,6);let e=new de({map:t,fog:!1}),n=new de({color:1316640,fog:!1}),s=new ie,r=(o,l,c,h=e)=>{let d=new gt(new jt(o,l,o),h);d.position.y=c+l/2,s.add(d)};r(34,90,0),r(26,60,90),r(18,40,150),r(10,18,190),r(5,14,208,n);let a=new gt(new Xt(.6,1.8,40,5),n);a.position.y=242,s.add(a),this.esbTop=new gt(new jt(11,6,11),new de({color:15261896,fog:!1})),this.esbTop.position.y=199,s.add(this.esbTop),s.position.set(60,-8,-330),s.scale.setScalar(.9),this.scene.add(s)}buildHorde(){let t=this.lambert({vertexColors:!0}),e=(r,a,o)=>{let l=new ms(r,a,o);l.instanceMatrix.setUsage(nc),l.count=0,l.frustumCulled=!1;for(let c=0;c<o;c++)l.setColorAt(c,Ls.setRGB(1,1,1));return this.scene.add(l),l},n=r=>this.ps1.patch(r);this.dogKinds=Array.from({length:vm},(r,a)=>{let o=a<=1?Lu:a===10?8:48,l=Nv[a];if(l){let h=ei.proto(l.id),d=h.box.max.y-h.box.min.y,u=[];for(let{geo:m,m:_}of h.parts)_.userData.ps1||(_.userData.ps1=!0,n(_)),zv(m).forEach((v,M)=>u.push({bone:M,mesh:e(v,_,o)}));let f=ei.NAMES.map(()=>new we);f.forEach((m,_)=>{let v=ei.PARENT[_];m.position.copy(h.joints[_]),v>=0&&(m.position.sub(h.joints[v]),f[v].add(m))});let p=h.joints.map(m=>new Dt().makeTranslation(-m.x,-m.y,-m.z)),x=Pr[a]?Pr[a].radius/.32:1,g=l.height?l.height/d:h.scaleTo?h.scaleTo/d:1;return{rig:{proto:h,bones:f,unbind:p,meshes:u,size:g,gait:kv(h,g)},scale:Math.min(2.5,x),max:o}}let c=Ip(a);return{body:e(c.body,t,o),legs:e(c.leg,t,o*2),arms:e(c.arms,t,o),scale:Pp(a),max:o}}),ei.setMode(!0),this.corpses=[];let s=new ai(.38,7).rotateX(-Math.PI/2);this.shadows=new ms(s,new de({color:0,transparent:!0,opacity:.4,depthWrite:!1}),Lu),this.shadows.count=0,this.shadows.frustumCulled=!1,this.scene.add(this.shadows),this.dogs=new Map}updateHorde(t,e){let n=1-Math.exp(-25*e),s=this.time;for(let r=0;r<t.length;r+=no){let a=t[r],o=t[r+2]/100,l=t[r+3]/100,c=t[r+4]/100,h=t[r+5]/100,d=this.dogs.get(a);d||(d={x:o,z:l,y:c,yaw:h,flash:0},this.dogs.set(a,d)),d.kind=t[r+1],d.state=t[r+6];let u=d.x,f=d.z;d.x=Je(d.x,o,n),d.z=Je(d.z,l,n);let p=d.x-u,x=d.z-f,m=(p*Math.sin(d.yaw)+x*Math.cos(d.yaw)>.3*Math.hypot(p,x)?-1:1)*Math.hypot(p,x)/Math.max(e,.001);d.gs=Math.abs(m)>20?0:(d.gs??0)+(m-(d.gs??0))*(1-Math.exp(-10*e)),d.y=Je(d.y,c,n),d.yaw+=Math.atan2(Math.sin(h-d.yaw),Math.cos(h-d.yaw))*n,d.seen=s}for(let[r,a]of this.dogs)a.seen!==s&&this.dogs.delete(r);this.drawHorde(e)}drawHorde(t){let e=new Array(vm).fill(0),n=Math.floor(this.time*di)/di,s=0;for(let[r,a]of this.dogs){let o=this.dogKinds[a.kind];if(!o||e[a.kind]>=o.max)continue;let l=e[a.kind]++,c=r*1.7,h=.08,d=0,u=0,f=-.15;switch(a.state){case Ir:u=Math.sin(n*4+c)*.35,d=Math.sin(n*2+c)*.12,f=-.25+Math.sin(n*3+c)*.12;break;case to:u=Math.sin(n*13+c)*.9,h=.38,f=.15+Math.sin(n*13+c)*.2;break;case os:h=-.18,f=1.9;break;case eo:h=.3,f=-.6;break;case Lr:h=-.42,d=Math.sin(n*9+c)*.2,f=.9+Math.sin(n*14+c)*.5;break;case Oi:f=1.4,u=Math.sin(n*8+c)*.5;break;case Wc:f=1.3+Math.sin(n*10+c)*.2,h=.2;break;case Xc:h=1.1,f=1.6,u=.8;break;case pd:f=1.5,h=0;break}if(Er.set(h,a.yaw,d,"YXZ"),Ya.setFromEuler(Er),a.flash=Math.max(0,a.flash-t*6),o.rig){let x=Bv(a.state,a.clip),g=1,m=1;if(x==="walk"&&a.state!==Oi){let M=o.rig.gait,w=Math.abs(a.gs??0);a.gs>Ds.MOVE?a.dir=1:a.gs<-Ds.MOVE&&(a.dir=-1);let b=w<(a.clip==="walk"?Ds.STILL:Ds.MOVE)?0:a.dir??1;if(a.held=(a.held??0)+t,a.mode!==void 0&&b!==a.mode&&a.held<Ds.HOLD&&(b=a.mode),b!==a.mode&&(a.held=0),a.mode=b,!b)x="idle";else{g=w/M.speed;let y=M.maxHz/M.hz;g>y&&(m=Math.min(g/y,Ds.MAX_STRIDE,Math.max(1,M.maxThigh/M.thigh)),g=y),b<0&&(g=-g)}}else a.mode=void 0;let _=o.rig.proto.id;x==="attack"&&a.state===os&&Mm[_]&&(g=Mm[_]*ei.LEN[_]/Pr[a.kind].windup),x!==a.clip&&(a.clip=x,a.ct=x==="walk"?r*.37%1:0),a.ct=(a.ct??0)+t*g,x==="attack"&&a.state===eo&&a.ct>=ei.LEN[_]&&(a.clip=null);let v=a.state===Lr;this.drawRigged(o,l,x,a.ct,a.x,a.y,a.z,a.yaw,v?-.35:0,v?Math.sin(n*9+c)*.2:0,a.flash,m),a.state!==Oi&&(s=this.dogShadow(s,o,a.x,a.y,a.z));continue}Mn.compose(fi.set(a.x,a.y,a.z),Ya,ns.setScalar(o.scale)),o.body.setMatrixAt(l,Mn);for(let[x,g]of[[1,u],[-1,-u]])vc.makeRotationX(g).setPosition(x*.1,ji,0),o.legs.setMatrixAt(l*2+(x>0?0:1),vc.premultiply(Mn));vc.makeRotationX(f).setPosition(0,Cp,0),o.arms.setMatrixAt(l,vc.premultiply(Mn));let p=1+a.flash*3;Ls.setRGB(p,p,p),o.body.setColorAt(l,Ls),o.arms.setColorAt(l,Ls),a.state!==Oi&&(Mn.makeTranslation(a.x,a.y+.02,a.z),o.scale!==1&&Mn.scale(fi.set(o.scale,1,o.scale)),this.shadows.setMatrixAt(s++,Mn))}for(let r=this.corpses.length-1;r>=0;r--){let a=this.corpses[r];a.t+=t,a.flash=Math.max(0,a.flash-t*6);let o=this.dogKinds[a.kind];if(a.t>=Fv||!o?.rig){this.corpses.splice(r,1);continue}if(e[a.kind]>=o.max)continue;let l=Math.max(0,a.t-1.6)*1.6;this.drawRigged(o,e[a.kind]++,"death",a.t,a.x,a.y-l,a.z,a.yaw,0,0,a.flash),l===0&&(s=this.dogShadow(s,o,a.x,a.y,a.z))}this.dogKinds.forEach((r,a)=>{if(r.rig){for(let{mesh:o}of r.rig.meshes)o.count=e[a],o.visible=e[a]>0,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0);return}r.body.count=r.arms.count=e[a],r.legs.count=e[a]*2,r.body.instanceMatrix.needsUpdate=r.legs.instanceMatrix.needsUpdate=r.arms.instanceMatrix.needsUpdate=!0,r.body.instanceColor&&(r.body.instanceColor.needsUpdate=r.arms.instanceColor.needsUpdate=!0)}),ns.setScalar(1),this.shadows.count=s,this.shadows.instanceMatrix.needsUpdate=!0,this.stats.alive=this.dogs.size}flashDog(t){let e=this.dogs.get(t);e&&(e.flash=1)}drawRigged(t,e,n,s,r,a,o,l,c,h,d,u=1){let{proto:f,bones:p,unbind:x,meshes:g,size:m}=t.rig,_=Math.floor(s*di)/di;f.id==="bomber"&&n==="attack"&&(_=Math.min(_,ei.LEN.bomber*.7)),ei.pose(p,n,_,f),u!==1&&(p[6].rotation.x*=u,p[8].rotation.x*=u,p[7].rotation.x=Math.min(1.6,p[7].rotation.x*u),p[9].rotation.x=Math.min(1.6,p[9].rotation.x*u),f.quad&&(p[2].rotation.x*=u,p[4].rotation.x*=u)),p[0].updateMatrixWorld(!0),Er.set(c,l+Math.PI,h,"YXZ"),Mn.compose(fi.set(r,a,o),Ya.setFromEuler(Er),ns.setScalar(m)),ns.setScalar(1);for(let M=0;M<p.length;M++)wm[M].multiplyMatrices(Mn,p[M].matrixWorld).multiply(x[M]);let v=1+d*3;Ls.setRGB(v,v,v);for(let{bone:M,mesh:w}of g)w.setMatrixAt(e,wm[M]),w.setColorAt(e,Ls)}dogShadow(t,e,n,s,r){return t>=Lu?t:(Mn.makeTranslation(n,s+.02,r),e.scale!==1&&Mn.scale(fi.set(e.scale,1,e.scale)),this.shadows.setMatrixAt(t,Mn),t+1)}dropDog(t){let e=this.dogKinds[t.kind];if(!e?.rig||e.rig.proto.id==="bomber")return;let n=this.dogs.get(t.id);this.corpses.length>=Uv&&this.corpses.shift(),this.corpses.push({kind:t.kind,x:n?.x??t.x,y:n?.y??t.y??0,z:n?.z??t.z,yaw:n?.yaw??Math.atan2(-t.dx||0,-t.dz||1),t:0,flash:1}),this.dogs.delete(t.id)}buildAttract(){let t=md(),e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<45;s++){let r={kind:"end",x:(n()*2-1)*3.5,z:-30+n()*50,spread:0};gd(t,n()<.2?hd:0,r,!1,n)}for(let s=0;s<t.used;s++)t.state[s]=n()<.5?Ir:to;this.attractHorde=t}updateAttract(t){let e=this.attractHorde,n=[];for(let s=0;s<e.used;s++)e.on[s]&&n.push(e.id[s],e.kind[s],Math.round(e.x[s]*100),Math.round(e.z[s]*100),0,Math.round(e.yaw[s]*100),Ir);this.updateHorde(n,t)}buildChunks(){let t=new jt(.09,.09,.09);this.chunkMesh=new ms(t,this.lambert({color:16777215}),Du),this.chunkMesh.instanceMatrix.setUsage(nc),this.chunkMesh.frustumCulled=!1;for(let e=0;e<Du;e++)this.chunkMesh.setColorAt(e,Ls.set("#ffffff"));this.chunkMesh.count=0,this.scene.add(this.chunkMesh),this.chunks=[],this.chunkColors=Lp.map(e=>new Ot(e))}burstChunks(t,e,n,s,r,a,o){for(let l=0;l<a;l++)this.chunks.length>=Du&&this.chunks.shift(),this.chunks.push({x:t,y:e+.4+Math.random()*1.1,z:n,vx:s*o*(.4+Math.random())+(Math.random()-.5)*3,vy:2+Math.random()*4,vz:r*o*(.4+Math.random())+(Math.random()-.5)*3,life:1.6+Math.random()*.8,spin:Math.random()*6,size:.7+Math.random()*1.4,color:Math.floor(Math.random()*this.chunkColors.length)})}updateChunks(t){let e=0;for(let n=this.chunks.length-1;n>=0;n--){let s=this.chunks[n];if(s.life-=t,s.life<=0){this.chunks.splice(n,1);continue}s.vy-=14*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.y<.045&&(s.y=.045,s.vy*=-.25,s.vx*=.6,s.vz*=.6);let r=s.size*Math.min(1,s.life*2);Er.set(s.spin*s.life,s.spin*.7*s.life,0),Ya.setFromEuler(Er),Mn.compose(fi.set(s.x,s.y,s.z),Ya,ns.set(r,r,r)),this.chunkMesh.setMatrixAt(e,Mn),this.chunkMesh.setColorAt(e,this.chunkColors[s.color]),e++}ns.set(1,1,1),this.chunkMesh.count=e,this.chunkMesh.instanceMatrix.needsUpdate=!0,this.chunkMesh.instanceColor&&(this.chunkMesh.instanceColor.needsUpdate=!0)}buildWeapon(){let t=this.lambert({vertexColors:!0});this.weapon=new ie,this.bottle=new gt(Dp(),t);let e=Up();this.gun=new ie,this.gun.add(new gt(e.gun,t)),this.cork=new gt(e.cork,t),this.gun.add(this.cork),this.muzzle=new we,this.muzzle.position.set(0,.03,-.36),this.gun.add(this.muzzle),this.sleeve=new gt(Np(),t),this.weapon.add(this.bottle,this.gun,this.sleeve),this.swoosh=new gt(new Ri(.55,.6,14,1,0,Math.PI*.6),new de({color:16774872,transparent:!0,opacity:0,blending:Ji,depthWrite:!1,side:Ee,fog:!1})),this.swoosh.visible=!1,this.weapon.add(this.swoosh),this.swooshT=0,this.flash=new gt(new Re(.16,.16),new de({color:16773824,transparent:!0,blending:Ji,depthWrite:!1,fog:!1})),this.flash.position.copy(this.muzzle.position),this.flash.visible=!1,this.gun.add(this.flash),this.flashT=0,this.weapon.traverse(n=>n.layers.set(yc)),this.handPos=new C(...Pn.rest.p),this.handRot=new C(...Pn.rest.r),this.camera.add(this.weapon)}updateWeapon(t,e){let n=t.w===Bi,s=t.sw/(mi.swap*1e3);this.bottle.visible=!n,this.gun.visible=n,this.cork.visible=n&&t.corks>0;let r=Pn.rest,a=null,o=t.actT/1e3;t.down?r=Pn.down:n?r=Hv:t.act===Nr?a=this.between(Pn.lightFrom,Pn.lightTo,Cn(o/(Dr.light.time*.55))):t.act===gi?a=this.between(Pn.heavyFrom,Pn.heavyTo,Cn(o/(Dr.heavy.time*.6))):t.act===Ur?a=this.between(Pn.block,Pn.push,Math.sin(Cn(o/Dr.push.time)*Math.PI)):t.blk?r=Pn.block:t.ch>0&&(a=this.between(Pn.rest,Pn.charge,Cn(t.ch/(mi.heavyCharge*1e3))));let l=a??{p:r.p,r:r.r},c=a?1:1-Math.exp(-e*16);this.handPos.lerp(fi.set(...l.p),c),this.handRot.lerp(Uu.set(...l.r),c);let h=n?this.gun:this.bottle;h.position.copy(this.handPos),h.position.y-=Math.sin(Cn(s)*Math.PI)*.35;let d=Math.hypot(this.vel.x,this.vel.z);this.bobT=(this.bobT??0)+e*(4+d*1.3);let u=this.onGround?Math.min(d/xi.walk,1.5):0;h.position.x+=Math.sin(this.bobT)*.012*u,h.position.y-=Math.abs(Math.cos(this.bobT))*.012*u,h.rotation.set(this.handRot.x,this.handRot.y,this.handRot.z),fi.copy(h.position).add(Uu.set(0,-.02,.09).applyEuler(h.rotation)).sub(Tm);let f=fi.length();this.sleeve.position.copy(Tm),this.sleeve.quaternion.setFromUnitVectors(ns.set(0,0,1),fi.normalize()),ns.set(1,1,1),this.sleeve.scale.set(1,1,f),t.swings>this.swings&&(this.swings=t.swings,(t.act===Nr||t.act===gi||t.act===Ur)&&this.startSwoosh(t.act)),this.swooshT>0&&(this.swooshT-=e,this.swoosh.material.opacity=Math.max(0,this.swooshT/.12)*.35,this.swoosh.visible=this.swooshT>0),this.flashT>0&&(this.flashT-=e,this.flash.visible=this.flashT>0)}between(t,e,n){let s=$a(n);return{p:t.p.map((r,a)=>Je(r,e.p[a],s)),r:t.r.map((r,a)=>Je(r,e.r[a],s))}}startSwoosh(t){this.swooshT=.12,this.swoosh.visible=!0,this.swoosh.position.set(0,.02,-.8),t===Nr?this.swoosh.rotation.set(0,0,-2.2):t===gi?(this.swoosh.rotation.set(-1.25,0,1.2),this.swoosh.scale.set(1.5,1.5,1)):this.swoosh.rotation.set(0,0,-.9),t!==gi&&this.swoosh.scale.set(1,1,1),this.sound.swoosh(t===gi?1.3:t===Ur?.8:1)}bindInput(){document.addEventListener("keydown",t=>{this.active&&(this.keys.add(t.code),t.code==="KeyR"&&!t.repeat&&this.swapCount++,t.code==="KeyC"&&!t.repeat&&this.courageCount++,t.code==="KeyQ"&&!t.repeat&&this.idoCount++,t.code==="Space"&&t.preventDefault())}),document.addEventListener("keyup",t=>this.keys.delete(t.code)),document.addEventListener("mousedown",t=>{this.active&&(t.button===0&&(this.mouseDown=!0),t.button===2&&(this.blocking=!0))}),document.addEventListener("mouseup",t=>{t.button===0&&(this.mouseDown=!1),t.button===2&&(this.blocking=!1)}),document.addEventListener("mousemove",t=>{this.active&&(Math.abs(t.movementX)>400||Math.abs(t.movementY)>400||(this.yaw-=t.movementX*this.sensitivity,this.pitch=nu.clamp(this.pitch-t.movementY*this.sensitivity,-xm,xm)))}),document.addEventListener("contextmenu",t=>t.preventDefault()),window.addEventListener("blur",()=>this.releaseInput())}releaseInput(){this.keys.clear(),this.mouseDown=!1,this.blocking=!1,this.touch?.release()}sampleInput(t){let e=this.keys,n=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),s=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),r=e.has("ShiftLeft")||e.has("ShiftRight"),a=this.touch,o=a?.held;if(a&&n===0&&s===0){let f=a.moveInput();n=f.f,s=f.s,r=r||f.sprint}let l=this.mouseDown||!!o?.atk,c=e.has("KeyE")||!!o?.use;c&&!this.usePrev&&this.skipCount++,this.usePrev=c;let h=this.blocking||!!o?.blk,u=this.combat?.w!==Bi&&(h||l);return this.sprinting=r&&n>0&&!u,{f:n,s,yaw:this.yaw,pitch:this.pitch,sprint:this.sprinting,aim:u,jump:e.has("Space")||!!o?.jump,dt:t,atk:l,blk:h,sw:this.swapCount,use:c,cg:this.courageCount,q:this.idoCount,sk:this.skipCount}}frame(){let t=performance.now(),e=Math.min(this.clock.getDelta(),.05);if(this.time+=e,this.mode==="attract"){let r=this.time*.04;this.camera.position.set(Math.sin(r)*3,3.2,30+Math.cos(r)*4),this.camera.lookAt(0,2.2,-10),this.updateAttract(e),this.updateChunks(e),this.scenery.update({sec:1,st:"attract"},e,this.time,()=>null,this.dogs,Bc)}else this.net&&(!this.net.solo||this.active)&&this.updatePlay(e);let n=performance.now();this.render();let s=performance.now();if(this.statFrames++,this.statUpdate+=n-t,this.statRender+=s-n,s-this.statAt>=1e3){let r=(s-this.statAt)/1e3;this.stats.fps=Math.round(this.statFrames/r),this.stats.frameMs=+((s-this.statAt)/this.statFrames).toFixed(2),this.stats.updateMs=+(this.statUpdate/this.statFrames).toFixed(2),this.stats.renderMs=+(this.statRender/this.statFrames).toFixed(2),this.statAt=s,this.statFrames=this.statUpdate=this.statRender=0}this.stats.frames++}render(){let t=this.renderer;if(this.ps1.begin(),this.camera.layers.set(0),t.render(this.scene,this.camera),this.mode==="play"){t.autoClear=!1,t.clearDepth();let e=this.scene.background;this.scene.background=null,this.camera.layers.set(yc),t.render(this.scene,this.camera),this.scene.background=e,t.autoClear=!0}this.ps1.end()}resize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e),this.ps1.resize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}updatePlay(t){let e=this.net;for(this.stepAcc=Math.min(this.stepAcc+t,.25);this.stepAcc>=ls;){this.stepAcc-=ls;let l;if(this.bot){let c=e.entities();if(!c[e.myId]||!c["d:0"]){e.input({f:0,s:0,yaw:this.yaw,pitch:this.pitch,dt:ls});continue}l=this.bot.input({me:c[e.myId],c:c[`c:${e.myId}`],horde:c["h:0"]?.a??[],d:c["d:0"],crates:c["ev:0"]?.crates,id:e.myId},ls),this.yaw=l.yaw,this.pitch=l.pitch}else this.active?l=this.sampleInput(ls):l={f:0,s:0,yaw:this.yaw,pitch:this.pitch,sprint:!1,aim:!1,jump:!1,dt:ls,atk:!1,blk:!1,sw:this.swapCount,use:!1,cg:this.courageCount,q:this.idoCount,sk:this.skipCount};if(e.input(l),!this.net)return}let n=e.entities(),s=n["d:0"];!e.isHost&&s?.g&&Qu(Object.fromEntries(ld.map((l,c)=>[l,s.g[c]])));let r=n[e.myId];r&&this.applyState(r);let a=n[`c:${e.myId}`];a&&(this.combat=a);let o=this.hitstop>0;o&&(this.hitstop-=t),o||(this.updateHorde(n["h:0"]?.a??[],t),this.updateChunks(t),this.updateEffects(t)),this.handleEvents(n["ev:0"]),this.updateRemotePlayers(n,e.roster(),t),this.combat&&!o&&this.updateWeapon(this.combat,t),this.director=s,this.scenery.update(s,t,this.time,l=>l===e.myId?this.pos:n[l],this.dogs,Bc),this.esbLights(s?.esb,t),this.updateHud(n),this.syncCamera(t)}handleEvents(t){if(!t)return;let e=n=>n.p===this.net.myId||n.by===this.net.myId;for(let n of t.l)if(!(n.seq<=this.lastSeq))switch(this.lastSeq=n.seq,n.k){case"hit":this.flashDog(n.id),this.burstChunks(n.x,n.y,n.z,n.dx,n.dz,n.cause==="heavy"?4:2,2),this.sound.thwack(n.cause==="heavy"?1.3:1,e(n)?1:.4),e(n)&&(this.hud.hitmarker(!1),this.hitstop=ym,n.cause==="heavy"&&(this.shake=Math.max(this.shake,.18)));break;case"kill":this.dropDog(n),this.burstChunks(n.x,n.y,n.z,n.dx,n.dz,14,n.cause==="heavy"?5:3),this.sound.squelch(e(n)?1:.4),e(n)&&(this.hud.hitmarker(!0),this.hitstop=ym,n.cause==="heavy"&&(this.shake=Math.max(this.shake,.22)));break;case"swing":n.cause==="push"&&n.n&&this.sound.push();break;case"cork":e(n)&&(this.flashT=.05,this.flash.visible=!0,this.muzzle.getWorldPosition(Sm),this.tracer(Sm,Uu.set(n.x,n.y,n.z))),this.sound.cork(e(n)?1:.4);break;case"block":e(n)&&(this.sound.block(),this.shake=Math.max(this.shake,.05));break;case"guardbreak":e(n)&&this.sound.guardBreak();break;case"hurt":e(n)&&(this.hud.hurt(),this.sound.hurt(),this.shake=Math.max(this.shake,.1));break;case"down":e(n)&&this.sound.down();break;case"wipe":this.hud.setDown(!0,this.net.solo?"Back to the checkpoint\u2026":"Everyone is down. Back to the checkpoint\u2026");break;case"restart":this.hud.setDown(!1),this.dogs.clear(),this.chunks.length=0;break;case"rush":this.hud.alert(n.pack?"Horde incoming \xB7 Foot-longs":"Horde incoming",3),this.sound.horde();break;case"refill":e(n)&&this.sound.refill();break;case"say":{let s=vd[n.id];s&&this.hud.say(s[0],s[1]);break}case"drink":(n.p==="*"||n.p===this.net.myId)&&(this.hud.drink(n.kind,yd[n.why]??n.why),this.sound.sfx("clink"));break;case"title":this.hud.title(n.text);break;case"stage":!n.restart&&!n.quiet&&Gc[n.stage]&&n.sec!==this.sec&&this.hud.title(Vc[n.sec]),this.stage=n.stage,this.sec=n.sec;break;case"checkpoint":this.hud.alert("Checkpoint",2),this.sound.sfx("checkpoint");break;case"cheers":this.sound.sfx("cheers");break;case"peak":this.hud.alert("Horde incoming",3),this.sound.horde();break;case"special":this.hud.alert(Pr[n.kind]?.name??"Special",2.5),this.sound.sfx("alarm");break;case"cartshake":this.sound.sfx("clang",.5);break;case"cartgreen":this.shake=Math.max(this.shake,.15),this.sound.sfx("alarm");break;case"blackout":this.blackT=.8,this.shake=Math.max(this.shake,.2),this.sound.sfx("power"),this.sound.horde();break;case"safe":this.sound.sfx("clang",.8);break;case"shockwave":this.shake=Math.max(this.shake,.3),this.sound.sfx("power"),this.sound.sfx("boom",.6);break;case"burst":case"boom":this.sound.sfx("boom",.7);break;case"honk":this.sound.sfx("honk",Math.max(.15,1-Math.hypot(n.x-this.pos.x,n.z-this.pos.z)/40));break;case"taxihit":e(n)&&(this.shake=Math.max(this.shake,.25));break;case"train":this.sound.sfx("horn");break;case"fail":this.hud.alert("Objective failed",3);break;case"cartdown":this.hud.alert("They ate the cart",3);break;case"cook":this.hud.alert("The cure is cooking",2.5);break;case"clang":this.sound.sfx("clang",e(n)?1:.4);break;case"shielddown":this.sound.guardBreak();break;case"aim":e(n)&&this.sound.sfx("alarm");break;case"lasso":e(n)&&this.hud.alert("Lassoed \xB7 mash E",2);break;case"pin":e(n)&&this.hud.alert("Pinned \xB7 mash E",2);break;case"knocked":e(n)&&(this.shake=Math.max(this.shake,.3));break;case"slam":this.sound.sfx("slam"),Math.hypot(n.x-this.pos.x,n.z-this.pos.z)<12&&(this.shake=Math.max(this.shake,.3));break;case"torch":n.id!==void 0&&this.sound.sfx("alarm");break;case"summon":this.hud.alert("He called for backup",2.5),this.sound.horde();break;case"sizzles":this.hud.alert("Sizzles",2.5);break;case"heal":e(n)&&this.sound.refill();break;case"courage":e(n)&&this.hud.alert("Liquid Courage",1.5);break;case"ido":this.shake=Math.max(this.shake,.3),this.sound.sfx("boom",.5),e(n)&&this.hud.alert("I Do",1.5);break;case"nope":e(n)&&this.hud.alert(n.what==="ido"?"I Do: once a level":"Liquid Courage: once a section",1.5);break}this.scenery.setCrates(t.crates)}updateHud(t){let e=this.combat;if(!e)return;let n=t["d:0"];if(this.hud.setHealth(Math.ceil(e.hp),mi.hp),this.hud.setStamina(e.st,mi.stamina),this.hud.setWeapon(e.w,e.corks,mi.corks),this.hud.setKills(this.net.teamKills()),this.stats.kills=this.net.teamKills(),this.stats.hp=e.hp,e.down&&!this.hud.downShown&&this.hud.setDown(!0,this.net.solo?"Down":"Down \xB7 wait for a mate"),!n)return;this.stats.stage=n.st;let s=Gc[n.st],r=Vc[n.sec]??"",a="";n.tm>=0?a=`${Math.floor(n.tm/60)}:${String(n.tm%60).padStart(2,"0")}`:n.pr>=0&&(n.st==="breaker"||n.st==="train")&&(a=`${Math.round(n.pr*100)}%`),n.ph==="peak"&&(a=a?`${a} \xB7 Horde`:"Horde"),n.sf?this.hud.setObjective(r,`Safe in ${od[n.rm]?.name??"here"}. Step out when you're ready: ${s?.objective??""}`,""):this.hud.setObjective(r,s?.objective??"",a),n.boss?this.hud.setObjectiveBar(n.boss[0]/n.boss[1],"The Chili Dogfather",!0):n.cart&&n.cart[5]?this.hud.setObjectiveBar(n.cart[4]/1e3,n.cart[6]?"The cart \xB7 rolling":"The cart \xB7 stay close"):n.st==="canal"||n.st==="ferry"?this.hud.setObjectiveBar(n.pr>=0?n.pr:null,"Progress"):this.hud.setObjectiveBar(null);let o=n.dr?.[this.net.myId]??[0,0];this.hud.setDrinks(o[0],o[1]),this.hud.setSkills(e.cg??0,e.cgSec===n.sec,e.ido),this.hud.setCheers(n.ch),this.blackT>0&&(this.blackT-=1/60),this.hud.setFade(n.fd>0?Cn(Math.min((2.5-n.fd)/.7,n.fd/.7)):this.blackT>0?.85*Cn(this.blackT/.4):0);let l=this.pos,c=(d,u)=>Math.hypot(d.x-l.x,d.z-l.z)<u&&Math.abs((d.y??0)-l.y)<1.5,h=null;if(e.held)h=`Mash E to break free \xB7 ${e.mash??0}/${mi.mash}`;else if(e.kd>0)h="Knocked down";else if(n.st==="breaker"&&c(kc,kc.reach+.6))h="Hold E \xB7 the breaker";else if(n.st==="train"&&c(zc,zc.reach+.6))h="Hold E \xB7 drive the train";else if(n.st==="ferry"&&n.tm<0&&c(rd,2.4))h="E \xB7 start the cure cooking";else if(n.st==="start"&&c(as,as.reach))h="E \xB7 a practice sip";else{let d=t["ev:0"]?.crates??[];Os.find((f,p)=>!d[p]&&c(f,f.reach))&&(h=e.corks<mi.corks?"E \xB7 refill corks":"Cork crate \xB7 come back when you need corks")}this.hud.prompt(e.down?null:h)}esbLights(t,e){this.esbTop&&(t?this.esbTop.material.color.set(Math.floor(this.time*.8)%2?15250714:12854293):this.esbTop.material.color.set(15261896))}playerState(){let t=this.pos,e=this.vel;return{x:t.x,y:t.y,z:t.z,vx:e.x,vy:e.y,vz:e.z,g:this.onGround?1:0,yaw:this.yaw,pitch:this.pitch}}applyState(t){this.pos.set(t.x,t.y,t.z),this.vel.set(t.vx,t.vy,t.vz),this.onGround=!!t.g}syncCamera(t=0){let e=this.combat?.down;this.downT=e?Math.min(1,this.downT+t*2):0;let n=Je(xi.eye,.35,$a(this.downT));if(this.camera.position.set(this.pos.x,this.pos.y+n,this.pos.z),this.camera.rotation.set(this.pitch,this.yaw,$a(this.downT)*.7),this.shake>0){this.shake=Math.max(0,this.shake-t);let s=this.shake*.25;this.camera.position.x+=(Math.random()-.5)*s,this.camera.position.y+=(Math.random()-.5)*s,this.camera.rotation.z+=(Math.random()-.5)*s*.5}}updateRemotePlayers(t,e,n){let s=this.net;for(let[r,a]of this.remote)t[r]||(this.removeAvatar(a),this.remote.delete(r));for(let[r,a]of Object.entries(t)){if(r===s.myId||r.includes(":"))continue;let o=e[r],l=this.remote.get(r),c=o?.char??"groom";l&&l.char!==c&&(this.removeAvatar(l),this.remote.delete(r),l=null),l||(l=this.createAvatar(c),l.group.position.set(a.x,a.y,a.z),this.remote.set(r,l)),this.setAvatarName(l,o?.name??"\u2026");let h=1-Math.exp(-20*n),d=l.group.position.x,u=l.group.position.z;l.group.position.lerp(fi.set(a.x,a.y,a.z),h),l.group.rotation.y=a.yaw??0,l.aim.rotation.x=a.pitch??0;let f=Math.hypot(l.group.position.x-d,l.group.position.z-u)/Math.max(n,.001);l.speed=Je(l.speed,f,h),l.walk=Je(l.walk,Math.min(1,f/4),h);let x=(.55+Cn((l.speed-xi.walk)/(xi.sprint-xi.walk))*.35)*l.walk,g=x>.02?l.speed*Math.PI/(2*bm*x):0;g>Nu&&(x=Math.min(1,l.speed*Math.PI/(2*bm*Nu)),g=Nu),l.stride=x;let m=l.group.position.x-d,_=l.group.position.z-u;l.back=Je(l.back??0,m*Math.sin(l.group.rotation.y)+_*Math.cos(l.group.rotation.y)>.3*Math.hypot(m,_)?1:0,h),l.walkT+=n*g*(l.back>.5?-1:1),this.poseAvatar(l,a,t[`c:${r}`],n),l.model.userData.tick?.(Math.floor(this.time*di)/di)}}createAvatar(t){let e=new ie,n=new ie,s=Iu.build(Iu.ids.includes(t)?t:"groom","act",{rig:!0});s.rotation.y=Math.PI,s.traverse(a=>{if(a.isMesh)for(let o of[a.material].flat())o.userData.ps1||(o.userData.ps1=!0,this.ps1.patch(o))}),n.add(s);let r=new ie;return r.position.y=1.4,e.add(n,r),this.scene.add(e),{group:e,body:n,model:s,bones:s.userData.bones,aim:r,char:t,label:null,name:"",walk:0,walkT:0,speed:0,hurt:0,down:0,hp:null}}poseAvatar(t,e,n,s){let r=t.bones;if(!r)return;for(let f of Object.values(r))f.rotation.set(0,0,0);r.root.position.set(0,0,0);let a=Math.floor(this.time*di)/di,o=Math.floor(t.walkT*di*.25)/(di*.25),l=t.walk,c=Cn((t.speed-xi.walk)/(xi.sprint-xi.walk)),h=e.pitch??0,d=Math.sin(o),u=t.stride??(.55+c*.35)*l;if(r.thighL.rotation.x=d*u,r.thighR.rotation.x=-d*u,r.shinL.rotation.x=Math.max(0,-Math.cos(o))*(.7+c*.5)*l,r.shinR.rotation.x=Math.max(0,Math.cos(o))*(.7+c*.5)*l,r.armUL.rotation.x=-d*.35*l,r.armUR.rotation.x=d*.35*l,r.torso.rotation.set(.05+c*.2*l-h*.2,d*.08*l,0),r.root.position.y=Math.abs(Math.cos(o))*.05*l,r.torso.rotation.x+=Math.sin(a*2.1)*.02*(1-l),r.head.rotation.x=-h*.5,n){let f=["","light","heavy","push","cork"][n.act]??"",p=f?Cn(n.actT/1e3/Dr[f].time):0;if(n.act===Nr||n.act===gi){let x=n.act===gi?1.3:1,g=p<.25?Je(-1.6,-2.5,p/.25):Je(-2.5,.7,$a(Cn((p-.25)/.5)));r.armUR.rotation.x=g*x,r.armFR.rotation.x=-.3,n.act===gi&&(r.armUL.rotation.x=g*.8),r.torso.rotation.y=Je(.45,-.45,$a(p))*x,r.torso.rotation.x+=Math.sin(p*Math.PI)*.25}else if(n.act===Ur){let x=Math.sin(Cn(p*1.6)*Math.PI);r.armUL.rotation.x=r.armUR.rotation.x=-1.5*x,r.armFL.rotation.x=r.armFR.rotation.x=-.5*(1-x),r.torso.rotation.x+=.3*x}else if(n.act===xd){let x=p<.15?1-p/.15:0;r.armUR.rotation.x=-1.5-h+x*.45,r.armFR.rotation.x=0,r.torso.rotation.x-=x*.1}else if(n.ch>0){let x=Cn(n.ch/1e3/mi.heavyCharge);r.armUR.rotation.x=-1.6-x*1.1,r.armUL.rotation.x=-1.2-x*.6,r.torso.rotation.y=.45*x}else n.blk&&(r.armUL.rotation.x=r.armUR.rotation.x=-1.3,r.armFL.rotation.x=r.armFR.rotation.x=-1.1,r.torso.rotation.x+=.1);if(n.held){let x=Math.sin(a*14);r.armUL.rotation.x=-1.4+x*.6,r.armUR.rotation.x=-1.4-x*.6,r.torso.rotation.z=Math.sin(a*9)*.15}t.hp!==null&&n.hp<t.hp&&(t.hurt=1),t.hp=n.hp,t.down=Je(t.down,n.down||n.kd?1:0,1-Math.exp(-8*s))}if(t.hurt=Math.max(0,t.hurt-s*4),t.hurt>0&&(r.torso.rotation.x-=.45*t.hurt,r.head.rotation.x-=.3*t.hurt,r.armUL.rotation.z+=.4*t.hurt,r.armUR.rotation.z-=.4*t.hurt),t.down>.01){let f=t.down;r.root.rotation.x=-1.45*f,r.root.position.y=.18*f,r.armUL.rotation.z=Je(r.armUL.rotation.z,1.2,f),r.armUR.rotation.z=Je(r.armUR.rotation.z,-1.2,f),r.thighL.rotation.x=Je(r.thighL.rotation.x,-.2,f),r.thighR.rotation.x=Je(r.thighR.rotation.x,.1,f)}}setAvatarName(t,e){if(t.name===e)return;t.name=e,t.label&&(t.group.remove(t.label),t.label.material.map.dispose(),t.label.material.dispose());let n=ti(128,(r,a)=>{r.font="bold 20px Rajdhani, system-ui, sans-serif",r.textAlign="center",r.textBaseline="middle",r.lineWidth=4,r.strokeStyle="rgba(0,0,0,0.65)",r.strokeText(e,a/2,a/2),r.fillStyle="#fff",r.fillText(e,a/2,a/2)}),s=new la(new cr({map:n,depthWrite:!1}));s.scale.set(1.2,1.2,1),s.position.y=2.4,t.label=s,t.group.add(s)}removeAvatar(t){this.scene.remove(t.group),t.model.traverse(e=>{if(e.isMesh){e.geometry.dispose();for(let n of[e.material].flat())n.map?.dispose(),n.dispose()}}),t.label&&(t.label.material.map.dispose(),t.label.material.dispose())}addEffect(t,e,n){this.effects.push({age:0,life:t,update:e,dispose:n})}updateEffects(t){for(let e=this.effects.length-1;e>=0;e--){let n=this.effects[e];n.age+=t;let s=Math.min(n.age/n.life,1);n.update(s,t),s>=1&&(n.dispose(),this.effects.splice(e,1))}}clearEffects(){for(let t of this.effects)t.dispose();this.effects.length=0,this.chunks.length=0}tracer(t,e){let n=new ae().setFromPoints([t.clone(),e.clone()]),s=new Xi({color:16773560,transparent:!0,opacity:.9}),r=new gs(n,s);this.scene.add(r),this.addEffect(.12,a=>{s.opacity=.9*(1-a)},()=>{this.scene.remove(r),n.dispose(),s.dispose()})}};var mn=i=>document.getElementById(i),bc=class{constructor(){this.root=mn("hud"),this.mode=mn("hud-mode"),this.kills=mn("hud-kills"),this.health=mn("hud-health"),this.healthText=mn("hud-health-text"),this.stamina=mn("hud-stamina"),this.weapon=mn("hud-weapon"),this.corks=mn("hud-corks"),this.hit=mn("hitmarker"),this.alertEl=mn("hud-alert"),this.promptEl=mn("hud-prompt"),this.hurtEl=mn("hud-hurt"),this.downEl=mn("hud-down"),this.downText=mn("hud-down-text"),this.last={},this.alertTimer=null,this.downShown=!1;for(let t of["section","obj","obj-meta","objbar","objbar-fill","objbar-text","sub","sub-who","sub-text","drink","drink-kind","drink-why","title","cheers","cheers-text","letterbox","fade","drinks","courage","ido"])this[`$${t.replace(/-(.)/g,(e,n)=>n.toUpperCase())}`]=mn(`hud-${t}`);this.subTimer=null,this.drinkTimer=null,this.drinkQueue=[]}setObjective(t,e,n=""){this.changed("section",t)&&(this.$section.textContent=t),this.changed("obj",e)&&(this.$obj.textContent=e),this.changed("objMeta",n)&&(this.$objMeta.textContent=n)}setObjectiveBar(t,e="",n=!1){let s=t!=null;if(this.changed("objbarOn",s)&&this.$objbar.classList.toggle("hidden",!s),!s)return;let r=Math.round(Math.max(0,Math.min(1,t))*1e3)/10;this.changed("objbar",r)&&(this.$objbarFill.style.width=`${r}%`),this.changed("objbarLabel",e)&&(this.$objbarText.textContent=e),this.changed("objbarBoss",n)&&this.$objbar.classList.toggle("boss",n)}say(t,e){this.$subWho.textContent=`${t}:`,this.$subWho.classList.toggle("other",t!=="Grace"),this.$subText.textContent=e,this.$sub.classList.remove("hidden"),clearTimeout(this.subTimer),this.subTimer=setTimeout(()=>this.$sub.classList.add("hidden"),Math.max(3e3,e.length*65))}drink(t,e){this.drinkQueue.push([t,e]),this.drinkQueue.length===1&&this.nextDrink()}nextDrink(){let[t,e]=this.drinkQueue[0];this.$drinkKind.textContent=t==="shot"?"Shot!":"Sip",this.$drinkWhy.textContent=e,this.$drink.classList.toggle("shot",t==="shot"),this.$drink.classList.remove("hidden","show"),this.$drink.offsetWidth,this.$drink.classList.add("show"),clearTimeout(this.drinkTimer),this.drinkTimer=setTimeout(()=>{this.drinkQueue.shift(),this.drinkQueue.length?this.nextDrink():this.$drink.classList.add("hidden")},2600)}clearDrinks(){this.drinkQueue.length=0,clearTimeout(this.drinkTimer),this.$drink.classList.add("hidden")}setDrinks(t,e){let n=`${t} sip${t===1?"":"s"} \xB7 ${e} shot${e===1?"":"s"}`;this.changed("drinks",n)&&(this.$drinks.textContent=n)}title(t){this.$title.textContent=t,this.$title.classList.remove("hidden","show"),this.$title.offsetWidth,this.$title.classList.add("show")}setCheers(t){let e=t>0;this.changed("cheersOn",e)&&this.$cheers.classList.toggle("hidden",!e),e&&this.changed("cheersS",Math.ceil(t))&&(this.$cheersText.textContent=`Everybody drinks \xB7 ${Math.ceil(t)}`)}setCinematic(t){this.changed("cine",t)&&(this.$letterbox.classList.toggle("hidden",!t),this.root.classList.toggle("cinematic",t))}setFade(t){let e=Math.round(t*100)/100;this.changed("fade",e)&&(this.$fade.style.opacity=e)}setSkills(t,e,n){let s=t>0?`C \xB7 Courage ${Math.ceil(t)}s`:"C \xB7 Liquid Courage";this.changed("cg",s+e)&&(this.$courage.textContent=s,this.$courage.classList.toggle("active",t>0),this.$courage.classList.toggle("used",e&&t<=0)),this.changed("ido",n)&&this.$ido.classList.toggle("used",!!n)}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}changed(t,e){return this.last[t]===e?!1:(this.last[t]=e,!0)}setMode(t){this.mode.textContent=t}setKills(t){this.changed("kills",t)&&(this.kills.textContent=t)}setHealth(t,e){this.changed("hp",t)&&(this.health.style.width=`${Math.min(100,100*t/e)}%`,this.health.classList.toggle("low",t<=e*.3),this.healthText.textContent=t)}setStamina(t,e){this.changed("st",t)&&(this.stamina.style.width=`${100*t/e}%`,this.stamina.classList.toggle("low",t<25))}setWeapon(t,e,n){this.changed("w",t)&&(this.weapon.textContent=t===1?"Cork gun":"Champagne bottle"),this.changed("corks",e)&&this.corks.replaceChildren(...Array.from({length:n},(s,r)=>{let a=document.createElement("i");return r<e&&(a.className="on"),a}))}hitmarker(t){this.hit.classList.remove("show","kill"),this.hit.offsetWidth,this.hit.classList.add("show"),t&&this.hit.classList.add("kill")}alert(t,e){this.alertEl.textContent=t,this.alertEl.classList.add("show"),clearTimeout(this.alertTimer),this.alertTimer=setTimeout(()=>this.alertEl.classList.remove("show"),e*1e3)}prompt(t){this.changed("prompt",t)&&(this.promptEl.textContent=t??"",this.promptEl.classList.toggle("hidden",!t))}hurt(){this.hurtEl.classList.remove("show"),this.hurtEl.offsetWidth,this.hurtEl.classList.add("show")}setDown(t,e=""){this.downShown=t,this.downEl.classList.toggle("hidden",!t),e&&(this.downText.textContent=e)}};var Sc=class{constructor(){this.ctx=null,this.volume=.6}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);let e=this.ctx.sampleRate*.5;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume()}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}noiseBurst(t,e,n,s,r){let a=this.ctx.createBufferSource();a.buffer=this.noise;let o=this.ctx.createBiquadFilter();o.type=n,o.frequency.value=s;let l=this.ctx.createGain();l.gain.setValueAtTime(r,t),l.gain.exponentialRampToValueAtTime(.001,t+e),a.connect(o).connect(l).connect(this.master),a.start(t),a.stop(t+e)}tone(t,e,n,s,r,a){let o=this.ctx.createOscillator();o.type=e,o.frequency.setValueAtTime(n,t),o.frequency.exponentialRampToValueAtTime(s,t+r);let l=this.ctx.createGain();l.gain.setValueAtTime(a,t),l.gain.exponentialRampToValueAtTime(.001,t+r),o.connect(l).connect(this.master),o.start(t),o.stop(t+r)}swoosh(t=1){if(!this.ctx)return;let e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.noise;let s=this.ctx.createBiquadFilter();s.type="bandpass",s.Q.value=1.4,s.frequency.setValueAtTime(900/t,e),s.frequency.exponentialRampToValueAtTime(2600/t,e+.12*t);let r=this.ctx.createGain();r.gain.setValueAtTime(.001,e),r.gain.exponentialRampToValueAtTime(.32*t,e+.05),r.gain.exponentialRampToValueAtTime(.001,e+.18*t),n.connect(s).connect(r).connect(this.master),n.start(e),n.stop(e+.2*t)}thwack(t=1,e=1){if(!this.ctx)return;let n=this.ctx.currentTime;this.tone(n,"sine",170/t,55,.12,.7*e),this.noiseBurst(n,.07,"lowpass",1400,.45*e)}squelch(t=1){if(!this.ctx)return;let e=this.ctx.currentTime;this.noiseBurst(e,.22,"bandpass",700,.6*t),this.tone(e,"sawtooth",240,60,.16,.12*t),this.tone(e+.03,"square",1250,1250,.05,.05*t)}push(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"sine",110,40,.25,.6),this.noiseBurst(t,.2,"lowpass",500,.5)}block(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"triangle",1900,1700,.09,.18),this.noiseBurst(t,.05,"highpass",3e3,.25)}guardBreak(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"square",420,120,.25,.15)}cork(t=1){if(!this.ctx)return;let e=this.ctx.currentTime;this.tone(e,"sine",900,180,.06,.6*t),this.noiseBurst(e,.09,"highpass",1800,.4*t),this.noiseBurst(e+.04,.35,"highpass",5e3,.08*t)}hurt(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"sawtooth",210,120,.14,.14),this.noiseBurst(t,.06,"lowpass",900,.3)}down(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"sawtooth",330,80,.9,.18),this.tone(t+.1,"sine",160,50,.9,.3)}horde(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e=0;e<4;e++)this.tone(t+e*.08,"sawtooth",95+e*13,70+e*9,1.2,.05);this.noiseBurst(t,1.1,"lowpass",400,.25)}refill(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"triangle",700,700,.06,.15),this.tone(t+.08,"triangle",1050,1050,.08,.15)}sfx(t,e=1){if(!this.ctx)return;let n=this.ctx.currentTime;switch(t){case"honk":this.tone(n,"square",420,410,.35,.08*e),this.tone(n,"square",520,515,.35,.06*e);break;case"horn":for(let s of[220,277,330])this.tone(n,"sawtooth",s,s*.98,1.4,.05*e);break;case"boom":this.noiseBurst(n,.6,"lowpass",500,.6*e),this.tone(n,"sine",90,35,.6,.35*e);break;case"clang":this.tone(n,"square",900,860,.18,.07*e),this.tone(n,"triangle",1350,1300,.25,.06*e);break;case"clink":this.tone(n,"sine",1800,1790,.2,.12),this.tone(n+.07,"sine",2400,2390,.25,.09);break;case"cheers":for(let s=0;s<3;s++)this.tone(n+s*.09,"sine",1600+s*300,1590+s*300,.25,.1);break;case"checkpoint":this.tone(n,"triangle",523,523,.12,.15),this.tone(n+.12,"triangle",784,784,.2,.15);break;case"alarm":this.tone(n,"square",880,660,.2,.05*e);break;case"slam":this.noiseBurst(n,.4,"lowpass",300,.5*e),this.tone(n,"sine",70,30,.5,.4*e);break;case"power":this.tone(n,"sawtooth",60,240,1.2,.08);break}}};var Em;function In(i,t=3.4){let e=document.getElementById("toast");e.textContent=i,e.classList.add("show"),clearTimeout(Em),Em=setTimeout(()=>e.classList.remove("show"),3400)}var Fu=["EU West","EU East","NA East","NA West","South America","Asia","Oceania"],Am={direct:{label:"Direct",hint:"Peer-to-peer connection to the host"},relayed:{label:"Relayed",hint:"Traffic goes through a relay node"},unknown:{label:"\u2014",hint:"Known once you join: direct (peer-to-peer) or relayed"}},Gv='<svg class="lock" viewBox="0 0 16 16" aria-label="Password protected"><path fill="currentColor" d="M5 7V5a3 3 0 0 1 6 0v2h1a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1zm1.5 0h3V5a1.5 1.5 0 0 0-3 0v2z"/></svg>',wc=class{constructor(t,{browse:e,onJoin:n}){this.root=t,this.browse=e,this.onJoin=n,this.panel=t.querySelector(".panel"),this.tbody=t.querySelector("tbody"),this.headers=[...t.querySelectorAll("th[data-sort]")];let s=r=>t.querySelector(`[data-browser="${r}"]`);this.search=s("search"),this.region=s("region"),this.hideFull=s("hide-full"),this.hideEmpty=s("hide-empty"),this.refreshBtn=s("refresh"),this.joinBtn=s("join"),this.password=s("password"),this.status=s("status"),this.servers=[],this.selectedId=null,this.sort={key:"players",dir:-1},this.loading=!1;for(let r of this.headers)r.addEventListener("click",()=>{let a=r.dataset.sort;this.sort=this.sort.key===a?{key:a,dir:-this.sort.dir}:{key:a,dir:a==="players"?-1:1},this.render()});for(let r of Fu)this.region.add(new Option(r,r));this.search.addEventListener("input",()=>this.render()),this.region.addEventListener("change",()=>this.render()),this.hideFull.addEventListener("change",()=>this.render()),this.hideEmpty.addEventListener("change",()=>this.render()),this.refreshBtn.addEventListener("click",()=>this.refresh()),this.joinBtn.addEventListener("click",()=>this.join()),this.password.addEventListener("keydown",r=>{r.key==="Enter"&&this.join()}),this.tbody.addEventListener("click",r=>{let a=r.target.closest("tr[data-id]");a&&this.select(a.dataset.id)}),this.tbody.addEventListener("dblclick",r=>{r.target.closest("tr[data-id]")&&this.join()}),this.tbody.addEventListener("keydown",r=>{let a=r.target.closest("tr[data-id]");if(a&&(r.key==="Enter"&&this.join(),r.key==="ArrowDown"||r.key==="ArrowUp")){r.preventDefault();let o=r.key==="ArrowDown"?a.nextElementSibling:a.previousElementSibling;o?.dataset.id&&(this.select(o.dataset.id),o.focus())}})}async refresh(){if(this.loading)return;this.loading=!0,this.panel.classList.add("loading"),this.refreshBtn.disabled=!0,this.joinBtn.disabled=!0;let t=n=>{this.status.textContent=n,this.showMessage(n)};t("Searching for games\u2026");let e=null;try{this.servers=await this.browse(t)}catch(n){console.warn("browse failed:",n),e=n,this.servers=[]}this.servers.some(n=>n.id===this.selectedId)||(this.selectedId=null),this.loading=!1,this.panel.classList.remove("loading"),this.refreshBtn.disabled=!1,this.render(),e&&(this.showMessage(e.message??String(e)),this.status.textContent="Not connected to NET")}visibleServers(){let t=this.search.value.trim().toLowerCase(),{key:e,dir:n}=this.sort;return this.servers.filter(s=>!t||s.name.toLowerCase().includes(t)).filter(s=>!this.region.value||s.region===this.region.value).filter(s=>!(this.hideFull.checked&&s.players>=s.max)).filter(s=>!(this.hideEmpty.checked&&s.players===0)).sort((s,r)=>{let a=s[e],o=r[e];return(typeof a=="string"?a.localeCompare(o):a-o)*n||s.name.localeCompare(r.name)})}render(){if(this.loading)return;for(let n of this.headers)n.dataset.sort===this.sort.key?n.setAttribute("aria-sort",this.sort.dir>0?"ascending":"descending"):n.removeAttribute("aria-sort");let t=this.visibleServers();t.some(n=>n.id===this.selectedId)||(this.selectedId=null),t.length===0?this.showMessage(this.servers.length?"No games match your filters.":"No games found. Try refreshing, or host your own."):this.tbody.replaceChildren(...t.map(n=>this.row(n)));let e=this.servers.reduce((n,s)=>n+s.players,0);this.status.textContent=`${t.length} of ${this.servers.length} games \xB7 ${e} players online`,this.updateJoin()}row(t){let e=document.createElement("tr");e.dataset.id=t.id,e.tabIndex=0;let n=t.players>=t.max;e.classList.toggle("full",n),e.classList.toggle("selected",t.id===this.selectedId);let s=document.createElement("td"),r=document.createElement("span");r.className="server-name",r.textContent=t.name,t.locked&&r.insertAdjacentHTML("afterbegin",Gv),s.append(r);let a=document.createElement("td"),o=document.createElement("span");o.className="region-tag",o.textContent=t.region,a.append(o);let l=document.createElement("td");l.textContent=t.map;let c=document.createElement("td");c.className="num",c.textContent=`${t.players} / ${t.max}`;let h=document.createElement("span");h.className="pips";for(let p=0;p<t.max;p++){let x=document.createElement("i");p<t.players&&(x.className="on"),h.append(x)}c.append(h);let d=document.createElement("td"),u=document.createElement("span"),f=Am[t.route]??Am.unknown;return u.className=`route ${t.route}`,u.textContent=f.label,u.title=f.hint,d.append(u),e.append(s,a,l,c,d),e}showMessage(t){let e=document.createElement("tr");e.className="message";let n=document.createElement("td");n.colSpan=5,n.textContent=t,e.append(n),this.tbody.replaceChildren(e)}select(t){this.selectedId=t;for(let e of this.tbody.querySelectorAll("tr[data-id]"))e.classList.toggle("selected",e.dataset.id===t);this.updateJoin()}updateJoin(){let t=this.servers.find(n=>n.id===this.selectedId);this.joinBtn.disabled=!t;let e=!!t?.locked;e!==!this.password.classList.contains("hidden")&&(this.password.classList.toggle("hidden",!e),this.password.value="")}join(){let t=this.servers.find(e=>e.id===this.selectedId);if(t){if(t.players>=t.max){In(`"${t.name}" is full.`);return}if(t.locked&&!this.password.value){In(`"${t.name}" needs a password.`),this.password.focus();return}this.onJoin(t,this.password.value)}}};var Rm={sensitivity:i=>`${i.toFixed(1)}\xD7`,fov:i=>`${i}\xB0`,volume:i=>`${i}%`},Vv=[["groom","Jamal the Groom"],["bestman","Best Man"],["manager","Venue Manager"],["crasher","Wedding Crasher"],["photo","Photographer"],["caterer","Caterer"],["dj","Wedding DJ"]],Tc=class{constructor({settings:t,onSolo:e,onResume:n,onQuit:s,onSettingsChange:r,onHost:a,onJoin:o,browse:l,onRoomHost:c,onRoomJoin:h}){this.root=document.getElementById("menus"),this.screens=new Map([...this.root.querySelectorAll(".screen")].map(m=>[m.dataset.screen,m])),this.stack=[],this.browser=new wc(this.screens.get("servers"),{browse:l,onJoin:o});let d={play:()=>this.push("mode"),settings:()=>this.push("settings"),controls:()=>this.push("controls"),coop:()=>{new URLSearchParams(location.search).has("net")?(this.push("servers"),this.browser.refresh()):this.push("room")},roomHost:()=>c(),host:()=>this.push("host"),back:()=>this.back(),solo:e,resume:n,quit:s};this.root.addEventListener("click",m=>{let _=m.target.closest("[data-action]");_&&!_.disabled&&d[_.dataset.action]?.()}),document.addEventListener("keydown",m=>{m.key==="Escape"&&this.stack.length>1&&this.back()});let u=this.root.querySelector("[data-room-form]"),f=u.querySelector('input[name="code"]');f.addEventListener("input",()=>{f.value=f.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,4)}),u.addEventListener("submit",m=>{m.preventDefault(),h(f.value)});let p=this.root.querySelector("[data-region-options]");for(let m of Fu)p.add(new Option(m,m));this.root.querySelector("[data-host-form]").addEventListener("submit",m=>{m.preventDefault();let _=new FormData(m.target);a({name:_.get("name").trim()||"My co-op game",maxPlayers:Number(_.get("maxPlayers"))||4,map:_.get("map"),region:_.get("region"),password:_.get("password"),friendlyFire:_.get("friendlyFire")==="on"})});let x=this.root.querySelector("[data-char-pick]");for(let[m,_]of Vv){let v=document.createElement("button");v.type="button",v.className="char-btn",v.textContent=_,v.dataset.char=m,v.addEventListener("click",()=>{t.character=m;for(let M of x.children)M.classList.toggle("on",M.dataset.char===m);r(t)}),v.classList.toggle("on",t.character===m),x.append(v)}let g=this.screens.get("settings").querySelector('input[name="playerName"]');g.value=t.playerName,g.addEventListener("input",()=>{t.playerName=g.value,r(t)});for(let m of this.screens.get("settings").querySelectorAll('input[type="checkbox"]'))m.checked=!!t[m.name],m.addEventListener("change",()=>{t[m.name]=m.checked,r(t)});for(let m of this.screens.get("settings").querySelectorAll('input[type="range"]')){let _=m.parentElement.querySelector("output"),v=m.name;m.value=t[v],_.textContent=Rm[v](t[v]),m.addEventListener("input",()=>{t[v]=Number(m.value),_.textContent=Rm[v](t[v]),r(t)})}}get current(){return this.stack[this.stack.length-1]??null}show(t){this.stack=[t],this.render()}push(t){this.stack.push(t),this.render()}back(){this.stack.length<2||(this.stack.pop(),this.render())}hide(){this.stack=[],this.render()}render(){let t=this.current;for(let[e,n]of this.screens)n.classList.toggle("active",e===t);this.root.classList.toggle("visible",t!==null),t&&this.screens.get(t).querySelector(".menu-list button, .mode-card, .btn")?.focus({preventScroll:!0})}};var Ec=(i,t)=>(i/1024/t).toFixed(1),Wv=i=>i==null?"\u2026":`${i} ms`,Ns=(i,t)=>String(i).slice(0,t).padEnd(t),Ln=(i,t)=>String(i).slice(0,t).padStart(t),Ou=i=>String(i).replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]),Xv={gathering:"trying",open:"trying",iceTimeout:"ice timeout",udpBlocked:"udp blocked",failed:"failed"},Ac=class{constructor({net:t,session:e,player:n}){this.get={net:t,session:e,player:n},this.el=document.createElement("aside"),this.el.className="net-debug hidden",this.el.setAttribute("aria-label","Network debug"),this.text=document.createElement("pre"),this.map=new ku,this.below=document.createElement("pre"),this.el.append(this.text,this.map.canvas,this.below),document.body.append(this.el),this.timer=null,this.watched=null,this.last=null,this.frames=0,this.slowest=0,this.fps=0,this.frameMs=0}get open(){return this.timer!==null}toggle(){this.open?this.close():this.show()}show(){this.el.classList.remove("hidden"),this.map.start(),this.last=null,this.timer=setInterval(()=>this.render(),500);let t=performance.now(),e=n=>{this.open&&(this.frames++,this.slowest=Math.max(this.slowest,n-t),t=n,requestAnimationFrame(e))};requestAnimationFrame(e),this.render()}close(){clearInterval(this.timer),this.timer=null,this.map.stop(),this.watch(null),this.el.classList.add("hidden")}watch(t){this.watched!==t&&(this.watched?.watch?.(!1),this.watched=t,t?.watch?.(!0))}render(){let t=performance.now(),e=this.get.net(),n=this.get.session();this.watch(n);let s=this.last?(t-this.last.at)/1e3:0;s&&(this.fps=Math.round(this.frames/s),this.frameMs=this.frames?s*1e3/this.frames:0);let r=!!s,a=this.slowest;this.frames=0,this.slowest=0;let o=e?.netInfo?.()??null,l=n?.netStats?.()??null,c=[],h=x=>c.push(`<b>${Ou(x)}</b>`),d=(x,g)=>c.push(`<i>${Ns(x,10)}</i>${Ou(g)}`);h("NET DEBUG"),d("fps",r?`${this.fps} \xB7 a frame every ${this.frameMs.toFixed(1)} ms, the slowest ${a.toFixed(1)}`:"\u2026"),o?(d("anchor",o.anchor.replace(/^https?:\/\//,"")),d("node",o.node?`${o.node} (${o.lost?`session lost: ${o.lost}`:"connected"})`:o.connecting?"connecting\u2026":"not connected")):d("net","not loaded (opens with co-op)");let u=this.last?.peers??new Map,f=new Map;if(l){let x=l.role==="host";if(c.push(""),h(`GAME \xB7 ${x?"HOSTING":"JOINED"} \xB7 ${l.game}`),d("me",`${this.get.player()} \xB7 ${l.id.slice(0,8)}${x?" \xB7 hosts the game":""}`),x){let v=Object.entries(l.dropped??{}).filter(([,M])=>M);d("netcode",`tick ${l.tick} at 30 Hz \xB7 dropped ${v.length?v.map(([M,w])=>`${M} ${w}`).join(", "):"none"}`),l.sendError&&d("send error",l.sendError)}else{let v=l.netcode;d("netcode",`${v.snapshots} snapshots (${v.lateSnapshots} late, ${v.partialSnapshots} partial) \xB7 ${v.corrections} corrections \xB7 ${v.pendingInputs} inputs waiting`),v.lastError&&d("error",v.lastError)}if(x){let v=l.peers.filter(M=>M.direct).length;d("players",`${l.peers.length+1} in the game \xB7 ${v} direct, ${l.peers.length-v} relayed`)}c.push(""),c.push(`<i>${Ns(x?"player":"host",15)}${Ns("link",22)}${Ln("latency",8)}${Ln("jitter",7)}${Ln("heard",8)}${Ln("up kB/s",9)}${Ln("down",7)}</i>`);let g=0,m=0;for(let v of l.peers){let M=u.get(v.id),w=M&&s?(v.outB-M.outB)/s:null,b=M&&s?(v.inB-M.inB)/s:null;g+=w??0,m+=b??0,f.set(v.id,v);let y=`${v.name??v.id.slice(0,6)}${v.id===l.host?"*":""}`,T=v.direct?"direct":v.stream?v.attempt&&v.attempt!=="open"&&v.attempt!=="gathering"?`relayed (${Xv[v.attempt]??v.attempt})`:"relayed":"no link";c.push(`${Ns(y,15)}<span class="${v.direct?"ok":"warn"}">${Ns(T,22)}</span>${Ln(Wv(v.rtt),8)}${Ln(v.jitter==null?"":`${v.jitter}`,7)}${Ln(v.heard==null?"\u2014":`${v.heard}`,8)}${Ln(w==null?"\u2026":Ec(w,1),9)}${Ln(b==null?"\u2026":Ec(b,1),7)}`)}l.peers.length?l.peers.length>1&&c.push(`<i>${Ns("total",60)}</i>${Ln(Ec(g,1),9)}${Ln(Ec(m,1),7)}`):c.push("(nobody else yet)"),c.push(`<i>* hosts the game \xB7 latency: median round trip${x?", as each player measures it":""} \xB7 heard: ms since its last frame</i>`),c.push("<i>relayed: through the anchor, slower (the direct attempt in brackets, if it ended)</i>"),c.push("<i>players link to the host only: it runs the game (see js/net.js)</i>");let _=l.peers.reduce((v,M)=>({inB:v.inB+M.inB,outB:v.outB+M.outB,inN:v.inN+M.inN,outN:v.outN+M.outN}),{inB:0,outB:0,inN:0,outN:0});d("all told",`up ${(_.outB/1048576).toFixed(2)} MB in ${_.outN} frames \xB7 down ${(_.inB/1048576).toFixed(2)} MB in ${_.inN}`)}else o&&(c.push(""),d("game","not in one"));let p=[];for(let[x,g]of[["NODE",o?.counters],["RTC",o?.rtc]]){let m=Object.entries(g??{});if(m.length){p.length&&p.push(""),p.push(`<b>${Ou(`${x} \xB7 counters not zero`)}</b>`);for(let[_,v]of m)p.push(`${Ns(_,34)}${Ln(v,12)}`)}}this.below.innerHTML=(p.length?`
`:"")+p.join(`
`),this.text.innerHTML=c.join(`
`),this.map.update(l&&n?.meshView?n.meshView():null),this.last={at:t,peers:f}}},Us="196, 255, 61",qv="224, 180, 74",Bu=250,ku=class{constructor(){this.canvas=document.createElement("canvas"),this.canvas.className="net-map hidden",this.ctx=this.canvas.getContext("2d"),this.view=null,this.pos=new Map,this.raf=null,this.t0=performance.now()}start(){if(this.raf!==null)return;let t=()=>{this.raf=requestAnimationFrame(t),this.step(),this.draw()};this.raf=requestAnimationFrame(t)}stop(){this.raf!==null&&cancelAnimationFrame(this.raf),this.raf=null}update(t){if(this.view=t,this.canvas.classList.toggle("hidden",!t),!t)return;let e=this.width();t.nodes.forEach((n,s)=>{if(this.pos.has(n.tag))return;let r=s/Math.max(1,t.nodes.length)*Math.PI*2;this.pos.set(n.tag,{x:e/2+Math.cos(r)*60,y:Bu/2+Math.sin(r)*50,vx:0,vy:0})});for(let n of this.pos.keys())t.nodes.some(s=>s.tag===n)||this.pos.delete(n)}width(){return Math.max(260,this.canvas.clientWidth||360)}step(){let t=this.view;if(!t)return;let e=this.width(),n=Bu,s=30,r=t.nodes.map(u=>this.pos.get(u.tag)).filter(Boolean),a=Math.max(30,...t.edges.map(u=>u.ms??0)),o=Math.min(e,n-s)*.72,l=u=>56+u/a*(o-56),c=(u,f,p,x)=>{let g=f.x-u.x,m=f.y-u.y,_=Math.hypot(g,m)||.01,v=x*(_-p)/_;u.vx+=g*v,u.vy+=m*v,f.vx-=g*v,f.vy-=m*v};for(let u of t.edges){let f=this.pos.get(u.a),p=this.pos.get(u.b);f&&p&&u.ms!==null&&c(f,p,l(u.ms),.02)}for(let u=0;u<r.length;u++)for(let f=u+1;f<r.length;f++){let p=r[u],x=r[f];Math.hypot(x.x-p.x,x.y-p.y)<64&&c(p,x,64,.03)}let h=0,d=0;for(let u of r)u.vx*=.82,u.vy*=.82,u.x+=u.vx,u.y+=u.vy,h+=u.x/r.length,d+=u.y/r.length;for(let u of r)u.x=Math.min(e-40,Math.max(40,u.x+(e/2-h)*.1)),u.y=Math.min(n-26,Math.max(s+18,u.y+((n+s)/2-d)*.1))}draw(){let t=this.view;if(!t)return;let e=this.width(),n=Bu,s=Math.min(2,window.devicePixelRatio||1);(this.canvas.width!==Math.round(e*s)||this.canvas.height!==Math.round(n*s))&&(this.canvas.width=Math.round(e*s),this.canvas.height=Math.round(n*s),this.canvas.style.height=`${n}px`);let r=this.ctx,a=performance.now()-this.t0;r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,e,n),r.fillStyle="#0d100d",r.fillRect(0,0,e,n),r.strokeStyle="rgba(45, 53, 44, 0.45)",r.lineWidth=1,r.beginPath();for(let c=.5;c<e;c+=24)r.moveTo(c,26),r.lineTo(c,n);for(let c=26.5;c<n;c+=24)r.moveTo(0,c),r.lineTo(e,c);r.stroke(),r.font='600 10px "JetBrains Mono", ui-monospace, monospace',r.textBaseline="middle",r.fillStyle=`rgb(${Us})`,r.fillText("\u25B8",8,13),r.fillStyle="#6b7568",r.fillText("MESH.LATENCY",20,13);let o="DIRECT \u2500  RELAYED \u2504";r.fillText(o,e-8-r.measureText(o).width,13),r.strokeStyle="rgba(45, 53, 44, 0.9)",r.beginPath(),r.moveTo(0,26.5),r.lineTo(e,26.5),r.stroke();let l=[...t.edges].sort((c,h)=>Number(c.mine)-Number(h.mine));for(let c of l){let h=this.pos.get(c.a),d=this.pos.get(c.b);if(!h||!d)continue;let u=c.direct?Us:qv;r.strokeStyle=`rgba(${u}, ${c.mine?.9:.35})`,r.lineWidth=c.mine?1.6:1,r.setLineDash(c.direct?c.mine?[6,5]:[]:[3,4]),r.lineDashOffset=c.mine?-a/40:0,r.beginPath(),r.moveTo(h.x,h.y),r.lineTo(d.x,d.y),r.stroke(),r.setLineDash([]);let f=(h.x+d.x)/2,p=(h.y+d.y)/2,x=c.ms===null?"\u2026":`${c.ms} ms`;r.font='10px "JetBrains Mono", ui-monospace, monospace';let g=r.measureText(x).width+6;if(r.fillStyle="rgba(13, 16, 13, 0.85)",r.fillRect(f-g/2,p-7,g,14),r.fillStyle=c.mine?`rgb(${u})`:`rgba(${u}, 0.6)`,r.fillText(x,f-g/2+3,p),c.mine){let m=this.pos.get(c.a===t.nodes[0].tag?c.a:c.b),_=m===h?d:h,v=900+(c.ms??50)*12,M=a%v/v,w=M<.5?M*2:2-M*2;r.fillStyle=`rgb(${u})`,r.beginPath(),r.arc(m.x+(_.x-m.x)*w,m.y+(_.y-m.y)*w,3,0,Math.PI*2),r.fill()}}for(let c of t.nodes){let h=this.pos.get(c.tag);if(!h)continue;let d=c.me?8:6.5;r.strokeStyle=`rgba(${Us}, ${c.leads?.55:.22})`,r.lineWidth=1,r.beginPath(),r.arc(h.x,h.y,d+7,0,Math.PI*2),r.stroke(),r.fillStyle=c.me?`rgb(${Us})`:`rgba(${Us}, 0.7)`,r.beginPath(),r.arc(h.x,h.y,d,0,Math.PI*2),r.fill(),r.font='600 10px "JetBrains Mono", ui-monospace, monospace';let u=`${c.name.slice(0,16)}${c.leads?" *":""}`,f=`node.0x${c.tag.slice(0,4)}${c.me?" (you)":""}`,p=h.x+d+10+Math.max(r.measureText(u).width,r.measureText(f).width)<e,x=p?h.x+d+10:h.x-d-10;r.textAlign=p?"left":"right",r.fillStyle=c.me?`rgb(${Us})`:`rgba(${Us}, 0.75)`,r.fillText(u,x,h.y-6),r.font='10px "JetBrains Mono", ui-monospace, monospace',r.fillStyle="#6b7568",r.fillText(f,x,h.y+7),r.textAlign="left"}t.nodes.length<2&&(r.fillStyle="#6b7568",r.fillText("alone in the game",12,n-14))}};var Cm=["SYN","ACK","R2+B","hb.syn","hb.ack","fwd()","route()","cap.exec","cap.write","engram","pingpong","0.93ns","36ns","113ns","4.2ms","p50","p99","0x4E45","node.0x4e","node.0xff","mesh.join","relay","direct","ICE","DTLS","peer.07","peer.12","01010100","01001110","ERR","OK","evt","sig","ttl=7"],Yv=[196,255,61],$v=[107,138,30],Zv=11,Rc=14,Pm=64,Im=i=>i[Math.floor(Math.random()*i.length)],Jv=matchMedia("(prefers-reduced-motion: reduce)").matches;function Kv(i){let t=i.getContext("2d"),e=[],n=0,s=0,r=()=>{let h=i.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);n=Math.max(1,h.width),s=Math.max(1,h.height),i.width=Math.round(n*d),i.height=Math.round(s*d),t.setTransform(d,0,0,d,0,0);let u=Math.max(1,Math.ceil(n/Pm));e=Array.from({length:u},(f,p)=>a(p*Pm+Math.random()*18,!0))},a=(h,d)=>({x:h,y:d?Math.random()*(s+200)-100:-Math.random()*160,speed:18+Math.random()*46,length:4+Math.floor(Math.random()*9),tokens:Array.from({length:14},()=>Im(Cm)),swap:Math.random()}),o=h=>{t.clearRect(0,0,n,s),t.font=`400 ${Zv}px "JetBrains Mono", ui-monospace, monospace`,t.textBaseline="top";for(let d of e){d.y+=d.speed*h,d.swap-=h,d.swap<=0&&(d.tokens[Math.floor(Math.random()*d.tokens.length)]=Im(Cm),d.swap=.3+Math.random());for(let u=0;u<d.length;u++){let f=d.y-u*Rc;if(f<-Rc||f>s)continue;let p=1-u/d.length,[x,g,m]=u===0?Yv:$v;t.fillStyle=`rgba(${x}, ${g}, ${m}, ${(u===0?.95:.7*p*p).toFixed(3)})`;let _=d.tokens.length;t.fillText(d.tokens[((Math.floor(d.y/Rc)+u)%_+_)%_],d.x,f)}d.y-d.length*Rc>s&&Object.assign(d,a(d.x,!1))}};if(r(),new ResizeObserver(r).observe(i),Jv){o(0);return}let l=performance.now(),c=h=>{requestAnimationFrame(c);let d=Math.min(.1,(h-l)/1e3);l=h,i.offsetParent&&o(d)};requestAnimationFrame(c)}function Lm(){for(let i of document.querySelectorAll("canvas.net-rain"))Kv(i)}var Dm=typeof window<"u"&&matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0,Za=56,jv=.2,Qv=.92,Cc=class{constructor(t,{onPause:e}){this.game=t,this.el=document.getElementById("touch"),this.knob=this.el.querySelector(".stick-knob"),this.base=this.el.querySelector(".stick-base"),this.move={x:0,y:0},this.held={atk:!1,blk:!1,jump:!1,use:!1},this.stickId=null,this.lookIds=new Map,this.bindStick(this.el.querySelector('[data-touch="move"]')),this.bindLook(this.el.querySelector('[data-touch="look"]'));for(let n of this.el.querySelectorAll("[data-hold]"))this.bindHold(n,n.dataset.hold);this.tap(this.el.querySelector('[data-touch="swap"]'),()=>t.swapCount++),this.tap(this.el.querySelector('[data-touch="cheers"]'),()=>t.courageCount++),this.tap(this.el.querySelector('[data-touch="skill"]'),()=>t.idoCount++),this.tap(this.el.querySelector('[data-touch="pause"]'),e),this.el.addEventListener("contextmenu",n=>n.preventDefault())}show(){document.body.classList.add("touch-playing")}hide(){document.body.classList.remove("touch-playing"),this.release()}release(){this.move.x=this.move.y=0,this.stickId=null,this.base.classList.remove("on"),this.lookIds.clear();for(let t in this.held)this.held[t]=!1;for(let t of this.el.querySelectorAll(".down"))t.classList.remove("down")}look(t,e){let n=this.game,s=Math.PI/Math.max(window.innerWidth,1)*(n.sensitivity/.0022);n.yaw-=t*s,n.pitch=Math.max(-1.56,Math.min(1.56,n.pitch-e*s))}bindStick(t){let e=0,n=0;t.addEventListener("pointerdown",r=>{this.stickId===null&&(r.preventDefault(),t.setPointerCapture(r.pointerId),this.stickId=r.pointerId,e=r.clientX,n=r.clientY,this.base.style.transform=`translate(${e}px, ${n}px)`,this.knob.style.transform="translate(0px, 0px)",this.base.classList.add("on"))}),t.addEventListener("pointermove",r=>{if(r.pointerId!==this.stickId)return;let a=r.clientX-e,o=r.clientY-n,l=Math.hypot(a,o);l>Za&&(a*=Za/l,o*=Za/l),this.knob.style.transform=`translate(${a}px, ${o}px)`,this.move.x=a/Za,this.move.y=-o/Za});let s=r=>{r.pointerId===this.stickId&&(this.stickId=null,this.move.x=this.move.y=0,this.base.classList.remove("on"))};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s)}dragLook(t){t.addEventListener("pointerdown",n=>this.lookIds.set(n.pointerId,{x:n.clientX,y:n.clientY})),t.addEventListener("pointermove",n=>{let s=this.lookIds.get(n.pointerId);s&&(this.look(n.clientX-s.x,n.clientY-s.y),s.x=n.clientX,s.y=n.clientY)});let e=n=>this.lookIds.delete(n.pointerId);t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}bindLook(t){t.addEventListener("pointerdown",e=>{e.preventDefault(),t.setPointerCapture(e.pointerId)}),this.dragLook(t)}bindHold(t,e){t.addEventListener("pointerdown",s=>{s.preventDefault(),t.setPointerCapture(s.pointerId),this.held[e]=!0,t.classList.add("down")});let n=()=>{this.held[e]=!1,t.classList.remove("down")};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),(e==="atk"||e==="blk")&&this.dragLook(t)}tap(t,e){t.addEventListener("pointerdown",s=>{s.preventDefault(),t.classList.add("down"),e()});let n=()=>t.classList.remove("down");t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}moveInput(){let{x:t,y:e}=this.move,n=Math.hypot(t,e);return n<jv?{f:0,s:0,sprint:!1}:{f:e/n,s:t/n,sprint:n>Qv&&e>.5*n}}};var Ic=new URLSearchParams(location.search),tM=Ic.has("bot"),Bm=Number(Ic.get("horde"))||0,km=Ic.has("cp")?Math.max(0,Math.min(8,Number(Ic.get("cp"))||0)):-1,zm="net-shooter-settings",Nm={sensitivity:1,fov:80,volume:60,dither:!0,wobble:!0,playerName:`Player ${Math.floor(Math.random()*900)+100}`,character:["manager","crasher","photo","caterer","bestman","dj"][Math.floor(Math.random()*6)]};function eM(){try{return{...Nm,...JSON.parse(localStorage.getItem(zm)||"{}")}}catch{return{...Nm}}}function nM(i){try{localStorage.setItem(zm,JSON.stringify(i))}catch{}}var Lc=document.getElementById("game"),Ja=new bc,Dc=new Sc,bn=new Mc(Lc,Ja,Dc),Rr=Dm?new Cc(bn,{onPause:()=>Dn==="playing"&&Uc()}):null;bn.touch=Rr;var Fs=eM();bn.applySettings(Fs);var Dn="menu",on=null,zu=!1,Um=null,Hm=null,Gm=()=>Um??=import("./net-4K55QBS4.js").then(i=>Hm=i).catch(i=>{throw Um=null,new Error(`Couldn't load NET: ${i.message??i}`)}),Fm=null,Om=()=>Fm??=import("./p2p-77VYGIRG.js").catch(i=>{throw Fm=null,new Error(`Couldn't load co-op: ${i.message??i}`)}),Ar=()=>Fs.playerName.trim()||"Player",Ni=new Tc({settings:Fs,onSolo:sM,onResume:rM,onQuit:Vm,onSettingsChange(i){bn.applySettings(i),nM(i)},browse:async i=>(await Gm()).browseGames(i),onRoomHost:()=>Pc(async()=>(await Om()).hostGame({name:Ar(),char:Fs.character,onStatus:In})),onRoomJoin:i=>Pc(async()=>(await Om()).joinGame({code:i,name:Ar(),char:Fs.character,onStatus:In})),onHost:i=>Pc(t=>t.hostGame({game:bn,settings:i,name:Ar(),char:Fs.character,onStatus:In})),onJoin:(i,t)=>Pc(e=>e.joinGame({listing:i.listing,name:Ar(),char:Fs.character,password:t,onStatus:In}))});Ni.show("main");Lm();function Nc(){if(Rr){iM();return}try{Lc.requestPointerLock()?.catch?.(()=>Hu())}catch{Hu()}}function iM(){let i=document.documentElement;!document.fullscreenElement&&i.requestFullscreen&&i.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{}),Dn="playing",Ni.hide(),Rr.show(),bn.setActive(!0)}function Hu(){Dn==="starting"&&(Uc(),In("Click Resume to capture the mouse."))}function sM(){Dc.unlock(),bn.startSolo({name:Ar(),hordeTarget:Bm,startCp:km}),document.getElementById("pause-mode").textContent="Solo",Ja.show(),Ni.hide(),Dn="starting",Nc()}async function Pc(i){if(!zu){zu=!0,Dc.unlock();try{on=await i(i.length?await Gm():void 0)}catch(t){console.error(t),In(t.message??String(t));return}finally{zu=!1}on.onEnd(t=>{In(t),Vm()}),bn.startCoop(on),document.getElementById("pause-mode").textContent="Co-op",on.code?In(on.isHost?`Hosting. Your room code is ${on.code}: send it to your friends.`:`Joined room ${on.code}.`,8):In(on.isHost?"Hosting. Others can find your game in the server browser.":"Joined the game."),Ja.show(),Ni.hide(),Dn="starting",Nc()}}function Uc(){Dn="paused",Rr?.hide(),bn.setActive(!1),on&&(document.getElementById("pause-mode").textContent=`Co-op \xB7 ${on.label}`),Ni.show("pause")}function rM(){Dc.unlock(),Dn="starting",Ni.hide(),Nc()}function Vm(){Dn="menu",Rr?.hide(),document.pointerLockElement&&document.exitPointerLock(),bn.toMenu(),on&&(on.leave().catch(i=>console.warn("leave:",i)),on=null),Ja.hide(),Ni.show("main")}document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===Lc?(Dn="playing",Ni.hide(),bn.setActive(!0)):Dn==="playing"&&Uc()});document.addEventListener("pointerlockerror",Hu);document.addEventListener("visibilitychange",()=>{Rr&&document.hidden&&Dn==="playing"&&Uc()});window.addEventListener("pagehide",()=>on?.leave());window.netDebug=()=>on?.debug();var aM=new Ac({net:()=>Hm,session:()=>on,player:Ar});document.addEventListener("keydown",i=>{i.code!=="F4"||i.repeat||i.altKey||(i.preventDefault(),aM.toggle())});tM&&(bn.startSolo({name:"Test bot",bot:!0,hordeTarget:Bm,startCp:km}),Ja.show(),Ni.hide(),Dn="playing",bn.setActive(!0));window.__game=bn;Lc.addEventListener("click",()=>{Dn==="starting"&&Nc()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
