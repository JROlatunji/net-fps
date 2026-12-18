import{$ as bi,A as Ld,B as Dd,C as Nd,D as Ud,E as Br,F as Gi,G as zr,H as po,I as us,J as mo,K as Hr,L as hh,M as uh,N as Fd,O as Od,P as kd,Q as go,R as Bd,S as xo,T as _o,U as Mi,V as Gr,W as Ws,X as oi,Y as Vr,Z as zd,_ as Hd,aa as Gd,ba as Gn,ca as ds,d as wd,e as eh,f as nh,g as ih,h as sh,i as uo,j as rh,k as Zn,l as Ed,m as Td,n as ah,na as Vd,o as Ad,p as fo,q as Rd,r as Cd,s as Pd,t as oh,u as Gs,v as hs,w as Vs,x as lh,y as ch,z as Id}from"./chunk-GGOVIC5P.js";var Pf=0,$h=1,If=2;var Ua=1,Lf=2,Mr=3,ts=0,je=1,Ce=2,ws=0,br=1,ii=2,Zh=3,Kh=4,Df=5;var Es=100,Nf=101,Uf=102,Ff=103,Of=104,kf=200,Bf=201,zf=202,Hf=203,Jh=204,jh=205,Gf=206,Vf=207,Wf=208,Xf=209,qf=210,Yf=211,$f=212,Zf=213,Kf=214,$o=0,Zo=1,Ko=2,hr=3,Jo=4,jo=5,Qo=6,tl=7,Fa=0,Jf=1,jf=2,pi=0,Qh=1,tu=2,eu=3,nu=4,iu=5,su=6,ru=7,Bh="attached",Qf="detached",au=300,Ts=301,Sr=302,Il=303,Ll=304,ti=1e3,ci=1001,el=1002,re=1003,tp=1004;var Oa=1005;var qe=1006,Dl=1007;var Mn=1008;var bn=1009,ou=1010,lu=1011,wr=1012,Nl=1013,si=1014,Pn=1015,In=1016,Ul=1017,Fl=1018,As=1020,cu=35902,hu=35899,uu=1021,du=1022,Ye=1023,Pi=1026,Ni=1027,Ol=1028,kl=1029,es=1030,Bl=1031;var zl=1033,ka=33776,Ba=33777,za=33778,Ha=33779,Hl=35840,Gl=35841,Vl=35842,Wl=35843,Xl=36196,ql=37492,Yl=37496,$l=37488,Zl=37489,Ga=37490,Kl=37491,Jl=37808,jl=37809,Ql=37810,tc=37811,ec=37812,nc=37813,ic=37814,sc=37815,rc=37816,ac=37817,oc=37818,lc=37819,cc=37820,hc=37821,uc=36492,dc=36494,fc=36495,pc=36283,mc=36284,Va=36285,gc=36286;var aa=2300,nl=2301,qo=2302,zh=2303,Hh=2400,Gh=2401,Vh=2402;var ep=3200;var Wa=0,np=1,Ui="",Ee="srgb",oa="srgb-linear",la="linear",de="srgb";var Yo=7680;var ip=519,sp=512,rp=513,ap=514,fu=515,op=516,lp=517,pu=518,mu=519,gu=35044,xc=35048;var xu="300 es",Wn=2e3,ur=2001;function Cm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Pm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ca(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cp(){let s=ca("canvas");return s.style.display="block",s}var Wd={},dr=null;function ha(...s){let t="THREE."+s.shift();dr?dr("log",t,...s):console.log(t,...s)}function hp(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Nt(...s){s=hp(s);let t="THREE."+s.shift();if(dr)dr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Gt(...s){s=hp(s);let t="THREE."+s.shift();if(dr)dr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ea(...s){let t=s.join(" ");t in Wd||(Wd[t]=!0,Nt(...s))}function up(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var dp={[$o]:$o,[Ko]:Qo,[Jo]:Jo,[hr]:jo,[Zo]:Zo,[Qo]:Ko,[tl]:tl,[jo]:hr},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xd=1234567,na=Math.PI/180,fr=180/Math.PI;function Fi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[s&255]+sn[s>>8&255]+sn[s>>16&255]+sn[s>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function jt(s,t,e){return Math.max(t,Math.min(e,s))}function _u(s,t){return(s%t+t)%t}function Im(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Lm(s,t,e){return s!==t?(e-s)/(t-s):0}function ia(s,t,e){return(1-e)*s+e*t}function Dm(s,t,e,n){return ia(s,t,1-Math.exp(-e*n))}function Nm(s,t=1){return t-Math.abs(_u(s,t*2)-t)}function Um(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Fm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Om(s,t){return s+Math.floor(Math.random()*(t-s+1))}function km(s,t){return s+Math.random()*(t-s)}function Bm(s){return s*(.5-Math.random())}function zm(s){s!==void 0&&(Xd=s);let t=Xd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hm(s){return s*na}function Gm(s){return s*fr}function Vm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Wm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function yu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Xm(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),d=a((t+n)/2),u=r((t-n)/2),h=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*d,c*u,c*h,o*l);break;case"YZY":s.set(c*h,o*d,c*u,o*l);break;case"ZXZ":s.set(c*u,c*h,o*d,o*l);break;case"XZX":s.set(o*d,c*p,c*f,o*l);break;case"YXY":s.set(c*f,o*d,c*p,o*l);break;case"ZYZ":s.set(c*p,c*f,o*d,o*l);break;default:Nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _c(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vu(s,t){if(t.constructor===Float32Array)return s;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Mu(s,t){if(t.constructor===Float32Array)return s;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Xa={DEG2RAD:na,RAD2DEG:fr,generateUUID:Fi,clamp:jt,euclideanModulo:_u,mapLinear:Im,inverseLerp:Lm,lerp:ia,damp:Dm,pingpong:Nm,smoothstep:Um,smootherstep:Fm,randInt:Om,randFloat:km,randFloatSpread:Bm,seededRandom:zm,degToRad:Hm,radToDeg:Gm,isPowerOfTwo:Vm,ceilPowerOfTwo:Wm,floorPowerOfTwo:yu,setQuaternionFromProperEuler:Xm,normalize:Mu,denormalize:vu},vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],d=n[i+2],u=n[i+3],h=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==h||l!==f||d!==p){let g=c*h+l*f+d*p+u*x;g<0&&(h=-h,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),v=Math.sin(_);m=Math.sin(m*_)/v,o=Math.sin(o*_)/v,c=c*m+h*o,l=l*m+f*o,d=d*m+p*o,u=u*m+x*o}else{c=c*m+h*o,l=l*m+f*o,d=d*m+p*o,u=u*m+x*o;let _=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=_,l*=_,d*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],d=n[i+3],u=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+d*u+c*f-l*h,t[e+1]=c*p+d*h+l*u-o*f,t[e+2]=l*p+d*f+o*h-c*u,t[e+3]=d*p-o*u-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(i/2),u=o(r/2),h=c(n/2),f=c(i/2),p=c(r/2);switch(a){case"XYZ":this._x=h*d*u+l*f*p,this._y=l*f*u-h*d*p,this._z=l*d*p+h*f*u,this._w=l*d*u-h*f*p;break;case"YXZ":this._x=h*d*u+l*f*p,this._y=l*f*u-h*d*p,this._z=l*d*p-h*f*u,this._w=l*d*u+h*f*p;break;case"ZXY":this._x=h*d*u-l*f*p,this._y=l*f*u+h*d*p,this._z=l*d*p+h*f*u,this._w=l*d*u-h*f*p;break;case"ZYX":this._x=h*d*u-l*f*p,this._y=l*f*u+h*d*p,this._z=l*d*p-h*f*u,this._w=l*d*u+h*f*p;break;case"YZX":this._x=h*d*u+l*f*p,this._y=l*f*u+h*d*p,this._z=l*d*p-h*f*u,this._w=l*d*u-h*f*p;break;case"XZY":this._x=h*d*u-l*f*p,this._y=l*f*u-h*d*p,this._z=l*d*p+h*f*u,this._w=l*d*u+h*f*p;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],d=e[6],u=e[10],h=n+o+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(d-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+a*o+i*l-r*c,this._y=i*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-i*o,this._w=a*d-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,e=Math.sin(e*l)/d,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),d=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*d,this.y=n+c*d+o*l-r*u,this.z=i+c*u+r*d-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dh.copy(this).projectOnVector(t),this.sub(dh)}reflect(t){return this.sub(dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dh=new P,qd=new Pe,Wt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){let d=this.elements;return d[0]=t,d[1]=i,d[2]=o,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],u=n[7],h=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],_=i[1],v=i[4],M=i[7],S=i[2],b=i[5],y=i[8];return r[0]=a*x+o*_+c*S,r[3]=a*g+o*v+c*b,r[6]=a*m+o*M+c*y,r[1]=l*x+d*_+u*S,r[4]=l*g+d*v+u*b,r[7]=l*m+d*M+u*y,r[2]=h*x+f*_+p*S,r[5]=h*g+f*v+p*b,r[8]=h*m+f*M+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8];return e*a*d-e*o*l-n*r*d+n*o*c+i*r*l-i*a*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],u=d*a-o*l,h=o*c-d*r,f=l*r-a*c,p=e*u+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*l-d*n)*x,t[2]=(o*n-i*a)*x,t[3]=h*x,t[4]=(d*e-i*c)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return ea("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fh.makeScale(t,e)),this}rotate(t){return ea("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fh.makeRotation(-t)),this}translate(t,e){return ea("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fh=new Wt,Yd=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qm(){let s={enabled:!0,workingColorSpace:oa,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(i.r=cr(i.r),i.g=cr(i.g),i.b=cr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ui?la:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[oa]:{primaries:t,whitePoint:n,transfer:la,toXYZ:Yd,fromXYZ:$d,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Yd,fromXYZ:$d,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),s}var ie=qm();function Ci(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xs,il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xs===void 0&&(Xs=ca("canvas")),Xs.width=t.width,Xs.height=t.height;let i=Xs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ym=0,pr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ph(i[a].image)):r.push(ph(i[a]))}else r=ph(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ph(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?il.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var $m=0,mh=new P,mn=class s extends hi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ci,i=ci,r=qe,a=Mn,o=Ye,c=bn,l=s.DEFAULT_ANISOTROPY,d=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Fi(),this.name="",this.source=new pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ti:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ti:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=au;mn.DEFAULT_ANISOTROPY=1;var pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],d=c[4],u=c[8],h=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,M=(f+1)/2,S=(m+1)/2,b=(d+h)/4,y=(u+x)/4,w=(p+g)/4;return v>M&&v>S?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=b/n,r=y/n):M>S?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=y/r,i=w/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(h-d)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sl=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new pr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ua=class extends mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=re,this.minFilter=re,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rl=class extends mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=re,this.minFilter=re,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ft=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,c,l,d,u,h,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,d,u,h,f,p,x,g)}set(t,e,n,i,r,a,o,c,l,d,u,h,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=d,m[10]=u,m[14]=h,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),a=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*d,f=a*u,p=o*d,x=o*u;e[0]=c*d,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=h-x*l,e[9]=-o*c,e[2]=x-h*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*d,f=c*u,p=l*d,x=l*u;e[0]=h+x*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*d,e[9]=-o,e[2]=f*o-p,e[6]=x+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*d,f=c*u,p=l*d,x=l*u;e[0]=h-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*d,e[9]=x-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*d,f=a*u,p=o*d,x=o*u;e[0]=c*d,e[4]=p*l-f,e[8]=h*l+x,e[1]=c*u,e[5]=x*l+h,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*d,e[4]=x-h*u,e[8]=p*u+f,e[1]=u,e[5]=a*d,e[9]=-o*d,e[2]=-l*d,e[6]=f*u+p,e[10]=h-x*u}else if(t.order==="XZY"){let h=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*d,e[4]=-u,e[8]=l*d,e[1]=h*u+x,e[5]=a*d,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*d,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zm,t,Km)}lookAt(t,e,n){let i=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Vi.crossVectors(n,An),Vi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Vi.crossVectors(n,An)),Vi.normalize(),yo.crossVectors(An,Vi),i[0]=Vi.x,i[4]=yo.x,i[8]=An.x,i[1]=Vi.y,i[5]=yo.y,i[9]=An.y,i[2]=Vi.z,i[6]=yo.z,i[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],u=n[5],h=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],v=n[7],M=n[11],S=n[15],b=i[0],y=i[4],w=i[8],C=i[12],A=i[1],I=i[5],U=i[9],W=i[13],L=i[2],X=i[6],B=i[10],O=i[14],$=i[3],z=i[7],q=i[11],Q=i[15];return r[0]=a*b+o*A+c*L+l*$,r[4]=a*y+o*I+c*X+l*z,r[8]=a*w+o*U+c*B+l*q,r[12]=a*C+o*W+c*O+l*Q,r[1]=d*b+u*A+h*L+f*$,r[5]=d*y+u*I+h*X+f*z,r[9]=d*w+u*U+h*B+f*q,r[13]=d*C+u*W+h*O+f*Q,r[2]=p*b+x*A+g*L+m*$,r[6]=p*y+x*I+g*X+m*z,r[10]=p*w+x*U+g*B+m*q,r[14]=p*C+x*W+g*O+m*Q,r[3]=_*b+v*A+M*L+S*$,r[7]=_*y+v*I+M*X+S*z,r[11]=_*w+v*U+M*B+S*q,r[15]=_*C+v*W+M*O+S*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],d=t[2],u=t[6],h=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],_=c*f-l*h,v=o*f-l*u,M=o*h-c*u,S=a*f-l*d,b=a*h-c*d,y=a*u-o*d;return e*(x*_-g*v+m*M)-n*(p*_-g*S+m*b)+i*(p*v-x*S+m*y)-r*(p*M-x*b+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],d=t[10];return e*(a*d-o*l)-n*(r*d-o*c)+i*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],u=t[9],h=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=e*o-n*a,v=e*c-i*a,M=e*l-r*a,S=n*c-i*o,b=n*l-r*o,y=i*l-r*c,w=d*x-u*p,C=d*g-h*p,A=d*m-f*p,I=u*g-h*x,U=u*m-f*x,W=h*m-f*g,L=_*W-v*U+M*I+S*A-b*C+y*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/L;return t[0]=(o*W-c*U+l*I)*X,t[1]=(i*U-n*W-r*I)*X,t[2]=(x*y-g*b+m*S)*X,t[3]=(h*b-u*y-f*S)*X,t[4]=(c*A-a*W-l*C)*X,t[5]=(e*W-i*A+r*C)*X,t[6]=(g*M-p*y-m*v)*X,t[7]=(d*y-h*M+f*v)*X,t[8]=(a*U-o*A+l*w)*X,t[9]=(n*A-e*U-r*w)*X,t[10]=(p*b-x*M+m*_)*X,t[11]=(u*M-d*b-f*_)*X,t[12]=(o*C-a*I-c*w)*X,t[13]=(e*I-n*C+i*w)*X,t[14]=(x*v-p*S-g*_)*X,t[15]=(d*S-u*v+h*_)*X,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,d*o+n,d*c-i*a,0,l*c-i*o,d*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,d=a+a,u=o+o,h=r*l,f=r*d,p=r*u,x=a*d,g=a*u,m=o*u,_=c*l,v=c*d,M=c*u,S=n.x,b=n.y,y=n.z;return i[0]=(1-(x+m))*S,i[1]=(f+M)*S,i[2]=(p-v)*S,i[3]=0,i[4]=(f-M)*b,i[5]=(1-(h+m))*b,i[6]=(g+_)*b,i[7]=0,i[8]=(p+v)*y,i[9]=(g-_)*y,i[10]=(1-(h+x))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=qs.set(i[0],i[1],i[2]).length(),o=qs.set(i[4],i[5],i[6]).length(),c=qs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Kn.copy(this);let l=1/a,d=1/o,u=1/c;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=d,Kn.elements[5]*=d,Kn.elements[6]*=d,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,e.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,i,r,a,o=Wn,c=!1){let l=this.elements,d=2*r/(e-t),u=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===Wn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ur)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Wn,c=!1){let l=this.elements,d=2/(e-t),u=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===Wn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===ur)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qs=new P,Kn=new Ft,Zm=new P(0,0,0),Km=new P(1,1,1),Vi=new P,yo=new P,An=new P,Zd=new Ft,Kd=new Pe,on=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],d=i[9],u=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kd.setFromEuler(this),this.setFromQuaternion(Kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jm=0,Jd=new P,Ys=new Pe,Si=new Ft,vo=new P,Wr=new P,jm=new P,Qm=new Pe,jd=new P(1,0,0),Qd=new P(0,1,0),tf=new P(0,0,1),ef={type:"added"},tg={type:"removed"},$s={type:"childadded",child:null},gh={type:"childremoved",child:null},Re=class s extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new on,n=new Pe,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Wt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(jd,t)}rotateY(t){return this.rotateOnAxis(Qd,t)}rotateZ(t){return this.rotateOnAxis(tf,t)}translateOnAxis(t,e){return Jd.copy(t).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jd,t)}translateY(t){return this.translateOnAxis(Qd,t)}translateZ(t){return this.translateOnAxis(tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vo.copy(t):vo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Wr,vo,this.up):Si.lookAt(vo,Wr,this.up),this.quaternion.setFromRotationMatrix(Si),i&&(Si.extractRotation(i.matrixWorld),Ys.setFromRotationMatrix(Si),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ef),$s.child=t,this.dispatchEvent($s),$s.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tg),gh.child=t,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ef),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,jm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Qm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),d=a(t.images),u=a(t.shapes),h=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Re.DEFAULT_UP=new P(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var se=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},eg={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&h>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function xh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=_u(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xh(a,r,t+1/3),this.g=xh(a,r,t),this.b=xh(a,r,t-1/3)}return ie.colorSpaceToWorking(this,i),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=fp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return ie.workingToColorSpace(rn.copy(this),t),Math.round(jt(rn.r*255,0,255))*65536+Math.round(jt(rn.g*255,0,255))*256+Math.round(jt(rn.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(rn.copy(this),e);let n=rn.r,i=rn.g,r=rn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=d<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Ee){ie.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,i=rn.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(Mo);let n=ia(Wi.h,Mo.h,e),i=ia(Wi.s,Mo.s,e),r=ia(Wi.l,Mo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ct;Ct.NAMES=fp;var fa=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xs=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new P,wi=new P,_h=new P,Ei=new P,Zs=new P,Ks=new P,nf=new P,yh=new P,vh=new P,Mh=new P,bh=new pe,Sh=new pe,wh=new pe,Ri=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Jn.subVectors(t,e),i.cross(Jn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Jn.subVectors(i,e),wi.subVectors(n,e),_h.subVectors(t,e);let a=Jn.dot(Jn),o=Jn.dot(wi),c=Jn.dot(_h),l=wi.dot(wi),d=wi.dot(_h),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(l*c-o*d)*h,p=(a*d-o*c)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(a,Ei.y),c.addScaledVector(o,Ei.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return bh.setScalar(0),Sh.setScalar(0),wh.setScalar(0),bh.fromBufferAttribute(t,e),Sh.fromBufferAttribute(t,n),wh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(bh,r.x),a.addScaledVector(Sh,r.y),a.addScaledVector(wh,r.z),a}static isFrontFacing(t,e,n,i){return Jn.subVectors(n,e),wi.subVectors(t,e),Jn.cross(wi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Jn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Zs.subVectors(i,n),Ks.subVectors(r,n),yh.subVectors(t,n);let c=Zs.dot(yh),l=Ks.dot(yh);if(c<=0&&l<=0)return e.copy(n);vh.subVectors(t,i);let d=Zs.dot(vh),u=Ks.dot(vh);if(d>=0&&u<=d)return e.copy(i);let h=c*u-d*l;if(h<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),e.copy(n).addScaledVector(Zs,a);Mh.subVectors(t,r);let f=Zs.dot(Mh),p=Ks.dot(Mh);if(p>=0&&f<=p)return e.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Ks,o);let g=d*p-f*u;if(g<=0&&u-d>=0&&f-p>=0)return nf.subVectors(r,i),o=(u-d)/(u-d+(f-p)),e.copy(i).addScaledVector(nf,o);let m=1/(g+x+h);return a=x*m,o=h*m,e.copy(n).addScaledVector(Zs,a).addScaledVector(Ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ke=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xr),So.subVectors(this.max,Xr),Js.subVectors(t.a,Xr),js.subVectors(t.b,Xr),Qs.subVectors(t.c,Xr),Xi.subVectors(js,Js),qi.subVectors(Qs,js),fs.subVectors(Js,Qs);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-fs.z,fs.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,fs.z,0,-fs.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-fs.y,fs.x,0];return!Eh(e,Js,js,Qs,So)||(e=[1,0,0,0,1,0,0,0,1],!Eh(e,Js,js,Qs,So))?!1:(wo.crossVectors(Xi,qi),e=[wo.x,wo.y,wo.z],Eh(e,Js,js,Qs,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new P,new P,new P,new P,new P,new P,new P,new P],jn=new P,bo=new Ke,Js=new P,js=new P,Qs=new P,Xi=new P,qi=new P,fs=new P,Xr=new P,So=new P,wo=new P,ps=new P;function Eh(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ps.fromArray(s,r);let o=i.x*Math.abs(ps.x)+i.y*Math.abs(ps.y)+i.z*Math.abs(ps.z),c=t.dot(ps),l=e.dot(ps),d=n.dot(ps);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var De=new P,Eo=new vt,ng=0,Xe=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ng++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gu,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?_c(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mu(t,this.array)}};var _s=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pa=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ot=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},ig=new Ke,qr=new P,Th=new P,ei=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ig.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qr.subVectors(t,this.center);let e=qr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(qr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qr.copy(t.center).add(Th)),this.expandByPoint(qr.copy(t.center).sub(Th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sg=0,Vn=new Ft,Ah=new Re,tr=new P,Rn=new Ke,Yr=new Ke,We=new P,le=class s extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cm(t)?pa:_s)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Ah.lookAt(t),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ke);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(Rn.min,Yr.min),Rn.expandByPoint(We),We.addVectors(Rn.max,Yr.max),Rn.expandByPoint(We)):(Rn.expandByPoint(Yr.min),Rn.expandByPoint(Yr.max))}Rn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)We.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(We));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)We.fromBufferAttribute(o,l),c&&(tr.fromBufferAttribute(t,l),We.add(tr)),i=Math.max(i,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new P,c[C]=new P;let d=new P,u=new P,h=new P,f=new vt,p=new vt,x=new vt,g=new P,m=new P;function _(C,A,I){l[C]=l[A]=l[I]=1,d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,I),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),u.sub(d),h.sub(d),p.sub(f),x.sub(f);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(U),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(U),o[C].add(g),o[A].add(g),o[I].add(g),c[C].add(m),c[A].add(m),c[I].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,A=v.length;C<A;++C){let I=v[C],U=I.start,W=I.count;for(let L=U,X=U+W;L<X;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new P,S=new P,b=new P,y=new P;function w(C){b.fromBufferAttribute(i,C),y.copy(b);let A=o[C];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),S.crossVectors(y,A);let U=S.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,U)}for(let C=0,A=n.count;C<A;++C)l[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new P,r=new P,a=new P,o=new P,c=new P,l=new P,d=new P,u=new P;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),d.subVectors(a,r),u.subVectors(i,r),d.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(d),c.add(d),l.add(d),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),d.subVectors(a,r),u.subVectors(i,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,c){let l=o.array,d=o.itemSize,u=o.normalized,h=new l.constructor(c.length*d),f=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*d;for(let m=0;m<d;m++)h[p++]=l[f++]}return new Xe(h,d,u)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,u=l.length;d<u;d++){let h=l[d],f=t(h,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];d.push(f.toJSON(t.data))}d.length>0&&(i[c]=d,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let d=i[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],u=r[l];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,d=a.length;l<d;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},al=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gu,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function sf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Fi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var pn=new P,ma=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?_c(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mu(t,this.data.array)}},Rh=new P,rg=new P,ag=new Wt,Qn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Rh.subVectors(n,e).cross(rg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Rh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ag.getNormalMatrix(t),i=this.coplanarPoint(Rh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},og=0,ni=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=br,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=jh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},gr=class extends ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},er,$r=new P,nr=new P,ir=new P,sr=new vt,Zr=new vt,pp=new Ft,To=new P,Kr=new P,Ao=new P,rf=new vt,Ch=new vt,af=new vt,ga=class extends Re{constructor(t=new gr){if(super(),this.isSprite=!0,this.type="Sprite",er===void 0){er=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new al(e,5);er.setIndex([0,1,2,0,2,3]),er.setAttribute("position",new ma(n,3,0,!1)),er.setAttribute("uv",new ma(n,2,3,!1))}this.geometry=er,this.material=t,this.center=new vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),pp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Ro(To.set(-.5,-.5,0),ir,a,nr,i,r),Ro(Kr.set(.5,-.5,0),ir,a,nr,i,r),Ro(Ao.set(.5,.5,0),ir,a,nr,i,r),rf.set(0,0),Ch.set(1,0),af.set(1,1);let o=t.ray.intersectTriangle(To,Kr,Ao,!1,$r);if(o===null&&(Ro(Kr.set(-.5,.5,0),ir,a,nr,i,r),Ch.set(0,1),o=t.ray.intersectTriangle(To,Ao,Kr,!1,$r),o===null))return;let c=t.ray.origin.distanceTo($r);c<t.near||c>t.far||e.push({distance:c,point:$r.clone(),uv:Ri.getInterpolation($r,To,Kr,Ao,rf,Ch,af,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ro(s,t,e,n,i,r){sr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Zr.x=r*sr.x-i*sr.y,Zr.y=i*sr.x+r*sr.y):Zr.copy(sr),s.copy(t),s.x+=Zr.x,s.y+=Zr.y,s.applyMatrix4(pp)}var Ai=new P,Ph=new P,Co=new P,Po=new P,xr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ph.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Po.copy(this.origin).sub(Ph);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Co),o=Po.dot(this.direction),c=-Po.dot(Co),l=Po.lengthSq(),d=Math.abs(1-a*a),u,h,f,p;if(d>0)if(u=a*c-o,h=a*o-c,p=r*d,u>=0)if(h>=-p)if(h<=p){let x=1/d;u*=x,h*=x,f=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*c)+l;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l):h<=p?(u=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ph).addScaledVector(Co,h),f}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),i=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l),d>=0?(r=(t.min.y-h.y)*d,a=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,a=(t.min.y-h.y)*d),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,u=t.x-a.x,h=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,v=n.z-a.z,M=Math.abs(c),S=Math.abs(l),b=Math.abs(d),y,w,C,A,I,U,W,L,X,B,O,$;if(M>=S&&M>=b?(C=c,U=u,X=p,$=m,c>=0?(y=l,w=d,A=h,I=f,W=x,L=g,B=_,O=v):(y=d,w=l,A=f,I=h,W=g,L=x,B=v,O=_)):S>=b?(C=l,U=h,X=x,$=_,l>=0?(y=d,w=c,A=f,I=u,W=g,L=p,B=v,O=m):(y=c,w=d,A=u,I=f,W=p,L=g,B=m,O=v)):(C=d,U=f,X=g,$=v,d>=0?(y=c,w=l,A=u,I=h,W=p,L=x,B=m,O=_):(y=l,w=c,A=h,I=u,W=x,L=p,B=_,O=m)),C===0)return null;let z=y/C,q=w/C,Q=1/C,_t=A-z*U,Pt=I-q*U,K=W-z*X,nt=L-q*X,mt=B-z*$,Et=O-q*$,ot=mt*nt-Et*K,Lt=_t*Et-Pt*mt,ye=K*Pt-nt*_t;if(i){if(ot<0||Lt<0||ye<0)return null}else if((ot<0||Lt<0||ye<0)&&(ot>0||Lt>0||ye>0))return null;let kt=ot+Lt+ye;if(kt===0)return null;let oe=Q*(ot*U+Lt*X+ye*$);return(kt>0?oe<0:oe>0)?null:this.at(oe/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},of=new Ft,ms=new xr,Io=new ei,lf=new P,Lo=new P,Do=new P,No=new P,Ih=new P,Uo=new P,cf=new P,Fo=new P,ct=class extends Re{constructor(t=new le,e=new ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Uo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=o[c],u=r[c];d!==0&&(Ih.fromBufferAttribute(u,t),a?Uo.addScaledVector(Ih,d):Uo.addScaledVector(Ih.sub(e),d))}e.add(Uo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(Io.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Io,lf)===null||ms.origin.distanceToSquared(lf)>(t.far-t.near)**2))&&(of.copy(r).invert(),ms.copy(t.ray).applyMatrix4(of),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,S=v;M<S;M+=3){let b=o.getX(M),y=o.getX(M+1),w=o.getX(M+2);i=Oo(this,m,t,n,l,d,u,b,y,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),v=o.getX(g+1),M=o.getX(g+2);i=Oo(this,a,t,n,l,d,u,_,v,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,S=v;M<S;M+=3){let b=M,y=M+1,w=M+2;i=Oo(this,m,t,n,l,d,u,b,y,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,v=g+1,M=g+2;i=Oo(this,a,t,n,l,d,u,_,v,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function lg(s,t,e,n,i,r,a,o){let c;if(t.side===je?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===ts,o),c===null)return null;Fo.copy(o),Fo.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Fo);return l<e.near||l>e.far?null:{distance:l,point:Fo.clone(),object:s}}function Oo(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Lo),s.getVertexPosition(c,Do),s.getVertexPosition(l,No);let d=lg(s,t,e,n,Lo,Do,No,cf);if(d){let u=new P;Ri.getBarycoord(cf,Lo,Do,No,u),i&&(d.uv=Ri.getInterpolatedAttribute(i,o,c,l,u,new vt)),r&&(d.uv1=Ri.getInterpolatedAttribute(r,o,c,l,u,new vt)),a&&(d.normal=Ri.getInterpolatedAttribute(a,o,c,l,u,new P),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new P,materialIndex:0};Ri.getNormal(Lo,Do,No,h.normal),d.face=h,d.barycoord=u}return d}var Jr=new pe,hf=new pe,uf=new pe,cg=new pe,df=new Ft,ko=new P,Lh=new ei,ff=new Ft,Dh=new xr,xa=class extends ct{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bh,this.bindMatrix=new Ft,this.bindMatrixInverse=new Ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ke),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ko),this.boundingBox.expandByPoint(ko)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ko),this.boundingSphere.expandByPoint(ko)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lh.copy(this.boundingSphere),Lh.applyMatrix4(i),t.ray.intersectsSphere(Lh)!==!1&&(ff.copy(i).invert(),Dh.copy(t.ray).applyMatrix4(ff),!(this.boundingBox!==null&&Dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Dh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new pe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Bh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;hf.fromBufferAttribute(i.attributes.skinIndex,t),uf.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Jr.copy(e),e.set(0,0,0,0)):(Jr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Jr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=uf.getComponent(r);if(a!==0){let o=hf.getComponent(r);df.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(cg.copy(Jr).applyMatrix4(df),a)}}return e.isVector4&&(e.w=Jr.w),e.applyMatrix4(this.bindMatrixInverse)}},_r=class extends Re{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xn=class extends mn{constructor(t=null,e=1,n=1,i,r,a,o,c,l=re,d=re,u,h){super(null,a,o,c,l,d,i,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pf=new Ft,hg=new Ft,_a=class s{constructor(t=[],e=[]){this.uuid=Fi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ft)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ft;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:hg;pf.multiplyMatrices(o,e[r]),pf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Xn(e,t,t,Ye,Pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(Nt("Skeleton: No bone found with UUID:",r),a=new _r),this.bones.push(a),this.boneInverses.push(new Ft().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},ya=class extends Xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rr=new Ft,mf=new Ft,Bo=[],gf=new Ke,ug=new Ft,jr=new ct,Qr=new ei,ys=class extends ct{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ug)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ke),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),gf.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union(gf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Qr.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,rr),mf.multiplyMatrices(n,rr),jr.matrixWorld=mf,jr.raycast(t,Bo);for(let a=0,o=Bo.length;a<o;a++){let c=Bo[a];c.instanceId=r,c.object=this,e.push(c)}Bo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xn(new Float32Array(i*this.count),i,this.count,Ol,Pn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gs=new ei,dg=new vt(.5,.5),zo=new P,$i=class{constructor(t=new Qn,e=new Qn,n=new Qn,i=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],u=r[5],h=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],v=r[13],M=r[14],S=r[15];if(i[0].setComponents(l-a,f-d,m-p,S-_).normalize(),i[1].setComponents(l+a,f+d,m+p,S+_).normalize(),i[2].setComponents(l+o,f+u,m+x,S+v).normalize(),i[3].setComponents(l-o,f-u,m-x,S-v).normalize(),n)i[4].setComponents(c,h,g,M).normalize(),i[5].setComponents(l-c,f-h,m-g,S-M).normalize();else if(i[4].setComponents(l-c,f-h,m-g,S-M).normalize(),e===Wn)i[5].setComponents(l+c,f+h,m+g,S+M).normalize();else if(e===ur)i[5].setComponents(c,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=dg.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(zo.x=i.normal.x>0?t.max.x:t.min.x,zo.y=i.normal.y>0?t.max.y:t.min.y,zo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xf=new Ft,ol=class s{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];xf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new $i),n[i].setFromProjectionMatrix(xf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new $i),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Zi=class extends ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ll=new P,cl=new P,_f=new Ft,ta=new xr,Ho=new ei,Nh=new P,yf=new P,vs=class extends Re{constructor(t=new le,e=new Zi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ll.fromBufferAttribute(e,i-1),cl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ll.distanceTo(cl);t.setAttribute("lineDistance",new Ot(n,1))}else Nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(i),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;_f.copy(i).invert(),ta.copy(t.ray).applyMatrix4(_f);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=l){let m=d.getX(x),_=d.getX(x+1),v=Go(this,t,ta,c,m,_,x);v&&e.push(v)}if(this.isLineLoop){let x=d.getX(p-1),g=d.getX(f),m=Go(this,t,ta,c,x,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=l){let m=Go(this,t,ta,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Go(this,t,ta,c,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Go(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(ll.fromBufferAttribute(o,i),cl.fromBufferAttribute(o,r),e.distanceSqToSegment(ll,cl,Nh,yf)>n)return;Nh.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Nh);if(!(l<t.near||l>t.far))return{distance:l,point:yf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var va=class extends mn{constructor(t=[],e=Ts,n,i,r,a,o,c,l,d){super(t,e,n,i,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ui=class extends mn{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends mn{constructor(t,e,n=si,i,r,a,o=re,c=re,l,d=Pi,u=1){if(d!==Pi&&d!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,i,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ma=class extends Ii{constructor(t,e=si,n=Ts,i,r,a=re,o=re,c,l=Pi){let d={width:t,height:t,depth:1},u=[d,d,d,d,d,d];super(t,t,e,n,i,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ba=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$t=class s extends le{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],u=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(u,2));function p(x,g,m,_,v,M,S,b,y,w,C){let A=M/y,I=S/w,U=M/2,W=S/2,L=b/2,X=y+1,B=w+1,O=0,$=0,z=new P;for(let q=0;q<B;q++){let Q=q*I-W;for(let _t=0;_t<X;_t++){let Pt=_t*A-U;z[x]=Pt*_,z[g]=Q*v,z[m]=L,l.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[m]=b>0?1:-1,d.push(z.x,z.y,z.z),u.push(_t/y),u.push(1-q/w),O+=1}}for(let q=0;q<w;q++)for(let Q=0;Q<y;Q++){let _t=h+Q+X*q,Pt=h+Q+X*(q+1),K=h+(Q+1)+X*(q+1),nt=h+(Q+1)+X*q;c.push(_t,Pt,nt),c.push(Pt,K,nt),$+=6}o.addGroup(f,$,C),f+=$,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var di=class s extends le{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new P,d=new vt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){let f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[h]/t+1)/2,d.y=(a[h+1]/t+1)/2,c.push(d.x,d.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(o,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Vt=class s extends le{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let d=[],u=[],h=[],f=[],p=0,x=[],g=n/2,m=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(f,2));function _(){let M=new P,S=new P,b=0,y=(e-t)/n;for(let w=0;w<=r;w++){let C=[],A=w/r,I=A*(e-t)+t;for(let U=0;U<=i;U++){let W=U/i,L=W*c+o,X=Math.sin(L),B=Math.cos(L);S.x=I*X,S.y=-A*n+g,S.z=I*B,u.push(S.x,S.y,S.z),M.set(X,y,B).normalize(),h.push(M.x,M.y,M.z),f.push(W,1-A),C.push(p++)}x.push(C)}for(let w=0;w<i;w++)for(let C=0;C<r;C++){let A=x[C][w],I=x[C+1][w],U=x[C+1][w+1],W=x[C][w+1];(t>0||C!==0)&&(d.push(A,I,W),b+=3),(e>0||C!==r-1)&&(d.push(I,U,W),b+=3)}l.addGroup(m,b,0),m+=b}function v(M){let S=p,b=new vt,y=new P,w=0,C=M===!0?t:e,A=M===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,g*A,0),h.push(0,A,0),f.push(.5,.5),p++;let I=p;for(let U=0;U<=i;U++){let L=U/i*c+o,X=Math.cos(L),B=Math.sin(L);y.x=C*B,y.y=g*A,y.z=C*X,u.push(y.x,y.y,y.z),h.push(0,A,0),b.x=X*.5+.5,b.y=B*.5*A+.5,f.push(b.x,b.y),p++}for(let U=0;U<i;U++){let W=S+U,L=I+U;M===!0?d.push(L,L+1,W):d.push(L+1,L,W),w+=3}l.addGroup(m,w,M===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Je=class s extends Vt{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sa=class s extends le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),l(n),d(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new P,M=new P,S=new P;for(let b=0;b<e.length;b+=3)f(e[b+0],v),f(e[b+1],M),f(e[b+2],S),c(v,M,S,_)}function c(_,v,M,S){let b=S+1,y=[];for(let w=0;w<=b;w++){y[w]=[];let C=_.clone().lerp(M,w/b),A=v.clone().lerp(M,w/b),I=b-w;for(let U=0;U<=I;U++)U===0&&w===b?y[w][U]=C:y[w][U]=C.clone().lerp(A,U/I)}for(let w=0;w<b;w++)for(let C=0;C<2*(b-w)-1;C++){let A=Math.floor(C/2);C%2===0?(h(y[w][A+1]),h(y[w+1][A]),h(y[w][A])):(h(y[w][A+1]),h(y[w+1][A+1]),h(y[w+1][A]))}}function l(_){let v=new P;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(_),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function d(){let _=new P;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let M=g(_)/2/Math.PI+.5,S=m(_)/Math.PI+.5;a.push(M,1-S)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let v=a[_+0],M=a[_+2],S=a[_+4],b=Math.max(v,M,S),y=Math.min(v,M,S);b>.9&&y<.1&&(v<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function f(_,v){let M=_*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function p(){let _=new P,v=new P,M=new P,S=new P,b=new vt,y=new vt,w=new vt;for(let C=0,A=0;C<r.length;C+=9,A+=6){_.set(r[C+0],r[C+1],r[C+2]),v.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),b.set(a[A+0],a[A+1]),y.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),S.copy(_).add(v).add(M).divideScalar(3);let I=g(S);x(b,A+0,_,I),x(y,A+2,v,I),x(w,A+4,M,I)}}function x(_,v,M,S){S<0&&_.x===1&&(a[v]=_.x-1),M.x===0&&M.z===0&&(a[v]=S/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Nt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let d=n[i],h=n[i+1]-d,f=(a-d)/h;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new vt:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],r=[],a=[],o=new P,c=new Ft;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,d=Math.abs(i[0].x),u=Math.abs(i[0].y),h=Math.abs(i[0].z);d<=l&&(l=d,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(jt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(jt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},wa=class extends qn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new vt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*d-f*u+this.aX,l=h*u+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hl=class extends wa{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,u){let h=(a-r)/l-(o-r)/(l+d)+(o-a)/d,f=(o-a)/d-(c-a)/(d+u)+(c-o)/u;h*=d,f*=d,i(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var vf=new P,Mf=new P,Uh=new bu,Fh=new bu,Oh=new bu,Li=class extends qn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=i[(o-1)%r]:(Mf.subVectors(i[0],i[1]).add(i[0]),l=Mf);let u=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?d=i[(o+2)%r]:(vf.subVectors(i[r-1],i[r-2]).add(i[r-1]),d=vf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Uh.initNonuniformCatmullRom(l.x,u.x,h.x,d.x,p,x,g),Fh.initNonuniformCatmullRom(l.y,u.y,h.y,d.y,p,x,g),Oh.initNonuniformCatmullRom(l.z,u.z,h.z,d.z,p,x,g)}else this.curveType==="catmullrom"&&(Uh.initCatmullRom(l.x,u.x,h.x,d.x,this.tension),Fh.initCatmullRom(l.y,u.y,h.y,d.y,this.tension),Oh.initCatmullRom(l.z,u.z,h.z,d.z,this.tension));return n.set(Uh.calc(c),Fh.calc(c),Oh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bf(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function fg(s,t){let e=1-s;return e*e*t}function pg(s,t){return 2*(1-s)*s*t}function mg(s,t){return s*s*t}function sa(s,t,e,n){return fg(s,t)+pg(s,e)+mg(s,n)}function gg(s,t){let e=1-s;return e*e*e*t}function xg(s,t){let e=1-s;return 3*e*e*s*t}function _g(s,t){return 3*(1-s)*s*s*t}function yg(s,t){return s*s*s*t}function ra(s,t,e,n,i){return gg(s,t)+xg(s,e)+_g(s,n)+yg(s,i)}var ul=class extends qn{constructor(t=new vt,e=new vt,n=new vt,i=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new vt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(t,i.x,r.x,a.x,o.x),ra(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends qn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(t,i.x,r.x,a.x,o.x),ra(t,i.y,r.y,a.y,o.y),ra(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fl=class extends qn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends qn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends qn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(sa(t,i.x,r.x,a.x),sa(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends qn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(sa(t,i.x,r.x,a.x),sa(t,i.y,r.y,a.y),sa(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],d=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(bf(o,c.x,l.x,d.x,u.x),bf(o,c.y,l.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new vt().fromArray(i))}return this}},vg=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:Li,CubicBezierCurve:ul,CubicBezierCurve3:dl,EllipseCurve:wa,LineCurve:fl,LineCurve3:pl,QuadraticBezierCurve:ml,QuadraticBezierCurve3:Ea,SplineCurve:gl});var Ki=class s extends Sa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ms=class s extends le{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=jt(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],d=1/e,u=new P,h=new vt,f=new P,p=new P,x=new P,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=e;_++){let v=n+_*d*i,M=Math.sin(v),S=Math.cos(v);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*S,a.push(u.x,u.y,u.z),h.x=_/e,h.y=b/(t.length-1),o.push(h.x,h.y);let y=c[3*b+0]*M,w=c[3*b+1],C=c[3*b+0]*S;l.push(y,w,C)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let M=v+_*t.length,S=M,b=M+t.length,y=M+t.length+1,w=M+1;r.push(S,b,w),r.push(y,w,b)}this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("uv",new Ot(o,2)),this.setAttribute("normal",new Ot(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},bs=class s extends Sa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Me=class s extends le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,d=c+1,u=t/o,h=e/c,f=[],p=[],x=[],g=[];for(let m=0;m<d;m++){let _=m*h-a;for(let v=0;v<l;v++){let M=v*u-r;p.push(M,-_,0),x.push(0,0,1),g.push(v/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){let v=_+l*m,M=_+l*(m+1),S=_+1+l*(m+1),b=_+1+l*m;f.push(v,M,b),f.push(M,S,b)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},fi=class s extends le{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],d=[],u=t,h=(e-t)/i,f=new P,p=new vt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,d.push(p.x,p.y)}u+=h}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,v=_,M=_+n+1,S=_+n+2,b=_+1;o.push(v,M,b),o.push(M,S,b)}}this.setIndex(o),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ln=class s extends le{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,d=[],u=new P,h=new P,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],v=m/n,M=a+v*o,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S),y=0;m===0&&a===0?y=.5/e:m===n&&c===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let C=w/e,A=i+C*r;u.x=-b*Math.cos(A),u.y=S,u.z=b*Math.sin(A),p.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),g.push(C+y,1-v),_.push(l++)}d.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let v=d[m][_+1],M=d[m][_],S=d[m+1][_],b=d[m+1][_+1];(m!==0||a>0)&&f.push(v,M,b),(m!==n-1||c<Math.PI)&&f.push(M,S,b)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ta=class s extends le{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],d=[],u=[],h=new P,f=new P,p=new P;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=i;m++){let _=m/i*r;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(f,h).normalize(),d.push(p.x,p.y,p.z),u.push(m/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,_=(i+1)*(x-1)+g-1,v=(i+1)*(x-1)+g,M=(i+1)*x+g;c.push(m,_,M),c.push(_,v,M)}this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Aa=class s extends le{constructor(t=new Ea(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new vt,d=new P,u=[],h=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(f,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),_(),m()}function g(v){d=t.getPointAt(v/e,d);let M=a.normals[v],S=a.binormals[v];for(let b=0;b<=i;b++){let y=b/i*Math.PI*2,w=Math.sin(y),C=-Math.cos(y);c.x=C*M.x+w*S.x,c.y=C*M.y+w*S.y,c.z=C*M.z+w*S.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=d.x+n*c.x,o.y=d.y+n*c.y,o.z=d.z+n*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=e;v++)for(let M=1;M<=i;M++){let S=(i+1)*(v-1)+(M-1),b=(i+1)*v+(M-1),y=(i+1)*v+M,w=(i+1)*(v-1)+M;p.push(S,b,w),p.push(b,y,w)}}function _(){for(let v=0;v<=e;v++)for(let M=0;M<=i;M++)l.x=v/e,l.y=M/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new vg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Rs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Sf(i))i.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Sf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function cn(s){let t={};for(let e=0;e<s.length;e++){let n=Rs(s[e]);for(let i in n)t[i]=n[i]}return t}function Sf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Mg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Su(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var mp={clone:Rs,merge:cn},bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bg,this.fragmentShader=Sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Mg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(i.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ft().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xl=class extends vn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Di=class extends ni{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ct(16777215),this.specular=new Ct(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Fa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ra=class extends ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Fa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_l=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yl=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ar(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Vo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ji=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vl=class extends Ji{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gh:r=t,o=2*e-n;break;case Vh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gh:a=t,c=2*n-e;break;case Vh:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}let l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,_=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,v=(-1-f)*g+(1.5+f)*x+.5*p,M=f*g-f*x;for(let S=0;S!==o;++S)r[S]=m*a[d+S]+_*a[l+S]+v*a[c+S]+M*a[u+S];return r}},Ml=class extends Ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=(n-e)/(i-e),u=1-d;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*d;return r}},bl=class extends Ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Sl=class extends Ji{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=this.inTangents,u=this.outTangents;if(!d||!u){let p=(n-e)/(i-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*p;return r}let h=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[l+p],g=a[c+p],m=f*h+p*2,_=u[m],v=u[m+1],M=t*h+p*2,S=d[M],b=d[M+1],y=Eg(n,e,_,S,i);r[p]=gp(y,x,v,b,g)}return r}};function gp(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function wg(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Eg(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=gp(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let c=wg(r,t,e,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Cn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ar(e,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ar(t.times,Array),values:ar(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Vo(t.settings)&&(n.settings={inTangents:ar(t.settings.inTangents,Array),outTangents:ar(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case qo:e=this.InterpolantFactoryMethodSmooth;break;case zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Vo(this.settings)&&(wf(this.settings.inTangents,t),wf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Vo(this.settings)&&(Ef(this.settings.inTangents,t),Ef(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Gt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Gt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&Pm(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Gt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],d=t[o+1];if(l!==d&&(o!==1||l!==t[0]))if(i)c=!0;else{let u=o*n,h=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[h+p]||x!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Vo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function wf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Ef(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=nl;var ji=class extends Cn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=aa;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}};wl.prototype.ValueTypeName="color";var El=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}};El.prototype.ValueTypeName="number";var Tl=class extends Ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e),l=t*o;for(let d=l+o;l!==d;l+=4)Pe.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ca=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=aa;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}};Al.prototype.ValueTypeName="vector";var Rl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&i.onStart!==void 0&&i.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,i.onProgress!==void 0&&i.onProgress(d,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){let u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xp=new Rl,Cl=class{constructor(t){this.manager=t!==void 0?t:xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=class extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Pa=class extends yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},kh=new Ft,Tf=new P,Af=new P,Ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tf),Af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Af),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(kh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;t.coordinateSystem===ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(kh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wo=new P,Xo=new Pe,li=new P,Ss=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wo,Xo,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,Xo,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Wo,Xo,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,Xo,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new P,Rf=new vt,Cf=new vt,an=class extends Ss{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,Rf,Cf),e.subVectors(Cf,Rf)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(na*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wh=class extends Ia{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},Yn=class extends yr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},La=class extends Ss{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xh=class extends Ia{constructor(){super(new La(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Xh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var or=-90,lr=1,vr=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(or,lr,t,e);i.layers=this.layers,this.add(i);let r=new an(or,lr,t,e);r.layers=this.layers,this.add(r);let a=new an(or,lr,t,e);a.layers=this.layers,this.add(a);let o=new an(or,lr,t,e);o.layers=this.layers,this.add(o);let c=new an(or,lr,t,e);c.layers=this.layers,this.add(c);let l=new an(or,lr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Pl=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wu="\\[\\]\\.:\\/",Tg=new RegExp("["+wu+"]","g"),Eu="[^"+wu+"]",Ag="[^"+wu.replace("\\.","")+"]",Rg=/((?:WC+[\/:])*)/.source.replace("WC",Eu),Cg=/(WCOD+)?/.source.replace("WCOD",Ag),Pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),Ig=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),Lg=new RegExp("^"+Rg+Cg+Pg+Ig+"$"),Dg=["material","materials","bones","map"],qh=class{constructor(t,e,n){let i=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tg,"")}static parseTrackName(t){let e=Lg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Dg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=qh;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ib=new Float32Array(1);var Na=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Nt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Yh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function Tu(s,t,e,n){let i=Ng(n);switch(e){case uu:return s*t;case Ol:return s*t/i.components*i.byteLength;case kl:return s*t/i.components*i.byteLength;case es:return s*t*2/i.components*i.byteLength;case Bl:return s*t*2/i.components*i.byteLength;case du:return s*t*3/i.components*i.byteLength;case Ye:return s*t*4/i.components*i.byteLength;case zl:return s*t*4/i.components*i.byteLength;case ka:case Ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case za:case Ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Gl:case Wl:return Math.max(s,16)*Math.max(t,8)/4;case Hl:case Vl:return Math.max(s,8)*Math.max(t,8)/2;case Xl:case ql:case $l:case Zl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yl:case Ga:case Kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case rc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ac:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case lc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case uc:case dc:case fc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case pc:case mc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Va:case gc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ng(s){switch(s){case bn:case ou:return{byteLength:1,components:1};case wr:case lu:case In:return{byteLength:2,components:1};case Ul:case Fl:return{byteLength:2,components:4};case si:case Nl:case Pn:return{byteLength:4,components:1};case cu:case hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Bp(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Fg(s){let t=new WeakMap;function e(o,c){let l=o.array,d=o.usage,u=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let d=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,d);else{u.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<u.length;f++){let p=u[h],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,u[h]=x)}u.length=h+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(l,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,Bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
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
#endif`,Wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xg=`#ifdef USE_BATCHING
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
#endif`,qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Jg=`#ifdef USE_BUMPMAP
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
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ax=`#define PI 3.141592653589793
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
} // validated`,ox=`vec3 transformedNormal = objectNormal;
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
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sx=`#ifdef USE_GRADIENTMAP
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
}`,wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ax=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dx=`PhysicalMaterial material;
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
#endif`,Nx=`uniform sampler2D dfgLUT;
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
}`,Ux=`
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qx=`#if defined( USE_POINTS_UV )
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
#endif`,Yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`#ifdef USE_MORPHTARGETS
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
#endif`,Qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r1=`#ifdef USE_NORMALMAP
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
#endif`,a1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M1=`float getShadowMask() {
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
}`,b1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,T1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O1=`uniform sampler2D t2D;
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`uniform float backgroundBlurriness;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`#include <common>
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
}`,V1=`#if DEPTH_PACKING == 3200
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
}`,W1=`#define DISTANCE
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
}`,X1=`#define DISTANCE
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`uniform float scale;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,J1=`uniform vec3 diffuse;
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
}`,j1=`#define LAMBERT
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
}`,Q1=`#define LAMBERT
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
}`,t_=`#define MATCAP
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
}`,e_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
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
}`,s_=`#define PHONG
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
}`,r_=`#define PHONG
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
}`,a_=`#define STANDARD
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
}`,o_=`#define STANDARD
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
}`,l_=`#define TOON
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
}`,c_=`#define TOON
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
}`,h_=`uniform float size;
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
}`,u_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,f_=`uniform vec3 color;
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
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Og,alphahash_pars_fragment:kg,alphamap_fragment:Bg,alphamap_pars_fragment:zg,alphatest_fragment:Hg,alphatest_pars_fragment:Gg,aomap_fragment:Vg,aomap_pars_fragment:Wg,batching_pars_vertex:Xg,batching_vertex:qg,begin_vertex:Yg,beginnormal_vertex:$g,bsdfs:Zg,iridescence_fragment:Kg,bumpmap_pars_fragment:Jg,clipping_planes_fragment:jg,clipping_planes_pars_fragment:Qg,clipping_planes_pars_vertex:tx,clipping_planes_vertex:ex,color_fragment:nx,color_pars_fragment:ix,color_pars_vertex:sx,color_vertex:rx,common:ax,defaultnormal_vertex:ox,displacementmap_pars_vertex:lx,displacementmap_vertex:cx,emissivemap_fragment:hx,emissivemap_pars_fragment:ux,colorspace_fragment:dx,colorspace_pars_fragment:fx,envmap_fragment:px,envmap_common_pars_fragment:mx,envmap_pars_fragment:gx,envmap_pars_vertex:xx,envmap_physical_pars_fragment:Rx,envmap_vertex:_x,fog_vertex:yx,fog_pars_vertex:vx,fog_fragment:Mx,fog_pars_fragment:bx,gradientmap_pars_fragment:Sx,lightmap_pars_fragment:wx,lights_lambert_fragment:Ex,lights_lambert_pars_fragment:Tx,lights_pars_begin:Ax,lights_toon_fragment:Cx,lights_toon_pars_fragment:Px,lights_phong_fragment:Ix,lights_phong_pars_fragment:Lx,lights_physical_fragment:Dx,lights_physical_pars_fragment:Nx,lights_fragment_begin:Ux,lights_fragment_maps:Fx,lights_fragment_end:Ox,lightprobes_pars_fragment:kx,logdepthbuf_fragment:Bx,logdepthbuf_pars_fragment:zx,logdepthbuf_pars_vertex:Hx,logdepthbuf_vertex:Gx,map_fragment:Vx,map_pars_fragment:Wx,map_particle_fragment:Xx,map_particle_pars_fragment:qx,metalnessmap_fragment:Yx,metalnessmap_pars_fragment:$x,morphinstance_vertex:Zx,morphcolor_vertex:Kx,morphnormal_vertex:Jx,morphtarget_pars_vertex:jx,morphtarget_vertex:Qx,normal_fragment_begin:t1,normal_fragment_maps:e1,normal_pars_fragment:n1,normal_pars_vertex:i1,normal_vertex:s1,normalmap_pars_fragment:r1,clearcoat_normal_fragment_begin:a1,clearcoat_normal_fragment_maps:o1,clearcoat_pars_fragment:l1,iridescence_pars_fragment:c1,opaque_fragment:h1,packing:u1,premultiplied_alpha_fragment:d1,project_vertex:f1,dithering_fragment:p1,dithering_pars_fragment:m1,roughnessmap_fragment:g1,roughnessmap_pars_fragment:x1,shadowmap_pars_fragment:_1,shadowmap_pars_vertex:y1,shadowmap_vertex:v1,shadowmask_pars_fragment:M1,skinbase_vertex:b1,skinning_pars_vertex:S1,skinning_vertex:w1,skinnormal_vertex:E1,specularmap_fragment:T1,specularmap_pars_fragment:A1,tonemapping_fragment:R1,tonemapping_pars_fragment:C1,transmission_fragment:P1,transmission_pars_fragment:I1,uv_pars_fragment:L1,uv_pars_vertex:D1,uv_vertex:N1,worldpos_vertex:U1,background_vert:F1,background_frag:O1,backgroundCube_vert:k1,backgroundCube_frag:B1,cube_vert:z1,cube_frag:H1,depth_vert:G1,depth_frag:V1,distance_vert:W1,distance_frag:X1,equirect_vert:q1,equirect_frag:Y1,linedashed_vert:$1,linedashed_frag:Z1,meshbasic_vert:K1,meshbasic_frag:J1,meshlambert_vert:j1,meshlambert_frag:Q1,meshmatcap_vert:t_,meshmatcap_frag:e_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:s_,meshphong_frag:r_,meshphysical_vert:a_,meshphysical_frag:o_,meshtoon_vert:l_,meshtoon_frag:c_,points_vert:h_,points_frag:u_,shadow_vert:d_,shadow_frag:f_,sprite_vert:p_,sprite_frag:m_},bt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},gi={basic:{uniforms:cn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:cn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:cn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:cn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:cn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:cn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:cn([bt.points,bt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:cn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:cn([bt.common,bt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:cn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:cn([bt.sprite,bt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:cn([bt.common,bt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:cn([bt.lights,bt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};gi.physical={uniforms:cn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var yc={r:0,b:0,g:0},g_=new Ft,zp=new Wt;zp.set(-1,0,0,0,1,0,0,0,1);function x_(s,t,e,n,i,r){let a=new Ct(0),o=i===!0?0:1,c,l,d=null,u=0,h=null;function f(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let M=_.backgroundBlurriness>0;v=t.get(v,M)}return v}function p(_){let v=!1,M=f(_);M===null?g(a,o):M&&M.isColor&&(g(M,1),v=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(_,v){let M=f(v);M&&M.isCubeTexture?(l===void 0&&(l=new ct(new $t(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Rs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(zp),l.material.toneMapped=ie.getTransfer(M.colorSpace)!==de,(d!==M||u!==M.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,d=M,u=M.version,h=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ct(new Me(2,2),new vn({name:"BackgroundMaterial",uniforms:Rs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ie.getTransfer(M.colorSpace)!==de,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,h=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,v){_.getRGB(yc,Su(s)),e.buffers.color.setClear(yc.r,yc.g,yc.b,v,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:x,dispose:m}}function __(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(I,U,W,L,X){let B=!1,O=u(I,L,W,U);r!==O&&(r=O,l(r.object)),B=f(I,L,W,X),B&&p(I,L,W,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,M(I,U,W,L),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return s.createVertexArray()}function l(I){return s.bindVertexArray(I)}function d(I){return s.deleteVertexArray(I)}function u(I,U,W,L){let X=L.wireframe===!0,B=n[U.id];B===void 0&&(B={},n[U.id]=B);let O=I.isInstancedMesh===!0?I.id:0,$=B[O];$===void 0&&($={},B[O]=$);let z=$[W.id];z===void 0&&(z={},$[W.id]=z);let q=z[X];return q===void 0&&(q=h(c()),z[X]=q),q}function h(I){let U=[],W=[],L=[];for(let X=0;X<e;X++)U[X]=0,W[X]=0,L[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:L,object:I,attributes:{},index:null}}function f(I,U,W,L){let X=r.attributes,B=U.attributes,O=0,$=W.getAttributes();for(let z in $)if($[z].location>=0){let Q=X[z],_t=B[z];if(_t===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(_t=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(_t=I.instanceColor)),Q===void 0||Q.attribute!==_t||_t&&Q.data!==_t.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function p(I,U,W,L){let X={},B=U.attributes,O=0,$=W.getAttributes();for(let z in $)if($[z].location>=0){let Q=B[z];Q===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor));let _t={};_t.attribute=Q,Q&&Q.data&&(_t.data=Q.data),X[z]=_t,O++}r.attributes=X,r.attributesNum=O,r.index=L}function x(){let I=r.newAttributes;for(let U=0,W=I.length;U<W;U++)I[U]=0}function g(I){m(I,0)}function m(I,U){let W=r.newAttributes,L=r.enabledAttributes,X=r.attributeDivisors;W[I]=1,L[I]===0&&(s.enableVertexAttribArray(I),L[I]=1),X[I]!==U&&(s.vertexAttribDivisor(I,U),X[I]=U)}function _(){let I=r.newAttributes,U=r.enabledAttributes;for(let W=0,L=U.length;W<L;W++)U[W]!==I[W]&&(s.disableVertexAttribArray(W),U[W]=0)}function v(I,U,W,L,X,B,O){O===!0?s.vertexAttribIPointer(I,U,W,X,B):s.vertexAttribPointer(I,U,W,L,X,B)}function M(I,U,W,L){x();let X=L.attributes,B=W.getAttributes(),O=U.defaultAttributeValues;for(let $ in B){let z=B[$];if(z.location>=0){let q=X[$];if(q===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let Q=q.normalized,_t=q.itemSize,Pt=t.get(q);if(Pt===void 0)continue;let K=Pt.buffer,nt=Pt.type,mt=Pt.bytesPerElement,Et=nt===s.INT||nt===s.UNSIGNED_INT||q.gpuType===Nl;if(q.isInterleavedBufferAttribute){let ot=q.data,Lt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,ye=q.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let kt=0;kt<z.locationSize;kt++)m(z.location+kt,ot.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let kt=0;kt<z.locationSize;kt++)g(z.location+kt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let kt=0;kt<z.locationSize;kt++)v(z.location+kt,_t/z.locationSize,nt,Q,Lt*mt,(ye+_t/z.locationSize*kt)*mt,Et)}else{if(q.isInstancedBufferAttribute){for(let ot=0;ot<z.locationSize;ot++)m(z.location+ot,q.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ot=0;ot<z.locationSize;ot++)g(z.location+ot);s.bindBuffer(s.ARRAY_BUFFER,K);for(let ot=0;ot<z.locationSize;ot++)v(z.location+ot,_t/z.locationSize,nt,Q,_t*mt,_t/z.locationSize*ot*mt,Et)}}else if(O!==void 0){let Q=O[$];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(z.location,Q);break;case 3:s.vertexAttrib3fv(z.location,Q);break;case 4:s.vertexAttrib4fv(z.location,Q);break;default:s.vertexAttrib1fv(z.location,Q)}}}}_()}function S(){C();for(let I in n){let U=n[I];for(let W in U){let L=U[W];for(let X in L){let B=L[X];for(let O in B)d(B[O].object),delete B[O];delete L[X]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let W in U){let L=U[W];for(let X in L){let B=L[X];for(let O in B)d(B[O].object),delete B[O];delete L[X]}}delete n[I.id]}function y(I){for(let U in n){let W=n[U];for(let L in W){let X=W[L];if(X[I.id]===void 0)continue;let B=X[I.id];for(let O in B)d(B[O].object),delete B[O];delete X[I.id]}}}function w(I){for(let U in n){let W=n[U],L=I.isInstancedMesh===!0?I.id:0,X=W[L];if(X!==void 0){for(let B in X){let O=X[B];for(let $ in O)d(O[$].object),delete O[$];delete X[B]}delete W[L],Object.keys(W).length===0&&delete n[U]}}}function C(){A(),a=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function y_(s,t,e){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,d){d!==0&&(s.drawArraysInstanced(n,c,l,d),e.update(l,n,d))}function o(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let h=0;for(let f=0;f<d;f++)h+=l[f];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function v_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==Ye&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let w=y===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==bn&&y!==Pn&&!w&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(Nt("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,maxSamples:S,samples:b}}function M_(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Qn,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||i;return i=h,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?d(null):l();else{let _=r?0:n,v=_*4,M=m.clippingState||null;c.value=M,M=d(p,h,v,f);for(let S=0;S!==v;++S)M[S]=e[S];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,M=f;v!==x;++v,M+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var $a=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new va(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $t(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:ws});r.uniforms.tEquirect.value=e;let a=new ct(i,r),o=e.minFilter;return e.minFilter===Mn&&(e.minFilter=qe),new vr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},_p=256,b_=3,S_=20,Hp=256,Gp=16,w_=3,E_=new P,T_=new Ct,Mc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vr(1,10,null),this._boxMesh=new ct(new $t(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=E_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(T_));let g=new vr(n,i,d);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=p,t.background=x,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_p,yu(t))}_fromTexture(t,e){t.mapping===Ts||t.mapping===Sr?this._setSize(t.image.length===0?_p:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=yp(t,!1,!1),n=Math.log2(t)-b_;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ts||t.mapping===Sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=A_(),this._integrationMaterial=R_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-w_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Hp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=C_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function yp(s,t,e){return new $a(s,{minFilter:Mn,generateMipmaps:t,type:In,colorSpace:oa,depthBuffer:e})}function Za(s,t,e){return new vn({name:s,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:je,blending:ws,depthTest:!1,depthWrite:!1})}function A_(){return Za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hp}u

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
	`)}function R_(){return Za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gp}},`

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
	`)}function C_(){return Za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S_}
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
	`)}function vp(){return Za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mp(){return Za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function P_(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Il||f===Ll)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new $a(p.height);return x.fromEquirectangularTexture(s,h),t.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Il||f===Ll,x=f===Ts||f===Sr;if(p||x){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Mc(s)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let _=h.image;return p&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Mc(s)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function o(h,f){return f===Il?h.mapping=Ts:f===Ll&&(h.mapping=Sr),h}function c(h){let f=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&f++;return f===p}function l(h){let f=h.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(h){let f=h.target;f.removeEventListener("dispose",d);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function I_(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ea("WebGLRenderer: "+n+" extension not supported."),i}}}function L_(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function d(p){let x=p.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.array.length:g.array.length/3-1,v=g.count>=65535?pa:_s,M=new v(Math.ceil(_/3)*6,1),S=M.array;if(x!==null){let y=x.array;m=x.version;for(let w=0,C=0;w<_;w+=3){let A=y[w+0],I=y[w+1],U=y[w+2];S[C++]=A,S[C++]=I,S[C++]=I,S[C++]=U,S[C++]=U,S[C++]=A}}else{m=g.version;for(let y=0,w=0;y<_;y+=3){let C=y+0,A=y+1,I=y+2;S[w++]=C,S[w++]=A,S[w++]=A,S[w++]=I,S[w++]=I,S[w++]=C}}M.version=m;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function h(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&c(x)}}return{get:l,update:d,getWireframeAttribute:h,dispose:f}}function D_(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,h){s.drawElements(n,h,r,u*a),e.update(h,n,1)}function l(u,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,u*a,f),e.update(h,n,f))}function d(u,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function N_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function U_(s,t,e){let n=new WeakMap,i=new pe;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,h=n.get(o);if(h===void 0||h.count!==u){let C=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=o.attributes.position.count*v,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*S*4*u),y=new ua(b,M,S,u);y.type=Pn,y.needsUpdate=!0;let w=v*4;for(let A=0;A<u;A++){let I=g[A],U=m[A],W=_[A],L=M*S*4*A;for(let X=0;X<I.count;X++){let B=X*w;f===!0&&(i.fromBufferAttribute(I,X),b[L+B+0]=i.x,b[L+B+1]=i.y,b[L+B+2]=i.z,b[L+B+3]=0),p===!0&&(i.fromBufferAttribute(U,X),b[L+B+4]=i.x,b[L+B+5]=i.y,b[L+B+6]=i.z,b[L+B+7]=0),x===!0&&(i.fromBufferAttribute(W,X),b[L+B+8]=i.x,b[L+B+9]=i.y,b[L+B+10]=i.z,b[L+B+11]=W.itemSize===4?i.w:1)}}h={count:u,texture:y,size:new vt(M,S)},n.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function F_(s,t,e,n,i){let r=new WeakMap;function a(l){let d=i.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==d&&(t.update(h),r.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function o(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var O_={[Qh]:"LINEAR_TONE_MAPPING",[tu]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[nu]:"ACES_FILMIC_TONE_MAPPING",[su]:"AGX_TONE_MAPPING",[ru]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};function k_(s,t,e,n,i,r){let a=new gn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new le;d.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let u=new xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ct(d,u),f=new La(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,v=[],M=!1;this.setSize=function(S,b){a.setSize(S,b),o!==null&&o.setSize(S,b),c!==null&&c.setSize(S,b);for(let y=0;y<v.length;y++){let w=v[y];w.setSize&&w.setSize(S,b)}},this.setEffects=function(S){v=S,M=v.length>0&&v[0].isRenderPass===!0;let b=a.width,y=a.height;v.length>0&&o===null&&(o=new gn(b,y,{type:In,depthBuffer:!1,stencilBuffer:!1}),c=new gn(b,y,{type:In,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&v.some(C=>C.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new Ii(b,y),r===!0&&(l.format=Ni,l.type=As)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let C=0;C<v.length;C++){let A=v[C];A.setSize&&A.setSize(b,y),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(S,b){if(g||S.toneMapping===pi&&v.length===0)return!1;if(_=b,b!==null){let y=b.width,w=b.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=pi,!0},this.hasRenderPass=function(){return M},this.end=function(S,b){S.toneMapping=m,g=!0;let y=a,w=o;for(let C=0;C<v.length;C++){let A=v[C];A.enabled!==!1&&(A.render(S,w,y,b),A.needsSwap!==!1&&(y=w,w=w===o?c:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},ie.getTransfer(p)===de&&(u.defines.SRGB_TRANSFER="");let C=O_[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(_),S.render(h,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}var Vp=new mn,Wp=new Ii(1,1),Xp=new Ma(1),qp=new ua,Yp=new rl,$p=new va,bp=[],Sp=[],wp=new Float32Array(16),Ep=new Float32Array(9),Tp=new Float32Array(4);function Tr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=bp[i];if(r===void 0&&(r=new Float32Array(i),bp[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Sc(s,t){let e=Sp[t];e===void 0&&(e=new Int32Array(t),Sp[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function B_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function z_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function H_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function G_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function V_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(ke(e,n))return;Tp.set(n),s.uniformMatrix2fv(this.addr,!1,Tp),Be(e,n)}}function W_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(ke(e,n))return;Ep.set(n),s.uniformMatrix3fv(this.addr,!1,Ep),Be(e,n)}}function X_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(ke(e,n))return;wp.set(n),s.uniformMatrix4fv(this.addr,!1,wp),Be(e,n)}}function q_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Y_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function $_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function Z_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function K_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function J_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function j_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function Q_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function wc(s){return s.version===0&&(s.compareFunction=mu,s.needsUpdate=!0),s}function ty(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=wc(Wp):r=Vp,e.setTexture2D(t||r,i)}function ey(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Yp,i)}function ny(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=wc(Xp):r=$p,e.setTextureCube(t||r,i)}function iy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||qp,i)}function sy(s){switch(s){case 5126:return B_;case 35664:return z_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return $_;case 35669:case 35673:return Z_;case 5125:return K_;case 36294:return J_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}function ry(s,t){s.uniform1fv(this.addr,t)}function ay(s,t){let e=Tr(t,this.size,2);s.uniform2fv(this.addr,e)}function oy(s,t){let e=Tr(t,this.size,3);s.uniform3fv(this.addr,e)}function ly(s,t){let e=Tr(t,this.size,4);s.uniform4fv(this.addr,e)}function cy(s,t){let e=Tr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function hy(s,t){let e=Tr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function uy(s,t){let e=Tr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function dy(s,t){s.uniform1iv(this.addr,t)}function fy(s,t){s.uniform2iv(this.addr,t)}function py(s,t){s.uniform3iv(this.addr,t)}function my(s,t){s.uniform4iv(this.addr,t)}function gy(s,t){s.uniform1uiv(this.addr,t)}function xy(s,t){s.uniform2uiv(this.addr,t)}function _y(s,t){s.uniform3uiv(this.addr,t)}function yy(s,t){s.uniform4uiv(this.addr,t)}function vy(s,t,e){let n=this.cache,i=t.length,r=Sc(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=wc(Wp):a=Vp;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function My(s,t,e){let n=this.cache,i=t.length,r=Sc(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Yp,r[a])}function by(s,t,e){let n=this.cache,i=t.length,r=Sc(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=wc(Xp):a=$p;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Sy(s,t,e){let n=this.cache,i=t.length,r=Sc(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||qp,r[a])}function wy(s){switch(s){case 5126:return ry;case 35664:return ay;case 35665:return oy;case 35666:return ly;case 35674:return cy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return dy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return xy;case 36295:return _y;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Sy}}var Cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sy(e.type)}},Pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wy(e.type)}},Iu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Au=/(\w+)(\])?(\[|\.)?/g;function Ap(s,t){s.seq.push(t),s.map[t.id]=t}function Ey(s,t,e){let n=s.name,i=n.length;for(Au.lastIndex=0;;){let r=Au.exec(n),a=Au.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Ap(e,l===void 0?new Cu(o,s,t):new Pu(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Iu(o),Ap(e,u)),e=u}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Ey(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Rp(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Ty=37297,Ay=0;function Ry(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Cp=new Wt;function Cy(s){ie._getMatrix(Cp,ie.workingColorSpace,s);let t=`mat3( ${Cp.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case la:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Pp(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ry(s.getShaderSource(t),o)}else return r}function Py(s,t){let e=Cy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Iy={[Qh]:"Linear",[tu]:"Reinhard",[eu]:"Cineon",[nu]:"ACESFilmic",[su]:"AgX",[ru]:"Neutral",[iu]:"Custom"};function Ly(s,t){let e=Iy[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vc=new P;function Dy(){ie.getLuminanceCoefficients(vc);let s=vc.x.toFixed(4),t=vc.y.toFixed(4),e=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ny(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function Uy(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fy(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ya(s){return s!==""}function Ip(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(s){return s.replace(Oy,ky)}function ky(s,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lu(e)}var By=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(s){return s.replace(By,zy)}function zy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Np(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Hy={[Ua]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function Gy(s){return Hy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vy={[Sr]:"ENVMAP_MODE_REFRACTION"};function Wy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Vy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xy={[Fa]:"ENVMAP_BLENDING_MULTIPLY",[Jf]:"ENVMAP_BLENDING_MIX",[jf]:"ENVMAP_BLENDING_ADD"};function qy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Xy[s.combine]||"ENVMAP_BLENDING_NONE"}function Yy(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Gy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Wy(e),u=qy(e),h=Ny(e),f=Uy(r),p=i.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ya).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ya).join(`
`),g.length>0&&(g+=`
`)):(x=[Np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),g=[Np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==pi?Ly("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Py("linearToOutputTexel",e.outputColorSpace),Dy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ya).join(`
`)),a=Lu(a),a=Ip(a,e),a=Lp(a,e),o=Lu(o),o=Ip(o,e),o=Lp(o,e),a=Dp(a),o=Dp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+a,v=m+g+o,M=Rp(i,i.VERTEX_SHADER,_),S=Rp(i,i.FRAGMENT_SHADER,v);i.attachShader(p,M),i.attachShader(p,S),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(A){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",U=i.getShaderInfoLog(M)||"",W=i.getShaderInfoLog(S)||"",L=I.trim(),X=U.trim(),B=W.trim(),O=!0,$=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,S);else{let z=Pp(i,M,"vertex"),q=Pp(i,S,"fragment");Gt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+z+`
`+q)}else L!==""?Nt("WebGLProgram: Program Info Log:",L):(X===""||B==="")&&($=!1);$&&(A.diagnostics={runnable:O,programLog:L,vertexShader:{log:X,prefix:x},fragmentShader:{log:B,prefix:g}})}i.deleteShader(M),i.deleteShader(S),y=new Er(i,p),w=Fy(i,p)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,Ty)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ay++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}var $y=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nu(t),e.set(t,n)),n}},Nu=class{constructor(t){this.id=$y++,this.code=t,this.usedTimes=0}};function Zy(s){return s===es||s===Ga||s===Va}function Ky(s,t,e,n,i,r){let a=new da,o=new Du,c=new Set,l=[],d=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,w,C,A,I,U){let W=A.fog,L=I.geometry,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=t.get(y.envMap||X,B),$=h[y.type],z=n.precision;y.precision!==null&&(z=n.getMaxPrecision(y.precision),z!==y.precision&&Nt("WebGLProgram.getParameters:",y.precision,"not supported, using",z,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Q=q!==void 0?q.length:0,_t=0;L.morphAttributes.position!==void 0&&(_t=1),L.morphAttributes.normal!==void 0&&(_t=2),L.morphAttributes.color!==void 0&&(_t=3);let Pt,K,nt,mt;if($){let Mt=gi[$];Pt=Mt.vertexShader,K=Mt.fragmentShader}else{Pt=y.vertexShader,K=y.fragmentShader;let Mt=o.getVertexShaderStage(y),fe=o.getFragmentShaderStage(y);o.update(y,Mt,fe),nt=Mt.id,mt=fe.id}let Et=s.getRenderTarget(),ot=s.state.buffers.depth.getReversed(),Lt=I.isInstancedMesh===!0,ye=I.isBatchedMesh===!0,kt=!!y.map,oe=!!y.matcap,Ht=!!O,te=Ht&&O.isPMREMTexture===!0,Ue=!!y.aoMap,Fe=!!y.lightMap,yn=!!y.bumpMap&&y.wireframe===!1,Te=!!y.normalMap,ai=!!y.displacementMap,He=!!y.emissiveMap,kn=!!y.metalnessMap,Bn=!!y.roughnessMap,zn=y.anisotropy>0,F=y.clearcoat>0,Hn=y.diffuseRoughness>0,Se=y.dispersion>0,we=y.retroreflectivity>0,yt=y.iridescence>0,Oe=y.sheen>0,Bt=y.transmission>0,Xt=zn&&!!y.anisotropyMap,R=F&&!!y.clearcoatMap,E=F&&!!y.clearcoatNormalMap,G=F&&!!y.clearcoatRoughnessMap,rt=Hn&&!!y.diffuseRoughnessMap,et=yt&&!!y.iridescenceMap,ht=yt&&!!y.iridescenceThicknessMap,gt=Oe&&!!y.sheenColorMap,J=Oe&&!!y.sheenRoughnessMap,j=!!y.specularMap,dt=!!y.specularColorMap,D=!!y.specularIntensityMap,tt=Bt&&!!y.transmissionMap,Z=Bt&&!!y.thicknessMap,ft=!!y.gradientMap,lt=!!y.alphaMap,ut=y.alphaTest>0,Dt=!!y.alphaHash,Zt=!!y.extensions,at=pi;y.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(at=s.toneMapping);let Ut=te?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Yt={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:Pt,fragmentShader:K,defines:y.defines,customVertexShaderID:nt,customFragmentShaderID:mt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:z,batching:ye,batchingColor:ye&&I._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&I.instanceColor!==null,instancingMorph:Lt&&I.morphTexture!==null,outputColorSpace:Et===null?s.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:kt,matcap:oe,envMap:Ht,envMapMode:Ht&&O.mapping,envMapPMREM:te,envMapMaxLod:te?Ut.length-1:null,envMapSize:te?Ut[0].width:null,aoMap:Ue,lightMap:Fe,bumpMap:yn,normalMap:Te,displacementMap:ai,emissiveMap:He,normalMapObjectSpace:Te&&y.normalMapType===np,normalMapTangentSpace:Te&&y.normalMapType===Wa,packedNormalMap:Te&&y.normalMapType===Wa&&Zy(y.normalMap.format),metalnessMap:kn,roughnessMap:Bn,anisotropy:zn,anisotropyMap:Xt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Hn,diffuseRoughnessMap:rt,dispersion:Se,retroreflection:we,iridescence:yt,iridescenceMap:et,iridescenceThicknessMap:ht,sheen:Oe,sheenColorMap:gt,sheenRoughnessMap:J,specularMap:j,specularColorMap:dt,specularIntensityMap:D,transmission:Bt,transmissionMap:tt,thicknessMap:Z,gradientMap:ft,opaque:y.transparent===!1&&y.blending===br&&y.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:Dt,combine:y.combine,mapUv:kt&&f(y.map.channel),aoMapUv:Ue&&f(y.aoMap.channel),lightMapUv:Fe&&f(y.lightMap.channel),bumpMapUv:yn&&f(y.bumpMap.channel),normalMapUv:Te&&f(y.normalMap.channel),displacementMapUv:ai&&f(y.displacementMap.channel),emissiveMapUv:He&&f(y.emissiveMap.channel),metalnessMapUv:kn&&f(y.metalnessMap.channel),roughnessMapUv:Bn&&f(y.roughnessMap.channel),anisotropyMapUv:Xt&&f(y.anisotropyMap.channel),clearcoatMapUv:R&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:dt&&f(y.specularColorMap.channel),specularIntensityMapUv:D&&f(y.specularIntensityMap.channel),transmissionMapUv:tt&&f(y.transmissionMap.channel),thicknessMapUv:Z&&f(y.thicknessMap.channel),alphaMapUv:lt&&f(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Te||zn),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(kt||lt),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&Te===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:_t,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:U.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:kt&&y.map.isVideoTexture===!0&&ie.getTransfer(y.map.colorSpace)===de,decodeVideoTextureEmissive:He&&y.emissiveMap.isVideoTexture===!0&&ie.getTransfer(y.emissiveMap.colorSpace)===de,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ce,flipSided:y.side===je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Zt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&y.extensions.multiDraw===!0||ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function x(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)w.push(C),w.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(g(w,y),m(w,y),w.push(s.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function g(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function m(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let w=h[y.type],C;if(w){let A=gi[w];C=mp.clone(A.uniforms)}else C=y.uniforms;return C}function v(y,w){let C=d.get(w);return C!==void 0?++C.usedTimes:(C=new Yy(s,w,y,i),l.push(C),d.set(w,C)),C}function M(y){if(--y.usedTimes===0){let w=l.indexOf(y);l[w]=l[l.length-1],l.pop(),d.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:b}}function Jy(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function jy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Up(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Fp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,x,g,m){let _=s[t];return _===void 0?(_={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},s[t]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=p,_.materialVariant=a(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=g,_.group=m),t++,_}function c(h,f,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let v=o(h,f,p,x,g,m);p.transmission>0?n.push(v):p.transparent===!0?i.push(v):e.push(v)}function l(h,f,p,x,g,m){let _=o(h,f,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function d(h,f){e.length>1&&e.sort(h||jy),n.length>1&&n.sort(f||Up),i.length>1&&i.sort(f||Up)}function u(){for(let h=t,f=s.length;h<f;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:u,sort:d}}function Qy(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Fp,s.set(n,[a])):i>=r.length?(a=new Fp,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function tv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Ct};break;case"SpotLight":e={position:new P,direction:new P,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function ev(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var nv=0;function iv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function sv(s){let t=new tv,e=ev(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let i=new P,r=new Ft,a=new Ft;function o(l){let d=0,u=0,h=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,_=0,v=0,M=0,S=0,b=0,y=0,w=0,C=0,A=0;l.sort(iv);for(let U=0,W=l.length;U<W;U++){let L=l[U],X=L.color,B=L.intensity,O=L.distance,$=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===es?$=L.shadow.map.texture:$=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=X.r*B,u+=X.g*B,h+=X.b*B;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],B);A++}else if(L.isSunLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,Q=e.get(L);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=$;let _t=q.getViewportCount();for(let Pt=0;Pt<_t;Pt++)n.sunShadowMatrix[x+Pt]=q.getMatrix(Pt),n.sunShadowCascade[x+Pt]=q._cascadeData[Pt];x+=_t,p++}n.sun[f]=z,f++}else if(L.isDirectionalLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,Q=e.get(L);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=$,n.directionalShadowMatrix[g]=L.shadow.matrix,S++}n.directional[g]=z,g++}else if(L.isSpotLight){let z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(X).multiplyScalar(B),z.distance=O,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[_]=z;let q=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,q.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[_]=q.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=$,y++}_++}else if(L.isRectAreaLight){let z=t.get(L);z.color.copy(X).multiplyScalar(B),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[v]=z,v++}else if(L.isPointLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let q=L.shadow,Q=e.get(L);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=L.shadow.matrix,b++}n.point[m]=z,m++}else if(L.isHemisphereLight){let z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(B),z.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[M]=z,M++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;let I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==v||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==y||I.numSpotMaps!==w||I.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=v,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,I.sunLength=f,I.directionalLength=g,I.pointLength=m,I.spotLength=_,I.rectAreaLength=v,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=y,I.numSpotMaps=w,I.numLightProbes=A,n.version=nv++)}function c(l,d){let u=0,h=0,f=0,p=0,x=0,g=0,m=d.matrixWorldInverse;for(let _=0,v=l.length;_<v;_++){let M=l[_];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),h++}else if(M.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Op(s){let t=new sv(s),e=[],n=[],i=[];function r(u){d.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),i.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function rv(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Op(s),t.set(i,[o])):r>=a.length?(o=new Op(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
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
}`,lv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],cv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],kp=new Ft,qa=new P,Ru=new P;function hv(s,t,e){let n=new $i,i=new vt,r=new vt,a=new pe,o=new _l,c=new yl,l={},d=e.maxTextureSize,u={[ts]:je,[je]:ts,[Ce]:Ce},h=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:av,fragmentShader:ov}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new le;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ct(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ua;let m=this.type;this.render=function(b,y,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Lf&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ua);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),U=s.state;U.setBlending(ws),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let W=m!==this.type;W&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(X=>X.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,X=b.length;L<X;L++){let B=b[L],O=B.shadow;if(O===void 0){Nt("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let $=O.getFrameExtents();i.multiply($),r.copy(O.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/$.x),i.x=r.x*$.x,O.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/$.y),i.y=r.y*$.y,O.mapSize.y=r.y));let z=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=z,O.map===null||W===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Mr){if(B.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new gn(i.x,i.y,{format:es,type:In,minFilter:qe,magFilter:qe,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new Ii(i.x,i.y,Pn),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=Pi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=re,O.map.depthTexture.magFilter=re}else B.isPointLight?(O.map=new $a(i.x),O.map.depthTexture=new Ma(i.x,si)):(O.map=new gn(i.x,i.y),O.map.depthTexture=new Ii(i.x,i.y,si)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=Pi,this.type===Ua?(O.map.depthTexture.compareFunction=z?pu:fu,O.map.depthTexture.minFilter=qe,O.map.depthTexture.magFilter=qe):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=re,O.map.depthTexture.magFilter=re);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,w);let Q=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let _t=0;_t<q;_t++){let Pt=O.getCamera(_t);if(B.isPointLight){let K=O.camera,nt=O.matrix,mt=B.distance||K.far;mt!==K.far&&(K.far=mt,K.updateProjectionMatrix()),qa.setFromMatrixPosition(B.matrixWorld),K.position.copy(qa),Ru.copy(K.position),Ru.add(lv[_t]),K.up.copy(cv[_t]),K.lookAt(Ru),K.updateMatrixWorld(),nt.makeTranslation(-qa.x,-qa.y,-qa.z),kp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(kp,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,_t),s.clear();else{_t===0&&(s.setRenderTarget(O.map),s.clear());let K=O.getViewport(_t);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(a)}n=O.getFrustum(_t),M(y,w,Pt,B,Q,this.type)}O.isPointLightShadow!==!0&&this.type===Mr&&_(O,w),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(C,A,I)};function _(b,y){let w=t.update(x);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new gn(i.x,i.y,{format:es,type:In}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(y,null,w,h,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(y,null,w,f,x,null)}function v(b,y,w,C){let A=null,I=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)A=I;else if(A=w.isPointLight===!0?c:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=A.uuid,W=y.uuid,L=l[U];L===void 0&&(L={},l[U]=L);let X=L[W];X===void 0&&(X=A.clone(),L[W]=X,y.addEventListener("dispose",S)),A=X}if(A.visible=y.visible,A.wireframe=y.wireframe,C===Mr?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=s.properties.get(A);U.light=w}return A}function M(b,y,w,C,A,I){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Mr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let L=t.update(b),X=b.material;if(Array.isArray(X)){let B=L.groups;for(let O=0,$=B.length;O<$;O++){let z=B[O],q=X[z.materialIndex];if(q&&q.visible){let Q=v(b,q,C,I);b.onBeforeShadow(s,b,y,w,L,Q,z),s.renderBufferDirect(w,null,L,Q,b,z),b.onAfterShadow(s,b,y,w,L,Q,z)}}}else if(X.visible){let B=v(b,X,C,I);b.onBeforeShadow(s,b,y,w,L,B,null),s.renderBufferDirect(w,null,L,B,b,null),b.onAfterShadow(s,b,y,w,L,B,null)}}let W=b.children;for(let L=0,X=W.length;L<X;L++)M(W[L],y,w,C,A,I)}function S(b){b.target.removeEventListener("dispose",S);for(let w in l){let C=l[w],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function uv(s,t){function e(){let D=!1,tt=new pe,Z=null,ft=new pe(0,0,0,0);return{setMask:function(lt){Z!==lt&&!D&&(s.colorMask(lt,lt,lt,lt),Z=lt)},setLocked:function(lt){D=lt},setClear:function(lt,ut,Dt,Zt,at){at===!0&&(lt*=Zt,ut*=Zt,Dt*=Zt),tt.set(lt,ut,Dt,Zt),ft.equals(tt)===!1&&(s.clearColor(lt,ut,Dt,Zt),ft.copy(tt))},reset:function(){D=!1,Z=null,ft.set(-1,0,0,0)}}}function n(){let D=!1,tt=!1,Z=null,ft=null,lt=null;return{setReversed:function(ut){if(tt!==ut){let Dt=t.get("EXT_clip_control");ut?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),tt=ut;let Zt=lt;lt=null,this.setClear(Zt)}},getReversed:function(){return tt},setTest:function(ut){ut?ot(s.DEPTH_TEST):Lt(s.DEPTH_TEST)},setMask:function(ut){Z!==ut&&!D&&(s.depthMask(ut),Z=ut)},setFunc:function(ut){if(tt&&(ut=dp[ut]),ft!==ut){switch(ut){case $o:s.depthFunc(s.NEVER);break;case Zo:s.depthFunc(s.ALWAYS);break;case Ko:s.depthFunc(s.LESS);break;case hr:s.depthFunc(s.LEQUAL);break;case Jo:s.depthFunc(s.EQUAL);break;case jo:s.depthFunc(s.GEQUAL);break;case Qo:s.depthFunc(s.GREATER);break;case tl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=ut}},setLocked:function(ut){D=ut},setClear:function(ut){lt!==ut&&(lt=ut,tt&&(ut=1-ut),s.clearDepth(ut))},reset:function(){D=!1,Z=null,ft=null,lt=null,tt=!1}}}function i(){let D=!1,tt=null,Z=null,ft=null,lt=null,ut=null,Dt=null,Zt=null,at=null;return{setTest:function(Ut){D||(Ut?ot(s.STENCIL_TEST):Lt(s.STENCIL_TEST))},setMask:function(Ut){tt!==Ut&&!D&&(s.stencilMask(Ut),tt=Ut)},setFunc:function(Ut,Yt,Mt){(Z!==Ut||ft!==Yt||lt!==Mt)&&(s.stencilFunc(Ut,Yt,Mt),Z=Ut,ft=Yt,lt=Mt)},setOp:function(Ut,Yt,Mt){(ut!==Ut||Dt!==Yt||Zt!==Mt)&&(s.stencilOp(Ut,Yt,Mt),ut=Ut,Dt=Yt,Zt=Mt)},setLocked:function(Ut){D=Ut},setClear:function(Ut){at!==Ut&&(s.clearStencil(Ut),at=Ut)},reset:function(){D=!1,tt=null,Z=null,ft=null,lt=null,ut=null,Dt=null,Zt=null,at=null}}}let r=new e,a=new n,o=new i,c={},l=new WeakMap,d={},u={},h={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,v=null,M=null,S=null,b=null,y=null,w=new Ct(0,0,0),C=0,A=!1,I=null,U=null,W=null,L=null,X=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,$=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=$>=1):z.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=$>=2);let q=null,Q={},_t=s.getParameter(s.SCISSOR_BOX),Pt=s.getParameter(s.VIEWPORT),K=new pe().fromArray(_t),nt=new pe().fromArray(Pt);function mt(D,tt,Z,ft){let lt=new Uint8Array(4),ut=s.createTexture();s.bindTexture(D,ut),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<Z;Dt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(tt+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return ut}let Et={};Et[s.TEXTURE_2D]=mt(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[s.TEXTURE_2D_ARRAY]=mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(s.DEPTH_TEST),a.setFunc(hr),yn(!1),Te($h),ot(s.CULL_FACE),Ue(ws);function ot(D){d[D]!==!0&&(s.enable(D),d[D]=!0)}function Lt(D){d[D]!==!1&&(s.disable(D),d[D]=!1)}function ye(D,tt){return h[D]!==tt?(s.bindFramebuffer(D,tt),h[D]=tt,D===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=tt),D===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=tt),!0):!1}function kt(D,tt){let Z=p,ft=!1;if(D){Z=f.get(tt),Z===void 0&&(Z=[],f.set(tt,Z));let lt=D.textures;if(Z.length!==lt.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Dt=lt.length;ut<Dt;ut++)Z[ut]=s.COLOR_ATTACHMENT0+ut;Z.length=lt.length,ft=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,ft=!0);ft&&s.drawBuffers(Z)}function oe(D){return x!==D?(s.useProgram(D),x=D,!0):!1}let Ht={[Es]:s.FUNC_ADD,[Nf]:s.FUNC_SUBTRACT,[Uf]:s.FUNC_REVERSE_SUBTRACT};Ht[Ff]=s.MIN,Ht[Of]=s.MAX;let te={[kf]:s.ZERO,[Bf]:s.ONE,[zf]:s.SRC_COLOR,[Jh]:s.SRC_ALPHA,[qf]:s.SRC_ALPHA_SATURATE,[Wf]:s.DST_COLOR,[Gf]:s.DST_ALPHA,[Hf]:s.ONE_MINUS_SRC_COLOR,[jh]:s.ONE_MINUS_SRC_ALPHA,[Xf]:s.ONE_MINUS_DST_COLOR,[Vf]:s.ONE_MINUS_DST_ALPHA,[Yf]:s.CONSTANT_COLOR,[$f]:s.ONE_MINUS_CONSTANT_COLOR,[Zf]:s.CONSTANT_ALPHA,[Kf]:s.ONE_MINUS_CONSTANT_ALPHA};function Ue(D,tt,Z,ft,lt,ut,Dt,Zt,at,Ut){if(D===ws){g===!0&&(Lt(s.BLEND),g=!1);return}if(g===!1&&(ot(s.BLEND),g=!0),D!==Df){if(D!==m||Ut!==A){if((_!==Es||S!==Es)&&(s.blendEquation(s.FUNC_ADD),_=Es,S=Es),Ut)switch(D){case br:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ii:s.blendFunc(s.ONE,s.ONE);break;case Zh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",D);break}else switch(D){case br:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ii:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Zh:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",D);break}v=null,M=null,b=null,y=null,w.set(0,0,0),C=0,m=D,A=Ut}return}lt=lt||tt,ut=ut||Z,Dt=Dt||ft,(tt!==_||lt!==S)&&(s.blendEquationSeparate(Ht[tt],Ht[lt]),_=tt,S=lt),(Z!==v||ft!==M||ut!==b||Dt!==y)&&(s.blendFuncSeparate(te[Z],te[ft],te[ut],te[Dt]),v=Z,M=ft,b=ut,y=Dt),(Zt.equals(w)===!1||at!==C)&&(s.blendColor(Zt.r,Zt.g,Zt.b,at),w.copy(Zt),C=at),m=D,A=!1}function Fe(D,tt){D.side===Ce?Lt(s.CULL_FACE):ot(s.CULL_FACE);let Z=D.side===je;tt&&(Z=!Z),yn(Z),D.blending===br&&D.transparent===!1?Ue(ws):Ue(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ft=D.stencilWrite;o.setTest(ft),ft&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),He(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):Lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function yn(D){I!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),I=D)}function Te(D){D!==Pf?(ot(s.CULL_FACE),D!==U&&(D===$h?s.cullFace(s.BACK):D===If?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Lt(s.CULL_FACE),U=D}function ai(D){D!==W&&(O&&s.lineWidth(D),W=D)}function He(D,tt,Z){D?(ot(s.POLYGON_OFFSET_FILL),(L!==tt||X!==Z)&&(L=tt,X=Z,a.getReversed()&&(tt=-tt,Z=-Z),s.polygonOffset(tt,Z))):Lt(s.POLYGON_OFFSET_FILL)}function kn(D){D?ot(s.SCISSOR_TEST):Lt(s.SCISSOR_TEST)}function Bn(D){D===void 0&&(D=s.TEXTURE0+B-1),q!==D&&(s.activeTexture(D),q=D)}function zn(D,tt,Z){Z===void 0&&(q===null?Z=s.TEXTURE0+B-1:Z=q);let ft=Q[Z];ft===void 0&&(ft={type:void 0,texture:void 0},Q[Z]=ft),(ft.type!==D||ft.texture!==tt)&&(q!==Z&&(s.activeTexture(Z),q=Z),s.bindTexture(D,tt||Et[D]),ft.type=D,ft.texture=tt)}function F(){let D=Q[q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Hn(){try{s.compressedTexImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function Se(){try{s.compressedTexImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function we(){try{s.texSubImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function yt(){try{s.texSubImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function Oe(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function Bt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function Xt(){try{s.texStorage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function R(){try{s.texStorage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function E(){try{s.texImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function G(){try{s.texImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function rt(D){return u[D]!==void 0?u[D]:s.getParameter(D)}function et(D,tt){u[D]!==tt&&(s.pixelStorei(D,tt),u[D]=tt)}function ht(D){K.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function gt(D){nt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),nt.copy(D))}function J(D,tt){let Z=l.get(tt);Z===void 0&&(Z=new WeakMap,l.set(tt,Z));let ft=Z.get(D);ft===void 0&&(ft=s.getUniformBlockIndex(tt,D.name),s.uniformBlockBinding(tt,ft,ft),Z.set(D,ft))}function j(D,tt,Z){let lt=l.get(tt).get(D);c[lt]!==Z&&(s.bindBufferBase(s.UNIFORM_BUFFER,lt,Z),c[lt]=Z)}function dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),d={},u={},q=null,Q={},h={},c={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,v=null,M=null,S=null,b=null,y=null,w=new Ct(0,0,0),C=0,A=!1,I=null,U=null,W=null,L=null,X=null,K.set(0,0,s.canvas.width,s.canvas.height),nt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Lt,bindFramebuffer:ye,drawBuffers:kt,useProgram:oe,setBlending:Ue,setMaterial:Fe,setFlipSided:yn,setCullFace:Te,setLineWidth:ai,setPolygonOffset:He,setScissorTest:kn,activeTexture:Bn,bindTexture:zn,unbindTexture:F,compressedTexImage2D:Hn,compressedTexImage3D:Se,texImage2D:E,texImage3D:G,pixelStorei:et,getParameter:rt,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:Xt,texStorage3D:R,texSubImage2D:we,texSubImage3D:yt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Bt,scissor:ht,viewport:gt,reset:dt}}function dv(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,d=new WeakMap,u=new Set,h,f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,E){return g?new OffscreenCanvas(R,E):ca("canvas")}function _(R,E,G){let rt=1,et=Xt(R);if((et.width>G||et.height>G)&&(rt=G/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ht=Math.floor(rt*et.width),gt=Math.floor(rt*et.height);h===void 0&&(h=m(ht,gt));let J=E?m(ht,gt):h;return J.width=ht,J.height=gt,J.getContext("2d").drawImage(R,0,0,ht,gt),Nt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ht+"x"+gt+")."),J}else return"data"in R&&Nt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function v(R){return R.generateMipmaps}function M(R){s.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(R,E,G,rt,et,ht=!1){if(R!==null){if(s[R]!==void 0)return s[R];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;rt&&(gt=t.get("EXT_texture_norm16"),gt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===s.RED&&(G===s.FLOAT&&(J=s.R32F),G===s.HALF_FLOAT&&(J=s.R16F),G===s.UNSIGNED_BYTE&&(J=s.R8),G===s.UNSIGNED_SHORT&&gt&&(J=gt.R16_EXT),G===s.SHORT&&gt&&(J=gt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.R8UI),G===s.UNSIGNED_SHORT&&(J=s.R16UI),G===s.UNSIGNED_INT&&(J=s.R32UI),G===s.BYTE&&(J=s.R8I),G===s.SHORT&&(J=s.R16I),G===s.INT&&(J=s.R32I)),E===s.RG&&(G===s.FLOAT&&(J=s.RG32F),G===s.HALF_FLOAT&&(J=s.RG16F),G===s.UNSIGNED_BYTE&&(J=s.RG8),G===s.UNSIGNED_SHORT&&gt&&(J=gt.RG16_EXT),G===s.SHORT&&gt&&(J=gt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RG8UI),G===s.UNSIGNED_SHORT&&(J=s.RG16UI),G===s.UNSIGNED_INT&&(J=s.RG32UI),G===s.BYTE&&(J=s.RG8I),G===s.SHORT&&(J=s.RG16I),G===s.INT&&(J=s.RG32I)),E===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGB8UI),G===s.UNSIGNED_SHORT&&(J=s.RGB16UI),G===s.UNSIGNED_INT&&(J=s.RGB32UI),G===s.BYTE&&(J=s.RGB8I),G===s.SHORT&&(J=s.RGB16I),G===s.INT&&(J=s.RGB32I)),E===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),G===s.UNSIGNED_INT&&(J=s.RGBA32UI),G===s.BYTE&&(J=s.RGBA8I),G===s.SHORT&&(J=s.RGBA16I),G===s.INT&&(J=s.RGBA32I)),E===s.RGB&&(G===s.UNSIGNED_SHORT&&gt&&(J=gt.RGB16_EXT),G===s.SHORT&&gt&&(J=gt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),E===s.RGBA){let j=ht?la:ie.getTransfer(et);G===s.FLOAT&&(J=s.RGBA32F),G===s.HALF_FLOAT&&(J=s.RGBA16F),G===s.UNSIGNED_BYTE&&(J=j===de?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&gt&&(J=gt.RGBA16_EXT),G===s.SHORT&&gt&&(J=gt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(R,E){let G;return R?E===null||E===si||E===As?G=s.DEPTH24_STENCIL8:E===Pn?G=s.DEPTH32F_STENCIL8:E===wr&&(G=s.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===si||E===As?G=s.DEPTH_COMPONENT24:E===Pn?G=s.DEPTH_COMPONENT32F:E===wr&&(G=s.DEPTH_COMPONENT16),G}function w(R,E){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==re&&R.minFilter!==qe?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){let E=new WeakRef(R);n.get(R).__ref=E,p.add(E),x.register(R,E,E)}function A(R){let E=n.get(R).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function I(R){W(R.target)}function U(R){L(R.target)}function W(R){R.removeEventListener("dispose",I),A(R),B(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&u.delete(R)}function L(R){R.removeEventListener("dispose",U),A(R),$(R)}function X(){for(let R of p){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):W(E))}p.clear(),u.clear()}function B(R){let E=n.get(R);if(E.__webglInit===void 0)return;let G=R.source,rt=f.get(G);if(rt){let et=rt[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&O(R),Object.keys(rt).length===0&&f.delete(G)}n.remove(R)}function O(R){let E=n.get(R);s.deleteTexture(E.__webglTexture);let G=R.source,rt=f.get(G);delete rt[E.__cacheKey],a.memory.textures--}function $(R){let E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&W(G),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let ht=0;ht<E.__webglFramebuffer[et].length;ht++)s.deleteFramebuffer(E.__webglFramebuffer[et][ht]);else s.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)s.deleteFramebuffer(E.__webglFramebuffer[et]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let rt=R.textures;for(let et=0,ht=rt.length;et<ht;et++){let gt=n.get(rt[et]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(rt[et])}n.remove(R)}let z=0;function q(){z=0}function Q(){return z}function _t(R){z=R}function Pt(){let R=z;return R>=i.maxTextures&&Nt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),z+=1,R}function K(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function nt(R,E){let G=n.get(R);if(R.isVideoTexture&&Oe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let rt=R.image;if(rt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(G,R,E);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+E)}function mt(R,E){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Fe(G,R,E);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+E)}function Et(R,E){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Fe(G,R,E);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+E)}function ot(R,E){let G=n.get(R);if(R.version>0&&G.__version!==R.version){yn(G,R,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+E)}let Lt={[ti]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[el]:s.MIRRORED_REPEAT},ye={[re]:s.NEAREST,[tp]:s.NEAREST_MIPMAP_NEAREST,[Oa]:s.NEAREST_MIPMAP_LINEAR,[qe]:s.LINEAR,[Dl]:s.LINEAR_MIPMAP_NEAREST,[Mn]:s.LINEAR_MIPMAP_LINEAR},kt={[sp]:s.NEVER,[mu]:s.ALWAYS,[rp]:s.LESS,[fu]:s.LEQUAL,[ap]:s.EQUAL,[pu]:s.GEQUAL,[op]:s.GREATER,[lp]:s.NOTEQUAL};function oe(R,E){if(E.type===Pn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===qe||E.magFilter===Dl||E.magFilter===Oa||E.magFilter===Mn||E.minFilter===qe||E.minFilter===Dl||E.minFilter===Oa||E.minFilter===Mn)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Lt[E.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Lt[E.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Lt[E.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ye[E.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ye[E.minFilter]),E.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,kt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===re||E.minFilter!==Oa&&E.minFilter!==Mn||E.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ht(R,E){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",I),C(E));let rt=E.source,et=f.get(rt);et===void 0&&(et={},f.set(rt,et));let ht=K(E);if(ht!==R.__cacheKey){et[ht]===void 0&&(et[ht]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),et[ht].usedTimes++;let gt=et[R.__cacheKey];gt!==void 0&&(et[R.__cacheKey].usedTimes--,gt.usedTimes===0&&O(E)),R.__cacheKey=ht,R.__webglTexture=et[ht].texture}return G}function te(R,E,G){return Math.floor(Math.floor(R/G)/E)}function Ue(R,E,G,rt){let ht=R.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,G,rt,E.data);else{ht.sort((D,tt)=>D.start-tt.start);let gt=0;for(let D=1;D<ht.length;D++){let tt=ht[gt],Z=ht[D],ft=tt.start+tt.count,lt=te(Z.start,E.width,4),ut=te(tt.start,E.width,4);Z.start<=ft+1&&lt===ut&&te(Z.start+Z.count-1,E.width,4)===lt?tt.count=Math.max(tt.count,Z.start+Z.count-tt.start):(++gt,ht[gt]=Z)}ht.length=gt+1;let J=e.getParameter(s.UNPACK_ROW_LENGTH),j=e.getParameter(s.UNPACK_SKIP_PIXELS),dt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let D=0,tt=ht.length;D<tt;D++){let Z=ht[D],ft=Math.floor(Z.start/4),lt=Math.ceil(Z.count/4),ut=ft%E.width,Dt=Math.floor(ft/E.width),Zt=lt,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(s.TEXTURE_2D,0,ut,Dt,Zt,at,G,rt,E.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,j),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt)}}function Fe(R,E,G){let rt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=s.TEXTURE_3D);let et=Ht(R,E),ht=E.source;e.bindTexture(rt,R.__webglTexture,s.TEXTURE0+G);let gt=n.get(ht);if(ht.version!==gt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let at=ie.getPrimaries(ie.workingColorSpace),Ut=E.colorSpace===Ui?null:ie.getPrimaries(E.colorSpace),Yt=E.colorSpace===Ui||at===Ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let j=_(E.image,!1,i.maxTextureSize);j=Bt(E,j);let dt=r.convert(E.format,E.colorSpace),D=r.convert(E.type),tt=b(E.internalFormat,dt,D,E.normalized,E.colorSpace,E.isVideoTexture);oe(rt,E);let Z,ft=E.mipmaps,lt=E.isVideoTexture!==!0,ut=gt.__version===void 0||et===!0,Dt=ht.dataReady,Zt=w(E,j);if(E.isDepthTexture)tt=y(E.format===Ni,E.type),ut&&(lt?e.texStorage2D(s.TEXTURE_2D,1,tt,j.width,j.height):e.texImage2D(s.TEXTURE_2D,0,tt,j.width,j.height,0,dt,D,null));else if(E.isDataTexture)if(ft.length>0){lt&&ut&&e.texStorage2D(s.TEXTURE_2D,Zt,tt,ft[0].width,ft[0].height);for(let at=0,Ut=ft.length;at<Ut;at++)Z=ft[at],lt?Dt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Z.width,Z.height,dt,D,Z.data):e.texImage2D(s.TEXTURE_2D,at,tt,Z.width,Z.height,0,dt,D,Z.data);E.generateMipmaps=!1}else lt?(ut&&e.texStorage2D(s.TEXTURE_2D,Zt,tt,j.width,j.height),Dt&&Ue(E,j,dt,D)):e.texImage2D(s.TEXTURE_2D,0,tt,j.width,j.height,0,dt,D,j.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){lt&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,tt,ft[0].width,ft[0].height,j.depth);for(let at=0,Ut=ft.length;at<Ut;at++)if(Z=ft[at],E.format!==Ye)if(dt!==null)if(lt){if(Dt)if(E.layerUpdates.size>0){let Yt=Tu(Z.width,Z.height,E.format,E.type);for(let Mt of E.layerUpdates){let fe=Z.data.subarray(Mt*Yt/Z.data.BYTES_PER_ELEMENT,(Mt+1)*Yt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,Mt,Z.width,Z.height,1,dt,fe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,Z.width,Z.height,j.depth,dt,Z.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,tt,Z.width,Z.height,j.depth,0,Z.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,Z.width,Z.height,j.depth,dt,D,Z.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,tt,Z.width,Z.height,j.depth,0,dt,D,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{lt&&ut&&e.texStorage2D(s.TEXTURE_2D,Zt,tt,ft[0].width,ft[0].height);for(let at=0,Ut=ft.length;at<Ut;at++)Z=ft[at],E.format!==Ye?dt!==null?lt?Dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,Z.width,Z.height,dt,Z.data):e.compressedTexImage2D(s.TEXTURE_2D,at,tt,Z.width,Z.height,0,Z.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Dt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Z.width,Z.height,dt,D,Z.data):e.texImage2D(s.TEXTURE_2D,at,tt,Z.width,Z.height,0,dt,D,Z.data)}else if(E.isDataArrayTexture)if(lt){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,tt,j.width,j.height,j.depth),Dt)if(E.layerUpdates.size>0){let at=Tu(j.width,j.height,E.format,E.type);for(let Ut of E.layerUpdates){let Yt=j.data.subarray(Ut*at/j.data.BYTES_PER_ELEMENT,(Ut+1)*at/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ut,j.width,j.height,1,dt,D,Yt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,dt,D,j.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,j.width,j.height,j.depth,0,dt,D,j.data);else if(E.isData3DTexture)lt?(ut&&e.texStorage3D(s.TEXTURE_3D,Zt,tt,j.width,j.height,j.depth),Dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,dt,D,j.data)):e.texImage3D(s.TEXTURE_3D,0,tt,j.width,j.height,j.depth,0,dt,D,j.data);else if(E.isFramebufferTexture){if(ut)if(lt)e.texStorage2D(s.TEXTURE_2D,Zt,tt,j.width,j.height);else{let at=j.width,Ut=j.height;for(let Yt=0;Yt<Zt;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,tt,at,Ut,0,dt,D,null),at>>=1,Ut>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let at=s.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),j.parentNode!==at){at.appendChild(j),u.add(E),at.onpaint=Ut=>{let Yt=Ut.changedElements;for(let Mt of u)Yt.includes(Mt.image)&&(Mt.needsUpdate=!0)},at.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,j);else{let Yt=s.RGBA,Mt=s.RGBA,fe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Yt,Mt,fe,j)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ft.length>0){if(lt&&ut){let at=Xt(ft[0]);e.texStorage2D(s.TEXTURE_2D,Zt,tt,at.width,at.height)}for(let at=0,Ut=ft.length;at<Ut;at++)Z=ft[at],lt?Dt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,dt,D,Z):e.texImage2D(s.TEXTURE_2D,at,tt,dt,D,Z);E.generateMipmaps=!1}else if(lt){if(ut){let at=Xt(j);e.texStorage2D(s.TEXTURE_2D,Zt,tt,at.width,at.height)}Dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,D,j)}else e.texImage2D(s.TEXTURE_2D,0,tt,dt,D,j);v(E)&&E.mipmapsAutoUpdate===!0&&M(rt),gt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function yn(R,E,G){if(E.image.length!==6)return;let rt=Ht(R,E),et=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+G);let ht=n.get(et);if(et.version!==ht.__version||rt===!0){e.activeTexture(s.TEXTURE0+G);let gt=ie.getPrimaries(ie.workingColorSpace),J=E.colorSpace===Ui?null:ie.getPrimaries(E.colorSpace),j=E.colorSpace===Ui||gt===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let dt=E.isCompressedTexture||E.image[0].isCompressedTexture,D=E.image[0]&&E.image[0].isDataTexture,tt=[];for(let Mt=0;Mt<6;Mt++)!dt&&!D?tt[Mt]=_(E.image[Mt],!0,i.maxCubemapSize):tt[Mt]=D?E.image[Mt].image:E.image[Mt],tt[Mt]=Bt(E,tt[Mt]);let Z=tt[0],ft=r.convert(E.format,E.colorSpace),lt=r.convert(E.type),ut=b(E.internalFormat,ft,lt,E.normalized,E.colorSpace),Dt=E.isVideoTexture!==!0,Zt=ht.__version===void 0||rt===!0,at=et.dataReady,Ut=w(E,Z);oe(s.TEXTURE_CUBE_MAP,E);let Yt;if(E.isDepthTexture){if(ut=y(E.format===Ni,E.type),Zt)if(Dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,Z.width,Z.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ut,Z.width,Z.height,0,ft,lt,null)}else if(dt){Dt&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,ut,Z.width,Z.height);for(let Mt=0;Mt<6;Mt++){Yt=tt[Mt].mipmaps;for(let fe=0;fe<Yt.length;fe++){let Ge=Yt[fe];E.format!==Ye?ft!==null?Dt?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,fe,0,0,Ge.width,Ge.height,ft,Ge.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,fe,ut,Ge.width,Ge.height,0,Ge.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,fe,0,0,Ge.width,Ge.height,ft,lt,Ge.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,fe,ut,Ge.width,Ge.height,0,ft,lt,Ge.data)}}}else{if(Yt=E.mipmaps,Dt&&Zt){Yt.length>0&&Ut++;let Mt=Xt(tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,ut,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(D){Dt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,tt[Mt].width,tt[Mt].height,ft,lt,tt[Mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ut,tt[Mt].width,tt[Mt].height,0,ft,lt,tt[Mt].data);for(let fe=0;fe<Yt.length;fe++){let zi=Yt[fe].image[Mt].image;Dt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,fe+1,0,0,zi.width,zi.height,ft,lt,zi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,fe+1,ut,zi.width,zi.height,0,ft,lt,zi.data)}}else{Dt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ft,lt,tt[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ut,ft,lt,tt[Mt]);for(let fe=0;fe<Yt.length;fe++){let Ge=Yt[fe];Dt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,fe+1,0,0,ft,lt,Ge.image[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,fe+1,ut,ft,lt,Ge.image[Mt])}}}v(E)&&E.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ht.__version=et.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Te(R,E,G,rt,et,ht){let gt=r.convert(G.format,G.colorSpace),J=r.convert(G.type),j=b(G.internalFormat,gt,J,G.normalized,G.colorSpace),dt=n.get(E),D=n.get(G);if(D.__renderTarget=E,!dt.__hasExternalTextures){let tt=Math.max(1,E.width>>ht),Z=Math.max(1,E.height>>ht);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,ht,j,tt,Z,E.depth,0,gt,J,null):e.texImage2D(et,ht,j,tt,Z,0,gt,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),yt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,et,D.__webglTexture,0,we(E)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,et,D.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ai(R,E,G){if(s.bindRenderbuffer(s.RENDERBUFFER,R),E.depthBuffer){let rt=E.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,ht=y(E.stencilBuffer,et),gt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;yt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we(E),ht,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,we(E),ht,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ht,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,R)}else{let rt=E.textures;for(let et=0;et<rt.length;et++){let ht=rt[et],gt=r.convert(ht.format,ht.colorSpace),J=r.convert(ht.type),j=b(ht.internalFormat,gt,J,ht.normalized,ht.colorSpace);yt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we(E),j,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,we(E),j,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,j,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function He(R,E,G){let rt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(E.depthTexture);et.__renderTarget=E;let ht=rt?E.depthTexture.image[0]:E.depthTexture.image;(!et.__webglTexture||ht.width!==E.width||ht.height!==E.height)&&(ht.width=E.width,ht.height=E.height,E.depthTexture.needsUpdate=!0),rt?ot(E.depthTexture,0):nt(E.depthTexture,0);let gt=et.__webglTexture,J=we(E),j=rt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,dt=E.depthTexture.format===Ni?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Pi)yt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,j,gt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,dt,j,gt,0);else if(E.depthTexture.format===Ni)yt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,j,gt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,dt,j,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kn(R){let E=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let rt=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=rt}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let rt=0;rt<6;rt++)He(E.__webglFramebuffer[rt],R,rt);else R.texture.mipmaps.length>0?He(E.__webglFramebuffer[0],R,0):He(E.__webglFramebuffer,R,0);else if(G){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=s.createRenderbuffer(),ai(E.__webglDepthbuffer[rt],R,!1);else{let et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer[rt];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ht)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ai(E.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bn(R,E,G){let rt=n.get(R);E!==void 0&&Te(rt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&kn(R)}function zn(R){let E=R.texture,G=n.get(R),rt=n.get(E);R.addEventListener("dispose",U),C(R);let et=R.textures,ht=R.isWebGLCubeRenderTarget===!0,gt=et.length>1;if(gt||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=E.version,a.memory.textures++),ht){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let j=0;j<E.mipmaps.length;j++)G.__webglFramebuffer[J][j]=s.createFramebuffer()}else G.__webglFramebuffer[J]=s.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)G.__webglFramebuffer[J]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(gt)for(let J=0,j=et.length;J<j;J++){let dt=n.get(et[J]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&yt(R)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){let j=et[J];G.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let dt=r.convert(j.format,j.colorSpace),D=r.convert(j.type),tt=b(j.internalFormat,dt,D,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),Z=we(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,tt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,G.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),ai(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),oe(s.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)Te(G.__webglFramebuffer[J][j],R,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else Te(G.__webglFramebuffer[J],R,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);v(E)?M(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let J=0,j=et.length;J<j;J++){let dt=et[J],D=n.get(dt),tt=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,D.__webglTexture),oe(tt,dt),Te(G.__webglFramebuffer,R,dt,s.COLOR_ATTACHMENT0+J,tt,0),v(dt)&&M(tt)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,rt.__webglTexture),oe(J,E),E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)Te(G.__webglFramebuffer[j],R,E,s.COLOR_ATTACHMENT0,J,j);else Te(G.__webglFramebuffer,R,E,s.COLOR_ATTACHMENT0,J,0);v(E)?M(J):E.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&kn(R)}function F(R){let E=R.textures;for(let G=0,rt=E.length;G<rt;G++){let et=E[G];if(v(et)&&et.mipmapsAutoUpdate===!0){let ht=S(R),gt=n.get(et).__webglTexture;e.bindTexture(ht,gt),M(ht),e.unbindTexture()}}}let Hn=[];function Se(R){if(R.samples>0){if(yt(R)===!1){let E=R.textures,G=R.width,rt=R.height,et=s.COLOR_BUFFER_BIT,ht=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=n.get(R),J=E.length>1;if(J)for(let dt=0;dt<E.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<E.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let D=n.get(E[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,G,rt,0,0,G,rt,et,s.NEAREST),c===!0&&(Hn.length=0,Hn.push(s.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Hn.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Hn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let dt=0;dt<E.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let D=n.get(E[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,D,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let E=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function we(R){return Math.min(i.maxSamples,R.samples)}function yt(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Oe(R){let E=a.render.frame;d.get(R)!==E&&(d.set(R,E),R.update())}function Bt(R,E){let G=R.colorSpace,rt=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==oa&&G!==Ui&&(ie.getTransfer(G)===de?(rt!==Ye||et!==bn)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",G)),E}function Xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Pt,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=_t,this.setTexture2D=nt,this.setTexture2DArray=mt,this.setTexture3D=Et,this.setTextureCube=ot,this.rebindTextures=Bn,this.setupRenderTarget=zn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=kn,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=yt,this.dispose=X}function fv(s,t){function e(n,i=Ui){let r,a=ie.getTransfer(i);if(n===bn)return s.UNSIGNED_BYTE;if(n===Ul)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return s.BYTE;if(n===lu)return s.SHORT;if(n===wr)return s.UNSIGNED_SHORT;if(n===Nl)return s.INT;if(n===si)return s.UNSIGNED_INT;if(n===Pn)return s.FLOAT;if(n===In)return s.HALF_FLOAT;if(n===uu)return s.ALPHA;if(n===du)return s.RGB;if(n===Ye)return s.RGBA;if(n===Pi)return s.DEPTH_COMPONENT;if(n===Ni)return s.DEPTH_STENCIL;if(n===Ol)return s.RED;if(n===kl)return s.RED_INTEGER;if(n===es)return s.RG;if(n===Bl)return s.RG_INTEGER;if(n===zl)return s.RGBA_INTEGER;if(n===ka||n===Ba||n===za||n===Ha)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Gl||n===Vl||n===Wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===Ga||n===Kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xl||n===ql)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$l)return r.COMPRESSED_R11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ga)return r.COMPRESSED_RG11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ql)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ec)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ac)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uc||n===dc||n===fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uc)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pc||n===mc||n===Va||n===gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vn({vertexShader:pv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ct(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends hi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,u=null,h=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Uu,m={},_=e.getContextAttributes(),v=null,M=null,S=[],b=[],y=new vt,w=null,C=null,A=new an;A.viewport=new pe;let I=new an;I.viewport=new pe;let U=[A,I],W=new Pl,L=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let nt=S[K];return nt===void 0&&(nt=new mr,S[K]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(K){let nt=S[K];return nt===void 0&&(nt=new mr,S[K]=nt),nt.getGripSpace()},this.getHand=function(K){let nt=S[K];return nt===void 0&&(nt=new mr,S[K]=nt),nt.getHandSpace()};function B(K){let nt=b.indexOf(K.inputSource);if(nt===-1)return;let mt=S[nt];mt!==void 0&&(mt.update(K.inputSource,K.frame,l||a),mt.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",$);for(let K=0;K<S.length;K++){let nt=b[K];nt!==null&&(b[K]=null,S[K].disconnect(nt))}L=null,X=null,g.reset();for(let K in m)delete m[K];if(t.setRenderTarget(v),f=null,h=null,u=null,i=null,M=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(y.width,y.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",O),i.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Et=null,ot=null;_.depth&&(ot=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=_.stencil?Ni:Pi,Et=_.stencil?As:si);let Lt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Lt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new gn(h.textureWidth,h.textureHeight,{format:Ye,type:bn,depthTexture:new Ii(h.textureWidth,h.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,mt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new gn(f.framebufferWidth,f.framebufferHeight,{format:Ye,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Pt.setContext(i),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(K){for(let nt=0;nt<K.removed.length;nt++){let mt=K.removed[nt],Et=b.indexOf(mt);Et>=0&&(b[Et]=null,S[Et].disconnect(mt))}for(let nt=0;nt<K.added.length;nt++){let mt=K.added[nt],Et=b.indexOf(mt);if(Et===-1){for(let Lt=0;Lt<S.length;Lt++)if(Lt>=b.length){b.push(mt),Et=Lt;break}else if(b[Lt]===null){b[Lt]=mt,Et=Lt;break}if(Et===-1)break}let ot=S[Et];ot&&ot.connect(mt)}}function z(K,nt){nt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(nt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let nt=K.near,mt=K.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),W.near=I.near=A.near=nt,W.far=I.far=A.far=mt,(L!==W.near||X!==W.far)&&(i.updateRenderState({depthNear:W.near,depthFar:W.far}),L=W.near,X=W.far),W.layers.mask=K.layers.mask|6,A.layers.mask=W.layers.mask&-5,I.layers.mask=W.layers.mask&-3;let Et=K.parent,ot=W.cameras;z(W,Et);for(let Lt=0;Lt<ot.length;Lt++)z(ot[Lt],Et);W.projectionMatrix.copy(A.projectionMatrix),W.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),q(K,W,Et)};function q(K,nt,mt){mt===null?K.matrix.copy(nt.matrixWorld):(K.matrix.copy(mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(nt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(nt.projectionMatrix),K.projectionMatrixInverse.copy(nt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=fr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(K){c=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(K){return m[K]};let Q=null;function _t(K,nt){if(d=nt.getViewerPose(l||a),p=nt,d!==null){let mt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Et=!1;mt.length!==W.cameras.length&&(W.cameras.length=0,Et=!0);for(let kt=0;kt<mt.length;kt++){let oe=mt[kt],Ht=null;if(f!==null)Ht=f.getViewport(oe);else{let Ue=u.getViewSubImage(h,oe);Ht=Ue.viewport,kt===0&&(t.setRenderTargetTextures(M,Ue.colorTexture,Ue.depthStencilTexture),t.setRenderTarget(M))}let te=U[kt];te===void 0&&(te=new an,te.layers.enable(kt),te.viewport=new pe,U[kt]=te),te.matrix.fromArray(oe.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(oe.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),kt===0&&(W.matrix.copy(te.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Et===!0&&W.cameras.push(te)}let ot=i.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let kt=u.getDepthInformation(mt[0]);kt&&kt.isValid&&kt.texture&&g.init(kt,i.renderState)}if(ot&&ot.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let kt=0;kt<mt.length;kt++){let oe=mt[kt].camera;if(oe){let Ht=m[oe];Ht||(Ht=new ba,m[oe]=Ht);let te=u.getCameraImage(oe);Ht.sourceTexture=te}}}}for(let mt=0;mt<S.length;mt++){let Et=b[mt],ot=S[mt];Et!==null&&ot!==void 0&&ot.update(Et,nt,l||a)}Q&&Q(K,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),p=null}let Pt=new Bp;Pt.setAnimationLoop(_t),this.setAnimationLoop=function(K){Q=K},this.dispose=function(){}}},gv=new Ft,Zp=new Wt;Zp.set(-1,0,0,0,1,0,0,0,1);function xv(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Su(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,v,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,_,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),v=_.envMap,M=_.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Zp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function _v(s,t,e,n){let i={},r={};function a(_,v){let M=v.program;n.uniformBlockBinding(_,M,i[_.id])}function o(_,v){let M=i[_.id];M===void 0&&(p(_),M=c(_),i[_.id]=M,_.addEventListener("dispose",g));let S=v.program;n.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(l(_),r[_.id]=b)}function c(_){let v=s.createBuffer(),M=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),v}function l(_){let v=i[_.id],M=_.uniforms,S=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let b=0,y=M.length;b<y;b++){let w=M[b];if(Array.isArray(w))for(let C=0,A=w.length;C<A;C++)d(w[C],b,C,S);else d(w,b,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,v,M,S){if(h(_,v,M,S)===!0){let b=_.__offset,y=_.value;if(Array.isArray(y)){let w=0;for(let C=0;C<y.length;C++){let A=y[C],I=x(A,!0);u(A,_.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,_.__data)}}function u(_,v,M){typeof _=="number"||typeof _=="boolean"?v[M]=_:_.isMatrix3?(v[M]=_.elements[0],v[M+1]=_.elements[1],v[M+2]=_.elements[2],v[M+3]=0,v[M+4]=_.elements[3],v[M+5]=_.elements[4],v[M+6]=_.elements[5],v[M+7]=0,v[M+8]=_.elements[6],v[M+9]=_.elements[7],v[M+10]=_.elements[8],v[M+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-M),M):_.toArray(v,M)}function h(_,v,M,S){let b=_.value,y=v+"_"+M;if(Array.isArray(b)){S[y]===void 0&&(S[y]=[]);let w=S[y],C=!1;for(let A=0;A<b.length;A++)f(b[A],w,A)===!0&&(C=!0);return C}return f(b,S,y)}function f(_,v,M){if(v[M]===void 0)return typeof _=="number"||typeof _=="boolean"?v[M]=_:ArrayBuffer.isView(_)?v[M]=_.slice():v[M]=_.clone(),!0;{let S=v[M];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return v[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let v=_.uniforms,M=0,S=16;for(let y=0,w=v.length;y<w;y++){let C=Array.isArray(v[y])?v[y]:[v[y]];for(let A=0,I=C.length;A<I;A++){let U=C[A],W=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(v[y])||Array.isArray(U.value),X=M;for(let O=0,$=W.length;O<$;O++){let z=W[O],q=x(z,L),Q=M%S,_t=Q%q.boundary,Pt=Q+_t;M+=_t,Pt!==0&&S-Pt<q.storage&&(M+=S-Pt),O===0&&(X=M),M+=q.storage}let B=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new B((M-X)/Float32Array.BYTES_PER_ELEMENT),U.__offset=X}}let b=M%S;return b>0&&(M+=S-b),_.__size=M,_.__cache={},this}function x(_,v){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let v=_.target;v.removeEventListener("dispose",g),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:m}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function vv(){return mi===null&&(mi=new Xn(yv,16,16,es,In),mi.name="DFG_LUT",mi.minFilter=qe,mi.magFilter=qe,mi.wrapS=ci,mi.wrapT=ci,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var bc=class{constructor(t={}){let{canvas:e=cp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=bn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([zl,Bl,kl]),m=new Set([bn,si,wr,As,Ul,Fl]),_=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,b=null,y=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,U=null,W=null,L=null,X=null;this._outputColorSpace=Ee;let B=0,O=0,$=null,z=-1,q=null,Q=new pe,_t=new pe,Pt=null,K=new Ct(0),nt=0,mt=e.width,Et=e.height,ot=1,Lt=null,ye=null,kt=new pe(0,0,mt,Et),oe=new pe(0,0,mt,Et),Ht=!1,te=new $i,Ue=new ol,Fe=!1,yn=!1,Te=new Ft,ai=new P,He=new pe,kn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bn=!1;function zn(){return $===null?ot:1}let F=n;function Hn(T,N){return e.getContext(T,N)}let Se,we,yt,Oe,Bt,Xt,R,E,G,rt,et,ht,gt,J,j,dt,D,tt,Z,ft,lt,ut,Dt;try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),F===null){let N="webgl2";if(F=Hn(N,T),F===null)throw Hn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(T){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Gt("WebGLRenderer: "+T.message),T}function Zt(){Se=new I_(F),Se.init(),lt=new fv(F,Se),we=new v_(F,Se,t,lt),yt=new uv(F,Se),we.reversedDepthBuffer&&h&&yt.buffers.depth.setReversed(!0),W=F.createFramebuffer(),L=F.createFramebuffer(),X=F.createFramebuffer(),Oe=new N_(F),Bt=new Jy,Xt=new dv(F,Se,yt,Bt,we,lt,Oe),R=new P_(A),E=new Fg(F),ut=new __(F,E),G=new L_(F,E,Oe,ut),rt=new F_(F,G,E,ut,Oe),tt=new U_(F,we,Xt),j=new M_(Bt),et=new Ky(A,R,Se,we,ut,j),ht=new xv(A,Bt),gt=new Qy,J=new rv(Se),D=new x_(A,R,yt,rt,p,c),dt=new hv(A,rt,we),Dt=new _v(F,Oe,we,yt),Z=new y_(F,Se,Oe),ft=new D_(F,Se,Oe),Oe.programs=et.programs,A.capabilities=we,A.extensions=Se,A.properties=Bt,A.renderLists=gt,A.shadowMap=dt,A.state=yt,A.info=Oe}x!==bn&&(C=new k_(x,e.width,e.height,o,i,r));let at=new Fu(A,F);this.xr=at,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=Se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(T){T!==void 0&&(ot=T,this.setSize(mt,Et,!1))},this.getSize=function(T){return T.set(mt,Et)},this.setSize=function(T,N,Y=!0){if(at.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=T,Et=N,e.width=Math.floor(T*ot),e.height=Math.floor(N*ot),Y===!0&&(e.style.width=T+"px",e.style.height=N+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(mt*ot,Et*ot).floor()},this.setDrawingBufferSize=function(T,N,Y){mt=T,Et=N,ot=Y,e.width=Math.floor(T*Y),e.height=Math.floor(N*Y),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(x===bn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(kt)},this.setViewport=function(T,N,Y,H){T.isVector4?kt.set(T.x,T.y,T.z,T.w):kt.set(T,N,Y,H),yt.viewport(Q.copy(kt).multiplyScalar(zn()).round())},this.getScissor=function(T){return T.copy(oe)},this.setScissor=function(T,N,Y,H){T.isVector4?oe.set(T.x,T.y,T.z,T.w):oe.set(T,N,Y,H),yt.scissor(_t.copy(oe).multiplyScalar(zn()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(T){yt.setScissorTest(Ht=T)},this.setOpaqueSort=function(T){Lt=T},this.setTransparentSort=function(T){ye=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,Y=!0){let H=0;if(T){let V=!1;if($!==null){let xt=$.texture.format;V=g.has(xt)}if(V){let xt=$.texture.type,Tt=m.has(xt),pt=D.getClearColor(),St=D.getClearAlpha(),It=pt.r,qt=pt.g,ee=pt.b;Tt?(_[0]=It,_[1]=qt,_[2]=ee,_[3]=St,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=It,v[1]=qt,v[2]=ee,v[3]=St,F.clearBufferiv(F.COLOR,0,v))}else H|=F.COLOR_BUFFER_BIT}N&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),D.dispose(),gt.dispose(),J.dispose(),Xt.dispose(),Bt.dispose(),R.dispose(),rt.dispose(),G.dispose(),ut.dispose(),Dt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",pd),at.removeEventListener("sessionend",md),os.stop()};function Ut(T){T.preventDefault(),ha("WebGLRenderer: Context Lost."),I=!0}function Yt(){ha("WebGLRenderer: Context Restored."),I=!1;let T=Oe.autoReset,N=dt.enabled,Y=dt.autoUpdate,H=dt.needsUpdate,V=dt.type;Zt(),Oe.autoReset=T,dt.enabled=N,dt.autoUpdate=Y,dt.needsUpdate=H,dt.type=V}function Mt(T){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function fe(T){let N=T.target;N.removeEventListener("dispose",fe),Ge(N)}function Ge(T){zi(T),Bt.remove(T)}function zi(T){let N=Bt.get(T).programs;N!==void 0&&(N.forEach(function(Y){et.releaseProgram(Y)}),T.isShaderMaterial&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,Y,H,V,xt){N===null&&(N=kn);let Tt=V.isMesh&&V.matrixWorld.determinantAffine()<0,pt=Tm(T,N,Y,H,V);yt.setMaterial(H,Tt);let St=Y.index,It=1;if(H.wireframe===!0){if(St=G.getWireframeAttribute(Y),St===void 0)return;It=2}let qt=Y.drawRange,ee=Y.attributes.position,At=qt.start*It,ne=(qt.start+qt.count)*It;xt!==null&&(At=Math.max(At,xt.start*It),ne=Math.min(ne,(xt.start+xt.count)*It)),St!==null?(At=Math.max(At,0),ne=Math.min(ne,St.count)):ee!=null&&(At=Math.max(At,0),ne=Math.min(ne,ee.count));let Le=ne-At;if(Le<0||Le===1/0)return;ut.setup(V,H,pt,Y,St);let xe,me=Z;if(St!==null&&(xe=E.get(St),me=ft,me.setIndex(xe)),V.isMesh)H.wireframe===!0?(yt.setLineWidth(H.wireframeLinewidth*zn()),me.setMode(F.LINES)):me.setMode(F.TRIANGLES);else if(V.isLine){let en=H.linewidth;en===void 0&&(en=1),yt.setLineWidth(en*zn()),V.isLineSegments?me.setMode(F.LINES):V.isLineLoop?me.setMode(F.LINE_LOOP):me.setMode(F.LINE_STRIP)}else V.isPoints?me.setMode(F.POINTS):V.isSprite&&me.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))me.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let en=V._multiDrawStarts,Rt=V._multiDrawCounts,fn=V._multiDrawCount,he=St?E.get(St).bytesPerElement:1,ls=Bt.get(H).currentProgram.getUniforms();for(let nn=0;nn<fn;nn++)ls.setValue(F,"_gl_DrawID",nn),me.render(en[nn]/he,Rt[nn])}else if(V.isInstancedMesh)me.renderInstances(At,Le,V.count);else if(Y.isInstancedBufferGeometry){let en=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Rt=Math.min(Y.instanceCount,en);me.renderInstances(At,Le,Rt)}else me.render(At,Le)};function fd(T,N,Y,H){U!==null&&T.isNodeMaterial&&U.setObject(H,T),Fe===!0&&j.setState(T,Y,!1),T.transparent===!0&&T.side===Ce&&T.forceSinglePass===!1?(T.side=je,T.needsUpdate=!0,kr(T,N,H),T.side=ts,T.needsUpdate=!0,kr(T,N,H),T.side=Ce):kr(T,N,H)}this.compile=function(T,N,Y=null){Y===null&&(Y=T),U!==null&&U.renderStart(T,N,Y),b=J.get(Y),b.init(N),w.push(b),Y.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),T!==Y&&T.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),yn=this.localClippingEnabled,Fe=j.init(this.clippingPlanes,yn),Fe===!0&&j.setGlobalState(this.clippingPlanes,N),U!==null&&dt.render(b.state.shadowsArray,Y,N);let H=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let xt=V.material;if(xt)if(Array.isArray(xt))for(let Tt=0;Tt<xt.length;Tt++){let pt=xt[Tt];fd(pt,Y,N,V),H.add(pt)}else fd(xt,Y,N,V),H.add(xt)}),b=w.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(T,N,Y=null){let H=this.compile(T,N,Y);return new Promise(V=>{function xt(){if(H.forEach(function(Tt){let St=Bt.get(Tt).currentProgram;(St===void 0||St.isReady())&&H.delete(Tt)}),H.size===0){V(T);return}setTimeout(xt,10)}Se.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Qc=null;function wm(T){Qc&&Qc(T)}function pd(){os.stop()}function md(){os.start()}let os=new Bp;os.setAnimationLoop(wm),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(T){Qc=T,at.setAnimationLoop(T),T===null?os.stop():os.start()},at.addEventListener("sessionstart",pd),at.addEventListener("sessionend",md),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(T,N);let Y=at.enabled===!0&&at.isPresenting===!0,H=C!==null&&($===null||Y)&&C.begin(A,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,N,$),b=J.get(T,w.length),b.init(N),b.state.textureUnits=Xt.getTextureUnits(),w.push(b),Te.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ue.setFromArrayCamera(N):te.setFromProjectionMatrix(Te,Wn,N.reversedDepth),yn=this.localClippingEnabled,Fe=j.init(this.clippingPlanes,yn),S=gt.get(T,y.length),S.init(),y.push(S),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Tt=A.xr.getDepthSensingMesh();Tt!==null&&th(Tt,N,-1/0,A.sortObjects)}th(T,N,0,A.sortObjects),S.finish(),U!==null&&U.updateLights(b.state.lightsArray),A.sortObjects===!0&&S.sort(Lt,ye),Bn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Bn&&D.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&j.beginShadows();let V=b.state.shadowsArray;if(dt.render(V,T,N),Fe===!0&&j.endShadows(),(H&&C.hasRenderPass())===!1){let Tt=S.opaque,pt=S.transmissive;if(b.setupLights(),N.isArrayCamera){let St=N.cameras;if(pt.length>0)for(let It=0,qt=St.length;It<qt;It++){let ee=St[It];xd(Tt,pt,T,ee)}Bn&&D.render(T);for(let It=0,qt=St.length;It<qt;It++){let ee=St[It];gd(S,T,ee,ee.viewport)}}else pt.length>0&&xd(Tt,pt,T,N),Bn&&D.render(T),gd(S,T,N)}$!==null&&O===0&&(Xt.updateMultisampleRenderTarget($),Xt.updateRenderTargetMipmap($)),H&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,N),ut.resetDefaultState(),z=-1,q=null,w.pop(),w.length>0?(b=w[w.length-1],Xt.setTextureUnits(b.state.textureUnits),Fe===!0&&j.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,U!==null&&U.renderEnd()};function th(T,N,Y,H){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Tt=N.isArrayCamera?Ue:te;if(!T.frustumCulled||T.intersectsFrustum(Tt)){H&&He.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Te);let pt=rt.update(T),St=T.material;St.visible&&S.push(T,pt,St,Y,He.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Tt=N.isArrayCamera?Ue:te;if(!T.frustumCulled||T.intersectsFrustum(Tt)){let pt=rt.update(T),St=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),He.copy(T.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),He.copy(pt.boundingSphere.center)),He.applyMatrix4(T.matrixWorld).applyMatrix4(Te)),Array.isArray(St)){let It=pt.groups;for(let qt=0,ee=It.length;qt<ee;qt++){let At=It[qt],ne=St[At.materialIndex];ne&&ne.visible&&S.push(T,pt,ne,Y,He.z,At,N)}}else St.visible&&S.push(T,pt,St,Y,He.z,null,N)}}}let xt=T.children;for(let Tt=0,pt=xt.length;Tt<pt;Tt++)th(xt[Tt],N,Y,H)}function gd(T,N,Y,H){let{opaque:V,transmissive:xt,transparent:Tt}=T;b.setupLightsView(Y),Fe===!0&&j.setGlobalState(A.clippingPlanes,Y),H&&yt.viewport(Q.copy(H)),V.length>0&&co(V,N,Y),xt.length>0&&co(xt,N,Y),Tt.length>0&&co(Tt,N,Y),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function xd(T,N,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let At=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new gn(1,1,{generateMipmaps:!0,type:At?In:bn,minFilter:Mn,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let xt=b.state.transmissionRenderTarget[H.id],Tt=H.viewport||Q;xt.setSize(Tt.z*A.transmissionResolutionScale,Tt.w*A.transmissionResolutionScale);let pt=A.getRenderTarget(),St=A.getActiveCubeFace(),It=A.getActiveMipmapLevel();A.setRenderTarget(xt),A.getClearColor(K),nt=A.getClearAlpha(),nt<1&&A.setClearColor(16777215,.5),A.clear(),Bn&&D.render(Y);let qt=A.toneMapping;A.toneMapping=pi;let ee=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),Fe===!0&&j.setGlobalState(A.clippingPlanes,H),co(T,Y,H),Xt.updateMultisampleRenderTarget(xt),Xt.updateRenderTargetMipmap(xt),Se.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let ne=0,Le=N.length;ne<Le;ne++){let xe=N[ne],{object:me,geometry:en,material:Rt,group:fn}=xe;if(Rt.side===Ce&&me.layers.test(H.layers)){let he=Rt.side;Rt.side=je,Rt.needsUpdate=!0,_d(me,Y,H,en,Rt,fn),Rt.side=he,Rt.needsUpdate=!0,At=!0}}At===!0&&(Xt.updateMultisampleRenderTarget(xt),Xt.updateRenderTargetMipmap(xt))}A.setRenderTarget(pt,St,It),A.setClearColor(K,nt),ee!==void 0&&(H.viewport=ee),A.toneMapping=qt}function co(T,N,Y){let H=N.isScene===!0?N.overrideMaterial:null;for(let V=0,xt=T.length;V<xt;V++){let Tt=T[V],{object:pt,geometry:St,group:It}=Tt,qt=Tt.material;qt.allowOverride===!0&&H!==null&&(qt=H),pt.layers.test(Y.layers)&&_d(pt,N,Y,St,qt,It)}}function _d(T,N,Y,H,V,xt){U!==null&&V.isNodeMaterial&&U.setObject(T,V),T.onBeforeRender(A,N,Y,H,V,xt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(A,N,Y,H,T,xt),V.transparent===!0&&V.side===Ce&&V.forceSinglePass===!1?(V.side=je,V.needsUpdate=!0,A.renderBufferDirect(Y,N,H,V,T,xt),V.side=ts,V.needsUpdate=!0,A.renderBufferDirect(Y,N,H,V,T,xt),V.side=Ce):A.renderBufferDirect(Y,N,H,V,T,xt),T.onAfterRender(A,N,Y,H,V,xt)}function yd(T){let N=0;for(let Y of T)Y.texture!==null&&N++;return N}function kr(T,N,Y){N.isScene!==!0&&(N=kn);let H=Bt.get(T),V=b.state.lights,xt=b.state.shadowsArray,Tt=V.state.version,pt=et.getParameters(T,V.state,xt,N,Y,b.state.lightProbeGridArray),St=et.getProgramCacheKey(pt),It=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=R.get(T.envMap||H.environment,qt),H.envMapRotation=H.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,It===void 0&&(T.addEventListener("dispose",fe),It=new Map,H.programs=It,H.programVariants=new Map);let ee=It.get(St);if(ee!==void 0){if(H.currentProgram===ee&&H.lightsStateVersion===Tt)return Md(T,pt),ee}else pt.uniforms=et.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,Y,pt),T.onBeforeCompile(pt,A),ee=et.acquireProgram(pt,St),It.set(St,ee),H.uniforms=pt.uniforms;let At=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(At.clippingPlanes=j.uniform),Md(T,pt),H.needsLights=Rm(T),H.lightsStateVersion=Tt,H.needsLights&&(At.ambientLightColor.value=V.state.ambient,At.lightProbe.value=V.state.probe,At.sunLights.value=V.state.sun,At.sunLightShadows.value=V.state.sunShadow,At.directionalLights.value=V.state.directional,At.directionalLightShadows.value=V.state.directionalShadow,At.spotLights.value=V.state.spot,At.spotLightShadows.value=V.state.spotShadow,At.rectAreaLights.value=V.state.rectArea,At.ltc_1.value=V.state.rectAreaLTC1,At.ltc_2.value=V.state.rectAreaLTC2,At.pointLights.value=V.state.point,At.pointLightShadows.value=V.state.pointShadow,At.hemisphereLights.value=V.state.hemi,At.sunShadowMatrix.value=V.state.sunShadowMatrix,At.sunShadowCascade.value=V.state.sunShadowCascade,At.directionalShadowMatrix.value=V.state.directionalShadowMatrix,At.spotLightMatrix.value=V.state.spotLightMatrix,At.spotLightMap.value=V.state.spotLightMap,At.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=yd(b.state.lightProbeGridArray),H.currentProgram=ee,H.uniformsList=null,ee}function Em(T,N,Y,H,V){let xt=Bt.get(T),Tt=xt.currentProgram.id+","+H+","+V,pt=xt.programVariants.get(Tt);return pt===void 0?(pt=kr(T,N,Y),xt.programVariants.set(Tt,pt)):(xt.currentProgram=pt,xt.uniformsList=null,xt.outputColorSpace=H,xt.toneMapping=V),pt}function vd(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Er.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Md(T,N){let Y=Bt.get(T);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function Tm(T,N,Y,H,V){N.isScene!==!0&&(N=kn),Xt.resetTextureUnits();let xt=N.fog,Tt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,pt=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ie.workingColorSpace,St=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,It=R.get(H.envMap||Tt,St),qt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ee=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),At=!!Y.morphAttributes.position,ne=!!Y.morphAttributes.normal,Le=!!Y.morphAttributes.color,xe=pi;H.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(xe=A.toneMapping);let me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,en=me!==void 0?me.length:0,Rt=Bt.get(H),fn=b.state.lights;if(Fe===!0&&(yn===!0||T!==q)){let Ae=T===q&&H.id===z;j.setState(H,T,Ae)}let he=!1,ls=!1;H.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==fn.state.version||V.isBatchedMesh&&Rt.batching===!1||!V.isBatchedMesh&&Rt.batching===!0||V.isBatchedMesh&&Rt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Rt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Rt.instancing===!1||!V.isInstancedMesh&&Rt.instancing===!0||V.isSkinnedMesh&&Rt.skinning===!1||!V.isSkinnedMesh&&Rt.skinning===!0||V.isInstancedMesh&&Rt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Rt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Rt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Rt.instancingMorph===!1&&V.morphTexture!==null||Rt.envMap!==It||H.fog===!0&&Rt.fog!==xt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==j.numPlanes||Rt.numIntersection!==j.numIntersection)||Rt.vertexAlphas!==qt||Rt.vertexTangents!==ee||Rt.morphTargets!==At||Rt.morphNormals!==ne||Rt.morphColors!==Le||Rt.morphTargetsCount!==en||Rt.numLightProbeGrids!==yd(b.state.lightProbeGridArray)?he=!0:(Rt.outputColorSpace!==pt||Rt.toneMapping!==xe)&&(ls=!0):(he=!0,Rt.__version=H.version);let nn=Rt.currentProgram;(he===!0||ls===!0)&&(nn=ls===!0?Em(H,N,V,pt,xe):kr(H,N,V),U&&H.isNodeMaterial&&U.onUpdateProgram(H,nn,Rt));let ho=!1,Hi=!1,cs=!1,ae=nn.getUniforms(),Ze=Rt.uniforms;if(yt.useProgram(nn.program)&&(ho=!0,Hi=!0,cs=!0),H.id!==z&&(z=H.id,Hi=!0),ho||q!==T){yt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ae.setValue(F,"projectionMatrix",T.projectionMatrix),ae.setValue(F,"viewMatrix",T.matrixWorldInverse);let Ve=ae.map.cameraPosition;Ve!==void 0&&Ve.setValue(F,ai.setFromMatrixPosition(T.matrixWorld)),we.logarithmicDepthBuffer&&ae.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ae.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,Hi=!0,cs=!0)}if(Rt.needsLights&&(fn.state.sunShadowMap.length>0&&ae.setValue(F,"sunShadowMap",fn.state.sunShadowMap,Xt),fn.state.directionalShadowMap.length>0&&ae.setValue(F,"directionalShadowMap",fn.state.directionalShadowMap,Xt),fn.state.spotShadowMap.length>0&&ae.setValue(F,"spotShadowMap",fn.state.spotShadowMap,Xt),fn.state.pointShadowMap.length>0&&ae.setValue(F,"pointShadowMap",fn.state.pointShadowMap,Xt)),V.isSkinnedMesh){ae.setOptional(F,V,"bindMatrix"),ae.setOptional(F,V,"bindMatrixInverse");let Ae=V.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ae.setValue(F,"boneTexture",Ae.boneTexture,Xt))}V.isBatchedMesh&&(ae.setOptional(F,V,"batchingTexture"),ae.setValue(F,"batchingTexture",V._matricesTexture,Xt),ae.setOptional(F,V,"batchingIdTexture"),ae.setValue(F,"batchingIdTexture",V._indirectTexture,Xt),ae.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&ae.setValue(F,"batchingColorTexture",V._colorsTexture,Xt));let $n=Y.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&tt.update(V,Y,nn),(Hi||Rt.receiveShadow!==V.receiveShadow)&&(Rt.receiveShadow=V.receiveShadow,ae.setValue(F,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Ze.envMapIntensity.value=N.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=vv()),Hi){if(ae.setValue(F,"toneMappingExposure",A.toneMappingExposure),Rt.needsLights&&Am(Ze,cs),xt&&H.fog===!0&&ht.refreshFogUniforms(Ze,xt),ht.refreshMaterialUniforms(Ze,H,ot,Et,b.state.transmissionRenderTarget[T.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Ae=M,Ve=0;for(let vi of b.state.lightProbeGridArray)vi.texture!==null&&(Ae.textures[Ve]=vi.texture,Ae.min[Ve]=vi.boundingBox.min,Ae.max[Ve]=vi.boundingBox.max,Ae.resolution[Ve]=vi.resolution,Ve++);for(let vi in Ae)Ae[vi].length=Ve;Ze.probesSH.value=Ae.textures,Ze.probesMin.value=Ae.min,Ze.probesMax.value=Ae.max,Ze.probesResolution.value=Ae.resolution}Er.upload(F,vd(Rt),Ze,Xt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Er.upload(F,vd(Rt),Ze,Xt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ae.setValue(F,"center",V.center),ae.setValue(F,"modelViewMatrix",V.modelViewMatrix),ae.setValue(F,"normalMatrix",V.normalMatrix),ae.setValue(F,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Ae=H.uniformsGroups;for(let Ve=0,vi=Ae.length;Ve<vi;Ve++){let Sd=Ae[Ve];Dt.update(Sd,nn),Dt.bind(Sd,nn)}}return nn}function Am(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Rm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,N,Y){let H=Bt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Bt.get(T.texture).__webglTexture=N,Bt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let Y=Bt.get(T);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,Y=0){$=T,B=N,O=Y;let H=null,V=!1,xt=!1;if(T){let pt=Bt.get(T);if(pt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(F.FRAMEBUFFER,pt.__webglFramebuffer),Q.copy(T.viewport),_t.copy(T.scissor),Pt=T.scissorTest,yt.viewport(Q),yt.scissor(_t),yt.setScissorTest(Pt),z=-1;return}else if(pt.__webglFramebuffer===void 0)Xt.setupRenderTarget(T);else if(pt.__hasExternalTextures)Xt.rebindTextures(T,Bt.get(T.texture).__webglTexture,Bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qt=T.depthTexture;if(pt.__boundDepthTexture!==qt){if(qt!==null&&Bt.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(T)}}let St=T.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(xt=!0);let It=Bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(It[N])?H=It[N][Y]:H=It[N],V=!0):T.samples>0&&Xt.useMultisampledRTT(T)===!1?H=Bt.get(T).__webglMultisampledFramebuffer:Array.isArray(It)?H=It[Y]:H=It,Q.copy(T.viewport),_t.copy(T.scissor),Pt=T.scissorTest}else Q.copy(kt).multiplyScalar(ot).floor(),_t.copy(oe).multiplyScalar(ot).floor(),Pt=Ht;if(Y!==0&&(H=W),yt.bindFramebuffer(F.FRAMEBUFFER,H)&&yt.drawBuffers(T,H),yt.viewport(Q),yt.scissor(_t),yt.setScissorTest(Pt),V){let pt=Bt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,pt.__webglTexture,Y)}else if(xt){let pt=N;for(let St=0;St<T.textures.length;St++){let It=Bt.get(T.textures[St]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+St,It.__webglTexture,Y,pt)}}else if(T!==null&&Y!==0){let pt=Bt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,Y)}z=-1};function bd(T){let N=Bt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=we.textureFormatReadable(T.format),N.__typeReadable=we.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,Y,H,V,xt,Tt,pt=0){if(!(T&&T.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(St=St[Tt],Array.isArray(St)&&(St=St[0])),St){yt.bindFramebuffer(F.FRAMEBUFFER,St);try{let It=T.textures[pt],qt=It.format,ee=It.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);let At=bd(It);if(At.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-H&&Y>=0&&Y<=T.height-V&&F.readPixels(N,Y,H,V,lt.convert(qt),lt.convert(ee),xt)}finally{let It=$!==null?Bt.get($).__webglFramebuffer:null;yt.bindFramebuffer(F.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(T,N,Y,H,V,xt,Tt,pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(St=St[Tt],Array.isArray(St)&&(St=St[0])),St)if(N>=0&&N<=T.width-H&&Y>=0&&Y<=T.height-V){yt.bindFramebuffer(F.FRAMEBUFFER,St);let It=T.textures[pt],qt=It.format,ee=It.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);let At=bd(It);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ne),F.bufferData(F.PIXEL_PACK_BUFFER,xt.byteLength,F.STREAM_READ),F.readPixels(N,Y,H,V,lt.convert(qt),lt.convert(ee),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Le=$!==null?Bt.get($).__webglFramebuffer:null;yt.bindFramebuffer(F.FRAMEBUFFER,Le);let xe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await up(F,xe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ne),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,xt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ne),F.deleteSync(xe),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,Y=0){let H=Math.pow(2,-Y),V=Math.floor(T.image.width*H),xt=Math.floor(T.image.height*H),Tt=N!==null?N.x:0,pt=N!==null?N.y:0;Xt.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Tt,pt,V,xt),yt.unbindTexture()},this.copyTextureToTexture=function(T,N,Y=null,H=null,V=0,xt=0){let Tt,pt,St,It,qt,ee,At,ne,Le,xe=T.isCompressedTexture?T.mipmaps[xt]:T.image;if(Y!==null)Tt=Y.max.x-Y.min.x,pt=Y.max.y-Y.min.y,St=Y.isBox3?Y.max.z-Y.min.z:1,It=Y.min.x,qt=Y.min.y,ee=Y.isBox3?Y.min.z:0;else{let ae=Math.pow(2,-V);Tt=Math.floor(xe.width*ae),pt=Math.floor(xe.height*ae),T.isDataArrayTexture?St=xe.depth:T.isData3DTexture?St=Math.floor(xe.depth*ae):St=1,It=0,qt=0,ee=0}H!==null?(At=H.x,ne=H.y,Le=H.z):(At=0,ne=0,Le=0);let me=lt.convert(N.format),en=lt.convert(N.type),Rt;N.isData3DTexture?(Xt.setTexture3D(N,0),Rt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Xt.setTexture2DArray(N,0),Rt=F.TEXTURE_2D_ARRAY):(Xt.setTexture2D(N,0),Rt=F.TEXTURE_2D),yt.activeTexture(F.TEXTURE0),yt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),yt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),yt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let fn=yt.getParameter(F.UNPACK_ROW_LENGTH),he=yt.getParameter(F.UNPACK_IMAGE_HEIGHT),ls=yt.getParameter(F.UNPACK_SKIP_PIXELS),nn=yt.getParameter(F.UNPACK_SKIP_ROWS),ho=yt.getParameter(F.UNPACK_SKIP_IMAGES);yt.pixelStorei(F.UNPACK_ROW_LENGTH,xe.width),yt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe.height),yt.pixelStorei(F.UNPACK_SKIP_PIXELS,It),yt.pixelStorei(F.UNPACK_SKIP_ROWS,qt),yt.pixelStorei(F.UNPACK_SKIP_IMAGES,ee);let Hi=T.isDataArrayTexture||T.isData3DTexture,cs=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let ae=Bt.get(T),Ze=Bt.get(N),$n=Bt.get(ae.__renderTarget),Ae=Bt.get(Ze.__renderTarget);yt.bindFramebuffer(F.READ_FRAMEBUFFER,$n.__webglFramebuffer),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ve=0;Ve<St;Ve++)Hi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(T).__webglTexture,V,ee+Ve),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(N).__webglTexture,xt,Le+Ve)),F.blitFramebuffer(It,qt,It+Tt,qt+pt,At,ne,At+Tt,ne+pt,F.DEPTH_BUFFER_BIT,F.NEAREST);yt.bindFramebuffer(F.READ_FRAMEBUFFER,null),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Bt.has(T)){let ae=Bt.get(T),Ze=Bt.get(N);yt.bindFramebuffer(F.READ_FRAMEBUFFER,L),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,X);for(let $n=0;$n<St;$n++)Hi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ae.__webglTexture,V,ee+$n):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ae.__webglTexture,V),cs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ze.__webglTexture,xt,Le+$n):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ze.__webglTexture,xt),V!==0?F.blitFramebuffer(It,qt,It+Tt,qt+pt,At,ne,At+Tt,ne+pt,F.COLOR_BUFFER_BIT,F.NEAREST):cs?F.copyTexSubImage3D(Rt,xt,At,ne,Le+$n,It,qt,Tt,pt):F.copyTexSubImage2D(Rt,xt,At,ne,It,qt,Tt,pt);yt.bindFramebuffer(F.READ_FRAMEBUFFER,null),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else cs?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Rt,xt,At,ne,Le,Tt,pt,St,me,en,xe.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Rt,xt,At,ne,Le,Tt,pt,St,me,xe.data):F.texSubImage3D(Rt,xt,At,ne,Le,Tt,pt,St,me,en,xe):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,xt,At,ne,Tt,pt,me,en,xe.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,xt,At,ne,xe.width,xe.height,me,xe.data):F.texSubImage2D(F.TEXTURE_2D,xt,At,ne,Tt,pt,me,en,xe);yt.pixelStorei(F.UNPACK_ROW_LENGTH,fn),yt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,he),yt.pixelStorei(F.UNPACK_SKIP_PIXELS,ls),yt.pixelStorei(F.UNPACK_SKIP_ROWS,nn),yt.pixelStorei(F.UNPACK_SKIP_IMAGES,ho),xt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Rt),yt.unbindTexture()},this.initRenderTarget=function(T){Bt.get(T).__webglFramebuffer===void 0&&Xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xt.setTextureCube(T,0):T.isData3DTexture?Xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xt.setTexture2DArray(T,0):Xt.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){B=0,O=0,$=null,yt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ka=240,Mv=480,bv=360,Sv=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,wv=`
uniform sampler2D tColor;
uniform vec2 res;
uniform float dither;
uniform vec3 flash;
uniform float glowOn;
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
  vec3 c = texture2D(tColor, vUv).rgb + flash;
  if (glowOn > 0.5) {
    // glow: GLOW_ANGLES directions at two radii, the parts brighter than
    // 0.45 added back softly (the radius follows the frame's height)
    vec3 glow = vec3(0.0);
    vec2 px = (res.y / 720.0) / res;
    for (int i = 0; i < GLOW_ANGLES; i++) {
      float a = float(i) * 6.2832 / float(GLOW_ANGLES);
      vec2 dir = vec2(cos(a), sin(a)) * px;
      glow += max(texture2D(tColor, vUv + dir * 3.5).rgb - 0.45, 0.0);
      glow += max(texture2D(tColor, vUv + dir * 7.0).rgb - 0.45, 0.0);
    }
    c += glow * (0.72 / float(GLOW_ANGLES));
    // shadows toward teal, lights toward orange
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(c * vec3(0.85, 1.0, 1.15), c * vec3(1.15, 1.0, 0.85), smoothstep(0.05, 0.4, l));
    // the corners darker
    vec2 q = vUv - 0.5;
    c *= 1.0 - 0.45 * smoothstep(0.35, 0.85, length(q * vec2(1.6, 1.0)));
  }
  c = toSrgb(c);
  if (dither > 0.5) {
    vec2 pixel = floor(vUv * res);
    c += bayer4(pixel) / 31.0;
    c = floor(c * 31.0 + 0.5) / 31.0;
  }
  gl_FragColor = vec4(c, 1.0);
}`,Ec=class{constructor(t,{touch:e=!1}={}){this.renderer=t,this.neonHeight=e?bv:Mv,this.height=this.neonHeight,this.size=[427,240],this.res={value:new vt(427,Ka)},this.warpAmount={value:0},this.snapAmount={value:0},this.target=new gn(427,Ka,{type:In,minFilter:re,magFilter:re,depthBuffer:!0,generateMipmaps:!1}),this.quad=new ct(new Me(2,2),new vn({uniforms:{tColor:{value:this.target.texture},res:this.res,dither:{value:0},flash:{value:new P},glowOn:{value:1}},defines:{GLOW_ANGLES:e?6:12},vertexShader:Sv,fragmentShader:wv,depthTest:!1,depthWrite:!1})),this.quad.frustumCulled=!1,this.quadScene=new xs,this.quadScene.add(this.quad),this.quadCamera=new Ss}set dither(t){this.quad.material.uniforms.dither.value=t?1:0}setFlash(t,e,n){this.quad.material.uniforms.flash.value.set(t,e,n)}set warp(t){this.warpAmount.value=t?1:0}set retro(t){this.height=t?Ka:this.neonHeight,this.snapAmount.value=t?1:0,this.warp=t,this.dither=t,this.quad.material.uniforms.glowOn.value=t?0:1,this.resize(...this.size)}lower(){this.neonHeight<=Ka||(this.neonHeight=Math.max(Ka,this.neonHeight-60),this.snapAmount.value===0&&(this.height=this.neonHeight),this.resize(...this.size))}resize(t,e){this.size=[t,e];let n=Math.max(1,Math.min(this.height,Math.round(e))),i=Math.max(1,Math.round(n*t/Math.max(1,e)));this.target.setSize(i,n),this.res.value.set(i,n)}begin(){this.renderer.setRenderTarget(this.target)}end(){this.renderer.setRenderTarget(null),this.renderer.render(this.quadScene,this.quadCamera)}patch(t,{warp:e=!0}={}){let n=this.res,i=this.warpAmount,r=this.snapAmount;return t.onBeforeCompile=a=>{a.uniforms.uPs1Res=n,a.uniforms.uPs1Warp=i,a.uniforms.uPs1Snap=r,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uPs1Res;
uniform float uPs1Snap;
varying vec3 vPs1Uv;`).replace("#include <project_vertex>",`#include <project_vertex>
          #ifdef USE_MAP
            vPs1Uv = vec3(vMapUv * gl_Position.w, gl_Position.w);
          #endif
          if (uPs1Snap > 0.5 && gl_Position.w > 0.0) {
            // snap to the low-res pixel grid: the PS1's wobbling vertices
            vec2 ps1Grid = uPs1Res * 0.5;
            gl_Position.xy = floor(gl_Position.xy / gl_Position.w * ps1Grid + 0.5) / ps1Grid * gl_Position.w;
          }`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPs1Uv;
uniform float uPs1Warp;`),e&&(a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
            float ps1Warp = uPs1Warp * smoothstep(1.5, 6.0, vPs1Uv.z);
            diffuseColor *= texture2D(map, mix(vMapUv, vPs1Uv.xy / vPs1Uv.z, ps1Warp));
          #endif`))},t.customProgramCacheKey=()=>e?"ps1":"ps1-flat",t}};function Ln(s,t,e=!1){let n=document.createElement("canvas");n.width=n.height=s,t(n.getContext("2d"),s);let i=new ui(n);return i.colorSpace=Ee,i.magFilter=re,i.minFilter=re,i.generateMipmaps=!1,e&&(i.wrapS=i.wrapT=ti),i}function Qe(s){let t=[],e=[],n=[],i=new Ct;for(let[a,o,c]of s){let l=a.index?a.toNonIndexed():a.clone();c&&l.applyMatrix4(c),i.set(o);let d=l.getAttribute("position"),u=l.getAttribute("normal");for(let h=0;h<d.count;h++)t.push(d.getX(h),d.getY(h),d.getZ(h)),e.push(u.getX(h),u.getY(h),u.getZ(h)),n.push(i.r,i.g,i.b)}let r=new le;return r.setAttribute("position",new Ot(t,3)),r.setAttribute("normal",new Ot(e,3)),r.setAttribute("color",new Ot(n,3)),r}var Ja=()=>new Ft,ue=(s,t,e)=>Ja().makeTranslation(s,t,e),ze=(s,t,e,n=0,i=0,r=0)=>Ja().makeRotationFromEuler(new on(s,t,e)).setPosition(n,i,r),Rr={sausage:"#b4442b",arm:"#c25a40",bun:"#d39a52",bunDark:"#9c6a32",sauce:"#e8b51a"},Bu=[{...Rr,length:1.35},{sausage:"#8f3420",arm:"#a4452c",bun:"#c98d48",bunDark:"#8c5c2a",sauce:"#c42415",length:1.75},{sausage:"#7d2a1c",arm:"#8f3420",bun:"#b8803e",bunDark:"#7a5228",sauce:"#e8b51a",length:1.4,girth:1.7,scale:1.3},{...Rr,sausage:"#a23d29",length:1.4,extra:"shield"},{...Rr,sausage:"#c0563a",sauce:"#d8d0b8",length:1.35,extra:"lasso"},{...Rr,sausage:"#9a3a22",length:.9,girth:1.2,scale:.65,extra:"ears"},{...Rr,sausage:"#b8662e",bun:"#d8a24e",sauce:"#e4dc9a",length:1.25,girth:1.9,extra:"drips"},{...Rr,sausage:"#8a5a2a",sauce:"#5f9a2a",length:1.35,extra:"rifle"},{sausage:"#2a1a14",arm:"#3a2218",bun:"#4a3020",bunDark:"#2a1a10",sauce:"#ff7a1a",length:1.5,girth:1.4,scale:1.2,extra:"cracks"},{sausage:"#7a2a16",arm:"#8a3a20",bun:"#c98d48",bunDark:"#8c5c2a",sauce:"#6a2a10",length:1.4,girth:1.6,scale:2,extra:"boss"},{sausage:"#b08a5a",arm:"#9a7848",bun:"#c8a070",bunDark:"#8a6a40",sauce:"#d8d0b8",length:1.35,extra:"dummy"}],ns=.47,Jp=1.12,jp=s=>Bu[s]?.scale??1;function Qp(s){let t=Bu[s]??Bu[0];if(t.extra==="dummy")return Ev();let e=t.length,n=t.girth??1,i=ns+.05+e/2,r=i+e/2,a=new Vt(.15*n,.15*n,e,6,1,!0),o=new Je(.15*n,.12,6,1,!0),c=new Vt(.21*n,.23*n,1,5,1),l=new Me(.07*n,.34),d=new Me(.06,.05),u=-.152*n,h=.19*n,f=[[a,t.sausage,ue(0,i,0)],[o,t.sausage,ue(0,r+.06,0)],[o,t.sausage,ze(Math.PI,0,0,0,i-e/2-.06,0)],[c,t.bun,Ja().makeScale(.55,1,1).premultiply(ue(h,ns+.55,.02))],[c,t.bun,Ja().makeScale(.55,1,1).premultiply(ue(-h,ns+.55,.02))],[l,t.sauce,ze(0,Math.PI,.5,.02,i+.25,u)],[l,t.sauce,ze(0,Math.PI,-.5,-.02,i-.05,u)],[l,t.sauce,ze(0,Math.PI,.5,.02,i-.35,u)],[d,"#efe8cf",ze(0,Math.PI,0,.06,r-.2,u-.001)],[d,"#efe8cf",ze(0,Math.PI,0,-.06,r-.2,u-.001)]],p=(M,S,b)=>new $t(M,S,b),x=[];if(t.extra==="shield")f.push([new Vt(.5,.5,.06,8),"#7f8790",ze(Math.PI/2,0,0,0,i,-.42)]),f.push([p(.12,.12,.08),"#4a5058",ue(0,i,-.47)]);else if(t.extra==="lasso")f.push([new Vt(.34,.34,.04,8),"#5a3a1c",ue(0,r+.08,0)]),f.push([new Vt(.15,.18,.22,6),"#5a3a1c",ue(0,r+.2,0)]),x.push([new Ta(.16,.025,3,8),"#c8b07a",ze(0,Math.PI/2,0,.3,0,-.45)]);else if(t.extra==="ears")f.push([p(.08,.22,.14),t.sausage,ze(0,0,.4,.15,r-.1,0)]),f.push([p(.08,.22,.14),t.sausage,ze(0,0,-.4,-.15,r-.1,0)]),f.push([p(.05,.05,.4),t.sausage,ze(.6,0,0,0,ns+.4,.3)]);else if(t.extra==="drips")for(let[M,S]of[[.2,.9],[-.18,1.2],[.05,1.45],[-.25,.75]])f.push([p(.08,.25,.08),"#e4dc9a",ue(M*n,S,u+.02)]);else if(t.extra==="rifle")x.push([new Vt(.06,.07,.5,6),"#5f9a2a",ze(Math.PI/2,0,0,.12,.02,-.5)]),x.push([new Je(.05,.16,5),"#5f9a2a",ze(-Math.PI/2,0,0,.12,.02,-.83)]);else if(t.extra==="cracks")for(let[M,S,b]of[[.08,.9,.4],[-.06,1.3,-.5],[.03,1.65,.2]])f.push([p(.04,.3,.02),"#ff8a20",ze(0,0,b,M,S,u-.002)]);else t.extra==="boss"&&(f.push([new Vt(.26*n,.2*n,.25,6),"#6a2a10",ue(0,r-.05,0)]),f.push([new Vt(.22,.2,.3,6),"#efe8dc",ue(0,r+.3,0)]),f.push([new ln(.3,6,3),"#efe8dc",ue(0,r+.5,0)]),x.push([p(.05,.05,.8),"#9aa0a8",ue(.3,0,-.6)]),x.push([new ln(.14,6,3,0,Math.PI*2,Math.PI/2,Math.PI/2),"#9aa0a8",ue(.3,.05,-1)]));let g=Qe(f),m=Qe([[new $t(.12*Math.min(n,1.4),ns,.12*Math.min(n,1.4)),t.bunDark,ue(0,-ns/2,0)]]),_=new $t(.08,.08,.52),v=Qe([[_,t.arm,ue(.25*Math.max(1,n*.8),0,-.24)],[_,t.arm,ue(-.25*Math.max(1,n*.8),0,-.24)],...x]);return{body:g,leg:m,arms:v}}function Ev(){let s=(n,i,r,a,o,c)=>new $t(n,i,r).translate(a,o,c),t=Qe([[s(.7,.55,.6,0,.275,0),"#b08a5a"],[s(.62,.5,.55,.03,.8,.02),"#a07a4a"],[s(.5,.42,.45,-.02,1.26,0),"#b8925e"],[s(.72,.06,.12,0,.55,0),"#d8c890"],[s(.64,.06,.12,.03,1.05,.02),"#d8c890"],[s(.52,.06,.12,-.02,1.47,0),"#d8c890"],[s(.4,.16,.01,0,.3,-.305),"#efe8cf"],[s(.3,.03,.005,0,.32,-.312),"#2a2a2a"]]),e=()=>Qe([[new $t(.001,.001,.001),"#b08a5a"]]);return{body:t,leg:e(),arms:e()}}var t0=["#d39a52","#b4442b","#e8b51a","#c42415","#9c6a32"];function e0(){let s=new $t(.115,.115,.05),t=new $t(.09,.1,.11),e=new Vt(.058,.058,.24,8),n=new Vt(.022,.058,.07,8),i=new Vt(.022,.024,.12,8),r=new Vt(.06,.06,.09,8,1,!0);return Qe([[s,"#e9e6dc",ue(.01,-.02,.07)],[t,"#c79673",ue(0,0,0)],[i,"#d9b547",ue(0,.03,0)],[n,"#123d23",ue(0,.125,0)],[e,"#0f3a20",ue(0,.28,0)],[r,"#e8dcb5",ue(0,.27,0)]])}function n0(){return Qe([[new $t(.12,.12,1).translate(0,0,.5),"#16171b"]])}function i0(){let s=new $t(.115,.115,.05),t=new $t(.09,.11,.1),e=new Vt(.05,.05,.2,8),n=new Vt(.02,.05,.06,8),i=new Vt(.02,.022,.09,8),r=new Vt(.023,.023,.05,8),a=l=>ze(-Math.PI/2,0,0,0,.03,l),o=Qe([[s,"#e9e6dc",ue(.01,-.03,.08)],[t,"#c79673",ue(0,-.02,.02)],[e,"#0f3a20",a(-.06)],[n,"#123d23",a(-.19)],[i,"#0f3a20",a(-.25)],[r,"#d9b547",a(-.28)]]),c=Qe([[new Vt(.02,.026,.05,6),"#c9a46a",a(-.325)]]);return{gun:o,cork:c}}function zu(){let s=new $t(.115,.115,.05),t=new $t(.09,.11,.1),e=new Vt(.06,.045,.34,8),n=new Vt(.063,.063,.04,8),i=new Vt(.066,.066,.02,8),r=a=>ze(-Math.PI/2,0,0,0,.03,a);return Qe([[s,"#e9e6dc",ue(.01,-.03,.08)],[t,"#c79673",ue(0,-.02,.02)],[e,"#e8e2d4",r(-.12)],[n,"#d9b547",r(-.04)],[n,"#d94a7a",r(-.2)],[i,"#d9b547",r(-.29)]])}function s0(s=Ja()){let t=new Ki(.05,0),e=[[new Ki(.09,0),"#2f6a2a",ue(0,0,0)]],n=["#f4efe4","#f2c6cf","#f4efe4","#e89aa8","#f4efe4","#f2c6cf","#fff6d8"];return n.forEach((i,r)=>{let a=r/n.length*Math.PI*2;e.push([t,i,ue(Math.cos(a)*.07,.04,Math.sin(a)*.07)])}),e.push([t,"#fff6d8",ue(0,.09,0)]),e.map(([i,r,a])=>[i,r,s.clone().multiply(a)])}var r0=()=>Qe(s0());function a0(){let s=new $t(.115,.115,.05),t=new $t(.09,.11,.1),e=new Vt(.035,.025,.2,6),n=new Vt(.04,.04,.04,6);return Qe([...s0(ze(-.9,0,0,0,.1,-.08)),[s,"#e9e6dc",ue(.01,-.03,.08)],[t,"#c79673",ue(0,-.02,.02)],[e,"#3f7a34",ze(-.9,0,0,0,.03,-.01)],[n,"#f4efe4",ze(-.9,0,0,0,0,.01)]])}var hn=(s,t,e,n=t*t*.25)=>{for(let i=0;i<n;i++){let r=Math.random()<.5?0:255;s.fillStyle=`rgba(${r},${r},${r},${Math.random()*e})`,s.fillRect(Math.floor(Math.random()*t),Math.floor(Math.random()*t),1,1)}},Tv=[{wall:"#3a2320",mortar:"#26150f",trim:"#4e3a30"},{wall:"#2e2a2c",mortar:"#1c191a",trim:"#44403e"},{wall:"#40302a",mortar:"#2a1e19",trim:"#56463a"}],Tc=64,Ou=new Map;function o0(s){if(!Ou.has(s)){let t=7+s*101,e=()=>(t=t*16807%2147483647)/2147483647,n=[];for(let i=0;i<4;i++)for(let r=0;r<4;r++){let a=e(),o=a<.17?"#ffb85a":a<.23?"#9fd8ff":a<.25?"#ff8ad8":null;n.push([r*Tc,i*Tc,o,e()<.5])}Ou.set(s,n)}return Ou.get(s)}function l0(s,t,e){s.fillStyle="#0a0a0a",s.fillRect(t+31,e+15,2,29),s.fillRect(t+20,e+28,24,2)}function c0(s){let t=Tv[s];return Ln(Tc*4,(e,n)=>{e.fillStyle=t.wall,e.fillRect(0,0,n,n),e.fillStyle=t.mortar;for(let i=0;i<n;i+=4){e.fillRect(0,i,n,1);for(let r=i/4%2?0:4;r<n;r+=8)e.fillRect(r,i,1,4)}hn(e,n,.12,n*n*.1);for(let[i,r]of o0(s))e.fillStyle="#1a1716",e.fillRect(i+17,r+12,30,35),e.fillStyle=t.trim,e.fillRect(i+16,r+47,32,2),e.fillStyle="#0b0e16",e.fillRect(i+20,r+15,24,29),e.fillStyle="#1d2a44",e.fillRect(i+21,r+16,8,3),l0(e,i,r),e.fillStyle="rgba(0,0,0,0.35)",e.fillRect(i+22,r+49,3,10),e.fillRect(i+38,r+49,2,13)},!0)}function h0(s){return Ln(Tc*4,(t,e)=>{t.fillStyle="#000",t.fillRect(0,0,e,e);for(let[n,i,r,a]of o0(s))if(r){if(t.fillStyle=r,t.fillRect(n+20,i+15,24,29),t.fillStyle="#000",a)for(let o=0;o<29;o+=3)t.fillRect(n+20,i+15+o,24,1);l0(t,n,i)}},!0)}var ku=null;function Av(){if(!ku){let s=5,t=()=>(s=s*16807%2147483647)/2147483647;ku=Array.from({length:4},()=>[t()*128,t()*128,8+t()*14,4+t()*6,t()*3])}return ku}function u0(s,t){s.fillStyle=t;for(let[e,n,i,r,a]of Av())for(let[o,c]of[[0,0],[128,0],[-128,0],[0,128],[0,-128]])s.beginPath(),s.ellipse(e+o,n+c,i,r,a,0,7),s.fill()}function d0(){return Ln(128,(s,t)=>{s.fillStyle="#14161c",s.fillRect(0,0,t,t);for(let e=0;e<900;e++){let n=18+Math.random()*22;s.fillStyle=`rgb(${n},${n+2},${n+8})`,s.fillRect(Math.random()*t,Math.random()*t,2,2)}s.strokeStyle="rgba(6,6,8,0.9)",s.beginPath(),s.moveTo(10,80),s.lineTo(36,66),s.lineTo(52,74),s.lineTo(80,58),s.stroke(),u0(s,"rgba(8,9,14,0.75)")},!0)}function f0(){return Ln(128,(s,t)=>{s.fillStyle="#808080",s.fillRect(0,0,t,t),u0(s,"#ffffff")},!0)}function p0(){return Ln(128,(s,t)=>{s.fillStyle="#34363b",s.fillRect(0,0,t,t),s.fillStyle="#25272b";for(let e=0;e<t;e+=32)s.fillRect(e,0,2,t),s.fillRect(0,e,t,2);for(let e=0;e<500;e++){let n=40+Math.random()*20;s.fillStyle=`rgb(${n},${n},${n+4})`,s.fillRect(Math.random()*t,Math.random()*t,1,1)}s.fillStyle="rgba(0,0,0,0.35)",s.fillRect(80,40,5,4),s.fillRect(24,92,4,4)},!0)}function m0(){return Ln(32,(s,t)=>{s.fillStyle="#2d2e31",s.fillRect(0,0,t,t),s.fillStyle="#3e3a34",s.beginPath(),s.arc(t/2,t/2,t/2-1,0,Math.PI*2),s.fill(),s.strokeStyle="#26231f";for(let e=4;e<t/2;e+=4)s.beginPath(),s.arc(t/2,t/2,e,0,Math.PI*2),s.stroke()})}function g0(){return Ln(64,(s,t)=>{s.fillStyle="#9d7b4c",s.fillRect(0,0,t,t),hn(s,t,.2),s.fillStyle="#6f5332";for(let e=0;e<t;e+=16)s.fillRect(e,0,1,t);for(let e=-16;e<t;e+=16)s.fillStyle="#e8e2d0",s.beginPath(),s.moveTo(e,t-4),s.lineTo(e+8,t-16),s.lineTo(e+16,t-16),s.lineTo(e+8,t-4),s.fill();s.fillStyle="rgba(30,60,140,0.9)",s.fillRect(0,t-18,t,2)},!0)}function x0(){return Ln(32,(s,t)=>{s.fillStyle="#1b1d24",s.fillRect(0,0,t,t);for(let e=1;e<t;e+=3)for(let n=1;n<t;n+=3)Math.random()<.35&&(s.fillStyle=Math.random()<.8?"#d9b86a":"#f2e6c4",s.fillRect(n,e,1,2))},!0)}function Hu(){return Ln(32,(s,t)=>{s.fillStyle="#7a5530",s.fillRect(0,0,t,t),s.fillStyle="#5a3c1f";for(let e=0;e<t;e+=8)s.fillRect(0,e,t,1);s.fillRect(0,0,2,t),s.fillRect(t-2,0,2,t),s.fillStyle="#e0c27a",s.fillRect(14,9,4,14),s.fillRect(15,5,2,4)})}var Kp={brick:(s,t)=>{s.fillStyle="#7a3e2e",s.fillRect(0,0,t,t),s.fillStyle="#4e281e";for(let e=0;e<t;e+=4){s.fillRect(0,e,t,1);for(let n=e/4%2?0:4;n<t;n+=8)s.fillRect(n,e,1,4)}hn(s,t,.25)},plaster:(s,t)=>{s.fillStyle="#b9ad94",s.fillRect(0,0,t,t),hn(s,t,.15),s.fillStyle="rgba(0,0,0,0.15)",s.fillRect(0,t-6,t,6)},wood:(s,t)=>{s.fillStyle="#7a5532",s.fillRect(0,0,t,t),s.fillStyle="#5a3c20";for(let e=0;e<t;e+=8)s.fillRect(0,e,t,1);for(let e=0;e<t;e+=8)s.fillRect(e*7%t,e,1,8);hn(s,t,.2)},concrete:(s,t)=>{s.fillStyle="#6a6a66",s.fillRect(0,0,t,t),hn(s,t,.3,t*t*.5),s.fillStyle="#55554f",s.fillRect(0,0,t,1),s.fillRect(0,0,1,t)},tar:(s,t)=>{s.fillStyle="#2a2a2c",s.fillRect(0,0,t,t),hn(s,t,.3,t*t*.5)},tile:(s,t)=>{s.fillStyle="#a3a294",s.fillRect(0,0,t,t),s.fillStyle="#6e6d64";for(let e=0;e<t;e+=8)s.fillRect(0,e,t,1);for(let e=0;e<t;e+=16)for(let n=0;n<t;n+=8)s.fillRect(e+n/8%2*8,n,1,8);hn(s,t,.12),s.fillStyle="#2f6a4a",s.fillRect(0,t-6,t,4)},lino:(s,t)=>{for(let e=0;e<t;e+=16)for(let n=0;n<t;n+=16)s.fillStyle=(n+e)%32?"#a89f8a":"#6a2e22",s.fillRect(n,e,16,16);hn(s,t,.15)},stone:(s,t)=>{s.fillStyle="#8a8478",s.fillRect(0,0,t,t),s.fillStyle="#5e5a52";for(let e=0;e<t;e+=16){s.fillRect(0,e,t,1);for(let n=e/16%2?0:16;n<t;n+=32)s.fillRect(n,e,1,16)}hn(s,t,.25)},deck:(s,t)=>{s.fillStyle="#8e6c44",s.fillRect(0,0,t,t),s.fillStyle="#5e4428";for(let e=0;e<t;e+=6)s.fillRect(e,0,1,t);hn(s,t,.2)},water:(s,t)=>{s.fillStyle="#183040",s.fillRect(0,0,t,t),s.fillStyle="rgba(120,170,200,0.35)";for(let e=0;e<20;e++)s.fillRect(Math.floor(Math.random()*t),Math.floor(Math.random()*t),4+Math.floor(Math.random()*6),1)},track:(s,t)=>{s.fillStyle="#2a2622",s.fillRect(0,0,t,t),hn(s,t,.4,t*t*.6),s.fillStyle="#4a3a2a";for(let e=0;e<t;e+=12)s.fillRect(0,e,t,4);s.fillStyle="#8a8a90",s.fillRect(0,18,t,2),s.fillRect(0,44,t,2)},steel:(s,t)=>{s.fillStyle="#9aa0a6",s.fillRect(0,0,t,t),s.fillStyle="#7a8086";for(let e=0;e<t;e+=8)s.fillRect(0,e,t,1);hn(s,t,.12)},cardboard:(s,t)=>{s.fillStyle="#b08a5a",s.fillRect(0,0,t,t),hn(s,t,.15),s.fillStyle="#c8b07a",s.fillRect(0,t/2-3,t,6)},orange:(s,t)=>{s.fillStyle="#d9692a",s.fillRect(0,0,t,t),hn(s,t,.15),s.fillStyle="#efe6d2",s.fillRect(0,6,t,3)},copper:(s,t)=>{s.fillStyle="#5f9a86",s.fillRect(0,0,t,t),hn(s,t,.3)}};function _0(s){return Ln(64,Kp[s]??Kp.concrete,!0)}function y0(s,t="#1e4d2b",e="#f2e6b8"){let n=document.createElement("canvas");n.width=128,n.height=32;let i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,128,32),i.fillStyle=e,i.font="bold 20px Rajdhani, system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(s,64,17);let r=new ui(n);return r.colorSpace=Ee,r.magFilter=r.minFilter=re,r.generateMipmaps=!1,r}var Gu={brick:{t:"brick",s:2},plaster:{t:"plaster",s:3},floorboards:{t:"wood",s:2},roof:{t:"tar",s:4},stair:{t:"concrete",s:1.5},iron:{c:"#3a3230"},rail:{c:"#26262a"},wall:{t:"concrete",s:3},mbox:{t:"cardboard",s:.8},cooler:{c:"#2a5aa0"},table:{t:"wood",s:1.5},couch:{c:"#6a2a2a"},shelf:{t:"wood",s:1.5},bed:{c:"#c8c0b0"},vent:{t:"steel",s:1},tank:{t:"wood",s:2},barricade:{t:"plywood",s:4},dumpster:{c:"#2c5a35"},trash:{c:"#18181a"},crates:{t:"crate",s:.8},shopfront:{c:"#1c2a38"},cellar:{t:"brick",s:2},shopfloor:{t:"lino",s:2},counter:{c:"#c8c0b0"},fridge:{c:"#e8ece8",e:"#304030"},breaker:{c:"#6a6e70"},boiler:{c:"#7a4a2a"},newsbox:{c:"#2d5aa6"},hydrant:{c:"#b8261c"},stall:{c:"#c8342a"},elevator:{t:"steel",s:2},tile:{t:"tile",s:2},platform:{t:"concrete",s:2},ceiling:{c:"#2a2c30"},pillar:{c:"#2f5a3e"},bench:{t:"wood",s:1},trainfloor:{c:"#3a3a40"},train:{t:"steel",s:3},console:{c:"#222226"},seat:{c:"#c8782a"},hull:{t:"orange",s:4},cabin:{t:"orange",s:4},deck:{t:"deck",s:2},wheelhouse:{t:"orange",s:3},seawall:{t:"stone",s:3},stone:{t:"stone",s:3},parapet:{t:"stone",s:2},pedestal:{t:"stone",s:4},planter:{t:"stone",s:2},statue:{t:"copper",s:3},torcharm:{t:"copper",s:2},door:{c:"#9a1c14"},neon:{c:"#39ff7a",e:"#39ff7a"},pick:{c:"#d9b547",e:"#3a2a08"},booth:{t:"plaster",s:3}},Rv={asphalt:"asphalt",sidewalk:"sidewalk",concrete:"concrete",floorboards:"wood",shopfloor:"lino",tile:"tile",track:"track",deck:"deck",water:"water",stone:"stone"},Cr=[[[0,2.9,52],[0,6.1,52],[0,9.3,52],[0,12.5,60],[-4,3,42],[5,5,30]],[[-5.3,5.1,28],[5.3,5.1,14],[-5.3,5.1,0],[5.3,5.1,-14],[-5.3,5.1,-28],[-13,-.6,-2]],[[-10,5.1,-45],[-40,5.1,-59],[-70,5.1,-45],[-100,5.1,-59],[-130,5.1,-45],[-155,5.1,-59]],[[-160,-3.6,-74],[-172,-3.6,-74],[-184,-3.6,-74],[-196,-3.6,-74],[-163,-1,-66],[-176,-3.8,-80]],[[375,4,0],[390,4,-6],[405,4,6],[420,4,0],[395,8,4],[425,3,-6]],[[370,5,330],[430,5,330],[366,5,290],[434,5,290],[400,18,300],[400,5,345]]],M0=new Set(["1","2"]),Pr=70,Cv=[Pr,Pr,Pr,18,Pr,60],Pv=24,Iv=28,Vu=[16748346,16748346,16748346,13823202,16748346,16752714],Lv=16761466,Wu=16756832,b0=2302237,S0=1.4,Dv={asphalt:[40,12105928],sidewalk:[30,3026484],water:[80,8425648],tile:[30,2500134],stone:[25,3158072]},Cs=[["BAR","#ff3fa4"],["HOTEL","#3fe8ff"],["PIZZA","#ffc23f"],["LIQUOR","#9cff3f"],["OPEN","#ff3f5a"],["DELI","#3fe8ff"],["TATTOO","#a07cff"],["NAILS","#ff3fa4"],["KARAOKE","#3fe8ff"],["DINER","#ff3f5a"],["PAWN","#ffc23f"],["BEER","#9cff3f"],["CAFE","#ff8a3f"],["24 HR","#ff3fa4"],["MOTEL","#a07cff"],["DANCE","#3fe8ff"]],w0=25,Nv=6,E0=24,Uv=6,T0=new Pe,ja=new P,Fv=new P;function Qa(s,t){return Math.sin(s*37+t*5.1)+Math.sin(s*23+t*2.3)>.3?1:0}function Ac(s,t,e=2){let n=t.x-s.x,i=t.y-s.y,r=t.z-s.z,a=new $t(n,i,r,Math.max(1,Math.ceil(n/4)),Math.max(1,Math.ceil(i/4)),Math.max(1,Math.ceil(r/4)));a.translate(s.x+n/2,s.y+i/2,s.z+r/2);let o=a.getAttribute("position"),c=a.getAttribute("normal"),l=a.getAttribute("uv");for(let d=0;d<o.count;d++){let u=o.getX(d),h=o.getY(d),f=o.getZ(d);Math.abs(c.getX(d))>.5?l.setXY(d,f/e,h/e):Math.abs(c.getZ(d))>.5?l.setXY(d,u/e,h/e):l.setXY(d,u/e,f/e)}return a}function Rc(s){let t={position:[],normal:[],uv:[],color:[]},e=s[0]?.getAttribute("color")?["position","normal","uv","color"]:["position","normal","uv"];for(let i of s){let r=i.index?i.toNonIndexed():i;for(let a of e){let o=r.getAttribute(a);o?t[a].push(...o.array):a==="uv"&&t.uv.push(...new Array(r.getAttribute("position").count*2).fill(0))}}let n=new le;return n.setAttribute("position",new Ot(t.position,3)),n.setAttribute("normal",new Ot(t.normal,3)),n.setAttribute("uv",new Ot(t.uv,2)),t.color.length&&n.setAttribute("color",new Ot(t.color,3)),n}var Cc=class{constructor(t){this.game=t,this.scene=t.scene,this.textures=new Map,this.materials=new Map,this.gated=new Map,this.section=-1,this.build()}texture(t){if(!this.textures.has(t)){let e;t.startsWith("facadeglow")?e=h0(Number(t.slice(10))):t.startsWith("facade")?e=c0(Number(t.slice(6))):t==="asphalt"?e=d0():t==="asphaltshine"?e=f0():t==="sidewalk"?e=p0():t==="plywood"?e=g0():t==="crate"?(e=Hu(),e.wrapS=e.wrapT=ti):e=_0(t),e.minFilter=Mn,e.generateMipmaps=!0,e.anisotropy=4,this.textures.set(t,e)}return this.textures.get(t)}material(t,e){if(!this.materials.has(t)){let n=e.t?{map:this.texture(e.t)}:{color:e.c};e.e&&(n.emissive=new Ct(e.e)),e.side&&(n.side=e.side),e.t?.startsWith("facade")&&(n.emissive=new Ct(16777215),n.emissiveMap=this.texture(`facadeglow${e.t.slice(6)}`),n.emissiveIntensity=S0);let i=t.startsWith("floor:")&&Dv[e.t],r=i?this.game.ps1.patch(new Di({...n,shininess:i[0],specular:new Ct(i[1]),specularMap:e.t==="asphalt"?this.texture("asphaltshine"):null})):this.game.lambert(n);e.t?.startsWith("facade")&&(this.facades??=[]).push(r),this.materials.set(t,r)}return this.materials.get(t)}add(t){return t.matrixAutoUpdate=!1,t.updateMatrix(),this.scene.add(t),t}build(){let t=new Map,e=(l,d,u,h)=>{let f=h?`${l}|${h}`:l;t.has(f)||t.set(f,{key:l,look:d,geos:[],gate:h}),t.get(f).geos.push(u)};for(let l of ih){if(l.kind==="blockcart")continue;if(l.kind==="car"){this.add(this.car(l,l.style===1));continue}if(l.kind==="building"){e(`facade${l.style??0}`,{t:`facade${l.style??0}`},Ac(l.min,l.max,0),l.gate),l.sign&&this.sign(l);continue}let d=Gu[l.kind]??{c:"#777777"};e(l.kind,d,Ac(l.min,l.max,d.s??2),l.gate)}for(let l of sh)l.kind==="building"?e(`facade${l.style??0}`,{t:`facade${l.style??0}`},Ac(l.min,l.max,0),null):e(l.kind,Gu[l.kind]??{c:"#5f9a86"},Ac(l.min,l.max,Gu[l.kind]?.s??2),null);for(let{key:l,look:d,geos:u,gate:h}of t.values()){if(l.startsWith("facade"))for(let p of u)this.facadeUV(p);let f=this.add(new ct(Rc(u),this.material(l,d)));h&&(this.gated.has(h)||this.gated.set(h,[]),this.gated.get(h).push(f))}let n=new Map;for(let l of uo){let d=Rv[l.mat]??"concrete",u=l.x1-l.x0,h=l.z1-l.z0,f=d==="asphalt"?4:d==="water"?8:2,p=new Me(u,h,Math.ceil(u/3),Math.ceil(h/3)).rotateX(-Math.PI/2);p.translate((l.x0+l.x1)/2,l.y+.001,(l.z0+l.z1)/2);let x=p.getAttribute("position"),g=p.getAttribute("uv");for(let m=0;m<x.count;m++)g.setXY(m,x.getX(m)/f,-x.getZ(m)/f);n.has(d)||n.set(d,[]),n.get(d).push(p)}for(let[l,d]of n){let u=this.add(new ct(Rc(d),this.material(`floor:${l}`,{t:l})));l==="water"&&(this.water=u)}let i=new ct(new Je(.9,2.2,6),new ce({color:16756784}));i.position.set(fo.x,fo.y,fo.z),this.flame=this.add(i),this.lights=Array.from({length:6},()=>{let l=new Yn(Vu[0],Pr,Iv,1.6);return l.layers.enable(1),this.scene.add(l),l});let r=new Vt(.07,.09,5.5,5),a=new $t(.5,.18,.3),o=this.game.lambert({color:2832942});this.heads={};for(let l of M0)this.heads[l]=Cr[l].map(([d,u,h])=>{if(u<4)return null;let f=new ct(r,o);f.position.set(d,2.75,h),this.add(f);let p=new ct(a,new ce({color:Wu}));return p.position.set(d,5.4,h),this.add(p),p});this.wave=null,this.buildNeon(),this.buildCart(),this.taxis=Array.from({length:Nv},()=>{let l=this.car({min:{x:-.95,y:0,z:-2.2},max:{x:.95,y:1.5,z:2.2}},!0);return l.matrixAutoUpdate=!0,l.visible=!1,this.scene.add(l),l}),this.buildHazards(),this.buildPickups();let c=this.game.lambert({map:Hu()});this.crates=Gs.map(l=>{let d=new ct(new $t(.8,.6,.8),c);return d.position.set(l.x,(l.y??0)+.3,l.z),this.add(d)}),this.marker=new ct(new bs(.22,0),new ce({color:15913514,depthTest:!1,transparent:!0,opacity:.85,fog:!1})),this.marker.renderOrder=10,this.marker.visible=!1,this.scene.add(this.marker),this.coolerGlow=new Yn(8433919,6,4,2),this.coolerGlow.position.set(hs.x,hs.y+1.2,hs.z),this.scene.add(this.coolerGlow)}facadeUV(t){let e=t.getAttribute("position"),n=t.getAttribute("normal"),i=t.getAttribute("uv");for(let r=0;r<e.count;r++){let a=e.getX(r),o=e.getY(r),c=e.getZ(r);Math.abs(n.getX(r))>.5?i.setXY(r,c/16,o/14):Math.abs(n.getZ(r))>.5?i.setXY(r,a/16,o/14):i.setXY(r,.02,.02)}}sign(t){let e=t.sign==="bodega"?"BODEGA \xB7 DELI \xB7 ATM":t.sign==="couch"?"COUCH WORLD":t.sign.toUpperCase(),n=new ce({map:y0(e),side:Ce}),i=Math.min(8,t.max.z-t.min.z-1),r=new ct(new Me(i,i/4),n),a=Math.abs(t.max.x)<Math.abs(t.min.x);r.position.set(a?t.max.x+.03:t.min.x-.03,t.min.y+.9,(t.min.z+t.max.z)/2),r.rotation.y=a?Math.PI/2:-Math.PI/2,this.add(r),(this.shopSigns??=[]).push(n)}car(t,e){let n=t.max.x-t.min.x,i=t.max.y-t.min.y,r=t.max.z-t.min.z,a=(p,x,g,m,_,v)=>new $t(p,x,g).translate(m,_,v),o=r>=n,c=o?r:n,l=o?n:r,d=e?"#d9a91e":["#27324a","#4a2a2a","#3a3f3a"][Math.floor(Math.abs(t.min.x+t.min.z))%3],u=[[a(l,i*.45,c,0,i*.35,0),d],[a(l*.9,i*.38,c*.5,0,i*.76,.1),d],[a(l*.92,i*.26,c*.46,0,i*.78,.1),"#1a1f28"],...[-1,1].flatMap(p=>[-1,1].map(x=>[a(.22,.6,.6,p*(l/2-.08),.3,x*(c/2-.8)),"#111111"]))];e&&u.push([a(.5,.15,.25,0,i+.07,.1),"#f1e6b8"]);let h=Qe(u);o||h.rotateY(Math.PI/2),this.painted??=this.game.lambert({vertexColors:!0});let f=new ct(h,this.painted);return f.position.set((t.min.x+t.max.x)/2,t.min.y,(t.min.z+t.max.z)/2),f}buildCart(){let t=(i,r,a,o,c,l)=>new $t(i,r,a).translate(o,c,l),e=Qe([[t(1.4,.9,2.2,0,.75,0),"#a8acb0"],[t(1.44,.14,2.24,0,1.25,0),"#c8342a"],[new Vt(.35,.35,.8,6).translate(0,.4,-.8),"#222222"],[new Vt(.35,.35,.8,6).translate(0,.4,.8),"#222222"],[t(.05,1.5,.05,0,2,0),"#777777"],[new Je(1.3,.5,6).translate(0,2.8,0),"#d8c23a"],[new Vt(.3,.3,.4,6).translate(0,1.5,.5),"#4a4a50"]]);this.cart=new ct(e,this.game.lambert({vertexColors:!0})),this.cart.visible=!1,this.scene.add(this.cart),this.steam=new ct(new ln(.4,5,3),new ce({color:15261896,transparent:!0,opacity:.4})),this.steam.visible=!1,this.scene.add(this.steam),this.blockCart=new ct(e,this.game.lambert({vertexColors:!0})),this.blockCart.rotation.y=Math.PI/2,this.blockCart.position.set(Zn.x,Zn.y,Zn.z),this.scene.add(this.blockCart),this.cartGlow=new Yn(8060730,0,7,2),this.cartGlow.position.set(Zn.x,1.6,Zn.z),this.scene.add(this.cartGlow);let n=(i,r,a,o,c,l)=>new $t(i,r,a).translate(o,c,l);this.cartGuy=new ct(Qe([[n(.16,.8,.18,.12,.4,0),"#2a2a34"],[n(.16,.8,.18,-.12,.4,0),"#2a2a34"],[n(.5,.7,.28,0,1.15,0),"#b8261c"],[n(.42,.6,.02,0,1.05,.15),"#efe8dc"],[n(.12,.6,.12,.32,1.15,.05),"#b8261c"],[n(.12,.6,.12,-.32,1.15,.05),"#b8261c"],[n(.26,.28,.26,0,1.66,0),"#c8906a"],[n(.3,.1,.3,0,1.85,0),"#efe8dc"]]),this.game.lambert({vertexColors:!0})),this.scene.add(this.cartGuy)}updateBlockCart(t,e){let n=t.st,i=t.t??0,r=n==="start"||n==="walkup",a=n==="intro"&&i>=2.2&&i<7,o=!r&&!(n==="intro"&&i<4.6);if(this.blockCart.visible=t.sec<=1,this.blockCart.position.set(Zn.x,Zn.y,Zn.z),this.blockCart.rotation.z=0,a){let u=Math.min(1,(i-2.2)/2);this.blockCart.position.x+=Math.sin(e*41)*.05*u,this.blockCart.position.y+=Math.abs(Math.sin(e*33))*.06*u,this.blockCart.rotation.z=Math.sin(e*27)*.04*u}this.blockCart.material.color.setRGB(o?.55:1,1,o?.45:1),this.cartGlow.intensity=o&&t.sec<=1?4+Math.sin(e*5)*1.5:0;let c=n==="intro"?Math.max(0,i-4.8):0;this.cartGuy.visible=r||n==="intro"&&i<8;let l=Zn.z-1.25-c*5,d=Math.max(0,1-((l-39.75)/.9)**2);this.cartGuy.position.set(Zn.x+(n==="intro"&&i>2.2?.8:0),d*1.55,l),this.cartGuy.rotation.y=c>0?Math.PI:0}buildHazards(){let t=(a,o,c)=>{let l=new ct(a,new ce({color:o,transparent:!0,opacity:c,depthWrite:!1,side:Ce}));return l.visible=!1,l.frustumCulled=!1,this.scene.add(l),l},e=new Vt(1,1,1,12,1,!0).translate(0,.5,0),n=new fi(.85,1,20).rotateX(-Math.PI/2),i=new di(1,16).rotateX(-Math.PI/2);this.hz=Array.from({length:E0},()=>({cyl:t(e,15254810,.35),ring:t(n,16724e3,.8),disc:t(i,16724e3,.25)}));let r=new le().setFromPoints([new P,new P(0,0,1)]);this.lasers=Array.from({length:Uv},()=>{let a=new vs(r,new Zi({color:10157882,transparent:!0,opacity:.9}));return a.visible=!1,a.frustumCulled=!1,this.scene.add(a),a})}buildPickups(){let t=Qe([[new Vt(.12,.12,.38,6).translate(0,.19,0),"#3ad86a"],[new Vt(.06,.06,.1,6).translate(0,.43,0),"#f2f2f2"],[new $t(.25,.12,.02).translate(0,.2,-.12),"#f2f2f2"]]),e=new ce({vertexColors:!0});this.pickups=oh.map(n=>{let i=new ct(t,e);return i.position.set(n.x,n.y+.4,n.z),this.scene.add(i),i})}powerOut(t){return!t.esb&&(t.sec>=1||t.st==="intro"&&t.t>=7)}powerOn(t,e,n){return this.wave={x:t,z:e,t:n},Cr[1].slice(0,5).map(([i,,r])=>[i,r,.15+Math.hypot(i-t,r-e)/w0])}updateLamps(t,e){let n=this.powerOut(t),i=Cr[t.sec]??Cr[0],r=this.heads[t.sec];!n&&!this.wave&&(this.wave=t.sec===1?{x:0,z:0,t:-99}:null);for(let c=0;c<this.lights.length;c++){let l=1;if(t.sec===0)c>=4&&t.st==="intro"&&(l=t.t>=7?0:t.t>=6.5?Qa(e,c):1);else if(t.sec===1){if(c===5)l=n?.8+.2*Qa(e*.3,9):1;else if(n)l=0;else if(this.wave){let[d,,u]=i[c],h=this.wave.t+.15+Math.hypot(d-this.wave.x,u-this.wave.z)/w0;l=e<h?0:e<h+.3?Qa(e,c):1}}this.lights[c].intensity=(t.sec===1&&c===5?Pv:Cv[t.sec]??Pr)*l,r?.[c]&&r[c].material.color.set(l>.5?Wu:b0)}for(let c of M0)if(+c!==t.sec)for(let l of this.heads[c])l?.material.color.set(n?b0:Wu);let a=1,o=1;if(n)a=o=0;else if(this.wave&&t.sec===1){let c=e-this.wave.t;a=Math.min(1,Math.max(0,(c-.8)/1.4)),o=c<1.1?0:c<1.6?Qa(e,3):1}for(let c of this.facades)c.emissiveIntensity=S0*a;this.setNeon(o,e)}buildNeon(){let n=document.createElement("canvas");n.width=64*Cs.length,n.height=144;let i=n.getContext("2d");i.fillStyle="#0c0b10",i.fillRect(0,0,n.width,144),Cs.forEach(([p,x],g)=>{let m=g*64;i.strokeStyle=x,i.lineWidth=3,i.shadowColor=x,i.shadowBlur=8,i.strokeRect(m+6,6,52,132);let _=[...p.replace(" ","")],v=114/_.length;i.font=`bold ${Math.floor(Math.min(30,v*.95))}px sans-serif`,i.textAlign="center",i.textBaseline="middle",_.forEach((M,S)=>{let b=15+v*(S+.5);i.fillStyle=x,i.fillText(M,m+64/2,b),i.shadowBlur=0,i.fillStyle="rgba(255,255,255,0.55)",i.fillText(M,m+64/2,b),i.shadowBlur=8}),i.shadowBlur=0});let r=new ui(n);r.colorSpace=Ee,r.anisotropy=4;let a=document.createElement("canvas");a.width=a.height=64;let o=a.getContext("2d"),c=o.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.4,"rgba(255,255,255,0.35)"),c.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=c,o.fillRect(0,0,64,64);let l=new ui(a),d=11,u=()=>(d=d*16807%2147483647)/2147483647,h=[];for(let p of[...ih,...sh]){if(p.kind!=="building"||p.min.y>1||p.sign||p.max.y<9)continue;let x=[];p.min.x>=6.9&&p.min.x<=8.5&&x.push([p.min.x,-1,"x"]),p.max.x<=-6.9&&p.max.x>=-8.5&&x.push([p.max.x,1,"x"]),Math.abs(p.max.z+60)<.1&&x.push([p.max.z,1,"z"]),Math.abs(p.min.z+44)<.1&&x.push([p.min.z,-1,"z"]);for(let[g,m,_]of x){if(u()>.6)continue;let[v,M]=_==="x"?[p.min.z,p.max.z]:[p.min.x,p.max.x];if(M-v<4)continue;let S=u()<.5?v+1.6:M-1.6;h.push({axis:_,at:g,n:m,along:S,word:Math.floor(u()*Cs.length),y:p.min.y+4.4+u()*.8})}}let f=[[],[]];h.forEach((p,x)=>f[x%5===2?1:0].push(p)),this.neon=f.map((p,x)=>{let g=[],m=[];for(let b of p){let w=(O,$,z)=>b.axis==="x"?[b.at+b.n*$,z,O]:[O,z,b.at+b.n*$],C=b.word/Cs.length,A=(b.word+1)/Cs.length;for(let O of[-1,1]){let $=new Me(1.1,2.4),z=$.getAttribute("uv");for(let Pt=0;Pt<z.count;Pt++)z.setX(Pt,z.getX(Pt)?A:C);b.axis==="x"?$.rotateY(O>0?0:Math.PI):$.rotateY(O>0?-Math.PI/2:Math.PI/2);let[q,Q,_t]=w(b.along+O*.04*(b.axis==="x"?1:-1),.75,b.y);$.translate(q,Q,_t),g.push($)}let I=new Me(.1,2.3),U=(b.word*64+7.5)/(64*Cs.length),W=I.getAttribute("uv");for(let O=0;O<W.count;O++)W.setXY(O,U,.06+W.getY(O)*.88);b.axis==="x"?I.rotateY(b.n>0?Math.PI/2:-Math.PI/2):b.n<0&&I.rotateY(Math.PI),I.translate(...w(b.along,.75+.56,b.y)),g.push(I);let L=new Ct(Cs[b.word][1]),X=new Me(3.2,3.8);b.axis==="x"?X.rotateY(b.n>0?Math.PI/2:-Math.PI/2):b.n<0&&X.rotateY(Math.PI),X.translate(...w(b.along,.04,b.y));let B=new Me(3.4,3.4).rotateX(-Math.PI/2);B.translate(...w(b.along,1.6,.02));for(let[O,$]of[[X,.22],[B,.3]]){let z=new Float32Array(O.getAttribute("position").count*3);for(let q=0;q<z.length;q+=3)[z[q],z[q+1],z[q+2]]=[L.r*$,L.g*$,L.b*$];O.setAttribute("color",new Xe(z,3)),m.push(O)}}if(!g.length)return null;let _=this.add(new ct(Rc(g),new ce({map:r}))),v=Rc(m),M=new ce({map:l,vertexColors:!0,transparent:!0,blending:ii,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});M.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <fog_fragment>",`#ifdef USE_FOG
          gl_FragColor.rgb *= 1.0 - smoothstep(fogNear, fogFar, vFogDepth);
        #endif`)};let S=this.add(new ct(v,M));return{sign:_,glow:S,stutter:x===1}}).filter(Boolean),this.neonCount=h.length}setNeon(t,e){for(let n of this.shopSigns??[])n.color.setScalar(.12+.88*t);for(let n of this.neon){let i=t;n.stutter&&t>0&&(i=Math.sin(e*1.3)>.85?Qa(e*2,7):1),n.sign.material.color.setScalar(.03+.97*i),n.glow.material.opacity=i,n.glow.visible=i>0}}update(t,e,n,i,r,a){if(!t)return;t.sec!==this.section&&(this.section=t.sec,(Cr[t.sec]??Cr[0]).forEach(([f,p,x],g)=>{this.lights[g].position.set(f,p,x),this.lights[g].color.set(t.sec===1&&g===5?Lv:Vu[t.sec]??Vu[0])}));for(let[f,p]of this.gated){let x=a(f);for(let g of p)g.visible=x}this.updateBlockCart(t,n),this.updateLamps(t,n),this.coolerGlow.intensity=t.sec===0&&(t.st==="start"||t.st==="walkup")?6:0,this.flame.scale.y=1+Math.sin(n*11)*.08,this.water&&this.water.material.map.offset.set(n*.01,n*.006);let o=t.cart;if(this.cart.visible=!!o,o){this.cart.position.set(o[0]/100,o[1]/100,o[2]/100),this.cart.rotation.y=o[3]/100+Math.PI/2,o[6]&&(this.cart.position.y+=Math.abs(Math.sin(n*9))*.03);let f=1-o[4]/1e3;if(this.cart.material.color.setRGB(1,1-f*.6,1-f*.6),this.steam.visible=t.st==="ferry"&&t.tm>=0,this.steam.visible){let p=n*.7%1;this.steam.position.set(o[0]/100,o[1]/100+1.8+p*1.5,o[2]/100),this.steam.scale.setScalar(.6+p),this.steam.material.opacity=.4*(1-p)}}else this.steam.visible=!1;let c=t.tx??[];this.taxis.forEach((f,p)=>{f.visible=p*3<c.length,f.visible&&(f.position.set(c[p*3]/100,0,c[p*3+1]/100),f.rotation.y=c[p*3+2]>0?Math.PI:0)});let l=t.hz??[];for(let f=0;f<E0;f++){let p=this.hz[f],x=f*7;if(p.cyl.visible=p.ring.visible=p.disc.visible=!1,x>=l.length)continue;let[g,m,_,v,M,S,b]=l.slice(x,x+7),y=m/100,w=_/100+.03,C=v/100,A=M/100,I=b>0?S/b:0;g===1?(p.cyl.visible=!0,p.cyl.material.color.set(13160298),p.cyl.material.opacity=.18+.12*Math.min(1,I*4),p.cyl.position.set(y,w-.03,C),p.cyl.scale.set(A*(1+Math.sin(n*3+f)*.05),2.2,A)):g===2?(p.cyl.visible=!0,p.cyl.material.color.set(16738842),p.cyl.material.opacity=.35+Math.sin(n*20+f*3)*.12,p.cyl.position.set(y,w-.03,C),p.cyl.scale.set(A,.6+Math.abs(Math.sin(n*13+f))*.5,A)):g===3||g===4?(p.ring.visible=p.disc.visible=!0,p.ring.position.set(y,w,C),p.disc.position.set(y,w-.01,C),p.ring.scale.setScalar(A),p.disc.scale.setScalar(A*(1-I)),p.ring.material.opacity=.5+Math.sin(n*18)*.3):g===5&&(p.ring.visible=!0,p.ring.position.set(y,w,C),p.ring.scale.setScalar(Math.max(.1,A*(1-I))),p.ring.material.opacity=I)}let d=t.lz??[];this.lasers.forEach((f,p)=>{f.visible=!1;let x=d[p];if(!x)return;let g=r.get(x[0]),m=i(x[1]);if(!g||!m)return;ja.set(g.x,g.y+1.5,g.z);let _=new P(m.x-ja.x,m.y+1.2-ja.y,m.z-ja.z),v=_.length();T0.setFromUnitVectors(new P(0,0,1),_.normalize()),f.matrixAutoUpdate=!1,f.matrix.compose(ja,T0,Fv.set(1,1,v)),f.visible=!0});let u=t.pk??[];this.pickups.forEach((f,p)=>{f.visible=!u[p],f.rotation.y=n*2,f.position.y=oh[p].y+.4+Math.sin(n*3+p)*.08});let h=t.goal;this.marker.visible=!!h&&t.st!=="intro",this.marker.visible&&(this.marker.position.set(h[0],h[1]+2.4+Math.sin(n*3)*.12,h[2]),this.marker.rotation.y=n*2)}setCrates(t){t?.forEach((e,n)=>{this.crates[n]&&(this.crates[n].visible=!e)})}};var A0=8,R0=Math.PI/2-.01,Ov={1:!0,2:!0,4:!0},Pc=class{constructor(t={}){this.pick=t.pick??0,this.routeAll=t.route?.length?t.route:null,this.route=this.routeAll?[...this.routeAll]:null,this.yaw=0,this.pitch=0,this.sw=0,this.cg=0,this.q=0,this.sk=0,this.tap=0,this.holdHeavy=0,this.mash=0,this.time=0,this.stuckT=0,this.last=null,this.ferryPressed=0}input(t,e){let{me:n,c:i,d:r}=t,a=t.horde??[];this.time+=e;let o={f:0,s:0,yaw:this.yaw,pitch:this.pitch,sprint:!1,aim:!1,jump:!1,dt:e,atk:!1,blk:!1,sw:this.sw,use:!1,cg:this.cg,q:this.q,sk:this.sk};if(!n||!i||i.down||!r)return o;if(i.held)return this.mash=(this.mash+1)%4,o.use=this.mash<2,o;let c=null,l=1/0,d=0,u=0,h=0,f=!1,p=null,x=null,g=!1,m=-Math.sin(this.yaw),_=-Math.cos(this.yaw),v=r.cart&&r.cart[5]?{x:r.cart[0]/100,z:r.cart[2]/100}:null,M=null,S=1/0,b=0,y=0,w=0,C=null;for(let nt=0;nt<a.length;nt+=go){let mt=a[nt+1],Et=a[nt+2]/100,ot=a[nt+3]/100,Lt=a[nt+4]/100,ye=a[nt+6];if(mt===10||ye===Gi)continue;let kt=Et-n.x,oe=ot-n.z,Ht=Math.hypot(kt,oe);mt===Ud&&(p={x:Et,y:Lt,z:ot,d:Ht,winding:ye===us}),mt===Nd&&(t.d.lz??[]).some(([te,Ue])=>te===a[nt]&&Ue===t.id)&&(x={x:Et,y:Lt,z:ot,d:Ht}),!(Math.abs(Lt-n.y)>1.3)&&(v&&Math.hypot(Et-v.x,ot-v.z)<2.4&&Ht<S&&(S=Ht,M={x:Et,y:Lt,z:ot,d:Ht,kind:mt}),Ht<8&&h++,Ht<6.5&&(b++,y+=Et,w+=ot),Ht>1.8&&Ht<15&&(!C||Ht<C.d)&&nh(n.x,n.y+1.2,n.z,Et,Lt+1,ot)&&(C={x:Et,y:Lt,z:ot,d:Ht}),Ht<l&&(Ht<3||nh(n.x,n.y+1.2,n.z,Et,Lt+1,ot))&&(l=Ht,c={x:Et,y:Lt,z:ot,d:Ht,kind:mt}),Ht<2.6&&d++,Ht<2.6&&(kt*m+oe*_)/(Ht||1)>.5&&u++,Ht<2.6&&ye===us&&(f=!0),mt===Dd&&Ht<2.4&&ye!==Hr&&(g=!0))}i.cgSec!==r.sec&&i.cg===0&&(h>=10||p&&p.d<8)&&(this.cg++,o.cg=this.cg),!i.ido&&(h>=18||i.hp<50&&d>=4||p&&p.d<9&&r.boss&&r.boss[0]<4e3)&&(this.q++,o.q=this.q);let A=i.alt??0,I=A===0&&x&&i.corks>0,U=null;A===1&&i.pops>0&&b>=4&&(U={x:y/b,y:n.y,z:w/b}),A===2&&!i.bq&&C&&!(c&&l<1.4)&&(U=C);let W=I||!!U;i.act===0&&i.sw===0&&this.time-(this.swT??-9)>.45&&(W&&i.w===Hd||!W&&i.w===bi)&&(this.sw++,this.swT=this.time),o.sw=this.sw;let L=r.goal?{x:r.goal[0],y:r.goal[1],z:r.goal[2]}:null;if(this.routeAll){for(r.sf&&r.rm===1?this.route=this.routeAll.slice(1):r.st!=="block"&&r.st!=="walkup"&&r.st!=="intro"&&r.st!=="start"&&(this.route=[]);this.route.length&&Math.hypot(this.route[0].x-n.x,this.route[0].z-n.z)<1.6&&Math.abs(this.route[0].y-n.y)<1.6;)this.route.shift();this.route.length&&(r.st==="block"||r.sf&&r.rm===1)&&(L=this.route[0])}let X=null;this.pick&&A!==this.pick&&(X=Vs.find(nt=>nt.alt===this.pick&&Math.hypot(nt.x-n.x,nt.z-n.z)<15&&Math.abs(nt.y-n.y)<1.5)??null,X&&(L={x:X.x,y:X.y,z:X.z},Math.hypot(X.x-n.x,X.z-n.z)<.9&&(o.use=(Math.floor(this.time*10)&1)===0)));let B=L&&Math.hypot(L.x-n.x,L.z-n.z)<.9&&Math.abs(L.y-n.y)<1.2;r.hold&&B&&!X&&(r.st==="ferry"?(this.ferryPressed=(this.ferryPressed+1)%20,o.use=this.ferryPressed<3):o.use=!0),(i.corks<2?Gs.findIndex((nt,mt)=>!t.crates?.[mt]&&Math.hypot(nt.x-n.x,nt.z-n.z)<1.6&&Math.abs(nt.y-n.y)<1.4):-1)>=0&&!o.use&&(o.use=(Math.floor(this.time*10)&1)===0);let $=null,z=r.hz??[];for(let nt=0;nt<z.length;nt+=7){if(!Ov[z[nt]])continue;let mt=z[nt+1]/100,Et=z[nt+3]/100,ot=z[nt+4]/100+.8,Lt=Math.hypot(n.x-mt,n.z-Et);Lt<ot&&($={x:n.x+(n.x-mt)/(Lt||1)*4,z:n.z+(n.z-Et)/(Lt||1)*4})}let q=null,Q=null;if($?Q=$:r.st==="boss"&&p?Q=p.d>2.6?this.path("boss",n,p):null:M&&S>2.2&&!(c&&l<1.6)?Q=this.path("biter",n,M):(!(c&&l<2.4&&!(r.hold&&B))||this.pressOn>0)&&(Q=L&&!B?this.path("goal",n,L):null),this.fightT=c&&l<2.4&&L&&!B?(this.fightT??0)+e:0,this.fightT>10&&(this.pressOn=3),this.pressOn=Math.max(0,(this.pressOn??0)-e),I&&i.w===bi?q=x:U&&i.w===bi?q=U:c&&l<4?q=c:p&&p.d<6?q=p:Q&&(q=Q),q){let nt=Math.atan2(-(q.x-n.x),-(q.z-n.z)),mt=Math.atan2(Math.sin(nt-this.yaw),Math.cos(nt-this.yaw));this.yaw+=Math.max(-A0*e,Math.min(A0*e,mt))}let _t=q?Math.abs(Math.atan2(Math.sin(Math.atan2(-(q.x-n.x),-(q.z-n.z))-this.yaw),Math.cos(Math.atan2(-(q.x-n.x),-(q.z-n.z))-this.yaw))):0,Pt=q&&i.w===bi?Math.atan2((q.y??n.y)+1-(n.y+1.6),Math.max(.5,Math.hypot(q.x-n.x,q.z-n.z))):-.05;if(this.pitch=Math.max(-R0,Math.min(R0,this.pitch+(Pt-this.pitch)*Math.min(1,e*8))),o.yaw=this.yaw,o.pitch=this.pitch,Q){let nt=Q.x-n.x,mt=Q.z-n.z,Et=Math.hypot(nt,mt)||1,ot=Math.sin(this.yaw),Lt=Math.cos(this.yaw);o.f=(nt*-ot+mt*-Lt)/Et,o.s=(nt*Lt+mt*-ot)/Et,o.sprint=!c||l>6,Q.climb&&(o.jump=!0)}if(this.last&&(o.f||o.s)&&Math.hypot(n.x-this.last.x,n.z-this.last.z)<.02?this.stuckT+=e:this.stuckT=0,this.stuckT>.6&&(o.jump=!0,this.stuckT>1.5&&(o.s=Math.sin(this.time*2)>0?1:-1)),this.last={x:n.x,z:n.z},i.w===bi){let nt=_t<(A===1?.4:.1);return o.atk=(I||!!U)&&nt&&i.act===0&&(Math.floor(this.time*10)&1)===0,o}let K=c&&l<2.6?c:p&&p.d<3.6?p:null;return K&&(p&&p.winding&&p.d<4.2&&i.st>=15&&(i.act===0||i.act===2)?o.blk=!0:(d>=4||g)&&i.st>=25&&i.act===0?(o.blk=!0,this.tap=this.tap?this.tap-1:2,o.atk=this.tap>0):u>=3||this.holdHeavy>0||K===p?(this.holdHeavy=i.act===2?0:this.holdHeavy>0?this.holdHeavy-1:50,o.atk=this.holdHeavy>0):f&&i.act===0&&i.st>40?o.blk=!0:(this.tap=(this.tap+1)%8,o.atk=this.tap<3),o.aim=o.blk||o.atk),o}path(t,e,n){let i=Id(`bot:${t}`,e.x,e.y,e.z,n.x,n.y,n.z,this.time);return i?{x:i.x,y:i.y,z:i.z,climb:i.climb&&i.y>e.y+.5}:{x:n.x,y:n.y,z:n.z}}};var D0={},qu={value:0},N0=[],U0=[],no=10;function Yu(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var xn=s=>s<0?0:s>255?255:s;function Ir(s,t=.7){return xn((s>>16&255)*t)<<16|xn((s>>8&255)*t)<<8|xn((s&255)*t)}var xi=class{constructor(t,e,n){this.w=t,this.h=e,this.d=new Uint8Array(t*e*4),this.r=Yu(n||1)}set(t,e,n,i=0){if(t=Math.round(t),e=Math.round(e),e<0||e>=this.h)return;t=(t%this.w+this.w)%this.w;let r=(e*this.w+t)*4,a=i?(this.r()-.5)*2*i:0;this.d[r]=xn((n>>16&255)+a),this.d[r+1]=xn((n>>8&255)+a),this.d[r+2]=xn((n&255)+a),this.d[r+3]=255}blend(t,e,n,i){if(t=Math.round(t),e=Math.round(e),e<0||e>=this.h||i<=0)return;i=i>1?1:i,t=(t%this.w+this.w)%this.w;let r=(e*this.w+t)*4,a=1-i;this.d[r]=xn(this.d[r]*a+(n>>16&255)*i),this.d[r+1]=xn(this.d[r+1]*a+(n>>8&255)*i),this.d[r+2]=xn(this.d[r+2]*a+(n&255)*i),this.d[r+3]=255}fill(t,e=0){for(let n=0;n<this.h;n++)for(let i=0;i<this.w;i++)this.set(i,n,t,e);return this}rect(t,e,n,i,r,a=0){t=Math.round(t),e=Math.round(e);for(let o=e;o<e+i;o++)for(let c=t;c<t+n;c++)this.set(c,o,r,a);return this}disc(t,e,n,i,r=1){let a=Math.floor(t-n-1),o=Math.ceil(t+n+1),c=Math.floor(e-n-1),l=Math.ceil(e+n+1);for(let d=c;d<=l;d++)for(let u=a;u<=o;u++){let h=Math.hypot(u-t,d-e);if(h<=n+.5){let f=h<n-.5?1:Math.max(0,n+.5-h);this.blend(u,d,i,f*r)}}return this}ell(t,e,n,i,r,a=1){let o=Math.floor(t-n-1),c=Math.ceil(t+n+1),l=Math.floor(e-i-1),d=Math.ceil(e+i+1);for(let u=l;u<=d;u++)for(let h=o;h<=c;h++){let f=Math.hypot((h-t)/n,(u-e)/i);if(f<=1.06){let p=f<.94?1:Math.max(0,(1.06-f)/.12);this.blend(h,u,r,p*a)}}return this}stroke(t,e,n,i,r,a,o=1){let c=n-t,l=i-e,d=c*c+l*l||1e-6,u=Math.floor(Math.min(t,n)-r-1),h=Math.ceil(Math.max(t,n)+r+1),f=Math.floor(Math.min(e,i)-r-1),p=Math.ceil(Math.max(e,i)+r+1);for(let x=f;x<=p;x++)for(let g=u;g<=h;g++){let m=((g-t)*c+(x-e)*l)/d;m=m<0?0:m>1?1:m;let _=Math.hypot(g-(t+m*c),x-(e+m*l));if(_<=r+.5){let v=_<r-.5?1:Math.max(0,r+.5-_);this.blend(g,x,a,v*o)}}return this}taper(t,e,n,i,r,a,o,c=1){let l=n-t,d=i-e,u=l*l+d*d||1e-6,h=Math.max(r,a),f=Math.floor(Math.min(t,n)-h-1),p=Math.ceil(Math.max(t,n)+h+1),x=Math.floor(Math.min(e,i)-h-1),g=Math.ceil(Math.max(e,i)+h+1);for(let m=x;m<=g;m++)for(let _=f;_<=p;_++){let v=((_-t)*l+(m-e)*d)/u;v=v<0?0:v>1?1:v;let M=r+(a-r)*v,S=Math.hypot(_-(t+v*l),m-(e+v*d));if(S<=M+.5){let b=S<M-.5?1:Math.max(0,M+.5-S);this.blend(_,m,o,b*c)}}return this}polyline(t,e,n,i=1){let r=1e9,a=-1e9,o=1e9,c=-1e9;for(let[l,d]of t)l<r&&(r=l),l>a&&(a=l),d<o&&(o=d),d>c&&(c=d);r=Math.floor(r-e-1),a=Math.ceil(a+e+1),o=Math.floor(o-e-1),c=Math.ceil(c+e+1);for(let l=o;l<=c;l++)for(let d=r;d<=a;d++){let u=1e9;for(let h=1;h<t.length;h++){let[f,p]=t[h-1],[x,g]=t[h],m=x-f,_=g-p,v=m*m+_*_||1e-6,M=((d-f)*m+(l-p)*_)/v;M=M<0?0:M>1?1:M;let S=Math.hypot(d-(f+M*m),l-(p+M*_));S<u&&(u=S)}if(u<=e+.5){let h=u<e-.5?1:Math.max(0,e+.5-u);this.blend(d,l,n,h*i)}}return this}mul(t,e,n){if(e<0||e>=this.h)return;t=(t%this.w+this.w)%this.w;let i=(e*this.w+t)*4;this.d[i]=xn(this.d[i]*n),this.d[i+1]=xn(this.d[i+1]*n),this.d[i+2]=xn(this.d[i+2]*n)}shade(t){for(let e=0;e<this.h;e++)for(let n=0;n<this.w;n++)this.mul(n,e,t(n/this.w,e/this.h));return this}speck(t,e,n=.8,i=.55,r=0,a=0,o=this.w,c=this.h){for(let l=0;l<t;l++)this.disc(r+this.r()*o,a+this.r()*c,n,e,i);return this}tex(){let t=this.w,e=this.h,n=new Uint8Array(t*e*4);for(let r=0;r<e;r++)n.set(this.d.subarray(r*t*4,(r+1)*t*4),(e-1-r)*t*4);let i=new Xn(n,t,e,Ye);return i.magFilter=re,i.minFilter=re,i.wrapS=ti,i.wrapT=ti,i.colorSpace=Ee,i.needsUpdate=!0,i}};function Qt(s){let t=s.basic?new ce:new Di({flatShading:!1,shininess:s.shiny??16,specular:s.shiny===0?0:3551789});return s.map&&(t.map=s.map),s.color!==void 0&&t.color.setHex(s.color),s.transparent&&(t.transparent=!0,t.opacity=s.opacity??.6,t.depthWrite=!1),s.side&&(t.side=s.side),t.onBeforeCompile=e=>{e.uniforms.uSnap=qu,e.vertexShader=`uniform float uSnap;
`+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
if(uSnap>0.0){vec4 q=gl_Position;q.xy=floor(q.xy/q.w*uSnap+0.5)/uSnap*q.w;gl_Position=q;}`)},t.customProgramCacheKey=()=>"psx"+(s.basic?"b":"p"),!s.basic&&s.track&&U0.push(t),t}var $u=(s,t=no)=>s*(.5-.5/t),h2=$u(128,no);function F0(s,t,e){let n=1-e;return xn((s>>16&255)*n+(t>>16&255)*e)<<16|xn((s>>8&255)*n+(t>>8&255)*e)<<8|xn((s&255)*n+(t&255)*e)}function C0(s,t,e,n,i,r=0,a=2){let o=[];for(let c=t;c<=e;c+=a)o.push([s+n*Math.sin((c-t)/i*Math.PI*2+r),c]);return o[o.length-1][1]<e&&o.push([s+n*Math.sin((e-t)/i*Math.PI*2+r),e]),o}function O0(s,t,e,n,i,r,a={}){let o=C0(t,e,n,i,r,a.ph||0,1.5);if(a.ketchup!==!1){let l=C0(t+(a.kx??1.8),e+(a.ky??2),n-1,i*.92,r*1.12,(a.ph||0)+1.65,1.5);s.polyline(l,(a.kr??2.3)+.9,5378315,.28),s.polyline(l,a.kr??2.3,12067352,1),s.polyline(l.map(([d,u])=>[d-.6,u-.5]),(a.kr??2.3)*.4,14898756,.75)}let c=a.mr??2.35;s.polyline(o.map(([l,d])=>[l+.7,d+.9]),c+.9,3938310,.24),s.polyline(o,c+.55,12880656,1),s.polyline(o,c-.15,15975722,1),s.polyline(o.map(([l,d])=>[l-.75,d-.65]),Math.max(.55,c*.3),16773274,.88)}function Zu(s={}){let n=new xi(128,128,s.seed||3),i=$u(128,s.segs||no),r=s.base||11883069;n.fill(r,1.5),n.shade((d,u)=>{let h=Math.min(Math.abs(d-i/128),1-Math.abs(d-i/128)),f=.84+.16*Math.cos(Math.min(1,h*2)*Math.PI*.5),p=Math.exp(-(((h-.045)/.11)**2))*Math.exp(-(((u-.32)/.34)**2)),x=.86+.14*Math.sin(Math.min(1,u)*Math.PI),g=1-.06*Math.exp(-(((u-.61)/.08)**2));return f*x*g*(1+.1*p)});for(let d=0;d<18;d++){let u=4+n.r()*8,h=2+n.r()*4;n.ell(n.r()*128,n.r()*128,u,h,d%2?Ir(r,.91):F0(r,16770244,.09),.22)}if(s.char){for(let d=0;d<10;d++){let u=10+n.r()*108,h=(i+24+n.r()*80)%128,f=8+n.r()*14;n.stroke(h-f/2,u,h+f/2,u+(n.r()-.5)*4,2.2+n.r()*1.8,2756362,.5)}for(let[d,u,h]of[[-22,36,10],[22,42,10],[-20,96,11],[20,104,10]])n.stroke(i+d-h/2,u,i+d+h/2,u+1.5,2.2,2756362,.48)}if(!s.noFace){let d=s.face||"scream",u=s.mouthRow||48,h=i,f=s.mouthW||10,p=s.mouthH||10,x=s.browCol||Ir(r,.28),g=Ir(r,.46);for(let S of[h-10,h+10])n.ell(S,u-p-10,7.5,6.5,d==="queasy"?3557908:Ir(r,.58),.24);n.ell(h,u+1,f+4,p+3,d==="queasy"?3162640:Ir(r,.62),.22);let m=s.browRow||Math.max(13,u-p-18);s.brows==="angry"?(n.taper(h-15,m-2,h-4,m+3.5,2,1.2,x),n.taper(h+15,m-2,h+4,m+3.5,2,1.2,x)):s.brows==="wild"?(n.taper(h-15,m-3.5,h-5,m+2,1.5,1,x),n.taper(h+15,m-3,h+5,m+2,1.5,1,x)):s.brows==="firm"?(n.taper(h-14,m+.5,h-4,m+1.5,1.8,1.5,x),n.taper(h+14,m+.5,h+4,m+1.5,1.8,1.5,x)):s.brows==="cocky"?(n.taper(h-14,m+1.5,h-5,m+2,1.5,1.1,x),n.taper(h+5,m+1.5,h+14,m-3,1.5,1,x)):s.brows==="boss"?(n.taper(h-15,m+.5,h-4,m+2,2.1,1.6,x),n.taper(h+15,m+.5,h+4,m+2,2.1,1.6,x)):s.brows==="worried"&&(n.taper(h-14,m+3.5,h-5,m-2,1.4,1,x),n.taper(h+14,m+3.5,h+5,m-2,1.4,1,x));let _=16051152,v=14274224,M=2623239;if(d==="snarl"){let S=f+4,b=Math.max(6.5,p-3.5);n.ell(h,u,S+1.6,b+1.6,g),n.ell(h,u,S,b,M);for(let y=-3;y<=3;y++){let w=h+y*3.4,C=y%2===0?3.4:2.4;n.taper(w,u-b+.5,w,u-b+C+1,1.25,.35,_),y!==0&&n.taper(w,u+b-.5,w,u+b-2.8,1.1,.35,v)}}else if(d==="frown"){let S=f+2.5,b=[[h-S,u+4.5],[h-S*.45,u-2.5],[h,u-4],[h+S*.45,u-2.5],[h+S,u+4.5]];n.polyline(b,5.4,g),n.polyline(b,3.8,M);for(let y of[h-S+3.5,h+S-3.5])n.taper(y,u+4.5,y+(y<h?.4:-.4),u-2.5,2.2,.55,_);n.disc(h-2.2,u+2.6,1.5,v),n.disc(h+2.2,u+2.6,1.5,v)}else if(d==="grimace"){let S=f+1.5,b=5;n.stroke(h-S+2,u,h+S-2,u,b+1.6,g),n.stroke(h-S+2,u,h+S-2,u,b,_),n.stroke(h-S+1,u,h+S-1,u,.65,4857106,.85);for(let y=-2;y<=2;y++)n.stroke(h+y*3.8,u-b+.8,h+y*3.8,u+b-.8,.45,7223848,.55)}else if(d==="smirk"){let S=[[h-f,u+3.5],[h-1,u+1.8],[h+f,u-4]];n.polyline(S,3.6,g),n.polyline(S,2.1,M),n.polyline([[h-f+2,u+2.5],[h-1,u+.9],[h+f-2,u-3.4]],1.05,_,.92),n.stroke(h+f+1,u-6.5,h+f+2.8,u-2.8,.8,g,.85)}else if(d==="boss"){let S=[[h-f-3,u+3.5],[h-2,u+.5],[h+f+2,u-1.5]];n.polyline(S,4.8,g),n.polyline(S,3.2,M);for(let b=0;b<5;b++){let y=b/4,w=h-f+1+(f*2-1)*y,C=u+1.6-y*3.1;n.ell(w,C-.6,1.45,1.25,b===3?15777330:_)}n.stroke(h-f-4.5,u+6,h-f-1.8,u+1.5,.8,g,.75)}else if(d==="queasy"){let S=f-1,b=p-1.5;n.ell(h,u,S+2,b+2,4544536),n.ell(h,u,S,b,M),n.ell(h,u+b*.25,S*.84,b*.58,9220918);for(let y=-3;y<=3;y++)n.stroke(h+y*1.9,u+b*.1,h+y*2.1+(n.r()-.5)*1.5,u+b*.7,.8,13492340,.85);for(let y=-2;y<=2;y++)n.disc(h+y*3,u-b+2.1,1.3,_)}else{n.ell(h,u,f+1.8,p+1.8,g),n.ell(h,u,f,p,M),n.ell(h,u+p*.46,f*.68,p*.4,13065320),n.ell(h,u+p*.36,f*.4,p*.16,15240854,.85);for(let S=-2;S<=2;S++){if(S===0)continue;let b=h+S*3.4,y=3+Math.abs(S)%2;n.taper(b,u-p+1.2,b,u-p+y+1.2,1.4,.95,_)}for(let S=-1;S<=1;S++)n.taper(h+S*4.2,u+p-1.4,h+S*4.2,u+p-4,1.35,.9,v)}if(s.kraut)for(let[S,b,y]of[[-4,5.5,12178526],[-1,7,13689478],[2.5,5,10798155],[5,4,13032562]])n.stroke(h+S,u+p-1,h+S+(S>0?.8:-.6),u+p+b,.9,y,.92)}s.noHead||(n.ell(i,0,15,4.2,12067352,.92),n.disc(i-10,3.5,2.2,12067352,.95),n.disc(i+9,4,2.4,12067352,.95),n.ell(i-2,0,10,3,15975722,.95),n.disc(i+2,4.5,2.1,15975722,.95),n.stroke(i-8,1,i+3,1,.7,16773274,.65));let a=s.zigTop||78,o=s.zigBot||116,c=s.zigAmp||7,l=s.zigPer||18;if(s.chili){n.ell(i,a-4,12,6.5,4857101,.92);for(let[d,u,h,f]of[[-7,-5,3.2,7220756],[0,-7,3.8,8205848],[7,-4,3.1,6235664],[-3,-2,2.6,9191452],[4,-2,2.8,7023635]])n.disc(i+d,a+u,h,f,.95);n.taper(i-6,a-2,i-6.5,a+5,1.8,1.1,5907472,.9),n.taper(i+5,a-2,i+5.5,a+4,1.7,1,6695442,.9)}return O0(n,i,a,o,c,l,{mr:s.zigR||2.3,kr:s.zigKR||2.2,ph:s.zigPh||0,ketchup:s.ketchup!==!1}),n.tex()}function k0(s={}){let t=new xi(64,64,s.seed||5),e=s.c||14197596;t.fill(e,1.5),t.shade((n,i)=>{let r=Math.exp(-(((i-.16)/.48)**2));return(.82+.18*Math.sin(Math.min(1,i)*Math.PI))*(.88+.2*r)});for(let n=0;n<16;n++)t.ell(t.r()*64,t.r()*64,4+t.r()*6,2+t.r()*4,n%2?Ir(e,.9):F0(e,16773328,.16),.22);for(let n=0;n<14;n++){let i=t.r()*64,r=t.r()*42;t.ell(i,r,1.3,.7,16049080,.6)}if(s.burnt)for(let n=0;n<8;n++){let i=t.r()*64,r=t.r()*64;t.ell(i,r,5+t.r()*5,3+t.r()*3,4860440,.38)}if(s.crack)for(let[n,i,r,a]of[[12,6,18,28],[44,18,38,44],[26,38,31,58]]){let o=(n+r)/2+(t.r()-.5)*6,c=(i+a)/2;t.polyline([[n,i],[o,c],[r,a]],2.2,9220918,.72),t.polyline([[n,i],[o,c],[r,a]],1,4663314,.92)}return t.tex()}function Lr(s,t=2,e,n){let i=new xi(32,32,n||9);if(i.fill(s,t*.3),i.shade((r,a)=>.9+.12*Math.sin(a*Math.PI)),e)for(let r=0;r<10;r++)i.ell(i.r()*32,i.r()*32,2+i.r()*2.5,1+i.r()*1.5,e,.22);return i.tex()}function P0(s){let t=new xi(32,16,11);if(t.fill(16184300,0),t.shade((e,n)=>n<.3?.76+.24*(n/.3):n>.8?.92-.1*((n-.8)/.2):1),s){let e=[[[0,4],[4,6],[7,5]],[[0,10],[3,9],[6,11]],[[31,4],[27,6],[24,5]],[[31,11],[28,9],[25,10]]];for(let n of e)t.polyline(n,.45,12067872,.78)}return t.tex()}function kv(){let s=new xi(32,32,13);s.fill(8948882,1.5),s.shade((t,e)=>.78+.3*Math.exp(-(((e-.32)/.24)**2))+.12*Math.exp(-(((t-.5)/.25)**2)));for(let t=2;t<32;t+=4)s.stroke(0,t,31,t,.4,t%8?10462378:7238264,.28);for(let[t,e,n]of[[4,28,6],[26,26,5],[29,4,4],[2,3,4]])s.disc(t,e,n,9062950,.34);s.stroke(0,15.5,31,15.5,.5,4737872,.5);for(let t of[4,16,28])for(let e of[4,28])s.disc(t+.6,e+.6,1.2,2237480,.55),s.disc(t,e,1.1,14212320,.95);return s.tex()}function Bv(){let s=new xi(16,32,15);s.fill(12554592,1.5),s.shade((t,e)=>.88+.16*Math.sin(t*Math.PI*2));for(let t=1;t<16;t+=3.5)s.polyline([[t,0],[t+.6,10],[t-.3,22],[t+.4,31]],.55,9199156,.55);return s.tex()}function I0(){let s=new xi(32,32,17);s.fill(3808098,1),s.shade((t,e)=>.86+.18*Math.sin(e*Math.PI));for(let t=2;t<32;t+=6)s.stroke(t-1,0,t-1,31,.45,2034744,.65),s.stroke(t,0,t,31,.5,15056460,.95);return s.tex()}function zv(){let t=new xi(128,128,19),e=$u(128,6);t.fill(13799221,2),t.shade((n,i)=>{let r=Math.min(Math.abs(n-e/128),1-Math.abs(n-e/128));return(.82+.22*Math.exp(-((r/.24)**2)))*(.86+.16*Math.sin(i*Math.PI))});for(let n=0;n<36;n++)t.disc(t.r()*128,t.r()*128,1.2+t.r()*1.8,n%2?11102496:15711326,.26);return O0(t,e,12,116,9.5,32,{mr:3.2,kr:3,kx:2.4,ky:2.5}),t.tex()}function Hv(){return Lr(6265990,4,4157278,21)}var Ps=new P(0,1,0),it=(s,t,e)=>new P(s,t,e);function is(s,t,e=12,n=no,i){let r=Math.min(.5,t*1.1/s),a;if(e<=3)a=[0,.5,1],n=Math.min(n,3);else if(e<=4)a=[0,r,1-r,1],n=Math.min(n,6);else if(e<=6)a=[0,r*.45,r,1-r,1-r*.45,1],n=Math.min(n,6);else{if(a=[0,r*.5,r],i)for(let u=1;u<=3;u++)a.push(r+(1-2*r)*u/4);a.push(1-r,1-r*.75,1-r*.48,1-r*.22,1)}let o=a.map((u,h)=>{let f=1;u<r?f=Math.sqrt(Math.max(0,1-((r-u)/r)**2)):u>1-r&&(f=Math.sqrt(Math.max(0,1-((u-1+r)/r)**2)));let p=t*f*(i?i(u):1);return(h===0||h===a.length-1)&&(p=1e-4),new vt(p,u*s-s/2)}),c=new Ms(o,n,Math.PI+Math.PI/n,Math.PI*2),l=c.attributes.position,d=c.attributes.uv;if(d)for(let u=0;u<l.count;u++)d.setY(u,(l.getY(u)+s/2)/s);return c}var Xu={};function Gv(s,t,e){let n=[s,t,e].join();if(!Xu[n]){let i=new Vt(t,s,1,e=s<.02?3:Math.min(e,5),1,!0);e===4&&i.rotateY(Math.PI/4),Xu[n]=i}return Xu[n]}function B0(s,t,e,n,i,r=.6){let a=e.clone().sub(t),o=a.clone().normalize(),c=t.clone().addScaledVector(o,-n*r),l=e.clone().addScaledVector(o,i*r);return s.position.copy(c).add(l).multiplyScalar(.5),s.quaternion.setFromUnitVectors(Ps,o),s.scale.set(1,c.distanceTo(l),1),s}function be(s,t,e,n,i,r,a=4,o=.6){let c=new ct(Gv(+n.toFixed(4),+i.toFixed(4),a),r);return B0(c,t,e,n,i,o),s.add(c),c}function ss(s,t,e,n,i=8,r=6){let a=new ct(new ln(e,Math.max(4,Math.round(i*.7)),Math.max(2,r>>1)),n);return a.position.copy(t),s.add(a),a}function tn(s,t,e,n,i,r){let a=new ct(new $t(e,n,i),r);return a.position.copy(t),s.add(a),a}function Sn(s,t,e,n,i,r,a=4){let o=new ct(new Je(n,i,Math.min(a,4)-1||3,1,!0),r);return o.quaternion.setFromUnitVectors(Ps,e.clone().normalize()),o.position.copy(t).addScaledVector(e.clone().normalize(),i/2),s.add(o),o}function L0(s,t,e,n,i,r=.08,a=.025){for(let o of n){let c=it(...o).normalize();Sn(s,t.clone().addScaledVector(c,e*.85),c,a,r,i)}}function Vv(s,t,e,n,i={}){let r=i.s||1,a=e.clone().normalize(),o=(i.curlDir||it(0,0,1)).clone(),c=new P().crossVectors(a,o);c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize();let l=new P().crossVectors(c,a).normalize(),d=t.clone().addScaledVector(a,.065*r);if(i.fist)return be(s,t,d.clone().addScaledVector(a,.02*r),.055*r,.055*r,n),d;be(s,t,d,.042*r,.038*r,n);for(let h of[-.7,.7]){let f=d.clone().addScaledVector(c,h*.032*r),p=f.clone().addScaledVector(a,.07*r).addScaledVector(l,(i.curl??.035)*r);be(s,f,p,.017*r,.012*r,n)}let u=t.clone().addScaledVector(a,.03*r).addScaledVector(c,-.045*r*(i.side||1));return be(s,u,u.clone().addScaledVector(a,.045*r).addScaledVector(c,-.02*r*(i.side||1)).addScaledVector(l,.02*r),.016*r,.012*r,n),d}var Ic=null;function Is(){return Ic||(Ic={skin:Qt({map:Lr(14256758,12,12085594,23)}),bun:Qt({map:k0()}),eye:Qt({map:P0(!1)}),eyeBS:Qt({map:P0(!0)}),pupil:Qt({color:1315860}),black:Qt({color:1908e3}),white:Qt({color:15855592,side:Ce}),metal:Qt({map:kv(),shiny:30}),wood:Qt({map:Bv()}),pin:Qt({map:I0()}),pinD:Qt({map:I0(),side:Ce}),shoe:Qt({color:1971988,shiny:60}),link:Qt({map:Lr(11883069,10,9058860,29)}),rope:Qt({map:Lr(13214826,16,9399356,31)}),green:Qt({map:Hv()}),chili:Qt({color:6039058}),ketchup:Qt({color:12854808})},Ic)}var Wv={e:[.13,-.26,.04],w:[.04,-.24,.11],hand:{}};function Ls(s={}){let t=Is(),e=new se,n={},i=s.h||1.25,r=s.r||.24,a=s.hip??.4,o=a+i/2,c=s.skinMat||Qt({color:s.paint&&s.paint.base||13121835}),l=Qt({map:Zu(s.paint)});n.sm=l;let d=new ct(is(i,r,12,no,s.prof),l);d.position.y=o,e.add(d);let u=i*(s.bunH||.8),h=s.rb||r*1.12,f=s.bunX||.6,p=s.bunPaint?Qt({map:k0(s.bunPaint)}):t.bun,x=s.bunXc||r+h*f*.4,g=-(s.bunZ??.06);n.buns=[];for(let B of[-1,1]){let O=new ct(is(u,h,10,10),p);O.scale.set(f,1,1),O.position.set(B*x,o,g),e.add(O),n.buns.push(O)}{let B=new ct(is(u*.96,h,10,8),p);B.scale.set(x/h,1,.5),B.position.set(0,o,g-h*.45),e.add(B)}let m=x+h*f,_=a+i*(s.eyeV||.775),v=a+i*(s.collarV||.47),M=a+i*.62;n.ye=_,n.yc=v,n.ym=M,n.cy=o,n.top=a+i,n.r=r,n.outer=m,n.rb=h,n.bxc=x,n.bz=g,n.hb=u;let S=s.eyes||[{x:-.088,y:0,r:.085,l:[-.38,.12]},{x:.092,y:.012,r:.08,l:[.42,-.06]}],b=r/.24;for(let B of S){let O=it(B.x*b,_+B.y,r*.8),$=B.r*(s.eyeS||1);ss(e,O,$,s.bloodshot?t.eyeBS:t.eye,8,6);let z=it(B.l[0],B.l[1],1).normalize(),q=ss(e,O.clone().addScaledVector(z,$*.86),$*.4,t.pupil,6,4);if(q.scale.set(1,1,.45),q.lookAt(O.clone().addScaledVector(z,3)),B.lid){let Q=B.lidMat||c,_t=tn(e,O.clone().add(it(0,$*.56,$*.22)),$*1.92,$*(B.lid||.52),$*1.12,Q);_t.rotation.z=B.tilt||0}}let y=r*(s.prof?s.prof(s.collarV||.47):1)*1.04,w=new ct(new Vt(y,y*1.03,.07,8,1,!0,-1.3,2.6),t.white);w.position.y=v,e.add(w);let C=new se;for(let B of[-1,1]){let O=new ct(new Je(.055,.1,3,1,!0),t.black);O.rotation.z=B*Math.PI/2,O.position.x=B*.05,C.add(O)}tn(C,it(0,0,0),.035,.04,.04,t.black),C.scale.set(1,1,.55),C.position.set(0,v-.045,y+.01),e.add(C);let A=m-.03,I=v+(s.shY||-.02),U=s.armR||.068;for(let B of[1,-1]){let O=B>0?"L":"R",$=s.arms&&s.arms[O]||s.arm||Wv,z=$.t||1,q=$.mat||s.armMat||c,Q=it(B*A,I,s.shZ||0),_t=Q.clone().add(it(B*$.e[0],$.e[1],$.e[2])),Pt=_t.clone().add(it(B*$.w[0],$.w[1],$.w[2])),K=e.children.length;be(e,Q,_t,U*z,U*.92*z,q),un(e,K,"arm"+O),K=e.children.length,be(e,_t,Pt,U*.92*z,U*.78*z,q),n["s"+O]=Q,n["e"+O]=_t,n["w"+O]=Pt,$.cuff&&be(e,_t.clone().lerp(Pt,.82),Pt.clone().lerp(_t,-.05),U*.95,U*.95,t.white,6,0),$.hand!==!1&&(n["p"+O]=Vv(e,Pt,Pt.clone().sub(_t),s.handMat||c,{...$.hand||{},side:B,s:$.hand&&$.hand.s||s.handS||1})),un(e,K,"fore"+O)}let W=s.legR||.085,L=s.hipX||.1,X=a+.1;for(let B of[1,-1]){let O=B>0?"L":"R",$=s.legs&&s.legs[O]||{},z=it(B*L,X,0),q=$.a?z.clone().add(it(B*$.a[0],$.a[1],$.a[2])):it(B*(L+.015),.07,0),Q=$.k?z.clone().add(it(B*$.k[0],$.k[1],$.k[2])):z.clone().lerp(q,.5).add(it(B*.005,0,.035)),_t=e.children.length;be(e,z,Q,W,W*.9,s.legMat||c),un(e,_t,"thigh"+O),_t=e.children.length,be(e,Q,q,W*.9,W*.74,s.legMat||c);let Pt=new ct(new $t(W*1.75,.08,W*3),s.footMat||c);Pt.position.set(q.x,q.y-.03,q.z+W*.8),Pt.rotation.y=($.yaw||0)*B,e.add(Pt),un(e,_t,"shin"+O),n["h"+O]=z,n["k"+O]=Q,n["a"+O]=q}return e.userData.P=n,{g:e,P:n}}var Ku=["root","body","armL","foreL","armR","foreR","thighL","shinL","thighR","shinR","head","tail","prop"],z0=[-1,0,1,2,1,4,0,6,0,8,1,1,5],un=(s,t,e)=>s.children.slice(t).forEach(n=>n.userData.bone=e);function H0(s){s.updateMatrixWorld(!0);let t=[],e={},n=[it(0,0,0),it(0,0,0),it(0,0,0)],i=u=>Math.min(.996,Math.max(.004,u));(function u(h,f){if(f=h.userData.bone||f,h.isMesh){let p=h.material,x=p.transparent?"glass":p.isMeshBasicMaterial?"glow":"lit",g=e[x]||(e[x]={pos:[],uv:[],col:[],si:[],sw:[]}),m=h.geometry.index?h.geometry.toNonIndexed():h.geometry,_=m.attributes.position,v=m.attributes.uv,M=0;p.map&&(t.includes(p.map)||t.push(p.map),M=t.indexOf(p.map)+1);let S=4/128,b=120/128;for(let y=0;y<_.count;y+=3)n.forEach((w,C)=>w.fromBufferAttribute(_,y+C).applyMatrix4(h.matrixWorld)),!(n[0].distanceTo(n[1])<3e-4||n[1].distanceTo(n[2])<3e-4||n[2].distanceTo(n[0])<3e-4)&&n.forEach((w,C)=>{g.pos.push(w.x,w.y,w.z),g.col.push(p.color.r,p.color.g,p.color.b);let A=S+i(v.getX(y+C))*b,I=S+i(v.getY(y+C))*b;g.uv.push((M%4+A)/4,((M>>2)+I)/4),g.si.push(Ku.indexOf(f),0,0,0),g.sw.push(1,0,0,0)})}h.children.forEach(p=>u(p,f))})(s,"body");let r=new Uint8Array(512*512*4).fill(255);t.forEach((u,h)=>{let{data:f,width:p,height:x}=u.image,g=h+1,m=g%4*128,_=(g>>2)*128;for(let v=0;v<128;v++){let M=Math.max(0,Math.min(x-1,Math.floor((v-4)*x/120)));for(let S=0;S<128;S++){let b=Math.max(0,Math.min(p-1,Math.floor((S-4)*p/120))),y=(M*p+b)*4;r.set(f.subarray(y,y+4),((_+v)*512+m+S)*4)}}});let a=new Xn(r,512,512,Ye);a.magFilter=qe,a.minFilter=Mn,a.generateMipmaps=!0,a.colorSpace=Ee,a.needsUpdate=!0,N0.push(a);let o=Object.entries(e).map(([u,h])=>{let f=new le,p=(g,m,_)=>f.setAttribute(g,new Ot(m,_));p("position",h.pos,3),p("uv",h.uv,2),p("color",h.col,3),p("skinWeight",h.sw,4),f.setAttribute("skinIndex",new _s(h.si,4)),f.computeVertexNormals(),f.computeBoundingBox(),f.computeBoundingSphere(),f.boundingSphere.radius*=1.8;let x=Qt({map:a,side:Ce,basic:u!=="lit",transparent:u==="glass",opacity:.55,track:u==="lit",shiny:14});return x.vertexColors=!0,{geo:f,m:x}}),c=s.userData.P,l=it(0,0,0),d=[l,it(0,c.hL.y,0),c.sL,c.eL,c.sR,c.eR,c.hL,c.kL,c.hR,c.kR,c.head||l,c.tail||l,c.prop||l];return{parts:o,joints:d,quad:!!c.quad,scaleTo:s.userData.scaleTo,box:new Ke().setFromObject(s)}}var Xv=(s,t)=>{for(let e=1;e<t.length;e++)if(s<=t[e][0]){let[n,i]=t[e-1],[r,a]=t[e];return i+(a-i)*(s-n)/(r-n)}return t[t.length-1][1]},zt=(s,t)=>s.rotation.x=t,eo={frank:1.1,footlong:1.3,bruiser:2,corndog:1,lasso:1.8,wiener:1.2,dogfather:2.2,bomber:2};function G0(s,t,e,n){let[i,r,a,o,c,l,d,u,h,f,p,x,g]=s,m=n.id,_=A=>Math.sin(e*A),v=A=>Math.cos(e*A);s.forEach(A=>A.rotation.set(0,0,0)),i.position.set(0,0,0),i.scale.set(1,1,1),r.scale.set(1,1,1),x.rotation.y=_(9)*.35,m==="lasso"&&(g.rotation.y=e*(t==="attack"?14:4));let M=(A,I,U)=>{let W=_(A);return zt(d,W*I),zt(h,-W*I),zt(u,Math.max(0,-v(A))*U),zt(f,Math.max(0,v(A))*U),W},S={frank(){let A=M(5,.45,.5);zt(a,-.9+A*.15),zt(c,-.7-A*.15),zt(r,.15),r.rotation.z=A*.1},footlong(){let A=M(12,.95,1.3);zt(r,.38),zt(a,-A*1.1),zt(c,A*1.1),zt(o,-.7),zt(l,-.7),i.position.y=Math.abs(v(12))*.08},bruiser(){let A=M(3.5,.4,.7);r.rotation.set(0,A*.12,A*.16),zt(a,-A*.25),i.position.y=Math.abs(v(3.5))*.09},corndog(){M(6,.28,.4),r.rotation.set(.2,.12,0)},lasso(){let A=M(6,.5,.6);r.rotation.set(0,A*.25,A*.05),zt(a,-A*.45)},wiener(){let A=_(13);zt(a,-A*.7),zt(c,-A*.7),zt(d,A*.7),zt(h,A*.7),i.position.y=Math.max(0,v(13))*.07,zt(i,v(13)*.06)},dogfather(){let A=M(3,.35,.4);r.rotation.set(-.06,A*.2,A*.08),zt(a,-A*.5)},bomber(){let A=M(7,.3,.3);r.rotation.z=A*.24,a.rotation.z=.35+A*.15,c.rotation.z=-.35+A*.15,i.position.y=Math.abs(v(7))*.05,r.scale.setScalar(1+_(14)*.04)}},b=e%eo[m]/eo[m],y=A=>Xv(b,A),w=(A,I,U)=>b>A&&b<I?Math.sin((b-A)/(I-A)*Math.PI)*U:0,C={frank(){let A=y([[0,0],[.2,-1.9],[.35,-.2],[1,0]]),I=y([[0,0],[.35,0],[.55,-1.9],[.7,-.2],[1,0]]);zt(a,A),zt(c,I),r.rotation.y=(A-I)*.15,zt(r,y([[0,0],[.7,0],[.85,.55],[1,0]]))},footlong(){let A=y([[0,0],[.3,-.35],[.5,1],[.7,.9],[1,0]]),I=Math.max(0,A);i.position.set(0,w(.3,.7,.3),A*.7),zt(r,y([[0,0],[.3,-.25],[.5,.6],[1,0]])),zt(a,-1.6*I),zt(c,-1.6*I),zt(d,-.7*I),zt(h,.6*I)},bruiser(){let A=y([[0,0],[.5,-1.3],[.65,-1.5],[.72,1.2],[.85,1.2],[1,0]]);zt(c,A),zt(l,A*.3),zt(a,A*.5),zt(r,y([[0,0],[.6,-.35],[.72,.5],[.85,.45],[1,0]])),b>.72&&b<.85&&(i.position.y=Math.abs(_(60))*.04)},corndog(){let A=y([[0,0],[.35,-.4],[.5,1.45],[.65,1.45],[1,0]]),I=Math.max(0,A);zt(a,-.5*I),zt(o,A+.5*I),r.rotation.y=-A*.25,i.position.z=I*.2},lasso(){let A=y([[0,0],[.5,-.45],[.65,1.3],[.8,1.3],[1,0]]);zt(c,A),zt(r,A*.2),zt(a,y([[0,0],[.65,0],[.8,-.9],[1,0]]))},wiener(){let A=y([[0,0],[.25,0],[.4,1],[.55,0],[1,0]]);i.position.set(0,w(.25,.55,.55),y([[0,0],[.25,-.2],[.55,.8],[.75,.8],[1,0]])),zt(i,y([[0,0],[.25,.15],[.35,-.45],[.55,.3],[.75,0],[1,0]])),zt(a,-1.1*A),zt(c,-1.1*A),zt(d,.9*A),zt(h,.9*A),b>.55&&b<.75&&(r.rotation.z=_(35)*.15,zt(p,.3+_(35)*.2))},dogfather(){zt(c,y([[0,0],[.3,.9],[.75,.9],[1,0]])),zt(a,y([[0,0],[.3,-.4],[1,0]])),r.rotation.set(y([[0,0],[.3,.15],[.75,.15],[1,0]]),y([[0,0],[.3,-.7],[.75,.7],[1,0]]),0)},bomber(){if(b<.74){let A=y([[0,1],[.68,1.38],[.74,1.56]]);r.scale.setScalar(A),r.rotation.z=_(44)*b*.14,a.rotation.z=b*1.65,c.rotation.z=-b*1.65}else if(b<.93)i.scale.setScalar(.001);else{let A=(b-.93)/.07;i.scale.setScalar(A)}}};if(t==="walk")S[m]();else if(t==="attack")C[m]();else if(t==="death"){let A=Math.min(1,e%2.5/.8),I=A*A,U=n.box;n.quad?(i.rotation.z=I*1.57,i.position.y=I*U.max.x):(zt(i,-I*1.57),i.position.y=-I*U.min.z,zt(a,-I*1.2),zt(c,-I*1.2),zt(d,-I*.3))}else r.rotation.z=_(2)*.025}function qv(s){let t=new se,e=Ku.map(c=>{let l=new _r;return l.name=c,l});e.forEach((c,l)=>{let d=z0[l];c.position.copy(s.joints[l]),d>=0&&(c.position.sub(s.joints[d]),e[d].add(c))}),t.add(e[0]),t.updateMatrixWorld(!0);let n=new _a(e);for(let{geo:c,m:l}of s.parts){let d=new xa(c,l);t.add(d),d.bind(n,new Ft)}let i=null;if(s.id==="bomber"){i=new se,i.position.set(0,1,0),i.visible=!1,t.add(i);let c=Yu(42),l=(u,h,f,p,x,g,m)=>{let _=new ce({color:u,transparent:!0,opacity:g,depthWrite:!1}),v=new ct(new Ki(h,1),_);v.userData={dx:f,dy:p,dz:x,r:h,baseOp:g,kind:m},i.add(v)};l(16774312,.34,0,0,0,.95,"core");for(let u=0;u<6;u++){let h=u/6*Math.PI*2;l(u%2?16742930:16761398,.22+c()*.08,Math.cos(h)*.85,(c()-.3)*.6,Math.sin(h)*.85,.92,"fire")}for(let u=0;u<8;u++){let h=u/8*Math.PI*2+.3;l(u%2?8833356:6202168,.26+c()*.1,Math.cos(h)*1.35,.25+c()*.8,Math.sin(h)*1.35,.72,"cloud")}let d=new ce({color:14215298,transparent:!0,opacity:.95,depthWrite:!1});for(let u=0;u<7;u++){let h=u/7*Math.PI*2+.15,f=new ct(new $t(.055,.16,.025),d);f.userData={dx:Math.cos(h)*1.6,dy:.7+c()*.9,dz:Math.sin(h)*1.6,r:1,baseOp:.95,kind:"shred"},i.add(f)}}let r="idle",a=0,o=0;return t.userData.play=c=>{r=c,a=o},t.userData.tick=c=>{o=c;let l=c-a;if(G0(e,r,l,s),i){let d=l%eo.bomber/eo.bomber,u=r==="attack"&&d>=.73&&d<.96;if(i.visible=u,u){let h=(d-.73)/.23,f=1-(1-h)*(1-h),p=h<.5?1:1-(h-.5)*2;i.children.forEach((x,g)=>{let m=x.userData;if(m.kind==="core"){let _=h<.25?.8+h*6.5:Math.max(.001,2.4*(1-(h-.25)/.75));x.scale.setScalar(_),x.material.opacity=Math.max(0,m.baseOp*(1-h*1.25))}else m.kind==="fire"?(x.position.set(m.dx*f,m.dy*f+.2*h,m.dz*f),x.scale.setScalar(.5+f*1.45),x.material.opacity=Math.max(0,m.baseOp*(1-Math.pow(h,1.4)))):m.kind==="cloud"?(x.position.set(m.dx*f*.95,m.dy*f+.45*h,m.dz*f*.95),x.scale.setScalar(.45+f*1.75),x.material.opacity=Math.max(0,m.baseOp*p)):(x.position.set(m.dx*f,m.dy*f-h*h*.9,m.dz*f),x.rotation.set(h*6+g,h*4+g,h*5),x.material.opacity=Math.max(0,p))})}}},t.userData.scaleTo=s.scaleTo,t}function Ju(s,t){let e=t.userData.P,n=a=>Qt({color:a}),i=e.top,r=(a,o,c,l,d,u=6)=>{let h=new ct(new Vt(a,o,c,u),n(d));return h.position.y=l,t.add(h),h};if(s==="footlong"&&(r(e.r*1.06,e.r*1.06,.11,e.ye+.15,1499368,10),tn(t,it(0,e.ye+.15,-e.r*1.06),.11,.1,.07,n(1226943)),tn(t,it(-.055,e.ye+.11,-e.r*1.06-.16),.055,.02,.32,n(1499368)).rotation.set(.32,.22,0),tn(t,it(.055,e.ye+.06,-e.r*1.06-.15),.055,.02,.28,n(1499368)).rotation.set(.56,-.26,0)),s==="bruiser")for(let a of[-1,1])Sn(t,it(a*e.r*.95,i-.1,0),it(a,.8,0),.1,.5,n(15918788));if(s==="lasso"&&(r(.5,.5,.045,i-.07,1281926,8),r(.15,.21,.28,i+.08,1281926)),s==="dogfather"&&(r(.44,.44,.045,i-.07,1511967,8),r(.19,.25,.3,i+.09,1511967),r(.262,.262,.07,i-.01,15775772)),s==="bomber"){r(.028,.028,.3,i+.12,1842204,4);for(let[a,o]of[[.22,.06],[.06,.22],[.13,.13]])tn(t,it(0,i+.3,0),a,o,.05,n(a===o?16774048:16742930))}if(s==="wiener"){let a=r(.185,.185,.08,.46,14882335,8);a.position.z=.38,a.rotation.x=1.17;let o=t.children.length;Sn(t,it(0,.5,-.74),it(0,1,-.35),.06,.52,n(7025945)),un(t,o,"tail")}return t}var Lc={};function Yv(){return Ls({paint:{base:13121835,face:"scream"},eyes:[{x:-.09,y:.005,r:.088,l:[-.44,.14]},{x:.092,y:-.006,r:.078,l:[.46,-.12]}],arms:{L:{e:[.14,-.24,.06],w:[.05,-.22,.13]},R:{e:[.13,-.25,.03],w:[.05,-.24,.1]}}}).g}function $v(){let{g:s}=Ls({h:1.75,r:.19,hip:.74,legR:.068,armR:.05,hipX:.09,bunH:.82,paint:{seed:4,base:14710820,face:"snarl",brows:"wild",mouthRow:46,zigTop:80,zigBot:118,zigAmp:6},eyes:[{x:-.082,y:.004,r:.078,l:[.04,-.06],lid:.32,tilt:-.18},{x:.082,y:.004,r:.078,l:[-.04,-.06],lid:.32,tilt:.18}],arms:{L:{e:[.06,-.1,.24],w:[.06,.02,.3],hand:{curl:.02}},R:{e:[.1,-.27,-.12],w:[.02,-.26,-.06]}},legs:{L:{k:[0,-.35,.16],a:[.02,-.71,.1]},R:{k:[.01,-.36,-.06],a:[.02,-.64,-.24],yaw:0}}});return s}function Zv(){let s=Is(),{g:t,P:e}=Ls({h:1.3,r:.35,hip:.42,rb:.37,legR:.115,hipX:.15,armR:.1,handS:1.45,paint:{seed:6,base:5906454,char:1,face:"frown",brows:"angry",browCol:1771268,zigAmp:8,mouthW:12},bunPaint:{burnt:1,c:13604434,seed:7},eyes:[{x:-.09,y:-.006,r:.082,l:[.12,-.1],lid:.62,tilt:-.3},{x:.09,y:-.006,r:.082,l:[-.12,-.1],lid:.62,tilt:.3}],arms:{L:{e:[.12,-.28,.08],w:[.03,-.25,.12],hand:{fist:1}},R:{e:[.22,0,.06],w:[-.05,.3,.05],hand:{fist:1}}},legs:{L:{k:[.03,-.22,.06],a:[.05,-.45,.02]},R:{k:[.03,-.22,.02],a:[.05,-.45,-.02]}}});for(let[l,d]of[["L",1],["R",-1]]){let u=t.children.length,h=e["s"+l],f=h.clone().add(it(d*.03,.04,0)),p=new ct(new ln(.27,6,3,0,Math.PI*2,0,Math.PI/2),s.metal);p.position.copy(f),p.rotation.z=-d*.42,t.add(p),L0(t,f.clone().add(it(0,.02,0)),.2,[[d*.5,1,0],[d*1,.55,.35],[d*1,.55,-.35]],s.metal,.1,.03),un(t,u,"arm"+l),u=t.children.length;let x=e["e"+l],g=e["w"+l];be(t,x.clone().lerp(g,.18),x.clone().lerp(g,.9),.124,.112,s.metal,5,0);let m=it(d,0,.2).normalize();L0(t,x.clone().lerp(g,.54),.122,[[m.x,.3,m.z],[m.x,-.3,m.z]],s.metal,.07,.022),un(t,u,"fore"+l),u=t.children.length;let _=e["k"+l],v=e["a"+l];be(t,_.clone().lerp(v,.12),_.clone().lerp(v,.88),.142,.13,s.metal,5,0);let M=tn(t,_.clone().add(it(0,.01,.112)),.145,.115,.045,s.metal);M.rotation.x=-.12,un(t,u,"shin"+l),u=t.children.length;let S=e["h"+l];be(t,S.clone().lerp(_,.16),S.clone().lerp(_,.84),.148,.138,s.metal,5,0),un(t,u,"thigh"+l)}for(let l of e.buns){let d=new ct(new Vt(1,1,.1,10,1,!0),s.metal);d.scale.set(e.rb*.6*1.06,1,e.rb*1.06),d.position.set(l.position.x,e.cy-.18,l.position.z),t.add(d);let u=Math.sign(l.position.x);tn(t,it(l.position.x+u*e.rb*.6*1.06,e.cy-.18,l.position.z),.05,.15,.14,s.metal)}let n=e.pR,i=it(.5,.78,-.38).normalize(),r=new se;be(r,n.clone().addScaledVector(i,-.14),n.clone().addScaledVector(i,.16),.035,.04,s.wood,6,0),be(r,n.clone().addScaledVector(i,-.16),n.clone().addScaledVector(i,-.12),.05,.05,s.link,6,0);let a=new ct(is(.95,.12,6,6),Qt({map:Zu({seed:8,segs:6,base:10567468,char:1,noFace:1,noHead:1,zigTop:16,zigBot:112,zigAmp:5,zigPer:22,zigR:2.2,zigKR:2.1})})),o=n.clone().addScaledVector(i,.16+.46);a.position.copy(o),a.quaternion.setFromUnitVectors(Ps,i),r.add(a);let c=new Pe().setFromUnitVectors(Ps,i);for(let l=0;l<9;l++){let d=l*2.4,u=-.32+l*.08,h=it(Math.cos(d),0,Math.sin(d)).applyQuaternion(c),f=o.clone().addScaledVector(i,u);Sn(r,f.addScaledVector(h,.1),h,.022,.08,s.metal)}return Sn(r,o.clone().addScaledVector(i,.47),i,.035,.07,s.link,5),Sn(r,o.clone().addScaledVector(i,.6),i.clone().negate(),.06,.08,s.link,5),r.userData.bone="foreR",t.add(r),t}function Kv(){let s=Is(),{g:t,P:e}=Ls({paint:{seed:9,base:14262318,face:"grimace",brows:"firm"},eyes:[{x:-.086,y:0,r:.078,l:[-.28,.02],lid:.42,tilt:-.08},{x:.088,y:0,r:.078,l:[-.24,.02],lid:.42,tilt:.08}],arms:{R:{e:[.08,-.2,.14],w:[-.04,-.06,.18],hand:{fist:1}},L:{e:[.1,-.2,.12],w:[0,-.06,.16],hand:{fist:1}}}}),n=t.children.length,i=new ct(is(1.55,.4,6,6),Qt({map:zv()}));i.scale.set(1,1,.55),i.position.set(-.68,1.08,.26),i.rotation.y=.22,t.add(i),be(t,it(-.56,.45,.26),it(-.56,0,.26),.032,.03,s.wood,6,0),un(t,n,"foreR"),n=t.children.length;let r=e.pL,a=it(.07,1,-.03).normalize();return be(t,r.clone().addScaledVector(a,-.6),r.clone().addScaledVector(a,.9),.018,.016,s.wood,5,0),Sn(t,r.clone().addScaledVector(a,.9),a,.017,.14,s.wood,5),un(t,n,"foreL"),t}function Jv(){let s=Is(),{g:t,P:e}=Ls({paint:{seed:10,base:11026831,face:"smirk",brows:"cocky"},eyes:[{x:-.088,y:-.004,r:.076,l:[.32,.08],lid:.48,tilt:-.06},{x:.09,y:.01,r:.088,l:[.28,.02]}],arms:{R:{e:[.2,.16,.04],w:[-.03,.32,.02],hand:{fist:1}},L:{e:[.13,-.2,.12],w:[.01,-.1,.14],hand:{fist:1}}}}),n=is(.31,.064,8,6),i=Qt({map:Lr(15236511,4,12078188,41),shiny:22});function r(m,_,v){let M=new Li(_);for(let S=0;S<v;S++){let b=(S+.5)/v,y=new ct(n,i);y.position.copy(M.getPointAt(b)),y.quaternion.setFromUnitVectors(Ps,M.getTangentAt(b)),m.add(y)}}let a=e.wR,o=e.wL,c=t.children.length,l=new se;l.position.set(a.x+.62,a.y+.5,-.05),t.add(l);let d=.64,u=10;for(let m=0;m<u;m++){let _=(m+.5)/u*Math.PI*2,v=new ct(n,i);v.position.set(Math.cos(_)*d,0,Math.sin(_)*d),v.quaternion.setFromUnitVectors(Ps,it(-Math.sin(_),0,Math.cos(_))),l.add(v)}let h=it(-d,0,0);ss(l,h,.045,s.rope,6,4);let f=be(t,a,a.clone().add(it(0,.4,0)),.018,.018,s.rope,4,0);un(t,c,"foreR"),l.userData.bone="prop",e.prop=l.position.clone(),r(t,[a.clone().add(it(0,-.04,.04)),it(a.x-.02,e.cy+.02,.3),it(-.05,e.cy-.28,.42),it(.32,e.cy-.22,.36),o.clone().add(it(0,-.02,.02))],6),c=t.children.length;let p=new se;p.position.copy(o).add(it(.07,-.16,.04)),p.rotation.y=Math.PI/2,t.add(p);for(let m=0;m<4;m++){let _=m/4*Math.PI*2,v=new ct(n,i);v.position.set(Math.cos(_)*.13,Math.sin(_)*.13,0),v.quaternion.setFromUnitVectors(Ps,it(-Math.sin(_),Math.cos(_),0)),p.add(v)}let x=o.clone().add(it(.12,-.2,.05));be(t,x,it(x.x+.06,.35,x.z+.06),.016,.016,s.rope,4,0),be(t,it(x.x+.06,.35,x.z+.06),it(x.x+.02,.03,x.z+.14),.016,.014,s.rope,4,0),un(t,c,"foreL");let g=new P;return t.userData.tick=m=>{l.rotation.y=m*2.2,g.copy(h).applyEuler(l.rotation).add(l.position),B0(f,a,g,.018,.018,0)},t.userData.tick(0),t}function jv(){let s=Is(),t=new se,e=Qt({map:Lr(7025945,10,4858896,33)});for(let u of[-1,1]){let h=new ct(is(1,.2,10,10),s.bun);h.scale.set(.62,1,1),h.rotation.x=Math.PI/2,h.position.set(u*.13,.34,-.06),t.add(h)}let n=new ct(is(1.22,.115,12,8),Qt({map:Zu({seed:12,segs:8,noFace:1,noHead:1,zigTop:12,zigBot:110,zigAmp:6.5,zigPer:22,zigR:2.6,zigKR:2.4})}));n.rotation.x=-Math.PI/2,n.position.set(0,.47,-.12),t.add(n);let i=new se;i.position.set(0,.47,-.72),t.add(i),i.userData.bone="tail",Sn(i,it(0,0,0),it(0,.15,-1),.055,.08,s.link,5),Sn(i,it(0,.035,-.2),it(0,-.2,1),.07,.12,s.link,5);let r=new se;r.position.set(0,.53,.5),r.scale.setScalar(1.25),t.add(r),r.userData.bone="head";let a=new ct(new ln(.165,8,5),e);a.scale.set(1,.92,1.05),r.add(a),be(r,it(0,-.03,.08),it(0,-.06,.3),.085,.065,e,6,.3),tn(r,it(0,-.03,.33),.065,.05,.045,Qt({color:3808534,shiny:40})),be(r,it(0,-.13,.06),it(0,-.24,.26),.065,.05,e,6,.3),tn(r,it(0,-.13,.18),.09,.07,.17,Qt({color:3804172})),tn(r,it(0,-.15,.17),.07,.02,.12,Qt({color:14184570}));let o=Qt({color:15788239});for(let u of[-1,1]){for(let g=0;g<3;g++)Sn(r,it(u*.045,-.075,.13+g*.06),it(0,-1,.15),.013,.05,o,4),Sn(r,it(u*.035,-.16,.12+g*.05),it(0,1,.1),.011,.04,o,4);let h=tn(r,it(u*.16,-.04,-.02),.03,.24,.13,e);h.rotation.z=u*.35,h.rotation.x=.12,ss(r,it(u*.072,.1,.12),.062,s.eye,8,6);let f=it(-u*.38,.08,1).normalize(),p=tn(r,it(u*.068,.168,.125),.095,.026,.04,Qt({color:2822664}));p.rotation.z=-u*.38;let x=ss(r,it(u*.072,.1,.12).addScaledVector(f,.054),.025,s.pupil,6,4);x.scale.set(1,1,.45),x.lookAt(it(u*.072,.1,.12).addScaledVector(f,3))}let c=new ct(new Vt(.15,.15,.045,8,1,!0,Math.PI*.55,Math.PI*.9),s.white);c.rotation.x=Math.PI/2-.4,c.position.set(0,.43,.4),t.add(c);let l=new se;for(let u of[-1,1]){let h=new ct(new Je(.045,.085,4),s.black);h.rotation.z=u*Math.PI/2,h.position.x=u*.042,l.add(h)}tn(l,it(0,0,0),.03,.035,.035,s.black),l.scale.set(1,1,.55),l.position.set(0,.33,.46),l.rotation.x=-.4,t.add(l);for(let[u,h,f]of[[.34,.04,.06],[-.36,-.06,.02]])for(let p of[-1,1]){let x=p>0?"L":"R",g=u>0,m=t.children.length,_=it(p*.14,.34,u),v=it(p*.155,.19,u+h),M=it(p*.15,.07,u+f);be(t,_,v,.06,.055,e),un(t,m,(g?"arm":"thigh")+x),m=t.children.length,be(t,v,M,.055,.048,e),tn(t,it(M.x,.03,M.z+.035),.085,.06,.12,e),un(t,m,(g?"fore":"shin")+x)}let d={quad:1,head:it(0,.5,.42),tail:it(0,.47,-.72)};for(let[u,h]of[[1,"L"],[-1,"R"]])Object.assign(d,{["s"+h]:it(u*.14,.34,.34),["e"+h]:it(u*.155,.19,.38),["h"+h]:it(u*.14,.34,-.36),["k"+h]:it(u*.155,.19,-.42)});return t.userData.P=d,t.userData.tick=u=>{i.rotation.y=Math.sin(u*9)*.35},t}function Qv(){let s=Is(),{g:t,P:e}=Ls({h:1.3,r:.25,hip:.55,rb:.29,legR:.095,hipX:.11,bloodshot:1,legMat:s.pin,footMat:s.shoe,armMat:s.pin,armR:.065,paint:{seed:14,base:9180946,chili:1,face:"boss",brows:"boss",browCol:1770756,zigTop:80},bunPaint:{burnt:1,c:13802326,seed:15},eyes:[{x:-.088,y:0,r:.086,l:[.08,-.18],lid:.56,tilt:-.14},{x:.092,y:.004,r:.084,l:[-.08,-.18],lid:.56,tilt:.14}],arms:{R:{e:[.2,.04,.06],w:[-.03,.36,.05],hand:{fist:1},cuff:1},L:{e:[.13,-.27,.06],w:[.05,-.25,.13],cuff:1}}}),n=e.yc-.02-(e.cy-e.hb/2+.02),i=new ct(new Vt(1,1,n,8,1,!0,Math.PI/2-.55,Math.PI+1.1),s.pinD);i.scale.set(e.outer+.03,1,e.rb+.05),i.position.set(0,e.yc-.02-n/2,e.bz),t.add(i);for(let u of["L","R"])ss(t,e["s"+u],.085,s.pin,6,4).userData.bone="arm"+u;let r=new ct(new Je(.048,.07,4),Qt({color:11736094}));r.position.set((e.outer+.03)*.86+.03,e.yc-.14,e.bz+(e.rb+.05)*.52+.04),t.add(r),tn(t,r.position.clone().add(it(.04,-.035,-.01)),.06,.02,.035,Qt({color:3107626}));for(let u=0;u<5;u++){let h=(u-2)*.14,f=e.yc-.16-u%2*.045;ss(t,it(Math.sin(h)*e.r*.92,f,Math.cos(h)*e.r*.95),.028+u%2*.008,s.chili,6,4)}let a=t.children.length,o=e.pR,c=s.green;be(t,o.clone().add(it(0,-.14,0)),o.clone().add(it(0,.3,0)),.045,.055,c,6,0),be(t,o.clone().add(it(0,.3,0)),o.clone().add(it(0,.4,0)),.065,.12,c,8,0);for(let u=0;u<8;u++){let h=u/8*Math.PI*2,f=it(Math.cos(h),1.1,Math.sin(h));Sn(t,o.clone().add(it(Math.cos(h)*.11,.4,Math.sin(h)*.11)),f,.025,.07,c,4)}let l=new se;l.position.copy(o).add(it(0,.4,0)),t.add(l);let d=[[.13,.42,16734736],[.09,.32,16753956],[.045,.2,16773280]].map(([u,h,f])=>Sn(l,it(0,0,0),it(0,1,0),u,h,Qt({color:f,basic:1}),6));for(let u=0;u<4;u++){let h=Sn(l,it(Math.sin(u*2)*.08,.25+u*.07,Math.cos(u*3)*.06),it(0,1,0),.02,.04,Qt({color:16752682,basic:1}),4);h.userData.e=1}if(Yn){let u=new Yn(16747056,.9,3);u.position.set(0,.2,0),l.add(u)}return t.userData.tick=u=>{d.forEach((h,f)=>{let p=1+Math.sin(u*13+f*2)*.12;h.scale.set(1,p,1),h.rotation.y=u*(1+f)}),l.children.forEach((h,f)=>{h.userData.e&&(h.position.y=.2+(u*.8+f*.2)%1*.4,h.position.x=Math.sin(u*3+f)*.08)})},un(t,a,"foreR"),t.userData.scaleTo=4.57,t}function tM(){let s=Is(),t=p=>1+.62*Math.exp(-(((p-.36)/.22)**2)),{g:e,P:n}=Ls({h:1.2,r:.25,hip:.4,prof:t,rb:.31,bunXc:.43,legR:.09,hipX:.14,collarV:.55,eyeV:.82,paint:{seed:16,base:9282351,kraut:1,face:"queasy",brows:"worried",browCol:3029776,mouthRow:40,zigTop:66,zigBot:112,zigAmp:8,zigPer:19},bunPaint:{crack:1,seed:17},eyes:[{x:-.092,y:.012,r:.102,l:[-.28,.42]},{x:.09,y:-.008,r:.07,l:[.34,.36],lid:.36,tilt:.22}],arms:{L:{e:[.15,-.2,.05],w:[.06,-.2,.12]},R:{e:[.15,-.2,.05],w:[.06,-.2,.12]}},shY:-.06}),i=s.link;for(let p of[-1,1])ss(e,it(p*.15,n.ym+.06,n.r*.72),.1,i,7,5).scale.set(1,.9,.8);let r=[13031539,10469199,14410650].map(p=>Qt({color:p})),a=Yu(5),o=.4,c=1.2,l=new Me(.028,.13),d=new Me(.016,.06);for(let p=0;p<12;p++){let x=p%2?1:-1,g=o+.25+a()*(n.yc-o-.3),m=(g-o)/c,_=.25*t(m),v=Math.min(_*.72,.29)+a()*.03,M=Math.sqrt(Math.max(0,_*_-v*v))+.012,S=new ct(l,r[p%3]);S.position.set(x*v,g,M),S.rotation.set(a()*.6-.3,x*.3,a()*2),e.add(S)}for(let p=0;p<3;p++){let x=new ct(d,r[p%3]);x.position.set(-.04+p*.03,n.ym-.06-a()*.05,n.r*1.01),x.rotation.z=a()-.5,e.add(x)}let u=Qt({color:8833356,basic:1,transparent:1,opacity:.55}),h=Qt({color:6268474,basic:1,transparent:1,opacity:.5}),f=[];for(let[p,x,g,m]of[[-.6,.95,.05,1],[-.55,.45,.15,1.1],[.58,.52,.12,1],[.36,n.ym+.12,.3,.75],[.62,1.05,-.05,.8]]){let _=new se;_.position.set(p,x,g),_.userData.b=it(p,x,g),_.userData.s=m,e.add(_);let v=.11+a()*.07;tn(_,it(0,0,0),v,v,v,f.length%2?u:h),f.push(_)}return e.userData.tick=p=>f.forEach((x,g)=>{let m=x.userData.s*(1+Math.sin(p*2+g*1.7)*.15);x.scale.setScalar(m),x.position.y=x.userData.b.y+Math.sin(p*1.3+g)*.04,x.rotation.y=p*.4+g}),e}var to={frank:Yv,footlong:$v,bruiser:Zv,corndog:Kv,lasso:Jv,wiener:jv,dogfather:Qv,bomber:tM};function eM(s){let t=qv(Lc[s]||(Lc[s]=Object.assign(H0(Ju(s,to[s]())),{id:s})));if(t.name=s,t.userData.scaleTo){t.updateMatrixWorld(!0);let e=new Ke().setFromObject(t);t.scale.setScalar(t.userData.scaleTo/(e.max.y-e.min.y))}return t}function nM(s){let t=0;return s.traverse(e=>{if(e.isMesh){let n=e.geometry;t+=(n.index?n.index.count:n.attributes.position.count)/3}}),Math.round(t)}function iM(s){qu.value=s?110:0;for(let t of N0)t.magFilter=s?re:qe,t.minFilter=s?re:Mn,t.generateMipmaps=!s,t.needsUpdate=!0;for(let t of U0)t.flatShading=s,t.shininess=s?0:14,t.specular.setHex(s?0:3551789),t.needsUpdate=!0}function sM(s){return Lc[s]||(Lc[s]=Object.assign(H0(Ju(s,to[s]())),{id:s}))}D0.HD={proto:sM,pose:G0,NAMES:Ku,PARENT:z0,LEN:eo,src:Object.fromEntries(Object.keys(to).map(s=>[s,()=>Ju(s,to[s]())])),build:eM,tris:nM,SNAP:qu,setMode:iM,ids:Object.keys(to)};var ri=D0.HD;var q0={},Y0={value:0};function $0(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Nr=s=>s<0?0:s>255?255:s;function wt(s,t){return Nr((s>>16&255)*t)<<16|Nr((s>>8&255)*t)<<8|Nr((s&255)*t)}function rM(s,t,e){let n=i=>Math.round((s>>i&255)*(1-e)+(t>>i&255)*e);return n(16)<<16|n(8)<<8|n(0)}var aM={A:"010101111101101",B:"110101110101110",C:"011100100100011",D:"110101101101110",E:"111100110100111",F:"111100110100100",G:"011100101101011",H:"101101111101101",I:"111010010010111",K:"101110100110101",L:"100100100100111",M:"101111111101101",N:"110101101101101",O:"010101101101010",P:"110101110100100",R:"110101110101101",S:"011100010001110",T:"111010010010010",U:"101101101101111",V:"101101101101010",W:"101101111111101",Y:"101101010010010",0:"111101101101111",1:"010110010010111",2:"110001010100111",3:"110001010001110",4:"101101111001001",5:"111100110001110",6:"011100111101111",7:"111001010010010",8:"111101111101111",9:"111101111001110",$:"011110010011110",",":"000000000010100",".":"000000000000010","#":"101111101111101",":":"000010000010000","-":"000000111000000"},ju=class s{constructor(t,e,n,i,r=0,a=0,o=t,c=e,l){this.W=t,this.H=e,this.d=i||new Uint8Array(t*e*4),this.ox=r,this.oy=a,this.w=o,this.h=c,this.r=l||$0(n||1)}sub(t){return new s(this.W,this.H,0,this.d,t[0],t[1],t[2],t[3],this.r)}set(t,e,n,i=0){if(t=Math.round(t),e=Math.round(e),e<0||e>=this.h)return;t=(t%this.w+this.w)%this.w;let r=((this.oy+e)*this.W+this.ox+t)*4,a=i?(this.r()-.5)*2*i:0;this.d[r]=Nr((n>>16&255)+a),this.d[r+1]=Nr((n>>8&255)+a),this.d[r+2]=Nr((n&255)+a),this.d[r+3]=255}get(t,e){t=(Math.round(t)%this.w+this.w)%this.w,e=Math.max(0,Math.min(this.h-1,Math.round(e)));let n=((this.oy+e)*this.W+this.ox+t)*4;return this.d[n]<<16|this.d[n+1]<<8|this.d[n+2]}mul(t,e,n){this.set(t,e,wt(this.get(t,e),n))}fill(t,e=8){for(let n=0;n<this.h;n++)for(let i=0;i<this.w;i++)this.set(i,n,t,e);return this}rect(t,e,n,i,r,a=0){t=Math.round(t),e=Math.round(e);for(let o=e;o<e+i;o++)for(let c=t;c<t+n;c++)this.set(c,o,r,a);return this}shade(t,e,n,i,r){t=Math.round(t),e=Math.round(e);for(let a=e;a<e+i;a++)for(let o=t;o<t+n;o++)a>=0&&a<this.h&&this.mul(o,a,r);return this}ell(t,e,n,i,r,a=0){for(let o=Math.floor(e-i);o<=e+i;o++)for(let c=Math.floor(t-n);c<=t+n;c++){let l=(c-t)/n,d=(o-e)/i;l*l+d*d<=1&&this.set(c,o,r,a)}return this}dot(t,e,n,i){let r=n/2;return this.rect(t-r+.5,e-r+.5,n,n,i)}line(t,e,n,i,r,a){let o=Math.ceil(Math.hypot(n-t,i-e))+1;for(let c=0;c<=o;c++)this.dot(t+(n-t)*c/o,e+(i-e)*c/o,r,a);return this}speck(t,e,n=1,i=0,r=0,a=this.w,o=this.h){for(let c=0;c<t;c++)this.dot(i+this.r()*a,r+this.r()*o,n,e);return this}text(t,e,n,i){for(let r of t){let a=aM[r];if(a)for(let o=0;o<15;o++)a[o]==="1"&&this.set(e+o%3,n+(o/3|0),i);e+=4}return this}tex(){let t=this.W,e=this.H,n=new Uint8Array(t*e*4);for(let r=0;r<e;r++)n.set(this.d.subarray(r*t*4,(r+1)*t*4),(e-1-r)*t*4);let i=new Xn(n,t,e,Ye);return i.magFilter=re,i.minFilter=re,i.colorSpace=Ee,i.needsUpdate=!0,i}};function V0(s){let t=s.basic?new ce:new Di({flatShading:!0,shininess:0,specular:0});return s.map&&(t.map=s.map),s.color!==void 0&&t.color.setHex(s.color),s.transparent&&(t.transparent=!0,t.opacity=s.opacity??.6,t.depthWrite=!1),t.side=s.side??Ce,t.onBeforeCompile=e=>{e.uniforms.uSnap=Y0,e.vertexShader=`uniform float uSnap;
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
#endif`)},t.customProgramCacheKey=()=>"pc"+(s.basic?"b":"p"),t}var st={HEAD:[0,0,64,32],HAIR:[64,0,32,16],ARMU:[64,16,16,24],ARMF:[80,16,16,24],TORSO:[0,32,64,40],HAND:[64,40,16,16],SHOE:[80,40,16,16],HEM:[64,56,32,16],LEGU:[0,72,32,24],LEGF:[32,72,32,24],P1:[96,32,32,32],P2:[96,64,32,32],P12:[96,32,32,64],P3:[64,72,32,24],P4:[0,96,64,32],P5:[64,96,64,32]},Dn=(s,t,e)=>s[2]*(e?.5:.5-.5/t),k=(s,t,e)=>new P(s,t,e),d2=k(0,1,0),Ne=s=>Array.isArray(s)?k(s[0],s[1],s[2]):s;function Jt(s,t,e){return new Ft().compose(s||k(0,0,0),t||new Pe,typeof e=="number"?k(e,e,e):e||k(1,1,1))}var $e=(s,t,e)=>new Pe().setFromEuler(new on(s,t,e,"YXZ"));function rs(s,t){let e=s.clone().normalize(),n=(t||k(0,0,1)).clone(),i=new P().crossVectors(e,n);return i.lengthSq()<1e-6&&(n=k(1,0,0),i.crossVectors(e,n)),i.normalize(),n.crossVectors(i,e).normalize(),new Pe().setFromRotationMatrix(new Ft().makeBasis(i,e,n))}var Oi=class{constructor(t){this.p=new ju(128,128,t),this.parts={},this.sw=new Map,this.cur=this.part("body"),this.fxs=[],this.bone=-1}part(t,e={}){return this.parts[t]||(this.parts[t]={pos:[],uv:[],bn:[],o:e})}col(t){if(!this.sw.has(t)){let e=this.sw.size,n=[96+e%8*4,(e>>3)*4,4,4];this.p.rect(n[0],n[1],4,4,t,4),this.sw.set(t,n)}return this.sw.get(t)}R(t){return typeof t=="number"?this.col(t):t}add(t,e,n,i){let r=t.index?t.toNonIndexed():t,a=i?this.part(i):this.cur,o=r.attributes.position,c=r.attributes.uv,l=r.groups.length?r.groups:[{start:0,count:o.count,materialIndex:0}],d=k(0,0,0),u=k(0,0,0),h=k(0,0,0),f=k(0,0,0),p=k(0,0,0);for(let x of l){let g=n;!Array.isArray(g)&&typeof g=="object"&&(g=g[["px","nx","py","ny","pz","nz"][x.materialIndex]]??g.def),g=this.R(g);for(let m=x.start;m<x.start+x.count;m+=3)if(d.fromBufferAttribute(o,m).applyMatrix4(e),u.fromBufferAttribute(o,m+1).applyMatrix4(e),h.fromBufferAttribute(o,m+2).applyMatrix4(e),!(f.subVectors(u,d).cross(p.subVectors(h,d)).lengthSq()<1e-12)){a.pos.push(d.x,d.y,d.z,u.x,u.y,u.z,h.x,h.y,h.z),a.bn.push(this.bone,this.bone,this.bone);for(let _=0;_<3;_++){let v=c?c.getX(m+_):.5,M=c?c.getY(m+_):.5;a.uv.push((g[0]+.5+v*(g[2]-1))/128,1-(g[1]+.5+(1-M)*(g[3]-1))/128)}}}}seg(t,e,n,i,r,a,o={}){t=Ne(t),e=Ne(e);let c=t.clone().sub(e),l=c.length(),d=o.ext??.02,u=c.clone().normalize(),h=new Vt(n,i,l+d*2,r,1,!o.caps,o.ridge?Math.PI:Math.PI+Math.PI/r),f=t.clone().add(e).multiplyScalar(.5);this.add(h,Jt(f,rs(u,o.hint),o.sc?k(1,1,o.sc):null),a,o.part)}lathe(t,e,n,i,r={}){let a=new Ms(t.map(([o,c])=>new vt(Math.max(o,1e-5),c)),e,r.arc?r.arc[0]:r.ridge?Math.PI:Math.PI+Math.PI/e,r.arc?r.arc[1]:Math.PI*2);this.add(a,i,n,r.part)}box(t,e,n,i={}){let r=new $t(t[0],t[1],t[2]);if(i.wedge){let a=r.attributes.position;for(let o=0;o<a.count;o++)a.getY(o)>0&&a.getZ(o)>0&&a.setY(o,a.getY(o)-i.wedge)}this.add(r,n,e,i.part)}cone(t,e,n,i,r,a,o={}){let c=new Je(n,i,r,1,!!o.open,o.ridge?Math.PI:Math.PI+Math.PI/r);c.translate(0,i/2,0),this.add(c,Jt(Ne(t),rs(Ne(e),o.hint),o.sc?k(1,1,o.sc):null),a,o.part)}ball(t,e,n,i,r,a={}){let o=new ln(e,n,i);this.add(o,Jt(Ne(t),a.q,a.s),r,a.part)}tube(t,e,n,i,r,a={}){let o=new Aa(new Li(t.map(Ne)),e,n,i,!1);this.add(o,Jt(),r,a.part)}quad(t,e,n,i,r,a={}){this.add(new Me(e,n),Jt(Ne(t),r),i,a.part)}ribbon(t,e,n,i={}){let r=new Li(t.map(Ne)),a=i.segs||t.length*2,o=Ne(i.hint||[0,0,1]),c=[],l=[];for(let h=0;h<=a;h++){let f=h/a,p=r.getPointAt(f),x=r.getTangentAt(f),g=new P().crossVectors(x,o).normalize().multiplyScalar(e*(i.taper?1-f*i.taper:1)/2);c.push(p.x-g.x,p.y-g.y,p.z-g.z,p.x+g.x,p.y+g.y,p.z+g.z),l.push(0,1-f,1,1-f)}let d=[];for(let h=0;h<a;h++){let f=h*2;d.push(f,f+1,f+2,f+1,f+3,f+2)}let u=new le;u.setAttribute("position",new Ot(c,3)),u.setAttribute("uv",new Ot(l,2)),u.setIndex(d),this.add(u,Jt(),n,i.part)}done(){let t=this.p.tex(),e=new se,n=0,i=V0({map:t}),r=V0({map:t,transparent:1,opacity:.5});for(let a in this.parts){let o=this.parts[a];if(!o.pos.length)continue;let c=new le;c.setAttribute("position",new Ot(o.pos,3)),c.setAttribute("uv",new Ot(o.uv,2)),c.setAttribute("bone",new Ot(o.bn,1)),c.computeVertexNormals();let l=new ct(c,o.o.alpha?r:i);l.renderOrder=o.o.alpha?2:0,n+=o.pos.length/9,o.o.pivot&&(c.translate(-o.o.pivot.x,-o.o.pivot.y,-o.o.pivot.z),l.position.copy(o.o.pivot)),e.add(l),o.mesh=l}for(let a of this.fxs)e.add(a);return e.userData.tris=n,e.userData.atlas=this.p,e.userData.P=this.P,e}};function oM(s,t){let e=s.p.sub(st.HEAD),n=32,i=t.skin,r=t.hair,a=e.r;e.fill(i,6);for(let f=0;f<64;f++){let p=Math.min(Math.abs(f-n),64-Math.abs(f-n));if(p<12)for(let x=18;x<30;x++)e.mul(f,x,1.12+(x-18)*.01);if(p>9)for(let x=13;x<26;x++)e.mul(f,x,.95)}for(let f of[-1,1]){let p=n+f*16;e.rect(p-1,13,3,7,wt(i,.86)),e.rect(p,14,1,5,wt(i,.7)),e.set(p+f,13,wt(i,.92))}if(r!==void 0){let f=t.part??-5;for(let p=0;p<64;p++){let x=Math.min(Math.abs(p-n),64-Math.abs(p-n)),g=x<9?(t.hairline??8.5)+(p-n===f,0):x<12?9.5:x<15?t.sideburn??16:x<19?11:Math.min(25,11+(x-19)*1.1);t.bald&&(g=x<15?Math.min(g,4):g);for(let m=0;m<g;m++)e.set(p,m,r,10);a()<.5&&e.set(p,Math.floor(g),wt(r,1.1))}for(let p=0;p<40;p++){let x=a()*64,g=a()*7;e.line(x,g,x+a()*3-1.5,g+3,1,wt(r,a()<.5?.75:1.25))}}let o=t.eyeY??15,c=t.brows||"flat",l=t.browC??wt(r??3355443,.8);for(let f of[-1,1]){let p=n+f*4.5;t.shut&&t.shut===f?e.rect(p-1.5,o,4,1,wt(i,.55)):(e.rect(p-1.5,o,4,2,15920870),e.rect(p-1.5+(f<0?2:0)+(t.look||0),o,2,2,t.iris??3877406),e.set(p-1.5+(f<0?2:0)+(t.look||0),o,1118481),e.rect(p-1.5,o-1,4,1,wt(i,.45))),c==="angry"?(e.line(p-1.5*f*-1,o-2.5,p+1.5*f*-1,o-3.5,1,l),e.line(n+f*2,o-2,n+f*3,o-2.3,1,l),e.rect(n+f*7,o-4,1,1,l)):c==="raised"?(e.rect(p-1.5,o-4,4,1,l),e.set(p+f*2.5,o-3,l)):e.rect(p-1.5,o-3,4,1,l)}c==="angry"&&e.rect(n-1,o-3,2,2,wt(i,.8)),e.rect(n,o+1,1,4,wt(i,.82)),e.set(n-1,o+4,wt(i,.6)),e.set(n+1,o+4,wt(i,.6));let d=t.mouthY??21.5,u=wt(i,.6),h=5905950;if(t.mouth==="grin"?(e.rect(n-3,d-1,7,3,h),e.rect(n-2,d-1,5,1,16052452),e.set(n-4,d-2,u),e.set(n+4,d-2,u),e.rect(n-1,d+1,3,1,11553352)):t.mouth==="smile"?(e.rect(n-3,d,7,1,h),e.set(n-4,d-1,u),e.set(n+4,d-1,u),e.rect(n-2,d+1,5,1,wt(i,.85))):t.mouth==="frown"?(e.rect(n-2,d,5,1,u),e.set(n-3,d+1,u),e.set(n+3,d+1,u),e.rect(n-2,d+1.5,5,1,wt(i,.9))):(e.rect(n-2,d,5,1,u),e.rect(n-2,d+1,5,1,wt(i,.9))),t.stubble)for(let f=0;f<45;f++){let p=n-9+a()*18,x=20+a()*7;(Math.abs(p-n)>2||x>d+1)&&e.mul(p,x,.86)}if(t.wrinkles){e.rect(n-3,10,2,1,wt(i,.8)),e.rect(n+2,10,2,1,wt(i,.8));for(let f of[-1,1])e.line(n+f*2.5,o+4,n+f*3.5,d+1,1,wt(i,.8))}e.shade(n-12,o+1,1,6,.9),e.shade(n+12,o+1,1,6,.9)}function lM(s,t){let e=s.p.sub(st.HAIR),n=t.hair,i=e.r;e.fill(n,12);for(let r=0;r<46;r++){let a=i()*32,o=i()*16;e.line(a,o,a+(i()-.5)*2,o+3+i()*3,1,wt(n,i()<.5?.72:1.28))}t.part!==null&&e.line(12.5,0,13.5,15,1,wt(n,.6)),e.rect(0,14,32,2,wt(n,.8))}function _e(s,t,e,n={}){let i=s.p.sub(t),r=i.r;i.fill(e,n.j??7);for(let a=0;a<t[3];a++)i.mul(t[2]*.5-.5+.5,a,.92),i.mul(0,a,.9);if(n.crease&&i.rect(Dn(t,4)-.5,0,1,t[3],wt(e,.82)),n.cuff&&i.rect(0,t[3]-n.cuff[1],t[2],n.cuff[1],n.cuff[0],5),n.top&&i.rect(0,0,t[2],n.top[1],n.top[0],6),n.stains)for(let a=0;a<n.stains;a++)i.ell(r()*t[2],r()*t[3],1+r()*1.5,1+r()*2,wt(e,.7)+656640,4);return i}function cM(s,t){let e=s.p.sub(st.HAND);e.fill(t,6);for(let n=3;n<14;n+=3)e.rect(n,0,1,7,wt(t,.82));e.rect(0,7,16,1,wt(t,.88)),e.rect(0,14,16,2,wt(t,.9))}function Ds(s,t,e={}){let n=s.p.sub(st.SHOE);if(n.fill(t,6),n.rect(0,13,16,3,e.sole??wt(t,.55)),n.rect(0,0,16,2,wt(t,1.25)),e.stripes)for(let i of[4,8])n.line(i,3,i+3,11,1,e.stripes);if(e.laces)for(let i=3;i<10;i+=2)n.rect(5,i,6,1,e.laces)}var hM={e:[.19,-.215,0],w:[.15,-.2,.045]},uM=[[0,.855],[.13,.865],[.168,.95],[.16,1.04],[.182,1.22],[.2,1.39],[.08,1.478]];function Ns(s,t){let e={},n=t.skin;s.P=e,oM(s,t.face),t.face.hair!==void 0&&t.hairCap!==!1&&lM(s,t.face),cM(s,n),s.bone=2;let i=k(0,1.648,.012);e.hc=i,s.lathe([[0,-.125],[.062,-.112],[.09,-.05],[.097,.035],[.084,.112],[0,.152]],t.headSegs||8,st.HEAD,Jt(i,null,k(1.04,1,1.08)),{ridge:1}),s.cone(i.clone().add(k(0,-.008,.095)),k(0,-.45,1),.015,.03,3,s.col(wt(n,.84)),{open:1,ridge:1}),t.face.hair!==void 0&&t.hairCap!==!1&&s.lathe(t.hairPts||[[0,.163],[.07,.15],[.1,.098],[.103,.035]],t.hairSegs||8,st.HAIR,Jt(i.clone().add(k(0,0,-.006)),$e(t.hairTilt??-.34,0,0),k(1,1,1.14)),{ridge:1}),s.seg(k(0,1.56,-.008),k(0,1.43,0),.05,.055,4,s.col(wt(n,.9)),{ext:0}),s.bone=1;let r=t.torsoPts||uM,a=t.torsoSegs||6;e.ts=a,s.lathe(r,a,st.TORSO,Jt(k(0,0,0),null,k(t.torsoW||1,1,t.torsoZ||.62))),t.hem&&s.lathe(t.hemPts||[[.19,.8],[.172,.99]],a,st.HEM,Jt(k(0,0,-.005),null,k(t.torsoW||1,1,.68)),{arc:t.hemArc});let o=t.pose||{};for(let c of[1,-1]){let l=c>0?"L":"R",d=o.arms&&o.arms[l]||hM,u=k(c*.19*(t.torsoW||1),1.418,0),h=u.clone().add(k(c*d.e[0],d.e[1],d.e[2])),f=h.clone().add(k(c*d.w[0],d.w[1],d.w[2])),p=c>0?3:5;s.bone=p,s.seg(u,h,.058,.05,4,st.ARMU,{ext:.025}),s.bone=p+1,s.seg(h,f,.05,.042,4,st.ARMF,{ext:.02});let x=(d.hd?Ne(d.hd).multiply(k(c,1,1)):f.clone().sub(h)).normalize(),g=d.hand||{},m=g.hint?k(c*g.hint[0],g.hint[1],g.hint[2]):k(0,0,1),_=f.clone().addScaledVector(x,g.fist?.05:.075);if(d.hand!==!1)if(g.fist)s.box([.075,.09,.085],st.HAND,Jt(_,rs(x,m)));else if(g.fingers){let v=rs(x,m),M=f.clone().addScaledVector(x,.045);s.box([.03,.08,.085],st.HAND,Jt(M,v));let S=k(0,0,1).applyQuaternion(v),b=k(1,0,0).applyQuaternion(v);for(let w=0;w<4;w++){let C=M.clone().addScaledVector(x,.035).addScaledVector(S,(w-1.5)*.021);s.seg(C,C.clone().addScaledVector(x,.065-Math.abs(w-1.3)*.01).addScaledVector(b,g.curl||0),.0095,.008,3,s.col(n),{ext:.004})}let y=M.clone().addScaledVector(S,.045*(g.thumb||1)*c);s.seg(y,y.clone().addScaledVector(x,.04).addScaledVector(S,.025*(g.thumb||1)*c),.011,.009,3,s.col(n),{ext:.005})}else s.box([.032,.16,.085],st.HAND,Jt(_,rs(x,m)));e["s"+l]=u,e["e"+l]=h,e["w"+l]=f,e["p"+l]=_,e["d"+l]=x}for(let c of[1,-1]){let l=c>0?"L":"R",d=o.legs&&o.legs[l]||{},u=k(c*.092,.93,0),h=u.clone().add(d.k?k(c*d.k[0],d.k[1],d.k[2]):k(c*.012,-.425,.02)),f=u.clone().add(d.a?k(c*d.a[0],d.a[1],d.a[2]):k(c*.02,-.84,-.012)),p=c>0?7:9;s.bone=p,s.seg(u,h,t.thighR||.088,t.kneeR||.07,4,st.LEGU,{ext:.02}),s.bone=p+1,s.seg(h,f,t.kneeR||.068,.052,4,st.LEGF,{ext:.015});let x=(d.yaw??.12)*c,g=t.foot||{};s.box([.1,.085,.255],c<0&&g.R||g.all||{def:st.SHOE,py:s.col(t.shoeTop??wt(t.shoe??2105376,1.1))},Jt(f.clone().add(k(Math.sin(x)*.06,-.04,Math.cos(x)*.06)),$e(0,x,0)),{wedge:.035}),e["h"+l]=u,e["k"+l]=h,e["a"+l]=f}return s.bone=-1,e}function Nc(s,t){let e=st.TORSO,n=s.p.sub(e),i=Dn(e,t.segs||6),r=t.jacket,a=t.shirt??15658214;n.fill(r,7);for(let l=0;l<40;l++)n.mul(i+16,l,.9),n.mul(i-16,l,.9),n.mul(i+32,l,.94);let o=t.vBot??21;for(let l=0;l<o;l++){let d=Math.max(1,(t.vw??7)*(1-l/(o+1.5))+1);n.rect(i-d,l,d*2+1,1,a,4),n.set(i-d-1,l,wt(r,.55)),n.set(i+d+1,l,wt(r,.55)),n.set(i-d-2,l,wt(r,1.35)),n.set(i+d+2,l,wt(r,1.35))}if(n.rect(i-9,0,19,2,a,3),n.rect(i+14,0,36,2,wt(r,.85)),t.tie==="long"){n.rect(i-1,1,3,2,t.tieC);for(let l=3;l<o+1;l++)n.rect(i-1+(t.tieSkew&&l>8?1:0),l,3,1,t.tieC,5);n.rect(i,o+1,1,1,t.tieC)}if(t.tie==="undone"&&(n.rect(i-3,1,7,1,a),n.line(i-2,1,i-3,9,1,t.tieC),n.line(i+2,1,i+3,8,1,t.tieC)),t.shirtBtn)for(let l=4;l<o;l+=4)n.set(i,l,wt(a,.75));t.collarOpen&&(n.rect(i-2,1,5,3,t.skin),n.set(i,4,t.skin));let c=t.pants??r;if(n.rect(i,o,1,40-o,wt(r,.6)),t.buttons)for(let l of t.buttons)n.rect(i+1,l,1,1,wt(r,.45));if(t.open){for(let l=o;l<27;l++)n.rect(i-2,l,5,1,(t.untucked,a));t.belt&&n.rect(i-2,24,5,2,t.belt)}else t.belt&&n.rect(i-3,23,7,1,wt(r,.7));if(n.rect(0,33,64,7,c,5),n.rect(i-1,34,3,6,wt(c,.75)),t.pocketSq&&n.rect(i+8,9,3,1,16053490),t.badge&&(n.rect(i+7,8,4,2,15790314),n.set(i+8,8,3355443)),t.stains)for(let l=0;l<t.stains;l++){let d=n.r()*64,u=n.r()*33;n.ell(d,u,1+n.r()*1.5,1+n.r()*2,rM(n.get(d,u),5913116,.4),3)}for(let l=0;l<64;l++)n.mul(l,32,.8);return i}function Dc(s,t,e,n,i={}){let r=s.p.sub(t),a=5,o=Dn(t,a);r.fill(2059050,10);for(let u=0;u<32;u++)Math.min(Math.abs(u-o),32-Math.abs(u-o))<4&&r.rect(u,10,1,22,wt(3050042,1.15),6);r.rect(0,0,32,13,13215034,12),r.rect(0,12,32,1,9071132),r.rect(o-5,17,11,9,15326384,6),r.rect(o-5,17,11,1,13215034),r.rect(o-4,20,9,1,6969914),r.rect(o-3,22,7,1,10107434),r.rect(o-2,24,5,1,6969914);let c=.36,l=rs(Ne(n)),d=Ne(e).clone().addScaledVector(Ne(n).normalize(),-c*.78);return s.lathe([[0,0],[.043,.004],[.045,.19],[.019,.27],[.02,.34],[0,.345]],a,t,Jt(d,l),{part:i.part}),d.clone().addScaledVector(Ne(n).normalize(),.345)}function W0(s,t,e,n,i={}){let r=s.p.sub(t),a=5,o=Dn(t,a);r.fill(6961170,10);for(let c=0;c<32;c++)Math.min(Math.abs(c-o),32-Math.abs(c-o))<3&&r.rect(c,8,1,24,10115618,6);r.rect(0,0,32,4,14209728),r.rect(o-5,17,11,10,15259296,6),r.rect(o-3,19,7,2,11024932),r.rect(o-4,23,9,1,5917226),s.lathe([[0,0],[.037,.004],[.038,.16],[.015,.23],[.016,.29],[0,.292]],a,t,Jt(Ne(e),rs(Ne(n))),{part:i.part})}function Qu(s,t,e,n={}){let i=new Ft().compose(Ne(t),e,k(1,1,1)),r=s.col(8012834),a=s.col(13214266),o=s.col(11119792),c=(l,d,u)=>k(l,d,u).applyMatrix4(i);if(s.box([.035,.13,.045],r,i.clone().multiply(Jt(k(0,.02,0),$e(.25,0,0)))),s.box([.05,.07,.06],a,i.clone().multiply(Jt(k(0,-.07,.015)))),s.seg(c(0,-.1,.025),c(0,-.3,.025),.017,.017,4,o,{ext:0}),s.box([.03,.035,.02],o,i.clone().multiply(Jt(k(0,-.04,.05)))),n.cork!==!1){let l=c(0,-.31,.025),d=l.clone().add(k(0,-.16,.01));s.ribbon([l,l.clone().add(k(0,-.08,.02)),d],.006,s.col(14207136),{segs:2}),s.seg(d,d.clone().add(k(0,-.045,0)),.017,.021,4,{def:s.col(13210714)},{ext:0,caps:1})}}function Z0(s,t){s.add(new bs(.028,0),Jt(Ne(t),$e(.4,.3,0),k(1,.8,.8)),s.col(12066874)),s.add(new Je(.018,.04,3,1,!0),Jt(Ne(t).add(k(.014,-.03,0)),$e(0,0,.6)),s.col(3107626))}function dM(s,t,e){for(let n of[-1,1])s.cone(Ne(t),k(n,0,0),.024,.05,3,s.col(e),{hint:k(0,0,1)})}var ki={};ki.groom=function(s){let t=new Oi(11),e=14852220,n=1842208,i={skin:e,hair:5189403,iris:4864554,brows:"flat",mouth:"flat",part:-4},r=s==="act",a=Ns(t,{skin:e,face:i,hem:1,shoe:1381653,pose:r?{arms:{R:{e:[.13,.05,.17],w:[.04,.25,.02],hand:{fist:1}},L:{e:[.05,-.24,.17],w:[-.02,.02,.26],hand:{fist:1}}},legs:{L:{k:[.04,-.42,.06],a:[.08,-.83,.02],yaw:.25},R:{k:[.03,-.42,-.03],a:[.05,-.83,-.1],yaw:.1}}}:null});Nc(t,{jacket:n,tie:null,pocketSq:1,buttons:[23],belt:1052688,pants:n,shirtBtn:1,vb:20}),_e(t,st.ARMU,n),_e(t,st.ARMF,n,{cuff:[15921386,3]}),_e(t,st.LEGU,n,{crease:1}),_e(t,st.LEGF,n,{crease:1});{let c=t.p.sub(st.HEM);c.fill(n,6),c.rect(Dn(st.HEM,6),0,1,16,wt(n,.5)),c.rect(0,0,32,2,1052688),c.rect(Dn(st.HEM,6)-1,0,3,2,13158604)}Ds(t,1381653,{sole:657930}),dM(t,[0,1.448,.094],921104),Z0(t,[.105,1.33,.118]);{let c=t.p.sub(st.P3);c.fill(15921126,3),c.rect(0,0,32,1,8947848),c.text("GROOM",3,2,2236962),c.rect(0,8,32,16,7829367)}t.quad(k(.1,1.283,.124),.055,.018,[64,72,23,8],$e(-.08,.38,-.12));{let c=t.p.sub(st.P4);c.fill(16184558,4);for(let l=0;l<32;l+=4)for(let d=l/4%2*3;d<64;d+=6)c.set(d,l,14473940);for(let l=0;l<64;l++)c.rect(l,30-(l%6<3?1:0),1,2,16777215);c.rect(0,0,64,2,16777215)}let o=a.hc.clone().add(k(0,.02,-.03));return t.lathe([[.065,.15],[.125,.03],[.16,-.12],[.215,-.36]],5,[0,96,64,15],Jt(o),{arc:[1.45,3.38],part:"veil"}),t.lathe([[.07,.14],[.14,0],[.19,-.17]],5,[0,112,64,16],Jt(o.clone().add(k(0,0,-.008))),{arc:[1.6,3.08],part:"veil"}),t.parts.veil.o.alpha=1,r?(Dc(t,st.P1,a.pR.clone().add(k(0,.02,0)),k(.05,1,.3)),Qu(t,a.pL.clone().add(k(0,0,0)),new Pe().setFromUnitVectors(k(0,-1,0),k(.02,.05,1).normalize()),{cork:!1})):(Dc(t,st.P1,a.pR.clone().add(k(0,.01,0)),k(-.35,.55,-.45)),Qu(t,k(.215,.88,.02),$e(0,.2,.12))),t.done()};ki.manager=function(s){let t=new Oi(12),e=14260862,n=2830914,i=s==="act",a=Ns(t,{skin:e,face:{skin:e,hair:9342602,iris:3815994,brows:"angry",mouth:"frown",wrinkles:1,part:-5,hairline:7.5,browC:6974056},hem:1,torsoW:1.08,torsoZ:.66,torsoSegs:8,shoe:1315860,thighR:.093,pose:i?{arms:{R:{e:[.1,-.2,.15],w:[-.06,.06,.2],hand:{fist:1}},L:{e:[.16,.12,.12],w:[.02,.24,.06],hd:[.05,1,.25],hand:{fingers:1,hint:[1,0,0],thumb:-1}}},legs:{L:{k:[.1,-.38,.05],a:[.17,-.81,.04],yaw:.3},R:{k:[.06,-.4,0],a:[.13,-.82,-.06],yaw:.15}}}:{arms:{R:{e:[.14,-.24,.1],w:[.02,-.18,.17],hand:{fist:1}}}}});Nc(t,{jacket:n,tie:"long",tieC:1184276,badge:1,buttons:[24],segs:8,pants:n,vb:21,vw:6});{let p=t.p.sub(st.TORSO),x=Dn(st.TORSO,8);p.line(x+21,0,x+22,6,1,2763306)}_e(t,st.ARMU,n),_e(t,st.ARMF,n,{cuff:[15658730,2]}),_e(t,st.LEGU,n,{crease:1}),_e(t,st.LEGF,n,{crease:1});{let p=t.p.sub(st.HEM);p.fill(n,6),p.rect(Dn(st.HEM,8),0,1,16,wt(n,.5))}Ds(t,1447446,{sole:657930}),t.ribbon([[0,1.43,.1],[0,1.3,.124],[0,1.13,.118]],.04,t.col(1118483),{segs:2,taper:.2});let o=a.hc.clone().add(k(.1,-.005,-.005));t.cone(o,k(1,-.2,0),.012,.02,3,t.col(14211280),{open:1}),t.tube([o.clone().add(k(-.005,-.02,-.01)),o.clone().add(k(-.02,-.09,-.04)),k(.07,1.42,-.09),k(.1,1.33,-.12)],4,.004,3,t.col(14211280));{let p=t.p.sub(st.P12);p.fill(16052970,5),p.text("VENUE",4,6,2236962),p.text("BAR",2,13,2236962),p.text("TAB",16,13,2236962);for(let x=21;x<44;x+=3)p.rect(2,x,14,1,9079434),p.rect(20,x,9,1,6974058);p.rect(2,45,27,1,3355443),p.text("19150",8,47,2236962),p.rect(2,53,28,8,13116446),p.rect(3,54,26,6,16052970),p.text("OVERDUE",2,55,13116446),p.rect(0,0,32,3,10132126)}let c=t.col(9277590),l=a.pR,d=i?k(.25,.1,1).normalize():k(-.15,0,1).normalize(),u=i?l.clone().add(k(.06,.12,.06)):l.clone().add(k(-.05,.12,.04)),h=rs(k(0,1,0),k(i?-.35:-.15,0,1)),f=new Ft().compose(u,h,k(1,1,1));t.box([.5,.74,.025],{pz:st.P12,def:c},f.clone().multiply(Jt(k(0,0,.012)))),t.box([.54,.78,.02],c,f),t.box([.16,.05,.04],t.col(12106688),f.clone().multiply(Jt(k(0,.39,.03)))),t.seg(k(-.05,.41,.03).applyMatrix4(f),k(.05,.41,.03).applyMatrix4(f),.025,.025,6,t.col(12106688),{ext:0,hint:k(0,0,1).applyQuaternion(h)});for(let p of[-.12,.12])t.seg(k(-.06,p,-.05).applyMatrix4(f),k(.06,p,-.05).applyMatrix4(f),.014,.014,4,t.col(6964262),{ext:0});return t.done()};ki.crasher=function(s){let t=new Oi(13),e=14918787,n=3356219,i=s==="act",r={skin:e,hair:5913122,iris:4861984,brows:"raised",mouth:"grin",stubble:1,part:6},a={def:st.P3,py:t.col(15000284),ny:t.col(12105392)},o=Ns(t,{skin:e,face:r,hem:1,torsoSegs:8,shoe:5911584,shoeTop:6962726,hairPts:[[0,.175],[.08,.158],[.11,.095],[.11,.028]],hairTilt:-.25,foot:{R:a},pose:i?{arms:{R:{e:[.12,.24,.04],w:[-.02,.22,-.04],hand:{fist:1}},L:{e:[.06,-.25,.13],w:[-.17,.06,.13],hand:{fist:1}}},legs:{L:{k:[.13,-.36,.1],a:[.21,-.8,.06],yaw:.4},R:{k:[.08,-.37,-.05],a:[.17,-.82,-.12],yaw:.3}}}:null});Nc(t,{jacket:n,tie:"long",tieC:2892834,tieSkew:1,open:1,belt:2759186,segs:8,pants:n,vb:20,vw:7.5,stains:9}),_e(t,st.ARMU,n,{stains:3}),_e(t,st.ARMF,n,{cuff:[15526112,2],stains:2}),_e(t,st.LEGU,n,{crease:1,stains:3}),_e(t,st.LEGF,n,{crease:1,cuff:[wt(n,1.25),5],stains:2}),t.p.sub(st.LEGF).rect(0,19,32,1,wt(n,.7));{let l=t.p.sub(st.HEM);l.fill(n,6),l.rect(Dn(st.HEM,8),0,1,16,wt(n,.5)),l.speck(10,4864554,2)}Ds(t,5911584,{sole:2759184});{let l=t.p.sub(st.P3);l.fill(15263456,5),l.rect(0,3,32,1,9079434),l.rect(0,5,32,1,12075072),l.rect(0,20,32,4,12105392),l.speck(14,11577496,2)}t.ribbon([[0,1.43,.098],[.01,1.3,.13],[.025,1.12,.128]],.038,t.col(2761248),{segs:2,taper:.25});{let l=t.p.sub(st.P4);l.fill(13781290,6);for(let d=-64;d<32;d+=6)l.line(0,d,64,d+40,1.5,15774778);l.rect(0,0,64,2,9054746)}if(i){let l=o.pR.clone().add(k(0,.05,0));t.part("flail",{pivot:l});let d=[l,l.clone().add(k(-.12,.12,0)),l.clone().add(k(-.28,.1,.05)),l.clone().add(k(-.42,.2,0)),l.clone().add(k(-.56,.12,-.05)),l.clone().add(k(-.68,.24,0))];t.ribbon(d,.055,st.P4,{segs:12,hint:[0,.3,1],taper:.4,part:"flail"}),W0(t,st.P1,o.pL.clone().add(k(-.02,-.1,0)),k(-.45,1,.35))}else{W0(t,st.P1,o.pL.clone().add(k(0,-.12,0)),k(.2,1,.15));let l=o.pR.clone().add(k(0,-.02,0));t.ribbon([l,l.clone().add(k(-.02,-.12,.03)),l.clone().add(k(.02,-.26,.01)),l.clone().add(k(-.01,-.4,.03))],.05,st.P4,{segs:8,hint:[1,0,0],taper:.4})}let c=t.done();if(i){let l=t.parts.flail.mesh;c.userData.tick=d=>{l.rotation.set(Math.sin(d*5)*.25,d*7,Math.cos(d*5)*.2)}}return c};ki.photo=function(s){let t=new Oi(14),e=14721150,n=s==="act",i=8353106,r=9865060,a=15658216,c=Ns(t,{skin:e,face:{skin:e,hair:6044192,iris:4861984,brows:"flat",mouth:"smile",part:-4,shut:n?-1:0},torsoSegs:8,shoe:7236190,shoeTop:9077878,pose:n?{arms:{R:{e:[.12,-.17,.2],w:[-.2,.2,.08],hd:[-.2,.6,.4],hand:{fist:1}},L:{e:[.14,-.16,.2],w:[-.17,.22,.06],hd:[-.3,.6,.3],hand:{fist:1}}},legs:{L:{k:[.06,-.4,.06],a:[.11,-.82,0],yaw:.3},R:{k:[.04,-.42,-.02],a:[.07,-.83,-.1],yaw:.15}}}:null});{let f=st.TORSO,p=t.p.sub(f),x=Dn(f,8);p.fill(i,9);for(let g=0;g<24;g++){let m=Math.max(1.5,4.5-g*.12);p.rect(x-m,g,m*2+1,1,a,4)}p.rect(x-8,0,17,2,a,3);for(let g of[-1,1])for(let[m,_]of[[6,5],[13,6]])p.rect(x+g*6-2.5,m,5,_,wt(i,.9)),p.rect(x+g*6-2.5,m,5,1,wt(i,.7));for(let g=0;g<40;g++)p.mul(x+16,g,.9),p.mul(x-16,g,.9);for(let g=0;g<64;g+=3)p.rect(g,23,2,1,wt(i,.75));p.rect(0,24,64,2,3024416),p.rect(x-1,24,3,2,10132122),p.rect(0,26,64,14,r,6),p.rect(x,27,1,8,wt(r,.7)),p.line(x-12,0,x+9,23,1.5,2761760),p.line(x+12,0,x-9,23,1.5,2761760),p.line(x+20,0,x+44,22,1.5,2761760),p.line(x+44,0,x+20,22,1.5,2761760)}_e(t,st.ARMU,a,{j:5}),_e(t,st.ARMF,a,{j:5,cuff:[wt(a,.9),2]});{let f=_e(t,st.LEGU,r,{crease:1});for(let p of[0,16])f.rect(p+2,7,8,9,wt(r,.9)),f.rect(p+2,7,8,2,wt(r,.75))}_e(t,st.LEGF,r,{crease:1}),Ds(t,8025190,{sole:3814960,laces:13156520});for(let f of[1,-1])t.box([.03,.12,.1],{def:t.col(wt(r,.88)),px:st.LEGU,nx:st.LEGU},Jt(c["h"+(f>0?"L":"R")].clone().lerp(c["k"+(f>0?"L":"R")],.55).add(k(f*.085,0,0))));{let f=t.p.sub(st.P1);f.fill(2763308,8),f.rect(2,2,28,10,9343126,6),f.rect(4,4,6,4,4868688),f.rect(20,4,8,2,13158600),f.ell(16,22,7,7,1118484),f.ell(16,22,4,4,3824250),f.set(14,20,14741759)}let l=(f,p)=>{let x=new Ft().compose(f,p,k(1,1,1)),g=(m,_,v)=>k(m,_,v).applyMatrix4(x);return t.box([.16,.1,.07],{def:t.col(2500138),py:t.col(10132642),pz:[96,32,32,14]},x),t.seg(g(-.015,0,.045),g(-.015,0,.13),.045,.04,6,{def:t.col(1842206)},{ext:0,caps:1,hint:k(0,1,0).applyQuaternion(p)}),t.add(new di(.036,6),Jt(g(-.015,0,.137),p),[100,44,24,20]),t.box([.03,.04,.03],t.col(2236964),x.clone().multiply(Jt(k(.03,.07,0)))),t.box([.075,.055,.06],{def:t.col(2763308),pz:t.col(16447200)},x.clone().multiply(Jt(k(.03,.115,.005)))),g(.03,.115,.04)},d;if(n){let f=c.pR.clone().lerp(c.pL,.5).add(k(0,.02,.03));d=l(f,$e(-.08,0,0))}else d=l(k(-.09,1.13,.16),$e(0,-.15,0));t.ribbon(n?[k(-.08,1.2,.1),k(-.12,1.08,.14),k(-.06,.98,.15)]:[k(.09,1.38,.12),k(-.02,1.24,.15),k(-.09,1.18,.16)],.022,t.col(1842206),{segs:3,hint:[0,0,1]});{let f=t.p.sub(st.P2);f.fill(2894894,8),f.rect(0,0,32,12,2236964),f.rect(0,12,32,1,1118481),f.rect(13,10,6,4,9079434),f.rect(4,18,24,2,9051678)}t.box([.08,.17,.2],{def:st.P2,py:t.col(2236964)},Jt(k(.23,.86,.02),$e(0,.1,.08))),t.box([.09,.04,.21],t.col(1973792),Jt(k(.235,.95,.02),$e(0,.1,.08)));let u=t.done(),h=new ct(new Me(.3,.3),new ce({map:fM(),transparent:!0,depthWrite:!1,blending:ii,color:16773824}));return h.position.copy(d).add(k(0,0,.03)),h.renderOrder=3,h.userData.fx=1,u.add(h),u.userData.tick=(f,p)=>{let x=n?f%2.2<.18?1:.25:f%3<.15?.8:0;h.visible=x>0,h.scale.setScalar(.35+x*.75),h.material.opacity=x,p&&h.quaternion.copy(p.quaternion)},u};ki.caterer=function(s){let t=new Oi(15),e=14260338,n=s==="act",i=15789800,a=Ns(t,{skin:e,face:{skin:e,hair:2760216,iris:3811870,brows:"flat",mouth:"grin",hairline:12,sideburn:17},hairCap:!1,torsoSegs:6,shoe:1973790,pose:n?{arms:{R:{e:[.13,.15,-.02],w:[-.03,.22,.05],hand:{fist:1}},L:{e:[.1,-.25,.08],w:[.02,-.02,.25],hand:{hint:[1,0,0]}}},legs:{L:{k:[.1,-.38,.04],a:[.17,-.81,.02],yaw:.3},R:{k:[.06,-.4,-.02],a:[.12,-.82,-.1],yaw:.2}}}:{arms:{R:{e:[.2,-.18,.04],w:[.15,-.13,.12],hand:{fingers:1,hint:[1,0,0],thumb:-1}}}}});{let d=st.TORSO,u=t.p.sub(d),h=Dn(d,6);u.fill(i,6);for(let f=0;f<40;f++)u.mul(h+16,f,.92),u.mul(h-16,f,.92);u.line(h-6,2,h+3,10,1,wt(i,.8)),u.line(h+3,10,h+3,26,1,wt(i,.8));for(let f of[-4.5,4.5])for(let p of[5,10,15,20])u.rect(h+f,p,2,2,10132122);u.rect(0,24,64,2,wt(i,.85)),u.rect(0,33,64,7,3355443)}_e(t,st.ARMU,i,{j:5}),_e(t,st.ARMF,i,{j:5,cuff:[wt(i,.9),3]});for(let d of[st.LEGU,st.LEGF]){let u=t.p.sub(d);for(let h=0;h<24;h++)for(let f=0;f<32;f++)u.set(f,h,((f>>1)+(h>>1))%2?3815996:14211286,8)}Ds(t,1973790,{sole:921102}),t.seg(k(0,1.49,0),k(0,1.43,0),.066,.072,6,t.col(15131870),{ext:0});{let d=t.p.sub(st.HAIR);d.fill(16052974,4);for(let u=0;u<32;u+=4)d.rect(u,0,1,12,14210768);d.rect(0,13,32,3,15131870)}let o=a.hc;t.seg(o.clone().add(k(0,.21,-.012)),o.clone().add(k(0,.06,-.01)),.1,.104,8,st.HAIR,{ext:0,hint:k(0,0,1)}),t.lathe([[0,.27],[.11,.24],[.125,.17],[.095,.13]],8,[64,0,32,10],Jt(o.clone().add(k(0,.06,-.012))));{let d=t.p.sub(st.HEM);d.fill(15921386,5),d.speck(4,14206128,1),d.rect(0,0,32,2,wt(i,.85))}t.lathe([[.215,.5],[.2,.8],[.175,1]],6,st.HEM,Jt(k(0,0,0),null,k(1.03,1,.85)),{arc:[-1.55,3.1]});{let d=t.p.sub(st.P3);d.fill(15261900,6);for(let u of[16,19])d.rect(0,u,32,1,11565136)}t.box([.012,.26,.11],{def:st.P3},Jt(k(.205,.84,.07),$e(0,-.5,.05)));{let d=t.p.sub(st.P2);d.fill(12106946,10),d.ell(16,16,13,13,13159634,8),d.speck(8,15264494,1)}let c=(d,u)=>{t.add(new Vt(.24,.22,.025,8,1,!1,Math.PI/8),Jt(d,u),{def:t.col(10133156),py:st.P2})};if(n){let d=a.pL.clone().add(k(0,.03,.08));c(d,$e(0,.3,0));{let h=t.p.sub(st.P5);h.fill(15657696,5),h.rect(0,0,64,8,13134374,10),h.speck(8,9058834,2,0,0,64,8)}for(let[h,f]of[[-.09,-.06],[.09,-.07],[0,.09]]){let p=d.clone().add(k(h,.012,f));t.lathe([[0,0],[.042,0],[.062,.045],[0,.04]],5,st.P5,Jt(p,$e(0,.3,0)))}{let h=t.p.sub(st.P1);h.fill(6978106,10);for(let f=4;f<32;f+=5)h.rect(0,f,32,1,3820062);for(let f=0;f<32;f+=6)h.rect(f,0,1,32,3820062);h.ell(16,16,5,7,14190122,10)}let u=a.pR.clone().add(k(0,.07,.02));t.ball(u,.06,5,4,st.P1,{s:k(1,1.25,1)}),t.box([.035,.05,.035],t.col(8026736),Jt(u.clone().add(k(0,.08,0)))),t.box([.012,.09,.03],t.col(9079424),Jt(u.clone().add(k(.035,.04,0)),$e(0,0,-.2)))}else c(a.pR.clone().add(k(-.06,0,.07)),$e(0,.2,.12));let l=t.done();if(n){let d=pM(a.pL.clone().add(k(0,.08,.08)));l.add(d),l.userData.tick=u=>d.userData.tick(u)}return l};ki.bestman=function(s){let t=new Oi(16),e=14852220,n=1776415,i=s==="act",a=Ns(t,{skin:e,face:{skin:e,hair:5912608,iris:4863008,brows:"raised",mouth:i?"grin":"smile",part:-3},hem:1,torsoSegs:8,shoe:1381653,pose:i?{arms:{R:{e:[.08,-.25,.15],w:[-.13,.02,.16],hand:{fist:1}},L:{e:[.06,-.22,.17],w:[-.19,.12,.08],hand:{fist:1}}},legs:{L:{k:[.08,-.4,.06],a:[.15,-.82,.03],yaw:.3},R:{k:[.06,-.41,-.03],a:[.12,-.83,-.1],yaw:.2}}}:null});Nc(t,{jacket:n,tie:"undone",tieC:789518,collarOpen:1,skin:e,pocketSq:1,buttons:[23],pants:n,segs:8,vb:20,belt:1}),_e(t,st.ARMU,n),_e(t,st.ARMF,n,{cuff:[15921386,3]}),_e(t,st.LEGU,n,{crease:1}),_e(t,st.LEGF,n,{crease:1});{let l=t.p.sub(st.HEM);l.fill(n,6),l.rect(Dn(st.HEM,8),0,1,16,wt(n,.5))}Ds(t,1381653,{sole:657930});for(let l of[-1,1])t.ribbon([[l*.03,1.455,.085],[l*.045,1.38,.11],[l*.05,1.31,.12]],.022,t.col(789518),{segs:2});Z0(t,[.1,1.34,.122]),Qu(t,k(.215,.88,.02),$e(0,.2,.12));let o;if(i){let l=a.pR.clone().lerp(a.pL,.5);o=Dc(t,st.P1,l.clone().add(k(-.03,.12,.02)),k(-.35,1,.25))}else o=Dc(t,st.P1,a.pR.clone().add(k(0,.01,0)),k(-.35,.55,-.45));let c=t.done();if(i){let l=mM(o,k(-.35,1,.25).normalize());c.add(l),c.userData.tick=d=>l.userData.tick(d)}return c};ki.dj=function(s){let t=new Oi(17),e=14721148,n=8015790,i=s==="act",r=5072259,o=Ns(t,{skin:e,face:{skin:e,hair:6044190,iris:4861984,brows:"flat",mouth:"grin",part:-3},torsoSegs:6,shoe:3815998,shoeTop:4868688,thighR:.098,kneeR:.064,pose:i?{arms:{R:{e:[.14,-.02,.2],w:[.1,.02,.25],hand:{fingers:1,curl:-.02,hint:[1,0,0]}},L:{e:[.06,-.27,.04],w:[.04,-.25,.06],hand:{fist:1}}},legs:{L:{k:[.06,-.4,.05],a:[.11,-.82,0],yaw:.3},R:{k:[.05,-.41,-.02],a:[.09,-.83,-.1],yaw:.2}}}:null});{let x=st.TORSO,g=t.p.sub(x),m=Dn(x,6);g.fill(n,8);for(let v=0;v<40;v++)g.mul(m+16,v,.88),g.mul(m-16,v,.88);g.rect(m-5,0,11,2,wt(n,.75)),g.rect(m-3,0,7,1,e);let _=14200904;g.line(m-6,8,m-3,5,1,_),g.line(m-3,5,m-2,11,1,_),g.line(m-1,7,m+2,6,1,_),g.line(m+2,6,m,11,1,_),g.line(m+3,8,m+6,6,1,_),g.line(m+5,6,m+5,12,1,_);for(let v of[-1,1])g.rect(m+v*7-1,0,2,19,3811870),g.rect(m+v*7+32-1,0,2,22,3811870);g.rect(0,22,64,1,wt(n,.7)),g.rect(0,23,64,17,r,8),g.rect(0,23,64,2,wt(r,.8)),g.rect(m,25,1,8,wt(r,.7))}_e(t,st.ARMU,e,{top:[n,12],j:5}),t.p.sub(st.ARMU).rect(0,11,16,1,wt(n,.75)),_e(t,st.ARMF,e,{j:5});{let x=_e(t,st.LEGU,r,{j:10});x.rect(0,20,32,4,wt(r,1.12)),x.speck(20,wt(r,1.2),1)}_e(t,st.LEGF,e,{cuff:[15526628,7],j:5}),Ds(t,3815998,{sole:14211280,stripes:15263968});for(let x of["L","R"])t.seg(o["s"+x].clone().lerp(o["e"+x],-.05),o["s"+x].clone().lerp(o["e"+x],.5),.074,.07,4,t.col(n),{ext:0});let c=k(0,1.43,0);t.tube([c.clone().add(k(-.1,.03,-.02)),c.clone().add(k(-.04,0,-.11)),c.clone().add(k(.04,0,-.11)),c.clone().add(k(.1,.03,-.02))],4,.014,3,t.col(3815996));for(let x of[-1,1])t.seg(c.clone().add(k(x*.1,.03,.01)),c.clone().add(k(x*.105,.03,.07)),.045,.045,5,{def:t.col(5789788)},{ext:0,caps:1,hint:k(0,1,0)});{let x=t.p.sub(st.P1);x.fill(6974576,8),x.rect(2,2,28,6,2763306),x.rect(4,3,20,4,14205040);for(let g=5;g<23;g+=2)x.rect(g,4,1,2,3815978);x.ell(10,20,7,7,2763308),x.ell(10,20,3,3,4868686);for(let[g,m]of[[22,14],[27,14],[22,20]])x.ell(g,m,1.8,1.8,1973790);x.rect(21,25,3,3,13122090),x.rect(26,25,3,3,3844170)}t.box([.2,.15,.08],{def:t.col(5921888),pz:st.P1},Jt(k(0,1.17,.17)));{let x=t.p.sub(st.P2);x.fill(3815996,8),x.rect(0,0,32,32,2763308),x.ell(16,17,12,12,1710620),x.ell(16,17,8,8,4868686),x.ell(16,17,3,3,2763306);for(let[g,m]of[[2,2],[29,2],[2,29],[29,29]])x.rect(g-1,m-1,3,3,9079438)}let l=k(-.245,.86,.03);t.box([.13,.26,.24],{nx:st.P2,def:t.col(3355446),py:t.col(2763308)},Jt(l,$e(0,-.15,0)));let d=t.col(1973792);t.tube([k(.07,1.12,.2),k(.1,1,.19),k(.13,.85,.15),k(.16,.73,.16)],5,.009,3,d),t.cone(k(.16,.73,.16),k(0,-1,0),.008,.04,3,t.col(13152352),{open:1});let u=o.pL,h=[];for(let x=0;x<=10;x++){let g=x/10*Math.PI*2*1.2;h.push(u.clone().add(k(.02+Math.sin(g)*.05,-.04-(1-Math.cos(g))*.11-x*.008,.03+Math.cos(g)*.03)))}t.tube(h,7,.009,3,d),t.cone(h[10],k(0,-1,0),.008,.04,3,t.col(13152352),{open:1});let f=t.done(),p=gM(l.clone().add(k(-.08,0,0)));return f.add(p),f.userData.tick=x=>p.userData.tick(x,i),f};var Dr=null;function fM(){if(Dr)return Dr;let s=32,t=new Uint8Array(s*s*4);for(let e=0;e<s;e++)for(let n=0;n<s;n++){let i=n-15.5,r=e-15.5,a=Math.hypot(i,r)/15.5,o=Math.max(0,1-a),c=Math.max(0,1-Math.min(Math.abs(i),Math.abs(r))/1.5)*Math.max(0,1-a*1.1),l=Math.min(1,o*o*1.2+c);t.set([255,255,255,Math.round(l*255)],(e*s+n)*4)}return Dr=new Xn(t,s,s,Ye),Dr.magFilter=re,Dr.needsUpdate=!0,Dr}function pM(s){let t=new se,e=new ce({color:16777215,transparent:!0,opacity:.45,depthWrite:!1});for(let n=0;n<9;n++){let i=new ct(new $t(.03,.03,.03),e);i.userData.k=n,t.add(i)}return t.userData.fx=1,t.userData.tick=n=>t.children.forEach((i,r)=>{let a=(n*.5+r/9)%1,o=r%3;i.position.set(s.x+[-.09,.09,0][o]+Math.sin(n*2+r)*.02,s.y+a*.35,s.z+[-.06,-.07,.09][o]),i.scale.setScalar(1+a*1.5),i.rotation.y=n+r}),t}function mM(s,t){let e=new se,n=new ce({color:16183510}),i=$0(7),r=[];for(let a=0;a<14;a++){let o=new ct(new $t(.022,.022,.022),n);r.push({b:o,o:a/14,s:k(i()-.5,i()-.5,i()-.5).multiplyScalar(.5)}),e.add(o)}return e.userData.fx=1,e.userData.tick=a=>r.forEach(o=>{let c=(a*.9+o.o)%1,l=t.clone().add(o.s).normalize();o.b.position.copy(s).addScaledVector(l,c*.45).add(k(0,-c*c*.25,0)),o.b.scale.setScalar(1.4-c)}),e}function gM(s){let t=new se,e=[];for(let n=0;n<3;n++){let i=new ce({color:13215999,transparent:!0,depthWrite:!1,side:Ce}),r=new ct(new fi(.9,1,10,1),i);r.rotation.y=-Math.PI/2,r.position.copy(s),e.push(r),t.add(r)}return t.userData.fx=1,t.userData.tick=(n,i)=>e.forEach((r,a)=>{let o=(n*.7+a/3)%1;r.visible=i!==!1,r.scale.setScalar(.08+o*.5),r.material.opacity=(1-o)*.8,r.position.x=s.x-o*.15}),t}var X0=["root","torso","head","armUL","armFL","armUR","armFR","thighL","shinL","thighR","shinR"],xM=[-1,0,1,1,3,1,5,0,7,0,9];function _M(s,t,e){let n=e.clone().sub(t),i=Math.max(0,Math.min(1,s.clone().sub(t).dot(n)/Math.max(n.lengthSq(),1e-9)));return s.distanceTo(t.clone().addScaledVector(n,i))}function yM(s){let t=s.userData.P;if(!t)return s;let e=[k(0,0,0),k(0,.93,0),k(0,1.45,0),t.sL,t.eL,t.sR,t.eR,t.hL,t.kL,t.hR,t.kR],n=[null,[k(0,.8,0),k(0,1.45,0),.2],[k(0,1.5,0),k(0,1.85,0),.12],[t.sL,t.eL,.06],[t.eL,t.pL,.06],[t.sR,t.eR,.06],[t.eR,t.pR,.06],[t.hL,t.kL,.09],[t.kL,t.aL,.07],[t.hR,t.kR,.09],[t.kR,t.aR,.07]],i=d=>{let u=1,h=1e9;for(let f=1;f<n.length;f++){let[p,x,g]=n[f],m=_M(d,p,x)-g;m<h&&(h=m,u=f)}return u},r=X0.map((d,u)=>{let h=new se;return h.name=d,h});r.forEach((d,u)=>{let h=xM[u];d.position.copy(e[u]),h>=0&&(d.position.sub(e[h]),r[h].add(d))});let a=d=>{let u=new se;return u.position.copy(e[d]).multiplyScalar(-1),r[d].add(u),u};s.userData.tick?.(0),s.updateMatrixWorld(!0);let o=[...s.children],c=k(0,0,0),l=[k(0,0,0),k(0,0,0),k(0,0,0)];for(let d of o){if(s.remove(d),!(d.isMesh&&!d.userData.fx&&d.position.lengthSq()<1e-12&&d.geometry.attributes.bone)){let m=new Ke().setFromObject(d);m.isEmpty()&&m.setFromCenterAndSize(d.position,k(0,0,0)),a(i(m.getCenter(c))).add(d);continue}let h=d.geometry,f=h.attributes.position,p=h.attributes.bone,x=["position","normal","uv"],g=new Map;for(let m=0;m<f.count;m+=3){let _=p.getX(m);_<0&&(l.forEach((v,M)=>v.fromBufferAttribute(f,m+M)),_=i(c.copy(l[0]).add(l[1]).add(l[2]).multiplyScalar(1/3))),g.has(_)||g.set(_,[]),g.get(_).push(m)}for(let[m,_]of g){let v=new le;for(let S of x){let b=h.attributes[S];if(!b)continue;let y=new Float32Array(_.length*3*b.itemSize),w=0;for(let C of _)for(let A=0;A<3;A++)for(let I=0;I<b.itemSize;I++)y[w++]=b.getComponent(C+A,I);v.setAttribute(S,new Xe(y,b.itemSize))}v.computeBoundingSphere();let M=new ct(v,d.material);M.renderOrder=d.renderOrder,a(m).add(M)}h.dispose()}return s.add(r[0]),s.userData.bones=Object.fromEntries(X0.map((d,u)=>[d,r[u]])),s}function vM(s,t,e={}){let n=ki[s](t||"act");return n.name=s,e.rig?yM(n):n}q0.PC={build:vM,SNAP:Y0,ids:Object.keys(ki)};var td=q0.PC;var so=typeof window<"u"&&matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0,io=56,MM=.2,bM=.92,Uc=class{constructor(t,{onPause:e}){this.game=t,this.el=document.getElementById("touch"),this.knob=this.el.querySelector(".stick-knob"),this.base=this.el.querySelector(".stick-base"),this.move={x:0,y:0},this.held={atk:!1,blk:!1,jump:!1,use:!1},this.stickId=null,this.lookIds=new Map,this.bindStick(this.el.querySelector('[data-touch="move"]')),this.bindLook(this.el.querySelector('[data-touch="look"]'));for(let n of this.el.querySelectorAll("[data-hold]"))this.bindHold(n,n.dataset.hold);this.tap(this.el.querySelector('[data-touch="swap"]'),()=>t.swapCount++),this.tap(this.el.querySelector('[data-touch="cheers"]'),()=>t.courageCount++),this.tap(this.el.querySelector('[data-touch="skill"]'),()=>t.idoCount++),this.tap(this.el.querySelector('[data-touch="pause"]'),e),this.el.addEventListener("contextmenu",n=>n.preventDefault())}show(){document.body.classList.add("touch-playing")}hide(){document.body.classList.remove("touch-playing"),this.release()}release(){this.move.x=this.move.y=0,this.stickId=null,this.base.classList.remove("on"),this.lookIds.clear();for(let t in this.held)this.held[t]=!1;for(let t of this.el.querySelectorAll(".down"))t.classList.remove("down")}look(t,e){let n=this.game,i=Math.PI/Math.max(window.innerWidth,1)*(n.sensitivity/.0022);n.yaw-=t*i,n.pitch=Math.max(-1.56,Math.min(1.56,n.pitch-e*i))}bindStick(t){let e=0,n=0;t.addEventListener("pointerdown",r=>{this.stickId===null&&(r.preventDefault(),t.setPointerCapture(r.pointerId),this.stickId=r.pointerId,e=r.clientX,n=r.clientY,this.base.style.transform=`translate(${e}px, ${n}px)`,this.knob.style.transform="translate(0px, 0px)",this.base.classList.add("on"))}),t.addEventListener("pointermove",r=>{if(r.pointerId!==this.stickId)return;let a=r.clientX-e,o=r.clientY-n,c=Math.hypot(a,o);c>io&&(a*=io/c,o*=io/c),this.knob.style.transform=`translate(${a}px, ${o}px)`,this.move.x=a/io,this.move.y=-o/io});let i=r=>{r.pointerId===this.stickId&&(this.stickId=null,this.move.x=this.move.y=0,this.base.classList.remove("on"))};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}dragLook(t){t.addEventListener("pointerdown",n=>this.lookIds.set(n.pointerId,{x:n.clientX,y:n.clientY})),t.addEventListener("pointermove",n=>{let i=this.lookIds.get(n.pointerId);i&&(this.look(n.clientX-i.x,n.clientY-i.y),i.x=n.clientX,i.y=n.clientY)});let e=n=>this.lookIds.delete(n.pointerId);t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}bindLook(t){t.addEventListener("pointerdown",e=>{e.preventDefault(),t.setPointerCapture(e.pointerId)}),this.dragLook(t)}bindHold(t,e){t.addEventListener("pointerdown",i=>{i.preventDefault(),t.setPointerCapture(i.pointerId),this.held[e]=!0,t.classList.add("down")});let n=()=>{this.held[e]=!1,t.classList.remove("down")};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),(e==="atk"||e==="blk")&&this.dragLook(t)}tap(t,e){t.addEventListener("pointerdown",i=>{i.preventDefault(),t.classList.add("down"),e()});let n=()=>t.classList.remove("down");t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}moveInput(){let{x:t,y:e}=this.move,n=Math.hypot(t,e);return n<MM?{f:0,s:0,sprint:!1}:{f:e/n,s:t/n,sprint:n>bM&&e>.5*n}}};var K0=Math.PI/2-.01,ro=1,Os=1183526,J0=[[Os,6,85],[Os,6,85],[Os,6,85],[857110,5,48],[1120821,14,190],[1315898,12,150]],rd=[723484,5,55],Fc={on:.8,out:2.2},SM=new Ct(rd[0]),Oc={on:1,out:1.7},wM=[1,1,1,.3,1,1],ed=[3810392,3810392,3810392,1054746,1977434,2892898],EM=1314854,j0=.075,nd=256,Q0=11,kc=600,tm=["#f4efe4","#f2c6cf","#d9b547","#7ad1e8","#d94a7a"],TM={0:{id:"frank"},1:{id:"footlong"},2:{id:"bruiser"},3:{id:"corndog"},4:{id:"lasso"},5:{id:"wiener"},6:{id:"bomber"},9:{id:"dogfather",height:3.8}},AM=40,RM=2.2,_i=15,ge={STEP:1.15,STEP_K:.075,BOB_Y:.03,BOB_X:.02,BOB_PITCH:.005,LAND_K:90,LAND_IMPULSE:.22,LAND_MAX:2.2,LAND_MIN:3,SPRINT_FOV:7,ROLL:.025,KICK_K:170,KICK_ZETA:.75,SHAKE_PITCH:.022,SHAKE_YAW:.018,SHAKE_ROLL:.03,SHAKE_Y:.03,CALM:.35},CM={floorboards:"wood",deck:"wood",track:"metal",roof:"hard"},PM=new Set(["floorboards","shopfloor"]),Fs={MAX_HZ:3,MAX_STRIDE:3,MAX_THIGH:.9,STILL:.3,MOVE:.5,HOLD:.35},IM={wiener:{MAX_HZ:4,MAX_THIGH:1.05}},em={frank:.55,footlong:.5,bruiser:.72,corndog:.5},nm=.93,id=14,yi=new P,wn=new Ft,Bc=new Ft,ao=new Pe,Ur=new on,as=new P(1,1,1),Us=new Ct,im=new P,sd=new P,sm=Array.from({length:13},()=>new Ft);function LM(s,t){switch(s){case zr:case po:case Gi:return"walk";case us:case uh:case hh:return"attack";case mo:return t==="attack"?"attack":"idle";default:return"idle"}}function DM(s,t){let e=ri.NAMES.map(()=>new Re),n=1/240,i=null,r=0,a=0,o=0;for(let d=0;d<=4/n;d++){ri.pose(e,"walk",d*n,s);let u=e[6].rotation.x;o=Math.max(o,Math.abs(u)),i!==null&&(r+=Math.abs(u-i)/n,a++),i=u}let c=r/a,l={...Fs,...IM[s.id]};return{speed:s.joints[6].y*t*c,hz:c/(4*(o||1)),thigh:o,maxHz:l.MAX_HZ,maxThigh:l.MAX_THIGH}}function NM(s){let t=s.attributes.skinIndex,e=new Map,n=["position","normal","uv","color"].filter(r=>s.attributes[r]),i=new Map;for(let r=0;r<t.count;r+=3){let a=t.getX(r);i.has(a)||i.set(a,[]),i.get(a).push(r)}for(let[r,a]of i){let o=new le;for(let c of n){let l=s.attributes[c],d=new Float32Array(a.length*3*l.itemSize),u=0;for(let h of a)for(let f=0;f<3;f++)for(let p=0;p<l.itemSize;p++)d[u++]=l.getComponent(h+f,p);o.setAttribute(c,new Xe(d,l.itemSize))}o.computeBoundingSphere(),e.set(r,o)}return e}var Ie=(s,t,e)=>s+(t-s)*e,oo=s=>s*s*(3-2*s),En=s=>Math.min(1,Math.max(0,s)),Nn={rest:{p:[.27,-.3,-.5],r:[-.5,0,.25]},charge:{p:[.36,-.06,-.4],r:[.45,0,-.65]},lightFrom:{p:[.3,-.04,-.5],r:[.15,0,.35]},lightTo:{p:[-.15,-.34,-.52],r:[-1.2,0,1.25]},heavyFrom:{p:[.46,-.14,-.5],r:[-.35,0,-1.45]},heavyTo:{p:[-.42,-.16,-.55],r:[-.35,0,1.45]},block:{p:[.06,-.2,-.5],r:[0,0,1.45]},push:{p:[.06,-.18,-.72],r:[0,0,1.45]},down:{p:[.3,-.8,-.4],r:[-1,0,.3]}},rm=new P(.36,-.62,.05),UM={p:[.2,-.2,-.4],r:[0,0,0]},zc=class{constructor(t,e,n){this.hud=e,this.sound=n,this.renderer=new bc({canvas:t,antialias:!1}),this.renderer.setPixelRatio(1),this.ps1=new Ec(this.renderer,{touch:so}),this.scene=new xs,this.scene.background=new Ct(Os),this.scene.fog=new fa(Os,8,58),this.camera=new an(80,1,.03,400),this.camera.rotation.order="YXZ",this.scene.add(this.camera),this.clock=new Na,this.effects=[],this.mode="attract",this.active=!1,this.time=0,this.sensitivity=.0022,this.baseFov=80,this.keys=new Set,this.mouseDown=!1,this.blocking=!1,this.swapCount=0,this.courageCount=0,this.idoCount=0,this.skipCount=0,this.usePrev=!1,this.sprinting=!1,this.touch=null,this.pos=new P,this.vel=new P,this.yaw=0,this.pitch=0,this.onGround=!0,this.net=null,this.remote=new Map,this.stepAcc=0,this.lastSeq=0,this.combat=null,this.bot=null,this.hitstop=0,this.shake=0,this.hurtT=0,this.swings=0,this.downT=0,this.motion=1,this.initFeel(),this.stats={fps:0,frameMs:0,updateMs:0,renderMs:0,alive:0,kills:0,frames:0},this.statFrames=0,this.statAt=performance.now(),this.statUpdate=0,this.statRender=0,this.buildLights(),this.buildMap(),this.buildHorde(),this.buildChunks(),this.buildWeapon(),this.bindInput(),this.buildAttract(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.setAnimationLoop(()=>this.frame())}lambert(t){return this.ps1.patch(new Ra(t))}startSolo(t={}){this.startCoop(Vd({name:t.name,hordeTarget:t.hordeTarget,startCp:t.startCp??-1,seed:t.seed,readable:t.readable})),this.readable=!!t.readable,this.bot=t.bot?new Pc({pick:t.bot.pick,route:Td[t.bot.route]}):null,this.hud.setMode((this.bot?"Solo \xB7 test bot":"Solo")+(this.readable?" \xB7 readable horde":""))}startCoop(t){this.leaveSession(),this.mode="play",this.net=t,this.stepAcc=0,this.yaw=Rd.yaw??0,this.pitch=0,this.swapCount=this.courageCount=this.idoCount=this.skipCount=0,this.stage="",this.hud.clearDrinks(),this.hitstop=this.shake=this.hurtT=this.downT=0,this.initFeel(),this.clearEffects(),this.esbOnAt=-1,this.flashFade=this.screenFlashK=this.flashLight.intensity=0,this.ring.visible=!1,this.ps1.setFlash?.(0,0,0),this.scenery.wave=null;let e=t.entities(),n=e[t.myId];n&&(this.applyState(n),this.yaw=n.yaw),this.lastSeq=Math.max(0,...(e["ev:0"]?.l??[]).map(i=>i.seq)),this.combat=e[`c:${t.myId}`]??null,this.swings=this.combat?.swings??0,this.dogs.clear(),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.syncCamera(),this.hud.setMode(t.solo?"Solo":t.code?`Co-op \xB7 Room ${t.code}`:"Co-op"),this.hud.setKills(t.teamKills()),this.hud.setDown(!1),this.hud.prompt(null)}leaveSession(){if(this.net){this.net=null,this.bot=null;for(let t of this.remote.values())this.removeAvatar(t);this.remote.clear()}}toMenu(){this.setActive(!1),this.leaveSession(),this.mode="attract",this.clearEffects(),this.dogs.clear(),this.hud.setDown(!1),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix()}setActive(t){this.active=t,t||this.releaseInput()}applySettings({sensitivity:t,fov:e,volume:n,retro:i=!1,motion:r=100}){this.sensitivity=.0022*t,this.motion=En(r/100),this.baseFov=e,this.camera.fov=e,this.camera.updateProjectionMatrix(),this.sound.setVolume(n/100),this.ps1.retro=i}buildLights(){let t=new Pa(5595290,1840152,Oc.on),e=new Da(7310591,Fc.on);e.position.set(-10,30,12),t.layers.enable(ro),e.layers.enable(ro),this.scene.add(t,e,e.target),this.moon=e,this.sky=t,this.air={c:new Ct(Os),near:8,far:58,out:0},this._airC=new Ct,this.flashLight=new Yn(16769184,0,30,1.6),this.flashLight.layers.enable(ro),this.scene.add(this.flashLight),this.flashFade=0,this.flashLife=1,this.flashPeak=0,this.screenFlashRGB=[0,0,0],this.screenFlashK=0,this.screenFlashLife=1,this.screenFlashPeak=0,this.esbOnAt=-1,this.ring=new ct(new fi(.85,1,40),new ce({color:16773312,transparent:!0,blending:ii,depthWrite:!1,side:Ce,fog:!1})),this.ring.rotation.x=-Math.PI/2,this.ring.visible=!1,this.ring.userData.t=0,this.scene.add(this.ring),this.skyDome=new ct(new ln(300,24,12),new vn({uniforms:{fogC:{value:new Ct(Os)},horizon:{value:new Ct(ed[0])},zenith:{value:new Ct(328986)}},vertexShader:`varying float vUp;
          void main() { vUp = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 fogC; uniform vec3 horizon; uniform vec3 zenith; varying float vUp;
          void main() {
            vec3 c = mix(fogC, horizon, smoothstep(-0.02, 0.06, vUp));
            gl_FragColor = vec4(mix(c, zenith, smoothstep(0.06, 0.55, vUp)), 1.0);
          }`,side:je,depthTest:!1,depthWrite:!1,fog:!1})),this.skyDome.renderOrder=-100,this.skyDome.frustumCulled=!1,this.scene.add(this.skyDome),this._horizonC=new Ct,this._horizonOut=new Ct(EM)}buildMap(){this.scenery=new Cc(this);let t=this.lambert({map:m0()});for(let e of Ed){let n=new ct(new di(.55,10),t);n.rotation.x=-Math.PI/2,n.position.set(e.x,.012,e.z),this.scene.add(n)}this.buildSkyline()}buildSkyline(){let t=x0();t.repeat.set(2,6);let e=new ce({map:t,fog:!1});this.esbTower=e;let n=new ce({color:1316640,fog:!1}),i=new se,r=(o,c,l,d=e)=>{let u=new ct(new $t(o,c,o),d);u.position.y=l+c/2,i.add(u)};r(34,90,0),r(26,60,90),r(18,40,150),r(10,18,190),r(5,14,208,n);let a=new ct(new Vt(.6,1.8,40,5),n);a.position.y=242,i.add(a),this.esbTop=new ct(new $t(11,6,11),new ce({color:15261896,fog:!1})),this.esbTop.position.y=199,i.add(this.esbTop),i.position.set(60,-8,-330),i.scale.setScalar(.9),this.scene.add(i)}buildHorde(){let t=this.lambert({vertexColors:!0}),e=(r,a,o)=>{let c=new ys(r,a,o);c.instanceMatrix.setUsage(xc),c.count=0,c.frustumCulled=!1;for(let l=0;l<o;l++)c.setColorAt(l,Us.setRGB(1,1,1));return this.scene.add(c),c},n=r=>this.ps1.patch(r);this.dogKinds=Array.from({length:Q0},(r,a)=>{let o=a<=1?nd:a===10?8:48,c=TM[a];if(c){let d=ri.proto(c.id),u=d.box.max.y-d.box.min.y,h=[];for(let{geo:m,m:_}of d.parts)_.userData.ps1||(_.userData.ps1=!0,n(_)),NM(m).forEach((v,M)=>h.push({bone:M,mesh:e(v,_,o)}));let f=ri.NAMES.map(()=>new Re);f.forEach((m,_)=>{let v=ri.PARENT[_];m.position.copy(d.joints[_]),v>=0&&(m.position.sub(d.joints[v]),f[v].add(m))});let p=d.joints.map(m=>new Ft().makeTranslation(-m.x,-m.y,-m.z)),x=Br[a]?Br[a].radius/.32:1,g=c.height?c.height/u:d.scaleTo?d.scaleTo/u:1;return{rig:{proto:d,bones:f,unbind:p,meshes:h,size:g,gait:DM(d,g)},scale:Math.min(2.5,x),max:o}}let l=Qp(a);return{body:e(l.body,t,o),legs:e(l.leg,t,o*2),arms:e(l.arms,t,o),scale:jp(a),max:o}}),ri.setMode(!0),this.corpses=[];let i=new di(.38,7).rotateX(-Math.PI/2);this.shadows=new ys(i,new ce({color:0,transparent:!0,opacity:.4,depthWrite:!1}),nd),this.shadows.count=0,this.shadows.frustumCulled=!1,this.scene.add(this.shadows),this.dogs=new Map}updateHorde(t,e){let n=1-Math.exp(-25*e),i=this.time;for(let r=0;r<t.length;r+=go){let a=t[r],o=t[r+2]/100,c=t[r+3]/100,l=t[r+4]/100,d=t[r+5]/100,u=this.dogs.get(a);u||(u={x:o,z:c,y:l,yaw:d,flash:0},this.dogs.set(a,u)),u.kind=t[r+1],u.state=t[r+6];let h=u.x,f=u.z;u.x=Ie(u.x,o,n),u.z=Ie(u.z,c,n);let p=u.x-h,x=u.z-f,m=(p*Math.sin(u.yaw)+x*Math.cos(u.yaw)>.3*Math.hypot(p,x)?-1:1)*Math.hypot(p,x)/Math.max(e,.001);u.gs=Math.abs(m)>20?0:(u.gs??0)+(m-(u.gs??0))*(1-Math.exp(-10*e)),u.y=Ie(u.y,l,n),u.yaw+=Math.atan2(Math.sin(d-u.yaw),Math.cos(d-u.yaw))*n,u.seen=i}for(let[r,a]of this.dogs)a.seen!==i&&this.dogs.delete(r);this.drawHorde(e)}drawHorde(t){let e=new Array(Q0).fill(0),n=Math.floor(this.time*_i)/_i,i=0;for(let[r,a]of this.dogs){let o=this.dogKinds[a.kind];if(!o||e[a.kind]>=o.max)continue;let c=e[a.kind]++,l=r*1.7,d=.08,u=0,h=0,f=-.15;switch(a.state){case zr:h=Math.sin(n*4+l)*.35,u=Math.sin(n*2+l)*.12,f=-.25+Math.sin(n*3+l)*.12;break;case po:h=Math.sin(n*13+l)*.9,d=.38,f=.15+Math.sin(n*13+l)*.2;break;case us:d=-.18,f=1.9;break;case mo:d=.3,f=-.6;break;case Hr:d=-.42,u=Math.sin(n*9+l)*.2,f=.9+Math.sin(n*14+l)*.5;break;case Gi:f=1.4,h=Math.sin(n*8+l)*.5;break;case hh:f=1.3+Math.sin(n*10+l)*.2,d=.2;break;case uh:d=1.1,f=1.6,h=.8;break;case Fd:f=1.5,d=0;break}if(Ur.set(d,a.yaw,u,"YXZ"),ao.setFromEuler(Ur),a.flash=Math.max(0,a.flash-t*6),o.rig){let x=LM(a.state,a.clip),g=1,m=1;if(x==="walk"&&a.state!==Gi){let M=o.rig.gait,S=Math.abs(a.gs??0);a.gs>Fs.MOVE?a.dir=1:a.gs<-Fs.MOVE&&(a.dir=-1);let b=S<(a.clip==="walk"?Fs.STILL:Fs.MOVE)?0:a.dir??1;if(a.held=(a.held??0)+t,a.mode!==void 0&&b!==a.mode&&a.held<Fs.HOLD&&(b=a.mode),b!==a.mode&&(a.held=0),a.mode=b,!b)x="idle";else{g=S/M.speed;let y=M.maxHz/M.hz;g>y&&(m=Math.min(g/y,Fs.MAX_STRIDE,Math.max(1,M.maxThigh/M.thigh)),g=y),b<0&&(g=-g)}}else a.mode=void 0;let _=o.rig.proto.id;x==="attack"&&a.state===us&&em[_]&&(g=em[_]*ri.LEN[_]/Br[a.kind].windup),x!==a.clip&&(a.clip=x,a.ct=x==="walk"?r*.37%1:0),a.ct=(a.ct??0)+t*g,x==="attack"&&a.state===mo&&a.ct>=ri.LEN[_]&&(a.clip=null);let v=a.state===Hr;this.drawRigged(o,c,x,a.ct,a.x,a.y,a.z,a.yaw,v?-.35:0,v?Math.sin(n*9+l)*.2:0,a.flash,m),a.state!==Gi&&(i=this.dogShadow(i,o,a.x,a.y,a.z));continue}wn.compose(yi.set(a.x,a.y,a.z),ao,as.setScalar(o.scale)),o.body.setMatrixAt(c,wn);for(let[x,g]of[[1,h],[-1,-h]])Bc.makeRotationX(g).setPosition(x*.1,ns,0),o.legs.setMatrixAt(c*2+(x>0?0:1),Bc.premultiply(wn));Bc.makeRotationX(f).setPosition(0,Jp,0),o.arms.setMatrixAt(c,Bc.premultiply(wn));let p=1+a.flash*3;Us.setRGB(p,p,p),o.body.setColorAt(c,Us),o.arms.setColorAt(c,Us),a.state!==Gi&&(wn.makeTranslation(a.x,a.y+.02,a.z),o.scale!==1&&wn.scale(yi.set(o.scale,1,o.scale)),this.shadows.setMatrixAt(i++,wn))}for(let r=this.corpses.length-1;r>=0;r--){let a=this.corpses[r];a.t+=t,a.flash=Math.max(0,a.flash-t*6);let o=this.dogKinds[a.kind];if(a.t>=RM||!o?.rig){this.corpses.splice(r,1);continue}if(e[a.kind]>=o.max)continue;let c=Math.max(0,a.t-1.6)*1.6;this.drawRigged(o,e[a.kind]++,"death",a.t,a.x,a.y-c,a.z,a.yaw,0,0,a.flash),c===0&&(i=this.dogShadow(i,o,a.x,a.y,a.z))}this.dogKinds.forEach((r,a)=>{if(r.rig){for(let{mesh:o}of r.rig.meshes)o.count=e[a],o.visible=e[a]>0,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0);return}r.body.count=r.arms.count=e[a],r.legs.count=e[a]*2,r.body.instanceMatrix.needsUpdate=r.legs.instanceMatrix.needsUpdate=r.arms.instanceMatrix.needsUpdate=!0,r.body.instanceColor&&(r.body.instanceColor.needsUpdate=r.arms.instanceColor.needsUpdate=!0)}),as.setScalar(1),this.shadows.count=i,this.shadows.instanceMatrix.needsUpdate=!0,this.stats.alive=this.dogs.size}flashDog(t){let e=this.dogs.get(t);e&&(e.flash=1)}drawRigged(t,e,n,i,r,a,o,c,l,d,u,h=1){let{proto:f,bones:p,unbind:x,meshes:g,size:m}=t.rig,_=Math.floor(i*_i)/_i;f.id==="bomber"&&n==="attack"&&(_=Math.min(_,ri.LEN.bomber*.7)),ri.pose(p,n,_,f),h!==1&&(p[6].rotation.x*=h,p[8].rotation.x*=h,p[7].rotation.x=Math.min(1.6,p[7].rotation.x*h),p[9].rotation.x=Math.min(1.6,p[9].rotation.x*h),f.quad&&(p[2].rotation.x*=h,p[4].rotation.x*=h)),p[0].updateMatrixWorld(!0),Ur.set(l,c+Math.PI,d,"YXZ"),wn.compose(yi.set(r,a,o),ao.setFromEuler(Ur),as.setScalar(m)),as.setScalar(1);for(let M=0;M<p.length;M++)sm[M].multiplyMatrices(wn,p[M].matrixWorld).multiply(x[M]);let v=1+u*3;Us.setRGB(v,v,v);for(let{bone:M,mesh:S}of g)S.setMatrixAt(e,sm[M]),S.setColorAt(e,Us)}dogShadow(t,e,n,i,r){return t>=nd?t:(wn.makeTranslation(n,i+.02,r),e.scale!==1&&wn.scale(yi.set(e.scale,1,e.scale)),this.shadows.setMatrixAt(t,wn),t+1)}dropDog(t){let e=this.dogKinds[t.kind];if(!e?.rig||e.rig.proto.id==="bomber")return;let n=this.dogs.get(t.id);this.corpses.length>=AM&&this.corpses.shift(),this.corpses.push({kind:t.kind,x:n?.x??t.x,y:n?.y??t.y??0,z:n?.z??t.z,yaw:n?.yaw??Math.atan2(-t.dx||0,-t.dz||1),t:0,flash:1}),this.dogs.delete(t.id)}buildAttract(){let t=Od(),e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let i=0;i<45;i++){let r={kind:"end",x:(n()*2-1)*3.5,z:-30+n()*50,spread:0};kd(t,n()<.2?Ld:0,r,!1,n)}for(let i=0;i<t.used;i++)t.state[i]=n()<.5?zr:po;this.attractHorde=t}updateAttract(t){let e=this.attractHorde,n=[];for(let i=0;i<e.used;i++)e.on[i]&&n.push(e.id[i],e.kind[i],Math.round(e.x[i]*100),Math.round(e.z[i]*100),0,Math.round(e.yaw[i]*100),zr);this.updateHorde(n,t)}buildChunks(){let t=new $t(.09,.09,.09);this.chunkMesh=new ys(t,this.lambert({color:16777215}),kc),this.chunkMesh.instanceMatrix.setUsage(xc),this.chunkMesh.frustumCulled=!1;for(let e=0;e<kc;e++)this.chunkMesh.setColorAt(e,Us.set("#ffffff"));this.chunkMesh.count=0,this.scene.add(this.chunkMesh),this.chunks=[],this.chunkColors=t0.map(e=>new Ct(e)),this.confettiFrom=this.chunkColors.length,this.chunkColors.push(...tm.map(e=>new Ct(e)))}burstChunks(t,e,n,i,r,a,o){for(let c=0;c<a;c++)this.chunks.length>=kc&&this.chunks.shift(),this.chunks.push({x:t,y:e+.4+Math.random()*1.1,z:n,vx:i*o*(.4+Math.random())+(Math.random()-.5)*3,vy:2+Math.random()*4,vz:r*o*(.4+Math.random())+(Math.random()-.5)*3,life:1.6+Math.random()*.8,spin:Math.random()*6,size:.7+Math.random()*1.4,color:Math.floor(Math.random()*this.chunkColors.length)})}burstConfetti(t,e,n,i){let r=-Math.sin(i),a=-Math.cos(i);for(let o=0;o<70;o++){this.chunks.length>=kc&&this.chunks.shift();let c=i+(Math.random()-.5)*1.7,l=4+Math.random()*8;this.chunks.push({x:t+r*.5,y:e,z:n+a*.5,vx:-Math.sin(c)*l,vy:Math.random()*3,vz:-Math.cos(c)*l,life:1.2+Math.random()*1.2,spin:4+Math.random()*8,size:.5+Math.random()*.6,g:3,color:this.confettiFrom+Math.floor(Math.random()*tm.length)})}}updateChunks(t){let e=0;for(let n=this.chunks.length-1;n>=0;n--){let i=this.chunks[n];if(i.life-=t,i.g&&(i.vx*=1-2.5*t,i.vz*=1-2.5*t),i.life<=0){this.chunks.splice(n,1);continue}i.vy-=(i.g??14)*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.y<.045&&(i.y=.045,i.vy*=-.25,i.vx*=.6,i.vz*=.6);let r=i.size*Math.min(1,i.life*2);Ur.set(i.spin*i.life,i.spin*.7*i.life,0),ao.setFromEuler(Ur),wn.compose(yi.set(i.x,i.y,i.z),ao,as.set(r,r,r)),this.chunkMesh.setMatrixAt(e,wn),this.chunkMesh.setColorAt(e,this.chunkColors[i.color]),e++}as.set(1,1,1),this.chunkMesh.count=e,this.chunkMesh.instanceMatrix.needsUpdate=!0,this.chunkMesh.instanceColor&&(this.chunkMesh.instanceColor.needsUpdate=!0)}updateProps(t,e){if(!this.pickMeshes){let i=this.lambert({vertexColors:!0}),r=[null,zu(),r0()];this.pickMeshes=Vs.map(a=>{let o=new ct(r[a.alt],i);return o.position.set(a.x,a.y+1,a.z),o.scale.setScalar(a.alt===2?2.2:1.8),this.scene.add(o),o}),this.flying=new Map,this.flyGeo=r[2],this.flyMat=i}for(let i of this.pickMeshes)i.rotation.y+=e*1.2;let n=new Set;for(let[i,r]of Object.entries(t)){if(!i.startsWith("c:")||!r?.bq)continue;n.add(i);let a=this.flying.get(i);a||(a=new ct(this.flyGeo,this.flyMat),a.scale.setScalar(2.2),this.scene.add(a),this.flying.set(i,a)),a.visible=!0,a.position.set(r.bq[0]/100,r.bq[1]/100,r.bq[2]/100),a.rotation.x+=e*14}for(let[i,r]of this.flying)n.has(i)||(r.visible=!1)}buildWeapon(){let t=this.lambert({vertexColors:!0});this.weapon=new se,this.bottle=new ct(e0(),t);let e=i0();this.gun=new se,this.gun.add(new ct(e.gun,t)),this.cork=new ct(e.cork,t),this.gun.add(this.cork),this.muzzle=new Re,this.muzzle.position.set(0,.03,-.36),this.gun.add(this.muzzle),this.sleeve=new ct(n0(),t),this.props=[null,new ct(zu(),t),new ct(a0(),t)],this.props[1].visible=this.props[2].visible=!1,this.weapon.add(this.bottle,this.gun,this.sleeve,this.props[1],this.props[2]),this.swoosh=new ct(new fi(.55,.6,14,1,0,Math.PI*.6),new ce({color:16774872,transparent:!0,opacity:0,blending:ii,depthWrite:!1,side:Ce,fog:!1})),this.swoosh.visible=!1,this.weapon.add(this.swoosh),this.swooshT=0,this.flash=new ct(new Me(.16,.16),new ce({color:16773824,transparent:!0,blending:ii,depthWrite:!1,fog:!1})),this.flash.position.copy(this.muzzle.position),this.flash.visible=!1,this.gun.add(this.flash),this.flashT=0,this.weapon.traverse(n=>n.layers.set(ro)),this.handPos=new P(...Nn.rest.p),this.handRot=new P(...Nn.rest.r),this.camera.add(this.weapon)}updateWeapon(t,e){let n=t.w===bi,i=t.alt??0,r=t.sw/(Mi.swap*1e3);this.bottle.visible=!n,this.gun.visible=n&&i===0,this.cork.visible=n&&t.corks>0,this.props[1].visible=n&&i===1,this.props[2].visible=n&&i===2&&!t.bq;let a=Nn.rest,o=null,c=t.actT/1e3;t.down?a=Nn.down:n?a=UM:t.act===Ws?o=this.between(Nn.lightFrom,Nn.lightTo,En(c/(Gr.light.time*.55))):t.act===oi?o=this.between(Nn.heavyFrom,Nn.heavyTo,En(c/(Gr.heavy.time*.6))):t.act===Vr?o=this.between(Nn.block,Nn.push,Math.sin(En(c/Gr.push.time)*Math.PI)):t.blk?a=Nn.block:t.ch>0&&(o=this.between(Nn.rest,Nn.charge,En(t.ch/(Mi.heavyCharge*1e3))));let l=o??{p:a.p,r:a.r},d=o?1:1-Math.exp(-e*16);this.handPos.lerp(yi.set(...l.p),d),this.handRot.lerp(sd.set(...l.r),d);let u=n?i?this.props[i]:this.gun:this.bottle;u.position.copy(this.handPos),u.position.y-=Math.sin(En(r)*Math.PI)*.35;let h=this.cam;if(u.position.x+=Math.sin(h.phase)*.012*h.bob,u.position.y-=(.5+.5*Math.cos(2*h.phase))*.012*h.bob,e>0){let p=Xa.clamp((this.yaw-h.lastYaw)/e*.01,-.05,.05)*this.motion,x=Xa.clamp((this.pitch-h.lastPitch)/e*-.01,-.04,.04)*this.motion,g=Math.min(1,e*10);h.swayX+=(p-h.swayX)*g,h.swayY+=(x-h.swayY)*g}h.lastYaw=this.yaw,h.lastPitch=this.pitch,u.position.x+=h.swayX,u.position.y+=h.swayY+h.landV*.012,u.rotation.set(this.handRot.x,this.handRot.y,this.handRot.z),yi.copy(u.position).add(sd.set(0,-.02,.09).applyEuler(u.rotation)).sub(rm);let f=yi.length();this.sleeve.position.copy(rm),this.sleeve.quaternion.setFromUnitVectors(as.set(0,0,1),yi.normalize()),as.set(1,1,1),this.sleeve.scale.set(1,1,f),t.swings>this.swings&&(this.swings=t.swings,(t.act===Ws||t.act===oi||t.act===Vr)&&this.startSwoosh(t.act)),this.swooshT>0&&(this.swooshT-=e,this.swoosh.material.opacity=Math.max(0,this.swooshT/.12)*.35,this.swoosh.visible=this.swooshT>0),this.flashT>0&&(this.flashT-=e,this.flash.visible=this.flashT>0)}between(t,e,n){let i=oo(n);return{p:t.p.map((r,a)=>Ie(r,e.p[a],i)),r:t.r.map((r,a)=>Ie(r,e.r[a],i))}}startSwoosh(t){this.swooshT=.12,this.swoosh.visible=!0,this.swoosh.position.set(0,.02,-.8),t===Ws?this.swoosh.rotation.set(0,0,-2.2):t===oi?(this.swoosh.rotation.set(-1.25,0,1.2),this.swoosh.scale.set(1.5,1.5,1)):this.swoosh.rotation.set(0,0,-.9),t!==oi&&this.swoosh.scale.set(1,1,1),this.sound.swoosh(t===oi?1.3:t===Vr?.8:1),t===Ws?this.kick(-.008,.008,-.012):t===oi?this.kick(-.01,.03,.02):this.kick(.012,0,0)}bindInput(){document.addEventListener("keydown",t=>{this.active&&(this.keys.add(t.code),t.code==="KeyR"&&!t.repeat&&this.swapCount++,t.code==="KeyC"&&!t.repeat&&this.courageCount++,t.code==="KeyQ"&&!t.repeat&&this.idoCount++,t.code==="Space"&&t.preventDefault())}),document.addEventListener("keyup",t=>this.keys.delete(t.code)),document.addEventListener("mousedown",t=>{this.active&&(t.button===0&&(this.mouseDown=!0),t.button===2&&(this.blocking=!0))}),document.addEventListener("mouseup",t=>{t.button===0&&(this.mouseDown=!1),t.button===2&&(this.blocking=!1)}),document.addEventListener("mousemove",t=>{this.active&&(Math.abs(t.movementX)>400||Math.abs(t.movementY)>400||(this.yaw-=t.movementX*this.sensitivity,this.pitch=Xa.clamp(this.pitch-t.movementY*this.sensitivity,-K0,K0)))}),document.addEventListener("contextmenu",t=>t.preventDefault()),window.addEventListener("blur",()=>this.releaseInput())}releaseInput(){this.keys.clear(),this.mouseDown=!1,this.blocking=!1,this.touch?.release()}sampleInput(t){let e=this.keys,n=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),i=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),r=e.has("ShiftLeft")||e.has("ShiftRight"),a=this.touch,o=a?.held;if(a&&n===0&&i===0){let f=a.moveInput();n=f.f,i=f.s,r=r||f.sprint}let c=this.mouseDown||!!o?.atk,l=e.has("KeyE")||!!o?.use;l&&!this.usePrev&&this.skipCount++,this.usePrev=l;let d=this.blocking||!!o?.blk,h=this.combat?.w!==bi&&(d||c);return this.sprinting=r&&n>0&&!h,{f:n,s:i,yaw:this.yaw,pitch:this.pitch,sprint:this.sprinting,aim:h,jump:e.has("Space")||!!o?.jump,dt:t,atk:c,blk:d,sw:this.swapCount,use:l,cg:this.courageCount,q:this.idoCount,sk:this.skipCount}}frame(){let t=performance.now(),e=Math.min(this.clock.getDelta(),.05);if(this.time+=e,this.mode==="attract"){let r=this.time*.04;this.camera.position.set(Math.sin(r)*3,3.2,30+Math.cos(r)*4),this.camera.lookAt(0,2.2,-10),this.updateAttract(e),this.updateChunks(e),this.scenery.update({sec:1,st:"attract",esb:1},e,this.time,()=>null,this.dogs,eh)}else this.net&&(!this.net.solo||this.active)&&this.updatePlay(e);let n=performance.now();this.render();let i=performance.now();if(this.statFrames++,this.statUpdate+=n-t,this.statRender+=i-n,i-this.statAt>=1e3){let r=(i-this.statAt)/1e3;this.stats.fps=Math.round(this.statFrames/r),this.stats.frameMs=+((i-this.statAt)/this.statFrames).toFixed(2),this.stats.updateMs=+(this.statUpdate/this.statFrames).toFixed(2),this.stats.renderMs=+(this.statRender/this.statFrames).toFixed(2),this.statAt=i,this.statFrames=this.statUpdate=this.statRender=0,so&&this.mode==="play"&&this.stats.fps>=5&&(this.slowSecs=this.stats.fps<26?(this.slowSecs??0)+1:0,this.slowSecs>=3&&(this.ps1.lower(),this.slowSecs=0))}this.stats.frames++}render(){let t=this.renderer;if(this.ps1.begin(),this.skyDome.position.copy(this.camera.position),this.camera.layers.set(0),t.render(this.scene,this.camera),this.mode==="play"){t.autoClear=!1,t.clearDepth();let e=this.scene.background;this.scene.background=null,this.camera.layers.set(ro),t.render(this.scene,this.camera),this.scene.background=e,t.autoClear=!0}this.ps1.end()}resize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e),this.ps1.resize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}updatePlay(t){let e=this.net;for(this.stepAcc=Math.min(this.stepAcc+t,.25);this.stepAcc>=ds;){this.stepAcc-=ds;let c;if(this.bot){let l=e.entities();if(!l[e.myId]||!l["d:0"]){e.input({f:0,s:0,yaw:this.yaw,pitch:this.pitch,dt:ds});continue}c=this.bot.input({me:l[e.myId],c:l[`c:${e.myId}`],horde:l["h:0"]?.a??[],d:l["d:0"],crates:l["ev:0"]?.crates,id:e.myId},ds),this.yaw=c.yaw,this.pitch=c.pitch}else this.active?c=this.sampleInput(ds):c={f:0,s:0,yaw:this.yaw,pitch:this.pitch,sprint:!1,aim:!1,jump:!1,dt:ds,atk:!1,blk:!1,sw:this.swapCount,use:!1,cg:this.courageCount,q:this.idoCount,sk:this.skipCount};if(e.input(c),!this.net)return}let n=e.entities(),i=n["d:0"];!e.isHost&&i?.g&&wd(Object.fromEntries(Pd.map((c,l)=>[c,i.g[l]])));let r=n[e.myId];r&&this.applyState(r);let a=n[`c:${e.myId}`];a&&(this.combat=a);let o=this.hitstop>0;o&&(this.hitstop-=t),o||(this.updateHorde(n["h:0"]?.a??[],t),this.updateChunks(t),this.updateEffects(t)),this.handleEvents(n["ev:0"]),this.updateRemotePlayers(n,e.roster(),t),this.combat&&!o&&this.updateWeapon(this.combat,t),this.updateProps(n,t),this.director=i,this.scenery.update(i,t,this.time,c=>c===e.myId?this.pos:n[c],this.dogs,eh),this.esbLights(i),this.updateAir(i,t),this.updateEars(i),this.updateHud(n),this.syncCamera(t)}handleEvents(t){if(!t)return;let e=n=>n.p===this.net.myId||n.by===this.net.myId;for(let n of t.l)if(!(n.seq<=this.lastSeq))switch(this.lastSeq=n.seq,this.sound.place&&this.sound.place(e(n)||n.x===void 0?null:n.x,n.z),n.k){case"windup":{let i=this.readable&&this.dogs.get(n.id);if(!i)break;let r=i.x-this.pos.x,a=i.z-this.pos.z,o=Math.hypot(r,a)||1;if(o>4)break;let c=(r*-Math.sin(this.yaw)+a*-Math.cos(this.yaw))/o,l=(r*Math.cos(this.yaw)-a*Math.sin(this.yaw))/o;this.sound.windup(l,c<.64?1:.5);break}case"hit":this.flashDog(n.id),this.burstChunks(n.x,n.y,n.z,n.dx,n.dz,n.cause==="heavy"?4:2,2),this.sound.thwack(n.cause==="heavy"?1.3:1,e(n)?1:.4),e(n)&&(this.hud.hitmarker(!1),this.hitstop=j0,n.cause==="heavy"&&(this.shake=Math.max(this.shake,.18)));break;case"kill":this.dropDog(n),this.burstChunks(n.x,n.y,n.z,n.dx,n.dz,14,n.cause==="heavy"?5:3),this.sound.squelch(e(n)?1:.4),e(n)&&(this.hud.hitmarker(!0),this.hitstop=j0,n.cause==="heavy"&&(this.shake=Math.max(this.shake,.22)));break;case"swing":n.cause==="push"&&n.n&&this.sound.push();break;case"cork":e(n)&&(this.flashT=.05,this.flash.visible=!0,this.kick(.025,(Math.random()-.5)*.012,0),this.muzzle.getWorldPosition(im),this.tracer(im,sd.set(n.x,n.y,n.z))),this.sound.cork(e(n)?1:.4);break;case"block":e(n)&&(this.sound.block(),this.shake=Math.max(this.shake,.05));break;case"guardbreak":e(n)&&this.sound.guardBreak();break;case"hurt":e(n)&&(this.hud.hurt(),this.sound.hurt(),this.shake=Math.max(this.shake,.1));break;case"down":e(n)&&this.sound.down();break;case"wipe":this.hud.setDown(!0,this.net.solo?"Back to the checkpoint\u2026":"Everyone is down. Back to the checkpoint\u2026");break;case"restart":this.hud.setDown(!1),this.dogs.clear(),this.chunks.length=0;break;case"rush":this.hud.alert(n.pack?"Horde incoming \xB7 Foot-longs":"Horde incoming",3),this.sound.horde();break;case"refill":e(n)&&this.sound.refill();break;case"confetti":this.burstConfetti(n.x,n.y,n.z,n.yaw),this.sound.cork(e(n)?1.3:.5),e(n)&&(this.shake=Math.max(this.shake,.08),this.kick(.035,0,0));break;case"toss":this.sound.swoosh(e(n)?.9:.4);break;case"catch":e(n)&&this.sound.swoosh(.6);break;case"say":{let i=Gd[n.id];i&&this.hud.say(i[0],i[1]);break}case"drink":(n.p==="*"||n.p===this.net.myId)&&(this.hud.drink(n.kind,Bd[n.why]??n.why),this.sound.sfx("clink"));break;case"title":this.hud.title(n.text);break;case"stage":!n.restart&&!n.quiet&&lh[n.stage]&&n.sec!==this.sec&&this.hud.title(ch[n.sec]),this.stage=n.stage,this.sec=n.sec;break;case"checkpoint":this.hud.alert("Checkpoint",2),this.sound.sfx("checkpoint");break;case"cheers":this.sound.sfx("cheers");break;case"peak":this.hud.alert("Horde incoming",3),this.sound.horde();break;case"special":this.hud.alert(Br[n.kind]?.name??"Special",2.5),this.sound.sfx("alarm");break;case"cartshake":this.sound.sfx("clang",.5);break;case"cartgreen":this.shake=Math.max(this.shake,.15),this.sound.sfx("alarm");break;case"blackout":this.blackT=.8,this.shake=Math.max(this.shake,.2),this.sound.sfx("powerdown"),this.sound.horde(),this.sound.duck?.(.1,1.2);break;case"safe":this.sound.sfx("clang",.8);break;case"shockwave":{let i=Math.hypot(n.x-this.pos.x,n.z-this.pos.z);this.shake=Math.max(this.shake,.3),this.sound.sfx("power"),this.sound.sfx("boom",.6),this.cam.punch+=i<40?6:2,this.screenFlash(1,.95,.8,.55,.7),this.flashAt(n.x,n.y+1.5,n.z,16773312,220,.6),this.shockRing(n.x,n.y+.1,n.z),this.sound.duck?.(.2,.8);for(let[r,a,o]of this.scenery.powerOn(n.x,n.z,this.time))this.sound.clunk?.(r,a,o);this.esbOnAt=this.time+1.6;break}case"burst":case"boom":this.sound.sfx("boom",.7),n.x!==void 0&&(this.flashAt(n.x,(n.y??0)+1,n.z,16752704,70,.3),Math.hypot(n.x-this.pos.x,n.z-this.pos.z)<8&&(this.cam.punch+=2));break;case"honk":this.sound.sfx("honk",this.sound.place?1:Math.max(.15,1-Math.hypot(n.x-this.pos.x,n.z-this.pos.z)/40));break;case"taxihit":e(n)&&(this.shake=Math.max(this.shake,.25));break;case"train":this.sound.sfx("horn");break;case"fail":this.hud.alert("Objective failed",3);break;case"cartdown":this.hud.alert("They ate the cart",3);break;case"cook":this.hud.alert("The cure is cooking",2.5);break;case"clang":this.sound.sfx("clang",e(n)?1:.4);break;case"shielddown":this.sound.guardBreak();break;case"aim":e(n)&&this.sound.sfx("alarm");break;case"lasso":e(n)&&this.hud.alert("Lassoed \xB7 mash E",2);break;case"pin":e(n)&&this.hud.alert("Pinned \xB7 mash E",2);break;case"knocked":e(n)&&(this.shake=Math.max(this.shake,.3));break;case"slam":this.sound.sfx("slam"),Math.hypot(n.x-this.pos.x,n.z-this.pos.z)<12&&(this.shake=Math.max(this.shake,.3),this.kick(-.03,0,(Math.random()-.5)*.03));break;case"torch":n.id!==void 0&&this.sound.sfx("alarm");break;case"summon":this.hud.alert("He called for backup",2.5),this.sound.horde();break;case"sizzles":this.hud.alert("Sizzles",2.5);break;case"heal":e(n)&&this.sound.refill();break;case"courage":e(n)&&this.hud.alert("Liquid Courage",1.5);break;case"ido":this.shake=Math.max(this.shake,.3),this.sound.sfx("boom",.5),e(n)&&(this.cam.punch+=9,this.screenFlash(1,1,1,.35,.45),this.sound.duck?.(.3,.5)),e(n)&&this.hud.alert("I Do",1.5);break;case"nope":if(!e(n))break;n.what==="confetti"?this.hud.alert("Out of confetti \xB7 it reloads",1.2):this.hud.alert(n.what==="ido"?"I Do: once a level":"Liquid Courage: once a section",1.5);break}this.sound.place?.(null),this.scenery.setCrates(t.crates)}updateHud(t){let e=this.combat;if(!e)return;let n=t["d:0"];this.hud.setHealth(Math.ceil(e.hp),Mi.hp),this.hud.setStamina(e.st,Mi.stamina);let i=e.alt??0;if(i===1?this.hud.setWeapon(e.w,e.pops??0,xo.confetti.charges,_o[1]):i===2?this.hud.setWeapon(e.w,e.bq?0:1,1,_o[2]):this.hud.setWeapon(e.w,e.corks,Mi.corks),this.hud.setKills(this.net.teamKills()),this.stats.kills=this.net.teamKills(),this.stats.hp=e.hp,e.down&&!this.hud.downShown&&this.hud.setDown(!0,this.net.solo?"Down":"Down \xB7 wait for a mate"),!n)return;this.stats.stage=n.st;let r=lh[n.st],a=ch[n.sec]??"",o="";n.tm>=0?o=`${Math.floor(n.tm/60)}:${String(n.tm%60).padStart(2,"0")}`:n.pr>=0&&(n.st==="breaker"||n.st==="train")&&(o=`${Math.round(n.pr*100)}%`),n.ph==="peak"&&(o=o?`${o} \xB7 Horde`:"Horde"),n.sf?this.hud.setObjective(a,`Safe in ${Cd[n.rm]?.name??"here"}. Step out when you're ready: ${r?.objective??""}`,""):this.hud.setObjective(a,r?.objective??"",o),n.boss?this.hud.setObjectiveBar(n.boss[0]/n.boss[1],"The Chili Dogfather",!0):n.cart&&n.cart[5]?this.hud.setObjectiveBar(n.cart[4]/1e3,n.cart[6]?"The cart \xB7 rolling":"The cart \xB7 stay close"):n.st==="canal"||n.st==="ferry"?this.hud.setObjectiveBar(n.pr>=0?n.pr:null,"Progress"):this.hud.setObjectiveBar(null);let c=n.dr?.[this.net.myId]??[0,0];this.hud.setDrinks(c[0],c[1]),this.hud.setSkills(e.cg??0,e.cgSec===n.sec,e.ido),this.hud.setCheers(n.ch),this.blackT>0&&(this.blackT-=1/60),this.hud.setFade(n.fd>0?En(Math.min((2.5-n.fd)/.7,n.fd/.7)):this.blackT>0?.85*En(this.blackT/.4):0);let l=this.pos,d=(h,f)=>Math.hypot(h.x-l.x,h.z-l.z)<f&&Math.abs((h.y??0)-l.y)<1.5,u=null;if(e.held)u=`Mash E to break free \xB7 ${e.mash??0}/${Mi.mash}`;else if(e.kd>0)u="Knocked down";else if(n.st==="breaker"&&d(rh,rh.reach+.6))u="Hold E \xB7 the breaker";else if(n.st==="train"&&d(ah,ah.reach+.6))u="Hold E \xB7 drive the train";else if(n.st==="ferry"&&n.tm<0&&d(Ad,2.4))u="E \xB7 start the cure cooking";else if(Vs.some(h=>d(h,xo.pickReach))){let h=Vs.find(p=>d(p,xo.pickReach)),f=_o[h.alt].toLowerCase();u=(e.alt??0)===h.alt?`You have the ${f}`:`E \xB7 take the ${f} (a sip)`}else if(n.st==="start"&&d(hs,hs.reach))u="E \xB7 a practice sip";else{let h=t["ev:0"]?.crates??[];Gs.find((p,x)=>!h[x]&&d(p,p.reach))&&(u=e.corks<Mi.corks?"E \xB7 refill corks":"Cork crate \xB7 come back when you need corks")}this.hud.prompt(e.down?null:u)}esbLights(t){if(!this.esbTop||!t)return;let e=this.scenery.powerOut(t),n=this.esbOnAt<0?99:this.time-this.esbOnAt,i=e||n<0?.22:n<1?.22+.78*n:1;this.esbTower.color.setScalar(i),e||n<.9?this.esbTop.material.color.set(2763828):t.esb?this.esbTop.material.color.set(Math.floor(this.time*.8)%2?15250714:12854293):this.esbTop.material.color.set(15261896)}updateAir(t,e){if(!t)return;let n=this.scenery.powerOut(t)?1:0,i=this.air,r=1-Math.exp(-e*1.5);i.out+=(n-i.out)*(n?1-Math.exp(-e*4):r);let[a,o,c]=J0[t.sec]??J0[0];this._airC.set(a).lerp(SM,t.sec<=1?i.out:0),i.c.lerp(this._airC,r),i.near+=((t.sec<=1?o+(rd[1]-o)*i.out:o)-i.near)*r,i.far+=((t.sec<=1?c+(rd[2]-c)*i.out:c)-i.far)*r,this.scene.fog.color.copy(i.c),this.scene.background.copy(i.c);let l=this.skyDome.material.uniforms;if(l.fogC.value.copy(i.c),this._horizonC.set(ed[t.sec]??ed[0]).lerp(this._horizonOut,t.sec<=1?i.out:0),l.horizon.value.lerp(this._horizonC,r),this.scene.fog.near=i.near,this.scene.fog.far=i.far,i.open=(i.open??1)+((wM[t.sec]??1)-(i.open??1))*r,this.moon.intensity=(Fc.on+(Fc.out-Fc.on)*i.out)*i.open,this.sky.intensity=(Oc.on+(Oc.out-Oc.on)*i.out)*i.open,this.flashFade>0&&(this.flashFade=Math.max(0,this.flashFade-e/this.flashLife),this.flashLight.intensity=this.flashPeak*this.flashFade*this.flashFade),this.screenFlashK>0){this.screenFlashK=Math.max(0,this.screenFlashK-e/this.screenFlashLife);let u=this.screenFlashPeak*this.screenFlashK*this.screenFlashK,[h,f,p]=this.screenFlashRGB;this.ps1.setFlash?.(h*u,f*u,p*u),this.screenFlashK===0&&this.ps1.setFlash?.(0,0,0)}let d=this.ring;if(d?.visible){d.userData.t+=e;let u=d.userData.t/.8;u>=1?d.visible=!1:(d.scale.setScalar(.5+34*(1-(1-u)*(1-u))),d.material.opacity=.7*(1-u))}}flashAt(t,e,n,i,r,a){this.flashFade>0&&this.flashPeak*this.flashFade>r||(this.flashLight.position.set(t,e,n),this.flashLight.color.set(i),this.flashPeak=r,this.flashLife=a,this.flashFade=1,this.flashLight.intensity=r)}screenFlash(t,e,n,i,r){this.screenFlashRGB=[t,e,n],this.screenFlashPeak=i*(ge.CALM+(1-ge.CALM)*this.motion),this.screenFlashLife=r,this.screenFlashK=1}shockRing(t,e,n){this.ring.position.set(t,e,n),this.ring.userData.t=0,this.ring.scale.setScalar(.5),this.ring.visible=!0}playerState(){let t=this.pos,e=this.vel;return{x:t.x,y:t.y,z:t.z,vx:e.x,vy:e.y,vz:e.z,g:this.onGround?1:0,yaw:this.yaw,pitch:this.pitch}}applyState(t){this.pos.set(t.x,t.y,t.z),this.vel.set(t.vx,t.vy,t.vz),this.onGround=!!t.g}initFeel(){this.cam={phase:0,bob:0,wasGround:!0,fallV:0,land:0,landV:0,fov:0,punch:0,roll:0,kick:[0,0,0],kickV:[0,0,0],swayX:0,swayY:0,lastYaw:this.yaw??0,lastPitch:this.pitch??0,fovSet:0}}kick(t,e=0,n=0){let i=Ie(ge.CALM,1,this.motion)*Math.sqrt(ge.KICK_K)*Math.E,r=this.cam.kickV;r[0]+=t*i,r[1]+=e*i,r[2]+=n*i}groundHere(){let t=this.pos;for(let e of uo)if(t.x>=e.x0&&t.x<=e.x1&&t.z>=e.z0&&t.z<=e.z1&&Math.abs(t.y-e.y)<.6)return e.mat;return t.y>.3?"roof":"asphalt"}footstep(t){this.sound.step?.(CM[this.groundHere()]??"hard",Math.min(1,.45+t/Gn.sprint*.55))}updateEars(t){let e=this.sound;if(!e.listen||(e.listen(this.pos.x,this.pos.z,this.yaw),!t))return;let n=t.sec!==3&&(this.pos.y<-.5||PM.has(this.groundHere()));e.setScene(t.sec,n,this.scenery.powerOut(t));let i=0,r=0,a=0;for(let o of this.dogs.values()){let c=o.x-this.pos.x,l=o.z-this.pos.z,d=c*c+l*l;if(d>625)continue;let u=1-Math.sqrt(d)/25;i+=u,r+=o.x*u,a+=o.z*u}e.hordeNear(i/6,i>0?r/i:this.pos.x,i>0?a/i:this.pos.z)}syncCamera(t=0){let e=this.combat?.down;this.downT=e?Math.min(1,this.downT+t*2):0;let n=Ie(Gn.eye,.35,oo(this.downT)),i=this.cam,r=this.motion,a=Math.hypot(this.vel.x,this.vel.z),o=this.onGround&&a>.4&&!e&&!this.combat?.held;if(i.bob+=((o?Math.min(a/Gn.walk,1.6):0)-i.bob)*Math.min(1,t*8),o){let y=Math.floor(i.phase/Math.PI+.5);i.phase+=t*a/(ge.STEP+ge.STEP_K*a)*Math.PI,Math.floor(i.phase/Math.PI+.5)!==y&&this.footstep(a)}if(this.onGround&&!i.wasGround&&i.fallV<-ge.LAND_MIN){let y=Math.min(-i.fallV*ge.LAND_IMPULSE,ge.LAND_MAX);i.landV-=y*Ie(ge.CALM,1,r),this.sound.land?.(Math.min(1,y/ge.LAND_MAX)),this.footstep(0)}this.onGround||(i.fallV=this.vel.y),i.wasGround=this.onGround;let c=Math.sqrt(ge.LAND_K);i.landV+=(-ge.LAND_K*i.land-2*c*i.landV)*t,i.land+=i.landV*t;let l=Math.sqrt(ge.KICK_K);for(let y=0;y<3;y++)i.kickV[y]+=(-ge.KICK_K*i.kick[y]-2*ge.KICK_ZETA*l*i.kickV[y])*t,i.kick[y]+=i.kickV[y]*t;let d=this.onGround&&a>Gn.walk*1.12?1:0;i.fov+=(d*ge.SPRINT_FOV*r-i.fov)*Math.min(1,t*4),i.punch*=Math.exp(-t*5);let u=this.vel.x*Math.cos(this.yaw)-this.vel.z*Math.sin(this.yaw);i.roll+=(-(u/Gn.sprint)*ge.ROLL*r-i.roll)*Math.min(1,t*6);let h=i.bob*r,f=-Math.cos(2*i.phase)*ge.BOB_Y*h,p=Math.sin(i.phase)*ge.BOB_X*h,x=-Math.cos(2*i.phase)*ge.BOB_PITCH*h,g=0,m=0,_=0,v=0;if(this.shake>0){this.shake=Math.max(0,this.shake-t);let y=Math.min(1,this.shake/.3),w=y*y*Ie(ge.CALM,1,r),C=this.time;g=w*ge.SHAKE_PITCH*(Math.sin(C*23)*.6+Math.sin(C*41+1.7)*.4),m=w*ge.SHAKE_YAW*(Math.sin(C*27+.6)*.6+Math.sin(C*47+2.3)*.4),_=w*ge.SHAKE_ROLL*(Math.sin(C*19+2.9)*.6+Math.sin(C*35+.4)*.4),v=w*ge.SHAKE_Y*Math.sin(C*31+1.1)}let M=Math.cos(this.yaw),S=Math.sin(this.yaw);this.camera.position.set(this.pos.x+M*p,this.pos.y+n+f+i.land+v,this.pos.z-S*p),this.camera.rotation.set(this.pitch+x+i.land*.3+i.kick[0]+g,this.yaw+i.kick[1]+m,oo(this.downT)*.7+i.roll+i.kick[2]+_);let b=this.baseFov+i.fov+i.punch*Ie(ge.CALM,1,r);Math.abs(b-i.fovSet)>.02&&(i.fovSet=b,this.camera.fov=b,this.camera.updateProjectionMatrix())}updateRemotePlayers(t,e,n){let i=this.net;for(let[r,a]of this.remote)t[r]||(this.removeAvatar(a),this.remote.delete(r));for(let[r,a]of Object.entries(t)){if(r===i.myId||r.includes(":"))continue;let o=e[r],c=this.remote.get(r),l=o?.char??"groom";c&&c.char!==l&&(this.removeAvatar(c),this.remote.delete(r),c=null),c||(c=this.createAvatar(l),c.group.position.set(a.x,a.y,a.z),this.remote.set(r,c)),this.setAvatarName(c,o?.name??"\u2026");let d=1-Math.exp(-20*n),u=c.group.position.x,h=c.group.position.z;c.group.position.lerp(yi.set(a.x,a.y,a.z),d),c.group.rotation.y=a.yaw??0,c.aim.rotation.x=a.pitch??0;let f=Math.hypot(c.group.position.x-u,c.group.position.z-h)/Math.max(n,.001);c.speed=Ie(c.speed,f,d),c.walk=Ie(c.walk,Math.min(1,f/4),d);let x=(.55+En((c.speed-Gn.walk)/(Gn.sprint-Gn.walk))*.35)*c.walk,g=x>.02?c.speed*Math.PI/(2*nm*x):0;g>id&&(x=Math.min(1,c.speed*Math.PI/(2*nm*id)),g=id),c.stride=x;let m=c.group.position.x-u,_=c.group.position.z-h;c.back=Ie(c.back??0,m*Math.sin(c.group.rotation.y)+_*Math.cos(c.group.rotation.y)>.3*Math.hypot(m,_)?1:0,d),c.walkT+=n*g*(c.back>.5?-1:1),this.poseAvatar(c,a,t[`c:${r}`],n),c.model.userData.tick?.(Math.floor(this.time*_i)/_i)}}createAvatar(t){let e=new se,n=new se,i=td.build(td.ids.includes(t)?t:"groom","act",{rig:!0});i.rotation.y=Math.PI,i.traverse(a=>{if(a.isMesh)for(let o of[a.material].flat())o.userData.ps1||(o.userData.ps1=!0,this.ps1.patch(o))}),n.add(i);let r=new se;return r.position.y=1.4,e.add(n,r),this.scene.add(e),{group:e,body:n,model:i,bones:i.userData.bones,aim:r,char:t,label:null,name:"",walk:0,walkT:0,speed:0,hurt:0,down:0,hp:null}}poseAvatar(t,e,n,i){let r=t.bones;if(!r)return;for(let f of Object.values(r))f.rotation.set(0,0,0);r.root.position.set(0,0,0);let a=Math.floor(this.time*_i)/_i,o=Math.floor(t.walkT*_i*.25)/(_i*.25),c=t.walk,l=En((t.speed-Gn.walk)/(Gn.sprint-Gn.walk)),d=e.pitch??0,u=Math.sin(o),h=t.stride??(.55+l*.35)*c;if(r.thighL.rotation.x=u*h,r.thighR.rotation.x=-u*h,r.shinL.rotation.x=Math.max(0,-Math.cos(o))*(.7+l*.5)*c,r.shinR.rotation.x=Math.max(0,Math.cos(o))*(.7+l*.5)*c,r.armUL.rotation.x=-u*.35*c,r.armUR.rotation.x=u*.35*c,r.torso.rotation.set(.05+l*.2*c-d*.2,u*.08*c,0),r.root.position.y=Math.abs(Math.cos(o))*.05*c,r.torso.rotation.x+=Math.sin(a*2.1)*.02*(1-c),r.head.rotation.x=-d*.5,n){let f=["","light","heavy","push","cork"][n.act]??"",p=f?En(n.actT/1e3/Gr[f].time):0;if(n.act===Ws||n.act===oi){let x=n.act===oi?1.3:1,g=p<.25?Ie(-1.6,-2.5,p/.25):Ie(-2.5,.7,oo(En((p-.25)/.5)));r.armUR.rotation.x=g*x,r.armFR.rotation.x=-.3,n.act===oi&&(r.armUL.rotation.x=g*.8),r.torso.rotation.y=Ie(.45,-.45,oo(p))*x,r.torso.rotation.x+=Math.sin(p*Math.PI)*.25}else if(n.act===Vr){let x=Math.sin(En(p*1.6)*Math.PI);r.armUL.rotation.x=r.armUR.rotation.x=-1.5*x,r.armFL.rotation.x=r.armFR.rotation.x=-.5*(1-x),r.torso.rotation.x+=.3*x}else if(n.act===zd){let x=p<.15?1-p/.15:0;r.armUR.rotation.x=-1.5-d+x*.45,r.armFR.rotation.x=0,r.torso.rotation.x-=x*.1}else if(n.ch>0){let x=En(n.ch/1e3/Mi.heavyCharge);r.armUR.rotation.x=-1.6-x*1.1,r.armUL.rotation.x=-1.2-x*.6,r.torso.rotation.y=.45*x}else n.blk&&(r.armUL.rotation.x=r.armUR.rotation.x=-1.3,r.armFL.rotation.x=r.armFR.rotation.x=-1.1,r.torso.rotation.x+=.1);if(n.held){let x=Math.sin(a*14);r.armUL.rotation.x=-1.4+x*.6,r.armUR.rotation.x=-1.4-x*.6,r.torso.rotation.z=Math.sin(a*9)*.15}t.hp!==null&&n.hp<t.hp&&(t.hurt=1),t.hp=n.hp,t.down=Ie(t.down,n.down||n.kd?1:0,1-Math.exp(-8*i))}if(t.hurt=Math.max(0,t.hurt-i*4),t.hurt>0&&(r.torso.rotation.x-=.45*t.hurt,r.head.rotation.x-=.3*t.hurt,r.armUL.rotation.z+=.4*t.hurt,r.armUR.rotation.z-=.4*t.hurt),t.down>.01){let f=t.down;r.root.rotation.x=-1.45*f,r.root.position.y=.18*f,r.armUL.rotation.z=Ie(r.armUL.rotation.z,1.2,f),r.armUR.rotation.z=Ie(r.armUR.rotation.z,-1.2,f),r.thighL.rotation.x=Ie(r.thighL.rotation.x,-.2,f),r.thighR.rotation.x=Ie(r.thighR.rotation.x,.1,f)}}setAvatarName(t,e){if(t.name===e)return;t.name=e,t.label&&(t.group.remove(t.label),t.label.material.map.dispose(),t.label.material.dispose());let n=Ln(128,(r,a)=>{r.font="bold 20px Rajdhani, system-ui, sans-serif",r.textAlign="center",r.textBaseline="middle",r.lineWidth=4,r.strokeStyle="rgba(0,0,0,0.65)",r.strokeText(e,a/2,a/2),r.fillStyle="#fff",r.fillText(e,a/2,a/2)}),i=new ga(new gr({map:n,depthWrite:!1}));i.scale.set(1.2,1.2,1),i.position.y=2.4,t.label=i,t.group.add(i)}removeAvatar(t){this.scene.remove(t.group),t.model.traverse(e=>{if(e.isMesh){e.geometry.dispose();for(let n of[e.material].flat())n.map?.dispose(),n.dispose()}}),t.label&&(t.label.material.map.dispose(),t.label.material.dispose())}addEffect(t,e,n){this.effects.push({age:0,life:t,update:e,dispose:n})}updateEffects(t){for(let e=this.effects.length-1;e>=0;e--){let n=this.effects[e];n.age+=t;let i=Math.min(n.age/n.life,1);n.update(i,t),i>=1&&(n.dispose(),this.effects.splice(e,1))}}clearEffects(){for(let t of this.effects)t.dispose();this.effects.length=0,this.chunks.length=0}tracer(t,e){let n=new le().setFromPoints([t.clone(),e.clone()]),i=new Zi({color:16773560,transparent:!0,opacity:.9}),r=new vs(n,i);this.scene.add(r),this.addEffect(.12,a=>{i.opacity=.9*(1-a)},()=>{this.scene.remove(r),n.dispose(),i.dispose()})}};var _n=s=>document.getElementById(s),Hc=class{constructor(){this.root=_n("hud"),this.mode=_n("hud-mode"),this.kills=_n("hud-kills"),this.health=_n("hud-health"),this.healthText=_n("hud-health-text"),this.stamina=_n("hud-stamina"),this.weapon=_n("hud-weapon"),this.corks=_n("hud-corks"),this.hit=_n("hitmarker"),this.alertEl=_n("hud-alert"),this.promptEl=_n("hud-prompt"),this.hurtEl=_n("hud-hurt"),this.downEl=_n("hud-down"),this.downText=_n("hud-down-text"),this.last={},this.alertTimer=null,this.downShown=!1;for(let t of["section","obj","obj-meta","objbar","objbar-fill","objbar-text","sub","sub-who","sub-text","drink","drink-kind","drink-why","title","cheers","cheers-text","letterbox","fade","drinks","courage","ido"])this[`$${t.replace(/-(.)/g,(e,n)=>n.toUpperCase())}`]=_n(`hud-${t}`);this.subTimer=null,this.drinkTimer=null,this.drinkQueue=[]}setObjective(t,e,n=""){this.changed("section",t)&&(this.$section.textContent=t),this.changed("obj",e)&&(this.$obj.textContent=e),this.changed("objMeta",n)&&(this.$objMeta.textContent=n)}setObjectiveBar(t,e="",n=!1){let i=t!=null;if(this.changed("objbarOn",i)&&this.$objbar.classList.toggle("hidden",!i),!i)return;let r=Math.round(Math.max(0,Math.min(1,t))*1e3)/10;this.changed("objbar",r)&&(this.$objbarFill.style.width=`${r}%`),this.changed("objbarLabel",e)&&(this.$objbarText.textContent=e),this.changed("objbarBoss",n)&&this.$objbar.classList.toggle("boss",n)}say(t,e){this.$subWho.textContent=`${t}:`,this.$subWho.classList.toggle("other",t!=="Grace"),this.$subText.textContent=e,this.$sub.classList.remove("hidden"),clearTimeout(this.subTimer),this.subTimer=setTimeout(()=>this.$sub.classList.add("hidden"),Math.max(3e3,e.length*65))}drink(t,e){this.drinkQueue.push([t,e]),this.drinkQueue.length===1&&this.nextDrink()}nextDrink(){let[t,e]=this.drinkQueue[0];this.$drinkKind.textContent=t==="shot"?"Shot!":"Sip",this.$drinkWhy.textContent=e,this.$drink.classList.toggle("shot",t==="shot"),this.$drink.classList.remove("hidden","show"),this.$drink.offsetWidth,this.$drink.classList.add("show"),clearTimeout(this.drinkTimer),this.drinkTimer=setTimeout(()=>{this.drinkQueue.shift(),this.drinkQueue.length?this.nextDrink():this.$drink.classList.add("hidden")},2600)}clearDrinks(){this.drinkQueue.length=0,clearTimeout(this.drinkTimer),this.$drink.classList.add("hidden")}setDrinks(t,e){let n=`${t} sip${t===1?"":"s"} \xB7 ${e} shot${e===1?"":"s"}`;this.changed("drinks",n)&&(this.$drinks.textContent=n)}title(t){this.$title.textContent=t,this.$title.classList.remove("hidden","show"),this.$title.offsetWidth,this.$title.classList.add("show")}setCheers(t){let e=t>0;this.changed("cheersOn",e)&&this.$cheers.classList.toggle("hidden",!e),e&&this.changed("cheersS",Math.ceil(t))&&(this.$cheersText.textContent=`Everybody drinks \xB7 ${Math.ceil(t)}`)}setCinematic(t){this.changed("cine",t)&&(this.$letterbox.classList.toggle("hidden",!t),this.root.classList.toggle("cinematic",t))}setFade(t){let e=Math.round(t*100)/100;this.changed("fade",e)&&(this.$fade.style.opacity=e)}setSkills(t,e,n){let i=t>0?`C \xB7 Courage ${Math.ceil(t)}s`:"C \xB7 Liquid Courage";this.changed("cg",i+e)&&(this.$courage.textContent=i,this.$courage.classList.toggle("active",t>0),this.$courage.classList.toggle("used",e&&t<=0)),this.changed("ido",n)&&this.$ido.classList.toggle("used",!!n)}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}changed(t,e){return this.last[t]===e?!1:(this.last[t]=e,!0)}setMode(t){this.mode.textContent=t}setKills(t){this.changed("kills",t)&&(this.kills.textContent=t)}setHealth(t,e){this.changed("hp",t)&&(this.health.style.width=`${Math.min(100,100*t/e)}%`,this.health.classList.toggle("low",t<=e*.3),this.healthText.textContent=t)}setStamina(t,e){this.changed("st",t)&&(this.stamina.style.width=`${100*t/e}%`,this.stamina.classList.toggle("low",t<25))}setWeapon(t,e,n,i="Cork gun"){let r=t===1?i:"Champagne bottle";this.changed("w",r)&&(this.weapon.textContent=r),this.changed("corks",e)|this.changed("corkMax",n)&&this.corks.replaceChildren(...Array.from({length:n},(a,o)=>{let c=document.createElement("i");return o<e&&(c.className="on"),c}))}hitmarker(t){this.hit.classList.remove("show","kill"),this.hit.offsetWidth,this.hit.classList.add("show"),t&&this.hit.classList.add("kill")}alert(t,e){this.alertEl.textContent=t,this.alertEl.classList.add("show"),clearTimeout(this.alertTimer),this.alertTimer=setTimeout(()=>this.alertEl.classList.remove("show"),e*1e3)}prompt(t){this.changed("prompt",t)&&(this.promptEl.textContent=t??"",this.promptEl.classList.toggle("hidden",!t))}hurt(){this.hurtEl.classList.remove("show"),this.hurtEl.offsetWidth,this.hurtEl.classList.add("show")}setDown(t,e=""){this.downShown=t,this.downEl.classList.toggle("hidden",!t),e&&(this.downText.textContent=e)}};var ad=[.16,.16,.14,.5,.06,.1],FM=.42,OM=14,Gc=class{constructor(){this.ctx=null,this.volume=.6,this.ear={x:0,z:0,yaw:0},this.at=null,this.chain=void 0,this.placed=0,this.placedT=0}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);let e=this.ctx.sampleRate*.5;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let n=this.noise.getChannelData(0);for(let i=0;i<e;i++)n[i]=Math.random()*2-1;this.buildRoom(),this.buildNight()}this.ctx.state==="suspended"&&this.ctx.resume()}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}noiseBurst(t,e,n,i,r){let a=this.dest();if(!a)return;let o=this.ctx.createBufferSource();o.buffer=this.noise;let c=this.ctx.createBiquadFilter();c.type=n,c.frequency.value=i;let l=this.ctx.createGain();l.gain.setValueAtTime(r,t),l.gain.exponentialRampToValueAtTime(.001,t+e),o.connect(c).connect(l).connect(a),o.start(t),o.stop(t+e)}tone(t,e,n,i,r,a){let o=this.dest();if(!o)return;let c=this.ctx.createOscillator();c.type=e,c.frequency.setValueAtTime(n,t),c.frequency.exponentialRampToValueAtTime(i,t+r);let l=this.ctx.createGain();l.gain.setValueAtTime(a,t),l.gain.exponentialRampToValueAtTime(.001,t+r),c.connect(l).connect(o),c.start(t),c.stop(t+r)}buildRoom(){let t=this.ctx,e=t.sampleRate,n=Math.floor(e*1.7),i=t.createBuffer(2,n,e);for(let r=0;r<2;r++){let a=i.getChannelData(r);for(let o=0;o<n;o++){let c=o/e;a[o]=(Math.random()*2-1)*Math.exp(-c*3.2)*(c<.012?c/.012:1)}}this.verb=t.createConvolver(),this.verb.buffer=i,this.verbIn=t.createGain(),this.verbIn.gain.value=ad[0],this.verbIn.connect(this.verb).connect(this.master),this.bus=t.createGain(),this.bus.connect(this.master),this.bus.connect(this.verbIn)}listen(t,e,n){this.ear.x=t,this.ear.z=e,this.ear.yaw=n}place(t,e){this.at=t==null?null:{x:t,z:e},this.chain=void 0}hear(t,e){let n=t-this.ear.x,i=e-this.ear.z,r=Math.hypot(n,i),a=Math.pow(1+Math.max(0,r-2)/8,-1.2),c=(r>.01?(n*Math.cos(this.ear.yaw)-i*Math.sin(this.ear.yaw))/r:0)*Math.min(1,r/3)*.85;return[a,c,Math.max(700,2e4*Math.exp(-r/18)),r]}dest(){if(!this.at)return this.bus??this.master;if(this.chain!==void 0)return this.chain;let t=this.ctx,e=t.currentTime;e-this.placedT>.25&&(this.placedT=e,this.placed=0);let[n,i,r,a]=this.hear(this.at.x,this.at.z);if(n<.02||++this.placed>OM)return this.chain=null;let o=t.createGain();o.gain.value=n;let c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=r,o.connect(c);let l=c;if(t.createStereoPanner){let u=t.createStereoPanner();u.pan.value=i,l=l.connect(u)}l.connect(this.master);let d=t.createGain();return d.gain.value=Math.min(1.2,.6+a/30),l.connect(d).connect(this.verbIn),this.chain=o}buildNight(){let t=this.ctx,e=t.sampleRate,n=e*4,i=t.createBuffer(1,n,e),r=i.getChannelData(0);for(let h=0;h<n;h++)r[h]=Math.random()*2-1;this.night=t.createGain(),this.night.connect(this.master);let a=(h,f,p)=>{let x=t.createBufferSource();x.buffer=i,x.loop=!0,x.loopStart=Math.random()*2;let g=t.createBiquadFilter();g.type=h,g.frequency.value=f,p&&(g.Q.value=p);let m=t.createGain();return m.gain.value=0,x.connect(g).connect(m).connect(this.night),x.start(0,Math.random()*3),{f:g,g:m}};this.rumble=a("lowpass",160),this.hiss=a("bandpass",1100,.7),this.water=a("lowpass",520);let o=t.createOscillator();o.frequency.value=.13;let c=t.createGain();c.gain.value=.012,o.connect(c).connect(this.hiss.g.gain),o.start(),this.hum=t.createGain(),this.hum.gain.value=0;let l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=260;for(let[h,f]of[[60,1],[120,.5]]){let p=t.createOscillator();p.type="sawtooth",p.frequency.value=h;let x=t.createGain();x.gain.value=f,p.connect(x).connect(l),p.start()}l.connect(this.hum).connect(this.night),this.mutter=t.createGain(),this.mutter.gain.value=0;let d=t.createBiquadFilter();d.type="lowpass",d.frequency.value=340,d.Q.value=2,this.mutterF=d;for(let h of[82,97,113]){let f=t.createOscillator();f.type="sawtooth",f.frequency.value=h;let p=t.createOscillator();p.frequency.value=.7+Math.random();let x=t.createGain();x.gain.value=4,p.connect(x).connect(f.frequency),f.connect(d),f.start(),p.start()}let u=d.connect(this.mutter);t.createStereoPanner&&(this.mutterPan=t.createStereoPanner(),u=u.connect(this.mutterPan)),u.connect(this.night),u.connect(this.verbIn),this.scene={sec:-1,under:!1,out:!1},this.nextSiren=t.currentTime+20+Math.random()*25}setScene(t,e,n){if(!this.night)return;let i=this.scene,r=this.ctx.currentTime;if(t!==i.sec||e!==i.under||n!==i.out){let a=(l,d,u=.8)=>l.setTargetAtTime(d,r,u),o=t<=2,c=t===4||t===5;a(this.verbIn.gain,e?FM:ad[t]??ad[0]),a(this.rumble.g.gain,t===3?.09:e?.05:.07),a(this.rumble.f.frequency,e||t===3?110:160),a(this.hiss.g.gain,e?.004:o?.02:c?.03:.008),a(this.water.g.gain,t===4?.07:t===5?.035:0),a(this.hum.gain,n?0:o?.006:t===3?.012:.002,n?.05:.3),i.sec=t,i.under=e,i.out=n}t<=2&&!e&&r>this.nextSiren&&(this.nextSiren=r+35+Math.random()*45,this.siren())}hordeNear(t,e,n){if(!this.mutter)return;let i=this.ctx.currentTime,[,r]=this.hear(e,n);this.mutter.gain.setTargetAtTime(Math.min(.05,t*.016),i,.4),this.mutterF.frequency.setTargetAtTime(260+Math.min(1,t/3)*260,i,.4),this.mutterPan?.pan.setTargetAtTime(r*Math.min(1,t),i,.3)}duck(t=.25,e=.6){if(!this.night)return;let n=this.night.gain,i=this.ctx.currentTime;n.cancelScheduledValues(i),n.setValueAtTime(n.value,i),n.linearRampToValueAtTime(t,i+.04),n.setValueAtTime(t,i+e),n.linearRampToValueAtTime(1,i+e+1.2)}siren(){let t=this.ctx,e=t.currentTime,n=t.createOscillator();n.type="triangle",n.frequency.setValueAtTime(620,e);for(let o=0;o<6;o++)n.frequency.linearRampToValueAtTime(880,e+o*1.1+.55),n.frequency.linearRampToValueAtTime(620,e+o*1.1+1.1);let i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=900;let r=t.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(.012,e+2),r.gain.exponentialRampToValueAtTime(1e-4,e+6.6);let a=n.connect(i).connect(r);if(t.createStereoPanner){let o=t.createStereoPanner();o.pan.value=Math.random()<.5?-.6:.6,a=a.connect(o)}a.connect(this.night),a.connect(this.verbIn),n.start(e),n.stop(e+6.7)}step(t="hard",e=1){if(!this.ctx)return;this.place(null);let n=this.ctx.currentTime,i=.9+Math.random()*.2,r=.11*e;t==="wood"?(this.tone(n,"sine",140*i,70,.07,r*.9),this.noiseBurst(n,.05,"bandpass",600*i,r*.7)):t==="metal"?(this.noiseBurst(n,.04,"bandpass",2400*i,r*.6),this.tone(n,"triangle",760*i,700,.09,r*.12)):(this.noiseBurst(n,.035,"bandpass",1500*i,r*.6),this.tone(n,"sine",110*i,60,.05,r*.5))}land(t=1){if(!this.ctx)return;this.place(null);let e=this.ctx.currentTime,n=Math.min(1,.35+t*.35);this.tone(e,"sine",95,38,.16,.35*n),this.noiseBurst(e,.09,"lowpass",700,.25*n)}clunk(t,e,n=0){if(!this.ctx)return;this.place(t,e);let i=this.ctx.currentTime+n;this.noiseBurst(i,.06,"bandpass",900,.35),this.tone(i,"square",140,90,.08,.05),this.tone(i+.02,"sine",4200,4100,.25,.012),this.place(null)}swoosh(t=1){if(!this.ctx)return;let e=this.dest();if(!e)return;let n=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noise;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.Q.value=1.4,r.frequency.setValueAtTime(900/t,n),r.frequency.exponentialRampToValueAtTime(2600/t,n+.12*t);let a=this.ctx.createGain();a.gain.setValueAtTime(.001,n),a.gain.exponentialRampToValueAtTime(.32*t,n+.05),a.gain.exponentialRampToValueAtTime(.001,n+.18*t),i.connect(r).connect(a).connect(e),i.start(n),i.stop(n+.2*t)}thwack(t=1,e=1){if(!this.ctx)return;let n=this.ctx.currentTime;this.tone(n,"sine",170/t,55,.12,.7*e),this.noiseBurst(n,.07,"lowpass",1400,.45*e)}squelch(t=1){if(!this.ctx)return;let e=this.ctx.currentTime;this.noiseBurst(e,.22,"bandpass",700,.6*t),this.tone(e,"sawtooth",240,60,.16,.12*t),this.tone(e+.03,"square",1250,1250,.05,.05*t)}push(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"sine",110,40,.25,.6),this.noiseBurst(t,.2,"lowpass",500,.5)}block(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"triangle",1900,1700,.09,.18),this.noiseBurst(t,.05,"highpass",3e3,.25)}guardBreak(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"square",420,120,.25,.15)}cork(t=1){if(!this.ctx)return;let e=this.ctx.currentTime;this.tone(e,"sine",900,180,.06,.6*t),this.noiseBurst(e,.09,"highpass",1800,.4*t),this.noiseBurst(e+.04,.35,"highpass",5e3,.08*t)}hurt(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"sawtooth",210,120,.14,.14),this.noiseBurst(t,.06,"lowpass",900,.3)}down(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"sawtooth",330,80,.9,.18),this.tone(t+.1,"sine",160,50,.9,.3)}windup(t=0,e=1){if(!this.ctx)return;let n=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.setValueAtTime(150,n),i.frequency.exponentialRampToValueAtTime(300,n+.18);let r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=1100;let a=this.ctx.createGain();a.gain.setValueAtTime(.001,n),a.gain.exponentialRampToValueAtTime(.16*e,n+.05),a.gain.exponentialRampToValueAtTime(.001,n+.22);let o=a;if(this.ctx.createStereoPanner){let c=this.ctx.createStereoPanner();c.pan.value=Math.max(-1,Math.min(1,t)),a.connect(c),o=c}i.connect(r).connect(a),o.connect(this.master),i.start(n),i.stop(n+.24)}horde(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e=0;e<4;e++)this.tone(t+e*.08,"sawtooth",95+e*13,70+e*9,1.2,.05);this.noiseBurst(t,1.1,"lowpass",400,.25)}refill(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,"triangle",700,700,.06,.15),this.tone(t+.08,"triangle",1050,1050,.08,.15)}sfx(t,e=1){if(!this.ctx)return;let n=this.ctx.currentTime;switch(t){case"honk":this.tone(n,"square",420,410,.35,.08*e),this.tone(n,"square",520,515,.35,.06*e);break;case"horn":for(let i of[220,277,330])this.tone(n,"sawtooth",i,i*.98,1.4,.05*e);break;case"boom":this.noiseBurst(n,.6,"lowpass",500,.6*e),this.tone(n,"sine",90,35,.6,.35*e);break;case"clang":this.tone(n,"square",900,860,.18,.07*e),this.tone(n,"triangle",1350,1300,.25,.06*e);break;case"clink":this.tone(n,"sine",1800,1790,.2,.12),this.tone(n+.07,"sine",2400,2390,.25,.09);break;case"cheers":for(let i=0;i<3;i++)this.tone(n+i*.09,"sine",1600+i*300,1590+i*300,.25,.1);break;case"checkpoint":this.tone(n,"triangle",523,523,.12,.15),this.tone(n+.12,"triangle",784,784,.2,.15);break;case"alarm":this.tone(n,"square",880,660,.2,.05*e);break;case"slam":this.noiseBurst(n,.4,"lowpass",300,.5*e),this.tone(n,"sine",70,30,.5,.4*e);break;case"power":this.tone(n,"sawtooth",60,240,1.2,.08);break;case"powerdown":this.noiseBurst(n,.12,"lowpass",900,.4),this.tone(n,"sawtooth",240,35,1.4,.09),this.tone(n,"sine",120,30,1.6,.12);break}}};var am;function Un(s,t=3.4){let e=document.getElementById("toast");e.textContent=s,e.classList.add("show"),clearTimeout(am),am=setTimeout(()=>e.classList.remove("show"),3400)}var od=["EU West","EU East","NA East","NA West","South America","Asia","Oceania"],om={direct:{label:"Direct",hint:"Peer-to-peer connection to the host"},relayed:{label:"Relayed",hint:"Traffic goes through a relay node"},unknown:{label:"\u2014",hint:"Known once you join: direct (peer-to-peer) or relayed"}},kM='<svg class="lock" viewBox="0 0 16 16" aria-label="Password protected"><path fill="currentColor" d="M5 7V5a3 3 0 0 1 6 0v2h1a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1zm1.5 0h3V5a1.5 1.5 0 0 0-3 0v2z"/></svg>',Vc=class{constructor(t,{browse:e,onJoin:n}){this.root=t,this.browse=e,this.onJoin=n,this.panel=t.querySelector(".panel"),this.tbody=t.querySelector("tbody"),this.headers=[...t.querySelectorAll("th[data-sort]")];let i=r=>t.querySelector(`[data-browser="${r}"]`);this.search=i("search"),this.region=i("region"),this.hideFull=i("hide-full"),this.hideEmpty=i("hide-empty"),this.refreshBtn=i("refresh"),this.joinBtn=i("join"),this.password=i("password"),this.status=i("status"),this.servers=[],this.selectedId=null,this.sort={key:"players",dir:-1},this.loading=!1;for(let r of this.headers)r.addEventListener("click",()=>{let a=r.dataset.sort;this.sort=this.sort.key===a?{key:a,dir:-this.sort.dir}:{key:a,dir:a==="players"?-1:1},this.render()});for(let r of od)this.region.add(new Option(r,r));this.search.addEventListener("input",()=>this.render()),this.region.addEventListener("change",()=>this.render()),this.hideFull.addEventListener("change",()=>this.render()),this.hideEmpty.addEventListener("change",()=>this.render()),this.refreshBtn.addEventListener("click",()=>this.refresh()),this.joinBtn.addEventListener("click",()=>this.join()),this.password.addEventListener("keydown",r=>{r.key==="Enter"&&this.join()}),this.tbody.addEventListener("click",r=>{let a=r.target.closest("tr[data-id]");a&&this.select(a.dataset.id)}),this.tbody.addEventListener("dblclick",r=>{r.target.closest("tr[data-id]")&&this.join()}),this.tbody.addEventListener("keydown",r=>{let a=r.target.closest("tr[data-id]");if(a&&(r.key==="Enter"&&this.join(),r.key==="ArrowDown"||r.key==="ArrowUp")){r.preventDefault();let o=r.key==="ArrowDown"?a.nextElementSibling:a.previousElementSibling;o?.dataset.id&&(this.select(o.dataset.id),o.focus())}})}async refresh(){if(this.loading)return;this.loading=!0,this.panel.classList.add("loading"),this.refreshBtn.disabled=!0,this.joinBtn.disabled=!0;let t=n=>{this.status.textContent=n,this.showMessage(n)};t("Searching for games\u2026");let e=null;try{this.servers=await this.browse(t)}catch(n){console.warn("browse failed:",n),e=n,this.servers=[]}this.servers.some(n=>n.id===this.selectedId)||(this.selectedId=null),this.loading=!1,this.panel.classList.remove("loading"),this.refreshBtn.disabled=!1,this.render(),e&&(this.showMessage(e.message??String(e)),this.status.textContent="Not connected to NET")}visibleServers(){let t=this.search.value.trim().toLowerCase(),{key:e,dir:n}=this.sort;return this.servers.filter(i=>!t||i.name.toLowerCase().includes(t)).filter(i=>!this.region.value||i.region===this.region.value).filter(i=>!(this.hideFull.checked&&i.players>=i.max)).filter(i=>!(this.hideEmpty.checked&&i.players===0)).sort((i,r)=>{let a=i[e],o=r[e];return(typeof a=="string"?a.localeCompare(o):a-o)*n||i.name.localeCompare(r.name)})}render(){if(this.loading)return;for(let n of this.headers)n.dataset.sort===this.sort.key?n.setAttribute("aria-sort",this.sort.dir>0?"ascending":"descending"):n.removeAttribute("aria-sort");let t=this.visibleServers();t.some(n=>n.id===this.selectedId)||(this.selectedId=null),t.length===0?this.showMessage(this.servers.length?"No games match your filters.":"No games found. Try refreshing, or host your own."):this.tbody.replaceChildren(...t.map(n=>this.row(n)));let e=this.servers.reduce((n,i)=>n+i.players,0);this.status.textContent=`${t.length} of ${this.servers.length} games \xB7 ${e} players online`,this.updateJoin()}row(t){let e=document.createElement("tr");e.dataset.id=t.id,e.tabIndex=0;let n=t.players>=t.max;e.classList.toggle("full",n),e.classList.toggle("selected",t.id===this.selectedId);let i=document.createElement("td"),r=document.createElement("span");r.className="server-name",r.textContent=t.name,t.locked&&r.insertAdjacentHTML("afterbegin",kM),i.append(r);let a=document.createElement("td"),o=document.createElement("span");o.className="region-tag",o.textContent=t.region,a.append(o);let c=document.createElement("td");c.textContent=t.map;let l=document.createElement("td");l.className="num",l.textContent=`${t.players} / ${t.max}`;let d=document.createElement("span");d.className="pips";for(let p=0;p<t.max;p++){let x=document.createElement("i");p<t.players&&(x.className="on"),d.append(x)}l.append(d);let u=document.createElement("td"),h=document.createElement("span"),f=om[t.route]??om.unknown;return h.className=`route ${t.route}`,h.textContent=f.label,h.title=f.hint,u.append(h),e.append(i,a,c,l,u),e}showMessage(t){let e=document.createElement("tr");e.className="message";let n=document.createElement("td");n.colSpan=5,n.textContent=t,e.append(n),this.tbody.replaceChildren(e)}select(t){this.selectedId=t;for(let e of this.tbody.querySelectorAll("tr[data-id]"))e.classList.toggle("selected",e.dataset.id===t);this.updateJoin()}updateJoin(){let t=this.servers.find(n=>n.id===this.selectedId);this.joinBtn.disabled=!t;let e=!!t?.locked;e!==!this.password.classList.contains("hidden")&&(this.password.classList.toggle("hidden",!e),this.password.value="")}join(){let t=this.servers.find(e=>e.id===this.selectedId);if(t){if(t.players>=t.max){Un(`"${t.name}" is full.`);return}if(t.locked&&!this.password.value){Un(`"${t.name}" needs a password.`),this.password.focus();return}this.onJoin(t,this.password.value)}}};var lm={sensitivity:s=>`${s.toFixed(1)}\xD7`,fov:s=>`${s}\xB0`,volume:s=>`${s}%`,motion:s=>s===0?"Calm":`${s}%`},BM=[["groom","Jamal the Groom"],["bestman","Best Man"],["manager","Venue Manager"],["crasher","Wedding Crasher"],["photo","Photographer"],["caterer","Caterer"],["dj","Wedding DJ"]],Wc=class{constructor({settings:t,onSolo:e,onResume:n,onQuit:i,onSettingsChange:r,onHost:a,onJoin:o,browse:c,onRoomHost:l,onRoomJoin:d}){this.root=document.getElementById("menus"),this.screens=new Map([...this.root.querySelectorAll(".screen")].map(m=>[m.dataset.screen,m])),this.stack=[],this.browser=new Vc(this.screens.get("servers"),{browse:c,onJoin:o});let u={play:()=>this.push("mode"),settings:()=>this.push("settings"),controls:()=>this.push("controls"),coop:()=>{new URLSearchParams(location.search).has("net")?(this.push("servers"),this.browser.refresh()):this.push("room")},roomHost:()=>l(),host:()=>this.push("host"),back:()=>this.back(),solo:e,resume:n,quit:i};this.root.addEventListener("click",m=>{let _=m.target.closest("[data-action]");_&&!_.disabled&&u[_.dataset.action]?.()}),document.addEventListener("keydown",m=>{m.key==="Escape"&&this.stack.length>1&&this.back()});let h=this.root.querySelector("[data-room-form]"),f=h.querySelector('input[name="code"]');f.addEventListener("input",()=>{f.value=f.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,4)}),h.addEventListener("submit",m=>{m.preventDefault(),d(f.value)});let p=this.root.querySelector("[data-region-options]");for(let m of od)p.add(new Option(m,m));this.root.querySelector("[data-host-form]").addEventListener("submit",m=>{m.preventDefault();let _=new FormData(m.target);a({name:_.get("name").trim()||"My co-op game",maxPlayers:Number(_.get("maxPlayers"))||4,map:_.get("map"),region:_.get("region"),password:_.get("password"),friendlyFire:_.get("friendlyFire")==="on"})});let x=this.root.querySelector("[data-char-pick]");for(let[m,_]of BM){let v=document.createElement("button");v.type="button",v.className="char-btn",v.textContent=_,v.dataset.char=m,v.addEventListener("click",()=>{t.character=m;for(let M of x.children)M.classList.toggle("on",M.dataset.char===m);r(t)}),v.classList.toggle("on",t.character===m),x.append(v)}let g=this.screens.get("settings").querySelector('input[name="playerName"]');g.value=t.playerName,g.addEventListener("input",()=>{t.playerName=g.value,r(t)});for(let m of this.screens.get("settings").querySelectorAll('input[type="checkbox"]'))m.checked=!!t[m.name],m.addEventListener("change",()=>{t[m.name]=m.checked,r(t)});for(let m of this.screens.get("settings").querySelectorAll('input[type="range"]')){let _=m.parentElement.querySelector("output"),v=m.name;m.value=t[v],_.textContent=lm[v](t[v]),m.addEventListener("input",()=>{t[v]=Number(m.value),_.textContent=lm[v](t[v]),r(t)})}}get current(){return this.stack[this.stack.length-1]??null}show(t){this.stack=[t],this.render()}push(t){this.stack.push(t),this.render()}back(){this.stack.length<2||(this.stack.pop(),this.render())}hide(){this.stack=[],this.render()}render(){let t=this.current;for(let[e,n]of this.screens)n.classList.toggle("active",e===t);this.root.classList.toggle("visible",t!==null),t&&this.screens.get(t).querySelector(".menu-list button, .mode-card, .btn")?.focus({preventScroll:!0})}};var Xc=(s,t)=>(s/1024/t).toFixed(1),zM=s=>s==null?"\u2026":`${s} ms`,ks=(s,t)=>String(s).slice(0,t).padEnd(t),Fn=(s,t)=>String(s).slice(0,t).padStart(t),ld=s=>String(s).replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]),HM={gathering:"trying",open:"trying",iceTimeout:"ice timeout",udpBlocked:"udp blocked",failed:"failed"},qc=class{constructor({net:t,session:e,player:n}){this.get={net:t,session:e,player:n},this.el=document.createElement("aside"),this.el.className="net-debug hidden",this.el.setAttribute("aria-label","Network debug"),this.text=document.createElement("pre"),this.map=new hd,this.below=document.createElement("pre"),this.el.append(this.text,this.map.canvas,this.below),document.body.append(this.el),this.timer=null,this.watched=null,this.last=null,this.frames=0,this.slowest=0,this.fps=0,this.frameMs=0}get open(){return this.timer!==null}toggle(){this.open?this.close():this.show()}show(){this.el.classList.remove("hidden"),this.map.start(),this.last=null,this.timer=setInterval(()=>this.render(),500);let t=performance.now(),e=n=>{this.open&&(this.frames++,this.slowest=Math.max(this.slowest,n-t),t=n,requestAnimationFrame(e))};requestAnimationFrame(e),this.render()}close(){clearInterval(this.timer),this.timer=null,this.map.stop(),this.watch(null),this.el.classList.add("hidden")}watch(t){this.watched!==t&&(this.watched?.watch?.(!1),this.watched=t,t?.watch?.(!0))}render(){let t=performance.now(),e=this.get.net(),n=this.get.session();this.watch(n);let i=this.last?(t-this.last.at)/1e3:0;i&&(this.fps=Math.round(this.frames/i),this.frameMs=this.frames?i*1e3/this.frames:0);let r=!!i,a=this.slowest;this.frames=0,this.slowest=0;let o=e?.netInfo?.()??null,c=n?.netStats?.()??null,l=[],d=x=>l.push(`<b>${ld(x)}</b>`),u=(x,g)=>l.push(`<i>${ks(x,10)}</i>${ld(g)}`);d("NET DEBUG"),u("fps",r?`${this.fps} \xB7 a frame every ${this.frameMs.toFixed(1)} ms, the slowest ${a.toFixed(1)}`:"\u2026"),o?(u("anchor",o.anchor.replace(/^https?:\/\//,"")),u("node",o.node?`${o.node} (${o.lost?`session lost: ${o.lost}`:"connected"})`:o.connecting?"connecting\u2026":"not connected")):u("net","not loaded (opens with co-op)");let h=this.last?.peers??new Map,f=new Map;if(c){let x=c.role==="host";if(l.push(""),d(`GAME \xB7 ${x?"HOSTING":"JOINED"} \xB7 ${c.game}`),u("me",`${this.get.player()} \xB7 ${c.id.slice(0,8)}${x?" \xB7 hosts the game":""}`),x){let v=Object.entries(c.dropped??{}).filter(([,M])=>M);u("netcode",`tick ${c.tick} at 30 Hz \xB7 dropped ${v.length?v.map(([M,S])=>`${M} ${S}`).join(", "):"none"}`),c.sendError&&u("send error",c.sendError)}else{let v=c.netcode;u("netcode",`${v.snapshots} snapshots (${v.lateSnapshots} late, ${v.partialSnapshots} partial) \xB7 ${v.corrections} corrections \xB7 ${v.pendingInputs} inputs waiting`),v.lastError&&u("error",v.lastError)}if(x){let v=c.peers.filter(M=>M.direct).length;u("players",`${c.peers.length+1} in the game \xB7 ${v} direct, ${c.peers.length-v} relayed`)}l.push(""),l.push(`<i>${ks(x?"player":"host",15)}${ks("link",22)}${Fn("latency",8)}${Fn("jitter",7)}${Fn("heard",8)}${Fn("up kB/s",9)}${Fn("down",7)}</i>`);let g=0,m=0;for(let v of c.peers){let M=h.get(v.id),S=M&&i?(v.outB-M.outB)/i:null,b=M&&i?(v.inB-M.inB)/i:null;g+=S??0,m+=b??0,f.set(v.id,v);let y=`${v.name??v.id.slice(0,6)}${v.id===c.host?"*":""}`,w=v.direct?"direct":v.stream?v.attempt&&v.attempt!=="open"&&v.attempt!=="gathering"?`relayed (${HM[v.attempt]??v.attempt})`:"relayed":"no link";l.push(`${ks(y,15)}<span class="${v.direct?"ok":"warn"}">${ks(w,22)}</span>${Fn(zM(v.rtt),8)}${Fn(v.jitter==null?"":`${v.jitter}`,7)}${Fn(v.heard==null?"\u2014":`${v.heard}`,8)}${Fn(S==null?"\u2026":Xc(S,1),9)}${Fn(b==null?"\u2026":Xc(b,1),7)}`)}c.peers.length?c.peers.length>1&&l.push(`<i>${ks("total",60)}</i>${Fn(Xc(g,1),9)}${Fn(Xc(m,1),7)}`):l.push("(nobody else yet)"),l.push(`<i>* hosts the game \xB7 latency: median round trip${x?", as each player measures it":""} \xB7 heard: ms since its last frame</i>`),l.push("<i>relayed: through the anchor, slower (the direct attempt in brackets, if it ended)</i>"),l.push("<i>players link to the host only: it runs the game (see js/net.js)</i>");let _=c.peers.reduce((v,M)=>({inB:v.inB+M.inB,outB:v.outB+M.outB,inN:v.inN+M.inN,outN:v.outN+M.outN}),{inB:0,outB:0,inN:0,outN:0});u("all told",`up ${(_.outB/1048576).toFixed(2)} MB in ${_.outN} frames \xB7 down ${(_.inB/1048576).toFixed(2)} MB in ${_.inN}`)}else o&&(l.push(""),u("game","not in one"));let p=[];for(let[x,g]of[["NODE",o?.counters],["RTC",o?.rtc]]){let m=Object.entries(g??{});if(m.length){p.length&&p.push(""),p.push(`<b>${ld(`${x} \xB7 counters not zero`)}</b>`);for(let[_,v]of m)p.push(`${ks(_,34)}${Fn(v,12)}`)}}this.below.innerHTML=(p.length?`
`:"")+p.join(`
`),this.text.innerHTML=l.join(`
`),this.map.update(c&&n?.meshView?n.meshView():null),this.last={at:t,peers:f}}},Bs="196, 255, 61",GM="224, 180, 74",cd=250,hd=class{constructor(){this.canvas=document.createElement("canvas"),this.canvas.className="net-map hidden",this.ctx=this.canvas.getContext("2d"),this.view=null,this.pos=new Map,this.raf=null,this.t0=performance.now()}start(){if(this.raf!==null)return;let t=()=>{this.raf=requestAnimationFrame(t),this.step(),this.draw()};this.raf=requestAnimationFrame(t)}stop(){this.raf!==null&&cancelAnimationFrame(this.raf),this.raf=null}update(t){if(this.view=t,this.canvas.classList.toggle("hidden",!t),!t)return;let e=this.width();t.nodes.forEach((n,i)=>{if(this.pos.has(n.tag))return;let r=i/Math.max(1,t.nodes.length)*Math.PI*2;this.pos.set(n.tag,{x:e/2+Math.cos(r)*60,y:cd/2+Math.sin(r)*50,vx:0,vy:0})});for(let n of this.pos.keys())t.nodes.some(i=>i.tag===n)||this.pos.delete(n)}width(){return Math.max(260,this.canvas.clientWidth||360)}step(){let t=this.view;if(!t)return;let e=this.width(),n=cd,i=30,r=t.nodes.map(h=>this.pos.get(h.tag)).filter(Boolean),a=Math.max(30,...t.edges.map(h=>h.ms??0)),o=Math.min(e,n-i)*.72,c=h=>56+h/a*(o-56),l=(h,f,p,x)=>{let g=f.x-h.x,m=f.y-h.y,_=Math.hypot(g,m)||.01,v=x*(_-p)/_;h.vx+=g*v,h.vy+=m*v,f.vx-=g*v,f.vy-=m*v};for(let h of t.edges){let f=this.pos.get(h.a),p=this.pos.get(h.b);f&&p&&h.ms!==null&&l(f,p,c(h.ms),.02)}for(let h=0;h<r.length;h++)for(let f=h+1;f<r.length;f++){let p=r[h],x=r[f];Math.hypot(x.x-p.x,x.y-p.y)<64&&l(p,x,64,.03)}let d=0,u=0;for(let h of r)h.vx*=.82,h.vy*=.82,h.x+=h.vx,h.y+=h.vy,d+=h.x/r.length,u+=h.y/r.length;for(let h of r)h.x=Math.min(e-40,Math.max(40,h.x+(e/2-d)*.1)),h.y=Math.min(n-26,Math.max(i+18,h.y+((n+i)/2-u)*.1))}draw(){let t=this.view;if(!t)return;let e=this.width(),n=cd,i=Math.min(2,window.devicePixelRatio||1);(this.canvas.width!==Math.round(e*i)||this.canvas.height!==Math.round(n*i))&&(this.canvas.width=Math.round(e*i),this.canvas.height=Math.round(n*i),this.canvas.style.height=`${n}px`);let r=this.ctx,a=performance.now()-this.t0;r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,e,n),r.fillStyle="#0d100d",r.fillRect(0,0,e,n),r.strokeStyle="rgba(45, 53, 44, 0.45)",r.lineWidth=1,r.beginPath();for(let l=.5;l<e;l+=24)r.moveTo(l,26),r.lineTo(l,n);for(let l=26.5;l<n;l+=24)r.moveTo(0,l),r.lineTo(e,l);r.stroke(),r.font='600 10px "JetBrains Mono", ui-monospace, monospace',r.textBaseline="middle",r.fillStyle=`rgb(${Bs})`,r.fillText("\u25B8",8,13),r.fillStyle="#6b7568",r.fillText("MESH.LATENCY",20,13);let o="DIRECT \u2500  RELAYED \u2504";r.fillText(o,e-8-r.measureText(o).width,13),r.strokeStyle="rgba(45, 53, 44, 0.9)",r.beginPath(),r.moveTo(0,26.5),r.lineTo(e,26.5),r.stroke();let c=[...t.edges].sort((l,d)=>Number(l.mine)-Number(d.mine));for(let l of c){let d=this.pos.get(l.a),u=this.pos.get(l.b);if(!d||!u)continue;let h=l.direct?Bs:GM;r.strokeStyle=`rgba(${h}, ${l.mine?.9:.35})`,r.lineWidth=l.mine?1.6:1,r.setLineDash(l.direct?l.mine?[6,5]:[]:[3,4]),r.lineDashOffset=l.mine?-a/40:0,r.beginPath(),r.moveTo(d.x,d.y),r.lineTo(u.x,u.y),r.stroke(),r.setLineDash([]);let f=(d.x+u.x)/2,p=(d.y+u.y)/2,x=l.ms===null?"\u2026":`${l.ms} ms`;r.font='10px "JetBrains Mono", ui-monospace, monospace';let g=r.measureText(x).width+6;if(r.fillStyle="rgba(13, 16, 13, 0.85)",r.fillRect(f-g/2,p-7,g,14),r.fillStyle=l.mine?`rgb(${h})`:`rgba(${h}, 0.6)`,r.fillText(x,f-g/2+3,p),l.mine){let m=this.pos.get(l.a===t.nodes[0].tag?l.a:l.b),_=m===d?u:d,v=900+(l.ms??50)*12,M=a%v/v,S=M<.5?M*2:2-M*2;r.fillStyle=`rgb(${h})`,r.beginPath(),r.arc(m.x+(_.x-m.x)*S,m.y+(_.y-m.y)*S,3,0,Math.PI*2),r.fill()}}for(let l of t.nodes){let d=this.pos.get(l.tag);if(!d)continue;let u=l.me?8:6.5;r.strokeStyle=`rgba(${Bs}, ${l.leads?.55:.22})`,r.lineWidth=1,r.beginPath(),r.arc(d.x,d.y,u+7,0,Math.PI*2),r.stroke(),r.fillStyle=l.me?`rgb(${Bs})`:`rgba(${Bs}, 0.7)`,r.beginPath(),r.arc(d.x,d.y,u,0,Math.PI*2),r.fill(),r.font='600 10px "JetBrains Mono", ui-monospace, monospace';let h=`${l.name.slice(0,16)}${l.leads?" *":""}`,f=`node.0x${l.tag.slice(0,4)}${l.me?" (you)":""}`,p=d.x+u+10+Math.max(r.measureText(h).width,r.measureText(f).width)<e,x=p?d.x+u+10:d.x-u-10;r.textAlign=p?"left":"right",r.fillStyle=l.me?`rgb(${Bs})`:`rgba(${Bs}, 0.75)`,r.fillText(h,x,d.y-6),r.font='10px "JetBrains Mono", ui-monospace, monospace',r.fillStyle="#6b7568",r.fillText(f,x,d.y+7),r.textAlign="left"}t.nodes.length<2&&(r.fillStyle="#6b7568",r.fillText("alone in the game",12,n-14))}};var cm=["SYN","ACK","R2+B","hb.syn","hb.ack","fwd()","route()","cap.exec","cap.write","engram","pingpong","0.93ns","36ns","113ns","4.2ms","p50","p99","0x4E45","node.0x4e","node.0xff","mesh.join","relay","direct","ICE","DTLS","peer.07","peer.12","01010100","01001110","ERR","OK","evt","sig","ttl=7"],VM=[196,255,61],WM=[107,138,30],XM=11,Yc=14,hm=64,um=s=>s[Math.floor(Math.random()*s.length)],qM=matchMedia("(prefers-reduced-motion: reduce)").matches;function YM(s){let t=s.getContext("2d"),e=[],n=0,i=0,r=()=>{let d=s.getBoundingClientRect(),u=Math.min(2,devicePixelRatio||1);n=Math.max(1,d.width),i=Math.max(1,d.height),s.width=Math.round(n*u),s.height=Math.round(i*u),t.setTransform(u,0,0,u,0,0);let h=Math.max(1,Math.ceil(n/hm));e=Array.from({length:h},(f,p)=>a(p*hm+Math.random()*18,!0))},a=(d,u)=>({x:d,y:u?Math.random()*(i+200)-100:-Math.random()*160,speed:18+Math.random()*46,length:4+Math.floor(Math.random()*9),tokens:Array.from({length:14},()=>um(cm)),swap:Math.random()}),o=d=>{t.clearRect(0,0,n,i),t.font=`400 ${XM}px "JetBrains Mono", ui-monospace, monospace`,t.textBaseline="top";for(let u of e){u.y+=u.speed*d,u.swap-=d,u.swap<=0&&(u.tokens[Math.floor(Math.random()*u.tokens.length)]=um(cm),u.swap=.3+Math.random());for(let h=0;h<u.length;h++){let f=u.y-h*Yc;if(f<-Yc||f>i)continue;let p=1-h/u.length,[x,g,m]=h===0?VM:WM;t.fillStyle=`rgba(${x}, ${g}, ${m}, ${(h===0?.95:.7*p*p).toFixed(3)})`;let _=u.tokens.length;t.fillText(u.tokens[((Math.floor(u.y/Yc)+h)%_+_)%_],u.x,f)}u.y-u.length*Yc>i&&Object.assign(u,a(u.x,!1))}};if(r(),new ResizeObserver(r).observe(s),qM){o(0);return}let c=performance.now(),l=d=>{requestAnimationFrame(l);let u=Math.min(.1,(d-c)/1e3);c=d,s.offsetParent&&o(u)};requestAnimationFrame(l)}function dm(){for(let s of document.querySelectorAll("canvas.net-rain"))YM(s)}var Hs=new URLSearchParams(location.search),$M=Hs.has("bot"),ZM=Number(Hs.get("pick"))||0,KM=Hs.get("route")??"",xm=Number(Hs.get("horde"))||0,_m=Hs.get("readable")==="1",ym=Hs.has("cp")?Math.max(0,Math.min(8,Number(Hs.get("cp"))||0)):-1,vm="net-shooter-settings",fm={sensitivity:1,fov:80,volume:60,motion:100,retro:!1,playerName:`Player ${Math.floor(Math.random()*900)+100}`,character:["manager","crasher","photo","caterer","bestman","dj"][Math.floor(Math.random()*6)]};function JM(){try{return{...fm,...JSON.parse(localStorage.getItem(vm)||"{}")}}catch{return{...fm}}}function jM(s){try{localStorage.setItem(vm,JSON.stringify(s))}catch{}}var Zc=document.getElementById("game"),lo=new Hc,Kc=new Gc,Tn=new zc(Zc,lo,Kc),Or=so?new Uc(Tn,{onPause:()=>On==="playing"&&jc()}):null;Tn.touch=Or;var zs=JM();Tn.applySettings(zs);var On="menu",dn=null,ud=!1,pm=null,Mm=null,bm=()=>pm??=import("./net-27AA6MWK.js").then(s=>Mm=s).catch(s=>{throw pm=null,new Error(`Couldn't load NET: ${s.message??s}`)}),mm=null,gm=()=>mm??=import("./p2p-RFODCLUU.js").catch(s=>{throw mm=null,new Error(`Couldn't load co-op: ${s.message??s}`)}),Fr=()=>zs.playerName.trim()||"Player",Bi=new Wc({settings:zs,onSolo:tb,onResume:eb,onQuit:Sm,onSettingsChange(s){Tn.applySettings(s),jM(s)},browse:async s=>(await bm()).browseGames(s),onRoomHost:()=>$c(async()=>(await gm()).hostGame({name:Fr(),char:zs.character,onStatus:Un})),onRoomJoin:s=>$c(async()=>(await gm()).joinGame({code:s,name:Fr(),char:zs.character,onStatus:Un})),onHost:s=>$c(t=>t.hostGame({game:Tn,settings:s,name:Fr(),char:zs.character,onStatus:Un})),onJoin:(s,t)=>$c(e=>e.joinGame({listing:s.listing,name:Fr(),char:zs.character,password:t,onStatus:Un}))});Bi.show("main");dm();function Jc(){if(Or){QM();return}try{Zc.requestPointerLock()?.catch?.(()=>dd())}catch{dd()}}function QM(){let s=document.documentElement;!document.fullscreenElement&&s.requestFullscreen&&s.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{}),On="playing",Bi.hide(),Or.show(),Tn.setActive(!0)}function dd(){On==="starting"&&(jc(),Un("Click Resume to capture the mouse."))}function tb(){Kc.unlock(),Tn.startSolo({name:Fr(),hordeTarget:xm,startCp:ym,readable:_m}),document.getElementById("pause-mode").textContent="Solo",lo.show(),Bi.hide(),On="starting",Jc()}async function $c(s){if(!ud){ud=!0,Kc.unlock();try{dn=await s(s.length?await bm():void 0)}catch(t){console.error(t),Un(t.message??String(t));return}finally{ud=!1}dn.onEnd(t=>{Un(t),Sm()}),Tn.startCoop(dn),document.getElementById("pause-mode").textContent="Co-op",dn.code?Un(dn.isHost?`Hosting. Your room code is ${dn.code}: send it to your friends.`:`Joined room ${dn.code}.`,8):Un(dn.isHost?"Hosting. Others can find your game in the server browser.":"Joined the game."),lo.show(),Bi.hide(),On="starting",Jc()}}function jc(){On="paused",Or?.hide(),Tn.setActive(!1),dn&&(document.getElementById("pause-mode").textContent=`Co-op \xB7 ${dn.label}`),Bi.show("pause")}function eb(){Kc.unlock(),On="starting",Bi.hide(),Jc()}function Sm(){On="menu",Or?.hide(),document.pointerLockElement&&document.exitPointerLock(),Tn.toMenu(),dn&&(dn.leave().catch(s=>console.warn("leave:",s)),dn=null),lo.hide(),Bi.show("main")}document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===Zc?(On="playing",Bi.hide(),Tn.setActive(!0)):On==="playing"&&jc()});document.addEventListener("pointerlockerror",dd);document.addEventListener("visibilitychange",()=>{Or&&document.hidden&&On==="playing"&&jc()});window.addEventListener("pagehide",()=>dn?.leave());window.netDebug=()=>dn?.debug();var nb=new qc({net:()=>Mm,session:()=>dn,player:Fr});document.addEventListener("keydown",s=>{s.code!=="F4"||s.repeat||s.altKey||(s.preventDefault(),nb.toggle())});$M&&(Tn.startSolo({name:"Test bot",bot:{pick:ZM,route:KM},hordeTarget:xm,startCp:ym,readable:_m}),lo.show(),Bi.hide(),On="playing",Tn.setActive(!0));window.__game=Tn;Zc.addEventListener("click",()=>{On==="starting"&&Jc()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
